import { describe, expect, it } from 'vitest';
import { canonicalUrl, cmsImage, organizationJsonLd, productJsonLd, robotsTxt, sitemapXml } from './seo';

const site = 'https://example.com';

describe('canonicalUrl', () => {
  it('is absolute, drops tracking parameters and the trailing slash', () => {
    expect(canonicalUrl(site, '/about-us/', '?utm_source=x')).toBe('https://example.com/about-us');
    expect(canonicalUrl(`${site}/`, '/', '')).toBe('https://example.com/');
  });
  it('keeps a real page number only', () => {
    expect(canonicalUrl(site, '/articles', '?page=2&utm_source=x')).toBe('https://example.com/articles?page=2');
    expect(canonicalUrl(site, '/articles', '?page=1')).toBe('https://example.com/articles');
    expect(canonicalUrl(site, '/articles', '?page=abc')).toBe('https://example.com/articles');
  });
});

describe('cmsImage', () => {
  it('serves CMS raster images resized as WebP, in the canonical parameter order', () => {
    expect(cmsImage('/_emdash/api/media/file/A.png', 1200)).toBe('/_image?href=%2F_emdash%2Fapi%2Fmedia%2Ffile%2FA.png&w=1200&f=webp');
  });
  it('leaves other sources alone', () => {
    for (const src of ['', '/images/a.webp', '/_emdash/api/media/file/A.svg', 'https://x.test/a.png']) expect(cmsImage(src, 800)).toBe(src);
  });
});

describe('sitemapXml', () => {
  it('lists absolute escaped URLs with lastmod only when known', () => {
    const xml = sitemapXml(site, [{ path: '/' }, { path: '/articles/a&b', lastmod: new Date('2026-12-01T00:00:00Z') }]);
    expect(xml).toContain('<url><loc>https://example.com/</loc></url>');
    expect(xml).toContain('<loc>https://example.com/articles/a&amp;b</loc><lastmod>2026-12-01T00:00:00.000Z</lastmod>');
  });
});

describe('robotsTxt', () => {
  it('blocks the admin but lets CMS images be crawled', () => {
    const txt = robotsTxt(site);
    expect(txt).toContain('Disallow: /_emdash/\n');
    expect(txt).toContain('Allow: /_emdash/api/media/\n');
    expect(txt).toContain('Sitemap: https://example.com/sitemap.xml');
  });
  it('uses the text from CMS settings when set, and can refuse AI training', () => {
    expect(robotsTxt(site, { custom: 'User-agent: *\nAllow: /' })).toBe('User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n');
    expect(robotsTxt(site, { disallowAiTraining: true })).toContain('User-agent: GPTBot\nDisallow: /');
  });
});

describe('structured data', () => {
  it('describes the organisation with verified facts only', () => {
    const [org, web] = organizationJsonLd(site)['@graph'];
    expect(org).toMatchObject({ '@type': 'Organization', '@id': 'https://example.com/#organization', foundingDate: '1989', telephone: '+60332914843' });
    expect(org).not.toHaveProperty('sameAs');
    expect(web).toMatchObject({ '@type': 'WebSite', url: 'https://example.com/' });
  });
  it('describes a product without inventing price or rating', () => {
    const p = productJsonLd(site, { name: 'UK Breadcrumbs', description: 'Grainy.', path: '/products/uk-breadcrumbs', image: '/i.webp' });
    expect(p).toMatchObject({ '@type': 'Product', name: 'UK Breadcrumbs', image: 'https://example.com/i.webp' });
    expect(p).not.toHaveProperty('offers');
    expect(p).not.toHaveProperty('aggregateRating');
  });
});
