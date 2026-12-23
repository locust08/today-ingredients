import { expect, test } from '@playwright/test';
import { EmDashClient } from 'emdash/client';

// Client feedback (23 December): manage related products, categories, gallery and careers in the CMS.
// Needs the content types from scripts/cms/content-model.mjs. Every change is undone.

test.describe.configure({ mode: 'serial' });
const client = (baseURL: string) => new EmDashClient({ baseUrl: baseURL, devBypass: true });
const req = (c: EmDashClient, m: string, p: string, b?: unknown) => (c as unknown as { request: (m: string, p: string, b?: unknown) => Promise<any> }).request(m, p, b);

test('related products show at most four, or the ones picked', async ({ page, baseURL }) => {
  const c = client(baseURL!);
  const uk = await c.get('products', 'uk-breadcrumbs', { raw: true });
  const pick = (await c.get('products', 'japanese-style-breadcrumbs', { raw: true })).id;
  const set = async (ids: string[]) => {
    await req(c, 'PUT', `/content/products/${uk.id}`, { references: { related: ids }, overrideLock: true });
    await c.publish('products', uk.id, { overrideLock: true });
  };
  const extra = await c.create('products', { slug: `zz-extra-${Date.now()}`, data: { title: 'ZZ Extra Product', order: 99 } });
  try {
    await c.publish('products', extra.id);
    await page.goto('/products/uk-breadcrumbs');
    await expect(page.locator('.rcard')).toHaveCount(4);
    await set([pick]);
    await page.reload();
    await expect(page.locator('.rcard__name')).toHaveText(['Japanese Style Breadcrumbs']);
  } finally {
    await set([]);
    await c.delete('products', extra.id);
  }
});

test('an editor category appears on the articles page and filters it', async ({ page, baseURL }) => {
  const c = client(baseURL!);
  await req(c, 'POST', '/taxonomies/category/terms', { slug: 'zz-test', label: 'ZZ Test Category', description: 'Short description of the category.' });
  const post = await c.get('posts', 'panko-vs-regular-breadcrumbs', { raw: true });
  const term = (await req(c, 'GET', '/taxonomies/category/terms')).terms.find((t: { slug: string }) => t.slug === 'zz-test');
  try {
    await req(c, 'POST', `/content/posts/${post.id}/terms/category`, { termIds: [term.id] });
    await page.goto('/articles');
    await page.getByRole('link', { name: 'ZZ Test Category' }).click();
    await expect(page.locator('.parchive__title')).toHaveText('ZZ Test Category');
    await expect(page.locator('.parchive__about')).toHaveText('Short description of the category.');
    await expect(page.locator('.post-card')).toHaveCount(1);
  } finally {
    await req(c, 'POST', `/content/posts/${post.id}/terms/category`, { termIds: [] });
    await req(c, 'DELETE', '/taxonomies/category/terms/zz-test');
  }
});

test('a new job opening shows on the career page', async ({ page, baseURL }) => {
  const c = client(baseURL!);
  const job = await c.create('careers', { slug: `zz-job-${Date.now()}`, data: { title: 'ZZ Test Job', job_type: 'Part time', responsibilities: 'First duty\nSecond duty', order: 99 } });
  try {
    await c.publish('careers', job.id);
    await page.goto('/career');
    const card = page.locator('.job', { hasText: 'ZZ Test Job' });
    await card.locator('summary').click();
    await expect(card.locator('li')).toHaveText(['First duty', 'Second duty']);
    await expect(page.locator('#apply-position option', { hasText: 'ZZ Test Job' })).toHaveCount(1);
  } finally {
    await c.delete('careers', job.id);
  }
});

test('gallery photos come from the CMS with their categories', async ({ page }) => {
  await page.goto('/gallery');
  await expect(page.locator('.gallery__item img').first()).toHaveAttribute('src', /_emdash%2Fapi%2Fmedia/);
  await page.getByRole('button', { name: 'Products', exact: true }).click();
  await expect(page.locator('.gallery__about')).toHaveText('Our breadcrumbs and coated products.');
});
