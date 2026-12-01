/**
 * Skills.js — CodeForge Bento Grid + Interactive Category Filter
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Skills = {

    render() {
      const groups = Portfolio.API.getSkills();
      const categories = ['All', ...groups.map(g => g.category)];

      const filterTabs = categories.map(cat => `
        <button type="button"
                class="filter-tab ${cat === 'All' ? 'active' : ''}"
                data-skill-filter="${cat}">
          ${cat}
        </button>`).join('');

      const cards = groups.map(group => {
        const pillClass = group.variant !== 'default' ? `pill--${group.variant}` : '';
        const pills = group.items.map(item =>
          `<span class="pill ${pillClass}">${item}</span>`).join('');

        return `
          <div class="skill-group bento-card reveal" data-skill-cat="${group.category}">
            <div class="skill-group__head">
              <h3 class="skill-group__title">
                <span class="skill-icon">${group.icon}</span> ${group.category}
              </h3>
              <span class="skill-count">${group.items.length}</span>
            </div>
            <div class="skill-pills">${pills}</div>
          </div>`;
      }).join('');

      return `
        <section id="skills" class="section">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">03 // Technical Stack</span>
              <h2 class="section-title">Tools, Languages &amp; Systems</h2>
              <p class="section-subtitle">
                Technologies I actively build with across backend services, web apps, mobile, and networking.
              </p>
            </div>

            <div class="skills-toolbar reveal" role="tablist" aria-label="Filter skills by category">
              ${filterTabs}
            </div>

            <div class="skills-grid">${cards}</div>
          </div>
        </section>`;
    },

    mount() {
      const { DOM, Store } = Portfolio;

      DOM.delegate(document, 'click', '[data-skill-filter]', (_, btn) => {
        Store.set('skillFilter', btn.dataset.skillFilter);
      });

      Store.subscribe('skillFilter', (activeCat) => {
        DOM.$$('[data-skill-filter]').forEach(btn => {
          DOM.toggleClass(btn, 'active', btn.dataset.skillFilter === activeCat);
        });
        DOM.$$('[data-skill-cat]').forEach(card => {
          const show = activeCat === 'All' || card.dataset.skillCat === activeCat;
          DOM.toggleClass(card, 'is-hidden', !show);
        });
      });
    },
  };

})(window.Portfolio);
