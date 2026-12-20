import { test, expect, type Page } from '@playwright/test';

// Navigate and dismiss the preloader (same pattern as navigation.spec.ts)
async function gotoPricing(page: Page, path = '/pricing') {
  await page.goto(path);
  await page.evaluate(() => {
    const pw = document.getElementById('preloader-wrapper');
    if (pw && !pw.classList.contains('is-dismissed')) {
      pw.classList.add('is-dismissed');
      pw.style.display = 'none';
    }
  });
}

test.describe('Pricing smoke', () => {
  test('footnote shows shared terms and scarcity', async ({ page }) => {
    await gotoPricing(page);
    await expect(page.locator('.plan-footnote')).toContainText('Solo 3 proyectos por mes');
  });

  test('does not render the old subtitle under the Pricing heading', async ({ page }) => {
    await gotoPricing(page);
    await expect(page.locator('#precios .section-sub')).toHaveCount(0);
    await expect(page.locator('#precios')).not.toContainText('empieza a vender online');
  });

  test('renders 2 cumulative plan cards: 11 features each, locked ones dimmed', async ({ page }) => {
    await gotoPricing(page);
    const cards = page.locator('#precios .plan-card');
    await expect(cards).toHaveCount(2);
    for (const card of await cards.all()) {
      await expect(card.locator('.plan-features li')).toHaveCount(11);
    }
    // Arrancá (tier 1): 4 bloqueadas · Crecé (tier 2): 0
    await expect(cards.nth(0).locator('.plan-features li.is-locked')).toHaveCount(4);
    await expect(cards.nth(1).locator('.plan-features li.is-locked')).toHaveCount(0);
  });

  test('shows the 50/50 payment split on every card', async ({ page }) => {
    await gotoPricing(page);
    const cards = page.locator('#precios .plan-card');
    await expect(cards).toHaveCount(2);
    for (const card of await cards.all()) {
      await expect(card.locator('.plan-payment-amount')).toContainText('2 pagos de $');
      await expect(card.locator('.plan-payment-detail')).toContainText('50%');
    }
  });

  test('each plan CTA opens WhatsApp with the plan name', async ({ page }) => {
    await gotoPricing(page);
    const href = await page.locator('#precios .plan-card.is-star .plan-cta').getAttribute('href');
    expect(href).toContain('wa.me/');
    expect(decodeURIComponent(href ?? '')).toContain('Arrancá');
  });

  test('ref param is appended to the WhatsApp message on /socios', async ({ page }) => {
    await gotoPricing(page, '/socios?ref=Juan');
    const href = await page.locator('.plan-card.is-star .plan-cta').getAttribute('href');
    expect(decodeURIComponent((href ?? '').replace(/\+/g, ' '))).toContain('(ref: Juan)');
  });

  test('mobile: card es un preview y al tapear abre fullscreen, X lo cierra', async ({ page }) => {
    await gotoPricing(page);
    await page.setViewportSize({ width: 375, height: 800 });
    await page.waitForTimeout(300);

    const card = page.locator('#precios .plan-card').first();
    await expect(card.locator('.plan-cta')).toBeHidden();
    await expect(card.locator('.plan-tap-hint')).toBeVisible();

    await card.click();
    const modal = page.locator('.plan-modal');
    await expect(modal).toHaveClass(/is-open/);
    await expect(modal.locator('.plan-card')).toHaveCount(1);
    await expect(modal.locator('.plan-cta')).toBeVisible();

    await modal.locator('.plan-modal-close').click();
    await expect(modal).not.toHaveClass(/is-open/);
  });
});
