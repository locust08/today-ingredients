/**
 * Create the "pages" CMS collection (SEO panel for the fixed pages) and one published entry per
 * page. Safe to run again: existing things are left alone.
 *
 * Usage (dev server running): node --experimental-strip-types scripts/cms/add-pages.mjs [--base URL]
 * Deployed site:  EMDASH_TOKEN=ec_pat_... node --experimental-strip-types scripts/cms/add-pages.mjs --base https://<site>
 */
import { EmDashClient } from 'emdash/client';
import { pages } from '../../src/data/pages.ts';

const args = process.argv.slice(2);
const baseUrl = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl, ...(token ? { token } : { devBypass: true }) });

if (!(await client.collections()).some((c) => c.slug === 'pages')) {
  await client.createCollection({ slug: 'pages', label: 'Pages', labelSingular: 'Page', description: 'Search settings of the fixed pages', supports: ['drafts', 'revisions', 'seo'] });
  await client.createField('pages', { slug: 'title', type: 'string', label: 'Page name', required: true });
  console.log('+ collection pages');
}
for (const page of pages) {
  try {
    await client.get('pages', page.slug, { raw: true });
  } catch {
    const item = await client.create('pages', { slug: page.slug, data: { title: page.name } });
    await client.publish('pages', item.id);
    console.log(`+ pages/${page.slug}`);
  }
}
console.log('Done.');
