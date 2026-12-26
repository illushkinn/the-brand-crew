import { test, expect } from '@playwright/test';

// The cases section has three faces:
// - Desktop web (>900px, motion allowed): Lenis-driven editorial walkthrough.
// - Tablet/reduced-motion desktop: the static 2-column bento grid.
// - Mobile (<=560px): the snap carousel with dots.

async function arrive({ page }: { page: import('@playwright/test').Page }) {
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
}

test.describe('Cases — desktop editorial walkthrough (web only)', () => {
  test.beforeEach(arrive);

  test('activates the editorial stage on desktop', async ({ page }) => {
    const section = page.locator('#casos');
    await expect(section).toHaveClass(/is-editorial/);
    // Pin the walkthrough at its start: scrollIntoViewIfNeeded only nudges
    // the section into view, which can land mid-walk.
    await page.evaluate(() => {
      const s = document.getElementById('casos')!;
      window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    });
    await page.waitForTimeout(150);

    const bento = page.locator('.resultados-bento');
    await expect(bento).toHaveCSS('display', 'flex');
    await expect(page.locator('.resultado-card')).toHaveCount(4);
    // No legacy carousel arrows or JS scroller.
    await expect(page.locator('#resultadosPrev')).toHaveCount(0);
    await expect(page.locator('#resultadosNext')).toHaveCount(0);
    await expect(page.locator('#casos')).not.toContainText('Talcahuano');

    // Counter + progress + dot controls exist and start at 01.
    await expect(page.locator('[data-casos-current]')).toHaveText('01');
    const dots = page.locator('.casos-dot');
    await expect(dots).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(dots.nth(i)).toHaveAttribute('type', 'button');
    }
    await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  });

  test('case cover frames have a slight internal inset', async ({ page }) => {
    const covers = page.locator('.resultado-shot-link');
    await expect(covers).toHaveCount(4);
    for (const cover of await covers.all()) {
      await expect(cover).toHaveCSS('padding', '12px');
    }
  });

  test('vertical scroll drives the horizontal track 1:1', async ({ page }) => {
    const geo = await page.evaluate(() => {
      const s = document.getElementById('casos')!;
      const stage = s.querySelector('.casos-stage') as HTMLElement;
      return {
        top: s.getBoundingClientRect().top + window.scrollY,
        sectionH: s.offsetHeight,
        stageH: stage.offsetHeight,
      };
    });
    // Walk to the end of the sticky stage.
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(geo.top + geo.sectionH - geo.stageH));

    await expect
      .poll(() =>
        page.evaluate(() => (document.querySelector('.resultados-bento')! as HTMLElement).style.transform)
      )
      .toContain('-');
    await expect(page.locator('[data-casos-current]')).toHaveText('04');
    await expect
      .poll(() =>
        page.evaluate(() => (document.querySelector('[data-casos-progress]')! as HTMLElement).style.transform)
      )
      .toBe('scaleX(1)');
    await expect(page.locator('.casos-dot').nth(3)).toHaveAttribute('aria-current', 'true');
  });

  test('the walkthrough releases into pricing (no dead end)', async ({ page }) => {
    const geo = await page.evaluate(() => {
      const s = document.getElementById('casos')!;
      return {
        top: s.getBoundingClientRect().top + window.scrollY,
        sectionH: s.offsetHeight,
      };
    });
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(geo.top + geo.sectionH + 50));
    await page.waitForTimeout(150);

    const pricing = await page.evaluate(() => {
      const r = document.getElementById('precios')!.getBoundingClientRect();
      return { top: r.top, visible: r.top < window.innerHeight && r.bottom > 0 };
    });
    expect(pricing.visible).toBe(true);
  });

  test('dot click navigates the walkthrough', async ({ page }) => {
    const dots = page.locator('.casos-dot');
    await dots.nth(3).click();
    await expect(page.locator('[data-casos-current]')).toHaveText('04');
    await expect
      .poll(() =>
        page.evaluate(() => (document.querySelector('.resultados-bento')! as HTMLElement).style.transform)
      )
      .toContain('-');
  });

  test('each card links to its internal case sheet; four keep an external live link', async ({ page }) => {
    // Attribute-level checks: no visibility needed for off-screen plates.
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
    // Bring the MT plate into view through its dot before clicking.
    await page.locator('.casos-dot').nth(2).click();
    await expect(page.locator('[data-casos-current]')).toHaveText('03');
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
});

test.describe('Cases — tablet keeps the bento grid', () => {
  test.use({ viewport: { width: 768, height: 900 } });

  test.beforeEach(arrive);

  test('no editorial mode between 561px and 900px', async ({ page }) => {
    const section = page.locator('#casos');
    await expect(section).not.toHaveClass(/is-editorial/);
    await expect(page.locator('.resultados-bento')).toHaveCSS('display', 'grid');
    await expect(page.locator('.casos-editorial-meta')).toBeHidden();
    await expect(page.locator('.caso-index').first()).toBeHidden();
  });

  test('bento lays out 4 cards in 2 equal columns', async ({ page }) => {
    const boxes = await page.locator('.resultado-card').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { w: r.width, h: r.height, top: r.top };
      })
    );
    expect(boxes).toHaveLength(4);
    const wide = boxes[0].w;
    expect(wide).toBeGreaterThan(0);
    for (const i of [0, 1, 2, 3]) expect(Math.abs(boxes[i].w - wide)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[3].top - boxes[2].top)).toBeLessThanOrEqual(1);
  });
});

test.describe('Cases — reduced motion keeps the static bento (desktop)', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test.beforeEach(arrive);

  test('reduced motion: no editorial walkthrough', async ({ page }) => {
    const section = page.locator('#casos');
    await expect(section).not.toHaveClass(/is-editorial/);
    await expect(page.locator('.resultados-bento')).toHaveCSS('display', 'grid');
    await expect(page.locator('.resultados-bento')).toHaveCSS('transform', 'none');
    // Counter/progress chrome stays hidden.
    await expect(page.locator('.casos-editorial-meta')).toBeHidden();
  });
});

test.describe('Cases — mobile snap carousel (unchanged)', () => {
  test.beforeEach(arrive);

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
