import { expect, test } from '@playwright/test';

// BugHerd #75-#83 (4 Dec 2026): phone and tablet fixes.

test.describe('phone', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('gallery photos appear (BugHerd #75)', async ({ page }) => {
    await page.goto('/gallery');
    await page.locator('.gallery__filters').scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 300);
    await expect(page.locator('.gallery__item').first()).toHaveCSS('opacity', '1');
  });

  test('menu groups show a dropdown icon that flips when open (BugHerd #76)', async ({ page }) => {
    await page.goto('/gallery');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const groups = page.locator('#mobile-menu details');
    await expect(groups.locator('summary i.fa-chevron-down')).toHaveCount(2);
    const icon = groups.first().locator('summary i');
    await expect(icon).toBeVisible();
    await expect(icon).toHaveCSS('transform', 'none');
    await groups.first().locator('summary').click();
    await expect(icon).not.toHaveCSS('transform', 'none');
  });
});

const banners = ['/about-us', '/products', '/contact-us', '/gallery', '/articles', '/news-activity', '/career', '/services', '/terms-and-conditions'];

for (const width of [375, 768]) {
  test(`banner shade runs from light at the top to dark at the bottom at ${width} (BugHerd #77-#83)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of banners) {
      await page.goto(path);
      const shade = await page.locator('.page-hero__shade').evaluate((el) => getComputedStyle(el).backgroundImage);
      expect(shade, path).toContain('rgba(0, 0, 0, 0.05) 0px');
      expect(shade, path).toContain('rgba(0, 0, 0, 0.9) 100%');
      expect(shade, path).not.toContain('90deg');
    }
  });

  test(`contact banner is centred on the person at ${width} (BugHerd #81)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/contact-us');
    // The person sits 70% across the photo.
    const x = await page.locator('.page-hero__bg').evaluate((el) => { const r = el.getBoundingClientRect(); return r.left + r.width * 0.7; });
    expect(Math.abs(x - width / 2)).toBeLessThan(3);
  });
}

test('desktop banner keeps its side shade', async ({ page }) => {
  await page.goto('/about-us');
  expect(await page.locator('.page-hero__shade').evaluate((el) => getComputedStyle(el).backgroundImage)).toContain('90deg');
});
