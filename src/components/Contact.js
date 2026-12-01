/**
 * Contact.js — CodeForge CTA + Contact + Resume Download Section
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.Contact = {

    render() {
      const contact = Portfolio.API.getContact();

      const githubIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57
          0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695
          -.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99
          .105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225
          -.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405
          c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225
          0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3
          0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>`;

      const linkedinIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136
          2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267
          5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782
          13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24
          1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>`;

      return `
        <section id="contact" class="section section--alt">
          <div class="container">
            <div class="section-header reveal">
              <span class="section-label">08 // Connect &amp; Resume</span>
              <h2 class="section-title">Let's Connect</h2>
            </div>

            <div class="contact-layout">
              <div class="contact-intro reveal">
                <p class="contact-lead">
                  I'm always open to interesting conversations, technical collaborations, and
                  new learning opportunities. Grab a copy of my resume or reach out directly.
                </p>
                <div class="contact-cta-row">
                  <a href="mailto:${contact.email}"
                     class="btn btn--primary contact-email-btn">
                    ✉ ${contact.email}
                  </a>
                  <button type="button" class="btn btn--outline" data-download-resume>
                    ↓ Download Resume (.pdf)
                  </button>
                  <button type="button" class="btn btn--ghost" data-open-resume>
                    Preview Resume
                  </button>
                </div>
              </div>

              <div class="contact-profiles reveal">
                <a href="${contact.github}" target="_blank" rel="noopener"
                   class="profile-card bento-card">
                  <div class="profile-card__icon">${githubIcon}</div>
                  <div class="profile-card__info">
                    <span class="profile-card__label">GitHub</span>
                    <span class="profile-card__handle">@kesav90103</span>
                  </div>
                  <span class="profile-card__arrow">↗</span>
                </a>

                <a href="${contact.linkedin}" target="_blank" rel="noopener"
                   class="profile-card bento-card">
                  <div class="profile-card__icon profile-card__icon--blue">${linkedinIcon}</div>
                  <div class="profile-card__info">
                    <span class="profile-card__label">LinkedIn</span>
                    <span class="profile-card__handle">Chennakesava Naidu Bandaru</span>
                  </div>
                  <span class="profile-card__arrow">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>`;
    },

    mount() {},
  };

})(window.Portfolio);
