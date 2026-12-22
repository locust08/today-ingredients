/** EmDash's per-collection sitemaps would list wrong URLs; /sitemap.xml is the only sitemap. */
import type { APIRoute } from 'astro';

export const GET: APIRoute = () => new Response('Not found', { status: 404 });
