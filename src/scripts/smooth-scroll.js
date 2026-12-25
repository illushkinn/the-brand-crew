// smooth-scroll.js - Lenis smooth scrolling for wheel/anchor interactions.
// Respects prefers-reduced-motion by staying out of the way (native scroll).
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

(function() {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lenis = new Lenis({
    autoRaf: true,
    anchors: true,
    stopInertiaOnNavigate: true,
  });

  window.__tbcLenis = lenis;

  document.addEventListener('astro:before-swap', function() {
    lenis.destroy();
    delete window.__tbcLenis;
  });
})();
