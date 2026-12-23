/**
 * Create the CMS content types added after client feedback, and fill them with what the site shows:
 *  - careers (job openings), gallery (photos) with editable gallery categories
 *  - article / news categories
 *  - "Related products" picker on products
 *  - pages (search settings, editable texts and main images of the fixed pages)
 * Safe to run again: existing collections, fields, categories and entries are left alone. On the
 * fixed pages only missing texts and image slots are added; editors' values are never overwritten.
 *
 * Usage (dev server running): node --experimental-strip-types scripts/cms/content-model.mjs [--base URL]
 * Deployed site: EMDASH_TOKEN=ec_pat_... node --experimental-strip-types scripts/cms/content-model.mjs --base https://<site>
 */
import { readFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { EmDashClient } from 'emdash/client';
import { pages } from '../../src/data/pages.ts';
import { pageContent } from '../../src/data/page-content.ts';
import { jobs } from '../../src/data/careers.ts';
import { galleryCategories, galleryPhotos } from '../../src/data/gallery.ts';

const args = process.argv.slice(2);
const baseUrl = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl, ...(token ? { token } : { devBypass: true }) });
const api = (method, path, body) => client.request(method, path, body);
const root = resolve(import.meta.dirname, '../..');

async function collection(def, fields) {
  if (!(await client.collections()).some((c) => c.slug === def.slug)) {
    await client.createCollection(def);
    console.log(`+ collection ${def.slug}`);
  }
  const have = new Set((await client.collection(def.slug)).fields.map((f) => f.slug));
  for (const field of fields) {
    if (have.has(field.slug)) continue;
    await api('POST', `/schema/collections/${def.slug}/fields`, field);
    console.log(`+ field ${def.slug}.${field.slug}`);
  }
}

/** Create and publish an entry unless the slug exists. Returns the entry when it was created. */
async function entry(type, slug, data) {
  try {
    await client.get(type, slug, { raw: true });
    return null;
  } catch {
    const item = await client.create(type, { slug, data: typeof data === 'function' ? await data() : data });
    await client.publish(type, item.id);
    console.log(`+ ${type}/${slug}`);
    return item;
  }
}

async function taxonomy(name, label, labelSingular, collections) {
  const { taxonomies } = await api('GET', '/taxonomies');
  if (!taxonomies.some((t) => t.name === name)) {
    await api('POST', '/taxonomies', { name, label, labelSingular, hierarchical: false, collections });
    console.log(`+ categories ${name}`);
  }
}

async function term(name, slug, label, description) {
  const list = async () => (await api('GET', `/taxonomies/${name}/terms`)).terms;
  let found = (await list()).find((t) => t.slug === slug);
  if (!found) {
    await api('POST', `/taxonomies/${name}/terms`, { slug, label, description });
    console.log(`+ category ${name}/${slug}`);
    found = (await list()).find((t) => t.slug === slug);
  }
  return found;
}

const std = ['drafts', 'revisions'];
const field = (slug, label, type, extra = {}) => ({ slug, label, type, ...extra });

// Pages
const sub = (slug, label, type, extra = {}) => ({ slug, label, type, ...extra });
await collection({ slug: 'pages', label: 'Pages', labelSingular: 'Page', supports: [...std, 'seo'] }, [
  field('title', 'Page name', 'string', { required: true }),
  field('texts', 'Page texts (leave a text empty to show the original)', 'repeater', {
    validation: { subFields: [sub('label', 'Where it appears', 'string'), sub('key', 'Key (do not change)', 'string'), sub('value', 'Text', 'text')] },
  }),
  field('images', 'Page images (no image = the original photo)', 'repeater', {
    validation: { subFields: [sub('label', 'Where it appears', 'string'), sub('key', 'Key (do not change)', 'string'), sub('image', 'New image', 'image')] },
  }),
]);
for (const page of [...pages, { slug: 'shared', name: 'Shared sections (used on several pages)' }]) {
  await entry('pages', page.slug, { title: page.name });
  await fillPage(page.slug);
}

/** Add a row for every text and image the entry does not have yet, then publish. */
async function fillPage(slug) {
  const item = await client.get('pages', slug, { raw: true });
  const append = (rows, items, row) => {
    const have = new Set((rows ?? []).map((r) => r.key));
    return [...(rows ?? []), ...items.filter((i) => !have.has(i.key)).map(row)];
  };
  const { texts, images } = pageContent[slug];
  const data = {
    texts: append(item.data.texts, texts, (i) => ({ label: i.label, key: i.key, value: i.value })),
    images: append(item.data.images, images, (i) => ({ label: i.label, key: i.key })),
  };
  if (data.texts.length === (item.data.texts?.length ?? 0) && data.images.length === (item.data.images?.length ?? 0)) return;
  // Publishing would also publish an editor's unfinished draft, so such a page is left alone.
  if (item.status === 'published' && (await client.compare('pages', item.id)).hasChanges) {
    console.warn(`! pages/${slug} has unpublished changes: publish or discard them, then run this again`);
    return;
  }
  await client.update('pages', item.id, { data, _rev: item._rev });
  await client.publish('pages', item.id);
  console.log(`~ pages/${slug}: ${data.texts.length} texts, ${data.images.length} images`);
}

// Careers
await collection({ slug: 'careers', label: 'Careers', labelSingular: 'Job opening', supports: std }, [
  field('title', 'Job title', 'string', { required: true }),
  field('job_type', 'Job type', 'string'),
  field('location', 'Location', 'string'),
  field('responsibilities', 'Responsibilities (one per line)', 'text'),
  field('requirements', 'Requirements (one per line)', 'text'),
  field('order', 'Order', 'integer'),
  field('example', 'Example only (shows a note on the page)', 'boolean'),
]);
for (const [i, job] of jobs.entries()) {
  await entry('careers', job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), {
    title: job.title, job_type: job.type, location: job.location,
    responsibilities: job.responsibilities.join('\n'), requirements: job.requirements.join('\n'),
    order: i + 1, example: true,
  });
}

// Gallery
await collection({ slug: 'gallery', label: 'Gallery', labelSingular: 'Photo', supports: std }, [
  field('title', 'Description of the photo', 'string', { required: true }),
  field('image', 'Photo', 'image', { required: true }),
  field('order', 'Order', 'integer'),
]);
await taxonomy('gallery_category', 'Gallery Categories', 'Gallery Category', ['gallery']);
const terms = {};
const descriptions = {
  products: 'Our breadcrumbs and coated products.',
  applications: 'How our breadcrumbs are used in food preparation.',
  operations: 'Production, packing and delivery.',
};
for (const c of galleryCategories) terms[c.id] = await term('gallery_category', c.id, c.label, descriptions[c.id]);
for (const [i, photo] of galleryPhotos.entries()) {
  const item = await entry('gallery', photo.file, async () => {
    const file = resolve(root, `public/images/gallery/photos/${photo.file}.jpg`);
    const media = await client.mediaUpload(new Uint8Array(await readFile(file)), basename(file), { alt: photo.alt, contentType: 'image/jpeg' });
    return {
      title: photo.alt, order: i + 1,
      image: { provider: 'local', id: media.id, alt: photo.alt, width: media.width, height: media.height, mimeType: media.mimeType, filename: media.filename, meta: { storageKey: media.storageKey } },
    };
  });
  if (item) await api('POST', `/content/gallery/${item.id}/terms/gallery_category`, { termIds: [terms[photo.category].id] });
}

// Article and news categories (EmDash's built-in "category" list)
await taxonomy('category', 'Categories', 'Category', ['posts']);

// Related products picker
await collection({ slug: 'products', label: 'Products', labelSingular: 'Product', supports: std }, [
  field('related', 'Related products (up to 4 shown)', 'reference', { validation: { targetCollection: 'products', multiple: true } }),
]);
console.log('Done.');
