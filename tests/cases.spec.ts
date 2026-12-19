import { test, expect } from '@playwright/test';

test.describe('Cases bento gallery', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const pw = document.getElementById('preloader-wrapper');
      if (pw && !pw.classList.contains('is-dismissed')) {
        pw.classList.add('is-dismissed');
        pw.style.display = 'none';
      }
      const cookieBanner = document.getElementById('cookie-banner');
      if (cookieBanner) cookieBanner.classList.remove('visible');
      localStorage.setItem('tbc-cookie-consent', 'accepted');
    });
    await page.locator('#casos').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
  });

  test('renders seven bento cards with no carousel arrows or JS scroller', async ({ page }) => {
    const cards = page.locator('.resultado-card');
    await expect(cards).toHaveCount(7);
    await expect(page.locator('#resultadosPrev')).toHaveCount(0);
    await expect(page.locator('#resultadosNext')).toHaveCount(0);
    await expect(page.locator('.resultados-bento')).toHaveCSS('display', 'grid');
    await expect(page.locator('#casos')).not.toContainText('Talcahuano');
    for (let i = 0; i < 7; i++) {
      await expect(cards.nth(i).locator('.resultado-avatar')).toBeVisible();
      await expect(cards.nth(i).locator('.resultado-nombre')).toBeVisible();
    }
  });

  test('desktop bento: wide tiles at the ends, medium tiles in the middle', async ({ page }) => {
    const boxes = await page.locator('.resultado-card').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { w: r.width, h: r.height, top: r.top };
      })
    );
    expect(boxes).toHaveLength(7);
    const wide = boxes[0].w;
    const medium = boxes[2].w;
    expect(wide).toBeGreaterThan(medium);
    // Puntas anchas (1-2 y 6-7), centro medio (3-4-5).
    for (const i of [0, 1, 5, 6]) expect(Math.abs(boxes[i].w - wide)).toBeLessThanOrEqual(1);
    for (const i of [2, 3, 4]) expect(Math.abs(boxes[i].w - medium)).toBeLessThanOrEqual(1);
    // Cada fila comparte el borde superior: 1-2 · 3-4-5 · 6-7.
    expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[3].top - boxes[2].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[4].top - boxes[2].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[6].top - boxes[5].top)).toBeLessThanOrEqual(1);
  });

  test('each card links to its internal case sheet; five keep an external live link', async ({ page }) => {
    // Each card links to its sheet twice (title + screenshot/viewSheet), so
    // assert on the explicit sheet link: exactly one per card.
    const detailLinks = page.locator('.resultado-card a.resultado-sheet-link[href^="/casos/"]');
    await expect(detailLinks).toHaveCount(7);

    const luisito = page.locator('.resultado-card', { hasText: 'Luisito Playa Grande' });
    await expect(luisito.locator('a.resultado-link')).toHaveAttribute(
      'href',
      'https://luisito-playa-grande.vercel.app'
    );

    const linked = page.locator('.resultado-card').filter({ has: page.locator('a.resultado-link') });
    expect(await linked.count()).toBe(5);

    // Escolta keeps its internal case sheet but no longer exposes a live-site link.
    const escolta = page.locator('.resultado-card', { hasText: 'Escolta Miami' });
    await expect(escolta.locator('a.resultado-link')).toHaveCount(0);
    await expect(escolta.locator('a.resultado-sheet-link')).toHaveAttribute('href', '/casos/escolta-miami');

    const pragma = page.locator('.resultado-card', { hasText: 'Pragma' });
    await expect(pragma.locator('a.resultado-link')).toHaveAttribute('href', 'https://pragma-gules.vercel.app');

    await page.goto('/casos/pragma');
    await expect(page.locator('.case-visit')).toHaveAttribute('href', 'https://pragma-gules.vercel.app');
  });

  test('Apolonia card and sheet use the refreshed 600x280 screenshot', async ({ page }) => {
    const card = page.locator('.resultado-card', { hasText: 'Apolonia' });
    const shot = card.locator('.resultado-screenshot img');
    await expect(shot).toHaveAttribute('src', '/assets/Apolonia.webp');
    await expect(shot).toHaveAttribute(
      'srcset',
      '/assets/Apolonia-400.webp 400w, /assets/Apolonia.webp 600w'
    );
    await expect(shot).toHaveAttribute('loading', 'lazy');
    await expect(shot).toHaveAttribute('width', '600');
    await expect(shot).toHaveAttribute('height', '280');
    await expect
      .poll(() => shot.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);

    // naturalWidth is density-corrected when the img uses srcset + sizes, so
    // load the served assets directly to check their real intrinsic dimensions.
    const dims = await page.evaluate(async () => {
      const load = async (src: string) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        return { w: img.naturalWidth, h: img.naturalHeight };
      };
      return {
        large: await load('/assets/Apolonia.webp'),
        small: await load('/assets/Apolonia-400.webp'),
      };
    });
    expect(dims.large).toEqual({ w: 600, h: 280 });
    expect(dims.small).toEqual({ w: 400, h: 187 });

    await page.goto('/casos/apolonia');
    const caseShot = page.locator('.case-shot');
    await expect(caseShot).toHaveAttribute('src', '/assets/Apolonia.webp');
    await expect(caseShot).toHaveAttribute('width', '600');
    await expect(caseShot).toHaveAttribute('height', '280');
    await expect
      .poll(() => caseShot.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  });

  test('MT case sheet shows summary, build list and next case', async ({ page }) => {
    await page.locator('.resultado-card', { hasText: 'MT Proyecto Tecnológico' }).locator('a.resultado-sheet-link').click();
    await expect(page).toHaveURL(/\/casos\/mt-proyecto-tecnologico$/);
    await expect(page.locator('h1.case-title')).toContainText('MT Proyecto Tecnológico');
    await expect(page.locator('.case-build li')).toHaveCount(3);
    await expect(page.locator('.case-result')).toHaveCount(1);
    await expect(page.locator('.case-sheet')).not.toContainText('Talcahuano');
    await expect(page.locator('.case-gallery-item')).toHaveCount(4);
    await expect(page.locator('.case-visit')).toHaveAttribute('href', 'https://mt-proyecto-tecnologico.vercel.app/');
    await expect(page.locator('.case-next-link')).toHaveAttribute('href', '/casos/ecopanda-ba');
  });

  test('EN case sheet loads at /en/work/<slug> without an external live link', async ({ page }) => {
    await page.goto('/en/work/escolta-miami');
    await expect(page.locator('h1.case-title')).toContainText('Escolta Miami');
    await expect(page.locator('.case-visit')).toHaveCount(0);
  });

  test('mobile (<=560): cases become a snap carousel with peek and dots', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.locator('#casos').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const bento = page.locator('.resultados-bento');
    await expect(bento).toHaveCSS('display', 'flex');
    await expect(bento).toHaveCSS('overflow-x', 'auto');
    const snapType = await bento.evaluate((el) => getComputedStyle(el).scrollSnapType);
    expect(snapType).toContain('x');

    await expect(page.locator('.resultado-card')).toHaveCount(7);
    const dots = page.locator('.casos-dot');
    await expect(dots).toHaveCount(7);

    // El primer dot arranca activo.
    await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');

    // Hay más contenido del que entra: el carrusel scrollea horizontal.
    await expect
      .poll(() => bento.evaluate((el) => el.scrollWidth > el.clientWidth))
      .toBe(true);

    // Click en el último dot → el carrusel se desplaza.
    await dots.nth(6).click();
    await expect
      .poll(() => bento.evaluate((el) => el.scrollLeft), { timeout: 3000 })
      .toBeGreaterThan(0);
  });
});
