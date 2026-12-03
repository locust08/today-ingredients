import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

test('archive geometry gate', async ({ page }) => {
  await page.goto('/products');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'products');
  expect(r.checked).toBeGreaterThan(5);
  expect(r.failures, JSON.stringify(r.failures.slice(0, 8), null, 1)).toEqual([]);
  expect((await checkGeometry(page, 'footer', { offsetY: 4125 })).failures).toEqual([]);
});

test('detail geometry gate', async ({ page }) => {
  await page.goto('/products/japanese-medium-breadcrumbs');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'product-detail');
  expect(r.checked).toBeGreaterThan(10);
  expect(r.failures, JSON.stringify(r.failures.slice(0, 8), null, 1)).toEqual([]);
  expect((await checkGeometry(page, 'footer', { offsetY: 3817 })).failures).toEqual([]);
});

test('archive lists 5 cards in order', async ({ page }) => {
  await page.goto('/products');
  await expect(page.locator('.acard__name')).toHaveText([
    'UK Breadcrumbs', 'Harder Breadcrumbs', 'Medium Hard Breadcrumbs', 'Japanese Medium Breadcrumbs', 'Japanese Style Breadcrumbs (Panko)',
  ]);
  const hrefs = await page.locator('.acard__body a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual([
    '/products/uk-breadcrumbs', '/products/harder-breadcrumbs', '/products/medium-hard-breadcrumbs',
    '/products/japanese-medium-breadcrumbs', '/products/japanese-style-breadcrumbs',
  ]);
});

test('related section excludes current product', async ({ page }) => {
  await page.goto('/products/japanese-medium-breadcrumbs');
  const names = page.locator('.rcard__name');
  await expect(names).toHaveCount(4);
  await expect(names).not.toContainText(['Japanese Medium Breadcrumbs']);
});

test('spec tabs switch content', async ({ page }) => {
  await page.goto('/products/japanese-medium-breadcrumbs');
  await page.getByRole('tab', { name: 'Colour Profile' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('Clean and Appetising Coating Finishes');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tabpanel')).toContainText('Suitable for Fast Food, Western Food and Seafood');
});

test('contact us button scrolls to the enquiry form (annotation)', async ({ page }) => {
  await page.goto('/products/japanese-medium-breadcrumbs');
  await page.locator('.show__info .btn').click();
  await expect(page.locator('#enquiry')).toBeInViewport();
});

test('unknown slug 404s', async ({ page }) => {
  const res = await page.goto('/products/does-not-exist');
  expect(res?.status()).toBe(404);
});

test('every product uses the full detail structure (meeting 24 Nov)', async ({ page }) => {
  await page.goto('/products/uk-breadcrumbs');
  await expect(page.locator('.show__title')).toHaveText('UK Breadcrumbs');
  await expect(page.locator('.show__thumbs li')).not.toHaveCount(0);
  await expect(page.locator('.specs__tab')).toHaveCount(4);
  // "Explore other products" lists the other four
  await expect(page.locator('.rcard')).toHaveCount(4);
  await expect(page.locator('.rcard__name')).not.toContainText(['UK Breadcrumbs']);
});
