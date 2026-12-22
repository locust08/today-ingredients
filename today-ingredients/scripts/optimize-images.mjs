/**
 * Convert the large PNG / JPG design exports to WebP (longest side <= 1920px) and point the source
 * at the new files. The originals were up to 15 MB each. Safe to run again: it only touches PNG/JPG
 * files over 120 KB that the source references.
 */
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const sources = ['src', 'scripts/cms'].flatMap(walk).filter((f) => /\.(astro|ts|css|mjs)$/.test(f));
const text = new Map(sources.map((f) => [f, readFileSync(f, 'utf8')]));
let before = 0;
let after = 0;
for (const file of walk('public/images')) {
  if (!/\.(png|jpe?g)$/i.test(file) || statSync(file).size < 120_000) continue;
  const url = file.slice('public'.length);
  const users = [...text].filter(([, body]) => body.includes(url));
  if (!users.length) continue;
  const next = url.replace(/\.(png|jpe?g)$/i, '.webp');
  const out = `public${next}`;
  await sharp(file).resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(out);
  before += statSync(file).size;
  after += statSync(out).size;
  for (const [f] of users) text.set(f, text.get(f).replaceAll(url, next));
  unlinkSync(file);
}
for (const [f, body] of text) if (body !== readFileSync(f, 'utf8')) writeFileSync(f, body);
console.log(`converted ${(before / 1e6).toFixed(0)} MB -> ${(after / 1e6).toFixed(1)} MB`);
