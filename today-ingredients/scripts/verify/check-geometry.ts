import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { compareBox, scaleBox, type Box } from './geometry';

export type GeometryFailure = { id: string; expected: Box; actual: Box; dx: number; dy: number; dw: number; dh: number };

/**
 * Figma nodes whose built geometry was changed on purpose after the client meeting
 * (see docs/mismatches.md). They keep their data-figma tags but are not compared.
 */
export const INTENTIONAL_CHANGES: Record<string, Record<string, string>> = {
  home: {
    '4007:619': 'testimonial card is now a marquee card (600 wide, left-aligned)',
    '4007:622': 'testimonial quote inside the marquee card',
    '4007:623': 'testimonial attribution inside the marquee card',
  },
  about: {
    '4081:1708': 'Vision & Mission content moved up 30px, card photos 375px tall (first image bigger)',
    '4014:867': 'Vision & Mission head moved up 30px',
    '4014:870': 'Vision & Mission title moved up 30px',
    '4014:871': 'Vision & Mission cards: photos 300 -> 375px',
    '4014:872': 'Vision card: photo 300 -> 375px',
    '4014:876': 'Vision title below the taller photo',
    '4014:878': 'Mission card: photo 300 -> 375px',
    '4014:882': 'Mission title below the taller photo',
  },
};

/**
 * Compare every [data-figma] element on the current page with the Figma fixture
 * `verification/figma-boxes/<pageKey>.json`. `offsetY` shifts expectations when a
 * fixture frame is placed lower on the built page (e.g. a hero-only frame under a header).
 */
export async function checkGeometry(page: Page, pageKey: string, opts: { tolerancePx?: number; offsetY?: number } = {}) {
  const skip = INTENTIONAL_CHANGES[pageKey] ?? {};
  const fixturePath = path.join('verification', 'figma-boxes', `${pageKey}.json`);
  const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8')) as { frameId: string; boxes: Record<string, Box> };
  const viewportWidth = page.viewportSize()!.width;
  // Measure the settled layout: no reveal offsets, no running animations.
  // Only reveal types that move the element itself lose their transform; a "stagger" or
  // "fade" container keeps its own (e.g. translateX(-50%) centring).
  await page.addStyleTag({
    content:
      '[data-reveal],[data-reveal]>*,.is-scrub{opacity:1!important;transition:none!important}' +
      '[data-reveal=up],[data-reveal=left],[data-reveal=right],[data-reveal=stagger]>*,.is-scrub{transform:none!important}' +
      '.fold__char,.foods__wheel,.foods__upright,.tmarquee__track{animation:none!important}',
  });
  const actuals = await page.$$eval('[data-figma]', (els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { id: el.getAttribute('data-figma')!, x: r.left + window.scrollX, y: r.top + window.scrollY, width: r.width, height: r.height };
    }),
  );
  const failures: GeometryFailure[] = [];
  let checked = 0;
  for (const a of actuals) {
    const raw = fixture.boxes[a.id];
    if (!raw || a.id in skip) continue;
    checked++;
    const expected = scaleBox({ ...raw, y: raw.y + (opts.offsetY ?? 0) }, viewportWidth);
    const actual = { x: a.x, y: a.y, width: a.width, height: a.height };
    const res = compareBox(actual, expected, opts.tolerancePx ?? 2);
    if (!res.ok) failures.push({ id: a.id, expected, actual, dx: res.dx, dy: res.dy, dw: res.dw, dh: res.dh });
  }
  const outDir = path.join('verification', pageKey);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `geometry-${viewportWidth}.json`), JSON.stringify({ checked, failures }, null, 2));
  return { checked, failures };
}
