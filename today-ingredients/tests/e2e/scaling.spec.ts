import { test, expect } from '@playwright/test';

for (const [w, fs] of [[1920, 16], [1024, 1024 / 120], [1023, 16], [375, 16]] as const) {
  test(`root font-size at ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('/');
    const px = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    expect(px).toBeCloseTo(fs, 1);
  });
}
