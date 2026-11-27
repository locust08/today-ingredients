import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { compareBox, scaleBox, type Box } from './geometry';

export type GeometryFailure = { id: string; expected: Box; actual: Box; dx: number; dy: number; dw: number; dh: number };

/**
 * Compare every [data-figma] element on the current page with the Figma fixture
 * `verification/figma-boxes/<pageKey>.json`. `offsetY` shifts expectations when a
 * fixture frame is placed lower on the built page (e.g. a hero-only frame under a header).
 */
export async function checkGeometry(page: Page, pageKey: string, opts: { tolerancePx?: number; offsetY?: number } = {}) {
  const fixturePath = path.join('verification', 'figma-boxes', `${pageKey}.json`);
  const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8')) as { frameId: string; boxes: Record<string, Box> };
  const viewportWidth = page.viewportSize()!.width;
  // Measure the settled layout: no reveal offsets, no running animations.
  await page.addStyleTag({
    content:
      '[data-reveal],[data-reveal]>*,.is-scrub{opacity:1!important;transform:none!important;transition:none!important}' +
      '.fold__char,.foods__spin{animation:none!important}',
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
    if (!raw) continue;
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
