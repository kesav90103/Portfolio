/**
 * ResumeModal.js — Interactive Resume Preview & Download Modal
 * ─────────────────────────────────────────────────────────────────────────────
 * Displays the live ATS resume generated from portfolio data.
 * Subscribes to Store('resumeOpen') and triggers PDF download or Print view.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';
  Portfolio.Components = Portfolio.Components || {};

  Portfolio.Components.ResumeModal = {

    render() {
      return `
        <div class="modal-backdrop" id="resume-modal-backdrop"
             role="dialog" aria-modal="true" aria-labelledby="resume-modal-title">
          <div class="resume-modal">
            <div class="resume-modal__bar">
              <div>
                <h3 class="resume-modal__title" id="resume-modal-title">
                  resume.pdf — Generated from Portfolio Data
                </h3>
              </div>
              <div class="resume-modal__actions">
                <button type="button" class="btn btn--primary btn--sm" id="btn-download-pdf">
                  ↓ Download PDF
                </button>
                <button type="button" class="btn btn--outline btn--sm" id="btn-print-resume">
                  ⎙ Print / Save PDF
                </button>
                <button type="button" class="btn btn--ghost btn--sm" id="btn-close-resume"
                        aria-label="Close resume modal">
                  ✕ Close
                </button>
              </div>
            </div>
            <div class="resume-modal__scroll" id="resume-modal-body">
              ${Portfolio.ResumeBuilder.buildHTML()}
            </div>
          </div>
        </div>`;
    },

    mount() {
      const { DOM, Store, ResumeBuilder } = Portfolio;
      const backdrop = DOM.$('#resume-modal-backdrop');
      const btnPdf   = DOM.$('#btn-download-pdf');
      const btnPrint = DOM.$('#btn-print-resume');
      const btnClose = DOM.$('#btn-close-resume');

      // Store subscription for open/close
      Store.subscribe('resumeOpen', (open) => {
        DOM.toggleClass(backdrop, 'open', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });

      // Global delegate for any button with data-open-resume or data-download-resume
      DOM.delegate(document, 'click', '[data-open-resume]', (e) => {
        e.preventDefault();
        Store.set('resumeOpen', true);
      });

      DOM.delegate(document, 'click', '[data-download-resume]', (e) => {
        e.preventDefault();
        ResumeBuilder.downloadPDF();
      });

      if (btnPdf)   btnPdf.addEventListener('click', () => ResumeBuilder.downloadPDF());
      if (btnPrint) btnPrint.addEventListener('click', () => ResumeBuilder.printResume());
      if (btnClose) btnClose.addEventListener('click', () => Store.set('resumeOpen', false));

      // Click outside modal to close
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) Store.set('resumeOpen', false);
        });
      }

      // Escape key closes modal
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && Store.get('resumeOpen')) {
          Store.set('resumeOpen', false);
        }
      });
    },
  };

})(window.Portfolio);
