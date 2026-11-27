import { test, expect } from '@playwright/test';

test('dropdown opened by hover stays open when clicked', async ({ page }) => {
  await page.goto('/about-us');
  const toggle = page.getByRole('button', { name: 'Resources menu' });
  await toggle.hover();
  await expect(page.locator('#nav-resources')).toBeVisible();
  await toggle.click();
  await expect(page.locator('#nav-resources')).toBeVisible();
});

test('enter in a step-2 field does not submit', async ({ page }) => {
  await page.goto('/contact-us');
  const form = page.locator('form.enquiry-form');
  await form.getByLabel('Full Name').fill('Ali');
  await form.getByLabel('Email Address').fill('ali@example.com');
  await form.getByLabel('Phone Number').fill('0123456789');
  await form.getByRole('button', { name: 'Next' }).click();
  await form.getByText('I agree to the Privacy Policy').click();
  await form.getByText('Export / Distribution').click();
  await form.getByLabel('Destination Address').fill('Singapore');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Thank you')).toBeHidden();
  await expect(form.locator('[data-step="2"]')).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('form submit does not put personal data in the URL', async ({ page }) => {
    await page.goto('/contact-us');
    const name = page.locator('#enq-name');
    await name.fill('Jane');
    await name.press('Enter');
    await page.waitForLoadState();
    expect(page.url()).not.toContain('Jane');
  });
});
