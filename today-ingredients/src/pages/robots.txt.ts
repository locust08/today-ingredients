/** robots.txt: text from the CMS SEO settings when set, else a default that lets CMS images be crawled. */
import type { APIRoute } from 'astro';
import { getSiteSettings } from 'emdash';
import { robotsTxt } from '../lib/seo';
import { siteOrigin } from '../lib/site';

export const GET: APIRoute = async ({ url }) => {
  const settings = await getSiteSettings().catch(() => undefined);
  const body = robotsTxt(siteOrigin(url), { custom: settings?.seo?.robotsTxt || undefined, disallowAiTraining: settings?.seo?.disallowAiTraining === true });
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
