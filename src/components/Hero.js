/**
 * Hero.js — CodeForge-Inspired Hero + Interactive Terminal + Stack Marquee
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Hero = {

    render() {
      const hero      = Portfolio.API.getHero();
      const meta      = Portfolio.API.getMeta();
      const projects  = Portfolio.API.getProjects();
      const skills    = Portfolio.API.getAllSkillItems();
      const education = Portfolio.API.getEducation();

      const parts     = meta.name.split(' ');
      const firstName = parts.slice(0, 2).join(' ');
      const lastName  = parts.slice(2).join(' ');

      const marqueeChips = skills.concat(skills).map(item =>
        `<span class="marquee-chip">${item}</span>`
      ).join('');

      const slms = projects.find(p => p.id === 'smart-lab') || projects[0];
      const diploma = education[0];

      return `
        <section id="hero" class="hero section section-full">
          <div class="hero-bg-grid"></div>
          <div class="hero-orbs">
            <div class="orb orb--1"></div>
            <div class="orb orb--2"></div>
          </div>
          <canvas id="particle-canvas"></canvas>

          <div class="container hero-content">
            <div class="cf-shiny-pill">
              <span class="status-dot"></span>
              <span>${meta.status}</span>
            </div>

            <h1 class="hero-title">
              <span class="hero-title__first">${firstName}</span>
              <span class="hero-title__last gradient-text"> ${lastName}</span>
            </h1>

            <div class="hero-tagline-wrap">
              <span class="hero-tagline-label" id="hero-tagline">${hero.taglines[0]}</span>
              <span class="hero-cursor">_</span>
            </div>

            <p class="hero-intro">${hero.intro}</p>

            <div class="hero-actions">
              <a href="${hero.cta.primary.href}" class="btn btn--primary">
                ${hero.cta.primary.text} →
              </a>
              <button type="button" class="btn btn--outline" data-download-resume>
                ↓ Download Resume (.pdf)
              </button>
              <button type="button" class="btn btn--ghost" data-open-resume>
                Preview Resume
              </button>
              <a href="${hero.cta.secondary.href}" class="btn btn--ghost">
                ${hero.cta.secondary.text}
              </a>
            </div>

            <!-- CodeForge Interactive Terminal / Code Diff Showcase -->
            <div class="hero-showcase" id="hero-terminal">
              <div class="terminal-header">
                <div class="window-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <div class="terminal-tabs" role="tablist" aria-label="Developer showcase tabs">
                  <button type="button" class="terminal-tab active" data-term-tab="cli" role="tab" aria-selected="true">
                    $ profile.sh
                  </button>
                  <button type="button" class="terminal-tab" data-term-tab="code" role="tab" aria-selected="false">
                    slms_stream.py
                  </button>
                  <button type="button" class="terminal-tab" data-term-tab="json" role="tab" aria-selected="false">
                    stack.json
                  </button>
                </div>
                <span class="term-muted" style="font-family:var(--font-mono);font-size:11px;">kesav@dev</span>
              </div>

              <div class="terminal-body">
                <!-- Tab 1: CLI Readout -->
                <div class="terminal-panel active" data-term-panel="cli">
                  <div><span class="term-prompt">$</span><span class="term-cmd">whoami --verbose</span></div>
                  <div class="term-muted">→ ${meta.name} (${meta.role})</div>
                  <div class="term-muted">→ ${diploma.degree} @ ${diploma.institution} · <span class="term-ok">${diploma.result}</span></div>
                  <br />
                  <div><span class="term-prompt">$</span><span class="term-cmd">projects --list --status</span></div>
                  ${projects.map(p =>
                    `<div><span class="term-ok">✓</span> [${p.statusLabel}] <span class="term-cmd">${p.title}</span> <span class="term-muted">(${p.tech.slice(0, 4).join(', ')})</span></div>`
                  ).join('')}
                </div>

                <!-- Tab 2: Code Diff / SLMS Snippet -->
                <div class="terminal-panel" data-term-panel="code">
                  <div class="term-muted"># ${slms.title} — Real-time WebSocket Telemetry</div>
                  <div><span class="term-key">from</span> fastapi <span class="term-key">import</span> FastAPI, WebSocket</div>
                  <div><span class="term-key">async def</span> stream_lab_telemetry(ws: WebSocket):</div>
                  <span class="term-diff-del">-   poll_legacy_sockets(interval=30)</span>
                  <span class="term-diff-add">+   await ws.accept()  # JWT-verified Windows Service stream (port 18080)</span>
                  <span class="term-diff-add">+   await broadcast_metrics(cpu, ram, disk, interval=5)</span>
                  <div class="term-muted"># Buffered via SQLite WAL outbox with DPAPI machine vault</div>
                </div>

                <!-- Tab 3: Live JSON from Portfolio API -->
                <div class="terminal-panel" data-term-panel="json">
                  <div>{</div>
                  <div>&nbsp;&nbsp;<span class="term-key">"developer"</span>: <span class="term-str">"${meta.shortName}"</span>,</div>
                  <div>&nbsp;&nbsp;<span class="term-key">"education"</span>: <span class="term-str">"${diploma.degree} (${diploma.period})"</span>,</div>
                  <div>&nbsp;&nbsp;<span class="term-key">"skills_count"</span>: ${skills.length},</div>
                  <div>&nbsp;&nbsp;<span class="term-key">"featured_repo"</span>: <span class="term-str">"${slms.github}"</span>,</div>
                  <div>&nbsp;&nbsp;<span class="term-key">"stack"</span>: [${skills.slice(0, 8).map(s => `<span class="term-str">"${s}"</span>`).join(', ')} ...]</div>
                  <div>}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- CodeForge Tech Stack Marquee -->
          <div class="stack-marquee-section" aria-label="Technologies used">
            <p class="stack-marquee-label">Building &amp; Shipping With</p>
            <div class="marquee-viewport">
              <div class="marquee-track">
                ${marqueeChips}
              </div>
            </div>
          </div>
        </section>`;
    },

    mount() {
      const { DOM } = Portfolio;

      // ── Tagline rotator ─────────────────────────────────────────
      const taglines = Portfolio.API.getHero().taglines;
      const el = DOM.$('#hero-tagline');
      if (el && taglines.length > 1) {
        let idx = 0;
        setInterval(() => {
          idx = (idx + 1) % taglines.length;
          el.style.opacity   = '0';
          el.style.transform = 'translateY(6px)';
          setTimeout(() => {
            el.textContent     = taglines[idx];
            el.style.opacity   = '1';
            el.style.transform = 'translateY(0)';
          }, 250);
        }, 2800);
      }

      // ── CodeForge Terminal Tab Switcher ─────────────────────────
      DOM.delegate(document, 'click', '[data-term-tab]', (_, tabBtn) => {
        const target = tabBtn.dataset.termTab;
        DOM.$$('[data-term-tab]').forEach(btn => {
          const active = btn.dataset.termTab === target;
          DOM.toggleClass(btn, 'active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        DOM.$$('[data-term-panel]').forEach(panel => {
          DOM.toggleClass(panel, 'active', panel.dataset.termPanel === target);
        });
      });
    },
  };

})(window.Portfolio);
