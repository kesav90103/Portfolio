/**
 * nav.js
 * Handles:
 *   - Navbar background change on scroll
 *   - Mobile hamburger toggle
 *   - Active nav link highlighting based on scroll position
 *   - Smooth close of mobile menu on link click
 */

(function () {
  'use strict';

  const navbar    = document.getElementById('navbar');
  const toggle    = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');
  const links     = navLinks ? navLinks.querySelectorAll('.nav-link') : [];

  // ── Scroll: navbar background ─────────────────────────────────
  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveLink();
  }

  // ── Active link: highlight whichever section is in view ──────
  function highlightActiveLink() {
    const scrollPos = window.scrollY + 100;

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if (!target) return;

      const top    = target.offsetTop;
      const bottom = top + target.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  // ── Hamburger toggle ──────────────────────────────────────────
  function toggleMenu() {
    if (!toggle || !navLinks) return;
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  // ── Close mobile menu on link click ──────────────────────────
  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (navLinks && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle && toggle.classList.remove('open');
      }
    });
  });

  // ── Init ─────────────────────────────────────────────────────
  if (toggle) toggle.addEventListener('click', toggleMenu);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();
