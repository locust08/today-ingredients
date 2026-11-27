import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

test('geometry gate', async ({ page }) => {
  await page.goto('/about-us');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'about');
  expect(r.checked).toBeGreaterThan(25);
  expect(r.failures, JSON.stringify(r.failures.slice(0, 8), null, 1)).toEqual([]);
  const f = await checkGeometry(page, 'footer', { offsetY: 4984 });
  expect(f.failures).toEqual([]);
});

test('milestones list has 7 entries', async ({ page }) => {
  await page.goto('/about-us');
  await expect(page.locator('.ms-row__year')).toHaveText(['1989', '1990s', '2000s', '2010s', 'ISO 22000', 'Halal JAKIM', 'Today']);
});

test('annotations applied', async ({ page }) => {
  await page.goto('/about-us');
  await expect(page.locator('.who__pile')).toHaveAttribute('data-reveal', 'right');
  await expect(page.locator('.who__pile')).toHaveAttribute('data-reveal-scrub');
  await expect(page.locator('.vm__cards')).toHaveAttribute('data-reveal', 'stagger');
  await expect(page.locator('.rec__cards')).toHaveAttribute('data-reveal', 'stagger');
  const img = page.locator('.vm-card').first().locator('.vm-card__img img');
  await img.scrollIntoViewIfNeeded();
  await page.locator('.vm-card').first().hover();
  await expect.poll(() => img.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none');
});
