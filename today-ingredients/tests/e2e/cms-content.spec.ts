import { test, expect } from '@playwright/test';
import { EmDashClient } from 'emdash/client';

// Fixed page text and images are editable in the "pages" collection (needs the local CMS filled by
// scripts/cms/content-model.mjs). Each test restores what it changed.
type Row = { key: string; value?: string; image?: unknown };
const connect = (baseURL: string) => new EmDashClient({ baseUrl: baseURL, devBypass: true });

async function withHomeRows(client: EmDashClient, field: 'texts' | 'images', key: string, patch: Partial<Row>, check: () => Promise<void>) {
  const home = await client.get('pages', 'home', { raw: true });
  const original = home.data[field] as Row[];
  expect(original.map((r) => r.key)).toContain(key);
  const save = async (rows: Row[]) => {
    await client.update('pages', home.id, { data: { [field]: rows } });
    await client.publish('pages', home.id);
  };
  try {
    await save(original.map((r) => (r.key === key ? { ...r, ...patch } : r)));
    await check();
  } finally {
    await save(original);
  }
}

test('an edited home page text shows on the page', async ({ page, baseURL }) => {
  await withHomeRows(connect(baseURL!), 'texts', 'heritage.badge', { value: 'Edited in the CMS' }, async () => {
    await page.goto('/');
    await expect(page.locator('.about-intro .badge')).toHaveText('Edited in the CMS');
  });
  await page.goto('/');
  await expect(page.locator('.about-intro .badge')).toHaveText('Our Heritage');
});

test('a replaced home page photo shows on the page', async ({ page, baseURL }) => {
  const client = connect(baseURL!);
  const [photo] = (await client.list('gallery', { limit: 1 })).items;
  const image = (await client.get('gallery', photo.id, { raw: true })).data.image;
  const img = page.locator('.about-intro__photo--1 img');
  await withHomeRows(client, 'images', 'heritage.photo1', { image }, async () => {
    await page.goto('/');
    await expect(img).toHaveAttribute('src', /_emdash/);
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });
  await page.goto('/');
  await expect(img).toHaveAttribute('src', '/images/home/about-photo-1.webp');
});
