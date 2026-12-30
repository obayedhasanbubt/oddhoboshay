// Lossless Theraja Math Format Upgrader for অধ্যবসায়
// Upgrades non-EEE math-bearing study JSONs to:
//   - [[num|den]]  true vertical stacked fractions (with strict guards against dates/units/prose)
//   - ==answer==   highlighted final answers (strictly zero '=' inside ==...==)
//   - attaches 10 crisp SVG diagrams to math-general.json & bank-math.json
// NEVER touches esc()-only fields, NEVER alters numerical values/signs/ans, 100% idempotent!

const fs = require('node:fs');
const path = require('node:path');

const STUDY_DIR = path.join(__dirname, '..', 'public', 'data', 'study');

const TARGET_FILES = [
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

// Prose / Unit / Acronym tokens around '/' that must NEVER be turned into stacked fractions
const UNIT_SLASH_PAIRS = new Set([
  'km/h', 'km/hr', 'm/s', 'm/s²', 'cm/s', 'ft/s', 'mi/h', 'mph/h',
  'rev/min', 'rev/s', 'rev/kwh', 'tk/kg', 'tk/m', 'tk/l', 'tk/hr', 'tk/day', 'tk/unit',
  'rs/kg', 'w/m', 'w/m²', 'j/s', 'j/k', 'j/kg', 'n/m', 'n/m²', 'n/c', 'v/m', 'a/m',
  'f/m', 'h/m', 'c/s', 'kg/m', 'kg/m³', 'g/cm³', 'bits/s', 'bit/s', 'kb/s', 'mb/s', 'gb/s',
  'db/oct', 'db/dec', 'cycles/s', 'ops/s', 'calls/s', 'rows/s', 'req/s', 'frames/s',
  'i/o', 'a/c', 'd/c', 'r/w', 's/n', 'p/n', 'm/f', 'y/n', 'c/c++', 'c/java',
  'tcp/ip', 'http/https', 'ssl/tls', 'lan/wan', 'ram/rom', 'cpu/gpu', 'os/dbms',
  'cp/mp', 'sp/cp', 'ad/ap', 'so/officer', 'si/ci', 'ap/gp', 'lcm/hcf', 'npr/ncr',
  'and/or', 'yes/no', 'true/false', 'min/max', 'on/off', 'up/down', 'in/out',
  'read/write', 'client/server', 'push/pop', 'hit/miss', 'row/col', 'row/column',
  'input/output', 'sender/receiver', 'encode/decode', 'odd/even', 'plus/minus',
  'sin/cos', 'm/s2', 'g/l', 'mg/l', 'mol/l', 'cal/g', 'kj/kg', 'kwh/day', 'bdt/usd',
  'en/bn', 'bn/en', '2d/3d', '4/4', '1/0', '0/1', 'a/b/c',
  'কিমি/ঘণ্টা', 'কিমি/ঘ', 'মি/সে', 'মিটার/সে', 'মিটার/সেকেন্ড', 'কিমি/মিনিট',
  'টাকা/কেজি', 'টাকা/মিটার', 'টাকা/লিটার', 'টাকা/দিন', 'টাকা/বছর', 'টাকা/মাস',
  'জন/দিন', 'লিটার/মিনিট', 'কেজি/মি³', 'গ্রাম/সেমি³', 'জুল/সেকেন্ড', 'বর্গমি/সে',
  'ক/খ', 'খ/গ', 'হ্যাঁ/না', 'সত্য/মিথ্যা', 'জোড়/বিজোড়', 'লাভ/ক্ষতি', 'প্রিলি/লিখিত',
  'লসাগু/গসাগু', 'ছোট/বড়', 'বড়/ছোট', 'কম/বেশি', 'বেশি/কম', 'আয়/ব্যয়', 'দৈর্ঘ্য/প্রস্থ'
]);

const WORD_UNIT_DEN = /^(?:h|hr|hrs|min|mins|sec|s|s²|s2|kg|g|mg|gm|l|ltr|liter|liters|ml|m|cm|mm|km|m²|m³|cm²|cm³|day|days|yr|yrs|year|years|mo|month|months|unit|units|pc|pcs|kwh|kw|mw|hz|khz|mhz|ghz|bit|bits|byte|bytes|kb|mb|gb|tb|px|deg|rad|ঘণ্টা|ঘন্টা|ঘ|সে|সেকেন্ড|মিনিট|দিন|মাস|বছর|কেজি|গ্রাম|লিটার|মিটার|মি|কিমি|সেমি|টাকা|জন|টি|বর্গমি|ঘনমি|একক|বর্গকিমি)$/i;

// Known safe non-numeric variables allowed in simple algebraic fractions like p/q, a/b, x/y, r/100
const ALGEBRA_VAR_RE = /^(?:[a-zA-Zπθω]|x[₀-₉0-9²³]?|y[₀-₉0-9²³]?|z[₀-₉0-9²³]?|a[₀-₉0-9²³]?|b[₀-₉0-9²³]?|c[₀-₉0-9²³]?|d[₀-₉0-9²³]?|k[₀-₉0-9²³]?|m[₀-₉0-9²³]?|n[₀-₉0-9²³]?|p[₀-₉0-9²³]?|q[₀-₉0-9²³]?|r[₀-₉0-9²³]?|s[₀-₉0-9²³]?|t[₀-₉0-9²³]?|u[₀-₉0-9²³]?|v[₀-₉0-9²³]?|w[₀-₉0-9²³]?|dx|dy|dt|dS|dV|SI|CI|CP|SP|MP|SD|MD|GDP|EMI|NPV|IRR|ROE|ROA|CAR|CRR|SLR|LTV|EPS|PE|xy|ab|bc|ac|abc|r²|x²|y²|a²|b²|c²|n²|k²|t²|x³|y³|a³|b³|n³|r³|2a|2b|2n|3n|2r|2π|2πr|4π|√2|√3|√5|√২|√৩|√৫|n!|r!|k!|[0-9০-৯]+(?:\.[0-9০-৯]+)?(?:[a-zA-Z²³!π√]+)?|[0-9০-৯]*[a-zA-Z][²³]?)$/u;

let stats = {
  filesTouched: 0,
  fieldsUpdated: 0,
  fractionsCreated: 0,
  answersHighlighted: 0,
  diagramsAttached: 0
};

function stripOuterParens(expr) {
  const t = expr.trim();
  if (!(t.startsWith('(') && t.endsWith(')'))) return t;
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '(') depth++;
    else if (t[i] === ')') depth--;
    if (depth === 0 && i < t.length - 1) return t; // parens don't wrap whole expression
  }
  return t.slice(1, -1).trim();
}

function isProtectedSlashToken(left, right) {
  const combo = `${left}/${right}`.toLowerCase();
  if (UNIT_SLASH_PAIRS.has(combo)) return true;
  if (WORD_UNIT_DEN.test(right) && !/^[0-9০-৯]+$/.test(right) && !/^[a-z]$/.test(right)) return true;
  if (WORD_UNIT_DEN.test(right) && /^(?:m|s|h|l|g|c)$/i.test(right) && /^(?:[0-9০-৯]+|km|m|cm|mm|kg|mg|w|j|n|v|a|f|tk|rs)$/i.test(left)) {
    // e.g. 50/h or km/h or j/s or m/s — protect physical rate units!
    if (/^(?:km|m|cm|mm|kg|mg|w|j|n|v|a|f|tk|rs|rev|mi|ft|g|cal|kj|bit|bits|kb|mb|gb)$/i.test(left)) return true;
  }
  return false;
}

function isAcademicOrDate(fullStr, idx, len) {
  // Check surrounding window for URL, date dd/mm/yyyy, yyyy/yy, or chained a/b/c
  const before = fullStr.slice(Math.max(0, idx - 12), idx);
  const after = fullStr.slice(idx + len, idx + len + 12);
  // Inside URL or file path
  if (/https?:\/\/\S*$/i.test(before) || /www\.\S*$/i.test(before)) return true;
  // Chained slash like 1/2/2026 or 12/05/24 or a/b/c
  if (/\/$/.test(before) || /^\//.test(after)) return true;
  if (/\d+\/$/.test(before) || /^\/\d+/.test(after)) return true;
  // Preceded or followed immediately by letter/digit/Bengali letter/dot-slash
  return false;
}

function convertFractionsInLine(line) {
  // Skip code-fenced or URL-only lines; protect inline code `...`, URLs, existing [[...]] spans, and ==...== spans
  const protectedTokens = [];
  const stash = (m) => {
    const key = `\uE000${protectedTokens.length}\uE001`;
    protectedTokens.push(m);
    return key;
  };

  let s = line;
  // Protect existing [[...]] blocks (so 100% idempotent & never nested)
  s = s.replace(/\[\[[^\]]*\]\]/g, stash);
  // Protect inline code `...` (SQL, C, paths, regex)
  s = s.replace(/`[^`]*`/g, stash);
  // Protect URLs
  s = s.replace(/https?:\/\/[^\s)]+/gi, stash);
  // Protect dates dd/mm/yyyy or dd/mm/yy or yyyy/yy (e.g. 2024/25, 2025/26, 15/08/1975)
  s = s.replace(/(?<![0-9০-৯A-Za-z])(?:[0-3]?[0-9০-৯]\/[0-1]?[0-9০-৯]\/(?:19|20)?[0-9০-৯]{2}|(?:19|20)[0-9০-৯]{2}\/[0-9০-৯]{2,4})(?![0-9০-৯A-Za-z])/g, stash);
  // Protect common fractional words/acronyms with slashes (English + Bangla)
  s = s.replace(/\b(?:km\/hr?|m\/s²?|m\/s2|cm\/s|ft\/s|mi\/h|rev\/min|rev\/s|rev\/kWh|tk\/[a-zA-Z]+|rs\/[a-zA-Z]+|W\/m²?|J\/[a-zA-Z]+|N\/m²?|N\/C|V\/m|A\/m|F\/m|H\/m|C\/s|kg\/m³?|g\/cm³?|bit\/s|bits\/s|kb\/s|mb\/s|gb\/s|ops\/s|dB\/oct|dB\/dec|TCP\/IP|HTTP\/HTTPS|SSL\/TLS|I\/O|A\/C|D\/C|R\/W|S\/N|Y\/N|M\/F|P\/N|EN\/BN|BN\/EN|2D\/3D|AD\/AP|SO\/Officer|CP\/MP|SP\/CP|AP\/GP|SI\/CI|LCM\/HCF|and\/or|yes\/no|true\/false|on\/off|up\/down|in\/out|min\/max|odd\/even|BCS\/Bank|Bank\/BCS|BCS\/NSI|NSI\/IBA|C\/C\+\+)\b/gi, stash);
  // Protect mixed Bangla/English word/word units like কিমি/ঘণ্টা, মিটার/সে
  s = s.replace(/[ঀ-৿A-Za-z]+\/(?:ঘণ্টা|ঘন্টা|ঘ|সেকেন্ড|সে|মিনিট|দিন|মাস|বছর|কেজি|গ্রাম|লিটার|মিটার|মি|কিমি|সেমি|টাকা|জন|টি|বর্গমি|ঘনমি|একক|বর্গকিমি)(?![ঀ-৿])/g, stash);

  let count = 0;

  // Helper: reject unsafe numerator/denominator (contains stash token, pipe, bracket, newline, or colon/semicolon/comma/Bengali danda)
  const isSafeExpr = (e) => {
    const t = e.trim();
    if (!t || t.length > 52) return false;
    if (/[\uE000\uE001|\[\]=:;,।?!]/.test(t)) return false;
    if (/^["'“‘]/.test(t) || /["'”’]$/.test(t)) return false;
    return true;
  };

  // Pass 1: (expr) / (expr)  — e.g. (abc - a) / (৯৯০) or (D - M) / (M - C)
  s = s.replace(/(\([^()[\]\uE000\uE001]{1,50}\))\s*\/\s*(\([^()[\]\uE000\uE001]{1,50}\))/g, (m, num, den, offset) => {
    if (isAcademicOrDate(s, offset, m.length)) return m;
    const n = stripOuterParens(num);
    const d = stripOuterParens(den);
    if (!isSafeExpr(n) || !isSafeExpr(d)) return m;
    // Skip if numerator/denominator looks like pure prose sentence (> 3 Bangla words)
    if ((n.match(/[ঀ-৿]{3,}/g) || []).length > 3 || (d.match(/[ঀ-৿]{3,}/g) || []).length > 3) return m;
    count++;
    return stash(`[[${n}|${d}]]`);
  });

  // Pass 2: (expr) / simple_den  — e.g. (abc - a) / ৯৯০, (P × r × t) / 100, (100 + 25) / 100, (n + 1) / 2
  s = s.replace(/(\([^()[\]\uE000\uE001]{1,50}\))\s*\/\s*([A-Za-z0-9০-৯π√²³!_]+(?:\.[0-9০-৯]+)?)(?![A-Za-z0-9০-৯_\/ঀ-৿\uE000])/gu, (m, num, den, offset) => {
    if (isAcademicOrDate(s, offset, m.length)) return m;
    const n = stripOuterParens(num);
    const d = den.trim();
    if (!isSafeExpr(n) || !isSafeExpr(d)) return m;
    if (WORD_UNIT_DEN.test(d) && !/^[a-z0-9০-৯]$/i.test(d)) return m;
    // Require numerator to look mathematical (contains operator, digit, or variable)
    if (!/[+\-−×·*÷²³0-9০-৯√π]/.test(n) && !/^[a-zA-Z]+$/.test(n)) return m;
    if ((n.match(/[ঀ-৿]{3,}/g) || []).length > 3) return m;
    count++;
    return stash(`[[${n}|${d}]]`);
  });

  // Pass 3: simple_num / (expr)  — e.g. R / (100 + R), n! / (n - r)!, 2xy / (x + y), n(n + 1) / 2 handled below
  s = s.replace(/(?<![A-Za-z0-9০-৯_\/\uE000\uE001])([A-Za-z0-9০-৯π√²³!_]+(?:\.[0-9০-৯]+)?)\s*\/\s*(\([^()[\]\uE000\uE001]{1,50}\))(?![\uE000])/gu, (m, num, den, offset) => {
    if (isAcademicOrDate(s, offset, m.length)) return m;
    const n = num.trim();
    const d = stripOuterParens(den);
    if (!isSafeExpr(n) || !isSafeExpr(d)) return m;
    if (!ALGEBRA_VAR_RE.test(n) && !/^[0-9০-৯]+(?:\.[0-9০-৯]+)?$/.test(n)) return m;
    if (!/[+\-−×·*÷²³0-9০-৯√π]/.test(d)) return m;
    // Avoid converting prose like "A / (B)" where d has >2 words
    if ((d.match(/[ঀ-৿]{3,}/g) || []).length > 3) return m;
    count++;
    return stash(`[[${n}|${d}]]`);
  });

  // Pass 4: n(expr) / simple_den  — e.g. n(n + ১) / ২, n(n + 1)(2n + 1) / 6
  s = s.replace(/(?<![A-Za-z0-9০-৯_\/\uE000\uE001])([A-Za-z0-9০-৯]+(?:\([^()[\]\uE000\uE001]{1,30}\))+)\s*\/\s*([A-Za-z0-9০-৯π√²³!_]+)(?![A-Za-z0-9০-৯_\/ঀ-৿\uE000])/gu, (m, num, den, offset) => {
    if (isAcademicOrDate(s, offset, m.length)) return m;
    const n = num.trim();
    const d = den.trim();
    if (!isSafeExpr(n) || !isSafeExpr(d)) return m;
    if (!/[0-9০-৯]/.test(d) && !/^[a-zA-Z0-9!²³π]+$/.test(d)) return m;
    count++;
    return stash(`[[${n}|${d}]]`);
  });

  // Pass 5: Clean numeric or single-variable algebraic fractions: 3/4, ২২/৭, ১/৩, x²/100, p / q, r/100, 1/x
  // Strict boundaries: must NOT be glued to Bangla/English letters or slashes!
  s = s.replace(/(?<![A-Za-z0-9০-৯_\/ঀ-৿.\uE000\uE001])([0-9০-৯]+(?:\.[0-9০-৯]+)?|[A-Za-zπθω√][A-Za-z0-9০-৯²³!]*)\s*\/\s*([0-9০-৯]+(?:\.[0-9০-৯]+)?|[A-Za-zπθω√][A-Za-z0-9০-৯²³!]*)(?![A-Za-z0-9০-৯_\/ঀ-৿.\uE000\uE001])/gu, (m, num, den, offset) => {
    if (isAcademicOrDate(s, offset, m.length)) return m;
    if (isProtectedSlashToken(num, den)) return m;
    const isNumDigits = /^[0-9০-৯]+(?:\.[0-9০-৯]+)?$/.test(num);
    const isDenDigits = /^[0-9০-৯]+(?:\.[0-9০-৯]+)?$/.test(den);

    // Allow pure numeric fractions (e.g. 3/4, ২২/৭, 45 / 0.30, 42 / 0.60, 1/12)
    // Skip obvious year-like things (e.g. 2024/2025 or 2024/25) even if missed earlier
    if (isNumDigits && isDenDigits) {
      const nPlain = num.replace(/[০-৯]/g, d => '0123456789'['০১২৩৪৫৬৭৮৯'.indexOf(d)]);
      const dPlain = den.replace(/[০-৯]/g, d => '0123456789'['০১২৩৪৫৬৭৮৯'.indexOf(d)]);
      const nVal = Number(nPlain);
      const dVal = Number(dPlain);
      if (nVal >= 1900 && nVal <= 2100 && dPlain.length <= 4 && Number.isInteger(dVal)) return m;
      if (dVal === 0 && !/0/.test(num)) return m;
      // Avoid converting "20/20" cricket or huge text labels? No, 20/20 rarely appears in math JSON
      count++;
      return stash(`[[${num}|${den}]]`);
    }

    // Allow mixed/algebraic fractions ONLY when BOTH tokens match strict math variable/number whitelist
    if (ALGEBRA_VAR_RE.test(num) && ALGEBRA_VAR_RE.test(den)) {
      // Extra guard: avoid English word/word like "IF/OR", "on/at", "to/in", "go/no", "do/be", "no/or"
      const BOTH_LETTERS = /^[A-Za-z]{2,}$/.test(num) && /^[A-Za-z]{2,}$/.test(den);
      if (BOTH_LETTERS && !/^(?:CP|SP|MP|SI|CI|dx|dy|dt|dS|dV|xy|ab|bc|ac|abc)$/i.test(num)) return m;
      if (BOTH_LETTERS && !/^(?:CP|SP|MP|SI|CI|dx|dy|dt|dS|dV|xy|ab|bc|ac|abc)$/i.test(den)) return m;
      // Avoid single-letter prose pairs like "I/O" or "A/B" when not in equation? Keep p/q, a/b, x/y, m/n, r/t, 1/x, x/2
      if (/^[A-Z]\/[A-Z]$/.test(`${num}/${den}`) && !/^(?:V|I|R|P|Q|S|D|M|C|A|B|E|F|L|T|W)\/(?:V|I|R|P|Q|S|D|M|C|A|B|E|F|L|T|W)$/.test(`${num}/${den}`)) return m;
      if (/^[A-Z]\/[A-Z]$/.test(`${num}/${den}`) && !/[=]/.test(s)) return m;
      // Guard against "x / 100" vs "k / m" (unit)
      if (/^[kmgc]\/[mgs]$/.test(`${num}/${den}`) && !/[=×+\-−]/.test(s)) return m;
      // Avoid standalone "a / b" if it's obviously a slash option label like "A/B test"
      if (/[A-Za-z]/.test(num) && /[A-Za-z]/.test(den) && !/[0-9০-৯=×+\-−²³√π!():]/.test(s)) return m;
      count++;
      return stash(`[[${num}|${den}]]`);
    }
    return m;
  });

  // Restore all stashed tokens (iterate reverse in case of nested stashes from pass 1-5)
  let prev;
  do {
    prev = s;
    s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => protectedTokens[Number(idx)]);
  } while (s !== prev);

  stats.fractionsCreated += count;
  return s;
}

function highlightFinalAnswerLine(line) {
  if (line.includes('==')) return line; // already highlighted
  const m = line.match(/^(\s*(?:∴\s*)?(?:Answer|Final Answer|Ans\.?|উত্তর|সঠিক উত্তর|নির্ণেয়|নির্ণেয়)\s*[:：]\s*)(.+)$/i);
  if (!m) return line;
  const prefix = m[1];
  let rhs = m[2].trim();
  if (!rhs || rhs.length > 90) return line; // skip very long prose answer paragraphs

  // Preserve trailing Bengali danda / period outside highlight
  let trail = '';
  const tm = rhs.match(/([।.])$/);
  if (tm) {
    trail = tm[1];
    rhs = rhs.slice(0, -1).trim();
  }
  if (!rhs) return line;

  // If RHS contains '=', highlight ONLY the value after the LAST '=' (so zero '=' inside ==...==!)
  if (rhs.includes('=')) {
    const lastEq = rhs.lastIndexOf('=');
    const before = rhs.slice(0, lastEq + 1);
    const val = rhs.slice(lastEq + 1).trim();
    if (!val || val.includes('=') || val.length > 50) return line;
    stats.answersHighlighted++;
    return `${prefix}${before} ==${val}==${trail}`;
  }

  stats.answersHighlighted++;
  return `${prefix}==${rhs}==${trail}`;
}

function upgradeMathText(raw, opts = {}) {
  if (typeof raw !== 'string' || !raw.trim()) return raw;
  const lines = raw.split(/\r?\n/);
  let changed = false;
  const out = lines.map((ln) => {
    let cur = ln;
    cur = convertFractionsInLine(cur);
    if (opts.highlightAns) {
      cur = highlightFinalAnswerLine(cur);
    }
    if (cur !== ln) changed = true;
    return cur;
  });
  if (!changed) return raw;
  stats.fieldsUpdated++;
  return out.join('\n');
}

function attachDiagrams(fileName, topic) {
  const map = {
    'math-general.json': {
      'math-ch1-real-numbers': [{ idx: 0, diag: 'fig-math-real-tree' }],
      'math-ch3-percentage-profit-ratio-avg': [{ match: /লাভ|ক্ষতি|ক্রয়|বিক্রয়|Profit|Discount/i, diag: 'fig-math-profit-discount' }],
      'math-ch4-interest-age': [{ idx: 0, diag: 'fig-math-si-ci' }],
      'math-ch5-algebra-value-factor': [{ idx: 0, diag: 'fig-math-algebra-id' }],
      'math-ch6-equations-inequalities': [{ match: /অসমতা|Inequalit|দ্বিঘাত|Quadratic/i, diag: 'fig-math-number-line' }],
      'math-ch7-indices-log-series': [{ match: /লগ|Log/i, diag: 'fig-math-log-exp' }],
      'math-ch8-geometry-theorems': [{ match: /বৃত্ত|পিথাগোরাস|Circle/i, diag: 'fig-math-geometry-circle' }],
      'math-ch9-mensuration-2d-3d': [{ match: /ঘনবস্তু|বেলন|3D|গোলক|কোণক/i, diag: 'fig-math-mensuration-2d3d' }],
      'math-ch10-set-perm-comb-prob-written': [{ idx: 0, diag: 'fig-math-venn-prob' }]
    },
    'bank-math.json': {
      'bank-math-english': [
        { idx: 1, diag: 'fig-math-profit-discount' },
        { idx: 2, diag: 'fig-math-si-ci' },
        { idx: 3, diag: 'fig-math-alligation-work' }
      ],
      'bank-speed-counting-prob': [
        { idx: 1, diag: 'fig-math-alligation-work' },
        { idx: 3, diag: 'fig-math-venn-prob' }
      ]
    }
  };
  const rules = map[fileName]?.[topic.id];
  if (!rules || !Array.isArray(topic.sections)) return;
  for (const r of rules) {
    let targetSec = null;
    if (typeof r.idx === 'number' && topic.sections[r.idx]) {
      targetSec = topic.sections[r.idx];
    } else if (r.match) {
      targetSec = topic.sections.find(s => r.match.test(s.heading || '')) || topic.sections[0];
    }
    if (targetSec && !targetSec.diagram) {
      targetSec.diagram = r.diag;
      stats.diagramsAttached++;
    }
  }
}

function processFile(fileName) {
  const fullPath = path.join(STUDY_DIR, fileName);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const data = JSON.parse(raw);

  // Only perform aggressive inline prose fraction conversion on core math files;
  // for non-math science/ICT/IT files, still convert clear math formulas/worked/written/MCQ exp.
  const isCoreMath = fileName === 'math-general.json' || fileName === 'bank-math.json' || fileName === 'mental-ability.json' || fileName === 'iba-analytical.json';
  const beforeFields = stats.fieldsUpdated;

  for (const topic of (data.topics || [])) {
    attachDiagrams(fileName, topic);

    // 1. Sections (body & bullets) — ONLY core math subjects get aggressive slash conversion in prose
    for (const sec of (topic.sections || [])) {
      if (isCoreMath) {
        if (sec.body) sec.body = upgradeMathText(sec.body, { highlightAns: false });
        if (Array.isArray(sec.bullets)) {
          sec.bullets = sec.bullets.map(b => upgradeMathText(b, { highlightAns: false }));
        }
      }
    }

    // 2. Formulas (eq string or full formula string)
    if (Array.isArray(topic.formulas)) {
      topic.formulas = topic.formulas.map(f => {
        if (typeof f === 'string') return upgradeMathText(f, { highlightAns: false });
        if (f && typeof f === 'object' && typeof f.eq === 'string') {
          return { ...f, eq: upgradeMathText(f.eq, { highlightAns: false }) };
        }
        return f;
      });
    }

    // 3. Worked Examples (steps, problem, shortcut — NOTE: study-hub.js renders problem & shortcut via fmtInline!)
    for (const ex of (topic.workedExamples || [])) {
      if (typeof ex.steps === 'string') ex.steps = upgradeMathText(ex.steps, { highlightAns: true });
      if (isCoreMath) {
        if (typeof ex.problem === 'string') ex.problem = upgradeMathText(ex.problem, { highlightAns: false });
        if (typeof ex.shortcut === 'string') ex.shortcut = upgradeMathText(ex.shortcut, { highlightAns: false });
      }
    }

    // 4. Written solutions (solution / modelAnswer)
    for (const w of (topic.written || [])) {
      if (typeof w.solution === 'string') w.solution = upgradeMathText(w.solution, { highlightAns: true });
      if (typeof w.modelAnswer === 'string') w.modelAnswer = upgradeMathText(w.modelAnswer, { highlightAns: true });
    }

    // 5. MCQs (exp ONLY — NEVER touch q, options, or ans!)
    for (const m of (topic.mcqs || [])) {
      if (typeof m.exp === 'string') m.exp = upgradeMathText(m.exp, { highlightAns: true });
    }
  }

  const outStr = JSON.stringify(data, null, 2);
  if (outStr !== raw) {
    fs.writeFileSync(fullPath, outStr, 'utf8');
    stats.filesTouched++;
    console.log(`Upgraded ${fileName}: ${stats.fieldsUpdated - beforeFields} fields updated`);
  } else {
    console.log(`Unchanged ${fileName}`);
  }
}

for (const f of TARGET_FILES) processFile(f);
console.log('\n=== UPGRADE SUMMARY ===');
console.log(JSON.stringify(stats, null, 2));
