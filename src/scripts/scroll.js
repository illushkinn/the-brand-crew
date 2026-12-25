// scroll.js - Navbar background, scroll-to-top visibility, logo progress ring
(function() {
  'use strict';

  const scrollToTop = document.getElementById('scrollToTop');
  const navbar = document.querySelector('.navbar');
  const hero = document.getElementById('inicio');
  const ringFill = document.querySelector('.ring-fill');
  const ring = document.querySelector('.logo-progress-ring');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CIRCUMFERENCE = 238.76; // 2 * π * 38

  // --- Logo progress ring ---
  function updateRing() {
    if (!ringFill) return;
    var scrollTop = window.scrollY || window.pageYOffset;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    ringFill.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
    // Mecha de dinamita: el anillo se desvanece a medida que avanza el scroll.
    if (ring) {
      ring.style.opacity = reduceMotion ? '1' : String(1 - progress * 0.9);
    }
  }

  // --- Navbar background threshold (siempre por scroll) ---
  function handleNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 60);
  }

  // --- Scroll-to-top click ---
  const handleScrollToTopClick = function() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = window.__tbcLenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  if (scrollToTop) {
    scrollToTop.addEventListener('click', handleScrollToTopClick);
  }

  // --- Scroll-to-top visibility ---
  // El botón vive SOLO en el footer. Dos IntersectionObserver alimentan un
  // único estado (threshold 0, como siempre: el único que no depende de
  // ratios exactos):
  //   visible ⇔ el footer está en el viewport Y el hero no.
  // Al volver al hero el footer ya salió del viewport: se oculta en cuanto
  // arranca el scroll de vuelta. La condición del hero cubre las páginas
  // cortas en las que ambos se ven a la vez. Zero locks, zero timers — y
  // funciona en iOS, donde `scrollend` no existe.
  function setButtonVisible(visible) {
    if (scrollToTop) scrollToTop.classList.toggle('is-visible', visible);
  }

  const footer = document.querySelector('.footer');
  let heroInView = !!hero;      // sin hero no hay nada que lo mantenga oculto
  let footerInView = false;

  function syncScrollToTop() {
    setButtonVisible(footerInView && !heroInView);
  }

  let io = null;          // observer del hero
  let footerIo = null;    // observer del footer
  let onScrollFallback = null;

  if ('IntersectionObserver' in window) {
    if (hero) {
      io = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          heroInView = entry.isIntersecting;
        });
        syncScrollToTop();
      }, { threshold: 0 });
      io.observe(hero);
    }
    if (footer) {
      footerIo = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          footerInView = entry.isIntersecting;
        });
        syncScrollToTop();
      }, { threshold: 0 });
      footerIo.observe(footer);
    }
  } else {
    // Fallback sin IntersectionObserver → medir contra el viewport en scroll
    onScrollFallback = function() {
      heroInView = !!hero && hero.getBoundingClientRect().bottom > 0;
      footerInView = !!footer && footer.getBoundingClientRect().top < window.innerHeight;
      syncScrollToTop();
    };
    window.addEventListener('scroll', onScrollFallback, { passive: true });
    onScrollFallback();
  }

  // Red de seguridad (mobile): si el smooth scroll pierde el frame final
  // (toque que cancela el scroll, quirks de Chrome Android/iOS), el IO puede
  // no emitir el callback y el botón queda "sticky" visible en el top.
  // Cerca del tope, SIEMPRE se oculta — sin depender del IO.
  function handleScrollHide() {
    if ((window.scrollY || window.pageYOffset) < 200) {
      setButtonVisible(false);
    }
  }
  window.addEventListener('scroll', handleScrollHide, { passive: true });

  // scrollend fallback para browsers que lo soportan
  const handleScrollEnd = function() {
    if ((window.scrollY || window.pageYOffset) < 200) {
      setButtonVisible(false);
    }
  };

  if ('onscrollend' in window) {
    window.addEventListener('scrollend', handleScrollEnd);
  }

  // Navbar en todos los casos
  window.addEventListener('scroll', handleNavbar, { passive: true });
  window.addEventListener('scroll', updateRing, { passive: true });
  handleNavbar();
  updateRing();

  /**
   * Cleanup function to prevent memory leaks
   * Removes all event listeners and disconnects observers
   */
  function cleanup() {
    // Remove scroll-to-top click listener
    if (scrollToTop) {
      scrollToTop.removeEventListener('click', handleScrollToTopClick);
    }

    // Disconnect IntersectionObservers
    if (io) {
      io.disconnect();
    }
    if (footerIo) {
      footerIo.disconnect();
    }

    // Remove fallback scroll listener if it was used
    if (onScrollFallback) {
      window.removeEventListener('scroll', onScrollFallback);
    }

    // Remove all scroll listeners
    window.removeEventListener('scroll', handleScrollHide);
    window.removeEventListener('scroll', handleNavbar);
    window.removeEventListener('scroll', updateRing);

    // Remove scrollend listener if it was added
    if ('onscrollend' in window) {
      window.removeEventListener('scrollend', handleScrollEnd);
    }
  }

  // Listen for Astro page transitions to cleanup before swap
  document.addEventListener('astro:before-swap', cleanup);
})();