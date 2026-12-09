import { test, expect, type Page } from '@playwright/test';

// Scroll positions derived from the real layout, so nothing depends on
// hard-coded pixel offsets.
type Where = 'hero-out' | 'footer-edge' | 'bottom' | 'top';

const scrollTo = (page: Page, where: Where) =>
  page.evaluate((where) => {
    let top = 0;
    if (where === 'hero-out') {
      const hero = document.getElementById('inicio');
      top = hero ? hero.offsetTop + hero.offsetHeight + 10 : 1000;
    } else if (where === 'footer-edge') {
      // Footer barely entering the viewport: the WhatsApp FAB still shows
      // there (it only hides at ~99% of the footer).
      const footer = document.querySelector('.footer');
      top = footer
        ? footer.getBoundingClientRect().top + window.scrollY - window.innerHeight + 40
        : document.documentElement.scrollHeight;
    } else if (where === 'bottom') {
      top = document.documentElement.scrollHeight;
    }
    window.scrollTo({ top, behavior: 'instant' });
  }, where);

// Geometric check that does not care whether either control is on screen:
// used while the button is fading, and for its hidden resting box.
const scrollToFabOverlap = (page: Page) =>
  page.evaluate(() => {
    const a = document.getElementById('scrollToTop')!.getBoundingClientRect();
    const b = document.querySelector('.whatsapp-floating')!.getBoundingClientRect();
    return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  });

test.describe('Scroll to Top', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const pw = document.getElementById('preloader-wrapper');
      if (pw && !pw.classList.contains('is-dismissed')) {
        pw.classList.add('is-dismissed');
        pw.style.display = 'none';
      }
      // Dismiss cookie banner
      const cookieBanner = document.getElementById('cookie-banner');
      const cookieOverlay = document.getElementById('cookie-overlay');
      if (cookieBanner) cookieBanner.classList.remove('visible');
      if (cookieOverlay) cookieOverlay.classList.remove('visible');
      localStorage.setItem('tbc-cookie-consent', 'accepted');
    });
  });

  test('stays hidden once the hero leaves; shows only while the footer is in view', async ({ page }) => {
    const btn = page.locator('.scroll-to-top');

    // Initially not visible (hero in view)
    await expect(btn).not.toHaveClass(/is-visible/);

    // Hero fully out of view: the button must NOT appear here any more.
    await scrollTo(page, 'hero-out');
    await page.waitForTimeout(400); // give a wrong observer time to (not) fire
    await expect(btn).not.toHaveClass(/is-visible/);

    // Footer in view: this is the only place the button lives.
    await scrollTo(page, 'bottom');
    await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });
    await expect(btn).toHaveCSS('opacity', '1');

    // Back at the hero: gone again.
    await scrollTo(page, 'top');
    await expect(btn).not.toHaveClass(/is-visible/, { timeout: 3000 });
  });

  test('clicking button scrolls smoothly to top and hides it once back at the hero', async ({ page }) => {
    const btn = page.locator('.scroll-to-top');

    await scrollTo(page, 'bottom');
    await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });

    // Click button
    await btn.click();
    await expect
      .poll(() => page.evaluate(() => window.scrollY), {
        timeout: 4000,
        intervals: [50, 100, 250],
        message: 'smooth scroll should reach the top',
      })
      .toBeLessThan(50); // Allow small tolerance

    // Returned to the hero: hidden, and fully faded out — not just class-toggled.
    await expect(btn).not.toHaveClass(/is-visible/, { timeout: 3000 });
    await expect(btn).toHaveCSS('opacity', '0');
    await expect(btn).toHaveCSS('pointer-events', 'none');
  });

  test.describe('with prefers-reduced-motion', () => {
    // Context-level emulation: applied before the beforeEach navigation, so
    // the page loads with the media query already matching.
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test('prefers-reduced-motion causes instant scroll instead of smooth', async ({ page }) => {
      const btn = page.locator('.scroll-to-top');

      // The emulation must actually reach the page.
      const reducedMotion = await page.evaluate(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
      expect(reducedMotion).toBe(true);

      // Footer in view is the only place the button shows.
      await scrollTo(page, 'bottom');
      await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });

      // Click button and wait for the scroll position to settle at the top.
      // No wall-clock assertion: Playwright's click overhead is not browser
      // scroll duration. `behavior: 'auto'` lands at 0 on the next frame.
      await btn.click();
      await expect
        .poll(() => page.evaluate(() => window.scrollY), {
          timeout: 2000,
          intervals: [50, 100, 250],
          message: 'reduced motion should jump to the top',
        })
        .toBeLessThan(50);

      // Hidden again at the hero, with no transition to wait for.
      await expect(btn).not.toHaveClass(/is-visible/, { timeout: 3000 });
      await expect(btn).toHaveCSS('opacity', '0');
      await expect(btn).toHaveCSS('pointer-events', 'none');
    });
  });

  test('button has correct aria-label for accessibility', async ({ page }) => {
    const btn = page.locator('.scroll-to-top');
    const label = await btn.getAttribute('aria-label');

    // Should have Spanish label by default (lang='es')
    expect(label).toBeTruthy();
    expect(label).toContain('arriba');
  });

  test.describe('mobile touch', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    test('after tapping, the button does not stay visible from sticky :hover', async ({ page }) => {
      const btn = page.locator('.scroll-to-top');

      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });

      await btn.tap();

      await expect
        .poll(() => page.evaluate(() => window.scrollY), {
          timeout: 3000,
          intervals: [50, 100, 250],
          message: 'smooth scroll should reach the top',
        })
        .toBeLessThan(50);

      const state = await page.evaluate(() => {
        const el = document.getElementById('scrollToTop')!;
        const cs = getComputedStyle(el);
        return {
          opacity: cs.opacity,
          pointerEvents: cs.pointerEvents,
          isVisible: el.classList.contains('is-visible'),
          hovered: el.matches(':hover'),
        };
      });

      // The class is gone; CSS must not resurrect the button through :hover.
      expect(state.isVisible).toBe(false);
      expect(state.opacity).toBe('0');
      expect(state.pointerEvents).toBe('none');
    });
  });

  // The button shares the right-hand column with the WhatsApp FAB, and on
  // mobile the footer's legal row is centred and nearly full-width. Pin the
  // placement so it can never cover either.
  for (const vp of [
    { name: 'desktop', width: 1280, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
    { name: 'small mobile', width: 320, height: 640 },
  ]) {
    test.describe(`placement (${vp.name} ${vp.width}x${vp.height})`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('sits on the right, clear of the WhatsApp FAB and the footer links', async ({ page }) => {
        const btn = page.locator('.scroll-to-top');

        // The FAB enters with a scale animation (0.8 → 1, 1.8s in total), so
        // measure geometry only once it is at rest.
        await page.evaluate(() =>
          Promise.all(
            document
              .querySelector('.whatsapp-floating')!
              .getAnimations()
              .map((animation) => animation.finished)
          )
        );

        // Hidden at the top of the page: even its resting (translated) box
        // must stay clear of the FAB, so nothing can brush it mid-transition.
        await expect(btn).not.toHaveClass(/is-visible/);
        expect(await scrollToFabOverlap(page)).toBe(false);

        // Fully scrolled, at rest: nothing in the footer may sit under the
        // button, and it lines up with the FAB's right edge (same floating
        // column). The entry position (20px lower, where its fade-in starts)
        // is checked against the footer links too.
        await scrollTo(page, 'bottom');
        await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });
        await expect(btn).toHaveCSS('opacity', '1');

        const atBottom = await page.evaluate(() => {
          const overlaps = (a: DOMRect, b: DOMRect) =>
            !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
          const button = document.getElementById('scrollToTop')!.getBoundingClientRect();
          // Hidden state is translateY(20px): that is where the entry starts.
          const atEntry = new DOMRect(button.x, button.y + 20, button.width, button.height);
          const links = [...document.querySelectorAll('.footer-links a, .footer-social a')];
          const hits = (box: DOMRect) =>
            links
              .filter((el) => overlaps(box, el.getBoundingClientRect()))
              .map((el) => el.textContent?.trim());
          const fab = document.querySelector('.whatsapp-floating')!.getBoundingClientRect();
          return {
            offsetFromFab: Math.round(button.right - fab.right),
            linkHitsAtRest: hits(button),
            linkHitsAtEntry: hits(atEntry),
          };
        });
        expect(atBottom.offsetFromFab).toBe(0);
        expect(atBottom.linkHitsAtRest).toEqual([]);
        expect(atBottom.linkHitsAtEntry).toEqual([]);

        // Footer barely in view: the FAB is still showing, so both share the
        // right-hand column and must not overlap.
        await scrollTo(page, 'footer-edge');
        await expect(btn).toHaveClass(/is-visible/, { timeout: 3000 });
        await expect(page.locator('.whatsapp-floating')).not.toHaveClass(/is-hidden/, {
          timeout: 3000,
        });
        expect(await scrollToFabOverlap(page)).toBe(false);
      });
    });
  }
});
