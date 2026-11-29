import { test, expect } from '@playwright/test';

test.describe('Footer reveal', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const pw = document.getElementById('preloader-wrapper');
      if (pw && !pw.classList.contains('is-dismissed')) {
        pw.classList.add('is-dismissed');
        pw.style.display = 'none';
      }
      document.getElementById('cookie-banner')?.classList.remove('visible');
      document.getElementById('cookie-overlay')?.classList.remove('visible');
      localStorage.setItem('tbc-cookie-consent', 'accepted');
    });
  });

  test('reaching the bottom does not change scroll height (no bounce)', async ({ page }) => {
    const card = page.locator('.footer-card');

    // Fade-only: the footer must not carry a translateY reveal.
    expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe('none');

    const before = await page.evaluate(() => document.documentElement.scrollHeight);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(card).toHaveClass(/visible/, { timeout: 3000 });
    await page.waitForTimeout(900);

    const after = await page.evaluate(() => document.documentElement.scrollHeight);

    // Before the fix the reveal collapsed 32px and clamped the scroll.
    // Allow only rounding/scrollbar noise.
    expect(Math.abs(after - before)).toBeLessThanOrEqual(8);
    expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  });
});
