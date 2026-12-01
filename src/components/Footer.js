/**
 * Footer.js — CodeForge Architectural Site Footer Component
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Footer = {

    render() {
      const meta = Portfolio.API.getMeta();
      const year = new Date().getFullYear();

      return `
        <footer class="footer">
          <div class="container footer-inner">
            <div class="footer-brand">
              <span class="footer-logo">
                <span class="logo-bracket">&lt;</span>${meta.shortName}<span class="logo-bracket">/&gt;</span>
              </span>
              <span class="footer-copy">&copy; ${year} ${meta.name}</span>
            </div>
            <p class="footer-stack">
              CodeForge-inspired UI &middot; HTML · CSS · Vanilla JS
            </p>
          </div>
        </footer>`;
    },

    mount() {},
  };

})(window.Portfolio);
