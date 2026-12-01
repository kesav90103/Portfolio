/**
 * Interests.js — CodeForge 3x2 Bento Focus Areas Grid
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Interests = {

    render() {
      const interests = Portfolio.API.getInterests();

      const cards = interests.map(item => `
        <div class="interest-card bento-card reveal">
          <div class="interest-icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </div>`).join('');

      return `
        <section id="interests" class="section">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">07 // Focus Areas</span>
              <h2 class="section-title">What Drives Me</h2>
              <p class="section-subtitle">
                Domains and engineering problems I keep exploring outside the classroom.
              </p>
            </div>
            <div class="interests-grid">${cards}</div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
