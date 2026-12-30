// Full Lossless Diff + False-Positive + MathRender VM Sandbox Audit across ALL 25 study JSONs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const STUDY_DIR = path.join(ROOT, 'public', 'data', 'study');

const UPGRADED_FILES = [
  'math-general.json',
  'bank-math.json',
  'mental-ability.json',
  'iba-analytical.json',
  'general-science.json',
  'bcs-ict.json',
  'banking-finance.json',
  'it-programming-dsa.json',
  'it-dbms.json',
  'it-networks-security.json',
  'it-os-se.json'
];

// Load real public/math-render.js into Node vm sandbox
const diagSrc = fs.readFileSync(path.join(ROOT, 'public', 'eee-diagrams.js'), 'utf8');
const validDiagrams = new Set([...diagSrc.matchAll(/'(fig-[a-z0-9-]+)'\s*:/g)].map(m => m[1]));

const mrSrc = fs.readFileSync(path.join(ROOT, 'public', 'math-render.js'), 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(mrSrc, sandbox);
const { formatInlineMath, renderMathBlock } = sandbox.window.MathRender;

const errors = [];
const suspects = [];
let totalLeaks = 0;
let totalFractions = 0;
let totalHighlights = 0;

function checkEscOnly(val, where) {
  if (typeof val !== 'string') return;
  if (/\[\[|\]\]|==/.test(val)) {
    errors.push(`ESC-ONLY LEAK in ${where}: ${val.slice(0, 90)}`);
  }
}

function checkRenderedHtml(raw, where, isBlock = false) {
  if (typeof raw !== 'string' || !raw) return;
  const html = isBlock ? renderMathBlock(raw, { compact: false }) : formatInlineMath(raw);
  if (html.includes('[[') || html.includes(']]') || /==/.test(html)) {
    totalLeaks++;
    if (errors.length < 40) {
      errors.push(`HTML RENDER LEAK in ${where}: raw=${raw.slice(0, 80)}`);
    }
  }
  const fms = raw.match(/\[\[[^\]]+\]\]/g) || [];
  totalFractions += fms.length;
  for (const fm of fms) {
    const inner = fm.slice(2, -2);
    const pipes = (inner.match(/\|/g) || []).length;
    if (pipes !== 1) errors.push(`BAD PIPE COUNT (${pipes}) in ${where}: ${fm}`);
    // Flag suspicious non-math fractions (long Bangla/English prose, date-like, unit-like)
    const [n, d] = inner.split('|').map(x => x.trim());
    if (/https?:/i.test(inner) || /\b(?:km|hr|sec|kg|min|tk|rs|bit|tcp|http)\b/i.test(inner)) {
      suspects.push(`${where}: ${fm}`);
    }
    if ((n.match(/[ঀ-৿]{3,}/g) || []).length >= 2 && !/[+\-−×]/.test(n)) {
      suspects.push(`${where} (BN prose?): ${fm}`);
    }
    if ((d.match(/[ঀ-৿]{3,}/g) || []).length >= 2 && !/[+\-−×]/.test(d)) {
      suspects.push(`${where} (BN prose?): ${fm}`);
    }
    if (/^[A-Za-z]{3,}$/.test(n) && /^[A-Za-z]{3,}$/.test(d)) {
      suspects.push(`${where} (EN word/word?): ${fm}`);
    }
  }
  const hms = raw.match(/==[^=]+==/g) || [];
  totalHighlights += hms.length;
  const allEq = (raw.match(/==/g) || []).length;
  if (allEq % 2 !== 0) errors.push(`UNBALANCED == in ${where}: ${raw.slice(0, 80)}`);
  for (const hm of raw.match(/==[\s\S]*?==/g) || []) {
    if (hm.slice(2, -2).includes('=')) {
      errors.push(`'=' INSIDE ==...== in ${where}: ${hm.slice(0, 80)}`);
    }
  }
}

// 1. Lossless comparison against git HEAD for all 11 upgraded files
console.log('=== 1. LOSSLESS DIFF vs GIT HEAD (11 UPGRADED FILES) ===');
for (const file of UPGRADED_FILES) {
  const after = JSON.parse(fs.readFileSync(path.join(STUDY_DIR, file), 'utf8'));
  let before;
  try {
    const rawBefore = execSync(`git show HEAD:public/data/study/${file}`, { cwd: ROOT, maxBuffer: 20 * 1024 * 1024 }).toString('utf8');
    before = JSON.parse(rawBefore);
  } catch (e) {
    errors.push(`Failed git show for ${file}: ${e.message}`);
    continue;
  }

  const bt = before.topics || [];
  const at = after.topics || [];
  if (bt.length !== at.length) errors.push(`COUNT MISMATCH topics in ${file}: ${bt.length} vs ${at.length}`);

  let ansMismatch = 0;
  let countMismatch = 0;
  for (let i = 0; i < bt.length; i++) {
    const b = bt[i], a = at[i];
    if (b.id !== a.id) errors.push(`ID MISMATCH in ${file}[${i}]: ${b.id} vs ${a.id}`);
    for (const k of ['sections', 'tables', 'formulas', 'workedExamples', 'written', 'mcqs', 'setterTraps']) {
      const bl = (b[k] || []).length;
      const al = (a[k] || []).length;
      if (bl !== al) {
        countMismatch++;
        errors.push(`COUNT MISMATCH ${file} ${b.id}.${k}: ${bl} vs ${al}`);
      }
    }
    // Check EVERY MCQ q, options, ans are 100% untouched!
    for (let mi = 0; mi < (b.mcqs || []).length; mi++) {
      if (b.mcqs[mi].ans !== a.mcqs[mi].ans) {
        ansMismatch++;
        errors.push(`ANS CHANGED ${file} ${b.id}.mcqs[${mi}]`);
      }
      if (b.mcqs[mi].q !== a.mcqs[mi].q) {
        errors.push(`MCQ Q CHANGED ${file} ${b.id}.mcqs[${mi}]`);
      }
      if (JSON.stringify(b.mcqs[mi].options) !== JSON.stringify(a.mcqs[mi].options)) {
        errors.push(`MCQ OPTIONS CHANGED ${file} ${b.id}.mcqs[${mi}]`);
      }
    }
  }
  console.log(`  OK ${file.padEnd(28)} topics=${at.length} countDiff=${countMismatch} ansDiff=${ansMismatch}`);
}

// 2. Full MathRender VM Sandbox & Diagram Check across ALL 25 study JSONs
console.log('\n=== 2. FULL MATHRENDER VM SANDBOX & ESC-ONLY AUDIT (ALL 25 SUBJECTS) ===');
const allFiles = fs.readdirSync(STUDY_DIR).filter(x => x.endsWith('.json') && !['catalog.json', 'banks-index.json', 'job-solution-banks.json'].includes(x));
for (const file of allFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(STUDY_DIR, file), 'utf8'));
  const isUpgraded = UPGRADED_FILES.includes(file);
  for (const ch of (data.topics || [])) {
    if (isUpgraded) {
      checkEscOnly(ch.title, `${file}:${ch.id}.title`);
      checkEscOnly(ch.textbook, `${file}:${ch.id}.textbook`);
      checkEscOnly(ch.basicsBn, `${file}:${ch.id}.basicsBn`);
      checkEscOnly(ch.uncommonFramework, `${file}:${ch.id}.uncommonFramework`);
      for (const tr of (ch.setterTraps || [])) checkEscOnly(tr, `${file}:${ch.id}.trap`);
      for (const tb of (ch.tables || [])) {
        checkEscOnly(tb.title, `${file}:${ch.id}.table.title`);
        for (const h of (tb.headers || [])) checkEscOnly(h, `${file}:${ch.id}.table.hdr`);
        for (const r of (tb.rows || [])) for (const c of r) checkEscOnly(c, `${file}:${ch.id}.table.cell`);
      }
      for (const m of (ch.mcqs || [])) {
        checkEscOnly(m.q, `${file}:${ch.id}.mcq.q`);
        for (const o of (m.options || [])) checkEscOnly(o, `${file}:${ch.id}.mcq.opt`);
      }
    }
    // Check diagrams
    for (const s of (ch.sections || [])) {
      if (s.diagram && !validDiagrams.has(s.diagram)) errors.push(`INVALID DIAGRAM ${s.diagram} in ${file}:${ch.id}`);
      if (isUpgraded) checkEscOnly(s.heading, `${file}:${ch.id}.sec.hdr`);
      checkRenderedHtml(s.body, `${file}:${ch.id}.sec.body`, false);
      for (const b of (s.bullets || [])) checkRenderedHtml(b, `${file}:${ch.id}.sec.bullet`, false);
    }
    for (const f of (ch.formulas || [])) {
      if (typeof f === 'string') checkRenderedHtml(f, `${file}:${ch.id}.formula`, false);
      else {
        checkRenderedHtml(f.name, `${file}:${ch.id}.formula.name`, false);
        checkRenderedHtml(f.eq, `${file}:${ch.id}.formula.eq`, false);
      }
    }
    for (const ex of (ch.workedExamples || [])) {
      if (ex.diagram && !validDiagrams.has(ex.diagram)) errors.push(`INVALID DIAGRAM ${ex.diagram} in ${file}:${ch.id}.worked`);
      if (isUpgraded) checkEscOnly(ex.title, `${file}:${ch.id}.worked.title`);
      checkRenderedHtml(ex.problem, `${file}:${ch.id}.worked.prob`, false);
      checkRenderedHtml(ex.steps, `${file}:${ch.id}.worked.steps`, true);
      checkRenderedHtml(ex.shortcut, `${file}:${ch.id}.worked.shortcut`, false);
    }
    for (const w of (ch.written || [])) {
      if (w.diagram && !validDiagrams.has(w.diagram)) errors.push(`INVALID DIAGRAM ${w.diagram} in ${file}:${ch.id}.written`);
      if (isUpgraded) {
        checkEscOnly(w.title, `${file}:${ch.id}.written.title`);
        checkEscOnly(w.framework, `${file}:${ch.id}.written.framework`);
      }
      checkRenderedHtml(w.solution || w.modelAnswer, `${file}:${ch.id}.written.sol`, true);
    }
    for (const m of (ch.mcqs || [])) {
      checkRenderedHtml(m.exp, `${file}:${ch.id}.mcq.exp`, true);
    }
  }
}

console.log(`Checked ${allFiles.length} subjects | Total [[num|den]]: ${totalFractions} | Total ==ans==: ${totalHighlights} | HTML Leaks: ${totalLeaks}`);
console.log(`Suspicious fractions flagged: ${suspects.length}`);
if (suspects.length) console.log(suspects.slice(0, 30).join('\n'));

if (errors.length) {
  console.error(`\nAUDIT ERRORS (${errors.length}):\n` + errors.slice(0, 40).join('\n'));
  process.exit(1);
}

// 3. Spot-print samples from math-general.json & bank-math.json
const mg = JSON.parse(fs.readFileSync(path.join(STUDY_DIR, 'math-general.json'), 'utf8'));
const bm = JSON.parse(fs.readFileSync(path.join(STUDY_DIR, 'bank-math.json'), 'utf8'));
console.log('\n=== 3. SAMPLE UPGRADED OUTPUT ===');
console.log('MG Ch1 Formula[0]:', mg.topics[0].formulas[0].eq);
console.log('MG Ch1 Worked[0] tail:', mg.topics[0].workedExamples[0].steps.slice(-180));
console.log('MG Ch3 Diagram:', mg.topics[2].sections.filter(s => s.diagram).map(s => s.diagram));
console.log('BM Ch1 Formula[0]:', bm.topics[0].formulas[0].eq);
console.log('BM Ch1 Formula[2]:', bm.topics[0].formulas[2].eq);
console.log('BM Ch1 Diagrams:', bm.topics[0].sections.filter(s => s.diagram).map(s => s.diagram));

console.log('\n=== SITE MATH AUDIT PASSED (0 ERRORS, 0 LEAKS) ===');
