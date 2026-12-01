/**
 * Journey.js — CodeForge Workflow Grid ("Setup. Connect. Build. Ship.")
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Journey = {

    render() {
      const steps = Portfolio.API.getJourney();

      const stepItems = steps.map((step, idx) => `
        <div class="journey-step__card bento-card reveal">
          <div class="journey-step__top">
            <span class="journey-step__num">STEP 0${idx + 1}</span>
            <span class="journey-step__icon">${step.icon}</span>
          </div>
          <h3>${step.title}</h3>
          <p>${step.body}</p>
        </div>`).join('');

      return `
        <section id="journey" class="section">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">05 // Learning Workflow</span>
              <h2 class="section-title">Learn. Build. Iterate. Ship.</h2>
              <p class="section-subtitle">
                My progression from secondary school fundamentals to building full networked systems.
              </p>
            </div>
            <div class="journey-grid">
              ${stepItems}
            </div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
