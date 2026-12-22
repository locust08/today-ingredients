import { expect, test } from '@playwright/test';

// SEO compliance standard 2.3-2.5: staging noindex, canonical, social tags, JSON-LD, sitemap, robots.

const pages = ['/', '/about-us', '/products', '/products/uk-breadcrumbs', '/oem-breadcrumbs-solution', '/articles', '/gallery', '/contact-us'];

test('every page has one noindex tag while staging, one canonical, social tags and parsable JSON-LD', async ({ page }) => {
  for (const path of pages) {
    await page.goto(`${path}?utm_source=x`);
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute('content', /noindex/);
    await expect(page.locator('meta[name="description"]'), path).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical, path).toMatch(new RegExp(`^https://[^?]+${path === '/' ? '/' : path}$`));
    await expect(page.locator('meta[property="og:title"]'), path).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]'), path).toHaveAttribute('content', /^https?:\/\//);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((b) => JSON.parse(b)).flatMap((d) => (d['@graph'] ?? [d]).map((n: { '@type': string }) => n['@type']));
    expect(types, path).toContain('Organization');
    expect(types.filter((t) => t === 'Organization'), path).toHaveLength(1);
    if (path.startsWith('/products/')) expect(types).toContain('Product');
  }
});

test('the sitemap lists pages that all answer 200', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const path of ['/', '/about-us', '/oem-breadcrumbs-solution', '/products/uk-breadcrumbs']) expect(paths).toContain(path);
  expect(paths.some((p) => p.startsWith('/posts/'))).toBe(false);
  for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
  expect((await request.get('/sitemap-posts.xml')).status()).toBe(404);
});

test('robots.txt lets CMS images be crawled', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toContain('Allow: /_emdash/api/media/');
  expect(txt).toContain('/sitemap.xml');
});

test('no page image is heavier than 700 KB', async ({ page }) => {
  for (const path of ['/', '/products', '/products/uk-breadcrumbs', '/oem-breadcrumbs-solution']) {
    const heavy: string[] = [];
    page.on('response', async (r) => {
      if (r.request().resourceType() === 'image' && (await r.body().catch(() => Buffer.alloc(0))).length > 700_000) heavy.push(r.url());
    });
    await page.goto(path);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await page.waitForLoadState('networkidle');
    expect(heavy, path).toEqual([]);
    page.removeAllListeners('response');
  }
});
