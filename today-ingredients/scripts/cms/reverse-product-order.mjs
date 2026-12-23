/**
 * BugHerd #86: show products from Japanese Style to UK. Sets each product's "Order" in the CMS to
 * the value in src/data/products.ts. Safe to run again.
 *
 * Usage (dev server running): node --experimental-strip-types scripts/cms/reverse-product-order.mjs [--base URL]
 * Deployed site: EMDASH_TOKEN=ec_pat_... node --experimental-strip-types scripts/cms/reverse-product-order.mjs --base https://<site>
 */
import { EmDashClient } from 'emdash/client';
import { products } from '../../src/data/products.ts';

const args = process.argv.slice(2);
const baseUrl = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl, ...(token ? { token } : { devBypass: true }) });

for (const { slug, order } of products) {
  const item = await client.get('products', slug, { raw: true });
  if (item.data.order === order) continue;
  // Publishing would also publish an editor's unfinished draft, so such a product is left alone.
  if (item.status === 'published' && (await client.compare('products', item.id)).hasChanges) {
    console.warn(`! products/${slug} has unpublished changes: publish or discard them, then run this again`);
    continue;
  }
  await client.update('products', item.id, { data: { order }, _rev: item._rev });
  if (item.status === 'published') await client.publish('products', item.id);
  console.log(`~ products/${slug}: order ${order}`);
}
console.log('Done.');
