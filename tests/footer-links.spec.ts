import { test, expect } from '@playwright/test';

test.describe('Footer links', () => {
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

  test('renders all footer links without dot separators', async ({ page }) => {
    const links = page.locator('.footer-nav .footer-link');
    await expect(links).toHaveCount(6);

    // El rediseño del footer eliminó los puntitos separadores: ::before vacío.
    const content = await links.nth(1).evaluate((el) => getComputedStyle(el, '::before').content);
    expect(content).toBe('none');
  });

  test('privacy and terms links are present', async ({ page }) => {
    const nav = page.locator('.footer-nav');
    await expect(nav.locator('a', { hasText: 'Política de privacidad' })).toHaveCount(1);
    await expect(nav.locator('a', { hasText: 'Términos' })).toHaveCount(1);
  });
});
