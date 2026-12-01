/**
 * spotlight.js — CodeForge Radial Spotlight Hover Effect
 * ─────────────────────────────────────────────────────────────────────────────
 * Tracks pointer coordinates inside .bento-card elements and updates
 * --mouse-x / --mouse-y CSS variables for subtle radial surface glow.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.Effects = Portfolio.Effects || {};

  Portfolio.Effects.Spotlight = {
    init() {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.bento-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }, { passive: true });
    },
  };

})(window.Portfolio);
