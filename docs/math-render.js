// Theraja-Grade Textbook Math Renderer for অধ্যবসায়
// Converts clean plain-text math notation into crisp, XSS-safe textbook math:
//   - [[num|den]]   -> True vertical stacked fraction (like B.L. Theraja / Sadiku)
//   - ==answer==    -> Bold colored highlighted final answer (Theraja burgundy/teal)
//   - Step / Given / Formula / Answer / ধাপ / দেওয়া আছে -> Structured textbook step lines
//   - Subscripts (R_eq, V_th, I_1) & Superscripts (10^-3, I^2) -> Clean HTML sub/sup
//   - Inline Vector SVG Diagrams via window.EEEDiagrams

(function () {
  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInlineMath(rawLine) {
    let s = esc(rawLine);

    // 1. Highlighted Final Answer ==...==
    s = s.replace(/==([^=]+?)==/g, '<span class="m-ans">$1</span>');

    // 2. Bold **...**
    s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');

    // 3. True Vertical Stacked Fractions [[num|den]] (supports nested simple tokens)
    let guard = 0;
    while (s.includes('[[') && guard < 12) {
      const next = s.replace(/\[\[([^|\[\]]+?)\|([^\[\]]+?)\]\]/g, (_, num, den) => {
        return `<span class="m-frac"><span class="m-num">${num.trim()}</span><span class="m-den">${den.trim()}</span></span>`;
      });
      if (next === s) break;
      s = next;
      guard++;
    }

    // 4. Clean Subscripts for engineering variables like R_eq, V_th, I_L, R_1, X_L, Z_in, f_0, V_AB
    s = s.replace(/\b([A-Za-zΩωφθβασλτ])_([A-Za-z0-9+−\-]{1,6})\b/g, '$1<sub>$2</sub>');

    // 5. Clean Superscripts like 10^-3, 10^6, (x+1)^2, I^2, V^2
    s = s.replace(/([A-Za-z0-9)\]])\^([+\-−]?[A-Za-z0-9]{1,4})\b/g, '$1<sup>$2</sup>');

    // 6. Clean inline code `...`
    s = s.replace(/`([^`]+?)`/g, '<code class="m-inline-code">$1</code>');

    // 7. Highlight logical symbols nicely
    s = s.replace(/(∴|⇒|→|∥|∠)/g, '<span class="m-sym">$1</span>');

    return s;
  }

  function classifyLine(trimmed) {
    if (!trimmed) return 'blank';
    if (/^(Given|Given Data|দেওয়া আছে|দেওয়া আছে|প্রদত্ত)/i.test(trimmed)) return 'given-hdr';
    if (/^(Step\s*\d+|ধাপ\s*[০-৯0-9]+|Case\s*\d+|Part\s*\([a-z0-9]+\)|Method\s*\d+|পদ্ধতি\s*[০-৯0-9]+)/i.test(trimmed)) return 'step-hdr';
    if (/^(Formula|সূত্র|Concept|ধারণা|Theorem|Law|Rule|নিয়ম|নিয়ম)\b/i.test(trimmed)) return 'formula-hdr';
    if (/^(Answer|Final Answer|Ans\.?|Result|উত্তর|সঠিক উত্তর|ফলাফল|নির্ণেয়)\s*[:：=]/i.test(trimmed)) return 'ans-line';
    if (/^(Note|Tip|Trap|Check|Verification|যাচাই|সতর্কতা|💡|⚡|⚠)/.test(trimmed)) return 'note-line';
    // Equation-heavy line: has '=' or starts with '∴', '⇒', 'or,', 'বা,'
    if (/^[∴⇒=]/.test(trimmed) || (/=/.test(trimmed) && !/^[•\-*]/.test(trimmed))) return 'eq-line';
    if (/^[•\-*]\s+/.test(trimmed)) return 'bullet-line';
    return 'prose-line';
  }

  function renderMathBlock(rawText, options = {}) {
    const text = String(rawText || '').trim();
    if (!text) return '';
    const lines = text.split(/\r?\n/);
    const out = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      const kind = classifyLine(trimmed);

      if (kind === 'blank') {
        out.push('<div class="m-spacer"></div>');
        continue;
      }

      if (kind === 'given-hdr') {
        out.push(`<div class="m-line m-given-hdr">${formatInlineMath(trimmed)}</div>`);
      } else if (kind === 'step-hdr') {
        out.push(`<div class="m-line m-step-hdr">${formatInlineMath(trimmed)}</div>`);
      } else if (kind === 'formula-hdr') {
        out.push(`<div class="m-line m-formula-hdr">${formatInlineMath(trimmed)}</div>`);
      } else if (kind === 'ans-line') {
        out.push(`<div class="m-line m-ans-line">${formatInlineMath(trimmed)}</div>`);
      } else if (kind === 'note-line') {
        out.push(`<div class="m-line m-note-line">${formatInlineMath(trimmed)}</div>`);
      } else if (kind === 'bullet-line') {
        out.push(`<div class="m-line m-bullet-line">${formatInlineMath(trimmed.replace(/^[•\-*]\s+/, '• '))}</div>`);
      } else if (kind === 'eq-line') {
        const leadingIndent = /^(\s{2,})/.test(line);
        // Split LHS = RHS nicely when it starts with '=' for aligned look (like Theraja!)
        if (/^=\s*/.test(trimmed)) {
          out.push(`<div class="m-line m-eq-line m-eq-cont">${formatInlineMath(trimmed)}</div>`);
        } else {
          out.push(`<div class="m-line m-eq-line ${leadingIndent ? 'm-indent' : ''}">${formatInlineMath(trimmed)}</div>`);
        }
      } else {
        out.push(`<div class="m-line m-prose-line">${formatInlineMath(trimmed)}</div>`);
      }
    }

    const cls = options.compact ? 'theraja-math-box theraja-compact' : 'theraja-math-box';
    return `<div class="${cls}">${out.join('')}</div>`;
  }

  function renderDiagram(diagramId, caption = '') {
    if (!diagramId) return '';
    if (!window.EEEDiagrams || typeof window.EEEDiagrams.getSvg !== 'function') return '';
    const item = window.EEEDiagrams.getSvg(diagramId);
    if (!item) return '';
    const capText = caption || item.caption || '';
    return `
      <figure class="eee-diagram-figure">
        <div class="eee-diagram-canvas">${item.svg}</div>
        ${capText ? `<figcaption class="eee-diagram-caption">${esc(capText)}</figcaption>` : ''}
      </figure>
    `;
  }

  window.MathRender = {
    formatInlineMath,
    renderMathBlock,
    renderDiagram
  };
})();
