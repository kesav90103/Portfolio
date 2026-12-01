/**
 * router.js — Client-side Section Router
 * ─────────────────────────────────────────────────────────────────────────────
 * Tracks which section is currently in view using IntersectionObserver.
 * Publishes the active section ID to the Store.
 * The Navbar component subscribes to this to highlight the correct link.
 *
 * Also handles smooth-scroll anchor navigation.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.Router = {

    _observer: null,

    init() {
      const sections = Portfolio.DOM.$$('section[id]');

      // ── IntersectionObserver: publish active section ────────────
      this._observer = new IntersectionObserver(
        (entries) => {
          // Pick the entry with the greatest intersection ratio
          let best = null;
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              if (!best || entry.intersectionRatio > best.intersectionRatio) {
                best = entry;
              }
            }
          });
          if (best) {
            Portfolio.Store.set('activeSection', best.target.id);
          }
        },
        {
          threshold:  [0.2, 0.5],
          rootMargin: '-80px 0px -40% 0px',
        }
      );

      sections.forEach(s => this._observer.observe(s));

      // ── Smooth scroll for all hash links ───────────────────────
      Portfolio.DOM.delegate(document, 'click', 'a[href^="#"]', (e, target) => {
        const href = target.getAttribute('href');
        if (!href || href === '#') return;
        e.preventDefault();
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },

    /** Programmatically navigate to a section */
    navigateTo(sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  };

})(window.Portfolio);
