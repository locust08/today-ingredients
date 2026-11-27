import fs from 'node:fs';
import path from 'node:path';
import { absoluteBoxes } from './geometry';

/** Page key -> Figma frame id on page "V1 - New" (boxes relative to the frame). */
export const FRAMES: Record<string, string> = {
  home: '2019:722',
  about: '4014:834',
  products: '4015:1286',
  'product-detail': '4015:1469',
  oem: '4030:1410',
};

/** Shared components: fixture key -> [xml file, root symbol id]. Boxes relative to the symbol. */
export const SHARED: Record<string, [string, string]> = {
  header: ['header.xml', '112:236'],
  footer: ['footer.xml', '93:56'],
};

const dir = path.join('verification', 'figma-boxes');
const canvas = fs.readFileSync(path.join(dir, 'canvas-v1.xml'), 'utf8');

const write = (key: string, frameId: string, xml: string) => {
  const boxes = absoluteBoxes(xml, frameId);
  fs.writeFileSync(path.join(dir, `${key}.json`), JSON.stringify({ frameId, boxes }, null, 1));
  console.log(key, Object.keys(boxes).length);
};

for (const [key, frameId] of Object.entries(FRAMES)) write(key, frameId, canvas);
for (const [key, [file, rootId]] of Object.entries(SHARED)) write(key, rootId, fs.readFileSync(path.join(dir, file), 'utf8'));
