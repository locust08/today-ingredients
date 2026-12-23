/** Text and images of a fixed page: CMS values over the defaults in src/data/page-content.ts. */
import { pageContent } from '../data/page-content';
import { getPageData, mediaSrc } from './cms';
import { mergeContent } from './page-merge';

export async function getPageContent(slug: string, locals?: unknown) {
  const defaults = pageContent[slug];
  if (!defaults) throw new Error(`No page content for "${slug}"`);
  const data = await getPageData(slug, locals);
  return mergeContent(slug, defaults, data, (value) => mediaSrc(value as Parameters<typeof mediaSrc>[0], locals));
}
