/**
 * Smaller copies of the larger WebP images for phones (<name>-640.webp, <name>-1200.webp) and the
 * list the pages use to offer them (src/data/image-widths.json). Run after adding images.
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const widths = {};
for (const file of walk('public/images').sort()) {
  if (!file.endsWith('.webp') || /-(640|1200)\.webp$/.test(file) || statSync(file).size < 40_000) continue;
  const { width } = await sharp(file).metadata();
  const made = [];
  for (const w of [640, 1200]) {
    if (w >= width * 0.85) continue;
    await sharp(file).resize({ width: w }).webp({ quality: 74, alphaQuality: 85 }).toFile(file.replace(/\.webp$/, `-${w}.webp`));
    made.push(w);
  }
  if (made.length) widths[file.slice('public'.length)] = [...made, width];
}
writeFileSync('src/data/image-widths.json', `${JSON.stringify(widths, null, 1)}\n`);
console.log(`${Object.keys(widths).length} images with smaller copies`);
