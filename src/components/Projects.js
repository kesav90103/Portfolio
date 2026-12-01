/**
 * Projects.js — CodeForge Featured Border-Beam + Interactive Cards
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  function getMiniPreview(proj) {
    if (proj.id === 'port-detection') {
      return `
        <div class="project-mini-term">
          <div><span class="term-prompt">$</span><span class="term-cmd">python port_scan.py --target host</span></div>
          <div class="term-ok">✓ Port 80/443 open — HTTP/HTTPS service detected</div>
          <div class="term-muted">→ Groq AI Summary: standard web ports exposed; TLS active.</div>
        </div>`;
    }
    if (proj.id === 'numberpulse') {
      return `
        <div class="project-mini-term">
          <div><span class="term-prompt">&gt;</span><span class="term-cmd">numberpulse.analyze(sequence_window=32)</span></div>
          <div class="term-muted">→ Computing frequency distribution &amp; Markov transition weights…</div>
          <div class="term-key">status: active research · probability model experiment</div>
        </div>`;
    }
    return '';
  }

  Portfolio.Components.Projects = {

    render() {
      const projects = Portfolio.API.getProjects();

      const cards = projects.map(proj => {
        const isFeatured = proj.id === 'smart-lab';
        const techTags = proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
        const highlights = proj.highlights.map(h => `<li>${h}</li>`).join('');
        const demoBtn = proj.demo
          ? `<a href="${proj.demo}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">Live Demo ↗</a>`
          : '';
        const glowClass = proj.glowVariant
          ? `project-card__glow project-card__glow--${proj.glowVariant}`
          : 'project-card__glow';

        const archDiagram = isFeatured ? `
          <div class="project-arch">
            <p class="project-arch__label">System Architecture</p>
            <div class="arch-row">
              <div class="arch-node arch-node--host">
                <span class="arch-node__icon">🖥️</span>
                <span class="arch-node__title">Host PC</span>
                <span class="arch-node__sub">FastAPI Service + Tauri Dashboard</span>
              </div>
            </div>
            <div class="arch-arrow">↕ WebSocket · REST API (port 18080)</div>
            <div class="arch-row arch-row--wide">
              <div class="arch-node arch-node--client">
                <span class="arch-node__icon">💻</span>
                <span class="arch-node__title">Student PC 1</span>
                <span class="arch-node__sub">Client Agent Service</span>
              </div>
              <div class="arch-node arch-node--client">
                <span class="arch-node__icon">💻</span>
                <span class="arch-node__title">Student PC 2</span>
                <span class="arch-node__sub">Client Agent Service</span>
              </div>
              <div class="arch-node arch-node--more">
                <span class="arch-node__icon">…</span>
                <span class="arch-node__title">Up to 100+</span>
                <span class="arch-node__sub">Workstations</span>
              </div>
            </div>
          </div>` : '';

        const bodyContent = isFeatured ? `
          <div class="project-card__split">
            <div style="display:flex;flex-direction:column;gap:var(--space-4);">
              <p class="project-card__desc">${proj.description}</p>
              <div class="project-card__tech">${techTags}</div>
              <ul class="project-card__highlights">${highlights}</ul>
            </div>
            ${archDiagram}
          </div>` : `
          <p class="project-card__desc">${proj.description}</p>
          ${getMiniPreview(proj)}
          <div class="project-card__tech">${techTags}</div>
          <ul class="project-card__highlights">${highlights}</ul>`;

        return `
          <article class="project-card bento-card ${isFeatured ? 'project-card--featured' : ''} reveal"
                   data-project-id="${proj.id}">
            <div class="${glowClass}"></div>
            <div class="project-card__header">
              <div class="project-number">PROJECT // ${proj.number}</div>
              <span class="badge badge--${proj.status}">${proj.statusLabel}</span>
            </div>
            <h3 class="project-card__title">${proj.title}</h3>
            ${bodyContent}
            <div class="project-card__footer">
              <a href="${proj.github}" target="_blank" rel="noopener"
                 class="btn btn--outline btn--sm">View on GitHub ↗</a>
              ${demoBtn}
            </div>
          </article>`;
      }).join('');

      return `
        <section id="projects" class="section section--alt">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">04 // Featured Work</span>
              <h2 class="section-title">What I've Built</h2>
              <p class="section-subtitle">
                Real-world software, network utilities, and ongoing experiments built from the ground up.
              </p>
            </div>
            <div class="projects-grid">${cards}</div>
          </div>
        </section>`;
    },

    mount() {
      // Subtle 3D perspective tilt on non-featured cards for responsiveness
      Portfolio.DOM.$$('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const r  = card.getBoundingClientRect();
          const cx = r.left + r.width  / 2;
          const cy = r.top  + r.height / 2;
          const dx = (e.clientX - cx) / (r.width  / 2);
          const dy = (e.clientY - cy) / (r.height / 2);
          const factor = card.classList.contains('project-card--featured') ? 1.5 : 3.2;
          card.style.transform = `translateY(-4px) perspective(900px) rotateX(${dy * -factor}deg) rotateY(${dx * factor}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    },
  };

})(window.Portfolio);
