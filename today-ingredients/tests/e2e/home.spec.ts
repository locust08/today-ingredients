import { test, expect } from '@playwright/test';
import { checkGeometry } from '../../scripts/verify/check-geometry';

test('geometry gate', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const r = await checkGeometry(page, 'home');
  expect(r.checked).toBeGreaterThan(40);
  expect(r.failures, JSON.stringify(r.failures.slice(0, 8), null, 1)).toEqual([]);
});

test('header and footer geometry on home', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const h = await checkGeometry(page, 'header');
  expect(h.failures).toEqual([]);
  const f = await checkGeometry(page, 'footer', { offsetY: 5902 });
  expect(f.checked).toBeGreaterThan(20);
  expect(f.failures, JSON.stringify(f.failures.slice(0, 8), null, 1)).toEqual([]);
});

test('carousel arrows work by keyboard', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('[data-carousel-track]');
  await page.getByRole('button', { name: 'Next products' }).focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
});

test('annotations applied', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero h1')).toHaveAttribute('data-fold-text');
  await expect(page.locator('.hero h1')).toHaveAttribute('aria-label', 'Malaysia’s First Breadcrumbs Manufacturer Since 1989');
  const badge = page.locator('.hero .badge');
  await expect(badge).toHaveAttribute('data-reveal', 'fade');
  expect(Number(await badge.getAttribute('data-reveal-delay'))).toBeGreaterThan(0);
  await expect(page.locator('.hero__actions')).toHaveAttribute('data-reveal', 'stagger');
  await expect(page.locator('.about-intro__header')).toHaveAttribute('data-reveal', 'stagger');
  await expect(page.locator('.about-intro__photo')).toHaveCount(2);
  // 4065:2055 circular animation (BugHerd #74). 4007:619 autoplay slider (BugHerd #31).
  await expect(page.locator('.foods__wheel')).toHaveCSS('animation-name', 'foods-wheel');
  await expect(page.locator('[data-slider] [data-slide]')).toHaveCount(3);
  await expect(page.locator('.testimonials__crumbs--right')).toHaveAttribute('data-reveal', 'right');
  await expect(page.locator('.testimonials__crumbs--left')).toHaveAttribute('data-reveal', 'left');
});

test('performance card plays a muted video behind its text (BugHerd #8, #28)', async ({ page }) => {
  await page.goto('/');
  const video = page.locator('.card--perf video');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBe(true);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop)).toBe(true);
  await expect(page.locator('.card--perf h3')).toBeVisible();
});

test('no annotation text or figma tags leak into html', async ({ page }) => {
  await page.goto('/');
  const html = await page.content();
  expect(html).not.toContain('data-annotations');
});
