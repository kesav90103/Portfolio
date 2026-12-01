/**
 * main.js
 * Entry point — miscellaneous UI enhancements:
 *   - Smooth scroll for anchor links (fallback)
 *   - Project card tilt on mouse move
 *   - Current year in footer
 *   - Copy email on click
 */

(function () {
  'use strict';

  // ── Update footer year automatically ─────────────────────────
  const yearEl = document.querySelector('.footer-copy');
  if (yearEl) {
    yearEl.innerHTML = yearEl.innerHTML.replace(
      /©\s*\d{4}/,
      `© ${new Date().getFullYear()}`
    );
  }

  // ── Smooth scroll polyfill for older browsers ─────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── Subtle mouse-tilt on project cards ───────────────────────
  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -4;   // degrees
      const tiltY  = dx *  4;

      card.style.transform = `
        translateY(-6px)
        perspective(800px)
        rotateX(${tiltX}deg)
        rotateY(${tiltY}deg)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── Typing cursor blink on hero tagline ──────────────────────
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.cssText = `
      color: var(--clr-accent);
      margin-left: 2px;
      animation: pulse-dot 1s step-end infinite;
      font-weight: 300;
    `;
    tagline.appendChild(cursor);
  }

  // ── Log build info ────────────────────────────────────────────
  console.log(
    '%c Chennakesava Naidu Bandaru — Portfolio ',
    'background:#38bdf8;color:#050811;font-weight:700;padding:4px 8px;border-radius:4px;'
  );
  console.log(
    '%c github.com/kesav90103',
    'color:#94a3b8;font-family:monospace;'
  );

})();
