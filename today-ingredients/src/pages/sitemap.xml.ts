/**
 * One sitemap for every published, indexable page (Compliance Standard 2.4). Replaces EmDash's,
 * which listed only CMS collections and gave articles the wrong URL.
 */
import type { APIRoute } from 'astro';
import { getPageSeo, getPosts, getProducts } from '../lib/cms';
import { pageByPath } from '../data/pages';
import { postSections, type PostKind } from '../data/posts';
import { sitemapXml } from '../lib/seo';
import { siteOrigin } from '../lib/site';
import { routes } from '../data/nav';

export const GET: APIRoute = async ({ url, locals }) => {
  const urls: { path: string; lastmod?: Date | null }[] = [];
  for (const path of [routes.home, routes.about, routes.products, routes.oem, routes.services, routes.contact, routes.terms, '/gallery', '/career']) {
    const info = pageByPath(path);
    if (info && (await getPageSeo(info.slug, locals))?.noindex) continue;
    urls.push({ path });
  }
  urls.push(...(await getProducts(locals)).filter((p) => !p.seo?.noindex).map((p) => ({ path: routes.product(p.slug), lastmod: p.updated })));
  for (const kind of Object.keys(postSections) as PostKind[]) {
    const posts = (await getPosts(kind, locals)).filter((p) => !p.noindex);
    if (!posts.length) continue; // an empty listing is noindex
    urls.push({ path: postSections[kind].href });
    urls.push(...posts.map((p) => ({ path: `${postSections[kind].href}/${p.slug}`, lastmod: p.updated })));
  }
  return new Response(sitemapXml(siteOrigin(url), urls), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
};
