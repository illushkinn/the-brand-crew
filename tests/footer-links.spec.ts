import { test, expect } from '@playwright/test';

test.describe('Footer legal links', () => {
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

  test('privacy and terms share one line with a tight separator', async ({ page }) => {
    const row = page.locator('.footer-card-content > .footer-links:last-child');

    // 4px per side of the 4px dot: 12px between texts (was 20px).
    expect(await row.evaluate((el) => getComputedStyle(el).gap)).toBe('4px');

    const tops = await row.evaluate((el) =>
      [...el.querySelectorAll('.footer-link')].map((link) =>
        Math.round(link.getBoundingClientRect().top)
      )
    );
    expect(tops).toHaveLength(2);
    expect(new Set(tops).size).toBe(1);
  });
});
