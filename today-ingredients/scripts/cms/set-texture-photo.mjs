/**
 * BugHerd #90: replace the brown crumb photo on the "Fine to Medium Breadcrumbs" card (OEM page,
 * "By Texture Scale") with the golden crumb photo. Safe to run again.
 *
 * Usage (dev server running): node --experimental-strip-types scripts/cms/set-texture-photo.mjs [--base URL]
 * Deployed site: EMDASH_TOKEN=ec_pat_... node --experimental-strip-types scripts/cms/set-texture-photo.mjs --base https://<site>
 */
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { EmDashClient } from 'emdash/client';
import { guides } from '../../src/data/oem-guides.ts';

const args = process.argv.slice(2);
const baseUrl = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl, ...(token ? { token } : { devBypass: true }) });

const want = guides.find((g) => g.slug === 'texture-scale').cards[0];
const filename = 'crumbs-golden.webp';
const item = await client.get('oem_guides', 'texture-scale', { raw: true });
const cards = item.data.cards ?? [];
const index = cards.findIndex((c) => c.title === want.title);

if (index < 0) throw new Error(`Card "${want.title}" not found`);
if (cards[index].image?.filename === filename) console.log('Already set.');
// Publishing would also publish an editor's unfinished draft, so then nothing is changed.
else if (item.status === 'published' && (await client.compare('oem_guides', item.id)).hasChanges) {
  console.warn('! oem_guides/texture-scale has unpublished changes: publish or discard them, then run this again');
} else {
  const file = resolve(import.meta.dirname, '../../public' + want.image);
  const media = await client.mediaUpload(new Uint8Array(await readFile(file)), filename, { alt: want.alt, contentType: 'image/webp' });
  cards[index] = {
    ...cards[index],
    image: { provider: 'local', id: media.id, alt: want.alt, width: media.width, height: media.height, mimeType: media.mimeType, filename: media.filename, meta: { storageKey: media.storageKey } },
  };
  await client.update('oem_guides', item.id, { data: { cards }, _rev: item._rev });
  if (item.status === 'published') await client.publish('oem_guides', item.id);
  console.log(`~ oem_guides/texture-scale: new photo on "${want.title}"`);
}
console.log('Done.');
