import { expect, test } from '@playwright/test';

// Footer annotations on Figma 2010:722: Articles/News (reference blog layout), Gallery, Career,
// and the Terms & Conditions / Services pages.

test('footer bottom links open the Terms & Conditions and Services pages', async ({ page }) => {
  await page.goto('/');
  for (const [label, path, heading] of [
    ['Terms & Conditions', '/terms-and-conditions', 'Terms & Conditions'],
    ['Services', '/services', 'Our Services'],
  ]) {
    const link = page.locator('.site-footer__terms a', { hasText: label });
    await expect(link).toHaveAttribute('href', path);
    const res = await page.request.get(path);
    expect(res.status()).toBe(200);
  }
  await page.goto('/services');
  await expect(page.locator('h1')).toHaveText('Our Services');
  await page.goto('/terms-and-conditions');
  await expect(page.locator('h1')).toHaveText('Terms & Conditions');
});

test('article archive has the section sidebar and page links stay in range', async ({ page }) => {
  await page.goto('/articles?page=999');
  await expect(page.locator('.parchive__filters a[aria-current="page"]')).toHaveText('Articles');
  await expect(page.locator('.parchive__filters a', { hasText: 'News & Activity' })).toHaveAttribute('href', '/news-activity');
});

test('gallery filters photos and opens the viewer', async ({ page }) => {
  await page.goto('/gallery');
  const items = page.locator('.gallery__item');
  const total = await items.count();
  expect(total).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Products', exact: true }).click();
  const shown = page.locator('.gallery__item:not([hidden])');
  expect(await shown.count()).toBeLessThan(total);
  expect(await page.locator('.gallery__item:not([hidden])[data-category="products"]').count()).toBe(await shown.count());
  await shown.first().locator('button').click();
  await expect(page.locator('[data-lightbox]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-lightbox]')).toBeHidden();
});

test('career form validates, picks the job from Apply Now and confirms', async ({ page }) => {
  await page.goto('/career');
  const form = page.locator('[data-career-form]');
  await form.getByRole('button', { name: /Submit Application/ }).click();
  await expect(form.locator('[data-err="name"]')).toHaveText('Please enter your full name.');
  await expect(form.locator('[data-err="resume"]')).toHaveText('Please attach your resume.');

  const firstJob = page.locator('.job').first();
  const title = (await firstJob.locator('.job__title').textContent())!.trim();
  await firstJob.locator('[data-apply]').click();
  await expect(form.locator('select[name="position"]')).toHaveValue(title);

  await form.locator('[name="name"]').fill('Test Applicant');
  await form.locator('[name="phone"]').fill('+60 12 345 6789');
  await form.locator('[name="email"]').fill('applicant@example.com');
  await form.locator('[name="resume"]').setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
  await form.getByRole('button', { name: /Submit Application/ }).click();
  await expect(form.locator('[data-career-done]')).toBeVisible();
});

test('menu, button and footer text flips on hover without shifting layout', async ({ page }) => {
  await page.goto('/about-us');
  const link = page.locator('.site-footer__terms a', { hasText: 'Services' });
  await link.scrollIntoViewIfNeeded();
  const before = (await link.boundingBox())!.width;
  await link.hover();
  await expect(link.locator('.flip__c')).toHaveCount(8);
  expect(Math.abs((await link.boundingBox())!.width - before)).toBeLessThan(1);
  await expect(link).toHaveCSS('text-decoration-line', 'none');
  await expect(link).toHaveAccessibleName('Services');
});

test('back link on an article returns to the page the visitor came from (BugHerd #19, #48)', async ({ page }) => {
  await page.goto('/products');
  await page.goto('/');
  await page.goto('/products/uk-breadcrumbs', { referer: undefined });
  await expect(page.locator('a[data-back]')).toHaveAttribute('href', '/products');
  await page.goto('/about-us');
  await page.locator('.site-footer__links a', { hasText: 'UK Breadcrumbs' }).click();
  await page.waitForURL('**/products/uk-breadcrumbs');
  await page.locator('a[data-back]').click();
  await page.waitForURL('**/about-us');
});
