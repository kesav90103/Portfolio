/**
 * resume-builder.js — Portfolio-Driven Resume HTML & PDF Generator
 * ─────────────────────────────────────────────────────────────────────────────
 * Dynamically builds an ATS-friendly resume from Portfolio.API.getResumeData().
 * Zero hardcoded content — every skill, project, education entry, and link
 * comes straight from data/portfolio.js.
 *
 * Exports:
 *   Portfolio.ResumeBuilder.buildHTML()     → clean ATS HTML string
 *   Portfolio.ResumeBuilder.downloadPDF()   → generates & downloads a real .pdf
 *   Portfolio.ResumeBuilder.printResume()   → opens clean print-to-PDF view
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  function stripHtml(str) {
    return String(str || '').replace(/<[^>]+>/g, '');
  }

  function toPdfAscii(str) {
    return stripHtml(str)
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\u2022/g, '*')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pdfEscape(str) {
    return str
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function wrapLines(text, maxChars) {
    const words = toPdfAscii(text).split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (!w) continue;
      if ((current + (current ? ' ' : '') + w).length > maxChars) {
        if (current) lines.push(current);
        current = w;
      } else {
        current = current ? current + ' ' + w : w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  /**
   * Minimal, spec-compliant PDF 1.4 writer (Helvetica + Helvetica-Bold)
   * with automatic multi-page flow and accurate byte-offset xref table.
   */
  function generatePdfBytes(data) {
    const PAGE_W = 595.28; // A4 width in pt
    const PAGE_H = 841.89; // A4 height in pt
    const MARGIN_X = 46;
    const TOP_Y = 795;
    const BOTTOM_Y = 48;

    const pages = [[]];
    let y = TOP_Y;

    function curStream() {
      return pages[pages.length - 1];
    }

    function ensureSpace(needed) {
      if (y - needed < BOTTOM_Y) {
        pages.push([]);
        y = TOP_Y;
      }
    }

    function drawText(text, x, size, font, rgb) {
      const safe = pdfEscape(toPdfAscii(text));
      if (!safe) return;
      const [r, g, b] = rgb || [0.07, 0.09, 0.13];
      curStream().push(
        `BT /${font} ${size} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${safe}) Tj ET`
      );
    }

    function drawRule(x1, x2, yPos, thickness, rgb) {
      const [r, g, b] = rgb || [0.85, 0.87, 0.90];
      curStream().push(
        `q ${thickness} w ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG ${x1.toFixed(2)} ${yPos.toFixed(2)} m ${x2.toFixed(2)} ${yPos.toFixed(2)} l S Q`
      );
    }

    function addSectionHeader(title) {
      ensureSpace(34);
      y -= 8;
      drawText(title.toUpperCase(), MARGIN_X, 9.5, 'F2', [0.0, 0.47, 0.71]);
      y -= 5;
      drawRule(MARGIN_X, PAGE_W - MARGIN_X, y, 0.75, [0.82, 0.85, 0.89]);
      y -= 14;
    }

    function addWrapped(text, x, size, font, maxChars, lineH, rgb) {
      const lines = wrapLines(text, maxChars);
      lines.forEach(line => {
        ensureSpace(lineH);
        drawText(line, x, size, font, rgb);
        y -= lineH;
      });
    }

    const { meta, about, education, skills, projects, interests } = data;

    // ── Header ────────────────────────────────────────────────────
    drawText(meta.name, MARGIN_X, 19, 'F2', [0.04, 0.04, 0.05]);
    y -= 16;
    drawText(meta.role, MARGIN_X, 10, 'F2', [0.0, 0.47, 0.71]);
    y -= 14;
    drawText(
      `Email: ${meta.email}  |  GitHub: ${meta.github}  |  LinkedIn: ${meta.linkedin}`,
      MARGIN_X,
      8.2,
      'F1',
      [0.28, 0.32, 0.38]
    );
    y -= 8;
    drawRule(MARGIN_X, PAGE_W - MARGIN_X, y, 1.4, [0.06, 0.09, 0.16]);
    y -= 14;

    // ── Profile Summary ───────────────────────────────────────────
    addSectionHeader('Profile Summary');
    addWrapped(about.summary, MARGIN_X, 9.5, 'F1', 96, 13.5, [0.20, 0.23, 0.28]);
    if (about.paragraphs && about.paragraphs[0]) {
      addWrapped(about.paragraphs[0], MARGIN_X, 9.2, 'F1', 98, 13, [0.25, 0.28, 0.34]);
    }

    // ── Education ─────────────────────────────────────────────────
    addSectionHeader('Education');
    education.forEach(edu => {
      ensureSpace(38);
      drawText(edu.degree, MARGIN_X, 10, 'F2', [0.07, 0.09, 0.13]);
      const rightMeta = `${edu.period} (${edu.statusLabel})`;
      drawText(rightMeta, PAGE_W - MARGIN_X - rightMeta.length * 4.7, 8.8, 'F1', [0.35, 0.39, 0.45]);
      y -= 12.5;
      drawText(`${edu.institution}  |  Result: ${edu.result} (${edu.resultLabel})`, MARGIN_X, 9, 'F2', [0.22, 0.26, 0.32]);
      y -= 12;
      addWrapped(edu.description, MARGIN_X, 8.8, 'F1', 100, 12.2, [0.28, 0.31, 0.37]);
      y -= 4;
    });

    // ── Technical Skills ──────────────────────────────────────────
    addSectionHeader('Technical Skills');
    skills.forEach(group => {
      const line = `${group.category}: ${group.items.join(', ')}`;
      addWrapped(line, MARGIN_X, 9, 'F1', 98, 12.8, [0.18, 0.21, 0.26]);
    });

    // ── Projects ──────────────────────────────────────────────────
    addSectionHeader('Technical Projects');
    projects.forEach(proj => {
      ensureSpace(44);
      drawText(`${proj.title}  [${proj.statusLabel}]`, MARGIN_X, 10, 'F2', [0.07, 0.09, 0.13]);
      y -= 12.5;
      drawText(`Stack: ${proj.tech.join(', ')}  |  Repo: ${proj.github}`, MARGIN_X, 8.4, 'F1', [0.0, 0.45, 0.68]);
      y -= 12;
      addWrapped(proj.description, MARGIN_X, 8.9, 'F1', 100, 12.2, [0.22, 0.25, 0.31]);
      proj.highlights.forEach(h => {
        addWrapped(`- ${h}`, MARGIN_X + 10, 8.7, 'F1', 95, 11.8, [0.25, 0.28, 0.34]);
      });
      y -= 5;
    });

    // ── Areas of Interest ─────────────────────────────────────────
    addSectionHeader('Core Focus & Interests');
    const interestLine = interests.map(i => i.title).join('  |  ');
    addWrapped(interestLine, MARGIN_X, 9, 'F1', 98, 13, [0.22, 0.25, 0.31]);

    // ── Assemble PDF Objects ──────────────────────────────────────
    const objects = [];
    const addObj = body => {
      objects.push(body);
      return objects.length;
    };

    const font1Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const font2Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

    const pageIds = [];
    const pagesObjPlaceholderIndex = addObj(''); // reserved for /Pages

    pages.forEach(cmds => {
      const streamData = cmds.join('\n');
      const contentId = addObj(`<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesObjPlaceholderIndex} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    });

    objects[pagesObjPlaceholderIndex - 1] =
      `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

    const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesObjPlaceholderIndex} 0 R >>`);

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i < offsets.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

    return pdf;
  }

  Portfolio.ResumeBuilder = {

    /**
     * Render clean ATS HTML resume directly from portfolio data.
     */
    buildHTML() {
      const { meta, about, education, skills, projects, interests } = Portfolio.API.getResumeData();

      const eduHtml = education.map(edu => `
        <div class="rp-edu-item">
          <div class="rp-row-top">
            <span class="rp-item-title">${edu.degree}</span>
            <span class="rp-item-meta">${edu.period} · ${edu.statusLabel}</span>
          </div>
          <div class="rp-row-top">
            <span class="rp-item-sub">${edu.institution}</span>
            <span class="rp-item-meta">Score: <strong>${edu.result}</strong> (${edu.resultLabel})</span>
          </div>
          <p class="rp-p">${edu.description}</p>
        </div>`).join('');

      const skillsHtml = skills.map(g => `
        <div class="rp-skills-row">
          <strong>${g.category}:</strong> ${g.items.join(', ')}
        </div>`).join('');

      const projectsHtml = projects.map(proj => `
        <div class="rp-proj-item">
          <div class="rp-row-top">
            <span class="rp-item-title">${proj.title}</span>
            <span class="rp-item-meta">${proj.statusLabel} · <a href="${proj.github}" target="_blank" rel="noopener">${proj.github.replace('https://', '')}</a></span>
          </div>
          <div class="rp-item-sub">Tech: ${proj.tech.join(', ')}</div>
          <p class="rp-p">${proj.description}</p>
          <ul class="rp-list">
            ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
        </div>`).join('');

      const summaryParagraph = about.paragraphs && about.paragraphs[0]
        ? `<p class="rp-p">${about.paragraphs[0]}</p>`
        : '';

      return `
        <article class="resume-paper" id="resume-paper">
          <header class="rp-header">
            <h1 class="rp-name">${meta.name}</h1>
            <p class="rp-role">${meta.role}</p>
            <div class="rp-contact">
              <span>Email: <a href="mailto:${meta.email}">${meta.email}</a></span>
              <span>GitHub: <a href="${meta.github}" target="_blank" rel="noopener">${meta.github.replace('https://', '')}</a></span>
              <span>LinkedIn: <a href="${meta.linkedin}" target="_blank" rel="noopener">linkedin.com/in/chennakesava-naidu-bandaru</a></span>
            </div>
          </header>

          <section class="rp-section">
            <h2 class="rp-section-title">Profile Summary</h2>
            <p class="rp-p">${about.summary}</p>
            ${summaryParagraph}
          </section>

          <section class="rp-section">
            <h2 class="rp-section-title">Education</h2>
            ${eduHtml}
          </section>

          <section class="rp-section">
            <h2 class="rp-section-title">Technical Skills</h2>
            ${skillsHtml}
          </section>

          <section class="rp-section">
            <h2 class="rp-section-title">Projects</h2>
            ${projectsHtml}
          </section>

          <section class="rp-section">
            <h2 class="rp-section-title">Core Focus &amp; Interests</h2>
            <p class="rp-p">${interests.map(i => `<strong>${i.title}</strong> (${i.body})`).join(' · ')}</p>
          </section>
        </article>`;
    },

    /**
     * Generate a real binary PDF from live portfolio data and trigger download.
     */
    downloadPDF() {
      const data = Portfolio.API.getResumeData();
      const pdfContent = generatePdfBytes(data);
      const blob = new Blob([pdfContent], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const filename = `${data.meta.name.replace(/\s+/g, '_')}_Resume.pdf`;

      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    },

    /**
     * Trigger clean browser Print / Save-as-PDF for the formatted ATS resume.
     */
    printResume() {
      let printRoot = document.getElementById('print-resume-root');
      if (!printRoot) {
        printRoot = document.createElement('div');
        printRoot.id = 'print-resume-root';
        printRoot.style.display = 'none';
        document.body.appendChild(printRoot);
      }
      printRoot.innerHTML = this.buildHTML();
      window.print();
    },
  };

})(window.Portfolio);
