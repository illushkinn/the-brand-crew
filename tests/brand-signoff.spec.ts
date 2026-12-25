import { test, expect } from '@playwright/test';

// The brand signoff strip replaces the final CTA on desktop web only
// (min-width: 901px). Mobile (<=900px) keeps the CTA and has no signoff.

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
  await page.waitForTimeout(300);
}

test.describe('Brand signoff (desktop-only web iteration)', () => {
  test('desktop: signoff strip renders before the footer and hides the final CTA', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await arrive({ page });

    const signoff = page.locator('.brand-signoff');
    await expect(signoff).toBeVisible();
    await expect(signoff).toContainText('THE BRAND CREW');
    // One line: the word must fit inside the strip without horizontal overflow.
    const fit = await signoff.evaluate((el) => {
      const word = el.querySelector('.brand-signoff-word');
      if (!word) return false;
      const wr = word.getBoundingClientRect();
      const sr = el.getBoundingClientRect();
      return wr.left >= sr.left - 0.5 && wr.right <= sr.right + 0.5;
    });
    expect(fit).toBe(true);

    // Ordering: signoff before footer in the DOM.
    const order = await page.evaluate(() => {
      const s = document.querySelector('.brand-signoff');
      const f = document.querySelector('.footer');
      if (!s || !f) return null;
      return !!(s.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(order).toBe(true);

    // The final CTA is hidden on desktop.
    await expect(page.locator('.cta-final')).toBeHidden();
  });

  test('mobile: signoff is hidden and the final CTA stays visible', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await arrive({ page });

    await expect(page.locator('.brand-signoff')).toBeHidden();
    await expect(page.locator('.cta-final')).toBeVisible();
  });
});
