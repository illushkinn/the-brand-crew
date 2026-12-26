// kinetic.js - Canvas 2D ligero para fondos animados en web (>900px).
// Metaballs suaves que se desplazan lentamente. Pausa cuando está fuera
// del viewport (IntersectionObserver) y respeta prefers-reduced-motion.
// dpr máximo 1.5 para no saturar pantallas Retina. pointer-events none
// para no interferir con clicks ni scroll. Limpieza en astro:before-swap.
(function() {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_MOBILE = window.matchMedia('(max-width: 900px)').matches;

  // Mobile: nada que hacer aquí (es CSS-only en kinetic.css).
  if (REDUCED || IS_MOBILE) return;

  const container = document.querySelector('.kinetic-bg');
  if (!container) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  container.appendChild(canvas);

  // Colores de la paleta marina AB (tokens OKLCH → RGB aproximados).
  const COLORS = [
    'rgba(20, 60, 75, 0.14)',   // tinta abisal suave
    'rgba(98, 130, 100, 0.10)', // verde abisal suave
    'rgba(240, 80, 40, 0.06)',  // terracota muy tenue
  ];

  let width, height, dpr, balls, animId, observer;

  const MAX_DPR = 1.5;
  const BALL_COUNT = 4;
  const SPEED = 0.25;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    width = container.clientWidth;
    height = container.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  class Ball {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * SPEED;
      this.vy = (Math.random() - 0.5) * SPEED;
      this.radius = 120 + Math.random() * 200;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Rebote en los bordes.
      if (this.x < -this.radius || this.x > width + this.radius) this.vx *= -1;
      if (this.y < -this.radius || this.y > height + this.radius) this.vy *= -1;
    }

    draw() {
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initBalls() {
    balls = [];
    for (let i = 0; i < BALL_COUNT; i++) balls.push(new Ball());
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    balls.forEach((b) => { b.update(); b.draw(); });
    animId = requestAnimationFrame(draw);
  }

  function start() {
    if (animId) return;
    resize();
    initBalls();
    draw();
  }

  function stop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function destroy() {
    stop();
    observer?.disconnect();
    canvas.remove();
  }

  // Pausa/reanuda según visibilidad del contenedor.
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) start();
        else stop();
      });
    },
    { threshold: 0.01 }
  );
  observer.observe(container);

  window.addEventListener('resize', resize);
  window.addEventListener('astro:before-swap', destroy);

  // Arranque inicial si el contenedor ya está visible.
  if (container.getBoundingClientRect().height > 0) {
    requestAnimationFrame(() => {
      if (document.body.contains(container)) start();
    });
  }
})();
