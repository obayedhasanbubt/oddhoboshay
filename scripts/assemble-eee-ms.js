// Assembles and audits public/data/study/eee-measurements-em-signals.json from eee-ms-part1, part2, part3
const fs = require('node:fs');
const path = require('node:path');

const p1 = require('./eee-ms-part1');
const p2 = require('./eee-ms-part2');
const p3 = require('./eee-ms-part3');

const diagSrc = fs.readFileSync(path.join(__dirname, '..', 'public', 'eee-diagrams.js'), 'utf8');
const validDiagrams = new Set([...diagSrc.matchAll(/'(fig-[a-z0-9-]+)'\s*:/g)].map(m => m[1]));

const topics = [...p1, ...p2, ...p3];

const book = {
  id: 'eee-measurements-em-signals',
  name: 'Measurements, Electromagnetics & Signals (পূর্ণাঙ্গ ১০ অধ্যায় • SVG ও Theraja ম্যাথ)',
  group: 'EEE Technical',
  textbookRef: 'A.K. Sawhney (Electrical & Electronic Measurements) • Matthew N.O. Sadiku (Elements of Electromagnetics) • Alan V. Oppenheim (Signals & Systems) • B.P. Lathi • BCS Tech 200',
  examWeight: 'BCS Technical Written: Paper I & II Core (২৫–৩৫ নম্বর) • BUET / PGCB / BPDB / DESCO / DPDC / BTCL AE',
  topics
};

let sections = 0, tables = 0, tableRows = 0, formulas = 0, worked = 0, mcqs = 0, written = 0, diagramRefs = 0;
const seenIds = new Set();
const seenQ = new Map();
const errors = [];

const BAD_LATEX_RE = /\\frac|\\sqrt|\\overline|\\text\{|\$|_\{|\^\{/;
const TOKEN_RE = /\[\[|\]\]|==/;
const HIGHLIGHT_RE = /==([^=]+?)==/g;
const FRAC_RE = /\[\[([^\]]+?)\]\]/g;

function checkEscOnly(val, where) {
  if (typeof val !== 'string') return;
  if (TOKEN_RE.test(val)) errors.push(`Esc-only field has [[ / ]] / == in ${where}: ${val.slice(0, 80)}`);
}

function checkMathField(val, where) {
  if (typeof val !== 'string') return;
  // Check highlight blocks have no internal '=' (regex /==([^=]+?)==/g splits on '=')
  const rawMatches = val.match(/==[\s\S]*?==/g) || [];
  for (const m of rawMatches) {
    const inner = m.slice(2, -2);
    if (inner.includes('=')) errors.push(`'=' inside ==...== in ${where}: ${m.slice(0, 80)}`);
  }
  // Check odd number of '==' markers
  const eqCount = (val.match(/==/g) || []).length;
  if (eqCount % 2 !== 0) errors.push(`Unbalanced '==' marker in ${where}: ${val.slice(0, 80)}`);
  // Check balanced [[ and ]]
  const openCount = (val.match(/\[\[/g) || []).length;
  const closeCount = (val.match(/\]\]/g) || []).length;
  if (openCount !== closeCount) errors.push(`Unbalanced [[ ]] in ${where}: ${val.slice(0, 80)}`);
  // Check single ASCII '|' separator inside each [[...]]
  let fm;
  FRAC_RE.lastIndex = 0;
  while ((fm = FRAC_RE.exec(val)) !== null) {
    const pipes = (fm[1].match(/\|/g) || []).length;
    if (pipes !== 1) errors.push(`Invalid '|' count (${pipes}) inside [[...]] in ${where}: ${fm[0]}`);
  }
  // Check non-empty valid highlight matching
  HIGHLIGHT_RE.lastIndex = 0;
  while (HIGHLIGHT_RE.exec(val) !== null) { /* ok */ }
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

  sections += sc;
  tables += tc;
  formulas += fc;
  worked += we;
  written += wc;

  for (const s of (ch.sections || [])) {
    checkEscOnly(s.heading, `${ch.id}.section.heading`);
    checkMathField(s.body, `${ch.id}.section.body`);
    for (const b of (s.bullets || [])) checkMathField(b, `${ch.id}.section.bullet`);
    if (s.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(s.diagram)) errors.push(`Unknown diagram ${s.diagram} in ${ch.id} section`);
    }
  }

  for (const tb of (ch.tables || [])) {
    checkEscOnly(tb.title, `${ch.id}.table.title`);
    for (const h of (tb.headers || [])) checkEscOnly(h, `${ch.id}.table.header`);
    tableRows += (tb.rows || []).length;
    for (const r of (tb.rows || [])) {
      if (r.length !== tb.headers.length) errors.push(`Table column mismatch in ${ch.id} -> ${tb.title}`);
      for (const cell of r) checkEscOnly(cell, `${ch.id}.table.cell`);
    }
  }

  for (const f of (ch.formulas || [])) {
    checkEscOnly(f.name, `${ch.id}.formula.name`);
    checkMathField(f.eq, `${ch.id}.formula.eq`);
    checkEscOnly(f.note, `${ch.id}.formula.note`);
  }

  for (const ex of (ch.workedExamples || [])) {
    checkEscOnly(ex.title, `${ch.id}.worked.title`);
    checkEscOnly(ex.problem, `${ch.id}.worked.problem`);
    checkEscOnly(ex.shortcut, `${ch.id}.worked.shortcut`);
    if (Array.isArray(ex.steps)) {
      for (const st of ex.steps) checkMathField(st, `${ch.id}.worked.step`);
    } else {
      checkMathField(ex.steps, `${ch.id}.worked.steps`);
    }
    if (ex.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(ex.diagram)) errors.push(`Unknown diagram ${ex.diagram} in ${ch.id} workedExample`);
    }
  }

  for (const tr of (ch.setterTraps || [])) {
    checkEscOnly(tr, `${ch.id}.setterTrap`);
  }

  for (const w of (ch.written || [])) {
    checkEscOnly(w.q, `${ch.id}.written.q`);
    checkEscOnly(String(w.marks ?? ''), `${ch.id}.written.marks`);
    checkEscOnly(w.framework, `${ch.id}.written.framework`);
    checkMathField(w.modelAnswer, `${ch.id}.written.modelAnswer`);
    if (w.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(w.diagram)) errors.push(`Unknown diagram ${w.diagram} in ${ch.id} written`);
    }
  }

  for (const m of (ch.mcqs || [])) {
    mcqs++;
    const tag = m.examTag || m.tag || 'BCS Tech / Power AE';
    m.examTag = tag;
    m.tag = tag;
    if (!m.q || !Array.isArray(m.options) || m.options.length !== 4 || m.ans < 0 || m.ans > 3 || !m.exp) {
      errors.push(`Invalid MCQ in ${ch.id}: ${m.q}`);
    }
    checkEscOnly(m.q, `${ch.id}.mcq.q`);
    for (const o of (m.options || [])) checkEscOnly(o, `${ch.id}.mcq.opt`);
    checkMathField(m.exp, `${ch.id}.mcq.exp`);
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

const outPath = path.join(__dirname, '..', 'public', 'data', 'study', 'eee-measurements-em-signals.json');
fs.writeFileSync(outPath, outStr, 'utf8');
console.log(`EEE MEAS-EM-SIGNALS BUILT -> SIZE: ${Buffer.byteLength(outStr, 'utf8')} CHAPTERS: ${topics.length} SECTIONS: ${sections} TABLES: ${tables} TABLE_ROWS: ${tableRows} FORMULAS: ${formulas} WORKED: ${worked} WRITTEN: ${written} MCQS: ${mcqs} DIAGRAM_REFS: ${diagramRefs}`);
