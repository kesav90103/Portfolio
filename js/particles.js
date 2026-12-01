/**
 * particles.js
 * Lightweight canvas particle system — floating connected dots
 * giving the "futuristic floating world" atmosphere.
 * No external dependencies.
 */

(function () {
  'use strict';

  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // ── Config ──────────────────────────────────────────────────
  const CONFIG = {
    COUNT:          80,         // number of particles
    MAX_SPEED:      0.4,
    DOT_RADIUS:     1.5,
    CONNECT_DIST:   130,        // px — max distance to draw a line
    DOT_COLOR:      '56, 189, 248',   // accent (RGB)
    LINE_COLOR:     '56, 189, 248',
    MOUSE_REPEL:    120,        // px radius around cursor
    REPEL_FORCE:    0.6,
  };

  // ── State ────────────────────────────────────────────────────
  let W, H, particles, animId;
  const mouse = { x: null, y: null };

  // ── Resize ───────────────────────────────────────────────────
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  // ── Particle factory ─────────────────────────────────────────
  function createParticle() {
    const angle = Math.random() * Math.PI * 2;
    const speed = CONFIG.MAX_SPEED * (0.3 + Math.random() * 0.7);
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r:  CONFIG.DOT_RADIUS * (0.6 + Math.random() * 0.8),
      alpha: 0.4 + Math.random() * 0.5,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: CONFIG.COUNT }, createParticle);
  }

  // ── Draw loop ────────────────────────────────────────────────
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Update & draw dots
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Mouse repulsion
      if (mouse.x !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.MOUSE_REPEL && dist > 0) {
          const force = (CONFIG.MOUSE_REPEL - dist) / CONFIG.MOUSE_REPEL;
          p.vx += (dx / dist) * force * CONFIG.REPEL_FORCE;
          p.vy += (dy / dist) * force * CONFIG.REPEL_FORCE;
        }
      }

      // Dampen velocity
      p.vx *= 0.995;
      p.vy *= 0.995;

      // Clamp speed
      const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (spd > CONFIG.MAX_SPEED * 2) {
        p.vx = (p.vx / spd) * CONFIG.MAX_SPEED * 2;
        p.vy = (p.vy / spd) * CONFIG.MAX_SPEED * 2;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.DOT_COLOR}, ${p.alpha})`;
      ctx.fill();
    }

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.CONNECT_DIST) {
          const opacity = (1 - dist / CONFIG.CONNECT_DIST) * 0.25;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${CONFIG.LINE_COLOR}, ${opacity})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  // ── Events ────────────────────────────────────────────────────
  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    init();
    draw();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // ── Boot ─────────────────────────────────────────────────────
  init();
  draw();
})();
