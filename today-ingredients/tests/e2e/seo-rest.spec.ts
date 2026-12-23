import { expect, test } from '@playwright/test';

// Remaining code items of the SEO compliance standard.

const inner: [string, string[]][] = [
  ['/about-us', ['Home', 'About Us']],
  ['/products/uk-breadcrumbs', ['Home', 'Products', 'UK Breadcrumbs']],
  ['/oem-breadcrumbs-solution', ['Home', 'OEM Breadcrumbs Solution']],
  ['/contact-us', ['Home', 'Contact Us']],
  ['/services', ['Home', 'Services']],
];

const ld = async (page: import('@playwright/test').Page, type: string) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents())
    .map((t) => JSON.parse(t)).flatMap((d) => d['@graph'] ?? [d]).filter((n) => n['@type'] === type);

test('inner pages show breadcrumbs that match their structured data', async ({ page }) => {
  for (const [path, names] of inner) {
    await page.goto(path);
    const items = page.getByRole('navigation', { name: 'Breadcrumb' }).locator('li');
    await expect(items, path).toHaveText(names);
    await expect(items.first().locator('a'), path).toBeVisible();
    const [list] = await ld(page, 'BreadcrumbList');
    expect(list.itemListElement.map((i: { name: string }) => i.name), path).toEqual(names);
  }
  for (const path of ['/', '/articles/panko-vs-regular-breadcrumbs']) {
    await page.goto(path);
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' }), path).toHaveCount(0);
  }
});

test('every page has its own description', async ({ page }) => {
  const seen = new Map<string, string>();
  for (const path of ['/', '/about-us', '/products', '/oem-breadcrumbs-solution', '/articles', '/news-activity', '/gallery', '/career', '/contact-us', '/services', '/terms-and-conditions']) {
    await page.goto(path);
    const d = (await page.locator('meta[name="description"]').getAttribute('content'))!;
    expect(d.length, path).toBeGreaterThan(50);
    expect(seen.get(d), `${path} repeats ${seen.get(d)}`).toBeUndefined();
    seen.set(d, path);
  }
});

test('trailing slashes and capitals redirect to one address', async ({ request }) => {
  for (const [from, to] of [['/about-us/', '/about-us'], ['/About-Us', '/about-us'], ['/articles/?page=2', '/articles?page=2']]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers().location, 'http://x').pathname + new URL(res.headers().location, 'http://x').search, from).toBe(to);
  }
  expect((await request.get('/', { maxRedirects: 0 })).headers()['strict-transport-security']).toContain('max-age=');
});

test('missing pages return 404 with navigation', async ({ page }) => {
  for (const path of ['/no-such-page', '/products/no-such-product', '/articles/no-such-post']) {
    const res = await page.goto(path);
    expect(res!.status(), path).toBe(404);
    await expect(page.locator('h1'), path).toHaveText('Page Not Found');
    await expect(page.locator('header.site-header'), path).toBeVisible();
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute('content', /noindex/);
  }
});

test('article and service structured data', async ({ page }) => {
  await page.goto('/articles/panko-vs-regular-breadcrumbs');
  const [post] = await ld(page, 'BlogPosting');
  expect(post.headline).toBe('Panko vs Regular Breadcrumbs: What Is the Difference?');
  await page.goto('/services');
  expect((await ld(page, 'Service')).length).toBe(4);
});

test('phones get a cropped banner', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const path of ['/', '/products', '/oem-breadcrumbs-solution', '/about-us']) {
    await page.goto(path);
    const src = await page.locator('.hero__bg, .page-hero__bg, .oem-hero__bg').first().evaluate((i: HTMLImageElement) => i.currentSrc);
    expect(src, path).toContain('-phone.webp');
  }
});

test('design images declare their size', async ({ page }) => {
  await page.goto('/');
  const missing = await page.$$eval('img[src^="/images/"][src$=".webp"]', (els) => els.filter((e) => !e.getAttribute('width') || !e.getAttribute('height')).map((e) => e.getAttribute('src')));
  expect(missing).toEqual([]);
});
