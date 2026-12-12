import { test, expect } from '@playwright/test';

const ratio = (lh: string, fs: number) => (lh === 'normal' ? 0 : parseFloat(lh) / fs);

test.describe('Guía de precios 2026 — legibilidad', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guias/cuanto-cuesta-una-pagina-web-en-argentina');
    await page.evaluate(() => {
      localStorage.setItem('tbc-cookie-consent', 'accepted');
      document.getElementById('cookie-banner')?.classList.remove('visible');
    });
  });

  test('main text has generous line spacing (not the global 0.92 heading squeeze)', async ({ page }) => {
    const measures = await page.evaluate(() => {
      const read = (sel: string) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = getComputedStyle(el);
        return { lh: cs.lineHeight, fs: parseFloat(cs.fontSize) };
      };
      return {
        h1: read('.legal-title'),
        h2: read('.legal-h2'),
        p: read('.legal-p'),
        li: read('.guia-list li'),
        td: read('.precio-tabla td'),
      };
    });

    expect(measures.h1).toBeTruthy();
    expect(ratio(measures.h1!.lh, measures.h1!.fs)).toBeGreaterThanOrEqual(1.1);
    expect(ratio(measures.h2!.lh, measures.h2!.fs)).toBeGreaterThanOrEqual(1.2);
    expect(ratio(measures.p!.lh, measures.p!.fs)).toBeGreaterThanOrEqual(1.7);
    expect(ratio(measures.li!.lh, measures.li!.fs)).toBeGreaterThanOrEqual(1.7);
    expect(ratio(measures.td!.lh, measures.td!.fs)).toBeGreaterThanOrEqual(1.6);
  });

  test('page has no horizontal overflow', async ({ page }) => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
