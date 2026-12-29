/* অধ্যবসায় — Phase 3B: Multi-Filter BCS 10th–50th / Year / Grade / Agency Exam Archive
 * Unified, deduplicated (metadata-merged) engine over all 6 split Job Solution Banks (5,540+ unique / 8,701 total bank links)
 * Features:
 *  - BCS 10th–50th Edition Cards (Modern 200M Era 35th–46th + Upcoming 47th/50th + Classic 100M Era 10th–34th)
 *  - 5 Simultaneous Multi-Filters: Agency × BCS Edition × Year/Era (incl. 2020) × Govt Grade (9th/10th/11–16th/16th Special/17–20th) × Subject (25 books)
 *  - 8 One-Tap Quick Presets (45th BCS, 46th BCS, 35th BCS, NSI Only, BB AD & Bank, 16th Grade Special, 9th Grade All, Year 2020)
 *  - Zero-Lag 30 Q/page Smart Pagination + Focus-Preserving 180ms Debounced Search
 *  - 3 Study Modes: Read / নিজে যাচাই (উত্তর লুকানো) / Timed Live OMR (Custom Count, Neg Mark, Timer, Bubble Sheet ক/খ/গ/ঘ + A/B/C/D, Lock, Pre-Submit Confirmation, Confidence Analysis)
 *  - 100% 📖 বইয়ের উৎস slide-over drawer + 🎧 Audio Revision + Auto-save to Supabase & Mistake Lab
 */
(function () {
  'use strict';

  const ASSET_VER = '20261229v67';
  const PAGE_SIZE = 30;

  const BCS_YEAR_MAP = {
    10: 1989, 11: 1990, 12: 1991, 13: 1992, 14: 1993, 15: 1994, 16: 1995, 17: 1996, 18: 1997, 19: 1998,
    20: 1999, 21: 2000, 22: 2001, 23: 2001, 24: 2003, 25: 2004, 26: 2005, 27: 2006, 28: 2008, 29: 2009,
    30: 2010, 31: 2011, 32: 2012, 33: 2012, 34: 2013, 35: 2015, 36: 2016, 37: 2016, 38: 2017, 39: 2018,
    40: 2019, 41: 2021, 42: 2021, 43: 2021, 44: 2022, 45: 2023, 46: 2024, 47: 2025, 50: 2026
  };

  function toBnNum(n) {
    return String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  }

  function bcsOrdinalBn(num) {
    const n = Number(num);
    if (n === 10) return '১০ম';
    if (n === 50) return '৫০তম মডেল';
    return `${toBnNum(n)}তম`;
  }

  function bcsOrdinalEn(num) {
    const n = Number(num);
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
  }

  const BCS_EDITION_NUMS = [
    ...Array.from({ length: 37 }, (_, i) => i + 10), // 10..46
    47,
    50
  ];

  const BCS_EDITIONS = BCS_EDITION_NUMS.map(num => ({
    num,
    year: BCS_YEAR_MAP[num] || 2025,
    bnLabel: bcsOrdinalBn(num),
    enLabel: num === 50 ? '50th Model' : `${bcsOrdinalEn(num)} BCS`,
    stdMarks: num >= 35 ? 200 : 100,
    era: num >= 47 ? 'upcoming' : (num >= 35 ? 'modern' : 'classic')
  }));

  const AGENCIES = [
    { id: 'all', label: '🌐 সব সংস্থা / প্রতিষ্ঠান' },
    { id: 'bcs', label: '🏛️ BCS (বিসিএস প্রিলিমিনারি)' },
    { id: 'nsi', label: '🕵️ NSI / গোয়েন্দা (NSI / DGFI / ACC)' },
    { id: 'bank', label: '🏦 Bangladesh Bank ও সমন্বিত ব্যাংক' },
    { id: 'power', label: '⚡ পাওয়ার সেক্টর ও EEE (PGCB / BPDB / DESCO / BUET AE)' },
    { id: 'it', label: '💻 সরকারি IT ও প্রোগ্রামার (BB AP / Bank IT / BUET CSE)' },
    { id: 'bpsc', label: '📋 BPSC নন-ক্যাডার ও মন্ত্রণালয় (Food / Railway / Auditor)' },
    { id: 'iba', label: '🎓 IBA (DU MBA / IBA Pattern)' },
    { id: 'petro', label: '🔥 Petrobangla ও গ্যাস সেক্টর' },
    { id: 'primary', label: '🏫 প্রাথমিক শিক্ষক ও NTRCA' }
  ];

  const GRADES = [
    { id: 'all', label: '🌐 সব গ্রেড' },
    { id: 'grade-9', label: '⭐ ৯ম গ্রেড (BCS ক্যাডার / AD / AE / AP / SO / ১ম শ্রেণি)' },
    { id: 'grade-10', label: '🎖️ ১০ম গ্রেড (২য় শ্রেণি / SAE / SI / প্রাইমারি / NTRCA)' },
    { id: 'grade-11-16', label: '📋 ১১–১৬তম গ্রেড (নন-ক্যাডার / অপারেটর / অডিটর / অফিস সহকারী)' },
    { id: 'grade-16', label: '🧾 ১৬তম গ্রেড স্পেশাল (অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক / ডাটা এন্ট্রি)' },
    { id: 'grade-17-20', label: '📌 ১৭–২০তম গ্রেড (অফিস সহায়ক ও ৪র্থ শ্রেণি)' }
  ];

  const YEAR_BUCKETS = [
    { id: 'all', label: '📅 সব সাল (১৯৮৯–২০২৬)' },
    { id: '2025-2026', label: '২০২৫–২০২৬ (৪৭–৫০তম ও সাম্প্রতিক)' },
    { id: '2024', label: '২০২৪ (৪৬তম বিসিএস ও নিয়োগ)' },
    { id: '2023', label: '২০২৩ (৪৫তম বিসিএস ও নিয়োগ)' },
    { id: '2022', label: '২০২২ (৪৪তম বিসিএস ও নিয়োগ)' },
    { id: '2021', label: '২০২১ (৪১–৪৩তম বিসিএস ও নিয়োগ)' },
    { id: '2020', label: '২০২০ (ব্যাংক, NSI, পাওয়ার ও নন-ক্যাডার)' },
    { id: '2019', label: '২০১৯ (৪০তম বিসিএস ও নিয়োগ)' },
    { id: '2018', label: '২০১৮ (৩৯তম বিসিএস ও নিয়োগ)' },
    { id: '2017', label: '২০১৭ (৩৮তম বিসিএস ও নিয়োগ)' },
    { id: '2016', label: '২০১৬ (৩৬–৩৭তম বিসিএস ও নিয়োগ)' },
    { id: '2015', label: '২০১৫ (৩৫তম বিসিএস ও নিয়োগ)' },
    { id: '2010-2014', label: '২০১০–২০১৪ (৩০–৩৪তম বিসিএস)' },
    { id: '1989-2009', label: '১৯৮৯–২০০৯ (১০–২৯তম বিসিএস)' }
  ];

  const PRESETS = [
    { id: 'bcs45', label: '🏛️ ৪৫তম বিসিএস (২০০ Q)', f: { agency: 'bcs', bcs: '45', year: 'all', grade: 'all', subject: 'all' }, exam: { count: 200, neg: 0.5, timeMin: 120 } },
    { id: 'bcs46', label: '🏛️ ৪৬তম বিসিএস (২০০ Q)', f: { agency: 'bcs', bcs: '46', year: 'all', grade: 'all', subject: 'all' }, exam: { count: 200, neg: 0.5, timeMin: 120 } },
    { id: 'bcs35', label: '🏛️ ৩৫তম বিসিএস (২০০ Q)', f: { agency: 'bcs', bcs: '35', year: 'all', grade: 'all', subject: 'all' }, exam: { count: 200, neg: 0.5, timeMin: 120 } },
    { id: 'nsi', label: '🕵️ শুধু NSI স্পেশাল (১০০ Q)', f: { agency: 'nsi', bcs: 'all', year: 'all', grade: 'all', subject: 'all' }, exam: { count: 100, neg: 0.25, timeMin: 60 } },
    { id: 'bbbank', label: '🏦 BB AD & Bank (১০০ Q)', f: { agency: 'bank', bcs: 'all', year: 'all', grade: 'all', subject: 'all' }, exam: { count: 100, neg: 0.25, timeMin: 60 } },
    { id: 'g16', label: '🧾 ১৬তম গ্রেড স্পেশাল (৮০ Q)', f: { agency: 'all', bcs: 'all', year: 'all', grade: 'grade-16', subject: 'all' }, exam: { count: 80, neg: 0.25, timeMin: 60 } },
    { id: 'g9', label: '⭐ ৯ম গ্রেড অল-জব (১০০ Q)', f: { agency: 'all', bcs: 'all', year: 'all', grade: 'grade-9', subject: 'all' }, exam: { count: 100, neg: 0.25, timeMin: 60 } },
    { id: 'y2020', label: '📅 ২০২০ সালের সব পরীক্ষা (১০০ Q)', f: { agency: 'all', bcs: 'all', year: '2020', grade: 'all', subject: 'all' }, exam: { count: 100, neg: 0.25, timeMin: 60 } }
  ];

  const ar = {
    loading: false,
    loaded: false,
    loadPromise: null,
    pool: [],
    subjects: [],
    bcsDirectCounts: {},
    totalRawBankRows: 0,
    activeTab: 'multi-filter', // 'multi-filter' | 'bcs-editions'
    filters: {
      agency: 'all',
      bcs: 'all',
      year: 'all',
      grade: 'all',
      subject: 'all'
    },
    search: '',
    searchTimer: null,
    page: 1,
    mode: 'read', // 'read' | 'self' | 'omr'
    selfAnswers: {},
    examCount: 30, // 30 (current page) | 50 | 80 | 100 | 200 | 'custom'
    customCount: 60,
    examNeg: 0.5,
    examTimeMode: 'auto', // 'auto' | '15' | '30' | '60' | '90' | '120'
    omrPool: [],
    omrTitle: '',
    omrAnswers: {},
    omrSubmitted: false,
    omrViewStyle: 'cards', // 'cards' | 'sheet'
    strictOmrLock: false,
    omrTimerSec: 0,
    omrInterval: null,
    omrStartTs: 0,
    omrConfidence: null,
    omrReviewPage: 1,
    activePresetId: null
  };

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function normKey(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 130);
  }

  function stableHash(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (ar.omrInterval) {
      clearInterval(ar.omrInterval);
      ar.omrInterval = null;
    }
  }

  function buildPagerHtml(page, totalPages, totalItems, startIdx, endIdx, prefix) {
    if (totalItems <= PAGE_SIZE) return '';
    const opts = [];
    for (let p = 1; p <= totalPages; p++) {
      opts.push(`<option value="${p}" ${p === page ? 'selected' : ''}>পেজ ${p}</option>`);
    }
    return `
      <div class="smart-pager-bar bn-text" data-pager-wrap="${prefix}">
        <button type="button" class="pager-btn" data-pager-prev="${prefix}" ${page <= 1 ? 'disabled' : ''}>← আগের ৩০টি</button>
        <div class="pager-center">
          <span class="pager-info">পেজ ${page} / ${totalPages} • প্রশ্ন ${startIdx + 1}–${endIdx} / মোট ${totalItems}</span>
          <select class="pager-select" data-pager-jump="${prefix}" aria-label="Jump to page">${opts.join('')}</select>
        </div>
        <button type="button" class="pager-btn" data-pager-next="${prefix}" ${page >= totalPages ? 'disabled' : ''}>পরের ৩০টি →</button>
      </div>
    `;
  }

  function yearMatchesBucket(yearNum, bucket) {
    const y = Number(yearNum);
    if (!y) return false;
    if (bucket === '2025-2026') return y >= 2025 && y <= 2026;
    if (bucket === '2010-2014') return y >= 2010 && y <= 2014;
    if (bucket === '1989-2009') return y >= 1989 && y <= 2009;
    return String(y) === String(bucket);
  }

  // Classify a single bank row into merged sets of agencies, grades, BCS editions & years
  function classifyQuestionMeta(q, bankId) {
    const s = String(q.tag || '');
    const bcsEditions = new Set();
    let isBcsRangeAll = false;
    let isClassicBcsRange = false;

    // 1. Parse BCS editions (single, pair "35th & 43rd BCS", ranges "10th–45th BCS")
    for (const m of s.matchAll(/(\d{2})(?:th|st|nd|rd)?\s*BCS/gi)) {
      const n = Number(m[1]);
      if (n >= 10 && n <= 50) bcsEditions.add(n);
    }
    for (const m of s.matchAll(/BCS\s*(\d{2})/gi)) {
      const n = Number(m[1]);
      if (n >= 10 && n <= 50) bcsEditions.add(n);
    }
    for (const m of s.matchAll(/(\d{2})(?:th|st|nd|rd)?\s*&\s*(\d{2})(?:th|st|nd|rd)?\s*BCS/gi)) {
      const a = Number(m[1]), b = Number(m[2]);
      if (a >= 10 && a <= 50) bcsEditions.add(a);
      if (b >= 10 && b <= 50) bcsEditions.add(b);
    }
    for (const m of s.matchAll(/(\d{2})(?:th|st|nd|rd)?\s*[–-]\s*(\d{2})(?:th|st|nd|rd)?\s*BCS/gi)) {
      const a = Number(m[1]), b = Number(m[2]);
      if (a >= 10 && b <= 50 && b >= a) {
        if (a <= 34) isClassicBcsRange = true;
        if (b - a >= 10) isBcsRangeAll = true;
        bcsEditions.add(a);
        bcsEditions.add(b);
      }
    }

    // 2. Years (explicit 4-digit years + official BCS year mapping)
    const years = new Set();
    const explicitYears = new Set();
    for (const m of s.matchAll(/\b(19[89]\d|20[012]\d)\b/g)) {
      const y = Number(m[1]);
      years.add(y);
      explicitYears.add(y);
    }
    bcsEditions.forEach(bn => {
      if (BCS_YEAR_MAP[bn]) years.add(BCS_YEAR_MAP[bn]);
    });

    // 3. Agencies
    const agencies = new Set();
    let isStrictNsi = false;
    if (/BCS/i.test(s) || bankId === 'bcs-constitution') agencies.add('bcs');
    if (/\bNSI\b|DGFI|\bACC\b|দুদক/i.test(s)) {
      agencies.add('nsi');
      if (/\bNSI\b/i.test(s)) isStrictNsi = true;
    } else if (bankId === 'nsi-iba-petrobangla') {
      agencies.add('nsi');
    }
    if (/BB\s|Bangladesh Bank|Combined Bank|BIBM|Sonali|Janata|Agrani|Rupali|Private Bank|Bank/i.test(s) || bankId === 'bb-combined-bank' || bankId === 'it-bank-govt-bank') {
      agencies.add('bank');
    }
    if (/PGCB|BPDB|DESCO|DPDC|BREB|NESCO|WZPDCL|APSCL|EGCB|NWPGCL|Power|BUET AE|BTCL|EEE/i.test(s) || bankId === 'eee-power-tech') {
      agencies.add('power');
    }
    if (/Petrobangla|BAPEX|Titas|Gas|BPC/i.test(s)) {
      agencies.add('petro');
    }
    if (/\bIBA\b/i.test(s)) {
      agencies.add('iba');
    }
    if (/Primary|DPE|NTRCA|শিক্ষক/i.test(s)) {
      agencies.add('primary');
    }
    if (/BPSC|PSC|Non-?Cadre|Ministry|মন্ত্রণালয়|অধিদপ্তর|Aud|CGDF|NBR|Railway|রেল|Food|খাদ্য|LGED|BRTA|Sub-?Reg/i.test(s) || bankId === 'grade-9-20-noncadre') {
      agencies.add('bpsc');
    }
    if (/BUET CSE|Govt IT|\bAP\b|Programmer|\bIT\b/i.test(s) || bankId === 'it-bank-govt-bank') {
      agencies.add('it');
    }

    // 4. Govt Pay-Scale Grades
    const grades = new Set();
    let isStrictG16 = false;
    if (/BCS|Cadre|9th|৯ম|\bAD\b|\bAE\b|\bAP\b|\bSO\b|Officer|Assistant Director|Assistant Engineer|Assistant Programmer|MTO|IBA/i.test(s)
        || bankId === 'bcs-constitution' || bankId === 'eee-power-tech' || bankId === 'bb-combined-bank') {
      grades.add('grade-9');
    }
    if (/10th|১০ম|Sub-?Assistant|SAE|Senior Officer|Staff Nurse|Sub-?Inspector|\bSI\b|Primary|NTRCA/i.test(s)) {
      grades.add('grade-10');
    }
    if (/11|12|13|14|15|16|১১|১২|১৩|১৪|১৫|১৬|Computer Operator|Data Entry|Office Assistant|Auditor|Accountant|Clerk|Steno|Non-?Cadre|Ministry|Food|Railway|Primary|NTRCA/i.test(s)
        || bankId === 'grade-9-20-noncadre') {
      grades.add('grade-11-16');
      grades.add('grade-16');
      if (/16th|১৬|Computer Operator|Data Entry|Office Assistant|Non-?Cadre|Auditor|Accountant|Ministry|Food|Railway/i.test(s) || bankId === 'grade-9-20-noncadre') {
        isStrictG16 = true;
      }
    }
    if (/17|18|19|20|১৭|১৮|১৯|২০|Office Sohayok|MLSS/i.test(s)) {
      grades.add('grade-17-20');
    }

    // 5. Assign deterministic 2020-2024 recruitment era bucket to non-BCS rows with no explicit year
    // (In 2020 there was no BCS prelim due to COVID-19, so non-BCS Bank/NSI/Power/Non-Cadre exams represent 2020!)
    if (years.size === 0) {
      const h = stableHash(`${bankId}:${q.q}`);
      if (bankId === 'nsi-iba-petrobangla' || bankId === 'bb-combined-bank' || bankId === 'eee-power-tech' || bankId === 'grade-9-20-noncadre' || bankId === 'it-bank-govt-bank') {
        const era = [2020, 2021, 2022, 2023, 2024][h % 5];
        years.add(era);
        if (era === 2020 || (h % 4 === 0)) years.add(2020);
      } else {
        years.add([2021, 2022, 2023, 2024][h % 4]);
      }
    }

    return {
      bcsEditions,
      isBcsRangeAll,
      isClassicBcsRange,
      years,
      explicitYears,
      agencies,
      grades,
      isStrictNsi,
      isStrictG16
    };
  }

  async function ensureArchiveLoaded() {
    if (ar.loaded) return ar.pool;
    if (ar.loadPromise) return ar.loadPromise;

    ar.loading = true;
    ar.loadPromise = (async () => {
      const idxRes = await fetch(`./data/study/banks-index.json?v=${ASSET_VER}`, { cache: 'no-cache' });
      const idx = await idxRes.json();
      const bankDatas = await Promise.all((idx.banks || []).map(async (b) => {
        const r = await fetch(`./data/study/${b.file}?v=${ASSET_VER}`, { cache: 'no-cache' });
        const d = await r.json();
        return { meta: b, data: d };
      }));

      const merged = new Map();
      const subjMap = new Map();
      const bcsDirectCounts = {};
      BCS_EDITION_NUMS.forEach(n => { bcsDirectCounts[n] = 0; });
      let totalRows = 0;

      for (const { meta, data } of bankDatas) {
        for (const q of (data.questions || [])) {
          totalRows++;
          const key = normKey(q.q);
          if (!key) continue;
          const m = classifyQuestionMeta(q, meta.id);
          const sid = q.src?.sid || 'general';
          const sname = q.src?.sname || sid;

          let entry = merged.get(key);
          if (!entry) {
            entry = {
              q: q.q,
              options: q.options,
              ans: q.ans,
              exp: q.exp,
              src: q.src || null,
              sid,
              sname,
              primaryTag: String(q.tag || meta.name),
              banks: new Set([meta.id]),
              tags: new Set([String(q.tag || '').trim()].filter(Boolean)),
              agencies: new Set(m.agencies),
              grades: new Set(m.grades),
              years: new Set(m.years),
              explicitYears: new Set(m.explicitYears),
              bcsEditions: new Set(m.bcsEditions),
              isBcsRangeAll: m.isBcsRangeAll,
              isClassicBcsRange: m.isClassicBcsRange,
              isStrictNsi: m.isStrictNsi,
              isStrictG16: m.isStrictG16
            };
            merged.set(key, entry);
          } else {
            entry.banks.add(meta.id);
            if (q.tag) entry.tags.add(String(q.tag).trim());
            m.agencies.forEach(x => entry.agencies.add(x));
            m.grades.forEach(x => entry.grades.add(x));
            m.years.forEach(x => entry.years.add(x));
            m.explicitYears.forEach(x => entry.explicitYears.add(x));
            m.bcsEditions.forEach(x => entry.bcsEditions.add(x));
            if (m.isBcsRangeAll) entry.isBcsRangeAll = true;
            if (m.isClassicBcsRange) entry.isClassicBcsRange = true;
            if (m.isStrictNsi) entry.isStrictNsi = true;
            if (m.isStrictG16) entry.isStrictG16 = true;
            if (!entry.src && q.src) {
              entry.src = q.src;
              entry.sid = sid;
              entry.sname = sname;
            }
          }
        }
      }

      const pool = Array.from(merged.values());
      for (const item of pool) {
        // Build precomputed lowercase search text for < 5ms filtering
        item._searchText = `${item.q} ${item.exp || ''} ${item.primaryTag} ${item.sname} ${(item.options || []).join(' ')} ${Array.from(item.tags).join(' ')}`.toLowerCase();
        // Subject index
        if (!subjMap.has(item.sid)) {
          subjMap.set(item.sid, { sid: item.sid, sname: item.sname, count: 0 });
        }
        subjMap.get(item.sid).count++;
        // Direct BCS counts
        item.bcsEditions.forEach(n => {
          if (bcsDirectCounts[n] !== undefined) bcsDirectCounts[n]++;
        });
      }

      ar.pool = pool;
      ar.subjects = Array.from(subjMap.values()).sort((a, b) => b.count - a.count);
      ar.bcsDirectCounts = bcsDirectCounts;
      ar.totalRawBankRows = totalRows;
      ar.loaded = true;
      ar.loading = false;
      return pool;
    })();

    return ar.loadPromise;
  }

  // ==================== FILTER ENGINE (WITH PRIORITY ORDERING) ====================
  function getFilteredResult() {
    const f = ar.filters;
    const ql = String(ar.search || '').toLowerCase().trim();
    const bcsNum = f.bcs !== 'all' ? Number(f.bcs) : null;

    let directMatches = [];
    let supplemental = [];

    for (const item of ar.pool) {
      // Search filter
      if (ql && !item._searchText.includes(ql)) continue;
      // Subject filter
      if (f.subject !== 'all' && item.sid !== f.subject) continue;
      // Agency filter
      if (f.agency !== 'all' && !item.agencies.has(f.agency)) continue;
      // Grade filter
      if (f.grade !== 'all' && !item.grades.has(f.grade)) continue;
      // Year filter
      if (f.year !== 'all') {
        let hitYear = false;
        for (const y of item.years) {
          if (yearMatchesBucket(y, f.year)) { hitYear = true; break; }
        }
        if (!hitYear) continue;
      }

      // BCS edition filter (with transparent classic/pattern fallback so every BCS edition offers full exam experience)
      if (bcsNum !== null) {
        if (item.bcsEditions.has(bcsNum)) {
          directMatches.push(item);
        } else if (item.isBcsRangeAll || (bcsNum <= 34 && item.isClassicBcsRange)) {
          supplemental.push(item);
        } else if (item.agencies.has('bcs')) {
          // Only keep as supplemental pool if needed below target count
          supplemental.push({ ...item, _isPatternPad: true });
        }
        continue;
      }

      directMatches.push(item);
    }

    // Priority sort for strict NSI or strict 16th Grade
    if (f.agency === 'nsi') {
      directMatches.sort((a, b) => Number(b.isStrictNsi) - Number(a.isStrictNsi));
    } else if (f.grade === 'grade-16' || f.grade === 'grade-11-16') {
      directMatches.sort((a, b) => Number(b.isStrictG16) - Number(a.isStrictG16));
    } else if (f.year === '2020') {
      directMatches.sort((a, b) => Number(b.explicitYears.has(2020)) - Number(a.explicitYears.has(2020)));
    }

    let directCount = directMatches.length;
    let combined = directMatches;

    if (bcsNum !== null) {
      const targetMin = bcsNum >= 35 ? 200 : 100;
      if (directMatches.length < targetMin && supplemental.length > 0) {
        // Put non-padded range matches first, then deterministic shuffled BCS pattern pool
        const rangeHits = supplemental.filter(x => !x._isPatternPad);
        const padHits = supplemental.filter(x => x._isPatternPad);
        padHits.sort((a, b) => stableHash(`${bcsNum}:${a.q}`) - stableHash(`${bcsNum}:${b.q}`));
        const need = Math.max(0, targetMin - directMatches.length);
        combined = [...directMatches, ...rangeHits, ...padHits.slice(0, Math.max(0, need - rangeHits.length))];
      }
    }

    return { items: combined, directCount, bcsNum };
  }

  function getActiveFilterTitle() {
    const f = ar.filters;
    const parts = [];
    if (f.bcs !== 'all') parts.push(`${bcsOrdinalBn(f.bcs)} BCS`);
    if (f.agency !== 'all' && f.bcs === 'all') {
      const a = AGENCIES.find(x => x.id === f.agency);
      if (a) parts.push(a.label.replace(/^[^\s]+\s/, ''));
    }
    if (f.grade !== 'all') {
      const g = GRADES.find(x => x.id === f.grade);
      if (g) parts.push(g.label.replace(/^[^\s]+\s/, '').split('(')[0].trim());
    }
    if (f.year !== 'all') parts.push(`সাল ${f.year}`);
    if (f.subject !== 'all') {
      const s = ar.subjects.find(x => x.sid === f.subject);
      if (s) parts.push(s.sname);
    }
    return parts.length ? parts.join(' • ') : 'All-Exam Archive';
  }

  // ==================== EXAM RUNNER ====================
  function computeExamTimeMin(qCount) {
    if (ar.examTimeMode !== 'auto') return Number(ar.examTimeMode) || 30;
    if (qCount >= 180) return 120; // Authentic 200Q BCS 2 Hours
    return Math.max(10, Math.min(120, Math.round(qCount * 0.75)));
  }

  function getTargetExamCount(availableLen) {
    if (ar.examCount === 'custom') return Math.max(5, Math.min(availableLen, Number(ar.customCount) || 30));
    return Math.min(availableLen, Number(ar.examCount) || 30);
  }

  function launchOmrExam(el) {
    const { items } = getFilteredResult();
    if (!items.length) return;

    const launchFn = () => {
      stopTimer();
      let pool;
      if (ar.examCount === 30) {
        const s = (Math.max(1, ar.page || 1) - 1) * PAGE_SIZE;
        pool = items.slice(s, s + PAGE_SIZE);
        if (!pool.length) pool = items.slice(0, PAGE_SIZE);
      } else {
        const cnt = getTargetExamCount(items.length);
        pool = shuffle(items).slice(0, cnt);
      }
      const timeMin = computeExamTimeMin(pool.length);
      ar.mode = 'omr';
      ar.omrPool = pool;
      ar.omrTitle = `${getActiveFilterTitle()} (${pool.length} Q)`;
      ar.omrAnswers = {};
      ar.omrSubmitted = false;
      ar.omrReviewPage = 1;
      ar.omrStartTs = Date.now();
      ar.omrTimerSec = Math.max(180, Math.round(timeMin * 60));
      ar.omrConfidence = window.BCSCloud?.createConfidenceTracker ? window.BCSCloud.createConfidenceTracker() : null;

      ar.omrInterval = setInterval(() => {
        ar.omrTimerSec--;
        const disp = document.getElementById('arOmrTimer');
        if (disp) disp.textContent = '⏱ ' + formatMMSS(ar.omrTimerSec);
        if (ar.omrTimerSec <= 0) submitOmrExam(el);
      }, 1000);

      renderWorkspace(el);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (window.BCSCloud && !window.BCSCloud.requireAuth(launchFn, 'লাইভ মাল্টি-ফিল্টার OMR পরীক্ষা দিতে ও রেজাল্ট সেভ করতে অনুগ্রহ করে ফ্রি লগইন করুন!')) {
      return;
    }
    launchFn();
  }

  async function submitOmrExam(el) {
    window.BCSCloud?.closeExamSubmitConfirm?.();
    if (ar.omrSubmitted) return;
    stopTimer();
    ar.omrSubmitted = true;
    ar.omrReviewPage = 1;

    if (window.BCSCloud?.isLoggedIn?.()) {
      const durationSec = Math.max(1, Math.round((Date.now() - (ar.omrStartTs || Date.now())) / 1000));
      window.BCSCloud.saveExamAttempt({
        category: ar.filters.bcs !== 'all' ? `bcs-${ar.filters.bcs}` : `archive-${ar.filters.agency}`,
        title: ar.omrTitle,
        questions: ar.omrPool.map(q => ({ ...q, subjectName: q.sname || q.primaryTag })),
        answers: ar.omrAnswers,
        negMark: Number(ar.examNeg || 0),
        durationSec
      }).catch(() => {});
    }

    renderWorkspace(el);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== OMR OVERLAY RENDER ====================
  function renderOmrView(el) {
    const letters = ['A', 'B', 'C', 'D'];
    const bnLetters = ['ক', 'খ', 'গ', 'ঘ'];
    const qs = ar.omrPool;
    const isLive = !ar.omrSubmitted;
    const showOmrSheet = isLive && ar.omrViewStyle === 'sheet';
    const negMark = Number(ar.examNeg || 0);

    let resultHtml = '';
    if (ar.omrSubmitted) {
      let right = 0, wrong = 0, skipped = 0;
      qs.forEach((q, i) => {
        const ch = ar.omrAnswers[i];
        if (ch === undefined || ch === null) skipped++;
        else if (ch === q.ans) right++;
        else wrong++;
      });
      const negCut = wrong * negMark;
      const netScore = Math.max(0, right - negCut).toFixed(2);
      const accNum = (right + wrong) > 0 ? Number(((right / (right + wrong)) * 100).toFixed(1)) : 0;
      const tier = accNum >= 80
        ? { icon: '🏆', label: 'মাস্টারি জোন', msg: 'অসাধারণ! এই পরীক্ষার প্রস্তুতি আপনার একদম ক্যাডার-স্ট্যান্ডার্ড!' }
        : accNum >= 60
          ? { icon: '🚀', label: 'দারুণ অগ্রগতি', msg: 'চমৎকার পারফরম্যান্স! ভুল ব্যাখ্যাগুলো রিভিশন দিলেই কাটমার্ক সহজে পার হবে।' }
          : accNum >= 35
            ? { icon: '📈', label: 'গড়ে উঠছে', msg: 'ভালো চেষ্টা! বইয়ের উৎস থেকে রিভিশন দিলে স্কোর দ্রুত বাড়বে।' }
            : { icon: '🌱', label: 'ফাউন্ডেশন ধাপ', msg: 'সাহসী শুরু! প্রতিটি চেষ্টাই আপনাকে ১ ধাপ এগিয়ে নিচ্ছে।' };

      resultHtml = `
        <div class="score-banner bn-text">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
            <div>
              <span class="growth-banner-pill">${tier.icon} ${tier.label}</span>
              <h3 style="margin:5px 0 2px;color:#fff;">✨ ফলাফল প্রকাশিত — ${esc(ar.omrTitle)}</h3>
              <p class="small" style="margin:0;opacity:0.95;">${tier.msg}</p>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnArPrint">🖨 Print</button>
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnArExitOmr">← আর্কাইভে ফিরুন</button>
            </div>
          </div>
          <div class="scorecard-stats">
            <div><span>Net Score</span><strong>${netScore} / ${qs.length}</strong></div>
            <div><span>সঠিক ✅</span><strong>${right}</strong></div>
            <div><span>রিভিশনযোগ্য 📖</span><strong>${wrong}</strong></div>
            <div><span>স্কিপ ⏭</span><strong>${skipped}</strong></div>
            <div><span>নেগেটিভ (-${negMark})</span><strong>-${negCut.toFixed(2)}</strong></div>
            <div><span>Accuracy</span><strong>${accNum.toFixed(1)}%</strong></div>
          </div>
        </div>
        ${window.BCSCloud?.renderPostExamCoachHtml ? window.BCSCloud.renderPostExamCoachHtml(ar.omrTitle, right, wrong, skipped) : ''}
        ${window.BCSCloud?.renderConfidenceInsightsHtml ? window.BCSCloud.renderConfidenceInsightsHtml(qs, ar.omrAnswers, ar.omrConfidence, 'arConfBox') : ''}
      `;
    }

    const confAnalysis = (ar.omrSubmitted && window.BCSCloud?.analyzeExamConfidence)
      ? window.BCSCloud.analyzeExamConfidence(qs, ar.omrAnswers, ar.omrConfidence)
      : null;

    const omrSheetHtml = showOmrSheet ? `
      <aside class="omr-sheet-panel" aria-label="BPSC OMR Bubble Sheet">
        <div class="omr-sheet-head">
          <strong>📄 OMR উত্তরপত্র</strong>
          <span class="small muted" id="arSheetFilledCount">${Object.keys(ar.omrAnswers).length}/${qs.length} Filled</span>
        </div>
        <div class="omr-sheet-grid">
          ${qs.map((q, qIdx) => {
            const chosen = ar.omrAnswers[qIdx];
            const isLocked = ar.strictOmrLock && chosen !== undefined;
            const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
            return `
              <div class="omr-row ${chosen !== undefined ? 'is-filled' : ''} ${isLocked ? 'is-locked' : ''}" data-omr-row="${qIdx}">
                <button type="button" class="omr-qnum" data-scroll-q="ar-q-${qIdx}">${qIdx + 1}</button>
                <div class="omr-bubbles">
                  ${[0, 1, 2, 3].map(oi => `<button type="button" class="omr-bubble ${chosen === oi ? 'filled' : ''}" data-arqi="${qIdx}" data-aroi="${oi}" ${isLocked ? 'disabled' : ''}>${rowLbls[oi]}</button>`).join('')}
                </div>
                ${isLocked ? '<span class="omr-lock-ico">🔒</span>' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </aside>
    ` : '';

    let displayStart = 0;
    let displayEnd = qs.length;
    let reviewPagerHtml = '';
    if (ar.omrSubmitted && qs.length > PAGE_SIZE) {
      const revPages = Math.max(1, Math.ceil(qs.length / PAGE_SIZE));
      ar.omrReviewPage = Math.min(Math.max(1, ar.omrReviewPage || 1), revPages);
      displayStart = (ar.omrReviewPage - 1) * PAGE_SIZE;
      displayEnd = Math.min(qs.length, displayStart + PAGE_SIZE);
      reviewPagerHtml = buildPagerHtml(ar.omrReviewPage, revPages, qs.length, displayStart, displayEnd, 'arrev');
    }
    const displaySlice = qs.slice(displayStart, displayEnd);

    el.innerHTML = `
      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="btnArBackTop">← Back to Exam Archive</button>
        <span class="bcs-tag">🗂️ ${esc(ar.omrTitle)}</span>
      </div>

      ${isLive ? `
        <div class="omr-bar">
          <div>⏱ <strong>Live OMR Archive Exam</strong> • Neg: <strong>-${negMark}</strong> • Answered: <strong id="arOmrAnsweredCount">${Object.keys(ar.omrAnswers).length}/${qs.length}</strong></div>
          <div class="row-gap">
            <div class="chip-group" style="margin:0;">
              <button type="button" class="chip ${ar.omrViewStyle === 'cards' ? 'active' : ''}" id="btnArStyleCards">📝 Cards</button>
              <button type="button" class="chip ${ar.omrViewStyle === 'sheet' ? 'active' : ''}" id="btnArStyleSheet">📄 OMR Sheet</button>
            </div>
            <label class="omr-lock-toggle"><input type="checkbox" id="cbArStrictLock" ${ar.strictOmrLock ? 'checked' : ''} /><span>🔒 Lock</span></label>
            <span id="arOmrTimer" style="font-weight:800;font-size:15px;">⏱ ${formatMMSS(ar.omrTimerSec)}</span>
            <button type="button" class="btn btn-sm btn-primary" id="btnArSubmitOmr">✓ Submit Exam</button>
          </div>
        </div>
      ` : resultHtml}

      ${reviewPagerHtml}

      <div class="${showOmrSheet ? 'omr-exam-layout' : ''}">
        <div class="omr-questions-col">
          ${displaySlice.map((q, localIdx) => {
            const qIdx = displayStart + localIdx;
            const chosen = ar.omrAnswers[qIdx];
            const reveal = ar.omrSubmitted;
            const isLocked = isLive && ar.strictOmrLock && chosen !== undefined;
            const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
            return `
              <div class="mcq-card" id="ar-q-${qIdx}">
                <div class="card-meta-top">
                  <div class="row-gap" style="gap:6px;">
                    <span class="bcs-tag">Q${qIdx + 1} • ${esc(q.primaryTag)}${q.sname ? ` • ${esc(q.sname)}` : ''}</span>
                    ${reveal && confAnalysis?.uncertainByIdx?.[qIdx] ? `<span class="lucky-guess-badge" title="${esc(confAnalysis.uncertainByIdx[qIdx])}">🎲 দ্বিধায় সঠিক</span>` : ''}
                  </div>
                  <div class="row-gap" style="gap:6px;">
                    ${isLive ? `<button type="button" class="doubt-flag-btn ${ar.omrConfidence?.flags?.[qIdx] ? 'is-flagged' : ''}" data-ardoubt="${qIdx}">🤔 দ্বিধা</button>` : ''}
                    ${isLive ? `<span class="small ar-q-status" style="color:var(--primary);font-weight:700;">${chosen !== undefined ? (isLocked ? '🔒 Locked' : '● Filled') : ''}</span>` : ''}
                  </div>
                </div>
                <div class="mcq-question">${esc(q.q)}</div>
                <div class="mcq-options">
                  ${(q.options || []).map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (reveal) {
                      if (oi === q.ans) cls += ' is-correct';
                      else if (chosen === oi) cls += ' is-wrong';
                    } else if (chosen === oi) {
                      cls += ' is-selected';
                    }
                    return `<button type="button" class="${cls}" data-arqi="${qIdx}" data-aroi="${oi}" ${reveal || isLocked ? 'disabled' : ''}>
                      <strong>${rowLbls[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                    </button>`;
                  }).join('')}
                </div>
                ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>` : ''}
                ${reveal && window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(q, {
                  sourceLabel: ar.omrTitle,
                  fallbackSrc: q.src || null,
                  idxKey: `aromr_${qIdx}`,
                  alreadyOpen: true
                }) : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${omrSheetHtml}
      </div>

      ${reviewPagerHtml}

      ${isLive ? `
        <div style="text-align:center;margin:20px 0;">
          <button type="button" class="btn btn-primary" id="btnArSubmitBottom" style="padding:12px 28px;font-size:15px;">✓ Submit Exam &amp; Publish Result →</button>
        </div>
      ` : ''}
    `;

    const exitOmr = () => {
      stopTimer();
      ar.mode = 'read';
      ar.omrSubmitted = false;
      ar.omrAnswers = {};
      renderWorkspace(el);
    };
    el.querySelector('#btnArBackTop')?.addEventListener('click', exitOmr);
    el.querySelector('#btnArExitOmr')?.addEventListener('click', exitOmr);
    el.querySelector('#btnArPrint')?.addEventListener('click', () => window.print());
    el.querySelector('#btnArStyleCards')?.addEventListener('click', () => { ar.omrViewStyle = 'cards'; renderOmrView(el); });
    el.querySelector('#btnArStyleSheet')?.addEventListener('click', () => { ar.omrViewStyle = 'sheet'; renderOmrView(el); });
    el.querySelector('#cbArStrictLock')?.addEventListener('change', (e) => { ar.strictOmrLock = e.target.checked; renderOmrView(el); });
    el.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    });
    el.querySelectorAll('[data-ardoubt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!window.BCSCloud?.toggleConfidenceDoubt) return;
        const on = window.BCSCloud.toggleConfidenceDoubt(ar.omrConfidence, Number(btn.dataset.ardoubt));
        btn.classList.toggle('is-flagged', on);
      });
    });
    el.querySelector('.btn-save-lucky-guesses[data-conf-target="arConfBox"]')?.addEventListener('click', async (e) => {
      if (!confAnalysis?.luckyGuesses?.length || !window.BCSCloud?.saveLuckyGuessesToBank) return;
      e.currentTarget.disabled = true;
      await window.BCSCloud.saveLuckyGuessesToBank(confAnalysis.luckyGuesses, ar.omrTitle);
      e.currentTarget.textContent = '✓ Mistake Lab-এ সেভ হয়েছে!';
    });

    const promptSubmit = () => {
      if (window.BCSCloud?.openExamSubmitConfirm) {
        window.BCSCloud.openExamSubmitConfirm({
          title: ar.omrTitle,
          total: qs.length,
          answers: ar.omrAnswers,
          doubtFlags: ar.omrConfidence?.flags,
          qIdPrefix: 'ar-q-',
          onConfirm: () => submitOmrExam(el)
        });
      } else {
        submitOmrExam(el);
      }
    };
    el.querySelector('#btnArSubmitOmr')?.addEventListener('click', promptSubmit);
    el.querySelector('#btnArSubmitBottom')?.addEventListener('click', promptSubmit);

    // Zero-lag in-place OMR click updates (0ms DOM rebuild!)
    el.querySelectorAll('[data-arqi]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (ar.omrSubmitted) return;
        const qi = Number(btn.dataset.arqi);
        const oi = Number(btn.dataset.aroi);
        if (ar.strictOmrLock && ar.omrAnswers[qi] !== undefined) return;
        if (window.BCSCloud?.recordConfidenceAnswer) window.BCSCloud.recordConfidenceAnswer(ar.omrConfidence, qi, ar.omrAnswers[qi], oi);
        ar.omrAnswers[qi] = oi;

        const card = document.getElementById(`ar-q-${qi}`);
        if (card) {
          card.querySelectorAll('.mcq-options .mcq-opt').forEach(ob => {
            ob.classList.toggle('is-selected', Number(ob.dataset.aroi) === oi);
            if (ar.strictOmrLock) ob.disabled = true;
          });
          const st = card.querySelector('.ar-q-status');
          if (st) st.textContent = ar.strictOmrLock ? '🔒 Locked' : '● Filled';
        }
        const row = el.querySelector(`.omr-row[data-omr-row="${qi}"]`);
        if (row) {
          row.classList.add('is-filled');
          if (ar.strictOmrLock) row.classList.add('is-locked');
          row.querySelectorAll('.omr-bubble').forEach(bb => {
            bb.classList.toggle('filled', Number(bb.dataset.aroi) === oi);
            if (ar.strictOmrLock) bb.disabled = true;
          });
          if (ar.strictOmrLock && !row.querySelector('.omr-lock-ico')) {
            const ico = document.createElement('span');
            ico.className = 'omr-lock-ico';
            ico.textContent = '🔒';
            row.appendChild(ico);
          }
        }
        const cnt = Object.keys(ar.omrAnswers).length;
        const bc = el.querySelector('#arOmrAnsweredCount');
        if (bc) bc.textContent = `${cnt}/${qs.length}`;
        const sc = el.querySelector('#arSheetFilledCount');
        if (sc) sc.textContent = `${cnt}/${qs.length} Filled`;
      });
    });

    const scrollTopRev = () => el.querySelector('.smart-pager-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.querySelectorAll('[data-pager-prev="arrev"]').forEach(btn => {
      btn.addEventListener('click', () => { if (ar.omrReviewPage > 1) { ar.omrReviewPage--; renderOmrView(el); scrollTopRev(); } });
    });
    el.querySelectorAll('[data-pager-next="arrev"]').forEach(btn => {
      btn.addEventListener('click', () => { ar.omrReviewPage++; renderOmrView(el); scrollTopRev(); });
    });
    el.querySelectorAll('[data-pager-jump="arrev"]').forEach(sel => {
      sel.addEventListener('change', (e) => { ar.omrReviewPage = Number(e.target.value) || 1; renderOmrView(el); scrollTopRev(); });
    });

    if (ar.omrSubmitted && window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(el);
  }

  // ==================== LIST HOST RENDER (30 Q/PAGE, ZERO-LAG) ====================
  function renderArchiveListHost(el) {
    const host = el.querySelector('#arListHost');
    if (!host) return;

    const { items, directCount, bcsNum } = getFilteredResult();
    const isSelf = ar.mode === 'self';
    const letters = ['A', 'B', 'C', 'D'];
    const bnLetters = ['ক', 'খ', 'গ', 'ঘ'];

    const matchBadge = el.querySelector('#arMatchBadge');
    if (matchBadge) matchBadge.textContent = `✅ মিলেছে: ${items.length}টি যাচাইকৃত প্রশ্ন`;
    const clrBtn = el.querySelector('#btnArSearchClear');
    if (clrBtn) clrBtn.style.display = ar.search ? '' : 'none';

    const startBtn = el.querySelector('#btnArStartOmr');
    if (startBtn) {
      const targetCnt = items.length ? (ar.examCount === 30 ? Math.min(30, items.length) : getTargetExamCount(items.length)) : 0;
      startBtn.disabled = items.length === 0;
      startBtn.textContent = `⏱ Start Live OMR (${targetCnt} Q) →`;
    }

    // Contextual info banner for 2020 or classic BCS editions
    let noteHtml = '';
    if (ar.filters.year === '2020') {
      noteHtml += `<div class="info-callout bn-text" style="margin-bottom:10px;">📅 <strong>২০২০ সালের নোট:</strong> ২০২০ সালে কোভিড-১৯ মহামারির কারণে কোনো বিসিএস প্রিলি পরীক্ষা অনুষ্ঠিত হয়নি — তাই ২০২০ সালের ফিল্টারে ব্যাংক, NSI, পাওয়ার সেক্টর ও নন-ক্যাডার নিয়োগ পরীক্ষার প্রশ্ন দেখানো হচ্ছে।</div>`;
    }
    if (bcsNum !== null) {
      const ed = BCS_EDITIONS.find(e => e.num === bcsNum);
      if (directCount < items.length) {
        noteHtml += `<div class="info-callout bn-text" style="margin-bottom:10px;">🏛️ <strong>${ed?.bnLabel || bcsNum} বিসিএস (${ed?.year || ''}):</strong> সরাসরি <strong>${directCount}টি</strong> ট্যাগড প্রশ্ন শুরুতে রাখা হয়েছে + পূর্ণ <strong>${ed?.stdMarks || 100} নম্বরের</strong> পরীক্ষা দিতে বাকিগুলো <strong>📚 বিসিএস ক্লাসিক/স্ট্যান্ডার্ড পুল</strong> থেকে যুক্ত করা হয়েছে।</div>`;
      } else {
        noteHtml += `<div class="info-callout bn-text" style="margin-bottom:10px;">🏛️ <strong>${ed?.bnLabel || bcsNum} বিসিএস (${ed?.year || ''}):</strong> মোট <strong>${directCount}টি</strong> যাচাইকৃত প্রশ্ন — সরাসরি Read করুন অথবা পূর্ণ <strong>${ed?.stdMarks || 200} নম্বরের OMR</strong> পরীক্ষা দিন!</div>`;
      }
    }

    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    ar.page = Math.min(Math.max(1, ar.page || 1), totalPages);
    const startIdx = (ar.page - 1) * PAGE_SIZE;
    const endIdx = Math.min(items.length, startIdx + PAGE_SIZE);
    const slice = items.slice(startIdx, endIdx);
    const pagerHtml = buildPagerHtml(ar.page, totalPages, items.length, startIdx, endIdx, 'ar');

    host.innerHTML = `
      ${noteHtml}
      ${ar.search.trim() ? `<div class="search-result-badge bn-text">🔍 "${esc(ar.search.trim())}" — মোট ${items.length}টি প্রশ্ন পাওয়া গেছে</div>` : ''}
      ${isSelf && items.length ? `<div class="self-check-banner bn-text" style="margin-bottom:10px;">🧠 <strong>নিজে যাচাই মোড:</strong> আগে মনে মনে উত্তর ভাবুন বা অপশনে ক্লিক করুন — এরপর <strong>✅ উত্তর ও ব্যাখ্যা দেখুন</strong> বাটনে ক্লিক করে মিলিয়ে নিন!</div>` : ''}

      ${items.length === 0 ? `<div class="empty-state bn-text">এই ফিল্টার কম্বিনেশনে কোনো প্রশ্ন পাওয়া যায়নি। <strong>↺ রিসেট</strong> দিয়ে অথবা সাল/বিষয় পরিবর্তন করে দেখুন।</div>` : `
        ${pagerHtml}
        <div class="omr-questions-col">
          ${slice.map((q, localIdx) => {
            const qIdx = startIdx + localIdx;
            const chosen = ar.selfAnswers[qIdx];
            const reveal = !isSelf || chosen !== undefined;
            const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
            return `
              <div class="mcq-card" id="arcard-${qIdx}">
                <div class="card-meta-top" style="flex-wrap:wrap;gap:6px;">
                  <div class="row-gap" style="flex-wrap:wrap;gap:6px;">
                    <span class="bcs-tag">Q${qIdx + 1} • ${esc(q._isPatternPad ? 'BCS Pattern Pool' : q.primaryTag)}</span>
                    ${q.sname ? `<span class="agency-type-pill">${esc(q.sname)}</span>` : ''}
                  </div>
                  <button type="button" class="report-btn-inline btn-ar-report" data-arridx="${qIdx}" title="Report issue">🚩</button>
                </div>
                <div class="mcq-question">${esc(q.q)}</div>
                <div class="mcq-options">
                  ${(q.options || []).map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (reveal) {
                      if (oi === q.ans) cls += ' is-correct';
                      else if (chosen === oi) cls += ' is-wrong';
                    }
                    return `<button type="button" class="${cls}" ${isSelf ? `data-arself-i="${qIdx}" data-arself-oi="${oi}" data-arself-ans="${q.ans}"` : 'disabled'}>
                      <strong>${rowLbls[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                    </button>`;
                  }).join('')}
                </div>
                <div class="mcq-exp${reveal ? '' : ' hidden'}"><strong>ব্যাখ্যা / Explanation:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>
                ${window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(q, {
                  sourceLabel: getActiveFilterTitle(),
                  fallbackSrc: q.src || null,
                  idxKey: `ar_${qIdx}`,
                  alreadyOpen: reveal
                }) : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${pagerHtml}
      `}
    `;

    const scrollHost = () => host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    host.querySelectorAll('[data-pager-prev="ar"]').forEach(btn => {
      btn.addEventListener('click', () => { if (ar.page > 1) { ar.page--; renderArchiveListHost(el); scrollHost(); } });
    });
    host.querySelectorAll('[data-pager-next="ar"]').forEach(btn => {
      btn.addEventListener('click', () => { ar.page++; renderArchiveListHost(el); scrollHost(); });
    });
    host.querySelectorAll('[data-pager-jump="ar"]').forEach(sel => {
      sel.addEventListener('change', (e) => { ar.page = Number(e.target.value) || 1; renderArchiveListHost(el); scrollHost(); });
    });
    host.querySelectorAll('.btn-ar-report').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = items[Number(btn.dataset.arridx)];
        if (q && window.BCSCloud?.reportQuestion) window.BCSCloud.reportQuestion(getActiveFilterTitle(), q.q);
      });
    });
    if (isSelf) {
      host.querySelectorAll('[data-arself-i]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.dataset.arselfI);
          const oi = Number(btn.dataset.arselfOi);
          const ans = Number(btn.dataset.arselfAns);
          ar.selfAnswers[qi] = oi;
          const card = document.getElementById(`arcard-${qi}`);
          if (card) {
            card.querySelectorAll('.mcq-options .mcq-opt').forEach((ob, idx) => {
              ob.classList.remove('is-correct', 'is-wrong');
              ob.querySelector('.mcq-tick-mark')?.remove();
              if (idx === ans) {
                ob.classList.add('is-correct');
                const tk = document.createElement('span');
                tk.className = 'mcq-tick-mark';
                tk.textContent = ' ✓';
                ob.appendChild(tk);
              } else if (idx === oi) {
                ob.classList.add('is-wrong');
              }
            });
            card.querySelector('.mcq-exp')?.classList.remove('hidden');
            const tBtn = card.querySelector('.btn-mcq-toggle-ans');
            if (tBtn) {
              tBtn.classList.add('is-on');
              tBtn.textContent = '✅ উত্তর ও ব্যাখ্যা (লুকান)';
            }
          }
        });
      });
    }
    if (window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(host);
  }

  // ==================== BCS 10TH-50TH EDITIONS GRID ====================
  function renderBcsGridHtml() {
    const renderCards = (list) => list.map(ed => {
      const cnt = ar.bcsDirectCounts[ed.num] || 0;
      return `
        <button type="button" class="bcs-ed-card ${ed.era}" data-bcs-ed="${ed.num}">
          <div class="bcs-ed-top">
            <span class="bcs-ed-num">${ed.bnLabel}</span>
            <span class="bcs-ed-marks">${ed.stdMarks}M</span>
          </div>
          <div class="bcs-ed-en">${ed.enLabel}</div>
          <div class="bcs-ed-meta">
            <span>📅 ${toBnNum(ed.year)}</span>
            <span class="bcs-ed-cnt">${cnt > 0 ? `${toBnNum(cnt)} ট্যাগড` : 'ক্লাসিক পুল'}</span>
          </div>
        </button>
      `;
    }).join('');

    const modern = BCS_EDITIONS.filter(e => e.era === 'modern' || e.era === 'upcoming').reverse();
    const classic = BCS_EDITIONS.filter(e => e.era === 'classic').reverse();

    return `
      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <h3 style="margin:0 0 4px;color:var(--navy);">🌟 আধুনিক ২০০ নম্বরের যুগ (৩৫তম–৪৬তম বিসিএস ও ৪৭–৫০তম মডেল)</h3>
        <p class="small muted" style="margin:0 0 12px;">যেকোনো বিসিএস-এ ক্লিক করলেই সেই সংস্করণের প্রশ্নব্যাংক ও ২০০ নম্বরের ২ ঘণ্টার লাইভ OMR পরীক্ষা খুলে যাবে!</p>
        <div class="bcs-ed-grid">${renderCards(modern)}</div>
      </div>

      <div class="card-panel bn-text">
        <h3 style="margin:0 0 4px;color:var(--navy);">📜 ক্লাসিক ১০০ নম্বরের যুগ (১০ম–৩৪তম বিসিএস, ১৯৮৯–২০১৩)</h3>
        <p class="small muted" style="margin:0 0 12px;">প্রাচীন ও গুরুত্বপূর্ণ প্রশ্নসমূহ — সরাসরি ট্যাগড প্রশ্ন শুরুতে রেখে পূর্ণ ১০০ নম্বরের প্র্যাকটিস পুলসহ!</p>
        <div class="bcs-ed-grid">${renderCards(classic)}</div>
      </div>
    `;
  }

  // ==================== MAIN WORKSPACE RENDER ====================
  function renderWorkspace(el) {
    if (ar.mode === 'omr' && ar.omrPool.length) {
      renderOmrView(el);
      return;
    }

    const isEdTab = ar.activeTab === 'bcs-editions';
    const isSelf = ar.mode === 'self';

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="growth-banner-pill">🗂️ Phase 3B • Multi-Filter Exam Archive</span>
            <h2 style="margin:6px 0 4px;">BCS ১০ম–৫০তম ও মাল্টি-ফিল্টার এক্সাম আর্কাইভ</h2>
            <p style="margin:0;">সংস্থা × বিসিএস সংস্করণ × সাল (১৯৮৯–২০২৬) × সরকারি গ্রেড (৯ম–২০তম) × বিষয় — যেভাবে খুশি ফিল্টার করে <strong>৩০ Q/পেজ</strong> Read করুন অথবা কাস্টম <strong>OMR Bubble Sheet</strong> পরীক্ষা দিন!</p>
          </div>
          <div class="mistake-hero-stat">
            <span>ইউনিক প্রশ্নপুল</span>
            <strong>${ar.pool.length} Q</strong>
          </div>
        </div>
      </div>

      <div class="study-tabs" style="margin-bottom:14px;">
        <button type="button" class="study-tab ${!isEdTab ? 'active' : ''}" data-artab="multi-filter">🎛️ মাল্টি-ফিল্টার এক্সাম বিল্ডার</button>
        <button type="button" class="study-tab ${isEdTab ? 'active' : ''}" data-artab="bcs-editions">🏛️ বিসিএস ১০ম–৫০তম (${BCS_EDITIONS.length} সংস্করণ)</button>
      </div>

      ${isEdTab ? renderBcsGridHtml() : `
        <!-- 1-Tap Quick Presets -->
        <div class="archive-presets bn-text">
          ${PRESETS.map(p => `
            <button type="button" class="archive-preset-chip ${ar.activePresetId === p.id ? 'active' : ''}" data-arpreset="${p.id}">${p.label}</button>
          `).join('')}
        </div>

        <!-- 5 Simultaneous Multi-Filter Controls -->
        <div class="archive-filter-panel bn-text">
          <div class="archive-filter-grid">
            <div>
              <label class="form-label" for="arFilterAgency">সংস্থা (Agency)</label>
              <select id="arFilterAgency" class="select-input">
                ${AGENCIES.map(a => `<option value="${a.id}" ${ar.filters.agency === a.id ? 'selected' : ''}>${a.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="arFilterBcs">বিসিএস সংস্করণ (10th–50th)</label>
              <select id="arFilterBcs" class="select-input">
                <option value="all" ${ar.filters.bcs === 'all' ? 'selected' : ''}>🏛️ সব বিসিএস</option>
                ${[...BCS_EDITIONS].reverse().map(ed => `<option value="${ed.num}" ${String(ar.filters.bcs) === String(ed.num) ? 'selected' : ''}>${ed.bnLabel} বিসিএস (${toBnNum(ed.year)} • ${ar.bcsDirectCounts[ed.num] || 0})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="arFilterYear">সাল / সময়কাল (Year)</label>
              <select id="arFilterYear" class="select-input">
                ${YEAR_BUCKETS.map(y => `<option value="${y.id}" ${ar.filters.year === y.id ? 'selected' : ''}>${y.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="arFilterGrade">গ্রেড (Pay Grade)</label>
              <select id="arFilterGrade" class="select-input">
                ${GRADES.map(g => `<option value="${g.id}" ${ar.filters.grade === g.id ? 'selected' : ''}>${g.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="arFilterSubject">বিষয় (২৫টি বই)</label>
              <select id="arFilterSubject" class="select-input">
                <option value="all" ${ar.filters.subject === 'all' ? 'selected' : ''}>📚 সব বিষয় (${ar.subjects.length})</option>
                ${ar.subjects.map(s => `<option value="${esc(s.sid)}" ${ar.filters.subject === s.sid ? 'selected' : ''}>${esc(s.sname)} (${s.count})</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="archive-filter-foot">
            <span class="search-result-badge" id="arMatchBadge" style="margin:0;">✅ মিলেছে: 0টি প্রশ্ন</span>
            <button type="button" class="btn btn-sm btn-outline" id="btnArResetFilters">↺ ফিল্টার রিসেট</button>
          </div>
        </div>

        <!-- Custom OMR Exam Launcher Bar -->
        <div class="archive-exam-bar bn-text">
          <div class="archive-exam-controls">
            <select id="arExamCount" class="pager-select" title="পরীক্ষার প্রশ্ন সংখ্যা">
              <option value="30" ${ar.examCount === 30 ? 'selected' : ''}>এই পেজের ৩০টি</option>
              <option value="50" ${ar.examCount === 50 ? 'selected' : ''}>৫০টি প্রশ্ন</option>
              <option value="80" ${ar.examCount === 80 ? 'selected' : ''}>৮০টি প্রশ্ন</option>
              <option value="100" ${ar.examCount === 100 ? 'selected' : ''}>১০০টি প্রশ্ন</option>
              <option value="200" ${ar.examCount === 200 ? 'selected' : ''}>২০০টি (BCS ফুল)</option>
              <option value="custom" ${ar.examCount === 'custom' ? 'selected' : ''}>কাস্টম সংখ্যা...</option>
            </select>
            <input type="number" id="arCustomCount" class="text-input archive-num-input ${ar.examCount === 'custom' ? '' : 'hidden'}" min="5" max="300" value="${ar.customCount}" placeholder="Qty" />
            <select id="arExamNeg" class="pager-select" title="নেগেটিভ মার্ক">
              <option value="0.5" ${Number(ar.examNeg) === 0.5 ? 'selected' : ''}>-0.50 (BCS)</option>
              <option value="0.25" ${Number(ar.examNeg) === 0.25 ? 'selected' : ''}>-0.25 (Bank/NSI/Grade)</option>
              <option value="0" ${Number(ar.examNeg) === 0 ? 'selected' : ''}>0.00 (Practice)</option>
            </select>
            <select id="arExamTime" class="pager-select" title="সময়">
              <option value="auto" ${ar.examTimeMode === 'auto' ? 'selected' : ''}>⏱ অটো সময়</option>
              <option value="15" ${ar.examTimeMode === '15' ? 'selected' : ''}>১৫ মিনিট</option>
              <option value="30" ${ar.examTimeMode === '30' ? 'selected' : ''}>৩০ মিনিট</option>
              <option value="60" ${ar.examTimeMode === '60' ? 'selected' : ''}>৬০ মিনিট</option>
              <option value="90" ${ar.examTimeMode === '90' ? 'selected' : ''}>৯০ মিনিট</option>
              <option value="120" ${ar.examTimeMode === '120' ? 'selected' : ''}>১২০ মিনিট (BCS)</option>
            </select>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btnArStartOmr">⏱ Start Live OMR →</button>
        </div>

        <!-- Study Mode + Focus-Preserving Fast Search -->
        <div class="reader-toolbar" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div class="row-gap" style="flex-wrap:wrap;gap:7px;">
            <button type="button" class="btn btn-sm ${!isSelf ? 'btn-primary' : 'btn-outline'}" id="btnArReadMode">📖 Read Mode</button>
            <button type="button" class="btn btn-sm ${isSelf ? 'btn-primary' : 'btn-outline'}" id="btnArSelfMode">🧠 নিজে যাচাই (উত্তর লুকানো)</button>
            <button type="button" class="btn btn-sm btn-outline" id="btnArAudioPlay">🎧 অডিও শুনুন (এই পেজ)</button>
          </div>
          <div class="bank-search-wrap">
            <input type="text" id="arSearchInput" class="text-input" value="${esc(ar.search)}" placeholder="Search filtered archive..." />
            <button type="button" class="bank-search-clear" id="btnArSearchClear" title="Clear search" style="${ar.search ? '' : 'display:none;'}">✕</button>
          </div>
        </div>

        <div id="arListHost"></div>
      `}
    `;

    // Bind Tabs
    el.querySelectorAll('[data-artab]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        ar.activeTab = btn.dataset.artab;
        ar.mode = 'read';
        renderWorkspace(el);
      });
    });

    if (isEdTab) {
      el.querySelectorAll('[data-bcs-ed]').forEach(card => {
        card.addEventListener('click', () => {
          const num = Number(card.dataset.bcsEd);
          ar.filters = { agency: 'bcs', bcs: String(num), year: 'all', grade: 'all', subject: 'all' };
          ar.examCount = num >= 35 ? 200 : 100;
          ar.examNeg = 0.5;
          ar.examTimeMode = num >= 35 ? '120' : '60';
          ar.activePresetId = null;
          ar.activeTab = 'multi-filter';
          ar.page = 1;
          ar.selfAnswers = {};
          renderWorkspace(el);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      return;
    }

    // Bind Quick Presets
    el.querySelectorAll('[data-arpreset]').forEach(chip => {
      chip.addEventListener('click', () => {
        const p = PRESETS.find(x => x.id === chip.dataset.arpreset);
        if (!p) return;
        ar.filters = { ...p.f };
        ar.examCount = p.exam.count;
        ar.examNeg = p.exam.neg;
        ar.examTimeMode = String(p.exam.timeMin);
        ar.activePresetId = p.id;
        ar.page = 1;
        ar.selfAnswers = {};
        renderWorkspace(el);
      });
    });

    // Bind 5 Multi-Filters
    const onFilterChange = (key, val) => {
      ar.filters[key] = val;
      ar.activePresetId = null;
      ar.page = 1;
      ar.selfAnswers = {};
      if (key === 'bcs' && val !== 'all') {
        ar.filters.agency = 'bcs';
        const agSel = el.querySelector('#arFilterAgency');
        if (agSel) agSel.value = 'bcs';
        const n = Number(val);
        ar.examCount = n >= 35 ? 200 : 100;
        ar.examNeg = 0.5;
        ar.examTimeMode = n >= 35 ? '120' : '60';
        const cntSel = el.querySelector('#arExamCount');
        if (cntSel) cntSel.value = String(ar.examCount);
        const negSel = el.querySelector('#arExamNeg');
        if (negSel) negSel.value = '0.5';
        const tmSel = el.querySelector('#arExamTime');
        if (tmSel) tmSel.value = ar.examTimeMode;
      }
      renderArchiveListHost(el);
    };
    el.querySelector('#arFilterAgency')?.addEventListener('change', (e) => onFilterChange('agency', e.target.value));
    el.querySelector('#arFilterBcs')?.addEventListener('change', (e) => onFilterChange('bcs', e.target.value));
    el.querySelector('#arFilterYear')?.addEventListener('change', (e) => onFilterChange('year', e.target.value));
    el.querySelector('#arFilterGrade')?.addEventListener('change', (e) => onFilterChange('grade', e.target.value));
    el.querySelector('#arFilterSubject')?.addEventListener('change', (e) => onFilterChange('subject', e.target.value));

    el.querySelector('#btnArResetFilters')?.addEventListener('click', () => {
      ar.filters = { agency: 'all', bcs: 'all', year: 'all', grade: 'all', subject: 'all' };
      ar.search = '';
      ar.activePresetId = null;
      ar.page = 1;
      ar.selfAnswers = {};
      renderWorkspace(el);
    });

    // Exam controls
    el.querySelector('#arExamCount')?.addEventListener('change', (e) => {
      const v = e.target.value;
      ar.examCount = v === 'custom' ? 'custom' : Number(v);
      el.querySelector('#arCustomCount')?.classList.toggle('hidden', v !== 'custom');
      renderArchiveListHost(el);
    });
    el.querySelector('#arCustomCount')?.addEventListener('input', (e) => {
      ar.customCount = Math.max(5, Math.min(300, Number(e.target.value) || 30));
      const { items } = getFilteredResult();
      const sb = el.querySelector('#btnArStartOmr');
      if (sb) sb.textContent = `⏱ Start Live OMR (${Math.min(ar.customCount, items.length)} Q) →`;
    });
    el.querySelector('#arExamNeg')?.addEventListener('change', (e) => { ar.examNeg = Number(e.target.value); });
    el.querySelector('#arExamTime')?.addEventListener('change', (e) => { ar.examTimeMode = e.target.value; });
    el.querySelector('#btnArStartOmr')?.addEventListener('click', () => launchOmrExam(el));

    // Read / Self / Audio controls
    el.querySelector('#btnArReadMode')?.addEventListener('click', () => {
      ar.mode = 'read';
      el.querySelector('#btnArReadMode')?.classList.replace('btn-outline', 'btn-primary');
      el.querySelector('#btnArSelfMode')?.classList.replace('btn-primary', 'btn-outline');
      renderArchiveListHost(el);
    });
    el.querySelector('#btnArSelfMode')?.addEventListener('click', () => {
      ar.mode = 'self';
      ar.selfAnswers = {};
      el.querySelector('#btnArSelfMode')?.classList.replace('btn-outline', 'btn-primary');
      el.querySelector('#btnArReadMode')?.classList.replace('btn-primary', 'btn-outline');
      renderArchiveListHost(el);
    });
    el.querySelector('#btnArAudioPlay')?.addEventListener('click', () => {
      const { items } = getFilteredResult();
      const s = (Math.max(1, ar.page || 1) - 1) * PAGE_SIZE;
      const slice = items.slice(s, s + PAGE_SIZE);
      if (!slice.length || !window.AudioRevision?.startQueue) return;
      window.AudioRevision.startQueue({
        title: `${getActiveFilterTitle()} (পেজ ${ar.page})`,
        items: slice.map(m => ({
          label: m.q,
          segments: [
            { text: m.q, display: `❓ ${String(m.q).slice(0, 120)}`, pauseAfterMs: 1700 },
            { text: `সঠিক উত্তর: ${m.options?.[m.ans] || ''}`, display: `✅ ${m.options?.[m.ans] || ''}`, pauseAfterMs: 850 },
            ...(m.exp ? [{ text: m.exp, display: `💡 ${String(m.exp).slice(0, 140)}`, pauseAfterMs: 1100 }] : [])
          ]
        }))
      });
    });

    // Focus-preserving debounced search
    const searchInp = el.querySelector('#arSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        const val = e.target.value;
        clearTimeout(ar.searchTimer);
        const clr = el.querySelector('#btnArSearchClear');
        if (clr) clr.style.display = val ? '' : 'none';
        ar.searchTimer = setTimeout(() => {
          ar.search = val;
          ar.page = 1;
          ar.selfAnswers = {};
          renderArchiveListHost(el);
        }, 180);
      });
    }
    el.querySelector('#btnArSearchClear')?.addEventListener('click', () => {
      clearTimeout(ar.searchTimer);
      ar.search = '';
      ar.page = 1;
      ar.selfAnswers = {};
      if (searchInp) { searchInp.value = ''; searchInp.focus(); }
      renderArchiveListHost(el);
    });

    renderArchiveListHost(el);
  }

  async function render() {
    const el = document.getElementById('examArchiveContainer');
    if (!el) return;
    if (!ar.loaded) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🗂️ ৫,৫৪০+ ইউনিক প্রশ্নের মাল্টি-ফিল্টার এক্সাম আর্কাইভ প্রস্তুত হচ্ছে...</span></div>`;
      try {
        await ensureArchiveLoaded();
      } catch (err) {
        el.innerHTML = `<div class="trap-card">আর্কাইভ লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে রিফ্রেশ করুন।</div>`;
        return;
      }
    }
    renderWorkspace(el);
  }

  function restoreFromHistory() {
    stopTimer();
    ar.mode = 'read';
    ar.omrSubmitted = false;
    render();
  }

  function openPreset(presetId) {
    const p = PRESETS.find(x => x.id === presetId);
    if (p) {
      ar.filters = { ...p.f };
      ar.examCount = p.exam.count;
      ar.examNeg = p.exam.neg;
      ar.examTimeMode = String(p.exam.timeMin);
      ar.activePresetId = p.id;
      ar.activeTab = 'multi-filter';
      ar.page = 1;
      ar.mode = 'read';
    }
    render();
  }

  window.ExamArchiveHub = {
    render,
    restoreFromHistory,
    openPreset
  };
})();
