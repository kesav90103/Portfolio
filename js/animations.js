/**
 * animations.js
 * Intersection Observer–based scroll-reveal.
 * Any element with class .reveal will animate in when it enters
 * the viewport. No external library needed.
 */

(function () {
  'use strict';

  // ── Scroll Reveal ─────────────────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after first reveal (fire-once)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold:  0.12,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  // Observe all .reveal elements
  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  // ── Stagger siblings within containers ───────────────────────
  // e.g., skill-group cards, project cards, interest cards
  const staggerContainers = [
    '.skills-grid',
    '.projects-grid',
    '.interests-grid',
    '.about-stats',
    '.timeline',
    '.journey-track',
    '.contact-profiles',
  ];

  staggerContainers.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;

    const children = container.querySelectorAll('.reveal');
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * 80}ms`;
    });
  });

})();
