/**
 * Navbar.js — CodeForge Sticky Navigation Component
 * ─────────────────────────────────────────────────────────────────────────────
 * Features:
 *   - Sticky 64px backdrop-blur bar with pill-hover links
 *   - Light/Dark theme switcher synced to Store('theme')
 *   - Quick Resume Preview/Download trigger button
 *   - Mobile drawer toggle synced to Store('navOpen')
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  function getThemeIcon(theme) {
    if (theme === 'light') {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  }

  Portfolio.Components.Navbar = {

    render() {
      const meta  = Portfolio.API.getMeta();
      const nav   = Portfolio.API.getNav();
      const theme = Portfolio.Store.get('theme') || 'dark';

      const links = nav.map(item => `
        <li>
          <a href="${item.href}"
             class="nav-link"
             data-section="${item.href.slice(1)}">
            ${item.label}
          </a>
        </li>`).join('');

      return `
        <nav class="navbar" id="navbar">
          <div class="nav-container">
            <a href="#hero" class="nav-logo">
              <span class="logo-mark">&lt;/&gt;</span>
              <span class="logo-name">${meta.shortName}</span>
            </a>

            <ul class="nav-links" id="nav-links">
              ${links}
            </ul>

            <div class="nav-actions">
              <button type="button" class="theme-btn" id="theme-toggle"
                      aria-label="Toggle theme" title="Switch light / dark theme">
                ${getThemeIcon(theme)}
              </button>
              <button type="button" class="btn btn--primary btn--pill btn--sm"
                      data-open-resume>
                <span>↓</span>
                <span class="nav-resume-label">Resume</span>
              </button>
              <button class="nav-toggle" id="nav-toggle"
                      aria-label="Toggle navigation" aria-expanded="false">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </nav>`;
    },

    mount() {
      const { DOM, Store } = Portfolio;
      const toggle    = DOM.$('#nav-toggle');
      const navLinks  = DOM.$('#nav-links');
      const themeBtn  = DOM.$('#theme-toggle');

      function applyTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        if (themeBtn) themeBtn.innerHTML = getThemeIcon(theme);
        try { localStorage.setItem('portfolio_theme', theme); } catch (_) {}
      }

      // Apply initial saved theme immediately
      applyTheme(Store.get('theme') || 'dark');

      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const next = Store.get('theme') === 'dark' ? 'light' : 'dark';
          Store.set('theme', next);
        });
      }

      Store.subscribe('theme', applyTheme);

      // ── Scroll shadow ───────────────────────────────────────────
      window.addEventListener('scroll', () => {
        DOM.toggleClass(DOM.$('.navbar'), 'scrolled', window.scrollY > 24);
      }, { passive: true });

      // ── Mobile toggle ───────────────────────────────────────────
      if (toggle) {
        toggle.addEventListener('click', () => {
          Store.set('navOpen', !Store.get('navOpen'));
        });
      }

      // ── Store → DOM: navOpen ────────────────────────────────────
      Store.subscribe('navOpen', (open) => {
        DOM.toggleClass(navLinks, 'open', open);
        DOM.toggleClass(toggle, 'open', open);
        if (toggle) toggle.setAttribute('aria-expanded', String(open));
      });

      // ── Store → DOM: activeSection highlights nav link ──────────
      Store.subscribe('activeSection', (id) => {
        DOM.$$('.nav-link').forEach(link => {
          DOM.toggleClass(link, 'active', link.dataset.section === id);
        });
      });

      // ── Close mobile nav when any link is clicked ───────────────
      DOM.delegate(document, 'click', '.nav-link', () => {
        if (Store.get('navOpen')) Store.set('navOpen', false);
      });
    },
  };

})(window.Portfolio);
