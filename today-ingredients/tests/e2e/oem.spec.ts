import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

const PATH = '/oem-breadcrumbs-solution';

test('geometry gate', async ({ page }) => {
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'oem');
  expect(r.checked).toBeGreaterThan(30);
  expect(r.failures, JSON.stringify(r.failures.slice(0, 8), null, 1)).toEqual([]);
  const f = await checkGeometry(page, 'footer', { offsetY: 6124 });
  expect(f.failures).toEqual([]);
});

test('texture scale tabs', async ({ page }) => {
  await page.goto(PATH);
  const tabs = page.getByRole('tab');
  await expect(tabs).toHaveText(['By Texture Scale', 'By Color Profile', 'By Cooking Application', 'By Client Scale']);
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('Choose by Texture Scale:');
  // Tabs without designed content are disabled and do not hide the panel.
  await tabs.nth(1).click({ force: true });
  await expect(tabs.nth(1)).toHaveAttribute('aria-disabled', 'true');
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toBeVisible();
});

test('comparison table has header Requirement / Recommended Direction / Best For', async ({ page }) => {
  await page.goto(PATH);
  await expect(page.locator('.cmp__table thead th')).toHaveText(['Requirement', 'Recommended Direction', 'Best For']);
  await expect(page.locator('.cmp__table tbody tr')).toHaveCount(7);
});

test('tabs scroll horizontally on mobile (annotation)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(PATH);
  const sc = page.locator('.tex__tabs-scroll');
  await expect(sc).toHaveCSS('overflow-x', 'auto');
  expect(await sc.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
});
