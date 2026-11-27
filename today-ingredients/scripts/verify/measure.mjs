import { chromium } from '@playwright/test';
const [,, url, sel] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto(url); await p.evaluate(() => document.fonts.ready);
console.log(JSON.stringify(await p.$$eval(sel, els => els.map(e => { const r = e.getBoundingClientRect(); return [e.getAttribute('data-figma') || e.className, +r.x.toFixed(1), +r.y.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1)]; }))));
await b.close();
