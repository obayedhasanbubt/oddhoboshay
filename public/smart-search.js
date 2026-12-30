// অধ্যবসায় — Smart Universal Search, Instant Unlimited Live Dictionary (EN <-> BN),
// Latin/Greek Origin (Etymology), Bangla Meanings for Every Synonym & Antonym,
// Voice Search, Spelling Auto-Suggest, Ctrl+K & 40x Lighter Pre-Built Search Index

(function () {
  const RECENT_KEY = 'bcs_hub_recent_searches_v1';
  const LIVE_CACHE_KEY = 'bcs_hub_live_dict_cache_v2';
  const ASSET_VER = '20261229v69';

  // 1. Clean URL immediately: capture ?ref=... then strip ?v=... / ?ref=... so address bar stays spotless!
  (function cleanAddressBar() {
    try {
      const url = new URL(window.location.href);
      let changed = false;
      if (url.searchParams.has('ref')) {
        const refCode = String(url.searchParams.get('ref') || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
        if (refCode.length >= 4) localStorage.setItem('oddhoboshay_pending_ref', refCode);
        url.searchParams.delete('ref');
        changed = true;
      }
      if (url.searchParams.has('v')) {
        url.searchParams.delete('v');
        changed = true;
      }
      if (changed) {
        const cleanSearch = url.searchParams.toString();
        const nextUrl = url.pathname + (cleanSearch ? '?' + cleanSearch : '') + url.hash;
        appHistory.replaceState(null, '', nextUrl);
      }
    } catch {}
  })();

  // Built-in 85+ high-yield Latin & Greek Etymology/Root detector (used when API omits origin)
  const ETYMOLOGY_ROOTS = [
    { re: /cracy$|crat$/i, origin: 'Greek', root: 'kratos / -cracy', meaning: 'শাসনব্যবস্থা / ক্ষমতা (rule, power)' },
    { re: /archy$|arch/i, origin: 'Greek', root: 'arkhē / -archy', meaning: 'নেতৃত্ব বা শাসন (rule, chief)' },
    { re: /phobia$|phob/i, origin: 'Greek', root: 'phobos', meaning: 'অহেতুক ভয় (fear)' },
    { re: /phile$|phil/i, origin: 'Greek', root: 'philos', meaning: 'ভালোবাসা বা অনুরাগ (love)' },
    { re: /logy$|logis/i, origin: 'Greek', root: 'logos', meaning: 'বিদ্যা, বিজ্ঞান বা অধ্যয়ন (study, word)' },
    { re: /pathy$|path/i, origin: 'Greek', root: 'pathos', meaning: 'অনুভূতি, কষ্ট বা রোগ (feeling, suffering)' },
    { re: /morph/i, origin: 'Greek', root: 'morphē', meaning: 'আকৃতি বা রূপ (form, shape)' },
    { re: /chron/i, origin: 'Greek', root: 'khronos', meaning: 'সময় (time)' },
    { re: /psych/i, origin: 'Greek', root: 'psykhē', meaning: 'মন বা আত্মা (mind, soul)' },
    { re: /bio/i, origin: 'Greek', root: 'bios', meaning: 'জীবন (life)' },
    { re: /^geo/i, origin: 'Greek', root: 'gē / geo-', meaning: 'পৃথিবী বা ভূমি (earth)' },
    { re: /graph|gram/i, origin: 'Greek', root: 'graphē / gramma', meaning: 'লেখা বা চিত্রাঙ্কন (write, record)' },
    { re: /scope/i, origin: 'Greek', root: 'skopein', meaning: 'দেখা বা পর্যবেক্ষণ (look, examine)' },
    { re: /meter$|metr/i, origin: 'Greek', root: 'metron', meaning: 'পরিমাপ (measure)' },
    { re: /phon/i, origin: 'Greek', root: 'phōnē', meaning: 'ধ্বনি বা শব্দ (sound, voice)' },
    { re: /poly/i, origin: 'Greek', root: 'polys', meaning: 'বহু বা অনেক (many)' },
    { re: /^mono/i, origin: 'Greek', root: 'monos', meaning: 'এক বা একক (single, one)' },
    { re: /^hyper/i, origin: 'Greek', root: 'hyper', meaning: 'অতিরিক্ত (over, excessive)' },
    { re: /^hypo/i, origin: 'Greek', root: 'hypo', meaning: 'নিচে বা কম (under, below)' },
    { re: /^anti/i, origin: 'Greek', root: 'anti-', meaning: 'বিরোধী বা বিপরীত (against)' },
    { re: /^auto/i, origin: 'Greek', root: 'autos', meaning: 'স্বয়ংক্রিয় বা নিজ (self)' },
    { re: /^tele/i, origin: 'Greek', root: 'tēle', meaning: 'দূরবর্তী (far, distant)' },
    { re: /^micro/i, origin: 'Greek', root: 'mikros', meaning: 'অতি ক্ষুদ্র (small)' },
    { re: /^macro/i, origin: 'Greek', root: 'makros', meaning: 'বৃহৎ (large)' },
    { re: /dem(o|ic)/i, origin: 'Greek', root: 'dēmos', meaning: 'জনগণ (people)' },
    { re: /theo|theis/i, origin: 'Greek', root: 'theos', meaning: 'ঈশ্বর (god)' },
    { re: /anthrop/i, origin: 'Greek', root: 'anthrōpos', meaning: 'মানুষ (human)' },
    { re: /pragma|pragm/i, origin: 'Greek', root: 'pragma', meaning: 'কাজ বা বাস্তব প্রয়োগ (deed, practical affair)' },
    { re: /syn|sym/i, origin: 'Greek', root: 'syn-', meaning: 'একত্রে বা সমন্বয়ে (together)' },
    { re: /pan/i, origin: 'Greek', root: 'pan-', meaning: 'সর্বব্যাপী বা সকল (all)' },
    { re: /eu/i, origin: 'Greek', root: 'eu-', meaning: 'ভালো বা মঙ্গলজনক (good, well)' },
    { re: /^dys/i, origin: 'Greek', root: 'dys-', meaning: 'কষ্টকর বা খারাপ (bad, difficult)' },
    { re: /neo/i, origin: 'Greek', root: 'neos', meaning: 'নতুন বা আধুনিক (new)' },
    { re: /ortho/i, origin: 'Greek', root: 'orthos', meaning: 'সঠিক বা সোজা (straight, correct)' },
    { re: /pseudo/i, origin: 'Greek', root: 'pseudēs', meaning: 'ছদ্ম বা ভুয়া (false)' },
    { re: /meta/i, origin: 'Greek', root: 'meta-', meaning: 'পরিবর্তন বা ঊর্ধ্বে (beyond, change)' },
    { re: /gen(e|ic|sis)/i, origin: 'Greek/Latin', root: 'genesis / genus', meaning: 'উৎপত্তি বা জন্ম (birth, origin)' },
    { re: /therm/i, origin: 'Greek', root: 'thermē', meaning: 'তাপ (heat)' },
    { re: /hydro/i, origin: 'Greek', root: 'hydōr', meaning: 'পানি (water)' },
    { re: /dyn/i, origin: 'Greek', root: 'dynamis', meaning: 'শক্তি বা বল (power, force)' },
    { re: /bene/i, origin: 'Latin', root: 'bene', meaning: 'ভালো বা কল্যাণকর (good, well)' },
    { re: /mal(e|i|a)/i, origin: 'Latin', root: 'malus', meaning: 'মন্দ বা ক্ষতিকর (bad, evil)' },
    { re: /omni/i, origin: 'Latin', root: 'omnis', meaning: 'সর্ব বা সবকিছু (all, every)' },
    { re: /cred/i, origin: 'Latin', root: 'credere', meaning: 'বিশ্বাস করা (believe, trust)' },
    { re: /dict/i, origin: 'Latin', root: 'dicere', meaning: 'বলা বা ঘোষণা (say, speak)' },
    { re: /scrib|script/i, origin: 'Latin', root: 'scribere', meaning: 'লেখা (write)' },
    { re: /spect/i, origin: 'Latin', root: 'specere', meaning: 'দেখা বা লক্ষ্য করা (look, see)' },
    { re: /port/i, origin: 'Latin', root: 'portare', meaning: 'বহন করা (carry)' },
    { re: /duct|duc/i, origin: 'Latin', root: 'ducere', meaning: 'পরিচালনা করা বা নেওয়া (lead)' },
    { re: /mit|miss/i, origin: 'Latin', root: 'mittere', meaning: 'পাঠানো (send)' },
    { re: /fer/i, origin: 'Latin', root: 'ferre', meaning: 'ধারণ বা বহন করা (bear, carry)' },
    { re: /ject/i, origin: 'Latin', root: 'jacere', meaning: 'নিক্ষেপ করা (throw)' },
    { re: /rupt/i, origin: 'Latin', root: 'rumpere', meaning: 'ভাঙা বা বিচ্ছিন্ন (break, burst)' },
    { re: /struct/i, origin: 'Latin', root: 'struere', meaning: 'নির্মাণ করা (build)' },
    { re: /tract/i, origin: 'Latin', root: 'trahere', meaning: 'টানা বা আকর্ষণ (pull, draw)' },
    { re: /vert|vers/i, origin: 'Latin', root: 'vertere', meaning: 'ঘোরানো বা পরিবর্তন (turn)' },
    { re: /vid|vis/i, origin: 'Latin', root: 'videre', meaning: 'দেখা বা দৃষ্টি (see)' },
    { re: /aud(i|it)/i, origin: 'Latin', root: 'audire', meaning: 'শোনা (hear)' },
    { re: /loc|loqu/i, origin: 'Latin', root: 'loqui', meaning: 'কথা বলা (speak)' },
    { re: /viv|vit/i, origin: 'Latin', root: 'vivere / vita', meaning: 'জীবন বা প্রাণবন্ত (live, life)' },
    { re: /mort/i, origin: 'Latin', root: 'mors', meaning: 'মৃত্যু (death)' },
    { re: /luc|lum/i, origin: 'Latin', root: 'lux / lumen', meaning: 'আলো বা স্বচ্ছতা (light)' },
    { re: /magn/i, origin: 'Latin', root: 'magnus', meaning: 'মহান বা বিশাল (great, large)' },
    { re: /min(i|u)/i, origin: 'Latin', root: 'minus', meaning: 'ক্ষুদ্র বা কম (small, less)' },
    { re: /multi/i, origin: 'Latin', root: 'multus', meaning: 'অনেক বা বহু (many)' },
    { re: /equi|equa/i, origin: 'Latin', root: 'aequus', meaning: 'সমান বা নিরপেক্ষ (equal, fair)' },
    { re: /jur|jud|just/i, origin: 'Latin', root: 'jus / judex', meaning: 'আইন বা ন্যায়বিচার (law, justice)' },
    { re: /leg(al|is|it)/i, origin: 'Latin', root: 'lex / legis', meaning: 'আইন (law)' },
    { re: /pac|pea/i, origin: 'Latin', root: 'pax', meaning: 'শান্তি (peace)' },
    { re: /bell(i|o)/i, origin: 'Latin', root: 'bellum', meaning: 'যুদ্ধ (war)' },
    { re: /amor|amic/i, origin: 'Latin', root: 'amor / amicus', meaning: 'প্রেম বা বন্ধুত্ব (love, friend)' },
    { re: /vor(e|ous)/i, origin: 'Latin', root: 'vorare', meaning: 'ভক্ষণ করা (eat, devour)' },
    { re: /cide$/i, origin: 'Latin', root: '-cida / caedere', meaning: 'হত্যা বা ধ্বংস (kill, cut)' },
    { re: /amelior|melior/i, origin: 'Latin', root: 'melior', meaning: 'উন্নততর (better)' },
    { re: /acer|acri|acut/i, origin: 'Latin', root: 'acer / acutus', meaning: 'তীক্ষ্ণ বা কটু (sharp, bitter)' },
    { re: /ambul/i, origin: 'Latin', root: 'ambulare', meaning: 'হাঁটা (walk)' },
    { re: /anim/i, origin: 'Latin', root: 'anima / animus', meaning: 'প্রাণ, মন বা চেতনা (spirit, mind)' },
    { re: /corp/i, origin: 'Latin', root: 'corpus', meaning: 'দেহ বা সংস্থা (body)' },
    { re: /temp/i, origin: 'Latin', root: 'tempus', meaning: 'সময় বা কাল (time)' },
    { re: /ter(r)/i, origin: 'Latin', root: 'terra', meaning: 'ভূমি বা পৃথিবী (earth, land)' },
    { re: /vac/i, origin: 'Latin', root: 'vacuus', meaning: 'শূন্য বা খালি (empty)' },
    { re: /ver(i|a)/i, origin: 'Latin', root: 'verus', meaning: 'সত্য (true)' },
    { re: /trans/i, origin: 'Latin', root: 'trans-', meaning: 'অপর পাশে বা স্থানান্তর (across, beyond)' },
    { re: /sub/i, origin: 'Latin', root: 'sub-', meaning: 'নিচে বা অধীনে (under)' },
    { re: /pre/i, origin: 'Latin', root: 'prae-', meaning: 'পূর্বে বা আগে (before)' },
    { re: /post/i, origin: 'Latin', root: 'post-', meaning: 'পরে (after)' },
    { re: /inter/i, origin: 'Latin', root: 'inter-', meaning: 'মধ্যে বা পরস্পর (between)' },
    { re: /contra|counter/i, origin: 'Latin', root: 'contra-', meaning: 'বিপরীত বা বিরুদ্ধে (against)' },
    { re: /bureau/i, origin: 'French/Greek', root: 'bureau + kratos', meaning: 'দপ্তর/আমলা ও শাসন (desk/office + rule)' },
    { re: /exacerb/i, origin: 'Latin', root: 'ex- + acerbus', meaning: 'আরও তীব্র বা কটু করা (sharply worsen)' }
  ];

  const PAGE_SHORTCUTS = [
    { view: 'career-guide', label: '🏛️ Govt Job & BCS Career Guide', desc: '২৬টি BCS ক্যাডার, ৩৬টি প্রতিষ্ঠান ও ৯ম পে-স্কেল ২০২৬ ক্যালকুলেটর', kw: 'bcs career guide salary pay scale 2026 cadre pgcb breb desco nesco petrobangla bank bima judge acc nsi dgfi dncrp বেতন পেনশন ক্যাডার' },
    { view: 'viva-hub', label: '🎤 Viva Experience Hub', desc: '৬টি বোর্ডের ২০টি সম্ভাব্য ভাইভা সেশন ও Mock Drill', kw: 'viva interview bcs nsi bjs judge bpsc iba bank power ভাইভা' },
    { view: 'written-archive', label: '✍️ Written Exam Archive', desc: 'BCS ৩৪তম–৪৬তম ও স্পেশাল ট্র্যাকের ১০৬টি লিখিত সমাধান', kw: 'written archive 34th 35th 36th 37th 38th 40th 41st 43rd 44th 45th 46th লিখিত' },
    { view: 'higher-study', label: '🎓 MSc / MBA Admission Hub', desc: 'BUET IICT MSc, DU EMBA, DU IIT/ICT, DU InfoSec, MIST/BUP ও JU MSc CSE প্রশ্নব্যাংক', kw: 'buet iict msc cse infosec du emba iba fbs du ict mit mist bup ju jahangirnagar pmscs admission higher study ভর্তি' },
    { view: 'exam-archive', label: '🗂️ BCS 10th–50th & Multi-Filter Exam Archive', desc: '১০ম–৫০তম বিসিএস, NSI, ব্যাংক, সাল (২০২০–২০২৬) ও ৯ম/১৬তম গ্রেড মাল্টি-ফিল্টার OMR এক্সাম', kw: 'bcs 10th 35th 40th 43rd 44th 45th 46th 50th archive multi filter year 2020 2023 2024 grade 9th 16th nsi bank omr বিসিএস আর্কাইভ গ্রেড সাল' },
    { view: 'pdf-vault', label: '📄 Personal PDF-to-Exam Vault', desc: 'নিজের PDF বা নোট আপলোড করে প্রশ্ন যাচাই, রিডিং ও কাস্টম OMR এক্সাম দিন (১০০% প্রাইভেট)', kw: 'pdf upload exam vault personal note parser ocr mcq pdfjs পিডিএফ আপলোড এক্সাম ভল্ট' },
    { view: 'typing-office', label: '⌨️ Live Typing Lab & MS Office Academy', desc: 'English, বাংলা Avro/Bijoy টাইপিং + ৬০ সে. Shortcut Game + Excel ৩০, Word ১৫, PowerPoint ১০ লেসন', kw: 'typing avro bijoy bangla english wpm excel word powerpoint ms office shortcut computer operator steno টাইপিং অভ্র বিজয় এক্সেল ওয়ার্ড পাওয়ারপয়েন্ট' },
    { view: 'ielts-hub', label: '🌍 IELTS Complete Hub (Band 9)', desc: '৬টি ফুল সিরিজ — Reading, Listening Audio, Writing Rubric, Speaking Cue Card ও ৩২৬টি Band-9 Vocab', kw: 'ielts academic general reading listening writing speaking cue card viva band 9 vocabulary cambridge আইইএলটিএস' },
    { view: 'flashcards', label: '🃏 3D Flashcards & 60s Drill', desc: 'সংবিধান, সূত্র, ভোকাবুলারি ও ভুল প্রশ্নের ফ্ল্যাশকার্ড', kw: 'flashcard drill game rapid fire sprint কার্ড' },
    { view: 'custom-exam', label: '🎯 Custom Model Test', desc: 'নিজের মতো সাবজেক্ট ও OMR Sheet নির্বাচন করে পরীক্ষা দিন', kw: 'exam test model omr custom পরীক্ষা' },
    { view: 'job-solution', label: '💼 Job Solution Banks', desc: '৮,৭০১টি যাচাইকৃত প্রশ্ন — ৬টি আলাদা দ্রুত ব্যাংক', kw: 'job solution bank mcq question ব্যাংক প্রশ্ন' },
    { view: 'profile', label: '👤 My Profile & Stats', desc: 'পারফরম্যান্স অ্যানালাইসিস, XP র‍্যাংক, স্ট্রিক ও সনদ', kw: 'profile stats xp rank certificate referral প্রোফাইল' }
  ];

  const sState = {
    searchIndex: null,
    indexingPromise: null,
    mcqBundleCache: {},
    liveCache: loadLiveCache(),
    recent: loadRecent(),
    debounceTimer: null,
    dropdownOpen: false,
    searchSeq: 0,
    voiceActive: false
  };

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadLiveCache() {
    try { return JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || '{}'); } catch { return {}; }
  }
  function saveLiveCache() {
    try {
      const entries = Object.entries(sState.liveCache);
      if (entries.length > 100) {
        sState.liveCache = Object.fromEntries(entries.slice(-80));
      }
      localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(sState.liveCache));
    } catch {}
  }

  function loadRecent() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').slice(0, 6); } catch { return []; }
  }
  function pushRecent(term) {
    const clean = String(term || '').trim();
    if (clean.length < 2) return;
    sState.recent = [clean, ...sState.recent.filter(x => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(sState.recent)); } catch {}
  }

  function isBanglaText(str) {
    return /[\u0980-\u09FF]/.test(String(str || ''));
  }

  function speakText(word) {
    if (window.BCSApp?.speakWord) {
      window.BCSApp.speakWord(word);
      return;
    }
    if (!word || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-GB';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  }

  function detectWordOrigin(word, apiOrigin = '') {
    const cleanApi = String(apiOrigin || '').trim();
    if (cleanApi) return cleanApi;
    const w = String(word || '').trim().toLowerCase();
    if (!w || w.length < 4 || isBanglaText(w)) return '';
    for (const r of ETYMOLOGY_ROOTS) {
      if (r.re.test(w)) {
        return `${r.origin} উৎস ("${r.root}") — ${r.meaning}`;
      }
    }
    return '';
  }

  // ==================== FREE TRANSLATE & BATCH BANGLA ENRICHMENT ====================
  async function googleTranslate(text, sl, tl) {
    if (!text) return '';
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      if (!res.ok) return '';
      const data = await res.json();
      return (data?.[0] || []).map(x => x[0]).join('').trim();
    } catch { return ''; }
  }

  // Translate an array of English words into Bangla in ONE single fast HTTP call!
  async function batchTranslateToBangla(words) {
    const clean = [...new Set((words || []).map(w => String(w || '').trim()).filter(Boolean))];
    if (!clean.length) return {};
    const joined = clean.join('\n');
    const translated = await googleTranslate(joined, 'en', 'bn');
    const map = {};
    if (!translated) return map;
    const lines = translated.split(/\r?\n/).map(x => x.trim());
    clean.forEach((w, i) => {
      const bn = lines[i] || '';
      if (bn && bn.toLowerCase() !== w.toLowerCase()) {
        map[w.toLowerCase()] = bn;
      }
    });
    return map;
  }

  async function fetchDatamuse(param, word, max = 8) {
    try {
      const res = await fetch(`https://api.datamuse.com/words?${param}=${encodeURIComponent(word)}&max=${max}`);
      if (!res.ok) return [];
      const arr = await res.json();
      return Array.isArray(arr) ? arr.map(x => x.word).filter(Boolean) : [];
    } catch { return []; }
  }

  async function fetchSpellingSuggestions(word) {
    const out = [];
    const lower = String(word || '').toLowerCase().trim();
    const spBank = window.BCSApp?.getState?.()?.spellingBank || [];
    for (const item of spBank) {
      const wrongs = (item.wrong || []).map(w => w.toLowerCase());
      if (wrongs.includes(lower) || item.correct.toLowerCase() === lower) {
        out.push({ word: item.correct, note: `${item.bn} • ${item.trick}`, fromBcs: true });
      }
    }
    try {
      const res = await fetch(`https://api.datamuse.com/sug?s=${encodeURIComponent(lower)}&max=5`);
      if (res.ok) {
        const arr = await res.json();
        (arr || []).forEach(x => {
          if (x.word && x.word.toLowerCase() !== lower && !out.some(o => o.word.toLowerCase() === x.word.toLowerCase())) {
            out.push({ word: x.word, note: '', fromBcs: false });
          }
        });
      }
    } catch {}
    return out.slice(0, 5);
  }

  async function lookupUnlimitedWord(rawQuery) {
    const clean = String(rawQuery || '').trim();
    if (!clean) return null;
    const cacheKey = clean.toLowerCase();
    if (sState.liveCache[cacheKey]) return sState.liveCache[cacheKey];

    const appState = window.BCSApp?.getState?.();
    const localDict = appState?.dictionary || {};

    let targetEn = clean.toLowerCase();
    let originalBn = '';
    if (isBanglaText(clean)) {
      originalBn = clean;
      const enTr = await googleTranslate(clean, 'bn', 'en');
      if (!enTr) {
        return {
          word: clean, bn: clean, en: 'ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।',
          pos: 'word', origin: '', synonyms: [], antonyms: [], synBnMap: {}, antBnMap: {}, suggestions: [], bcsRef: 'Live'
        };
      }
      targetEn = enTr.replace(/^(to |a |an |the )/i, '').trim().toLowerCase();
    }

    const singleToken = targetEn.split(/\s+/)[0].replace(/[^a-zA-Z'-]/g, '');
    const lookupKey = singleToken || targetEn;

    // Start from local curated dictionary if available, then enrich with Origin & Bangla Syn/Ant meanings!
    const localHit = localDict[targetEn] || localDict[lookupKey] || null;

    const [dictRes, synList, antList, bnMeaning] = await Promise.all([
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lookupKey)}`)
        .then(r => (r.ok ? r.json() : null))
        .catch(() => null),
      fetchDatamuse('rel_syn', lookupKey, 8),
      fetchDatamuse('rel_ant', lookupKey, 6),
      localHit ? Promise.resolve(originalBn ? `${originalBn} / ${localHit.bn}` : localHit.bn)
        : (originalBn ? Promise.resolve(originalBn) : googleTranslate(clean, 'en', 'bn'))
    ]);

    let pos = localHit?.pos || 'word';
    let phonetic = localHit?.uccharon || '';
    let definition = localHit?.en || '';
    let example = localHit?.example || '';
    let apiOrigin = '';
    let dictSyns = [...(localHit?.synonyms || [])];
    let dictAnts = [...(localHit?.antonyms || [])];
    let foundInDict = Boolean(localHit);

    if (Array.isArray(dictRes) && dictRes[0]) {
      foundInDict = true;
      const entry = dictRes[0];
      if (!phonetic) phonetic = entry.phonetic || (entry.phonetics || []).find(p => p.text)?.text || '';
      if (entry.origin) apiOrigin = String(entry.origin).trim();
      const meaning = entry.meanings?.[0];
      if (meaning) {
        if (!localHit) pos = meaning.partOfSpeech || 'word';
        const defObj = meaning.definitions?.[0];
        if (!definition) definition = defObj?.definition || '';
        if (!example) example = defObj?.example || (meaning.definitions || []).find(d => d.example)?.example || '';
        (entry.meanings || []).forEach(m => {
          (m.synonyms || []).forEach(s => dictSyns.push(s));
          (m.antonyms || []).forEach(a => dictAnts.push(a));
          (m.definitions || []).forEach(d => {
            (d.synonyms || []).forEach(s => dictSyns.push(s));
            (d.antonyms || []).forEach(a => dictAnts.push(a));
          });
        });
      }
    }

    const mergedSyns = [...new Set([...dictSyns, ...synList])].slice(0, 8);
    const mergedAnts = [...new Set([...dictAnts, ...antList])].slice(0, 6);

    // Parallel batch Bangla translation for ALL synonyms + antonyms + API origin!
    const [synAntBnMap, originBn] = await Promise.all([
      batchTranslateToBangla([...mergedSyns, ...mergedAnts]),
      apiOrigin ? googleTranslate(apiOrigin, 'en', 'bn') : Promise.resolve('')
    ]);

    const finalOrigin = apiOrigin
      ? (originBn ? `${apiOrigin} — (${originBn})` : apiOrigin)
      : detectWordOrigin(lookupKey);

    let suggestions = [];
    if (!foundInDict && !isBanglaText(clean)) {
      suggestions = await fetchSpellingSuggestions(lookupKey);
    }

    let finalBn = bnMeaning || '';
    if (!foundInDict && !finalBn && suggestions.length > 0) {
      finalBn = 'বানানটি সম্ভবত ভুল — নিচের সঠিক বানানগুলোতে ক্লিক করুন!';
    }

    const result = {
      word: localHit ? localHit.word : (foundInDict ? (dictRes?.[0]?.word || targetEn) : targetEn),
      uccharon: phonetic,
      pos,
      bn: finalBn || 'বাংলা অর্থ পাওয়া যায়নি',
      en: definition || (originalBn ? `English equivalent of "${originalBn}"` : 'Live translation & thesaurus match.'),
      origin: finalOrigin,
      synonyms: mergedSyns,
      antonyms: mergedAnts,
      synBnMap: synAntBnMap,
      example,
      bcsRef: localHit?.bcsRef || (foundInDict ? 'Live Dictionary + Datamuse' : 'Live Translate & Spell Check'),
      suggestions,
      foundInDict
    };

    if (foundInDict || mergedSyns.length > 0 || (finalBn && finalBn.toLowerCase() !== clean.toLowerCase())) {
      sState.liveCache[cacheKey] = result;
      saveLiveCache();
    }
    return result;
  }

  function renderPillWithBn(word, bnMap, cls) {
    const bn = bnMap?.[String(word || '').toLowerCase()] || '';
    return `<button type="button" class="${cls} btn-ld-jump" data-jump="${esc(word)}" style="border:none;cursor:pointer;">${esc(word)}${bn ? ` <small class="dict-pill-bn">(${esc(bn)})</small>` : ''}</button>`;
  }

  function renderLiveDictCardHtml(entry, containerPrefix = 'ss') {
    if (!entry) return '';
    const savedList = window.BCSApp?.getState?.()?.userState?.vocabBank || [];
    const isSaved = savedList.some(v => v.word.toLowerCase() === entry.word.toLowerCase());
    const bnMap = entry.synBnMap || {};

    return `
      <div class="live-dict-card">
        <div class="live-dict-top">
          <div>
            <span class="live-dict-word">${esc(entry.word)}</span>
            <span class="vocab-pos">${esc(entry.pos || 'word')}</span>
            <button type="button" class="speak-btn btn-ld-speak" data-speak="${esc(entry.word)}" title="Listen pronunciation">🔊 Listen</button>
          </div>
          <span class="bcs-ref-pill">🌐 ${esc(entry.bcsRef || 'Live Dictionary')}</span>
        </div>

        ${entry.uccharon ? `<div class="uccharon-line">উচ্চারণ / Phonetic: <strong>${esc(entry.uccharon)}</strong></div>` : ''}
        <div class="vocab-bn" style="font-size:17px;margin:5px 0;">বাংলা অর্থ: ${esc(entry.bn)}</div>
        <div class="vocab-en">${esc(entry.en)}</div>

        ${entry.origin ? `
          <div class="dict-origin-box bn-text">
            <strong>🏛️ উৎস / Etymology:</strong> ${esc(entry.origin)}
          </div>
        ` : ''}

        ${entry.synonyms?.length ? `
          <div class="dict-synant-row">
            <strong class="small">Synonyms (সমার্থক):</strong>
            <div class="dict-pill-list">${entry.synonyms.map(s => renderPillWithBn(s, bnMap, 'syn-pill')).join('')}</div>
          </div>
        ` : ''}

        ${entry.antonyms?.length ? `
          <div class="dict-synant-row">
            <strong class="small">Antonyms (বিপরীতার্থক):</strong>
            <div class="dict-pill-list">${entry.antonyms.map(a => renderPillWithBn(a, bnMap, 'ant-pill')).join('')}</div>
          </div>
        ` : ''}

        ${entry.example ? `<div class="vocab-example" style="margin-top:7px;">“${esc(entry.example)}”</div>` : ''}

        ${entry.suggestions?.length ? `
          <div class="spell-suggest-box">
            <strong>💡 Did you mean?</strong>
            <div class="row-gap" style="margin-top:6px;">
              ${entry.suggestions.map(sg => `
                <button type="button" class="chip btn-ld-jump" data-jump="${esc(sg.word)}">
                  ${sg.fromBcs ? '✅ ' : ''}${esc(sg.word)}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="row-gap" style="margin-top:10px;justify-content:space-between;">
          <button type="button" class="btn btn-sm ${isSaved ? 'btn-outline' : 'btn-primary'} btn-ld-save" data-prefix="${containerPrefix}">
            ${isSaved ? '✓ Saved in Word Bank' : '⭐ + Save to My Word Bank'}
          </button>
          <span class="small muted">যেকোনো Synonym/Antonym-এ ক্লিক করলেই তার অর্থ দেখাবে!</span>
        </div>
      </div>
    `;
  }

  function wireLiveDictCardEvents(rootEl, entry, onJumpWord) {
    rootEl.querySelectorAll('.btn-ld-speak').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakText(btn.dataset.speak);
      });
    });
    rootEl.querySelectorAll('.btn-ld-jump').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof onJumpWord === 'function') onJumpWord(btn.dataset.jump);
      });
    });
    rootEl.querySelectorAll('.btn-ld-save').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (window.BCSApp?.saveVocabEntry) {
          await window.BCSApp.saveVocabEntry({
            word: entry.word,
            uccharon: entry.uccharon || '',
            pos: entry.pos || 'word',
            bn: entry.bn || '',
            en: entry.en || '',
            synonyms: entry.synonyms || [],
            antonyms: entry.antonyms || [],
            bcsRef: entry.bcsRef || 'Live Dictionary',
            example: entry.example || ''
          });
          btn.textContent = '✓ Saved in Word Bank';
          btn.classList.remove('btn-primary');
          btn.classList.add('btn-outline');
        }
      });
    });
  }

  // ==================== ULTRA-LIGHT PRE-BUILT SEARCH INDEX (40x smaller!) ====================
  async function ensureSiteIndex() {
    if (sState.searchIndex) return sState.searchIndex;
    if (sState.indexingPromise) return sState.indexingPromise;

    sState.indexingPromise = (async () => {
      try {
        const res = await fetch(`/data/study/search-index.json?v=${ASSET_VER}`);
        const data = await res.json();
        sState.searchIndex = {
          chapters: (data.chapters || []).map(c => ({
            ...c,
            blob: `${c.sname} ${c.title} ${c.kw || ''}`.toLowerCase()
          })),
          mcqs: (data.mcqs || []).map(m => ({
            ...m,
            blob: `${m.q} ${m.ao || ''} ${m.tag || ''} ${m.sname || ''}`.toLowerCase()
          }))
        };
        return sState.searchIndex;
      } catch {
        return { chapters: [], mcqs: [] };
      }
    })();
    return sState.indexingPromise;
  }

  // Lazily fetch ONLY the single subject's compact MCQ file when user clicks a matched MCQ
  async function openMcqQuickModalFromIndex(liteMcq) {
    const modal = document.getElementById('examReviewModal');
    const body = document.getElementById('examReviewBody');
    if (!modal || !body || !liteMcq) return;
    modal.classList.remove('hidden');
    body.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>সম্পূর্ণ ব্যাখ্যা প্রস্তুত হচ্ছে...</span></div>`;

    try {
      let bundle = sState.mcqBundleCache[liteMcq.sid];
      if (!bundle) {
        const res = await fetch(`/data/study/mcqs/${liteMcq.sid}.json?v=${ASSET_VER}`);
        bundle = await res.json();
        sState.mcqBundleCache[liteMcq.sid] = bundle;
      }
      const topic = (bundle.topics || []).find(t => Number(t.tidx) === Number(liteMcq.tidx)) || bundle.topics?.[0];
      const fullQ = (topic?.mcqs || []).find(m => m.q === liteMcq.q) || null;
      if (fullQ) {
        openMcqQuickModal({
          ...fullQ,
          bankName: liteMcq.sname,
          src: { sid: liteMcq.sid, sname: liteMcq.sname, tidx: liteMcq.tidx, ttitle: topic?.title || '' }
        });
        return;
      }
    } catch {}

    // Safe fallback if bundle fetch fails offline
    openMcqQuickModal({
      q: liteMcq.q,
      options: [liteMcq.ao || '—'],
      ans: 0,
      exp: '',
      bankName: liteMcq.sname,
      src: { sid: liteMcq.sid, sname: liteMcq.sname, tidx: liteMcq.tidx, ttitle: '' }
    });
  }

  // ==================== UNIVERSAL SEARCH DROPDOWN UI ====================
  function openMcqQuickModal(qObj) {
    const modal = document.getElementById('examReviewModal');
    const body = document.getElementById('examReviewBody');
    if (!modal || !body) return;
    const letters = ['A', 'B', 'C', 'D'];
    modal.classList.remove('hidden');
    body.innerHTML = `
      <div class="mcq-card" style="margin:0;">
        <div class="card-meta-top">
          <span class="bcs-tag">${esc(qObj.bankName || qObj.tag || 'Verified MCQ')}</span>
          <span class="small muted">✓ Instant Search Result</span>
        </div>
        <div class="mcq-question">${esc(qObj.q)}</div>
        <div class="mcq-options">
          ${(qObj.options || []).map((opt, oi) => `
            <div class="mcq-opt ${oi === qObj.ans ? 'is-correct' : ''}" style="cursor:default;">
              <strong>${letters[oi]}.</strong> ${esc(opt)} ${oi === qObj.ans ? ' ✓' : ''}
            </div>
          `).join('')}
        </div>
        ${qObj.exp ? `<div class="mcq-exp"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(qObj.exp, { compact: true }) : esc(qObj.exp)}</div>` : ''}
        ${window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(qObj, { sourceLabel: qObj.bankName || qObj.tag || 'Search MCQ', idxKey: 'search_modal_0', alreadyOpen: true }) : (qObj.src ? `<div class="mcq-action-bar"><button type="button" class="mcq-act-pill mcq-act-src btn-jump-src-modal" data-sid="${esc(qObj.src.sid)}" data-tidx="${Number(qObj.src.tidx || 0)}">📖 বইয়ের উৎস: ${esc(qObj.src.sname)} →</button></div>` : '')}
      </div>
    `;
    if (window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(body);
    body.querySelector('.btn-jump-src-modal')?.addEventListener('click', (e) => {
      const b = e.currentTarget;
      const refObj = {
        sid: b.dataset.sid,
        tidx: Number(b.dataset.tidx || 0),
        qText: qObj.q || '',
        correctOpt: (qObj.options || [])[qObj.ans] || '',
        expText: String(qObj.exp || '').slice(0, 280)
      };
      if (window.openSourceReferenceDrawer) {
        window.openSourceReferenceDrawer(refObj);
      } else {
        modal.classList.add('hidden');
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(refObj.sid, refObj.tidx, refObj);
      }
    });
  }

  function closeDropdown() {
    sState.dropdownOpen = false;
    document.getElementById('universalSearchDropdown')?.classList.add('hidden');
  }

  function jumpToSearchWord(w) {
    const inp = document.getElementById('globalSearch');
    if (inp) {
      inp.removeAttribute('readonly');
      inp.value = w;
    }
    renderUniversalDropdown(w, true);
  }

  function renderUniversalDropdown(rawQuery) {
    const drop = document.getElementById('universalSearchDropdown');
    if (!drop) return;
    const seq = ++sState.searchSeq;
    const q = String(rawQuery || '').trim();
    drop.classList.remove('hidden');
    sState.dropdownOpen = true;

    // Empty input -> Recent Searches + Quick Suggestions
    if (!q) {
      const quickExamples = ['pragmatic', 'bureaucracy', 'ameliorate', 'সংবিধান', 'PGCB', 'অনুচ্ছেদ ১০২'];
      drop.innerHTML = `
        <div class="usd-section">
          <div class="usd-heading">⚡ স্মার্ট ইউনিভার্সাল সার্চ (পুরো সাইট + আনলিমিটেড ডিকশনারি)</div>
          <p class="small muted bn-text" style="margin-bottom:10px;">
            যেকোনো <strong>ইংরেজি বা বাংলা শব্দ</strong> খুঁজুন — বাংলা ও ইংরেজি অর্থ, <strong>Latin/Greek উৎস</strong>, <strong>প্রতিটি Synonym/Antonym-এর বাংলা অর্থ</strong> ও ওয়েবসাইটের সাজেশন সাথে সাথেই দেখাবে!
          </p>
          ${sState.recent.length ? `
            <div class="usd-sublabel">🕒 সাম্প্রতিক সার্চ (Recent)</div>
            <div class="row-gap" style="margin-bottom:10px;">
              ${sState.recent.map(r => `<button type="button" class="chip btn-usd-fill" data-fill="${esc(r)}">${esc(r)}</button>`).join('')}
            </div>
          ` : ''}
          <div class="usd-sublabel">💡 উদাহরণ ট্রাই করুন</div>
          <div class="row-gap">
            ${quickExamples.map(ex => `<button type="button" class="chip btn-usd-fill" data-fill="${esc(ex)}">${esc(ex)}</button>`).join('')}
          </div>
        </div>
      `;
      drop.querySelectorAll('.btn-usd-fill').forEach(btn => {
        btn.addEventListener('click', () => jumpToSearchWord(btn.dataset.fill));
      });
      return;
    }

    const ql = q.toLowerCase();
    const appState = window.BCSApp?.getState?.() || {};
    const dict = appState.dictionary || {};
    const spellingBank = appState.spellingBank || [];
    const articles = appState.articles || [];
    const caItems = appState.currentAffairs?.items || [];

    const localVocabMatches = Object.values(dict).filter(v =>
      v.word.toLowerCase() === ql ||
      v.word.toLowerCase().startsWith(ql) ||
      (v.bn || '').toLowerCase().includes(ql)
    ).slice(0, 3);

    const spellMatches = spellingBank.filter(s =>
      s.correct.toLowerCase().includes(ql) ||
      (s.wrong || []).some(w => w.toLowerCase().includes(ql)) ||
      (s.bn || '').toLowerCase().includes(ql)
    ).slice(0, 3);

    const pageMatches = PAGE_SHORTCUTS.filter(p =>
      `${p.label} ${p.desc} ${p.kw}`.toLowerCase().includes(ql)
    ).slice(0, 3);

    const editorialMatches = articles.filter(a => `${a.title} ${a.newspaper} ${(a.bcsTags || []).join(' ')}`.toLowerCase().includes(ql)).slice(0, 3);
    const caMatches = caItems.filter(c => `${c.title} ${c.source} ${c.scope}`.toLowerCase().includes(ql)).slice(0, 3);

    const looksLikeWord = q.split(/\s+/).length <= 3 && q.length >= 2;

    // 1. RENDER INSTANTLY (0ms non-blocking shell!)
    drop.innerHTML = `
      <div class="usd-section" id="usdLiveDictSlot">
        ${looksLikeWord ? `
          <div class="pro-loader-box" style="padding:14px;margin:0;border:none;box-shadow:none;background:transparent;">
            <span class="pro-spinner"></span>
            <span class="small bn-text"><strong>"${esc(q)}"</strong> — বাংলা/ইংরেজি অর্থ, উৎস (Latin/Greek), Synonym ও Antonym আনা হচ্ছে...</span>
          </div>
        ` : ''}
      </div>

      ${pageMatches.length ? `
        <div class="usd-section">
          <div class="usd-heading">🧭 পেজ শর্টকাট (${pageMatches.length})</div>
          ${pageMatches.map(pg => `
            <div class="usd-item btn-usd-page" data-view="${esc(pg.view)}">
              <div><strong>${esc(pg.label)}</strong><div class="small muted">${esc(pg.desc)}</div></div>
              <span class="bcs-tag">Open →</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div id="usdAsyncIndexSlot"></div>

      ${spellMatches.length ? `
        <div class="usd-section">
          <div class="usd-heading">✅ BCS Spelling Master (${spellMatches.length})</div>
          ${spellMatches.map(s => `
            <div class="usd-item btn-usd-spell" data-word="${esc(s.correct)}">
              <div>
                <strong style="color:var(--primary);">${esc(s.correct)}</strong>
                <span class="small muted">(${esc(s.uccharon)}) — ${esc(s.bn)}</span>
                <div class="small muted">💡 ${esc(s.trick)}</div>
              </div>
              <span class="bcs-tag">Spelling</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${localVocabMatches.length ? `
        <div class="usd-section">
          <div class="usd-heading">📚 Curated Word Master (${localVocabMatches.length})</div>
          ${localVocabMatches.map(v => `
            <div class="usd-item btn-usd-vocab" data-word="${esc(v.word)}">
              <div>
                <strong>${esc(v.word)}</strong> <span class="vocab-pos">${esc(v.pos || '')}</span> — <span style="color:var(--primary);font-weight:600;">${esc(v.bn)}</span>
                <div class="small muted">Syn: ${(v.synonyms || []).slice(0, 4).join(', ')}</div>
              </div>
              <span class="bcs-tag">View →</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${(editorialMatches.length || caMatches.length) ? `
        <div class="usd-section">
          <div class="usd-heading">📰 Daily Editorials &amp; Current Affairs</div>
          ${editorialMatches.map(a => `
            <div class="usd-item btn-usd-ed" data-aid="${esc(a.id)}">
              <div><strong>${esc(a.title)}</strong><div class="small muted">${esc(a.newspaper)}</div></div>
              <span class="bcs-tag">Editorial</span>
            </div>
          `).join('')}
          ${caMatches.map(c => `
            <div class="usd-item btn-usd-ca">
              <div><strong>${esc(c.title)}</strong><div class="small muted">${esc(c.source)} • ${esc(c.scope)}</div></div>
              <span class="bcs-tag">Current Affairs</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    // Wire synchronous events immediately
    drop.querySelectorAll('.btn-usd-page').forEach(row => {
      row.addEventListener('click', () => {
        pushRecent(q);
        closeDropdown();
        const navBtn = document.querySelector(`.nav-item[data-view="${row.dataset.view}"]`);
        if (navBtn) navBtn.click();
        else window.BCSApp?.switchView?.(row.dataset.view);
      });
    });
    drop.querySelectorAll('.btn-usd-vocab, .btn-usd-spell').forEach(row => {
      row.addEventListener('click', () => jumpToSearchWord(row.dataset.word));
    });
    drop.querySelectorAll('.btn-usd-ed').forEach(row => {
      row.addEventListener('click', () => {
        pushRecent(q);
        closeDropdown();
        window.BCSApp?.openArticleById?.(row.dataset.aid);
      });
    });
    drop.querySelectorAll('.btn-usd-ca').forEach(row => {
      row.addEventListener('click', () => {
        pushRecent(q);
        closeDropdown();
        window.BCSApp?.switchView?.('current-affairs');
      });
    });

    // 2. AUTO-TRIGGER LIVE ENRICHED DICTIONARY (non-blocking, EVERY 1-3 word query!)
    const liveSlot = drop.querySelector('#usdLiveDictSlot');
    if (looksLikeWord && liveSlot) {
      lookupUnlimitedWord(q).then(entry => {
        if (seq !== sState.searchSeq || !entry) return;
        liveSlot.innerHTML = renderLiveDictCardHtml(entry, 'usd');
        wireLiveDictCardEvents(liveSlot, entry, (w) => jumpToSearchWord(w));
      }).catch(() => {
        if (seq !== sState.searchSeq) return;
        liveSlot.innerHTML = '';
      });
    }

    // 3. NON-BLOCKING COMPACT SITE INDEX (Chapters + MCQs)
    const asyncSlot = drop.querySelector('#usdAsyncIndexSlot');
    ensureSiteIndex().then(idxData => {
      if (seq !== sState.searchSeq || !asyncSlot) return;
      const chapterMatches = (idxData.chapters || []).filter(c => c.blob.includes(ql)).slice(0, 5);
      const mcqMatches = (idxData.mcqs || []).filter(m => m.blob.includes(ql)).slice(0, 4);

      if (!chapterMatches.length && !mcqMatches.length) {
        asyncSlot.innerHTML = '';
        return;
      }

      asyncSlot.innerHTML = `
        ${chapterMatches.length ? `
          <div class="usd-section">
            <div class="usd-heading">📖 Subject Care অধ্যায় (${chapterMatches.length})</div>
            ${chapterMatches.map(c => `
              <div class="usd-item btn-usd-chapter" data-subjid="${esc(c.sid)}" data-tidx="${c.tidx}">
                <div>
                  <strong>${esc(c.icon)} ${esc(c.title)}</strong>
                  <div class="small muted">${esc(c.sname)}</div>
                </div>
                <span class="bcs-tag">Open →</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${mcqMatches.length ? `
          <div class="usd-section">
            <div class="usd-heading">✅ Verified MCQ সাজেশন (${mcqMatches.length})</div>
            ${mcqMatches.map((m, mi) => `
              <div class="usd-item btn-usd-mcq" data-midx="${mi}">
                <div>
                  <strong>${esc(m.q)}</strong>
                  <div class="small muted">${esc(m.sname)} • উত্তর: <strong style="color:var(--primary);">${esc(m.ao || '')}</strong></div>
                </div>
                <span class="bcs-tag">ব্যাখ্যা →</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;

      asyncSlot.querySelectorAll('.btn-usd-chapter').forEach(row => {
        row.addEventListener('click', () => {
          pushRecent(q);
          closeDropdown();
          if (window.openStudySubjectTopic) window.openStudySubjectTopic(row.dataset.subjid, Number(row.dataset.tidx));
        });
      });
      asyncSlot.querySelectorAll('.btn-usd-mcq').forEach(row => {
        row.addEventListener('click', () => {
          pushRecent(q);
          closeDropdown();
          openMcqQuickModalFromIndex(mcqMatches[Number(row.dataset.midx)]);
        });
      });
    }).catch(() => {});
  }

  // ==================== VOICE SEARCH (WEB SPEECH API — 100% FREE) ====================
  function startVoiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      window.showToast?.('আপনার ব্রাউজারে Voice Search সাপোর্ট করছে না (Chrome / Edge ব্যবহার করুন)।');
      return;
    }
    const btn = document.getElementById('btnVoiceSearch');
    const inp = document.getElementById('globalSearch');
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    sState.voiceActive = true;
    if (btn) btn.classList.add('voice-listening');
    window.showToast?.('🎤 শুনছি... যেকোনো ইংরেজি শব্দ বলুন!');

    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript || '';
      if (spoken && inp) {
        inp.removeAttribute('readonly');
        inp.value = spoken.trim();
        renderUniversalDropdown(spoken.trim());
      }
    };
    rec.onerror = () => {
      window.showToast?.('ভয়েস শোনা যায়নি — আবার চেষ্টা করুন।');
    };
    rec.onend = () => {
      sState.voiceActive = false;
      if (btn) btn.classList.remove('voice-listening');
    };
    rec.start();
  }

  // ==================== WIRE VOCAB MASTER LIVE FALLBACK & TOPBAR ====================
  async function renderLiveVocabInGrid(query, gridEl) {
    const clean = String(query || '').trim();
    if (!clean || !gridEl) return;
    gridEl.innerHTML = `<div class="pro-loader-box bn-text" style="grid-column:1/-1;"><span class="pro-spinner"></span><span><strong>"${esc(clean)}"</strong> — বাংলা অর্থ, উৎস (Latin/Greek), Synonym ও Antonym আনা হচ্ছে...</span></div>`;
    const entry = await lookupUnlimitedWord(clean);
    if (!entry) return;
    gridEl.innerHTML = `<div style="grid-column:1/-1;">${renderLiveDictCardHtml(entry, 'vm')}</div>`;
    wireLiveDictCardEvents(gridEl, entry, (jumpW) => {
      const vInp = document.getElementById('vocabSearchInput');
      if (vInp) {
        vInp.value = jumpW;
        vInp.dispatchEvent(new Event('input'));
      }
    });
  }

  function initSmartSearch() {
    const searchWrap = document.querySelector('.topbar-search');
    const inp = document.getElementById('globalSearch');
    if (!searchWrap || !inp) return;

    searchWrap.classList.add('smart-search-wrap');
    inp.placeholder = 'Search any English/বাংলা word, chapter, MCQ, or page... (Ctrl+K)';

    const tools = document.createElement('div');
    tools.className = 'search-inline-tools';
    tools.innerHTML = `
      <button type="button" class="voice-btn" id="btnVoiceSearch" title="Voice Search (মুখে বলে খুঁজুন)">🎤</button>
      <kbd class="kbd-hint">Ctrl K</kbd>
    `;
    searchWrap.appendChild(tools);

    const drop = document.createElement('div');
    drop.id = 'universalSearchDropdown';
    drop.className = 'universal-search-dropdown hidden';
    searchWrap.appendChild(drop);

    inp.addEventListener('focus', () => {
      inp.removeAttribute('readonly');
      renderUniversalDropdown(inp.value);
    });

    inp.addEventListener('input', () => {
      clearTimeout(sState.debounceTimer);
      if (!inp.value.trim()) {
        renderUniversalDropdown('');
        return;
      }
      sState.debounceTimer = setTimeout(() => {
        renderUniversalDropdown(inp.value);
      }, 280);
    });

    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        clearTimeout(sState.debounceTimer);
        if (inp.value.trim()) {
          pushRecent(inp.value.trim());
          renderUniversalDropdown(inp.value.trim());
        }
      } else if (e.key === 'Escape') {
        closeDropdown();
        inp.blur();
      }
    });

    document.getElementById('btnVoiceSearch')?.addEventListener('click', (e) => {
      e.stopPropagation();
      startVoiceSearch();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inp.removeAttribute('readonly');
        inp.focus();
        inp.select();
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        inp.removeAttribute('readonly');
        inp.focus();
      } else if (e.key === 'Escape' && sState.dropdownOpen) {
        closeDropdown();
      }
    });

    document.addEventListener('click', (e) => {
      if (sState.dropdownOpen && !searchWrap.contains(e.target)) {
        closeDropdown();
      }
    });
    // Zero heavy boot preloading! Lightweight search-index.json loads on-demand on first search.
  }

  window.BCSLiveDict = {
    lookup: lookupUnlimitedWord,
    renderLiveVocabInGrid
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSmartSearch);
  } else {
    initSmartSearch();
  }
})();
