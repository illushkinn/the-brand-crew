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

  test('renders six bento cards with no carousel arrows or JS scroller', async ({ page }) => {
    const cards = page.locator('.resultado-card');
    await expect(cards).toHaveCount(6);
    await expect(page.locator('#resultadosPrev')).toHaveCount(0);
    await expect(page.locator('#resultadosNext')).toHaveCount(0);
    await expect(page.locator('.resultados-bento')).toHaveCSS('display', 'grid');
    await expect(page.locator('#casos')).not.toContainText('Talcahuano');
    for (let i = 0; i < 6; i++) {
      await expect(cards.nth(i).locator('.resultado-avatar')).toBeVisible();
      await expect(cards.nth(i).locator('.resultado-nombre')).toBeVisible();
    }
  });

  test('all cards are the same size on desktop (uniform grid)', async ({ page }) => {
    const boxes = await page.locator('.resultado-card').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { w: r.width, h: r.height, top: r.top };
      })
    );
    expect(boxes).toHaveLength(6);
    const firstWidth = boxes[0].w;
    for (const b of boxes) expect(Math.abs(b.w - firstWidth)).toBeLessThanOrEqual(1);
    // First row: three cards share the same top edge.
    expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[2].top - boxes[0].top)).toBeLessThanOrEqual(1);
  });

  test('each card links to its internal case sheet; all six keep an external live link', async ({ page }) => {
    // Each card links to its sheet twice (title + screenshot/viewSheet), so
    // assert on the explicit sheet link: exactly one per card.
    const detailLinks = page.locator('.resultado-card a.resultado-sheet-link[href^="/casos/"]');
    await expect(detailLinks).toHaveCount(6);

    const luisito = page.locator('.resultado-card', { hasText: 'Luisito Playa Grande' });
    await expect(luisito.locator('a.resultado-link')).toHaveAttribute(
      'href',
      'https://luisito-playa-grande.vercel.app'
    );

    const linked = page.locator('.resultado-card').filter({ has: page.locator('a.resultado-link') });
    expect(await linked.count()).toBe(6);

    const pragma = page.locator('.resultado-card', { hasText: 'Pragma' });
    await expect(pragma.locator('a.resultado-link')).toHaveAttribute('href', 'https://pragma-gules.vercel.app');

    await page.goto('/casos/pragma');
    await expect(page.locator('.case-visit')).toHaveAttribute('href', 'https://pragma-gules.vercel.app');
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
    await expect(page.locator('.case-next-link')).toHaveAttribute('href', '/casos/luisito-playa-grande');
  });

  test('EN case sheet loads at /en/work/<slug> with its live link', async ({ page }) => {
    await page.goto('/en/work/escolta-miami');
    await expect(page.locator('h1.case-title')).toContainText('Escolta Miami');
    await expect(page.locator('.case-visit')).toHaveAttribute('href', 'https://escoltamiami.com');
  });

  test('cards fit inside the viewport on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.locator('#casos').scrollIntoViewIfNeeded();
    const { viewport, boxes } = await page.evaluate(() => ({
      viewport: window.innerWidth,
      boxes: [...document.querySelectorAll('.resultado-card')].map((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right };
      }),
    }));
    for (const b of boxes) {
      expect(b.left).toBeGreaterThanOrEqual(-1);
      expect(b.right).toBeLessThanOrEqual(viewport + 1);
    }
  });
});
