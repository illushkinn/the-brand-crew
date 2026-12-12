import { test, expect } from '@playwright/test';

const GTM_SCRIPT = 'script[src*="googletagmanager.com/gtm.js?id=GTM-58KWJNPP"]';

test.describe('Google Tag Manager consent gating', () => {
  test('does not load GTM before cookies are accepted, then loads it on accept', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator(GTM_SCRIPT)).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate(() => Array.isArray((window as unknown as { dataLayer?: unknown }).dataLayer))
      )
      .toBe(true);

    await page.locator('#cookie-accept').click();
    await expect(page.locator(GTM_SCRIPT)).toHaveCount(1, { timeout: 3000 });
  });

  test('loads GTM on page load when consent was already accepted', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        window.localStorage.setItem('tbc-cookie-consent', 'accepted');
      } catch {
        // Storage may be unavailable in some test contexts; the click-path
        // test above covers the session fallback.
      }
    });

    await page.goto('/');
    await expect(page.locator(GTM_SCRIPT)).toHaveCount(1, { timeout: 3000 });
  });
});
