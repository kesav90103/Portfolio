/**
 * About.js — CodeForge Bento Grid Profile Component
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.About = {

    render() {
      const about = Portfolio.API.getAbout();
      const meta  = Portfolio.API.getMeta();

      const tags  = about.tags.map(t => `<span class="tag">${t}</span>`).join('');
      const paras = about.paragraphs.map(p => `<p>${p}</p>`).join('');
      const stats = about.stats.map(s => `
        <div class="stat-card bento-card">
          <span class="stat-number">${s.number}</span>
          <span class="stat-label">${s.label}</span>
        </div>`).join('');

      return `
        <section id="about" class="section">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">01 // About</span>
              <h2 class="section-title">Developer Profile</h2>
              <p class="section-subtitle">${meta.role}</p>
            </div>

            <div class="about-bento reveal">
              <div class="about-profile-cell bento-card">
                <div class="avatar-ring">
                  <div class="avatar-inner">
                    <span class="avatar-initials">${meta.initials}</span>
                  </div>
                </div>

                <div class="avatar-tags">${tags}</div>

                <div class="profile-meta-list">
                  <div class="profile-meta-row">
                    <span>focus</span><span>Backend &amp; Systems</span>
                  </div>
                  <div class="profile-meta-row">
                    <span>college</span><span>Andhra Polytechnic</span>
                  </div>
                  <div class="profile-meta-row">
                    <span>status</span><span style="color:var(--clr-green);">Active Builder</span>
                  </div>
                </div>

                <button type="button" class="btn btn--outline btn--sm" style="width:100%;" data-open-resume>
                  View ATS Resume →
                </button>
              </div>

              <div class="about-body-cell">
                <div class="about-text">
                  <p class="about-lead">${about.summary}</p>
                  ${paras}
                </div>
                <div class="about-stats">${stats}</div>
              </div>
            </div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
