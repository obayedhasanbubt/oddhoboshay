// Assembles and audits public/data/study/eee-comm-control-digital.json from eee-cc-part1, part2, part3
const fs = require('node:fs');
const path = require('node:path');

const p1 = require('./eee-cc-part1');
const p2 = require('./eee-cc-part2');
const p3 = require('./eee-cc-part3');

const diagSrc = fs.readFileSync(path.join(__dirname, '..', 'public', 'eee-diagrams.js'), 'utf8');
const validDiagrams = new Set([...diagSrc.matchAll(/'(fig-[a-z0-9-]+)'\s*:/g)].map(m => m[1]));

const topics = [...p1, ...p2, ...p3];

const book = {
  id: 'eee-comm-control-digital',
  name: 'Communication, Control & 8085/8086 (পূর্ণাঙ্গ ১০ অধ্যায় • SVG ও Theraja ম্যাথ)',
  group: 'EEE Technical',
  textbookRef: 'Modern Digital & Analog Communication Systems (B.P. Lathi) • Simon Haykin • Control Systems Engineering (Norman Nise) • Katsuhiko Ogata • Microprocessor 8085 (Ramesh Gaonkar) • BCS Tech 200',
  examWeight: 'BCS Technical Written: Paper I & II Core (৩০–৪০ নম্বর) • BUET / BTCL / CAAB / PGCB / BPDB AE',
  topics
};

let sections = 0, tables = 0, tableRows = 0, formulas = 0, worked = 0, mcqs = 0, written = 0, diagramRefs = 0;
const seenIds = new Set();
const seenQ = new Map();
const errors = [];

if (topics.length !== 10) errors.push(`Expected 10 chapters, got ${topics.length}`);

for (const ch of topics) {
  if (!ch.id || seenIds.has(ch.id)) errors.push(`Duplicate/missing chapter id: ${ch.id}`);
  seenIds.add(ch.id);

  const sc = (ch.sections || []).length;
  const tc = (ch.tables || []).length;
  const wc = (ch.written || []).length;
  const mc = (ch.mcqs || []).length;
  const we = (ch.workedExamples || []).length;

  if (sc !== 6) errors.push(`${ch.id}: expected 6 sections, got ${sc}`);
  if (tc !== 3) errors.push(`${ch.id}: expected 3 tables, got ${tc}`);
  if (we !== 5) errors.push(`${ch.id}: expected 5 workedExamples, got ${we}`);
  if (mc !== 20) errors.push(`${ch.id}: expected 20 MCQs, got ${mc}`);
  if (wc !== 4) errors.push(`${ch.id}: expected 4 written, got ${wc}`);

  sections += sc;
  tables += tc;
  worked += we;
  written += wc;
  formulas += (ch.formulas || []).length;

  for (const s of (ch.sections || [])) {
    if (s.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(s.diagram)) errors.push(`Unknown diagram ${s.diagram} in ${ch.id} section`);
    }
  }
  for (const ex of (ch.workedExamples || [])) {
    if (ex.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(ex.diagram)) errors.push(`Unknown diagram ${ex.diagram} in ${ch.id} workedExample`);
    }
  }
  for (const w of (ch.written || [])) {
    if (w.diagram) {
      diagramRefs++;
      if (!validDiagrams.has(w.diagram)) errors.push(`Unknown diagram ${w.diagram} in ${ch.id} written`);
    }
  }

  for (const tb of (ch.tables || [])) {
    tableRows += (tb.rows || []).length;
    for (const r of (tb.rows || [])) {
      if (r.length !== tb.headers.length) errors.push(`Table column mismatch in ${ch.id} -> ${tb.title}`);
    }
  }

  for (const m of (ch.mcqs || [])) {
    mcqs++;
    const tag = m.examTag || m.tag || 'BCS Tech / BTCL AE';
    m.examTag = tag;
    m.tag = tag;
    if (!m.q || !Array.isArray(m.options) || m.options.length !== 4 || m.ans < 0 || m.ans > 3 || !m.exp) {
      errors.push(`Invalid MCQ in ${ch.id}: ${m.q}`);
    }
    const key = m.q.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenQ.has(key)) errors.push(`Duplicate MCQ (${seenQ.get(key)} & ${ch.id}): ${m.q}`);
    seenQ.set(key, ch.id);
    if (new Set(m.options.map(o => String(o).trim().toLowerCase())).size !== 4) {
      errors.push(`Duplicate options in ${ch.id}: ${m.q}`);
    }
  }
}

const outStr = JSON.stringify(book, null, 2);
if (/\\frac|\\sqrt|\\overline|\\text\{|\$/.test(outStr)) {
  errors.push('Found raw LaTeX or $ token in output JSON!');
}

if (errors.length) {
  console.error('AUDIT FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

const outPath = path.join(__dirname, '..', 'public', 'data', 'study', 'eee-comm-control-digital.json');
fs.writeFileSync(outPath, outStr, 'utf8');
console.log(`EEE COMM-CTRL-8085 BUILT -> SIZE: ${Buffer.byteLength(outStr, 'utf8')} CHAPTERS: ${topics.length} SECTIONS: ${sections} TABLES: ${tables} TABLE_ROWS: ${tableRows} FORMULAS: ${formulas} WORKED: ${worked} WRITTEN: ${written} MCQS: ${mcqs} DIAGRAM_REFS: ${diagramRefs}`);
