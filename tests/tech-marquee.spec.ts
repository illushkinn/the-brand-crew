import { test, expect } from '@playwright/test';

test.describe('Tech marquee', () => {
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

  test('shows the method/tools strip with a duplicated, hidden copy', async ({ page }) => {
    const marquee = page.locator('.tech-strip .marquee');
    await expect(marquee).toBeVisible();
    await expect(marquee).toHaveAttribute('role', 'list');

    const groups = marquee.locator('.marquee-group');
    await expect(groups).toHaveCount(2);
    await expect(groups.nth(0)).not.toHaveAttribute('aria-hidden', 'true');
    await expect(groups.nth(1)).toHaveAttribute('aria-hidden', 'true');

    const count = await marquee.locator('.marquee-item').count();
    expect(count).toBeGreaterThan(1);
    expect(count % 2).toBe(0);
  });

  test('stops the animation with prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const name = await page
      .locator('.marquee-track')
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(name).toBe('none');
  });

  test('does not overflow horizontally', async ({ page }) => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
