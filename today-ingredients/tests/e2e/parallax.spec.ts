import { expect, test, type Page } from '@playwright/test';

// BugHerd #5 and #7: photos drift with the cursor, like the About section on the Chemlab homepage.

const shift = (page: Page, sel: string) =>
  page.locator(sel).evaluate((el) => {
    const [x = 0, y = 0] = getComputedStyle(el).translate.split(' ').map(parseFloat);
    return { x: x || 0, y: y || 0 };
  });

for (const [path, section] of [['/', '.about-intro'], ['/about-us', '.ms']] as const) {
  test(`${path}: photos move against the cursor, the front one further`, async ({ page }) => {
    await page.goto(path);
    const photos = page.locator(`${section} [data-depth]`);
    await expect(photos).toHaveCount(2);
    await photos.first().evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(1500);
    const box = (await page.locator(section).boundingBox())!;
    const y = (await photos.first().boundingBox())!.y + 40;
    await page.mouse.move(box.x + box.width - 10, y);
    await expect.poll(async () => (await shift(page, `${section} [data-depth="30"]`)).x).toBeLessThan(-20);
    const back = (await shift(page, `${section} [data-depth="14"]`)).x;
    expect(back).toBeLessThan(-8);
    expect(back).toBeGreaterThan(-15);
    // Leaving the section brings them home.
    await page.mouse.move(box.x + box.width / 2, 20);
    await expect.poll(async () => Math.abs((await shift(page, `${section} [data-depth="30"]`)).x)).toBeLessThan(0.5);
  });
}

test('no movement under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const photo = page.locator('.about-intro [data-depth="30"]');
  await photo.scrollIntoViewIfNeeded();
  await photo.hover();
  await page.mouse.move(1800, 400);
  await page.waitForTimeout(500);
  expect(await shift(page, '.about-intro [data-depth="30"]')).toEqual({ x: 0, y: 0 });
});
