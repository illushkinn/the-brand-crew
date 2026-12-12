import { test, expect } from '@playwright/test';

test.describe('Hero Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Dismiss preloader if present
    await page.evaluate(() => {
      const pw = document.getElementById('preloader-wrapper');
      if (pw && !pw.classList.contains('is-dismissed')) {
        pw.classList.add('is-dismissed');
        pw.style.display = 'none';
      }
    });
  });

  test('has correct title', async ({ page }) => {
    // 'garpan' y 'laburan' vuelven como copy del hero (pedido explícito).
    await expect(page.locator('h1.hero-title')).toContainText('Páginas web que');
    await expect(page.locator('h1.hero-title')).toContainText('garpan');
  });

  test('has subtitle', async ({ page }) => {
    await expect(page.locator('.hero-sub')).toBeVisible();
  });

  test('hero CTA button has correct text', async ({ page }) => {
    const cta = page.locator('.hero-actions .btn-premium').first();
    await expect(cta).toBeVisible();
    await expect(cta).toHaveText(/Contacto/i);
  });

  test('hero has no price', async ({ page }) => {
    await expect(page.locator('.hero .current-price')).toHaveCount(0);
  });

  test('wide screens (>=1440): seal shrinks and shifts right, text grows slightly', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.reload();
    await page.waitForTimeout(600);

    const wide = await page.evaluate(() => {
      const ring = document.querySelector('.hero-logo-ring')!;
      const logo = document.querySelector('.hero-logo')!;
      const title = document.querySelector('.hero-title')!;
      const sub = document.querySelector('.hero-sub')!;
      const r = ring.getBoundingClientRect();
      return {
        scale: getComputedStyle(ring).scale,
        translateX: parseFloat(getComputedStyle(logo).translate) || 0,
        ringW: r.width,
        ringRight: r.right,
        titleFs: parseFloat(getComputedStyle(title).fontSize),
        subFs: parseFloat(getComputedStyle(sub).fontSize),
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });

    expect(wide.scale).toBe('0.82');
    expect(wide.translateX).toBeGreaterThanOrEqual(32);
    expect(wide.ringW).toBeLessThan(480);
    expect(wide.titleFs).toBeGreaterThanOrEqual(80);
    expect(wide.subFs).toBeGreaterThan(31.2);
    expect(wide.overflowX).toBeLessThanOrEqual(1);
  });

  test('mobile hero text is slightly larger and still fits at 320/360/390', async ({ page }) => {
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.reload();
      await page.waitForTimeout(500);

      const m = await page.evaluate(() => {
        const title = document.querySelector('.hero-title')!;
        const sub = document.querySelector('.hero-sub')!;
        const tag = document.querySelector('.hero-b2b-tags .tag-b2b')!;
        const nowrap = title.querySelector('.nowrap')!;
        const hero = document.querySelector('.hero')!.getBoundingClientRect();
        const line = nowrap.getBoundingClientRect();
        return {
          titleFs: parseFloat(getComputedStyle(title).fontSize),
          subFs: parseFloat(getComputedStyle(sub).fontSize),
          tagFs: parseFloat(getComputedStyle(tag).fontSize),
          lineFits: line.right <= hero.right + 1,
          overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });

      expect(m.titleFs).toBeGreaterThanOrEqual(38.4);
      expect(m.subFs).toBeGreaterThanOrEqual(22);
      expect(m.tagFs).toBeGreaterThanOrEqual(12);
      expect(m.lineFits).toBe(true);
      expect(m.overflowX).toBeLessThanOrEqual(1);
    }
  });

  test('below 1440 the wide hero adjustments do not apply', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.reload();
    await page.waitForTimeout(600);

    const narrow = await page.evaluate(() => {
      const ring = document.querySelector('.hero-logo-ring')!;
      const title = document.querySelector('.hero-title')!;
      return {
        scale: getComputedStyle(ring).scale,
        titleFs: parseFloat(getComputedStyle(title).fontSize),
      };
    });

    expect(narrow.scale).toBe('none');
    expect(narrow.titleFs).toBeLessThanOrEqual(76.8 + 0.1);
  });
});
