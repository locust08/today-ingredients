import { chromium } from '@playwright/test';
const [,, url, w = '1920'] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: 1000 } });
await p.goto(url); await p.evaluate(() => document.fonts.ready);
console.log('scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth));
console.log(JSON.stringify(await p.$$eval('body *', (els, W) => els.filter(e => { const r = e.getBoundingClientRect(); return r.right > W + 1 && r.width > 0; }).map(e => { let a = e; while (a.parentElement && a.parentElement.getBoundingClientRect().right > W + 1) a = a.parentElement; return (a.className || a.tagName) + ''; }).filter((v, i, s) => s.indexOf(v) === i).slice(0, 15), +w)));
await b.close();
