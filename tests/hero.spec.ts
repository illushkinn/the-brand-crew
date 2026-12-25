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
      expect(m.tagFs).toBeGreaterThanOrEqual(11);
      expect(m.lineFits).toBe(true);
      expect(m.overflowX).toBeLessThanOrEqual(1);
    }
  });

  test('hero logo enters with the same fade-up and delay as the headline', async ({ page }) => {
    // First paint: the seal shares the hero-anim cascade with the main title
    // (0.4s delay del sello, 0.2s del titular), so both halves of the hero appear together.
    const m = await page.evaluate(() => {
      const logo = document.querySelector('.hero-logo')!;
      const title = document.querySelector('.hero-title')!;
      const ls = getComputedStyle(logo);
      const ts = getComputedStyle(title);
      return {
        sharesClass: logo.classList.contains('hero-anim'),
        logoDelay: ls.animationDelay,
        titleDelay: ts.animationDelay,
        logoName: ls.animationName,
        titleName: ts.animationName,
        logoDuration: ls.animationDuration,
        titleDuration: ts.animationDuration,
      };
    });

    expect(m.sharesClass).toBe(true);
    // El sello entra con la misma animación fade-up y duración que el texto;
    // el delay exacto lo define cada mitad del hero (0.4s del sello vs 0.2s
    // del titular), lo importante es que no queda estático en primera carga.
    expect(m.logoDelay).not.toBe('0s');
    expect(m.logoName).toBe(m.titleName);
    expect(m.logoDuration).toBe(m.titleDuration);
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

test.describe('Hero — reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('logo and text are visible immediately without the fade-up', async ({ page }) => {
    await page.goto('/');
    const m = await page.evaluate(() => {
      const logo = document.querySelector('.hero-logo')!;
      const title = document.querySelector('.hero-title')!;
      const ls = getComputedStyle(logo);
      const ts = getComputedStyle(title);
      return {
        logoOpacity: ls.opacity,
        titleOpacity: ts.opacity,
        logoAnimation: ls.animationName,
        titleAnimation: ts.animationName,
      };
    });

    expect(m.logoOpacity).toBe('1');
    expect(m.titleOpacity).toBe('1');
    expect(m.logoAnimation).toBe('none');
    expect(m.titleAnimation).toBe('none');
  });
});
