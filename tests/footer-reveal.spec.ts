import { test, expect } from '@playwright/test';

test.describe('Footer stability', () => {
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

  test('footer is visible on arrival (no reveal flash)', async ({ page }) => {
    const card = page.locator('.footer');

    // The last block must not carry a scroll reveal: its 0.6s fade used to
    // start ~34px before the bottom, so users landed on an invisible footer.
    expect(await card.evaluate((el) => el.classList.contains('reveal'))).toBe(false);
    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(100);

    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('reaching the bottom does not change scroll height (no bounce)', async ({ page }) => {
    const card = page.locator('.footer');
    const before = await page.evaluate(() => document.documentElement.scrollHeight);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(900);

    const after = await page.evaluate(() => document.documentElement.scrollHeight);

    // Before the reveal fix the 32px translate collapsed and clamped the scroll.
    // Allow only rounding/scrollbar noise.
    expect(Math.abs(after - before)).toBeLessThanOrEqual(8);
    expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  });

  test('final CTA is visible on arrival (no reveal flash)', async ({ page }) => {
    const cta = page.locator('.cta-final');

    expect(await cta.evaluate((el) => el.classList.contains('reveal'))).toBe(false);
    expect(await cta.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('mobile: the brand signoff strip is hidden (web-only iteration)', async ({ page }) => {
    const signoff = page.locator('.brand-signoff');
    await expect(signoff).toBeHidden();
  });
});
