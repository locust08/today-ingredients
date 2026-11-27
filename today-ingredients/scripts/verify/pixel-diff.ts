import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { chromium } from '@playwright/test';

/** Diff two PNGs (cropped to the shared area). Writes the diff image, returns mismatch %. */
export function pixelDiff(actualPng: string, expectedPng: string, outPng: string): { mismatchPct: number } {
  const a = PNG.sync.read(fs.readFileSync(actualPng));
  const e = PNG.sync.read(fs.readFileSync(expectedPng));
  const width = Math.min(a.width, e.width);
  const height = Math.min(a.height, e.height);
  const crop = (img: PNG) => {
    const out = new PNG({ width, height });
    PNG.bitblt(img, out, 0, 0, width, height, 0, 0);
    return out;
  };
  const ac = crop(a), ec = crop(e);
  const diff = new PNG({ width, height });
  const n = pixelmatch(ac.data, ec.data, diff.data, width, height, { threshold: 0.15 });
  fs.writeFileSync(outPng, PNG.sync.write(diff));
  return { mismatchPct: (n / (width * height)) * 100 };
}

const ROUTES: Record<string, string> = {
  home: '/', about: '/about-us', products: '/products', 'product-detail': '/products/japanese-medium-breadcrumbs',
  oem: '/oem-breadcrumbs-solution',
};

// CLI: tsx scripts/verify/pixel-diff.ts <pageKey>
if (process.argv[1] && process.argv[1].endsWith('pixel-diff.ts')) {
  const key = process.argv[2];
  const route = ROUTES[key];
  if (!route) throw new Error(`unknown page key ${key}`);
  const dir = path.join('verification', key);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(`http://localhost:4321${route}`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    imgs.forEach((i) => (i.loading = 'eager'));
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  await page.addStyleTag({ content: '*{animation:none!important;transition:none!important} [data-reveal],[data-reveal]>*,.is-scrub{opacity:1!important;transform:none!important}' });
  await page.screenshot({ path: path.join(dir, 'actual.png'), fullPage: true });
  await browser.close();
  const r = pixelDiff(path.join(dir, 'actual.png'), path.join(dir, 'figma.png'), path.join(dir, 'diff.png'));
  console.log(`${key}: mismatch ${r.mismatchPct.toFixed(2)}%`);
}
