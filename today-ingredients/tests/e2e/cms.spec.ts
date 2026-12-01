import { test, expect } from '@playwright/test';

// Content served by EmDash (seeded local DB; see README "Run").
test('CMS admin and listing pages respond', async ({ page, request }) => {
  expect((await request.get('/_emdash/admin')).status()).toBeLessThan(500);
  await page.goto('/articles');
  await expect(page.locator('.parchive')).toBeVisible();
  await page.goto('/news-activity');
  await expect(page.locator('.parchive')).toBeVisible();
});

test('unknown post 404s', async ({ request }) => {
  expect((await request.get('/articles/does-not-exist')).status()).toBe(404);
});

test('homepage cards and testimonials render from content', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.pcard')).toHaveCount(5);
  await expect(page.locator('.testimonials')).toContainText('Chef Kenji Wong');
});
