import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

const alpha = (c: string) => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return 1;
  const parts = m[1].split(',').map((s) => s.trim());
  return parts.length === 4 ? Number(parts[3]) : 1;
};

test('header is transparent on home and footer-coloured on about', async ({ page }) => {
  await page.goto('/');
  const homeBg = await page.locator('header.site-header').evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(alpha(homeBg)).toBe(0);
  await page.goto('/about-us');
  const aboutBg = await page.locator('header.site-header').evaluate((el) => getComputedStyle(el).backgroundColor);
  // Client meeting: dark header uses the footer colour (--color-green-dark-active).
  expect(aboutBg).toBe('rgb(0, 44, 7)');
});

test('header geometry within 2px of Figma', async ({ page }) => {
  await page.goto('/about-us');
  await page.evaluate(() => document.fonts.ready);
  const { checked, failures } = await checkGeometry(page, 'header');
  expect(checked).toBeGreaterThan(4);
  expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
});

test('dropdown opens on focus/enter and closes on escape', async ({ page }) => {
  await page.goto('/about-us');
  const trigger = page.getByRole('button', { name: 'Products menu' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const menu = page.locator('#nav-products');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('link')).toHaveText([
    'UK Breadcrumbs',
    'Harder Breadcrumbs',
    'Medium Hard Breadcrumbs',
    'Japanese Medium Breadcrumbs',
    'Japanese Style Breadcrumbs',
  ]);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('next blocked when required empty', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('form.enquiry-form');
  await form.getByRole('button', { name: 'Next' }).click();
  await expect(form.locator('[data-step="1"]')).toBeVisible();
  await expect(form.getByLabel('Full Name')).toHaveAttribute('aria-invalid', 'true');
});

test('enter does not reload', async ({ page }) => {
  await page.goto('/');
  let navigations = 0;
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) navigations++; });
  await page.locator('form.enquiry-form').getByLabel('Full Name').fill('Test');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  expect(navigations).toBe(0);
});

test('form completes without network', async ({ page }) => {
  await page.goto('/');
  const nonGet: string[] = [];
  page.on('request', (r) => { if (r.method() !== 'GET') nonGet.push(r.url()); });
  const form = page.locator('form.enquiry-form');
  await form.getByLabel('Full Name').fill('Ali Ahmad');
  await form.getByLabel('Email Address').fill('ali@example.com');
  await form.getByLabel('Phone Number').fill('+60 12-345 6789');
  await form.getByRole('button', { name: 'Next' }).click();
  await expect(form.locator('[data-step="2"]')).toBeVisible();
  // Product Enquiry is selected by default and shows the product list.
  await expect(form.getByText('Interested Products')).toBeVisible();
  // Required step-2 fields block submission (BugHerd #49).
  await form.getByRole('button', { name: 'Submit' }).click();
  await expect(form.getByText('Please choose at least one product.')).toBeVisible();
  await form.getByText('Export / Distribution').click();
  await expect(form.getByLabel('Destination Address')).toBeVisible();
  await expect(form.getByText('Interested Products')).toBeHidden();
  await form.getByLabel('Destination Address').fill('Singapore');
  await form.getByLabel('Message / Product Requirements').fill('Need 2 tonnes monthly.');
  await form.getByText('I agree to the Privacy Policy').click();
  await form.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Thank you')).toBeVisible();
  expect(nonGet).toEqual([]);
});

test('mobile menu at 375', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/about-us');
  const burger = page.getByRole('button', { name: 'Open menu' });
  await expect(burger).toBeVisible();
  await expect(page.locator('.site-nav')).toBeHidden();
  await burger.click();
  const panel = page.locator('#mobile-menu');
  await expect(panel).toBeVisible();
  for (const label of ['About Us', 'Products', 'OEM Breadcrumbs Solution', 'Resources', 'Contact Us']) {
    await expect(panel.getByText(label, { exact: true }).first()).toBeVisible();
  }
});
