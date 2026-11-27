import fs from 'node:fs';
import { PNG } from 'pngjs';

/** tsx side-by-side.ts <figma.png> <actual.png> <out.png> <y0> <y1> [scale] — Figma left, build right. */
const [, , fpath, apath, out, y0s, y1s, scaleS = '0.5'] = process.argv;
const f = PNG.sync.read(fs.readFileSync(fpath));
const a = PNG.sync.read(fs.readFileSync(apath));
const y0 = +y0s, y1 = +y1s, k = +scaleS;
const W = Math.round(1920 * k), H = Math.round((y1 - y0) * k);
const o = new PNG({ width: W * 2 + 10, height: H });
o.data.fill(255);
const put = (src: PNG, ox: number) => {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.min(src.width - 1, Math.floor(x / k)), sy = Math.floor(y0 + y / k);
    if (sy >= src.height) continue;
    const si = (sy * src.width + sx) * 4, di = (y * o.width + ox + x) * 4;
    o.data[di] = src.data[si]; o.data[di + 1] = src.data[si + 1]; o.data[di + 2] = src.data[si + 2]; o.data[di + 3] = 255;
  }
};
put(f, 0); put(a, W + 10);
fs.writeFileSync(out, PNG.sync.write(o));
