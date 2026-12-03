import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

const routes = [
  '/', '/about-us', '/products', '/products/japanese-medium-breadcrumbs', '/products/uk-breadcrumbs',
  '/oem-breadcrumbs-solution', '/articles', '/news-activity', '/gallery', '/career', '/contact-us', '/services', '/terms-and-conditions',
];

for (const w of [1024, 1023, 768, 375]) {
  test(`breakpoint edges have no horizontal overflow at ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    for (const r of routes) {
      await page.goto(r);
      const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      expect(sw, `${r} at ${w}`).toBeLessThanOrEqual(cw);
    }
  });
}

test('1440 keeps proportions (homepage geometry scaled)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'home', { tolerancePx: 2 });
  expect(r.failures, JSON.stringify(r.failures.slice(0, 5), null, 1)).toEqual([]);
});

test('2560 keeps proportions and full-bleed dividers', async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1200 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'home', { tolerancePx: 3 });
  expect(r.failures, JSON.stringify(r.failures.slice(0, 5), null, 1)).toEqual([]);
  const widths = await page.locator('.wave-mask').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
  expect(widths.length).toBeGreaterThan(0);
  for (const wd of widths) expect(wd).toBe(2560);
});

test('mobile text readable', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const r of routes) {
    await page.goto(r);
    const small = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll('body *').forEach((el) => {
        const he = el as HTMLElement;
        if (!he.childNodes.length || !Array.from(he.childNodes).some((n) => n.nodeType === 3 && n.textContent!.trim())) return;
        const cs = getComputedStyle(he);
        if (cs.display === 'none' || cs.visibility === 'hidden' || he.closest('.visually-hidden,[hidden]')) return;
        if (parseFloat(cs.fontSize) < 12) out.push(`${he.tagName}.${he.className} ${cs.fontSize}`);
      });
      return out;
    });
    expect(small, r).toEqual([]);
  }
});

test('mobile hero matches banner refs', async ({ page }) => {
  // Figma mobile banners are 600px wide. "Mobile Banner - About Us" (4259:1396, 749 tall)
  // actually carries the Products archive text, so it is checked against /products.
  // OEM banner 4259:1455 is 899 tall. Tolerance is one 18px body line (29px): Inter
  // wraps differently in the browser at 560px, which moves the height by a line.
  await page.setViewportSize({ width: 600, height: 900 });
  await page.goto('/products');
  const about = await page.locator('.page-hero').evaluate((el) => el.getBoundingClientRect().height);
  expect(Math.abs(about - 749)).toBeLessThanOrEqual(29);
  await page.goto('/oem-breadcrumbs-solution');
  const oem = await page.locator('.oem-hero').evaluate((el) => el.getBoundingClientRect().height);
  // BugHerd #65: shorter than before; the long description sits below the 440px photo banner.
  expect(oem).toBeLessThan(899);
});
