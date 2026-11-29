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

    // Separators are ::before on the links now, so a dot can never be
    // orphaned at the end of a wrapped line.
    expect(await row.locator('.footer-separator').count()).toBe(0);

    const tops = await row.evaluate((el) =>
      [...el.querySelectorAll('.footer-link')].map((link) =>
        Math.round(link.getBoundingClientRect().top)
      )
    );
    expect(tops).toHaveLength(2);
    expect(new Set(tops).size).toBe(1);

    const dot = await row.locator('.footer-link').nth(1).evaluate((el) => {
      const cs = getComputedStyle(el, '::before');
      return { width: cs.width, height: cs.height, radius: cs.borderRadius };
    });
    expect(dot.width).toBe('4px');
    expect(dot.height).toBe('4px');
    expect(dot.radius).toBe('50%');
  });

  test.describe('at 320px', () => {
    test.use({ viewport: { width: 320, height: 640 } });

    test('legal links still fit on one line', async ({ page }) => {
      const row = page.locator('.footer-card-content > .footer-links:last-child');

      const tops = await row.evaluate((el) =>
        [...el.querySelectorAll('.footer-link')].map((link) =>
          Math.round(link.getBoundingClientRect().top)
        )
      );
      expect(tops).toHaveLength(2);
      expect(new Set(tops).size).toBe(1);
    });
  });
});
