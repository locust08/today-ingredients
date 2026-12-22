import { expect, test } from '@playwright/test';

// BugHerd #84 and #85 (22 December 2026): new address and phone number.
const address = 'No.6, Lorong Sungai Puloh 7/KU6, Kawasan Perindustrian Sungai Puloh, 42200 Klang, Selangor Darul Ehsan, Malaysia.';

test('footer, contact and terms pages show the new address and phone, and nothing shows the old ones', async ({ page }) => {
  for (const path of ['/', '/about-us', '/contact-us', '/terms-and-conditions']) {
    await page.goto(path);
    const footer = page.locator('.site-footer__contact');
    await expect(footer).toContainText(address);
    await expect(footer.locator('a[href="tel:+60332910386"]')).toHaveText('+603-3291 0386');
    const html = await page.content();
    expect(html, path).not.toMatch(/Keramat|3291[ -]?4843|32914843|42100/);
  }
  await page.goto('/contact-us');
  await expect(page.locator('.contact__list')).toContainText(address);
  await expect(page.locator('.contact__list a[href="tel:+60332910386"]')).toBeVisible();
  const map = await page.locator('.contact__list a[target="_blank"]').getAttribute('href');
  expect(decodeURIComponent(map!)).toContain('Lorong Sungai Puloh 7/KU6');
  const org = JSON.parse((await page.locator('script[type="application/ld+json"]').allTextContents()).find((t) => t.includes('"Organization"'))!)['@graph'][0];
  expect(org.telephone).toBe('+60332910386');
  expect(org.address).toMatchObject({ streetAddress: 'No.6, Lorong Sungai Puloh 7/KU6, Kawasan Perindustrian Sungai Puloh', postalCode: '42200', addressLocality: 'Klang' });
});
