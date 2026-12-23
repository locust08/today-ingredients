/**
 * Phone copies of the WebP images and the sizes the pages declare (src/data/image-sizes.json):
 *  - <name>-640.webp / <name>-1200.webp for the larger images;
 *  - <name>-phone.webp, a tall crop of each page banner, at the position phones show.
 * Run after adding images.
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
// Banners and the horizontal position (0 left, 1 right) shown on phones.
const banners = {
  '/images/home/hero-bg.webp': 0.5, '/images/oem/hero-bg.webp': 0.27,
  '/images/about/hero-bg.webp': 1, '/images/products/archive-hero-bg.webp': 1, '/images/articles/hero-bg.webp': 1,
  '/images/news-activity/hero-bg.webp': 1, '/images/gallery/hero-bg.webp': 1, '/images/career/hero-bg.webp': 1,
};
const sizes = {};
for (const file of walk('public/images').sort()) {
  if (!file.endsWith('.webp') || /-(640|1200|phone)\.webp$/.test(file)) continue;
  const url = file.slice('public'.length);
  const { width, height } = await sharp(file).metadata();
  const copies = [];
  if (statSync(file).size >= 40_000) {
    for (const w of [640, 1200]) {
      if (w >= width * 0.85) continue;
      await sharp(file).resize({ width: w }).webp({ quality: 74, alphaQuality: 85 }).toFile(file.replace(/\.webp$/, `-${w}.webp`));
      copies.push(w);
    }
  }
  sizes[url] = { w: width, h: height, ...(copies.length ? { copies } : {}) };
  if (url in banners) {
    const cw = Math.min(width, Math.round((height * 2) / 3));
    await sharp(file).extract({ left: Math.round((width - cw) * banners[url]), top: 0, width: cw, height }).webp({ quality: 68 }).toFile(file.replace(/\.webp$/, '-phone.webp'));
    sizes[url].phone = true;
  }
}
writeFileSync('src/data/image-sizes.json', `${JSON.stringify(sizes, null, 1)}\n`);
console.log(`${Object.keys(sizes).length} images`);
