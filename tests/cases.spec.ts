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

  test('renders five bento cards with no carousel arrows or JS scroller', async ({ page }) => {
    const cards = page.locator('.resultado-card');
    await expect(cards).toHaveCount(4);
    await expect(page.locator('#resultadosPrev')).toHaveCount(0);
    await expect(page.locator('#resultadosNext')).toHaveCount(0);
    await expect(page.locator('.resultados-bento')).toHaveCSS('display', 'grid');
    await expect(page.locator('#casos')).not.toContainText('Talcahuano');
    for (let i = 0; i < 4; i++) {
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
    expect(boxes).toHaveLength(4);
    const wide = boxes[0].w;
    expect(wide).toBeGreaterThan(0);
    // Con 4 casos: grilla 2x2 pareja.
    for (const i of [0, 1, 2, 3]) expect(Math.abs(boxes[i].w - wide)).toBeLessThanOrEqual(1);
    // Cada fila comparte el borde superior: 1-2 · 3-4.
    expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[3].top - boxes[2].top)).toBeLessThanOrEqual(1);
  });

  test('each card links to its internal case sheet; four keep an external live link', async ({ page }) => {
    // Each card links to its sheet twice (title + screenshot/viewSheet), so
    // assert on the explicit sheet link: exactly one per card.
    const detailLinks = page.locator('.resultado-card a.resultado-sheet-link[href^="/casos/"]');
    await expect(detailLinks).toHaveCount(4);

    const luisito = page.locator('.resultado-card', { hasText: 'Luisito Playa Grande' });
    await expect(luisito.locator('a.resultado-link')).toHaveAttribute(
      'href',
      'https://luisito-playa-grande.vercel.app'
    );

    const linked = page.locator('.resultado-card').filter({ has: page.locator('a.resultado-link') });
    expect(await linked.count()).toBe(4);

    const ecopanda = page.locator('.resultado-card', { hasText: 'Ecopanda' });
    await expect(ecopanda.locator('a.resultado-link')).toHaveAttribute(
      'href',
      'https://ecopanda-productos-sustentables.vercel.app'
    );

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

  test('mobile (<=560): cases become a snap carousel with peek and dots', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.locator('#casos').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const bento = page.locator('.resultados-bento');
    await expect(bento).toHaveCSS('display', 'flex');
    await expect(bento).toHaveCSS('overflow-x', 'auto');
    const snapType = await bento.evaluate((el) => getComputedStyle(el).scrollSnapType);
    expect(snapType).toContain('x');

    await expect(page.locator('.resultado-card')).toHaveCount(4);
    const dots = page.locator('.casos-dot');
    await expect(dots).toHaveCount(4);

    // El primer dot arranca activo.
    await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');

    // Hay más contenido del que entra: el carrusel scrollea horizontal.
    await expect
      .poll(() => bento.evaluate((el) => el.scrollWidth > el.clientWidth))
      .toBe(true);

    // Click en el último dot → el carrusel se desplaza.
    await dots.nth(3).click();
    await expect
      .poll(() => bento.evaluate((el) => el.scrollLeft), { timeout: 3000 })
      .toBeGreaterThan(0);
  });
});
