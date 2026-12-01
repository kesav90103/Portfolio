/**
 * Education.js — CodeForge Architectural Education Grid
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Education = {

    render() {
      const items = Portfolio.API.getEducation();

      const cards = items.map(edu => `
        <article class="timeline-card bento-card reveal">
          <div>
            <div class="timeline-card__header">
              <div>
                <h3 class="timeline-card__title">${edu.degree}</h3>
                <p class="timeline-card__institution">${edu.institution}</p>
              </div>
              <div class="timeline-card__meta">
                <span class="badge badge--${edu.status}">${edu.statusLabel}</span>
                <span class="timeline-year">${edu.period}</span>
              </div>
            </div>
            <p class="timeline-card__desc" style="margin-top:var(--space-4);">${edu.description}</p>
          </div>
          <div class="timeline-card__footer">
            <span class="result-pill">📊 ${edu.result} — ${edu.resultLabel}</span>
            <span class="timeline-year">${edu.id === 'diploma' ? 'CME' : 'SSC'}</span>
          </div>
        </article>`).join('');

      return `
        <section id="education" class="section section--alt">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">02 // Education</span>
              <h2 class="section-title">Academic Foundation</h2>
              <p class="section-subtitle">
                Formal computer engineering studies paired with hands-on systems building.
              </p>
            </div>
            <div class="edu-grid">${cards}</div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
