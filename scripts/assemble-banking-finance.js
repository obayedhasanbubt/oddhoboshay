// Assembles and VM-audits public/data/study/banking-finance.json from bf-part1, part2, part3
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const p1 = require('./bf-part1');
const p2 = require('./bf-part2');
const p3 = require('./bf-part3');

const ROOT = path.join(__dirname, '..');
const diagSrc = fs.readFileSync(path.join(ROOT, 'public', 'eee-diagrams.js'), 'utf8');
const validDiagrams = new Set([...diagSrc.matchAll(/'(fig-[a-z0-9-]+)'\s*:/g)].map(m => m[1]));

const mrSrc = fs.readFileSync(path.join(ROOT, 'public', 'math-render.js'), 'utf8');
const sb = { window: {} };
vm.createContext(sb);
vm.runInContext(mrSrc, sb);
const { formatInlineMath, renderMathBlock } = sb.window.MathRender;

const topics = [...p1, ...p2, ...p3];

const book = {
  id: 'banking-finance',
  name: 'Banking, Finance, Monetary Policy & Economy (পূর্ণাঙ্গ ১০ অধ্যায় • SVG ও Focus Writing)',
  group: 'Bank & IBA',
  textbookRef: 'Bangladesh Bank Order 1972 & MPS • Bank Company Act 1991 (2023 Amend.) • Basel-III • NI Act 1881 • UCP 600 • BIBM • BB AD / Combined Bank (Strictly English Medium)',
  examWeight: 'BB AD / Combined Bank SO & Officer / Private Bank: 20–30 Preli + Focus Writing & Viva',
  topics
};

let sections = 0, tables = 0, tableRows = 0, formulas = 0, worked = 0, mcqs = 0, written = 0, diagramRefs = 0;
const seenIds = new Set();
const seenQ = new Map();
const errors = [];

const BAD_LATEX_RE = /\\frac|\\sqrt|\\overline|\\text\{|\$|_\{|\^\{/;
const ESC_BAD_RE = /\[\[|\]\]/;
const BN_RE = /[\u0980-\u09FF]/;

function checkEscOnly(val, where) {
  if (typeof val !== 'string') return;
  if (ESC_BAD_RE.test(val)) errors.push(`Esc-only field has [[ or ]] in ${where}: ${val.slice(0, 80)}`);
}

function checkRendered(raw, where, isBlock = false) {
  if (typeof raw !== 'string' || !raw) return;
  const html = isBlock ? renderMathBlock(raw, { compact: false }) : formatInlineMath(raw);
  const noCode = html.replace(/<code[^>]*>[\s\S]*?<\/code>/g, '');
  if (noCode.includes('[[') || noCode.includes(']]') || /==/.test(noCode)) {
    errors.push(`HTML RENDER LEAK in ${where}: ${raw.slice(0, 90)}`);
  }
}

if (topics.length !== 10) errors.push(`Expected 10 chapters, got ${topics.length}`);

for (const ch of topics) {
  if (!ch.id || seenIds.has(ch.id)) errors.push(`Duplicate/missing chapter id: ${ch.id}`);
  seenIds.add(ch.id);

  checkEscOnly(ch.title, `${ch.id}.title`);
  checkEscOnly(ch.textbook, `${ch.id}.textbook`);
  checkEscOnly(ch.basicsBn, `${ch.id}.basicsBn`);
  checkEscOnly(ch.uncommonFramework, `${ch.id}.uncommonFramework`);

  const sc = (ch.sections || []).length;
  const tc = (ch.tables || []).length;
  const fc = (ch.formulas || []).length;
  const we = (ch.workedExamples || []).length;
  const trc = (ch.setterTraps || []).length;
  const mc = (ch.mcqs || []).length;
  const wc = (ch.written || []).length;

  if (sc !== 6) errors.push(`${ch.id}: expected 6 sections, got ${sc}`);
  if (tc !== 3) errors.push(`${ch.id}: expected 3 tables, got ${tc}`);
  if (fc !== 10) errors.push(`${ch.id}: expected 10 formulas, got ${fc}`);
  if (we !== 5) errors.push(`${ch.id}: expected 5 workedExamples, got ${we}`);
  if (trc !== 6) errors.push(`${ch.id}: expected 6 setterTraps, got ${trc}`);
  if (mc !== 20) errors.push(`${ch.id}: expected 20 MCQs, got ${mc}`);
  if (wc !== 4) errors.push(`${ch.id}: expected 4 written, got ${wc}`);

  sections += sc; tables += tc; formulas += fc; worked += we; written += wc;

  for (const s of (ch.sections || [])) {
    checkEscOnly(s.heading, `${ch.id}.sec.heading`);
    checkRendered(s.body, `${ch.id}.sec.body`, false);
    for (const b of (s.bullets || [])) checkRendered(b, `${ch.id}.sec.bullet`, false);
    if (s.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(s.diagram)) errors.push(`Unknown diagram ${s.diagram} in ${ch.id}.sec`);
    }
  }

  for (const tb of (ch.tables || [])) {
    checkEscOnly(tb.title, `${ch.id}.table.title`);
    for (const h of (tb.headers || [])) checkEscOnly(h, `${ch.id}.table.hdr`);
    tableRows += (tb.rows || []).length;
    for (const r of (tb.rows || [])) {
      if (r.length !== tb.headers.length) errors.push(`Table column mismatch in ${ch.id} -> ${tb.title}`);
      for (const cell of r) checkEscOnly(cell, `${ch.id}.table.cell`);
    }
  }

  for (const f of (ch.formulas || [])) {
    checkEscOnly(f.name, `${ch.id}.formula.name`);
    checkRendered(f.eq, `${ch.id}.formula.eq`, false);
    checkEscOnly(f.note, `${ch.id}.formula.note`);
  }

  for (const ex of (ch.workedExamples || [])) {
    checkEscOnly(ex.title, `${ch.id}.worked.title`);
    checkRendered(ex.problem, `${ch.id}.worked.problem`, false);
    checkRendered(ex.shortcut, `${ch.id}.worked.shortcut`, false);
    if (Array.isArray(ex.steps)) {
      errors.push(`${ch.id}.worked.steps must be a newline-delimited string, not an array!`);
    } else {
      checkRendered(ex.steps, `${ch.id}.worked.steps`, true);
    }
    if (ex.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(ex.diagram)) errors.push(`Unknown diagram ${ex.diagram} in ${ch.id}.worked`);
    }
  }

  for (const tr of (ch.setterTraps || [])) checkEscOnly(tr, `${ch.id}.setterTrap`);

  for (const w of (ch.written || [])) {
    checkEscOnly(w.q, `${ch.id}.written.q`);
    checkEscOnly(String(w.marks ?? ''), `${ch.id}.written.marks`);
    checkEscOnly(w.framework, `${ch.id}.written.framework`);
    checkRendered(w.modelAnswer, `${ch.id}.written.modelAnswer`, true);
    if (w.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(w.diagram)) errors.push(`Unknown diagram ${w.diagram} in ${ch.id}.written`);
    }
  }

  for (const m of (ch.mcqs || [])) {
    mcqs++;
    const tag = m.examTag || m.tag || 'BB AD / Combined Bank';
    m.examTag = tag;
    m.tag = tag;
    if (!m.q || !Array.isArray(m.options) || m.options.length !== 4 || m.ans < 0 || m.ans > 3 || !m.exp) {
      errors.push(`Invalid MCQ in ${ch.id}: ${m.q}`);
    }
    if (BN_RE.test(m.q)) errors.push(`Bengali char found in English Banking MCQ q (${ch.id}): ${m.q}`);
    for (const o of (m.options || [])) {
      if (BN_RE.test(String(o))) errors.push(`Bengali char found in English Banking MCQ opt (${ch.id}): ${o}`);
      checkEscOnly(o, `${ch.id}.mcq.opt`);
    }
    checkEscOnly(m.q, `${ch.id}.mcq.q`);
    checkRendered(m.exp, `${ch.id}.mcq.exp`, true);
    const key = m.q.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenQ.has(key)) errors.push(`Duplicate MCQ (${seenQ.get(key)} & ${ch.id}): ${m.q}`);
    seenQ.set(key, ch.id);
    if (new Set(m.options.map(o => String(o).trim().toLowerCase())).size !== 4) {
      errors.push(`Duplicate options in ${ch.id}: ${m.q}`);
    }
  }
}

const outStr = JSON.stringify(book, null, 2);
if (BAD_LATEX_RE.test(outStr)) {
  const m = outStr.match(BAD_LATEX_RE);
  errors.push(`Found raw LaTeX or $ / _{ / ^{ token in output JSON: ${m[0]}`);
}

if (errors.length) {
  console.error('AUDIT FAILED (' + errors.length + ' issues):\n' + errors.slice(0, 60).join('\n'));
  process.exit(1);
}

const outPath = path.join(ROOT, 'public', 'data', 'study', 'banking-finance.json');
fs.writeFileSync(outPath, outStr, 'utf8');
console.log(`BANK BOOK 3 (BANKING & FINANCE EN) BUILT -> SIZE: ${Buffer.byteLength(outStr, 'utf8')} CHAPTERS: ${topics.length} SECTIONS: ${sections} TABLES: ${tables} TABLE_ROWS: ${tableRows} FORMULAS: ${formulas} WORKED: ${worked} WRITTEN: ${written} MCQS: ${mcqs} DIAGRAM_REFS: ${diagramRefs}`);
