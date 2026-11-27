// node tile.mjs <in.png> <out.png> <cols>
import fs from 'node:fs'; import { PNG } from 'pngjs';
const [,, inp, out, colsS = '4'] = process.argv; const cols = +colsS;
const a = PNG.sync.read(fs.readFileSync(inp)); const H = Math.ceil(a.height / cols), W = a.width;
const o = new PNG({ width: W * cols + 10 * (cols - 1), height: H }); o.data.fill(255);
for (let c = 0; c < cols; c++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const sy = c * H + y; if (sy >= a.height) continue; const si = (sy * W + x) * 4, di = (y * o.width + c * (W + 10) + x) * 4; for (let k = 0; k < 4; k++) o.data[di + k] = a.data[si + k]; }
fs.writeFileSync(out, PNG.sync.write(o));
