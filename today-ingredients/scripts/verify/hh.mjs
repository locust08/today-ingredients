import { chromium } from '@playwright/test';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 600, height: 900 } });
for (const [u, s] of [['/products', '.page-hero'], ['/oem-breadcrumbs-solution', '.oem-hero']]) { await p.goto('http://localhost:4321' + u); await p.evaluate(() => document.fonts.ready); console.log(u, await p.locator(s).evaluate(e => [e.getBoundingClientRect().height, getComputedStyle(e).paddingBottom, e.querySelector('[class$=__content]')?.getBoundingClientRect().height])); }
await b.close();
