/**
 * app.js — Application Bootstrap (Entry Point)
 * ─────────────────────────────────────────────────────────────────────────────
 * Orchestrates the full startup sequence:
 *
 *   1. API.load()         → fetch data into Store
 *   2. buildPageHTML()    → render Navbar, framed page-shell sections, ResumeModal
 *   3. inject into DOM    → single insertAdjacentHTML (fast, minimal reflow)
 *   4. mountComponents()  → attach event listeners, subscriptions, timers
 *   5. initEffects()      → particles, scroll-reveal, spotlight
 *   6. Router.init()      → section tracking + smooth scroll
 *   7. hideLoader()       → fade out loading screen
 *
 * Data flow:
 *   portfolio.js  →  API  →  Store  →  Components (render)  →  DOM
 *                                   ↓
 *                            Components (mount) ← Store (subscribe)
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  const { DOM, API, Router } = Portfolio;
  const C = Portfolio.Components;
  const E = Portfolio.Effects;

  // Sections rendered inside the CodeForge 1280px framed rail (.page-shell)
  const SHELL_SECTIONS = [
    C.Hero,
    C.About,
    C.Education,
    C.Skills,
    C.Projects,
    C.Journey,
    C.Demo,
    C.Interests,
    C.Contact,
    C.Footer,
  ];

  // All mountable components (including fixed overlays outside .page-shell)
  const ALL_COMPONENTS = [
    C.Navbar,
    ...SHELL_SECTIONS,
    C.ResumeModal,
  ];

  function buildPageHTML() {
    const shellBody = SHELL_SECTIONS.map(comp => comp.render()).join('\n');
    return `
      ${C.Navbar.render()}
      <main class="page-shell">
        ${shellBody}
      </main>
      ${C.ResumeModal.render()}
    `;
  }

  function mountComponents() {
    ALL_COMPONENTS.forEach(comp => {
      if (comp && typeof comp.mount === 'function') comp.mount();
    });
  }

  function initEffects() {
    if (E.Particles)    E.Particles.init();
    if (E.ScrollReveal) E.ScrollReveal.init();
    if (E.Spotlight)    E.Spotlight.init();
  }

  function hideLoader() {
    const loader = DOM.$('#app-loader');
    if (!loader) return;
    loader.style.opacity   = '0';
    loader.style.transform = 'scale(1.03)';
    setTimeout(() => loader.remove(), 380);
  }

  async function boot() {
    try {
      await API.load();

      const app = DOM.$('#app');
      if (!app) throw new Error('#app root not found in DOM');
      app.insertAdjacentHTML('beforeend', buildPageHTML());

      mountComponents();
      initEffects();
      Router.init();

      setTimeout(hideLoader, 300);

      if (typeof console !== 'undefined') {
        console.log(
          '%c  Kesav Portfolio (CodeForge UI)  ',
          'background:#00a5ef;color:#ffffff;font-weight:700;padding:4px 10px;border-radius:6px;font-size:13px;'
        );
        console.log(
          '%c Data flow: portfolio.js → API → Store → Components → DOM',
          'color:#71717a;font-family:monospace;font-size:11px;'
        );
      }

    } catch (err) {
      console.error('[Portfolio] Boot failed:', err);
      hideLoader();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})(window.Portfolio);
