/**
 * scroll-reveal.js — Scroll-based Reveal Animation Effect
 * ─────────────────────────────────────────────────────────────────────────────
 * Uses IntersectionObserver to animate .reveal elements into view
 * as the user scrolls down the page. Respects prefers-reduced-motion.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.Effects = Portfolio.Effects || {};

  Portfolio.Effects.ScrollReveal = {

    _observer: null,

    init() {
      // Respect reduced motion preference
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        // Make all reveals instantly visible
        Portfolio.DOM.$$('.reveal').forEach(el => el.classList.add('visible'));
        return;
      }

      this._observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              this._observer.unobserve(entry.target); // fire once
            }
          });
        },
        {
          threshold:  0.1,
          rootMargin: '0px 0px -48px 0px',
        }
      );

      // Apply stagger delays within known grid containers
      this._applyStagger('.edu-grid',         '.reveal', 100);
      this._applyStagger('.skills-grid',      '.reveal', 70);
      this._applyStagger('.projects-grid',    '.reveal', 90);
      this._applyStagger('.journey-grid',     '.reveal', 70);
      this._applyStagger('.interests-grid',   '.reveal', 70);
      this._applyStagger('.about-stats',      '.stat-card', 60);
      this._applyStagger('.contact-profiles', '.reveal', 80);

      // Observe all reveal targets
      Portfolio.DOM.$$('.reveal').forEach(el => this._observer.observe(el));
    },

    /** Add incremental transition-delay to children of a container */
    _applyStagger(containerSelector, childSelector, stepMs) {
      const container = Portfolio.DOM.$(containerSelector);
      if (!container) return;
      Portfolio.DOM.$$(childSelector, container).forEach((child, i) => {
        child.style.transitionDelay = `${i * stepMs}ms`;
      });
    },
  };

})(window.Portfolio);
