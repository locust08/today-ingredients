#!/usr/bin/env node
/**
 * Sync seed content into a running EmDash site via its API.
 *
 * 1. Creates any seed entry (seed/seed.json "content") that does not exist yet, and publishes it.
 *    With --update, also overwrites text fields of existing entries from the seed.
 * 2. Uploads every `$media.file` image (the Cloudflare/workerd runtime cannot read local files while
 *    applying the seed, so these are skipped on first boot) and writes it into the entry field.
 *
 * Workflow: edit src/data/* defaults -> npm run seed:build -> npm run cms:sync
 *
 * Usage (dev server running):  npm run cms:sync -- [--base http://localhost:4321] [--only products] [--update] [--force-media]
 * Against a deployed site:      EMDASH_TOKEN=ec_pat_... npm run cms:sync -- --base https://<site>
 */
import { readFile } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";
import { EmDashClient } from "emdash/client";

const args = process.argv.slice(2);
const base = args.includes("--base") ? args[args.indexOf("--base") + 1] : "http://localhost:4321";
const force = args.includes("--force-media");
const update = args.includes("--update");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const root = resolve(import.meta.dirname, "../..");
const seed = JSON.parse(await readFile(resolve(root, "seed/seed.json"), "utf8"));

const publishedAtMap = {};
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl: base, ...(token ? { token } : { devBypass: true }) });

const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".pdf": "application/pdf" };

/** Collect [path, ref] for each $media.file reference inside a data object. */
function findRefs(value, path = []) {
	if (!value || typeof value !== "object") return [];
	if (value.$media?.file) return [[path, value.$media]];
	return Object.entries(value).flatMap(([k, v]) => findRefs(v, [...path, k]));
}

function setIn(obj, path, val) {
	let o = obj;
	path.slice(0, -1).forEach((k, i) => {
		// create missing containers (e.g. a gallery repeater not sent on create)
		o[k] ??= /^\d+$/.test(String(path[i + 1])) ? [] : {};
		o = o[k];
	});
	o[path.at(-1)] = val;
}

const uploaded = new Map(); // file -> media value
async function upload(ref) {
	if (uploaded.has(ref.file)) return { ...uploaded.get(ref.file), alt: ref.alt };
	const abs = resolve(root, "seed", ref.file);
	const buf = await readFile(abs);
	const item = await client.mediaUpload(new Uint8Array(buf), basename(abs), {
		alt: ref.alt,
		contentType: MIME[extname(abs).toLowerCase()],
	});
	const value = {
		provider: "local",
		id: item.id,
		alt: ref.alt,
		width: item.width ?? undefined,
		height: item.height ?? undefined,
		mimeType: item.mimeType,
		filename: item.filename,
		meta: { storageKey: item.storageKey },
	};
	uploaded.set(ref.file, value);
	return value;
}

let done = 0;
let skipped = 0;
/** Entry data without fields that hold $media refs (those are attached after upload). Top-level fields
 * containing media (e.g. a gallery repeater whose items are only an image) are left out entirely: sending
 * them with the media removed would fail the repeater's required-image validation. */
function entryData(data) {
	const mediaTops = new Set(findRefs(data).map(([path]) => path[0]));
	return Object.fromEntries(Object.entries(stripMedia(data)).filter(([k]) => !mediaTops.has(k)));
}
function stripMedia(value) {
	if (Array.isArray(value)) return value.map(stripMedia);
	if (!value || typeof value !== "object") return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, v]) => !(v && typeof v === "object" && v.$media))
			.map(([k, v]) => [k, stripMedia(v)]),
	);
}

let created = 0;
for (const [collection, entries] of Object.entries(seed.content ?? {})) {
	if (only && !only.includes(collection)) continue;
	for (const entry of entries) {
		entry.publishedAt ??= publishedAtMap[`${collection}/${entry.slug}`];
		let item;
		try {
			item = await client.get(collection, entry.slug, { raw: true });
			if (update) {
				await client.update(collection, item.id, { data: entryData(entry.data), overrideLock: true });
				if (entry.status === "published") await client.publish(collection, item.id, { overrideLock: true });
				console.log(`~ ${collection}/${entry.slug}: updated`);
				item = await client.get(collection, entry.slug, { raw: true });
			}
		} catch {
			item = await client.create(collection, {
				slug: entry.slug,
				data: entryData(entry.data),
				...(entry.publishedAt ? { publishedAt: entry.publishedAt } : {}),
			});
			if (entry.status === "published") {
				await client.publish(collection, item.id, entry.publishedAt ? { publishedAt: entry.publishedAt } : {});
			}
			created++;
			console.log(`+ ${collection}/${entry.slug}: created`);
		}
		const refs = findRefs(entry.data);
		if (!refs.length) continue;
		const data = structuredClone(item.data ?? {});
		// Top-level fields that hold media were left out on create: start them from the seed (media stripped)
		// so repeater rows keep their text sub-fields when the uploaded images are written in.
		// With --update, rebuild them from the seed too (rows may have been added or changed), keeping
		// already-uploaded images unless --force-media.
		for (const top of new Set(refs.map(([p]) => p[0]))) {
			const old = data[top];
			if (update || old == null || (Array.isArray(old) && old.length === 0)) {
				data[top] = stripMedia(entry.data[top]);
				if (!force && old != null) {
					for (const [path] of refs.filter(([p]) => p[0] === top)) {
						const prev = path.slice(1).reduce((o, k) => o?.[k], old);
						if (prev?.id) setIn(data, path, prev);
					}
				}
			}
		}
		// --update: always write the rebuilt media-holding fields (their text may have changed)
		const patch = update ? Object.fromEntries([...new Set(refs.map(([p]) => p[0]))].map((t) => [t, data[t]])) : {};
		for (const [path, ref] of refs) {
			const top = path[0];
			const current = path.reduce((o, k) => o?.[k], data);
			if (current?.id && !force) {
				skipped++;
				continue;
			}
			const value = await upload(ref);
			setIn(data, path, value);
			patch[top] = data[top];
		}
		if (Object.keys(patch).length) {
			await client.update(collection, item.id, { data: patch, overrideLock: true });
			if (entry.status === "published") {
				await client.publish(collection, item.id, { overrideLock: true });
			}
			done++;
			console.log(`✓ ${collection}/${entry.slug}: ${Object.keys(patch).join(", ")}`);
		}
	}
}
console.log(`Done. Created ${created} entries. Attached media to ${done} entries, skipped ${skipped} existing images, uploaded ${uploaded.size} files.`);
