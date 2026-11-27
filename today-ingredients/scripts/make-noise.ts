/**
 * Generate tiled noise backgrounds that reproduce Figma's NOISE effect as it
 * renders on this design (means and spread measured from the Figma page render):
 *   noise light bg on #FEF6E6 -> mean rgb(254, 239.2, 205.0), sd (0, 2.0, 6.6)
 *   Noise green bg on #003B09 -> mean rgb(0, 51.5, 8.0),     sd (0, 2.0, 0.5)
 * Usage: npx tsx scripts/make-noise.ts
 */
import fs from 'node:fs';
import { PNG } from 'pngjs';

let seed = 1234567;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const gauss = () => {
  const u = Math.max(rand(), 1e-9), v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const clamp = (x: number) => Math.max(0, Math.min(255, Math.round(x)));

function tile(file: string, mean: [number, number, number], sd: [number, number, number], size = 160) {
  const png = new PNG({ width: size, height: size });
  for (let i = 0; i < size * size; i++) {
    const n = gauss();
    png.data[i * 4] = clamp(mean[0] + sd[0] * n);
    png.data[i * 4 + 1] = clamp(mean[1] + sd[1] * n);
    png.data[i * 4 + 2] = clamp(mean[2] + sd[2] * n);
    png.data[i * 4 + 3] = 255;
  }
  fs.writeFileSync(file, PNG.sync.write(png));
}

tile('public/images/shared/noise-light.png', [254, 239.2, 205], [0, 2, 6.6]);
tile('public/images/shared/noise-green.png', [0, 51.5, 8], [0, 2, 0.5]);
console.log('ok');
