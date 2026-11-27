import { test, expect } from '@playwright/test';
import { compareBox } from '../../scripts/verify/geometry';
import { checkGeometry } from '../../scripts/verify/check-geometry';

// Figma hero frames have no child metadata; expected boxes come from the
// get_design_context reference (content at left 160, width 800, given top).
const pages = [
  { path: '/articles', hero: '4263:2888', title: '4263:2892', top: 360, heading: 'Articles' },
  { path: '/news-activity', hero: '4263:2895', title: '4263:2899', top: 360, heading: 'News and Activities' },
  { path: '/gallery', hero: '4263:2916', title: '4263:2920', top: 389, heading: 'Gallery' },
  { path: '/career', hero: '4263:2902', title: '4263:2906', top: 331, heading: 'Career' },
  { path: '/contact-us', hero: '4263:2909', title: '4263:2913', top: 360, heading: 'Get in Touch' },
];

for (const p of pages) {
  test(`hero geometry ${p.path}`, async ({ page }) => {
    await page.goto(p.path);
    await page.evaluate(() => document.fonts.ready);
    const box = async (id: string) => page.locator(`[data-figma="${id}"]`).first().evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height };
    });
    expect(compareBox(await box(p.hero), { x: 0, y: 133, width: 1920, height: 600 }).ok).toBe(true);
    expect(compareBox(await box(p.title), { x: 160, y: 133 + p.top, width: 800, height: 72 }).ok).toBe(true);
    await expect(page.locator('h1')).toHaveText(p.heading);
    expect((await checkGeometry(page, 'header')).failures).toEqual([]);
  });
}

test('contact-us has enquiry form', async ({ page }) => {
  await page.goto('/contact-us');
  await expect(page.locator('form.enquiry-form')).toBeVisible();
});
