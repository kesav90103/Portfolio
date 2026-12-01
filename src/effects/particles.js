/**
 * particles.js — Canvas Particle System (Visual Effect)
 * ─────────────────────────────────────────────────────────────────────────────
 * Floating connected dots with mouse-repel interaction.
 * Attached to #particle-canvas inside the Hero section.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.Effects = Portfolio.Effects || {};

  Portfolio.Effects.Particles = {

    _config: {
      COUNT:       70,
      MAX_SPEED:   0.35,
      DOT_RADIUS:  1.4,
      CONNECT_DIST: 125,
      DOT_COLOR:   '0, 165, 239',
      LINE_COLOR:  '0, 165, 239',
      MOUSE_REPEL: 120,
      REPEL_FORCE: 0.6,
    },

    _state: {
      canvas: null,
      ctx:    null,
      W: 0, H: 0,
      particles: [],
      animId: null,
      mouse: { x: null, y: null },
    },

    init() {
      const canvas = document.getElementById('particle-canvas');
      if (!canvas) return;

      const s = this._state;
      s.canvas = canvas;
      s.ctx    = canvas.getContext('2d');

      this._resize();
      this._spawnParticles();
      this._bindEvents();
      this._loop();
    },

    _resize() {
      const s = this._state;
      s.W = s.canvas.width  = window.innerWidth;
      s.H = s.canvas.height = window.innerHeight;
    },

    _spawnParticles() {
      const { COUNT, MAX_SPEED, DOT_RADIUS } = this._config;
      const { W, H } = this._state;
      this._state.particles = Array.from({ length: COUNT }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = MAX_SPEED * (0.3 + Math.random() * 0.7);
        return {
          x:     Math.random() * W,
          y:     Math.random() * H,
          vx:    Math.cos(angle) * speed,
          vy:    Math.sin(angle) * speed,
          r:     DOT_RADIUS * (0.6 + Math.random() * 0.8),
          alpha: 0.4 + Math.random() * 0.5,
        };
      });
    },

    _loop() {
      const s = this._state;
      const c = this._config;

      s.ctx.clearRect(0, 0, s.W, s.H);

      for (let i = 0; i < s.particles.length; i++) {
        const p = s.particles[i];

        // Mouse repulsion
        if (s.mouse.x !== null) {
          const dx   = p.x - s.mouse.x;
          const dy   = p.y - s.mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < c.MOUSE_REPEL && dist > 0) {
            const force = (c.MOUSE_REPEL - dist) / c.MOUSE_REPEL;
            p.vx += (dx / dist) * force * c.REPEL_FORCE;
            p.vy += (dy / dist) * force * c.REPEL_FORCE;
          }
        }

        p.vx *= 0.995;
        p.vy *= 0.995;

        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > c.MAX_SPEED * 2) {
          p.vx = (p.vx / spd) * c.MAX_SPEED * 2;
          p.vy = (p.vy / spd) * c.MAX_SPEED * 2;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = s.W;
        if (p.x > s.W) p.x = 0;
        if (p.y < 0) p.y = s.H;
        if (p.y > s.H) p.y = 0;

        s.ctx.beginPath();
        s.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        s.ctx.fillStyle = `rgba(${c.DOT_COLOR}, ${p.alpha})`;
        s.ctx.fill();
      }

      // Draw connection lines
      for (let i = 0; i < s.particles.length; i++) {
        for (let j = i + 1; j < s.particles.length; j++) {
          const a  = s.particles[i];
          const b  = s.particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < c.CONNECT_DIST) {
            const opacity = (1 - d / c.CONNECT_DIST) * 0.25;
            s.ctx.beginPath();
            s.ctx.moveTo(a.x, a.y);
            s.ctx.lineTo(b.x, b.y);
            s.ctx.strokeStyle = `rgba(${c.LINE_COLOR}, ${opacity})`;
            s.ctx.lineWidth   = 0.6;
            s.ctx.stroke();
          }
        }
      }

      s.animId = requestAnimationFrame(() => this._loop());
    },

    _bindEvents() {
      const s = this._state;

      window.addEventListener('resize', () => {
        cancelAnimationFrame(s.animId);
        this._resize();
        this._spawnParticles();
        this._loop();
      });

      window.addEventListener('mousemove', (e) => {
        s.mouse.x = e.clientX;
        s.mouse.y = e.clientY;
      });

      window.addEventListener('mouseleave', () => {
        s.mouse.x = null;
        s.mouse.y = null;
      });
    },
  };

})(window.Portfolio);
