import { test, expect } from '@playwright/test';
import { checkGeometry } from './check-geometry';

const PAGE_PATH = process.env.PAGE_PATH;
const PAGE_KEY = process.env.PAGE_KEY;

test('page geometry within 2px of Figma', async ({ page }) => {
  test.skip(!PAGE_PATH || !PAGE_KEY, 'set PAGE_PATH and PAGE_KEY');
  await page.goto(PAGE_PATH!);
  await page.evaluate(() => document.fonts.ready);
  const { checked, failures } = await checkGeometry(page, PAGE_KEY!);
  expect(checked).toBeGreaterThan(0);
  expect(failures, JSON.stringify(failures.slice(0, 10), null, 2)).toEqual([]);
});
