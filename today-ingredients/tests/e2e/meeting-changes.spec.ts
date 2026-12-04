import { test, expect, type Page, type Locator } from '@playwright/test';

/** Behaviour agreed in the client meeting (sticky header, drag sliders, marquee, wheel, hovers). */

const FOOTER_GREEN = 'rgb(0, 44, 7)';
const bg = (l: Locator) => l.evaluate((el) => getComputedStyle(el).backgroundColor);

async function mouseDrag(page: Page, target: Locator, dx: number) {
  const box = (await target.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) {
    await page.mouse.move(x + (dx * i) / 20, y);
    await page.waitForTimeout(16);
  }
  await page.mouse.up();
}

test.describe('sticky header', () => {
  test('dark header stays at the top in the footer colour', async ({ page }) => {
    await page.goto('/about-us');
    const header = page.locator('header.site-header');
    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect.poll(async () => (await header.boundingBox())!.y).toBe(0);
    expect(await bg(header)).toBe(FOOTER_GREEN);
  });

  test('home header turns solid as soon as the page scrolls (BugHerd #26)', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header.site-header');
    await expect(header).not.toHaveClass(/is-solid/);
    await page.evaluate(() => window.scrollTo(0, 60));
    await expect(header).toHaveClass(/is-solid/);
    await expect.poll(() => bg(header)).toBe(FOOTER_GREEN);
    expect((await header.boundingBox())!.y).toBe(0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).not.toHaveClass(/is-solid/);
  });

  test('anchor targets clear the header', async ({ page }) => {
    await page.goto('/#enquiry');
    await expect.poll(async () => (await page.locator('#enquiry').boundingBox())!.y).toBeGreaterThanOrEqual(130);
  });

  test('mobile menu still opens over a scrolled page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    expect((await page.locator('header.site-header').boundingBox())!.y).toBe(0);
  });
});

test.describe('products carousel', () => {
  test('mouse drag scrolls, snaps to a card and does not follow the link', async ({ page }) => {
    await page.goto('/');
    const track = page.locator('[data-carousel-track]');
    await track.scrollIntoViewIfNeeded();
    await mouseDrag(page, track.locator('.pcard').nth(1), -700);
    await page.waitForTimeout(1200);
    expect(page.url()).not.toContain('/products/');
    const { left, snaps } = await track.evaluate((el) => {
      const tr = el.getBoundingClientRect();
      const max = el.scrollWidth - el.clientWidth;
      return {
        left: el.scrollLeft,
        snaps: Array.from(el.querySelectorAll('.pcard')).map((c) => Math.min(max, c.getBoundingClientRect().left - tr.left + el.scrollLeft)),
      };
    });
    expect(left).toBeGreaterThan(100);
    expect(Math.min(...snaps.map((s) => Math.abs(s - left)))).toBeLessThan(2);
  });

  test('no autoplay', async ({ page }) => {
    await page.goto('/');
    const track = page.locator('[data-carousel-track]');
    await page.waitForTimeout(2500);
    expect(await track.evaluate((el) => el.scrollLeft)).toBe(0);
  });

  test('card hover zooms the image', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.pcard').first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await expect.poll(() => card.locator('.pcard__img img').evaluate((el) => getComputedStyle(el).transform)).not.toBe('none');
  });
});

test.describe('testimonials slider (BugHerd #31, Figma 4007:612)', () => {
  test('one centred testimonial; arrows step through all three', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-slide]')).toHaveCount(3);
    const current = page.locator('[data-slide].is-current');
    await expect(current).toHaveCount(1);
    await expect(current).toContainText('Chef Kenji Wong');
    await page.getByRole('button', { name: 'Next testimonial' }).click();
    await expect(current).toContainText('Hj. Ahmad Ridzuan');
    await page.getByRole('button', { name: 'Previous testimonial' }).click();
    await page.getByRole('button', { name: 'Previous testimonial' }).click();
    await expect(current).toContainText('Linus Sterling');
  });

  test('autoplays, and the pause button stops it', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    const current = page.locator('[data-slide].is-current');
    await page.clock.runFor(7500);
    await expect(current).toContainText('Hj. Ahmad Ridzuan');
    await page.getByRole('button', { name: 'Pause testimonials' }).click();
    await page.mouse.move(0, 0);
    await page.clock.runFor(20000);
    await expect(current).toContainText('Hj. Ahmad Ridzuan');
  });
});

test('breadcrumb styles wheel: foods ride a rotating hub (BugHerd #74)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.foods__item')).toHaveCount(12);
  await expect(page.locator('.foods__wheel')).toHaveCSS('animation-name', 'foods-wheel');
  await expect(page.locator('.foods__upright').first()).toHaveCSS('animation-direction', 'reverse');
});

test.describe('OEM', () => {
  const PATH = '/oem-breadcrumbs-solution';

  test('R&D steps: no pagination dots, still draggable (BugHerd #47)', async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator('[data-rd-dot], .rd__dots')).toHaveCount(0);
    const track = page.locator('[data-rd-track]');
    await track.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await mouseDrag(page, page.locator('[data-rd-card]').first(), -500);
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
  });

  test('image cards lift on hover', async ({ page }) => {
    await page.goto(PATH);
    const card = page.locator('.suit__card').nth(1);
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await card.hover();
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).translate)).toBe('0px -6px');
    const photo = page.locator('.bulk__photo-inner').first();
    await photo.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await photo.hover({ position: { x: 60, y: 60 } });
    await expect.poll(() => photo.evaluate((el) => getComputedStyle(el).translate)).toBe('0px -6px');
  });
});

test('About: first image is bigger (375 of 1920 design px)', async ({ page }) => {
  await page.goto('/about-us');
  const h = await page.locator('.vm-card__img').first().evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeCloseTo(375, 0);
});
