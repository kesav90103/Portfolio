/**
 * Demo.js — CodeForge Window-Framed Project Demo Showcase
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Demo = {

    render() {
      const meta = Portfolio.API.getMeta();

      return `
        <section id="demo" class="section section--alt">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="section-label">06 // Live Showcase</span>
              <h2 class="section-title">Project Demos &amp; Walkthroughs</h2>
              <p class="section-subtitle">
                Dedicated media viewport ready for recorded system demos and architecture walkthroughs.
              </p>
            </div>

            <div class="demo-window reveal">
              <div class="window-chrome">
                <div class="window-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="window-url">demo://kesav.portfolio/walkthroughs</span>
                <span style="font-family:var(--font-mono);font-size:11px;color:var(--clr-text-muted);">16:9</span>
              </div>

              <div class="demo-placeholder">
                <div class="demo-icon">▶</div>
                <h3>Video &amp; Demo Area</h3>
                <p>Project walkthroughs, screen recordings, and live demos will appear here.</p>
                <p class="demo-hint">
                  To add a video, open <code>src/components/Demo.js</code>
                  and replace this placeholder with a <code>&lt;video&gt;</code> tag
                  or YouTube iframe.
                </p>
                <a href="${meta.github}" target="_blank" rel="noopener"
                   class="btn btn--outline btn--sm">See Code on GitHub ↗</a>
              </div>
            </div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
