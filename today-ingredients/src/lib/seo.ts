/**
 * SEO helpers (Compliance Standard 2.3-2.5): canonical URLs, sitemap, robots.txt, structured data
 * and resized CMS images. Pure functions, so they are unit tested.
 */
import { company } from '../data/company';

const origin = (site: string) => site.replace(/\/+$/, '');
export const absoluteUrl = (site: string, path: string) => (/^https?:\/\//.test(path) ? path : `${origin(site)}${path}`);

/** Self-referencing canonical: production origin, no trailing slash, only a real `?page=` kept. */
export function canonicalUrl(site: string, pathname: string, search = ''): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Number(new URLSearchParams(search).get('page'));
  return `${origin(site)}${path}${Number.isInteger(page) && page > 1 ? `?page=${page}` : ''}`;
}

/**
 * CMS uploads are full-size originals (up to 15 MB). Serve them resized as WebP through EmDash's
 * image endpoint. The parameter order matters: any other order is answered with a redirect.
 */
export function cmsImage(src: string, width: number): string {
  if (!src.startsWith('/_emdash/api/media/file/') || /\.(svg|gif)$/i.test(src)) return src;
  return `/_image?${new URLSearchParams({ href: src, w: String(width), f: 'webp' })}`;
}

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml(site: string, urls: { path: string; lastmod?: Date | null }[]): string {
  const items = urls.map((u) => `<url><loc>${xml(absoluteUrl(site, u.path))}</loc>${u.lastmod ? `<lastmod>${u.lastmod.toISOString()}</lastmod>` : ''}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</urlset>\n`;
}

/** AI training crawlers, as listed by EmDash (Cloudflare's managed list). Search crawlers are not here. */
const AI_TRAINING = ['Amazonbot', 'Applebot-Extended', 'Bytespider', 'CCBot', 'ClaudeBot', 'Google-Extended', 'GPTBot', 'meta-externalagent'];

export function robotsTxt(site: string, options: { custom?: string; disallowAiTraining?: boolean } = {}): string {
  let body = (options.custom ?? 'User-agent: *\nAllow: /\n# CMS images are public and should be crawlable\nAllow: /_emdash/api/media/\nDisallow: /_emdash/\n').trimEnd();
  if (options.disallowAiTraining) body += `\n\n${AI_TRAINING.map((a) => `User-agent: ${a}\nDisallow: /`).join('\n\n')}`;
  if (!/^sitemap:/im.test(body)) body += `\n\nSitemap: ${origin(site)}/sitemap.xml`;
  return `${body}\n`;
}

/** Organization and WebSite entities, from facts shown on the site. */
export function organizationJsonLd(site: string) {
  const id = `${origin(site)}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': id,
        name: 'Today Ingredients',
        legalName: company.name,
        url: `${origin(site)}/`,
        logo: `${origin(site)}/images/shared/logo-today-ingredients.png`,
        foundingDate: '1989',
        email: company.email,
        telephone: company.phoneHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '110-120, Jalan Sungai Keramat 3, Taman Klang Utama, Batu 5, Off Jalan Kapar',
          postalCode: '42100',
          addressLocality: 'Klang',
          addressRegion: 'Selangor',
          addressCountry: 'MY',
        },
      },
      { '@type': 'WebSite', '@id': `${origin(site)}/#website`, url: `${origin(site)}/`, name: 'Today Ingredients', publisher: { '@id': id } },
    ],
  };
}

export function productJsonLd(site: string, p: { name: string; description: string; path: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${absoluteUrl(site, p.path)}#product`,
    name: p.name,
    description: p.description,
    url: absoluteUrl(site, p.path),
    ...(p.image ? { image: absoluteUrl(site, p.image) } : {}),
    brand: { '@type': 'Brand', name: 'Today Ingredients' },
    manufacturer: { '@id': `${origin(site)}/#organization` },
  };
}
