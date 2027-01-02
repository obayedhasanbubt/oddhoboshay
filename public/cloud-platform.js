// BCS Editorial & Exam Hub — Cloud Auth, Profile Analytics, Custom Exam Builder,
// Cloud Mistake Bank, Live Leaderboard, Notice Board, Question Reports & Admin Panel
// Connects directly to Supabase (Singapore ap-southeast-1) via pure fetch() — zero third-party CDN scripts!

(function () {
  const SUPABASE_URL = 'https://alatbwgudcdzoboutbqy.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_AFP0MRdi7nO59PPOtBa1ZQ_7x2qLBx5';
  const SESSION_KEY = 'bcs_hub_supabase_session_v1';
  const DISMISSED_NOTICE_KEY = 'bcs_hub_dismissed_notice_v1';
  const PENDING_REF_KEY = 'oddhoboshay_pending_ref';
  const ASSET_VER = '20261229v69';

  // 100% Free Merit-Based Cadre Rank Ladder (Zero Paywall — purely motivational!)
  const CADRE_RANKS = [
    { min: 0, title: 'শিক্ষানবিশ (Aspirant)', icon: '🌱', color: '#64748b' },
    { min: 150, title: 'বিসিএস যোদ্ধা (Contender)', icon: '📘', color: '#0f766e' },
    { min: 350, title: 'সহকারী কমিশনার (AC)', icon: '⚖️', color: '#0369a1' },
    { min: 650, title: 'এসি ল্যান্ড (AC Land)', icon: '🏛️', color: '#1d4ed8' },
    { min: 1050, title: 'উপজেলা নির্বাহী অফিসার (UNO)', icon: '⭐', color: '#4338ca' },
    { min: 1600, title: 'অতিরিক্ত জেলা প্রশাসক (ADC)', icon: '🎖️', color: '#7c3aed' },
    { min: 2300, title: 'জেলা প্রশাসক (DC)', icon: '🏅', color: '#b45309' },
    { min: 3200, title: 'যুগ্ম সচিব (Joint Secretary)', icon: '🦅', color: '#be123c' },
    { min: 4300, title: 'অতিরিক্ত সচিব (Addl. Secretary)', icon: '💎', color: '#047857' },
    { min: 5500, title: 'সচিব (Secretary)', icon: '👑', color: '#92400e' }
  ];

  const CADRE_MOTIVATIONS = [
    { quote: 'একটি ভুল উত্তর মানে হেরে যাওয়া নয় — একটি ভবিষ্যৎ ভুল চিরতরে কমানো!', fact: 'সংবিধানের ২১(২) অনুচ্ছেদ: সকল সময়ে জনগণের সেবা করিবার চেষ্টা করা প্রজাতন্ত্রের কর্মে নিযুক্ত প্রত্যেক ব্যক্তির কর্তব্য।', tag: 'Constitution Art. 21' },
    { quote: 'আজকের ৩০ মিনিটের নিরবচ্ছিন্ন পরিশ্রম পরীক্ষার হলের শেষ মুহূর্তে আপনাকে অন্যদের চেয়ে এগিয়ে রাখবে।', fact: 'সংবিধানের ৩ নং অনুচ্ছেদ অনুযায়ী প্রজাতন্ত্রের রাষ্ট্রভাষা বাংলা এবং রাজধানী ঢাকা (অনুচ্ছেদ ৫)।', tag: 'Constitution Art. 3 & 5' },
    { quote: 'বড় স্বপ্ন দেখতে সাহস লাগে, আর তাকে সত্যি করতে লাগে প্রতিদিনের ছোট ছোট অধ্যবসায়।', fact: 'বাংলাদেশের প্রথম সংবিধান কার্যকর হয় ১৬ ডিসেম্বর ১৯৭২ সালে — মোট ১১টি ভাগ, ১৫৩টি অনুচ্ছেদ ও ৪টি তফসিল।', tag: 'BD Constitution 1972' },
    { quote: 'যে প্রশ্নটি আজ কঠিন মনে হচ্ছে, ব্যাখ্যাসহ দুবার পড়লে সেটাই হবে পরীক্ষার সবচেয়ে সহজ মার্ক!', fact: 'সংবিধানের ৭০ নং অনুচ্ছেদ ফ্লোর ক্রসিং নিষিদ্ধ করে, যাতে নির্বাচিত সংসদে রাজনৈতিক স্থিতিশীলতা বজায় থাকে।', tag: 'Constitution Art. 70' },
    { quote: 'নীরবে প্রস্তুতি নিন; আপনার মেধা ও রেজাল্ট নিজেই কথা বলবে।', fact: 'বিসিএস ও সরকারি চাকরিতে সুযোগের সমতা নিশ্চিত করা হয়েছে সংবিধানের ২৯ নং অনুচ্ছেদে।', tag: 'Constitution Art. 29' },
    { quote: 'সৎ ও দক্ষ একজন কর্মকর্তা একটি পুরো উপজেলার মানুষের জীবন বদলে দিতে পারেন।', fact: 'সংবিধানের ৪৮ নং অনুচ্ছেদ অনুযায়ী রাষ্ট্রপতি রাষ্ট্রপ্রধান ও অন্য সকল ব্যক্তির ঊর্ধ্বে স্থান লাভ করেন।', tag: 'Constitution Art. 48' },
    { quote: 'কঠিন অধ্যায় বাদ দিয়ে নয়, ভেঙে ভেঙে ধাপে ধাপে জয় করতে হয়।', fact: 'বাংলাদেশের মুক্তিযুদ্ধে ১১টি সেক্টরের মধ্যে ১০ নং সেক্টর ছিল নৌ-সেক্টর (কোনো নির্দিষ্ট সেক্টর কমান্ডার ছিলেন না)।', tag: 'Liberation War 1971' },
    { quote: 'ভুল করার ভয় না পেয়ে বেশি বেশি প্র্যাকটিস করুন — আসল পরীক্ষায় নির্ভুল হওয়ার এটাই একমাত্র সূত্র।', fact: 'সংবিধানের ১০২ নং অনুচ্ছেদ অনুযায়ী হাইকোর্ট বিভাগ মৌলিক অধিকার বলবৎ করতে ৫ ধরনের রিট (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto) জারি করতে পারেন।', tag: 'Constitution Art. 102' },
    { quote: 'ধারাবাহিকতা প্রতিভাকেও হারিয়ে দেয় — প্রতিদিন অন্তত ১০টি MCQ ও ২টি পৃষ্ঠা রিভিশন দিন।', fact: 'মুজিবনগর সরকার গঠিত হয় ১০ এপ্রিল ১৯৭১ এবং শপথ গ্রহণ করে ১৭ এপ্রিল ১৯৭১ মেহেরপুরের বৈদ্যনাথতলায়।', tag: 'Mujibnagar Govt' },
    { quote: 'ক্লান্ত লাগলে ৫ মিনিট বিরতি নিন, কিন্তু হাল ছেড়ে দেবেন না।', fact: 'সংবিধানের ১১৮ নং অনুচ্ছেদে নির্বাচন কমিশন, ১২৭ নং-এ মহাহিসাব-নিরীক্ষক এবং ১৩৭ নং-এ বাংলাদেশ সরকারি কর্ম কমিশন (BPSC) প্রতিষ্ঠিত।', tag: 'Constitutional Bodies' },
    { quote: 'একজন প্রকৃত ক্যাডার শুধু তথ্য মুখস্থ করেন না — সিদ্ধান্ত নেওয়ার যুক্তিও গড়ে তোলেন।', fact: 'UNDP-এর সুশাসনের মূল উপাদানসমূহের মধ্যে আইনের শাসন, স্বচ্ছতা, জবাবদিহিতা ও অংশগ্রহণ অন্যতম।', tag: 'Good Governance' },
    { quote: 'গতকালের চেয়ে ১% ভালো প্রস্তুতি মানে এক বছরে বিশাল অগ্রগতি।', fact: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবনের প্রায় ৬০.১৭% (৬,০১৭ বর্গকিমি) বাংলাদেশে অবস্থিত।', tag: 'Bangladesh Geography' },
    { quote: 'যেখানে ভুল বেশি হচ্ছে, ঠিক সেখানেই লুকিয়ে আছে আপনার পরবর্তী +১০ নম্বর!', fact: 'সংবিধানের ২৭ নং অনুচ্ছেদ: সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী।', tag: 'Constitution Art. 27' },
    { quote: 'সময় ব্যবস্থাপনাই প্রিলি পরীক্ষার আসল খেলা — জানা প্রশ্ন আগে, সন্দেহের প্রশ্ন শেষে।', fact: 'বাংলাদেশ ব্যাংক প্রতিষ্ঠিত হয় Bangladesh Bank Order, 1972 (P.O. No. 127 of 1972) দ্বারা।', tag: 'Banking Law' },
    { quote: 'স্বপ্ন পূরণের জন্য টাকার প্রয়োজন হয় না, প্রয়োজন শুধু অদম্য ইচ্ছা আর সঠিক রিসোর্স।', fact: 'সংবিধানের ১৭ নং অনুচ্ছেদ অনুযায়ী রাষ্ট্র একই পদ্ধতির গণমুখী ও সার্বজনীন শিক্ষাব্যবস্থা প্রতিষ্ঠায় প্রতিশ্রুতিবদ্ধ।', tag: 'Constitution Art. 17' },
    { quote: 'রিভিশন ছাড়া পড়া মানে ছিদ্র কলসিতে পানি ভরা — সপ্তাহে ১ দিন শুধু Mistake Bank পড়ুন।', fact: 'জাতিসংঘের নিরাপত্তা পরিষদের স্থায়ী সদস্য ৫টি (USA, UK, France, Russia, China) এবং অস্থায়ী সদস্য ১০টি।', tag: 'International Affairs' },
    { quote: 'প্রতিটি সৎ ও মেধাবী তরুণ বাংলাদেশের ভবিষ্যৎ প্রশাসনের সবচেয়ে বড় সম্পদ।', fact: 'সংবিধানের ১৫০ নং অনুচ্ছেদ অনুযায়ী স্বাধীনতার ঘোষণাপত্রসহ ঐতিহাসিক ৭ মার্চের ভাষণ সংবিধানের তফসিলে অন্তর্ভুক্ত।', tag: 'Constitution Art. 150' },
    { quote: 'নিজেকে অন্যের সাথে নয়, গতকালের নিজের স্কোরের সাথে তুলনা করুন।', fact: 'সর্বোচ্চ সংখ্যক নদ-নদীর দেশগুলোর একটি বাংলাদেশ; প্রধান ৩টি নদী পদ্মা, মেঘনা ও যমুনা বঙ্গোপসাগরে মিলিত হয়েছে।', tag: 'Rivers of BD' },
    { quote: 'পরীক্ষার চাপ জয় করতে হলে ঘরেই আসল OMR টাইমার ধরে পরীক্ষা দিন।', fact: 'সংবিধানের ৪৯ নং অনুচ্ছেদে রাষ্ট্রপতির দণ্ড ক্ষমা ও মওকুফ করার বিশেষ ক্ষমতা বর্ণিত আছে।', tag: 'Constitution Art. 49' },
    { quote: 'যেখানে কনফিডেন্স কম, সেখানে ফ্ল্যাশকার্ড দিয়ে ৩ মিনিটে রিভিশন দিন — মেমোরি দ্বিগুণ হবে।', fact: 'বাংলাদেশ ১৯৭৪ সালের ১৭ সেপ্টেম্বর জাতিসংঘের ১৩৬তম সদস্যপদ লাভ করে।', tag: 'BD in UN' },
    { quote: 'বইয়ের উৎস খুলে মূল ধারণা বুঝে নিলে একই টপিকের যেকোনো ঘুরিয়ে দেওয়া প্রশ্নও পারা যাবে।', fact: 'বাংলাদেশের জাতীয় সংসদের মোট আসন ৩৫০টি (৩০০টি সরাসরি নির্বাচিত + ৫০টি সংরক্ষিত নারী আসন)।', tag: 'Parliament (Art. 65)' },
    { quote: 'সফলতার কোনো শর্টকাট নেই — তবে স্মার্ট স্ট্র্যাটেজি ও সঠিক দিকনির্দেশনা অবশ্যই আছে!', fact: 'মুক্তিযুদ্ধে সর্বোচ্চ রাষ্ট্রীয় খেতাব ‘বীরশ্রেষ্ঠ’ ৭ জন, ‘বীর উত্তম’ ৬৮/৬৭ (গেজেট সংশোধনীসহ) এবং ‘বীর বিক্রম’ ১৭৫ জন।', tag: 'Gallantry Awards' },
    { quote: 'শান্ত মাথায় চিন্তা করুন — নেগেটিভ মার্কিং এড়ানোই প্রিলিতে টিকে থাকার সেরা কৌশল।', fact: 'সুশাসনের ধারণাটি সর্বপ্রথম আনুষ্ঠানিকভাবে ১৯৮৯ সালে বিশ্বব্যাংক (World Bank)-এর প্রতিবেদনে ব্যবহৃত হয়।', tag: 'Ethics & Governance' },
    { quote: 'আপনার অধ্যবসায় একদিন অবশ্যই আপনার ঠিকানা বদলে দেবে। এগিয়ে চলুন!', fact: 'বাংলাদেশ ১৯৭১ সালের ৬ ডিসেম্বর প্রথম স্বীকৃতি পায় (ভুটান ও ভারতের কাছ থেকে — ভুটান ১ম, ভারত ২য়)।', tag: 'Recognition 1971' }
  ];

  function getRankForXp(xp) {
    const val = Math.max(0, Number(xp || 0));
    let cur = CADRE_RANKS[0];
    let next = CADRE_RANKS[1] || null;
    for (let i = 0; i < CADRE_RANKS.length; i++) {
      if (val >= CADRE_RANKS[i].min) {
        cur = CADRE_RANKS[i];
        next = CADRE_RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((val - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { cur, next, pct, xp: val };
  }

  function pickMotivation(seedIdx = null) {
    const i = seedIdx === null ? Math.floor(Math.random() * CADRE_MOTIVATIONS.length) : Math.abs(seedIdx) % CADRE_MOTIVATIONS.length;
    return CADRE_MOTIVATIONS[i];
  }

  const cloud = {
    session: null,
    user: null,
    profile: null,
    notices: [],
    attempts: [],
    mistakes: [],
    masteredMistakes: [],
    leaderboard: [],
    leaderboardTab: 'weekly', // 'weekly' | 'alltime'
    leaderboardCat: 'all',
    authMode: 'login', // 'login' | 'signup' | 'forgot'
    pendingAfterAuth: null,
    // Custom Exam State
    allCatalog: null,
    allBanks: null,
    subjectMcqCache: {},
    statsCache: {},
    syncTimers: {},
    customExam: {
      selectedSubjects: ['bn-grammar', 'bn-literature', 'en-grammar', 'gk-bd-constitution'],
      count: 20,
      difficulty: 'all', // 'all' | 'easy' | 'medium' | 'hard'
      negMark: 0.5,
      timeMin: 15,
      viewStyle: 'cards', // 'cards' | 'sheet'
      strictOmrLock: false,
      active: false,
      submitted: false,
      title: '',
      category: 'custom-model-test',
      questions: [],
      answers: {},
      timerSec: 0,
      startTs: 0,
      interval: null,
      lastAttemptId: null,
      confidence: null
    },
    // Admin State
    adminLevel: 'student', // 'owner' | 'admin' | 'student'
    adminTab: 'users', // 'users' | 'attempts' | 'notices' | 'reports'
    adminUsers: [],
    adminAttempts: [],
    adminReports: [],
    adminNotices: [],
    adminSearch: '',
    // Mistake-to-Mastery Exam & Hub State
    mistakeRetest: {
      active: false,
      submitted: false,
      mode: 'active', // 'active' (recovery exam) | 'mastered' (vault mega-revision)
      questions: [],
      answers: {},
      negMark: 0,
      viewStyle: 'cards', // 'cards' | 'sheet'
      strictOmrLock: false,
      timerSec: 0,
      interval: null,
      startTs: 0,
      summary: null,
      confidence: null
    },
    mistakeUi: {
      tab: 'active', // 'active' | 'mastered'
      studyMode: 'read', // 'read' | 'self'
      subjectFilter: 'all',
      examCount: 20,
      examNeg: 0,
      strict2x: false,
      selfAnswers: {},
      page: 1
    }
  };

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
      return;
    }
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add('hidden'), 3800);
  }

  function hashQuestion(text) {
    let h = 2166136261;
    const s = String(text || '').trim().toLowerCase();
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'q_' + (h >>> 0).toString(36);
  }

  function normalizePhone(raw) {
    let d = String(raw || '').replace(/[^0-9]/g, '');
    if (d.startsWith('880') && d.length === 13) d = d.slice(2);
    return d;
  }

  function formatDateBn(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch { return iso; }
  }

  function formatTimeMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function getInitials(name) {
    const parts = String(name || 'U').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'U';
  }

  function getShortDisplayName(name) {
    const parts = String(name || 'User').trim().split(/\s+/);
    if (parts.length > 1 && /^(md\.?|mohammad|muhammad|dr\.?|engr\.?|mr\.?|ms\.?|mrs\.?)$/i.test(parts[0])) {
      return parts[1];
    }
    return parts[0] || 'User';
  }

  function classifyDifficulty(m, idxInTopic, totalInTopic) {
    if (m.difficulty && ['easy', 'medium', 'hard'].includes(String(m.difficulty).toLowerCase())) {
      return String(m.difficulty).toLowerCase();
    }
    const qText = String(m.q || '');
    const tag = String(m.examTag || m.tag || '');
    let score = 0;

    const ratio = totalInTopic > 1 ? idxInTopic / (totalInTopic - 1) : 0.5;
    if (ratio >= 0.68) score += 2;
    else if (ratio <= 0.30) score -= 2;

    if (qText.length >= 105) score += 2;
    else if (qText.length <= 55) score -= 1;

    if (/নয়|নয়|ব্যতিক্রম|অশুদ্ধ|ভুল|কোনটি সঠিক|কোনটি অশুদ্ধ|except|not\b|incorrect|trap|tricky|calculate|determine|find the|output|complexity/i.test(qText)) {
      score += 2;
    }
    if (/BUET|IBA|GRE|Hard|Trap|Written|45th|46th|44th|BB AD|BB AP/i.test(tag)) {
      score += 1;
    }
    if (/Basic|NCTB|Primary|14th|16th|17th|9th–20th/i.test(tag)) {
      score -= 1;
    }

    if (score >= 2) return 'hard';
    if (score <= -1) return 'easy';
    return 'medium';
  }

  function diffBadgeHtml(diff) {
    if (diff === 'easy') return '<span class="diff-pill diff-easy">🟢 Easy</span>';
    if (diff === 'hard') return '<span class="diff-pill diff-hard">🔴 Hard</span>';
    return '<span class="diff-pill diff-medium">🟡 Medium</span>';
  }

  // ==================== LOW-LEVEL SUPABASE REST & AUTH CLIENT ====================
  function saveSession(sess) {
    cloud.session = sess;
    cloud.user = sess?.user || null;
    try {
      if (sess) localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      else localStorage.removeItem(SESSION_KEY);
    } catch {}
  }

  function loadSavedSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch { return null; }
  }

  async function refreshSessionIfNeeded() {
    if (!cloud.session?.refresh_token) return false;
    const nowSec = Math.floor(Date.now() / 1000);
    if (cloud.session.expires_at && cloud.session.expires_at > nowSec + 90) {
      return true;
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ refresh_token: cloud.session.refresh_token })
      });
      if (!res.ok) {
        saveSession(null);
        cloud.profile = null;
        return false;
      }
      const data = await res.json();
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: data.user
      });
      return true;
    } catch {
      return false;
    }
  }

  async function sbFetch(path, options = {}) {
    if (cloud.session) {
      await refreshSessionIfNeeded();
    }
    const headers = {
      'apikey': SUPABASE_KEY,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };
    if (cloud.session?.access_token && !options.skipAuth) {
      headers['Authorization'] = `Bearer ${cloud.session.access_token}`;
    }
    const res = await fetch(`${SUPABASE_URL}${path}`, {
      ...options,
      headers
    });
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { json = { message: text }; }
    if (!res.ok) {
      const msg = json?.msg || json?.error_description || json?.message || json?.hint || `Request failed (${res.status})`;
      throw new Error(msg);
    }
    return json;
  }

  // ==================== AUTH ACTIONS ====================
  async function signUp({ fullName, email, phone, targetExam, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = normalizePhone(phone);
    if (!fullName || fullName.trim().length < 2) throw new Error('অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।');
    if (!cleanEmail || !cleanEmail.includes('@')) throw new Error('সঠিক Gmail / Email ঠিকানা লিখুন।');
    if (cleanPhone && (cleanPhone.length !== 11 || !cleanPhone.startsWith('01'))) {
      throw new Error('সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
    }
    if (!password || password.length < 6) throw new Error('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');

    const data = await sbFetch('/auth/v1/signup', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify({
        email: cleanEmail,
        password,
        data: {
          full_name: fullName.trim(),
          phone: cleanPhone || null,
          target_exam: targetExam || 'BCS Cadre'
        }
      })
    });

    if (data?.access_token) {
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: data.user
      });
      await loadProfileAndData();
      return { needsConfirmation: false };
    }
    return { needsConfirmation: true };
  }

  async function signIn({ identifier, password }) {
    const idClean = String(identifier || '').trim();
    if (!idClean) throw new Error('আপনার Gmail অথবা মোবাইল নম্বর লিখুন।');
    if (!password) throw new Error('পাসওয়ার্ড লিখুন।');

    let emailToUse = idClean.toLowerCase();
    if (!idClean.includes('@')) {
      const resolved = await sbFetch('/rest/v1/rpc/resolve_login_email', {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ p_identifier: idClean })
      });
      if (!resolved) {
        throw new Error('এই মোবাইল নম্বরে কোনো অ্যাকাউন্ট খুঁজে পাওয়া যায়নি। Gmail দিয়ে চেষ্টা করুন অথবা নতুন অ্যাকাউন্ট খুলুন।');
      }
      emailToUse = resolved;
    }

    const data = await sbFetch('/auth/v1/token?grant_type=password', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify({ email: emailToUse, password })
    });

    saveSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: data.user
    });
    await loadProfileAndData();
  }

  async function sendPasswordReset(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) throw new Error('সঠিক Gmail ঠিকানা লিখুন।');
    await sbFetch('/auth/v1/recover', {
      method: 'POST',
      skipAuth: true,
      body: JSON.stringify({ email: cleanEmail })
    });
  }

  async function signOut() {
    try {
      if (cloud.session?.access_token) {
        await sbFetch('/auth/v1/logout', { method: 'POST' });
      }
    } catch {}
    saveSession(null);
    cloud.profile = null;
    cloud.attempts = [];
    cloud.mistakes = [];
    cloud.masteredMistakes = [];
    stopMistakeTimer();
    updateAuthUI();
    toast('সফলভাবে লগআউট হয়েছে।');
    const active = document.querySelector('.view-section.active')?.id;
    if (active === 'view-admin') switchToView('editorials');
    else if (active === 'view-profile') renderProfileView();
    else if (active === 'view-leaderboard') renderLeaderboardView();
    else if (active === 'view-mistake-bank') renderCloudMistakeBank();
  }

  // ==================== LOAD PROFILE, ATTEMPTS, MISTAKES, NOTICES ====================
  async function loadProfileAndData() {
    if (!cloud.user?.id) return;
    try {
      const rows = await sbFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(cloud.user.id)}&select=*`);
      cloud.profile = Array.isArray(rows) && rows[0] ? rows[0] : null;
      if (!cloud.profile) {
        // Fallback insert if trigger didn't run
        const inserted = await sbFetch('/rest/v1/profiles', {
          method: 'POST',
          headers: { 'Prefer': 'return=representation' },
          body: JSON.stringify({
            id: cloud.user.id,
            email: (cloud.user.email || '').toLowerCase(),
            full_name: cloud.user.user_metadata?.full_name || (cloud.user.email || 'User').split('@')[0],
            phone: normalizePhone(cloud.user.user_metadata?.phone) || null,
            target_exam: cloud.user.user_metadata?.target_exam || 'BCS Cadre'
          })
        });
        cloud.profile = Array.isArray(inserted) ? inserted[0] : inserted;
      }

      const [attempts, mistakes] = await Promise.all([
        sbFetch(`/rest/v1/exam_attempts?user_id=eq.${encodeURIComponent(cloud.user.id)}&order=created_at.desc&limit=100`),
        sbFetch(`/rest/v1/mistake_bank?user_id=eq.${encodeURIComponent(cloud.user.id)}&order=updated_at.desc&limit=400`)
      ]);
      cloud.attempts = Array.isArray(attempts) ? attempts : [];
      const allM = Array.isArray(mistakes) ? mistakes : [];
      cloud.mistakes = allM.filter(r => !r.mastered);
      cloud.masteredMistakes = allM.filter(r => r.mastered);

      // Hydrate local mastered topics from cloud
      if (cloud.profile?.mastered_topics && Array.isArray(cloud.profile.mastered_topics)) {
        try {
          const pKey = 'bcs_hub_study_progress_v1';
          const local = JSON.parse(localStorage.getItem(pKey) || '{}');
          const merged = [...new Set([...(local.masteredTopics || []), ...cloud.profile.mastered_topics])];
          local.masteredTopics = merged;
          localStorage.setItem(pKey, JSON.stringify(local));
        } catch {}
      }

      // Hydrate Notes & Pomodoro from cloud
      if (window.StudyTools?.hydrateFromCloud) {
        window.StudyTools.hydrateFromCloud({
          quick_notes: cloud.profile?.quick_notes,
          pomodoro_data: cloud.profile?.pomodoro_data
        });
      }
      // Hydrate Flashcards progress from cloud
      if (window.FlashcardsHub?.hydrateFromCloud && cloud.profile?.flashcard_progress) {
        window.FlashcardsHub.hydrateFromCloud(cloud.profile.flashcard_progress);
      }

      // Auto-claim pending referral code captured from ?ref= link on new signup
      try {
        const pendingRef = localStorage.getItem(PENDING_REF_KEY);
        if (pendingRef && cloud.profile && !cloud.profile.referred_by && cloud.profile.referral_code !== pendingRef) {
          const refRes = await claimReferralCode(pendingRef, true);
          if (refRes?.ok) localStorage.removeItem(PENDING_REF_KEY);
        }
      } catch {}
    } catch (err) {
      console.warn('Cloud profile sync warning:', err.message);
    }
    updateAuthUI();
  }

  async function loadPublicNotices() {
    try {
      const rows = await sbFetch('/rest/v1/notices?is_active=eq.true&order=created_at.desc&limit=5', { skipAuth: !cloud.session });
      cloud.notices = Array.isArray(rows) ? rows : [];
      renderNoticeBanner();
    } catch {}
  }

  function renderNoticeBanner() {
    const host = document.getElementById('globalNoticeBanner');
    if (!host) return;
    if (!cloud.notices.length) {
      host.classList.add('hidden');
      return;
    }
    const latest = cloud.notices[0];
    const dismissedId = localStorage.getItem(DISMISSED_NOTICE_KEY);
    if (dismissedId === latest.id) {
      host.classList.add('hidden');
      return;
    }
    host.classList.remove('hidden');
    host.innerHTML = `
      <div class="notice-strip-inner">
        <span class="notice-badge">📢 ${esc(latest.badge || 'Notice')}</span>
        <div class="notice-copy bn-text">
          <strong>${esc(latest.title)}</strong> — ${esc(latest.body)}
        </div>
        ${!cloud.user ? `<button class="btn btn-sm btn-primary" id="btnNoticeSignup">ফ্রি অ্যাকাউন্ট খুলুন</button>` : ''}
        <button class="close-btn" id="btnDismissNotice" title="Hide notice">✕</button>
      </div>
    `;
    const btnS = host.querySelector('#btnNoticeSignup');
    if (btnS) btnS.addEventListener('click', () => openAuthModal('signup'));
    host.querySelector('#btnDismissNotice')?.addEventListener('click', () => {
      localStorage.setItem(DISMISSED_NOTICE_KEY, latest.id);
      host.classList.add('hidden');
    });
  }

  // ==================== CLOUD SAVE: EXAM ATTEMPTS, MISTAKES, STREAK, REPORTS ====================
  async function saveExamAttempt({ category, title, questions, answers, negMark, durationSec, skipMistakeUpsert = false }) {
    if (!cloud.user?.id) return null;
    if (cloud.profile?.is_blocked) {
      toast('আপনার অ্যাকাউন্টটি বর্তমানে স্থগিত রয়েছে। অ্যাডমিনের সাথে যোগাযোগ করুন।');
      return null;
    }

    let correct = 0, wrong = 0, skipped = 0;
    const subjectBreakdown = {};
    const detail = [];
    const wrongItems = [];

    questions.forEach((q, idx) => {
      const chosen = answers[idx];
      const subj = q.subjectName || q.tag || category || 'General';
      if (!subjectBreakdown[subj]) subjectBreakdown[subj] = { total: 0, right: 0, wrong: 0 };
      subjectBreakdown[subj].total++;

      if (chosen === undefined || chosen === null) {
        skipped++;
      } else if (chosen === q.ans) {
        correct++;
        subjectBreakdown[subj].right++;
      } else {
        wrong++;
        subjectBreakdown[subj].wrong++;
        wrongItems.push({ q, chosen, subj });
      }

      detail.push({
        q: q.q,
        options: q.options,
        ans: q.ans,
        chosen: chosen === undefined ? null : chosen,
        exp: q.exp || '',
        tag: q.tag || q.examTag || subj,
        src: q.src || null
      });
    });

    const netScore = Math.max(0, Number((correct - wrong * (negMark || 0)).toFixed(2)));
    const attempted = correct + wrong;
    const accuracyPct = attempted > 0 ? Number(((correct / attempted) * 100).toFixed(1)) : 0;

    const savedRows = await sbFetch('/rest/v1/exam_attempts', {
      method: 'POST',
      headers: { 'Prefer': 'return=representation' },
      body: JSON.stringify({
        user_id: cloud.user.id,
        exam_category: category || 'general',
        exam_title: title || 'Model Test',
        total_questions: questions.length,
        correct_count: correct,
        wrong_count: wrong,
        skipped_count: skipped,
        neg_mark_per_wrong: negMark || 0,
        net_score: netScore,
        accuracy_pct: accuracyPct,
        duration_seconds: Math.max(1, Math.round(durationSec || 0)),
        subject_breakdown: subjectBreakdown,
        answers_detail: detail
      })
    });

    const saved = Array.isArray(savedRows) ? savedRows[0] : savedRows;
    if (saved) cloud.attempts.unshift(saved);

    // Save wrong answers to Cloud Mistake Bank
    if (!skipMistakeUpsert && wrongItems.length > 0) {
      await upsertMistakes(wrongItems);
    }

    // Record aggregated community question analytics (batch RPC)
    const statEvents = questions.map((q, idx) => {
      const ch = answers[idx];
      const r = (ch === undefined || ch === null) ? 'skipped' : (ch === q.ans ? 'correct' : 'wrong');
      return { h: hashQuestion(q.q), r };
    });
    recordQuestionStatsBatch(statEvents).catch(() => {});

    // Award non-commercial Study XP (base + accuracy/volume bonus, max 60)
    const xpGain = Math.min(60, Math.max(15, Math.round(15 + (accuracyPct / 10) + Math.min(20, questions.length / 2))));
    awardXp(xpGain, 'exam_complete').catch(() => {});

    // Update daily study streak
    try {
      const streak = await sbFetch('/rest/v1/rpc/touch_study_streak', { method: 'POST', body: '{}' });
      if (cloud.profile && typeof streak === 'number') {
        cloud.profile.study_streak = streak;
      }
    } catch {}

    updateAuthUI();
    toast(`✅ রেজাল্ট সেভ হয়েছে! Net: ${netScore}/${questions.length} (${accuracyPct}%) • +${xpGain} XP 🎉`);
    return saved;
  }

  // ==================== CLOUD SYNC, ANALYTICS, XP & REFERRALS ====================
  let studySyncBuffer = {};
  let studySyncTimer = null;
  function syncStudyState(partial) {
    if (!cloud.user?.id || !partial || typeof partial !== 'object') return;
    studySyncBuffer = { ...studySyncBuffer, ...partial };
    clearTimeout(studySyncTimer);
    studySyncTimer = setTimeout(async () => {
      const payload = { ...studySyncBuffer };
      studySyncBuffer = {};
      try {
        await sbFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(cloud.user.id)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify(payload)
        });
        if (cloud.profile) Object.assign(cloud.profile, payload);
      } catch (err) {
        console.warn('Study state sync skipped:', err.message);
      }
    }, 800);
  }

  async function awardXp(delta, reason = 'study') {
    if (!cloud.user?.id) return 0;
    const cleanDelta = Math.min(100, Math.max(1, Math.round(Number(delta || 0))));
    try {
      const newXp = await sbFetch('/rest/v1/rpc/award_study_xp', {
        method: 'POST',
        body: JSON.stringify({ p_delta: cleanDelta, p_reason: String(reason || 'study').slice(0, 40) })
      });
      if (cloud.profile && typeof newXp === 'number') {
        cloud.profile.xp_points = newXp;
      }
      if (reason !== 'exam_complete') {
        toast(`✨ +${cleanDelta} Study XP অর্জন করেছেন!`);
      }
      return Number(newXp || 0);
    } catch {
      return Number(cloud.profile?.xp_points || 0);
    }
  }

  async function claimReferralCode(rawCode, silent = false) {
    if (!cloud.user?.id) return { ok: false, error: 'Login required' };
    const code = String(rawCode || '').trim().toUpperCase();
    if (code.length < 4) return { ok: false, error: 'সঠিক রেফারেল কোড দিন।' };
    try {
      const res = await sbFetch('/rest/v1/rpc/claim_referral_code', {
        method: 'POST',
        body: JSON.stringify({ p_code: code })
      });
      if (res?.ok) {
        await loadProfileAndData();
        if (!silent) toast(`🎉 রেফারেল সফল! আপনি +50 XP এবং ${res.referrer_name || 'আপনার বন্ধু'} +100 XP পেয়েছেন!`);
      } else if (!silent) {
        toast(res?.error || 'রেফারেল কোডটি প্রযোজ্য নয়।');
      }
      return res;
    } catch (err) {
      if (!silent) toast('রেফারেল যাচাই করা যায়নি: ' + err.message);
      return { ok: false, error: err.message };
    }
  }

  async function recordQuestionStatsBatch(events) {
    if (!cloud.user?.id || !Array.isArray(events) || !events.length) return;
    try {
      const chunk = events.slice(0, 200);
      await sbFetch('/rest/v1/rpc/record_question_stats', {
        method: 'POST',
        body: JSON.stringify({ p_events: chunk })
      });
      chunk.forEach(ev => { delete cloud.statsCache[ev.h]; });
    } catch {}
  }

  async function fetchQuestionStats(hashesArray) {
    const unique = [...new Set((hashesArray || []).filter(Boolean))].slice(0, 100);
    const missing = unique.filter(h => !(h in cloud.statsCache));
    if (missing.length > 0) {
      try {
        const list = missing.map(h => encodeURIComponent(h)).join(',');
        const rows = await sbFetch(`/rest/v1/question_stats?question_hash=in.(${list})&select=question_hash,total_attempts,correct_count,wrong_count,skipped_count`, {
          skipAuth: !cloud.session
        });
        missing.forEach(h => { cloud.statsCache[h] = null; });
        if (Array.isArray(rows)) {
          rows.forEach(r => { cloud.statsCache[r.question_hash] = r; });
        }
      } catch {}
    }
    const out = {};
    unique.forEach(h => { out[h] = cloud.statsCache[h] || null; });
    return out;
  }

  function resolveSubjectFallbackSrc(label, qText = '') {
    const subjects = cloud.allCatalog?.subjects || [];
    const blob = `${label || ''} ${qText || ''}`.toLowerCase();

    const quickMap = [
      ['gk-bd-constitution', /সংবিধান|অনুচ্ছেদ|মুক্তিযুদ্ধ|বঙ্গবন্ধু|সংসদ|হাইকোর্ট|রিট|constitution|liberation war/i],
      ['bn-grammar', /সন্ধি|সমাস|কারক|প্রত্যয়|প্রত্যয়|ধ্বনি|বানান|বাগধারা|এক কথায়|এক কথায়|সমার্থক|বিপরীত শব্দ|বাংলা ২/i],
      ['bn-literature', /রবীন্দ্রনাথ|নজরুল|উপন্যাস|কাব্য|চর্যাপদ|বাংলা সাহিত্য|বাংলা ১/i],
      ['en-literature', /shakespeare|milton|wordsworth|keats|romantic|victorian|poem|novel|english 1|literature/i],
      ['en-grammar', /synonym|antonym|preposition|passive|narration|idiom|tense|clause|spelling|grammar|english 2/i],
      ['it-dbms', /\bsql\b|dbms|normal form|bcnf|acid|transaction|group by|join/i],
      ['it-networks-security', /subnet|cidr|ipv4|osi|tcp|udp|dns|http|rsa|aes|cipher|firewall|network|cyber/i],
      ['it-os-se', /deadlock|paging|semaphore|scheduling|uml|sdlc|software|operating system/i],
      ['it-programming-dsa', /binary search|linked list|tree|graph|complexity|oop|python|java|c\+\+|dsa|programming/i],
      ['eee-machines', /transformer|induction motor|synchronous|dc motor|armature|machine|slip/i],
      ['eee-power-systems', /fault|relay|circuit breaker|transmission|load flow|corona|power system|substation/i],
      ['eee-circuits', /thevenin|norton|kvl|kcl|impedance|resonance|phasor|circuit|rlc/i],
      ['eee-electronics', /diode|bjt|mosfet|op-amp|rectifier|thyristor|inverter|electronic/i],
      ['eee-comm-control-digital', /modulation|nyquist|bode|root locus|8085|8086|flip-flop|control|signal|digital/i],
      ['eee-measurements-em-signals', /wattmeter|wheatstone|maxwell|fourier|laplace|z-transform|measurement|electromagnetic/i],
      ['bcs-ict', /ms word|ms excel|powerpoint|কীবোর্ড|শর্টকাট|কম্পিউটার|তথ্যপ্রযুক্তি|ict/i],
      ['banking-finance', /crr|slr|repo|basel|camels|bangladesh bank|monetary|finance|bank/i],
      ['bank-math', /shopkeeper|profit|loss|discount|compound interest|mixture|ratio|upstream/i],
      ['iba-analytical', /puzzle|syllogism|data sufficiency|seating|iba|analytical/i],
      ['general-science', /ভিটামিন|রক্ত|কোষ|অ্যাসিড|আলোক|বিদ্যুৎ|তাপ|বিজ্ঞান|science/i],
      ['geo-environment', /নদী|পাহাড়|জলবায়ু|ঘূর্ণিঝড়|ভূমিকম্প|পরিবেশ|ভূগোল|geography/i],
      ['ethics-governance', /নৈতিকতা|মূল্যবোধ|সুশাসন|সু-শাসন|দুর্নীতি|ethics|governance/i],
      ['gk-intl', /জাতিসংঘ|ন্যাটো|আসিয়ান|সার্ক|রাজধানী|মুদ্রা|আন্তর্জাতিক|intl|un\b/i],
      ['math-general', /শতকরা|মুনাফা|অনুপাত|লসাগু|সমীকরণ|ত্রিভুজ|গণিত|math/i],
      ['mental-ability', /দর্পণ|ঘড়ি|ঘড়ি|রক্তের সম্পর্ক|মানসিক দক্ষতা|mental/i]
    ];

    for (const [sid, re] of quickMap) {
      if (re.test(blob)) {
        const meta = subjects.find(s => s.id === sid);
        return {
          sid,
          sname: meta ? meta.name.split('(')[0].trim() : sid,
          tidx: 0,
          ttitle: ''
        };
      }
    }

    const byName = subjects.find(s => {
      const sn = String(s.name || '').toLowerCase().split('(')[0].trim();
      return label && (sn === String(label).toLowerCase().trim() || sn.includes(String(label).toLowerCase().trim()));
    });
    if (byName) {
      return { sid: byName.id, sname: byName.name.split('(')[0].trim(), tidx: 0, ttitle: '' };
    }

    const def = subjects.find(s => s.id === 'gk-bd-constitution') || subjects[0];
    if (def) {
      return { sid: def.id, sname: def.name.split('(')[0].trim(), tidx: 0, ttitle: '' };
    }
    return { sid: 'gk-bd-constitution', sname: 'বাংলাদেশ বিষয়াবলি ও পূর্ণাঙ্গ সংবিধান', tidx: 0, ttitle: '' };
  }

  function renderMcqActionBar(qObj, { sourceLabel = 'Exam', fallbackSrc = null, idxKey = '0', alreadyOpen = false } = {}) {
    if (!qObj || !qObj.q) return '';
    const qHash = hashQuestion(qObj.q);
    const src = (qObj.src && qObj.src.sid) ? qObj.src : (fallbackSrc && fallbackSrc.sid ? fallbackSrc : resolveSubjectFallbackSrc(sourceLabel, qObj.q));
    const safeKey = String(idxKey).replace(/[^a-zA-Z0-9_-]/g, '_');
    const qEnc = esc(qObj.q);
    const ansIdx = Number(qObj.ans ?? 0);
    const ansOptText = (Array.isArray(qObj.options) && qObj.ans !== undefined) ? String(qObj.options[qObj.ans] || '') : '';
    const expSnippet = String(qObj.exp || '').slice(0, 280);
    return `
      <div class="mcq-action-bar" data-abar-key="${safeKey}">
        <button type="button" class="mcq-act-pill mcq-act-ans btn-mcq-toggle-ans ${alreadyOpen ? 'is-on' : ''}" data-ans-idx="${ansIdx}" title="উত্তর ও ব্যাখ্যা দেখুন বা লুকান">${alreadyOpen ? '✅ উত্তর ও ব্যাখ্যা (লুকান)' : '✅ উত্তর ও ব্যাখ্যা দেখুন'}</button>
        <button type="button" class="mcq-act-pill btn-mcq-analytics" data-qhash="${esc(qHash)}" data-target="an_${safeKey}" title="এই প্রশ্নে অন্যদের পারফরম্যান্স দেখুন">📊 Analytics</button>
        <button type="button" class="mcq-act-pill mcq-act-src btn-mcq-jump-src" data-sid="${esc(src.sid)}" data-tidx="${Number(src.tidx || 0)}" data-rq="${qEnc}" data-rans="${esc(ansOptText)}" data-rexp="${esc(expSnippet)}" title="${esc(src.ttitle || '')}">📖 বইয়ের উৎস: ${esc(src.sname)} →</button>
        <button type="button" class="mcq-act-pill btn-mcq-bar-report" data-rsrc="${esc(sourceLabel)}" data-rq="${qEnc}" title="ভুল বা টাইপো রিপোর্ট করুন">🚩 রিপোর্ট</button>
      </div>
      <div class="mcq-analytics-drawer hidden" id="an_${safeKey}"></div>
    `;
  }

  function bindMcqActionBar(container) {
    if (!container) return;
    container.querySelectorAll('.btn-mcq-toggle-ans').forEach(btn => {
      if (btn.dataset.boundToggle) return;
      btn.dataset.boundToggle = '1';
      btn.addEventListener('click', () => {
        const card = btn.closest('.mcq-card');
        if (!card) return;
        const willOpen = !btn.classList.contains('is-on');
        btn.classList.toggle('is-on', willOpen);
        btn.textContent = willOpen ? '✅ উত্তর ও ব্যাখ্যা (লুকান)' : '✅ উত্তর ও ব্যাখ্যা দেখুন';

        const expEl = card.querySelector('.mcq-exp');
        if (expEl) expEl.classList.toggle('hidden', !willOpen);

        const ansIdx = Number(btn.dataset.ansIdx);
        const optBtns = card.querySelectorAll('.mcq-options .mcq-opt');
        const targetOpt = optBtns[ansIdx];
        if (targetOpt) {
          targetOpt.classList.toggle('is-correct', willOpen);
          let tick = targetOpt.querySelector('.mcq-tick-mark');
          if (willOpen) {
            if (!tick) {
              tick = document.createElement('span');
              tick.className = 'mcq-tick-mark';
              tick.textContent = ' ✓';
              targetOpt.appendChild(tick);
            }
          } else if (tick) {
            tick.remove();
          }
        }
      });
    });
    container.querySelectorAll('.btn-mcq-jump-src').forEach(btn => {
      if (btn.dataset.boundSrc) return;
      btn.dataset.boundSrc = '1';
      btn.addEventListener('click', () => {
        const refPayload = {
          sid: btn.dataset.sid,
          tidx: Number(btn.dataset.tidx || 0),
          qText: btn.dataset.rq || '',
          correctOpt: btn.dataset.rans || '',
          expText: btn.dataset.rexp || ''
        };
        if (window.openSourceReferenceDrawer) {
          window.openSourceReferenceDrawer(refPayload);
        } else {
          document.getElementById('examReviewModal')?.classList.add('hidden');
          if (window.openStudySubjectTopic) {
            window.openStudySubjectTopic(refPayload.sid, refPayload.tidx, refPayload);
          }
        }
      });
    });
    container.querySelectorAll('.btn-mcq-bar-report').forEach(btn => {
      if (btn.dataset.boundRep) return;
      btn.dataset.boundRep = '1';
      btn.addEventListener('click', () => {
        reportQuestion(btn.dataset.rsrc || 'MCQ', btn.dataset.rq || '');
      });
    });
    container.querySelectorAll('.btn-mcq-analytics').forEach(btn => {
      if (btn.dataset.boundAn) return;
      btn.dataset.boundAn = '1';
      btn.addEventListener('click', async () => {
        const panel = container.querySelector('#' + btn.dataset.target) || document.getElementById(btn.dataset.target);
        if (!panel) return;
        const willShow = panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !willShow);
        if (!willShow) return;

        panel.innerHTML = `<span class="small muted">📊 কমিউনিটি অ্যানালিটিক্স লোড হচ্ছে...</span>`;
        const h = btn.dataset.qhash;
        const map = await fetchQuestionStats([h]);
        const st = map[h];
        if (!st || !st.total_attempts) {
          panel.innerHTML = `
            <div class="analytics-empty bn-text">
              📊 এই প্রশ্নটি এখনো লাইভ পরীক্ষায় পর্যাপ্তবার দেওয়া হয়নি — লাইভ পরীক্ষা দিয়ে আপনিই প্রথম অ্যানালিটিক্স তৈরি করুন!
            </div>
          `;
          return;
        }
        const tot = st.total_attempts;
        const rPct = Math.round((st.correct_count / tot) * 100);
        const wPct = Math.round((st.wrong_count / tot) * 100);
        const sPct = Math.max(0, 100 - rPct - wPct);
        const diffLbl = rPct >= 70 ? '<span class="diff-pill diff-easy">🟢 Easy</span>' : rPct >= 40 ? '<span class="diff-pill diff-medium">🟡 Moderate</span>' : '<span class="diff-pill diff-hard">🔴 Hard</span>';
        panel.innerHTML = `
          <div class="analytics-stats-wrap bn-text">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:6px;">
              <strong>👥 মোট উত্তর দিয়েছেন: ${tot} বার</strong>
              ${diffLbl}
            </div>
            <div class="an-bar-row"><span>✅ সঠিক</span><div class="progress-track"><div class="progress-fill strong" style="width:${rPct}%"></div></div><strong>${rPct}% (${st.correct_count})</strong></div>
            <div class="an-bar-row"><span>❌ ভুল</span><div class="progress-track"><div class="progress-fill weak" style="width:${wPct}%"></div></div><strong>${wPct}% (${st.wrong_count})</strong></div>
            <div class="an-bar-row"><span>⏭ স্কিপ</span><div class="progress-track"><div class="progress-fill mid" style="width:${sPct}%"></div></div><strong>${sPct}% (${st.skipped_count})</strong></div>
          </div>
        `;
      });
    });
  }

  function computeWeakSubjects() {
    const subjMap = {};
    (cloud.attempts || []).forEach(a => {
      Object.entries(a.subject_breakdown || {}).forEach(([k, v]) => {
        if (!subjMap[k]) subjMap[k] = { right: 0, wrong: 0, total: 0 };
        subjMap[k].right += Number(v.right || 0);
        subjMap[k].wrong += Number(v.wrong || 0);
        subjMap[k].total += Number(v.total || 0);
      });
    });
    return Object.entries(subjMap)
      .map(([name, s]) => {
        const att = s.right + s.wrong;
        return { name, ...s, pct: att > 0 ? Math.round((s.right / att) * 100) : 0 };
      })
      .sort((a, b) => a.pct - b.pct);
  }

  function getGrowthTier(pct) {
    const n = Number(pct || 0);
    if (n >= 80) {
      return { key: 'mastery', icon: '🏆', label: 'মাস্টারি জোন', color: '#0d9488', msg: 'অসাধারণ দক্ষতা! ক্যাডার মানের প্রস্তুতি ধরে রাখুন।' };
    }
    if (n >= 60) {
      return { key: 'advancing', icon: '🚀', label: 'দারুণ অগ্রগতি', color: '#0284c7', msg: 'চমৎকার গতি! আরেকটু ঝালাই করলেই শীর্ষ স্তরে পৌঁছাবেন।' };
    }
    if (n >= 35) {
      return { key: 'rising', icon: '📈', label: 'গড়ে উঠছে', color: '#d97706', msg: 'ভালো অগ্রগতি! ব্যাখ্যাগুলো একবার দেখলেই স্কোর দ্রুত বাড়বে।' };
    }
    return { key: 'foundation', icon: '🌱', label: 'ফাউন্ডেশন ধাপ', color: '#6366f1', msg: 'দারুণ সাহসী শুরু! প্রতিটি চেষ্টাই আপনাকে ১ ধাপ এগিয়ে নিচ্ছে — আজকের শেখাই আগামীর শক্তি!' };
  }

  function renderMiniRingSvg(pct, color, size = 48, stroke = 4.5, labelText = null) {
    const num = Math.min(100, Math.max(0, Number(pct || 0)));
    const r = (size - stroke * 2) / 2;
    const c = 2 * Math.PI * r;
    const visualPct = num === 0 ? 0 : Math.max(num, 6);
    const offset = c * (1 - visualPct / 100);
    const display = labelText !== null ? labelText : `${Math.round(num)}%`;
    return `
      <div class="mini-ring-wrap" style="width:${size}px;height:${size}px;">
        <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
          <circle class="mini-ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"${num === 0 ? ' stroke-dasharray="3 3"' : ''}></circle>
          ${num > 0 ? `<circle class="mini-ring-prog" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>` : ''}
        </svg>
        <span class="mini-ring-val" style="color:${color};font-size:${size >= 54 ? '12.5px' : '11px'};">${display}</span>
      </div>
    `;
  }

  function renderJourneySparkline(attempts) {
    const recent = [...attempts].slice(0, 10).reverse();
    if (recent.length < 2) return '';
    const W = 440, H = 96, padX = 18, padTop = 14, padBot = 20;
    const plotW = W - padX * 2;
    const plotH = H - padTop - padBot;
    const step = plotW / Math.max(1, recent.length - 1);
    const pts = recent.map((a, i) => {
      const pct = Math.min(100, Math.max(0, Number(a.accuracy_pct || 0)));
      const x = padX + i * step;
      const y = padTop + plotH * (1 - pct / 100);
      return { x, y, pct, title: a.exam_title, tier: getGrowthTier(pct) };
    });
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)},${padTop + plotH} L${pts[0].x.toFixed(1)},${padTop + plotH} Z`;
    const targetY = padTop + plotH * 0.4; // 60% line
    return `
      <div class="exam-sparkline-box">
        <div class="row-gap" style="justify-content:space-between;margin-bottom:4px;">
          <span class="small" style="font-weight:700;color:var(--navy);">📈 সাম্প্রতিক ${recent.length}টি পরীক্ষার অগ্রগতির গ্রাফ</span>
          <span class="small muted">লক্ষ্যমাত্রা: ৬০%+ (ডটেড লাইন)</span>
        </div>
        <svg class="exam-sparkline-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="Exam Accuracy Journey Chart">
          <defs>
            <linearGradient id="ejAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="#6366f1" stop-opacity="0.03"></stop>
            </linearGradient>
          </defs>
          <line x1="${padX}" y1="${targetY}" x2="${W - padX}" y2="${targetY}" stroke="#0284c7" stroke-opacity="0.35" stroke-dasharray="4 4" stroke-width="1.2"></line>
          <path d="${areaD}" fill="url(#ejAreaGrad)"></path>
          <path d="${lineD}" fill="none" stroke="#0d9488" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
          ${pts.map((p, idx) => `
            <g>
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.2" fill="${p.tier.color}" stroke="#fff" stroke-width="1.6">
                <title>${esc(p.title)}: ${p.pct}% (${p.tier.label})</title>
              </circle>
              <text x="${p.x.toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="9.5" fill="#64748b">#${attempts.length - recent.length + idx + 1}</text>
            </g>
          `).join('')}
        </svg>
      </div>
    `;
  }

  let profileHistoryFilter = 'all';
  let profileHistoryShowAll = false;

  function resolveSubjectIdByName(rawName) {
    const clean = String(rawName || '').toLowerCase().trim();
    const subjects = cloud.allCatalog?.subjects || [];
    if (!subjects.length || !clean) return null;
    const exact = subjects.find(s => {
      const sn = String(s.name || '').toLowerCase();
      return sn === clean || sn.split('(')[0].trim() === clean || s.id === clean;
    });
    if (exact) return exact.id;
    const partial = subjects.find(s => {
      const sn = String(s.name || '').toLowerCase();
      return sn.includes(clean) || clean.includes(sn.split('(')[0].trim());
    });
    return partial?.id || null;
  }

  function getSubjectAccuracyFor(subjName, subjId) {
    const stats = computeWeakSubjects();
    if (!stats.length) return null;
    const cleanName = String(subjName || '').toLowerCase().split('(')[0].trim();
    const match = stats.find(s => {
      const sn = String(s.name || '').toLowerCase().split('(')[0].trim();
      return (cleanName && (sn === cleanName || sn.includes(cleanName) || cleanName.includes(sn)))
        || (subjId && resolveSubjectIdByName(s.name) === subjId);
    });
    if (!match) return null;
    const attempted = Number(match.right || 0) + Number(match.wrong || 0);
    return attempted > 0 ? { acc: Number(match.pct || 0), attempted } : null;
  }

  function getWeeklyResetCountdown() {
    const now = new Date();
    const dhakaNow = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
    const day = dhakaNow.getDay(); // 0=Sun..6=Sat
    const daysLeft = (7 - day) % 7;
    const endOfWeek = new Date(dhakaNow);
    endOfWeek.setDate(dhakaNow.getDate() + daysLeft);
    endOfWeek.setHours(23, 59, 59, 999);
    const diffMs = Math.max(0, endOfWeek - dhakaNow);
    const d = Math.floor(diffMs / 86400000);
    const h = Math.floor((diffMs % 86400000) / 3600000);
    return d > 0 ? `${d} দিন ${h} ঘণ্টা` : `${h} ঘণ্টা`;
  }

  function renderPostExamCoachHtml(examTitle, right, wrong, skipped) {
    const mot = pickMotivation();
    const total = Math.max(1, right + wrong + skipped);
    const acc = (right + wrong) > 0 ? Math.round((right / (right + wrong)) * 100) : 0;
    const tier = getGrowthTier(acc);
    const tip = acc >= 80
      ? 'দারুণ পারফরম্যান্স! এখন কঠিন (Hard) ও ট্র্যাপ প্রশ্নগুলোতে ফোকাস করুন এবং নেগেটিভ মার্ক কমিয়ে শীর্ষে পৌঁছান।'
      : acc >= 60
        ? 'ভালো অগ্রগতি! যে কয়েকটি প্রশ্নে দ্বিধা ছিল সেগুলোর "📖 বইয়ের উৎস" খুলে মূল অংশটি দাগিয়ে ১০ মিনিট রিভিশন দিন।'
        : acc >= 35
          ? 'সুন্দর এগিয়ে যাচ্ছেন! আজকের এই ব্যাখ্যাগুলো একবার পড়ে নিলেই পরের পরীক্ষায় স্কোর চোখে পড়ার মতো বাড়বে।'
          : 'দারুণ সাহসী শুরু — প্রতিটি চেষ্টাই শেখার সেরা ধাপ! আজ চাপ না নিয়ে শুধু ব্যাখ্যাগুলো পড়ে ও দাগিয়ে রাখুন, পরের বারে নিজেই পার্থক্য দেখবেন।';
    return `
      <div class="coach-motivation-card bn-text">
        <div class="coach-col">
          <div class="coach-title">${tier.icon} স্মার্ট গ্রোথ কোচ (${esc(examTitle)})</div>
          <p class="small" style="margin:4px 0 0;">${tip}${wrong > 0 ? ` <span class="muted">(${wrong}টি রিভিশনযোগ্য • ${skipped}টি স্কিপ • নির্ভুলতা ${acc}% / ${total}Q)</span>` : ''}</p>
        </div>
        <div class="coach-col coach-mot-box">
          <div class="coach-mot-quote">“${esc(mot.quote)}”</div>
          <div class="coach-mot-fact"><strong>💡 ক্যাডার তথ্য (${esc(mot.tag)}):</strong> ${esc(mot.fact)}</div>
        </div>
      </div>
    `;
  }

  function openCertificateModal() {
    if (!cloud.profile) return;
    const modal = document.getElementById('examReviewModal');
    const body = document.getElementById('examReviewBody');
    if (!modal || !body) return;
    const p = cloud.profile;
    const rk = getRankForXp(p.xp_points || 50);
    const totalExams = (cloud.attempts || []).length;
    const masteredCh = (p.mastered_topics || []).length;
    const dateStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    modal.classList.remove('hidden');
    body.innerHTML = `
      <div class="cert-wrap" id="printableCert">
        <div class="cert-border">
          <div class="cert-logo">অ</div>
          <div class="cert-org">অধ্যবসায় • ১০০% ফ্রি জব ও বিসিএস স্টাডি প্ল্যাটফর্ম</div>
          <h2 class="cert-title">কৃতিত্ব সনদপত্র (Certificate of Dedication)</h2>
          <p class="cert-sub">এই মর্মে প্রত্যয়ন করা যাচ্ছে যে,</p>
          <div class="cert-name">${esc(p.full_name)}</div>
          <p class="cert-desc bn-text">
            নিয়মিত অধ্যবসায় ও মেধার মাধ্যমে <strong>${esc(rk.cur.icon)} ${esc(rk.cur.title)}</strong> পদমর্যাদা অর্জন করেছেন।
          </p>
          <div class="cert-metrics">
            <div><span>Study XP</span><strong>${rk.xp}</strong></div>
            <div><span>মোট পরীক্ষা</span><strong>${totalExams}</strong></div>
            <div><span>অধ্যায় সম্পন্ন</span><strong>${masteredCh}</strong></div>
            <div><span>স্টাডি স্ট্রিক</span><strong>🔥 ${p.study_streak || 0} দিন</strong></div>
          </div>
          <div class="cert-footer">
            <span>তারিখ: ${esc(dateStr)}</span>
            <span>oddhoboshay • Free Merit Platform</span>
          </div>
        </div>
      </div>
      <div style="text-align:center;margin-top:14px;">
        <button class="btn btn-primary" id="btnPrintCert">🖨 Print / Save Certificate PDF</button>
      </div>
    `;
    body.querySelector('#btnPrintCert')?.addEventListener('click', () => window.print());
  }

  const MISTAKE_META_FALLBACK_KEY = 'oddhoboshay_mistake_meta_v1';
  function getMistakeMetaMap() {
    if (window.StudyTools?.getMistakeMetaStore) {
      return window.StudyTools.getMistakeMetaStore() || {};
    }
    try { return JSON.parse(localStorage.getItem(MISTAKE_META_FALLBACK_KEY) || '{}') || {}; } catch { return {}; }
  }
  function saveMistakeMetaMap(map) {
    if (window.StudyTools?.setMistakeMetaStore) {
      window.StudyTools.setMistakeMetaStore(map);
    } else {
      try { localStorage.setItem(MISTAKE_META_FALLBACK_KEY, JSON.stringify(map || {})); } catch {}
    }
  }

  async function upsertMistakes(wrongItems) {
    if (!cloud.user?.id || !wrongItems.length) return;
    const dedupMap = new Map();
    const meta = getMistakeMetaMap();
    const nowIso = new Date().toISOString();
    wrongItems.forEach(({ q, chosen, subj }) => {
      const qHash = hashQuestion(q.q);
      const prevMeta = meta[qHash] || { missCount: 0, streak: 0 };
      meta[qHash] = {
        missCount: Number(prevMeta.missCount || 0) + 1,
        streak: 0,
        updatedAt: nowIso
      };
      if (!dedupMap.has(qHash)) {
        dedupMap.set(qHash, {
          user_id: cloud.user.id,
          question_hash: qHash,
          question_text: q.q,
          options: q.options || [],
          correct_ans: q.ans,
          chosen_ans: chosen ?? null,
          explanation: q.exp || '',
          source_tag: q.tag || q.examTag || subj || 'Exam',
          subject_name: subj || 'General',
          mastered: false,
          updated_at: nowIso
        });
      }
    });
    saveMistakeMetaMap(meta);
    const payload = [...dedupMap.values()];
    try {
      await sbFetch('/rest/v1/mistake_bank?on_conflict=user_id,question_hash', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(payload)
      });
      const fresh = await sbFetch(`/rest/v1/mistake_bank?user_id=eq.${encodeURIComponent(cloud.user.id)}&order=updated_at.desc&limit=400`);
      if (Array.isArray(fresh)) {
        cloud.mistakes = fresh.filter(r => !r.mastered);
        cloud.masteredMistakes = fresh.filter(r => r.mastered);
      }
      updateAuthUI();
    } catch (err) {
      console.warn('Mistake sync warning:', err.message);
    }
  }

  async function saveSingleMistake(qObj, sourceLabel, chosenAns = null) {
    if (!cloud.user?.id) return;
    await upsertMistakes([{ q: qObj, chosen: chosenAns, subj: sourceLabel || qObj.tag || 'Practice' }]);
  }

  async function syncMasteredTopics(topicsArr) {
    if (!cloud.user?.id) return;
    try {
      await sbFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(cloud.user.id)}`, {
        method: 'PATCH',
        headers: { 'Prefer': 'return=minimal' },
        body: JSON.stringify({ mastered_topics: topicsArr })
      });
      if (cloud.profile) cloud.profile.mastered_topics = topicsArr;
    } catch {}
  }

  async function reportQuestion(sourceLabel, questionText) {
    if (!requireAuth(() => reportQuestion(sourceLabel, questionText), 'ভুল প্রশ্ন রিপোর্ট করতে অনুগ্রহ করে লগইন করুন।')) return;
    const note = window.prompt('এই প্রশ্নে কী সমস্যা বা ভুল আছে তা সংক্ষেপে লিখুন (যেমন: সঠিক উত্তর B হবে / বানান ভুল):');
    if (!note || !note.trim()) return;
    try {
      await sbFetch('/rest/v1/question_reports', {
        method: 'POST',
        headers: { 'Prefer': 'return=minimal' },
        body: JSON.stringify({
          user_id: cloud.user.id,
          source_label: String(sourceLabel || 'MCQ').slice(0, 120),
          question_text: String(questionText || '').slice(0, 600),
          issue_note: note.trim().slice(0, 600)
        })
      });
      toast('🚩 ধন্যবাদ! আপনার রিপোর্ট অ্যাডমিনের কাছে পাঠানো হয়েছে।');
    } catch (err) {
      toast('রিপোর্ট পাঠাতে সমস্যা হয়েছে: ' + err.message);
    }
  }

  // ==================== AUTH GATE & MODAL ====================
  function requireAuth(onSuccess, customMsg) {
    if (cloud.user) return true;
    cloud.pendingAfterAuth = typeof onSuccess === 'function' ? onSuccess : null;
    openAuthModal('login', customMsg);
    return false;
  }

  function openAuthModal(mode = 'login', reasonMsg = '') {
    cloud.authMode = mode;
    const modal = document.getElementById('authModal');
    if (!modal) return;
    if (window.StudyTools?.closeMobileDrawer) window.StudyTools.closeMobileDrawer();
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    renderAuthModalBody(reasonMsg);
    modal.scrollTop = 0;
    const card = modal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
  }

  function closeAuthModal() {
    document.getElementById('authModal')?.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }

  function renderAuthModalBody(reasonMsg = '') {
    const body = document.getElementById('authModalBody');
    if (!body) return;
    const m = cloud.authMode;
    body.innerHTML = `
      ${reasonMsg ? `<div class="auth-reason-banner bn-text">🔐 ${esc(reasonMsg)}</div>` : ''}
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${m === 'login' ? 'active' : ''}" data-amode="login">🔑 লগইন</button>
        <button type="button" class="auth-tab ${m === 'signup' ? 'active' : ''}" data-amode="signup">✨ সাইন-আপ</button>
        <button type="button" class="auth-tab ${m === 'forgot' ? 'active' : ''}" data-amode="forgot">🔄 রিসেট</button>
      </div>

      <div id="authErrorBox" class="auth-error hidden"></div>
      <div id="authSuccessBox" class="auth-success hidden"></div>

      ${m === 'login' ? `
        <form id="authLoginForm" class="auth-form">
          <div class="form-group">
            <label class="form-label" for="loginIdentifier">Gmail অথবা মোবাইল নম্বর</label>
            <input type="text" id="loginIdentifier" class="text-input" placeholder="name@gmail.com অথবা 017XXXXXXXX" required autocomplete="username" inputmode="email" autocapitalize="none" autocorrect="off" />
          </div>
          <div class="form-group">
            <label class="form-label" for="loginPassword">পাসওয়ার্ড</label>
            <div class="pwd-input-wrap">
              <input type="password" id="loginPassword" class="text-input" placeholder="আপনার পাসওয়ার্ড দিন" required autocomplete="current-password" />
              <button type="button" class="pwd-eye-btn" data-toggle-pwd="loginPassword" aria-label="Show or hide password">👁</button>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-full" id="btnAuthSubmit">লগইন করুন →</button>
          <p class="small muted bn-text" style="text-align:center;margin-top:8px;">
            অ্যাকাউন্ট নেই? <button type="button" class="link-btn" data-amode="signup">ফ্রি নতুন অ্যাকাউন্ট খুলুন</button>
          </p>
        </form>
      ` : m === 'signup' ? `
        <form id="authSignupForm" class="auth-form">
          <div class="form-group">
            <label class="form-label" for="suName">পূর্ণ নাম (Full Name) *</label>
            <input type="text" id="suName" class="text-input" placeholder="যেমন: Obayed Hasan" required autocomplete="name" />
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="suEmail">Gmail / Email *</label>
              <input type="email" id="suEmail" class="text-input" placeholder="yourname@gmail.com" required autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" />
            </div>
            <div class="form-group">
              <label class="form-label" for="suPhone">মোবাইল নম্বর (বাংলাদেশ) *</label>
              <input type="tel" id="suPhone" class="text-input" placeholder="017XXXXXXXX" required inputmode="tel" autocomplete="tel" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="suPassword">পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *</label>
            <div class="pwd-input-wrap">
              <input type="password" id="suPassword" class="text-input" placeholder="••••••••" minlength="6" required autocomplete="new-password" />
              <button type="button" class="pwd-eye-btn" data-toggle-pwd="suPassword" aria-label="Show or hide password">👁</button>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-full" id="btnAuthSubmit">ফ্রি অ্যাকাউন্ট তৈরি করুন →</button>
          <p class="small muted bn-text" style="text-align:center;margin-top:6px;">
            ১০০% ফ্রি! আপনার অ্যাকাউন্টে BCS, Bank, EEE, IT, NSI ও ৯ম–২০তম গ্রেডের সব পরীক্ষা উন্মুক্ত থাকবে।
          </p>
        </form>
      ` : `
        <form id="authForgotForm" class="auth-form">
          <p class="small muted bn-text" style="margin-bottom:8px;">আপনার রেজিস্টার্ড Gmail ঠিকানা দিন — পাসওয়ার্ড রিসেট লিংক ইমেইলে পাঠানো হবে।</p>
          <div class="form-group">
            <label class="form-label" for="fgEmail">Gmail ঠিকানা</label>
            <input type="email" id="fgEmail" class="text-input" placeholder="yourname@gmail.com" required inputmode="email" autocapitalize="none" />
          </div>
          <button type="submit" class="btn btn-primary btn-full" id="btnAuthSubmit">রিসেট লিংক পাঠান</button>
        </form>
      `}
    `;

    body.querySelectorAll('.pwd-eye-btn').forEach(eye => {
      eye.addEventListener('click', () => {
        const inp = body.querySelector('#' + eye.dataset.togglePwd);
        if (!inp) return;
        const isPwd = inp.type === 'password';
        inp.type = isPwd ? 'text' : 'password';
        eye.textContent = isPwd ? '🙈' : '👁';
      });
    });

    body.querySelectorAll('[data-amode]').forEach(btn => {
      btn.addEventListener('click', () => {
        cloud.authMode = btn.dataset.amode;
        renderAuthModalBody(reasonMsg);
      });
    });

    const errBox = body.querySelector('#authErrorBox');
    const okBox = body.querySelector('#authSuccessBox');
    const showErr = (msg) => { errBox.textContent = msg; errBox.classList.remove('hidden'); okBox.classList.add('hidden'); };
    const showOk = (msg) => { okBox.textContent = msg; okBox.classList.remove('hidden'); errBox.classList.add('hidden'); };

    const loginForm = body.querySelector('#authLoginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = body.querySelector('#btnAuthSubmit');
        btn.disabled = true; btn.textContent = 'যাচাই হচ্ছে...';
        try {
          await signIn({
            identifier: body.querySelector('#loginIdentifier').value,
            password: body.querySelector('#loginPassword').value
          });
          closeAuthModal();
          toast(`স্বাগতম, ${cloud.profile?.full_name || 'User'}! 🎉`);
          if (cloud.pendingAfterAuth) {
            const fn = cloud.pendingAfterAuth;
            cloud.pendingAfterAuth = null;
            fn();
          } else {
            refreshCurrentView();
          }
        } catch (err) {
          showErr(err.message);
        } finally {
          btn.disabled = false; btn.textContent = 'লগইন করুন →';
        }
      });
    }

    const signupForm = body.querySelector('#authSignupForm');
    if (signupForm) {
      signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = body.querySelector('#btnAuthSubmit');
        btn.disabled = true; btn.textContent = 'অ্যাকাউন্ট তৈরি হচ্ছে...';
        try {
          const res = await signUp({
            fullName: body.querySelector('#suName').value,
            email: body.querySelector('#suEmail').value,
            phone: body.querySelector('#suPhone').value,
            targetExam: 'All Govt & Job Exams',
            password: body.querySelector('#suPassword').value
          });
          if (res.needsConfirmation) {
            showOk('✅ অ্যাকাউন্ট তৈরি হয়েছে! আপনার Gmail-এ পাঠানো কনফার্মেশন লিংকে ক্লিক করে লগইন করুন।');
          } else {
            closeAuthModal();
            toast(`🎉 স্বাগতম ${cloud.profile?.full_name || ''}! আপনার ফ্রি অ্যাকাউন্ট চালু হয়েছে।`);
            if (cloud.pendingAfterAuth) {
              const fn = cloud.pendingAfterAuth;
              cloud.pendingAfterAuth = null;
              fn();
            } else {
              switchToView('profile');
            }
          }
        } catch (err) {
          showErr(err.message);
        } finally {
          btn.disabled = false; btn.textContent = 'ফ্রি অ্যাকাউন্ট তৈরি করুন →';
        }
      });
    }

    const forgotForm = body.querySelector('#authForgotForm');
    if (forgotForm) {
      forgotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = body.querySelector('#btnAuthSubmit');
        btn.disabled = true; btn.textContent = 'পাঠানো হচ্ছে...';
        try {
          await sendPasswordReset(body.querySelector('#fgEmail').value);
          showOk('✅ পাসওয়ার্ড রিসেট লিংক আপনার Gmail-এ পাঠানো হয়েছে (ইনবক্স ও স্প্যাম ফোল্ডার চেক করুন)।');
        } catch (err) {
          showErr(err.message);
        } finally {
          btn.disabled = false; btn.textContent = 'রিসেট লিংক পাঠান';
        }
      });
    }
  }

  function updateAuthUI() {
    const slot = document.getElementById('topbarAccountSlot');
    const adminNav = document.getElementById('navAdminBtn');
    const mistakeBadge = document.getElementById('navMistakeCount');

    if (cloud.user && cloud.profile) {
      if (slot) {
        slot.innerHTML = `
          <button class="account-pill" id="btnTopbarProfile" title="My Profile & Exam Dashboard">
            <span class="avatar-dot">${esc(getInitials(cloud.profile.full_name))}</span>
            <span class="account-pill-name">${esc(getShortDisplayName(cloud.profile.full_name))}</span>
            ${cloud.profile.study_streak > 0 ? `<span class="streak-mini">🔥${cloud.profile.study_streak}</span>` : ''}
          </button>
        `;
        slot.querySelector('#btnTopbarProfile')?.addEventListener('click', () => switchToView('profile'));
      }
      if (adminNav) {
        adminNav.classList.toggle('hidden', cloud.profile.role !== 'admin');
      }
      if (mistakeBadge) {
        mistakeBadge.textContent = String(cloud.mistakes.length);
      }
    } else {
      if (slot) {
        slot.innerHTML = `
          <button class="btn btn-primary btn-sm" id="btnTopbarLogin">🔐 Sign In / Sign Up</button>
        `;
        slot.querySelector('#btnTopbarLogin')?.addEventListener('click', () => openAuthModal('login'));
      }
      if (adminNav) adminNav.classList.add('hidden');
    }
    if (window.StudyTools?.syncMobileAuthUI) window.StudyTools.syncMobileAuthUI(Boolean(cloud.user && cloud.profile), cloud.profile);
    renderNoticeBanner();
  }

  function switchToView(viewName) {
    const btn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (btn) btn.click();
  }

  function refreshCurrentView() {
    const active = document.querySelector('.view-section.active')?.id;
    if (active === 'view-profile') renderProfileView();
    if (active === 'view-custom-exam') renderCustomExamView();
    if (active === 'view-leaderboard') renderLeaderboardView();
    if (active === 'view-mistake-bank') renderCloudMistakeBank();
    if (active === 'view-admin') renderAdminView();
  }

  // ==================== VIEW 11: USER PROFILE & ANALYTICS DASHBOARD (EXECUTIVE BENTO) ====================
  function getGreetingBn() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'শুভ সকাল';
    if (h >= 12 && h < 16) return 'শুভ দুপুর';
    if (h >= 16 && h < 19) return 'শুভ বিকাল';
    return 'শুভ রাত্রি';
  }

  // ==================== EDTECH DHAP-1: SRS, HEATMAP + STREAK FREEZE, HYBRID CONFIDENCE ====================
  const SRS_INTERVALS = [0, 1, 3, 7, 21]; // Box 0..4 days (Anki-style)
  const FREEZE_FALLBACK_KEY = 'oddhoboshay_streak_freeze_v1';

  function getDhakaDateKey(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86400000);
    return d.toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
  }

  function dateKeyDiffDays(aKey, bKey) {
    const a = Date.parse(`${aKey}T00:00:00Z`);
    const b = Date.parse(`${bKey}T00:00:00Z`);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
    return Math.round((a - b) / 86400000);
  }

  function getStreakFreezeState() {
    const curMonth = getDhakaDateKey(0).slice(0, 7);
    let raw = null;
    if (window.StudyTools?.getStreakFreezeStore) {
      raw = window.StudyTools.getStreakFreezeStore();
    } else {
      try { raw = JSON.parse(localStorage.getItem(FREEZE_FALLBACK_KEY) || 'null'); } catch {}
    }
    if (!raw || raw.month !== curMonth) {
      const frozenDays = Array.isArray(raw?.frozenDays) ? raw.frozenDays.slice(-60) : [];
      return { month: curMonth, remaining: 2, frozenDays };
    }
    return {
      month: curMonth,
      remaining: Math.max(0, Math.min(2, Number(raw.remaining ?? 2))),
      frozenDays: Array.isArray(raw.frozenDays) ? raw.frozenDays.slice(-60) : []
    };
  }

  function saveStreakFreezeState(obj) {
    if (window.StudyTools?.setStreakFreezeStore) {
      window.StudyTools.setStreakFreezeStore(obj);
    } else {
      try { localStorage.setItem(FREEZE_FALLBACK_KEY, JSON.stringify(obj)); } catch {}
    }
  }

  function computeDueItems() {
    const todayKey = getDhakaDateKey(0);
    const meta = getMistakeMetaMap();
    const out = [];
    const seen = new Set();

    (cloud.mistakes || []).forEach(m => {
      const qHash = m.question_hash || hashQuestion(m.question_text);
      const mm = meta[qHash] || {};
      if (!mm.nextReviewAt || mm.nextReviewAt <= todayKey) {
        out.push(m);
        seen.add(m.id);
      }
    });

    (cloud.masteredMistakes || []).forEach(m => {
      if (seen.has(m.id)) return;
      const qHash = m.question_hash || hashQuestion(m.question_text);
      const mm = meta[qHash] || {};
      const box = Number(mm.srsBox || 0);
      if (mm.nextReviewAt && mm.nextReviewAt <= todayKey) {
        out.push(m);
      } else if (!mm.nextReviewAt && box < 4) {
        const updKey = (m.updated_at || '').slice(0, 10) || todayKey;
        const waitDays = SRS_INTERVALS[Math.min(4, Math.max(1, box || 1))];
        if (dateKeyDiffDays(todayKey, updKey) >= waitDays) {
          out.push(m);
        }
      }
    });

    return out;
  }

  function formatSrsBadgeHtml(metaEntry, todayKey) {
    const box = Math.min(4, Math.max(0, Number(metaEntry?.srsBox || 0)));
    const next = metaEntry?.nextReviewAt || '';
    const boxLbl = box > 0 ? `<span class="srs-box-pill">Box ${box}/4 (${SRS_INTERVALS[box]}d)</span>` : '';
    if (!next || next <= todayKey) {
      return `${boxLbl}<span class="srs-due-pill">🔔 আজ রিভিশনের সময়</span>`;
    }
    const diff = dateKeyDiffDays(next, todayKey);
    const txt = diff === 1 ? 'আগামীকাল রিভিশন' : `${diff} দিন পর রিভিশন`;
    return `${boxLbl}<span class="srs-future-pill">📅 ${txt}</span>`;
  }

  function renderHeatmapCardHtml(attempts, profile) {
    const todayKey = getDhakaDateKey(0);
    const yesterdayKey = getDhakaDateKey(-1);
    const freeze = getStreakFreezeState();
    const frozenSet = new Set(freeze.frozenDays || []);

    // Gather Pomodoro minutes by day
    let pomoHist = {};
    try {
      const localP = JSON.parse(localStorage.getItem('oddhoboshay_pomodoro_v1') || '{}');
      pomoHist = { ...(profile?.pomodoro_data?.history || {}), ...(localP?.history || {}) };
    } catch {
      pomoHist = profile?.pomodoro_data?.history || {};
    }

    const examByDay = {};
    (attempts || []).forEach(a => {
      if (!a.created_at) return;
      const dKey = new Date(a.created_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
      if (!examByDay[dKey]) examByDay[dKey] = { exams: 0, qs: 0 };
      examByDay[dKey].exams++;
      examByDay[dKey].qs += Number(a.total_questions || 0);
    });

    let activeDays = 0;
    let total30Exams = 0;
    let total30Min = 0;
    const cells = [];

    for (let off = -29; off <= 0; off++) {
      const key = getDhakaDateKey(off);
      const ex = examByDay[key] || { exams: 0, qs: 0 };
      const pMin = Number(pomoHist[key]?.minutes || 0);
      const isFrozen = frozenSet.has(key);
      const isToday = off === 0;
      const score = ex.exams * 25 + Math.min(60, ex.qs) + pMin;

      let lvl = 0;
      if (score >= 90) lvl = 4;
      else if (score >= 55) lvl = 3;
      else if (score >= 25) lvl = 2;
      else if (score > 0) lvl = 1;

      if (lvl > 0 || isFrozen) activeDays++;
      total30Exams += ex.exams;
      total30Min += pMin;

      const tip = isFrozen
        ? `📅 ${key} • 🧊 Streak Freeze সুরক্ষিত`
        : `📅 ${key} • ${ex.exams} পরীক্ষা (${ex.qs} প্রশ্ন) • ${pMin} মি. পড়া`;
      cells.push({ key, lvl, isFrozen, isToday, tip, dayNum: Number(key.slice(8, 10)) });
    }

    const yActive = Boolean((examByDay[yesterdayKey]?.exams || 0) > 0 || Number(pomoHist[yesterdayKey]?.minutes || 0) > 0);
    const canFreezeYesterday = !yActive && !frozenSet.has(yesterdayKey) && freeze.remaining > 0;

    return `
      <section class="prof-section-card prof-heatmap-card">
        <div class="prof-card-head" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div>
            <span class="prof-card-eyebrow">🔥 ৩০ দিনের স্টাডি হিটম্যাপ ও স্ট্রিক প্রোটেকশন</span>
            <div class="small muted" style="margin-top:2px;">প্রতিদিন ছোট্ট একটু অগ্রগতিই আপনাকে ক্যাডার/জব জয়ের লক্ষ্যে এগিয়ে নেয়!</div>
          </div>
          <div class="row-gap" style="flex-wrap:wrap;gap:7px;">
            <span class="bcs-tag">✅ ${activeDays}/৩০ দিন সক্রিয়</span>
            <button type="button" class="hm-freeze-btn ${canFreezeYesterday ? 'is-ready' : ''}" id="btnUseStreakFreeze" ${canFreezeYesterday ? '' : 'disabled'}
              title="${canFreezeYesterday ? 'গতকাল ব্যস্ত ছিলেন? ১ ক্লিকে স্ট্রিক বাঁচান!' : 'মাসে ২টি ফ্রি Streak Freeze — গতকাল ফাঁকা থাকলেই ব্যবহার করতে পারবেন!'}">
              🧊 ${canFreezeYesterday ? `গতকাল Freeze করুন (${freeze.remaining}/২)` : `Streak Freeze: ${freeze.remaining}/২`}
            </button>
          </div>
        </div>
        <div class="hm-grid-30" role="grid" aria-label="Last 30 days study activity">
          ${cells.map(c => `
            <div class="hm-cell ${c.isFrozen ? 'is-frozen' : `lvl-${c.lvl}`} ${c.isToday ? 'is-today' : ''}" title="${esc(c.tip)}">
              <span>${c.isFrozen ? '🧊' : c.dayNum}</span>
            </div>
          `).join('')}
        </div>
        <div class="hm-footer">
          <span class="small muted">গত ৩০ দিনে: <strong>${total30Exams}টি পরীক্ষা</strong> • <strong>${total30Min} মিনিট</strong> স্টাডি টাইমার</span>
          <div class="hm-legend small muted">
            <span>কম</span>
            <i class="hm-dot lvl-0"></i>
            <i class="hm-dot lvl-1"></i>
            <i class="hm-dot lvl-2"></i>
            <i class="hm-dot lvl-3"></i>
            <i class="hm-dot lvl-4"></i>
            <span>বেশি</span>
            <i class="hm-dot is-frozen" title="Streak Freeze"></i>
          </div>
        </div>
      </section>
    `;
  }

  // Hybrid Smart Confidence Detector (UWorld-style: Silent Auto + Optional 1-Tap 🤔)
  function createConfidenceTracker() {
    return { flags: {}, changes: {}, lastTouchTs: Date.now(), durationsMs: {} };
  }

  function recordConfidenceAnswer(tracker, qIdx, prevChosen, newChosen) {
    if (!tracker) return;
    const now = Date.now();
    const elapsed = Math.max(0, now - Number(tracker.lastTouchTs || now));
    tracker.durationsMs[qIdx] = Number(tracker.durationsMs[qIdx] || 0) + elapsed;
    tracker.lastTouchTs = now;
    if (prevChosen !== undefined && prevChosen !== null && prevChosen !== newChosen) {
      tracker.changes[qIdx] = Number(tracker.changes[qIdx] || 0) + 1;
    }
  }

  function toggleConfidenceDoubt(tracker, qIdx) {
    if (!tracker) return false;
    tracker.flags[qIdx] = !tracker.flags[qIdx];
    return Boolean(tracker.flags[qIdx]);
  }

  function analyzeExamConfidence(questions, answers, tracker) {
    const tr = tracker || createConfidenceTracker();
    let confidentRight = 0;
    let wrongCount = 0;
    const luckyGuesses = [];
    const uncertainByIdx = {};

    (questions || []).forEach((q, idx) => {
      const chosen = answers[idx];
      if (chosen === undefined || chosen === null) return;
      const ansIdx = q.ans !== undefined ? q.ans : q.correct_ans;
      const qText = String(q.q || q.question_text || '');
      const manual = Boolean(tr.flags[idx]);
      const changes = Number(tr.changes[idx] || 0);
      const durMs = Number(tr.durationsMs[idx] || 0);
      const autoRushed = durMs > 0 && durMs < 1800 && qText.length >= 65;
      const autoLongWait = durMs > 60000;

      let reason = '';
      if (manual) reason = 'আপনি দ্বিধা মার্ক করেছেন';
      else if (changes >= 2) reason = `${changes} বার উত্তর বদলেছেন`;
      else if (autoRushed) reason = 'খুব দ্রুত উত্তর (আন্দাজ হতে পারে)';
      else if (autoLongWait) reason = 'দীর্ঘ সময় ভেবে উত্তর';

      if (chosen === ansIdx) {
        if (reason) {
          luckyGuesses.push({ q, idx, chosen, reason });
          uncertainByIdx[idx] = reason;
        } else {
          confidentRight++;
        }
      } else {
        wrongCount++;
      }
    });

    return { confidentRight, luckyGuesses, wrongCount, uncertainByIdx };
  }

  function renderConfidenceInsightsHtml(questions, answers, tracker, containerId = 'confBox') {
    const res = analyzeExamConfidence(questions, answers, tracker);
    if (res.confidentRight + res.luckyGuesses.length + res.wrongCount === 0) return '';
    return `
      <div class="confidence-insight-box bn-text" id="${esc(containerId)}">
        <div class="conf-head">
          <strong>🧠 স্মার্ট কনফিডেন্স অ্যানালাইসিস</strong>
          <span class="small muted">আন্দাজে সঠিক হওয়া প্রশ্নগুলোও ধরে ফেলা হয়েছে!</span>
        </div>
        <div class="conf-pills-row">
          <span class="conf-pill conf-ok">😎 নিশ্চিত সঠিক: <strong>${res.confidentRight}টি</strong></span>
          <span class="conf-pill conf-lucky">🎲 দ্বিধা/আন্দাজে সঠিক: <strong>${res.luckyGuesses.length}টি</strong></span>
          <span class="conf-pill conf-rev">📖 রিভিশনযোগ্য: <strong>${res.wrongCount}টি</strong></span>
        </div>
        ${res.luckyGuesses.length > 0 ? `
          <div class="conf-lucky-cta">
            <p class="small" style="margin:0;">
              💡 এই <strong>${res.luckyGuesses.length}টি</strong> প্রশ্ন সঠিক হয়েছে ঠিকই, কিন্তু দ্বিধা বা তাড়াহুড়োর চিহ্ন ছিল — এগুলো <strong>Mistake-to-Mastery Lab</strong>-এ রেখে দিলে পরীক্ষার হলে আর ভুল হবে না!
            </p>
            <button type="button" class="btn btn-sm btn-primary btn-save-lucky-guesses" data-conf-target="${esc(containerId)}">
              📌 দ্বিধা/আন্দাজে সঠিকগুলোও Mistake Lab-এ রাখুন (${res.luckyGuesses.length}টি)
            </button>
          </div>
        ` : `<p class="small muted" style="margin:6px 0 0;">✨ অসাধারণ! আপনার সঠিক উত্তরগুলোতে কোনো দ্বিধা বা তাড়াহুড়োর চিহ্ন পাওয়া যায়নি।</p>`}
      </div>
    `;
  }

  async function saveLuckyGuessesToBank(luckyGuesses, fallbackLabel = 'Confidence Review') {
    if (!cloud.user?.id) {
      toast('Mistake Lab-এ সেভ করতে অনুগ্রহ করে লগইন করুন।');
      return 0;
    }
    if (!Array.isArray(luckyGuesses) || !luckyGuesses.length) return 0;
    const items = luckyGuesses.map(({ q, chosen }) => ({
      q: {
        q: q.q || q.question_text,
        options: q.options || [],
        ans: q.ans !== undefined ? q.ans : q.correct_ans,
        exp: q.exp || q.explanation || '',
        tag: q.tag || q.source_tag || fallbackLabel
      },
      chosen,
      subj: q.subjectName || q.subject_name || fallbackLabel
    }));
    await upsertMistakes(items);
    toast(`📌 ${items.length}টি দ্বিধা/আন্দাজের প্রশ্ন Mistake-to-Mastery Lab-এ যোগ হয়েছে!`);
    return items.length;
  }

  function renderProfileView() {
    const el = document.getElementById('profileContainer');
    if (!el) return;

    if (!cloud.user || !cloud.profile) {
      el.innerHTML = `
        <div class="prof-guest-card bn-text">
          <div class="prof-guest-emblem">অ</div>
          <h2>অধ্যবসায় — আপনার ব্যক্তিগত স্টাডি ও এক্সাম ড্যাশবোর্ড</h2>
          <p class="muted">
            ফ্রি অ্যাকাউন্ট খুললেই পাবেন সব ক্যাটাগরির লাইভ OMR ও কাস্টম মডেল টেস্ট, তাৎক্ষণিক রেজাল্ট অ্যানালাইসিস, ক্লাউড Mistake Bank, স্টাডি স্ট্রিক ও লাইভ Leaderboard!
          </p>
          <div class="prof-guest-perks">
            <span>✅ ১০০% আজীবন ফ্রি</span>
            <span>📄 BPSC OMR Sheet</span>
            <span>☁️ ফোন-পিসি সিঙ্ক</span>
            <span>🧠 Smart Weakness Coach</span>
          </div>
          <div class="row-gap" style="justify-content:center;margin-top:20px;">
            <button class="btn btn-primary" id="btnProfileGuestSignup" style="padding:11px 22px;">✨ ফ্রি নতুন অ্যাকাউন্ট খুলুন</button>
            <button class="btn btn-outline" id="btnProfileGuestLogin" style="padding:11px 22px;">🔑 লগইন করুন</button>
          </div>
        </div>
      `;
      el.querySelector('#btnProfileGuestSignup')?.addEventListener('click', () => openAuthModal('signup'));
      el.querySelector('#btnProfileGuestLogin')?.addEventListener('click', () => openAuthModal('login'));
      return;
    }

    const p = cloud.profile;
    const attempts = cloud.attempts || [];
    const totalExams = attempts.length;
    const totalQs = attempts.reduce((s, a) => s + (a.total_questions || 0), 0);
    const totalRight = attempts.reduce((s, a) => s + (a.correct_count || 0), 0);
    const totalWrong = attempts.reduce((s, a) => s + (a.wrong_count || 0), 0);
    const totalAttempted = totalRight + totalWrong;
    const overallAccNum = totalAttempted > 0 ? Number(((totalRight / totalAttempted) * 100).toFixed(1)) : 0;
    const overallAcc = overallAccNum.toFixed(1);
    const bestScore = attempts.reduce((m, a) => Math.max(m, Number(a.net_score || 0)), 0).toFixed(2);
    const masteredCh = Array.isArray(p.mastered_topics) ? p.mastered_topics.length : 0;

    const subjStats = computeWeakSubjects();
    const rk = getRankForXp(p.xp_points || 50);
    const mot = pickMotivation();
    const refLink = `https://obayedhasanbubt.github.io/oddhoboshay/?ref=${p.referral_code || ''}`;
    const weakest = subjStats.slice(0, 3);

    // SVG circular accuracy ring math (radius = 52)
    const R = 52;
    const C = 2 * Math.PI * R;
    const overallTier = getGrowthTier(overallAccNum);
    const ringVisualPct = overallAccNum === 0 ? 0 : Math.max(overallAccNum, 5);
    const ringOffset = C * (1 - Math.min(100, ringVisualPct) / 100);
    const accColor = overallTier.color;
    const greeting = getGreetingBn();

    const masteryCnt = subjStats.filter(s => s.pct >= 80).length;
    const growingCnt = subjStats.filter(s => s.pct >= 35 && s.pct < 80).length;
    const focusCnt = subjStats.filter(s => s.pct < 35).length;

    const filteredAttempts = attempts.filter(a => {
      const pVal = Number(a.accuracy_pct || 0);
      if (profileHistoryFilter === 'strong') return pVal >= 60;
      if (profileHistoryFilter === 'review') return pVal < 60 || (a.wrong_count || 0) > 0;
      return true;
    });
    const visibleAttempts = profileHistoryShowAll ? filteredAttempts : filteredAttempts.slice(0, 8);
    const sparkHtml = renderJourneySparkline(attempts);
    const dueItems = computeDueItems();
    const heatmapHtml = renderHeatmapCardHtml(attempts, p);

    el.innerHTML = `
      ${p.is_blocked ? `<div class="trap-card" style="margin-bottom:14px;">🚫 আপনার অ্যাকাউন্টটি অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত করা হয়েছে।</div>` : ''}

      <div class="prof-dashboard bn-text">
        <!-- 1. EXECUTIVE HERO CARD -->
        <section class="prof-hero">
          <div class="prof-hero-top">
            <div class="prof-identity">
              <div class="prof-avatar-wrap">
                <div class="prof-avatar-circle">${esc(getInitials(p.full_name))}</div>
                <span class="prof-avatar-rank" title="${esc(rk.cur.title)}">${rk.cur.icon}</span>
              </div>
              <div class="prof-id-copy">
                <div class="prof-greeting">${greeting} 👋</div>
                <h2 class="prof-name">${esc(p.full_name)}</h2>
                <div class="prof-badges">
                  ${p.role === 'admin' ? `<span class="prof-pill prof-pill-gold">👑 Admin</span>` : `<span class="prof-pill">🎓 Candidate</span>`}
                  <span class="prof-pill">🔥 ${p.study_streak || 0} দিন স্ট্রিক</span>
                  <span class="prof-pill">✨ ${rk.xp} XP</span>
                  <span class="prof-pill">${rk.cur.icon} ${esc(rk.cur.title.split('(')[0].trim())}</span>
                </div>
                <div class="prof-meta-strip">
                  <span>📧 ${esc(p.email)}</span>
                  ${p.phone ? `<span>📱 ${esc(p.phone)}</span>` : ''}
                  <span>📅 যোগদান: ${esc(formatDateBn(p.created_at).split(',')[0])}</span>
                </div>
              </div>
            </div>
            <div class="prof-hero-actions">
              <button class="prof-ghost-btn" id="btnToggleEditProfile" title="Edit Profile">✏️ প্রোফাইল</button>
              <button class="prof-ghost-btn" id="btnOpenCertModal" title="Printable Certificate">📜 সনদ</button>
              <button class="prof-ghost-btn prof-ghost-danger" id="btnProfileLogout" title="Logout">🚪 লগআউট</button>
            </div>
          </div>

          <div class="prof-quick-ribbon">
            <button class="prof-rib-btn prof-rib-primary" id="btnGoCustomExam">🎯 নতুন কাস্টম টেস্ট</button>
            <button class="prof-rib-btn" id="btnGoMistakes">🎯 Mistake Lab <span class="prof-rib-cnt">${cloud.mistakes.length}</span></button>
            ${dueItems.length > 0 ? `<button class="prof-rib-btn" id="btnGoDueReview">📅 আজকের রিভিশন <span class="prof-rib-cnt">${dueItems.length}</span></button>` : ''}
            <button class="prof-rib-btn" id="btnGoFlashcards">🃏 3D Flashcards</button>
            <button class="prof-rib-btn" id="btnGoLeaderboard">🏆 Leaderboard</button>
            ${p.role === 'admin' ? `<button class="prof-rib-btn prof-rib-admin" id="btnGoAdmin">👑 Admin Panel</button>` : ''}
          </div>
        </section>

        <!-- COLLAPSIBLE EDIT PROFILE FORM -->
        <div id="editProfilePanel" class="prof-section-card hidden">
          <h4 style="margin:0 0 12px;color:var(--navy);">✏️ প্রোফাইল তথ্য আপডেট করুন</h4>
          <form id="editProfileForm" class="form-grid-3">
            <div>
              <label class="form-label">পূর্ণ নাম</label>
              <input type="text" id="epName" class="text-input" value="${esc(p.full_name)}" required />
            </div>
            <div>
              <label class="form-label">মোবাইল নম্বর</label>
              <input type="tel" id="epPhone" class="text-input" value="${esc(p.phone || '')}" placeholder="017XXXXXXXX" />
            </div>
            <div>
              <label class="form-label">Target Exam</label>
              <select id="epTarget" class="select-input">
                ${['BCS Cadre', 'EEE Power & BCS Tech', 'Bangladesh Bank & Bank', 'IT & CSE Govt/Bank', 'NSI & IBA Faculty', '9th-20th Grade Govt']
                  .map(opt => `<option value="${esc(opt)}" ${p.target_exam === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
              </select>
            </div>
            <div style="grid-column:1/-1;" class="row-gap">
              <button type="submit" class="btn btn-primary btn-sm">✓ Save Changes</button>
              <button type="button" class="btn btn-outline btn-sm" id="btnCancelEditProfile">Cancel</button>
            </div>
          </form>
        </div>

        <!-- 2. BENTO ANALYTICS TOP ROW: ACCURACY RING + 6 REFINED KPIs -->
        <section class="prof-bento-top">
          <div class="prof-ring-card">
            <div class="prof-card-eyebrow">সার্বিক পারফরম্যান্স</div>
            <div class="prof-ring-wrap">
              <svg class="prof-ring-svg" viewBox="0 0 130 130" aria-label="Overall Accuracy">
                <circle class="prof-ring-track" cx="65" cy="65" r="${R}"${overallAccNum === 0 ? ' stroke-dasharray="5 5"' : ''}></circle>
                ${overallAccNum > 0 ? `<circle class="prof-ring-prog" cx="65" cy="65" r="${R}"
                  stroke="${accColor}"
                  stroke-dasharray="${C.toFixed(1)}"
                  stroke-dashoffset="${ringOffset.toFixed(1)}"></circle>` : ''}
              </svg>
              <div class="prof-ring-center">
                <strong class="prof-ring-val" style="color:${accColor};">${overallAcc}%</strong>
                <span class="prof-ring-lbl">${overallTier.icon} ${overallTier.label}</span>
              </div>
            </div>
            <div class="prof-ring-foot">
              <div><span class="small muted">সেরা স্কোর</span><strong>${bestScore}</strong></div>
              <div><span class="small muted">অধ্যায় সম্পন্ন</span><strong>${masteredCh}</strong></div>
            </div>
          </div>

          <div class="prof-kpi-grid">
            <div class="prof-kpi-card">
              <span class="prof-kpi-ico">📝</span>
              <div><div class="prof-kpi-lbl">মোট পরীক্ষা</div><div class="prof-kpi-num">${totalExams}</div></div>
            </div>
            <div class="prof-kpi-card">
              <span class="prof-kpi-ico">❓</span>
              <div><div class="prof-kpi-lbl">মোট প্রশ্ন উত্তর</div><div class="prof-kpi-num">${totalQs}</div></div>
            </div>
            <div class="prof-kpi-card tone-teal">
              <span class="prof-kpi-ico">✅</span>
              <div><div class="prof-kpi-lbl">সঠিক উত্তর</div><div class="prof-kpi-num">${totalRight}</div></div>
            </div>
            <div class="prof-kpi-card tone-indigo">
              <span class="prof-kpi-ico">📖</span>
              <div><div class="prof-kpi-lbl">শেখার সুযোগ</div><div class="prof-kpi-num">${totalWrong}</div></div>
            </div>
            <div class="prof-kpi-card tone-blue">
              <span class="prof-kpi-ico">📚</span>
              <div><div class="prof-kpi-lbl">অধ্যায় সম্পন্ন</div><div class="prof-kpi-num">${masteredCh}</div></div>
            </div>
            <div class="prof-kpi-card tone-amber">
              <span class="prof-kpi-ico">🏆</span>
              <div><div class="prof-kpi-lbl">সর্বোচ্চ স্কোর</div><div class="prof-kpi-num">${bestScore}</div></div>
            </div>
          </div>
        </section>

        <!-- 3. BENTO MIDDLE ROW: MERIT RANK & REFERRAL | SMART COACH & CADRE MOTIVATION -->
        <section class="prof-bento-mid">
          <div class="prof-section-card prof-merit-card">
            <div class="prof-card-head">
              <span class="prof-card-eyebrow">🎖️ পদমর্যাদা ও অগ্রগতি</span>
              <strong style="color:var(--primary);font-size:14px;">✨ ${rk.xp} XP</strong>
            </div>
            <div class="prof-rank-display">
              <span class="prof-rank-emblem">${rk.cur.icon}</span>
              <div>
                <div class="prof-rank-title">${esc(rk.cur.title)}</div>
                <div class="small muted">
                  ${rk.next ? `পরবর্তী: <strong>${esc(rk.next.icon)} ${esc(rk.next.title.split('(')[0].trim())}</strong> (${rk.next.min - rk.xp} XP বাকি)` : 'সর্বোচ্চ পদমর্যাদা অর্জিত!'}
                </div>
              </div>
            </div>
            <div class="progress-bar-track" style="margin:10px 0 6px;">
              <div class="progress-bar-fill" style="width:${rk.pct}%"></div>
            </div>
            <div class="small muted" style="margin-bottom:14px;">💯 কোনো পেওয়াল নেই — সব বই ও পরীক্ষা আজীবন ফ্রি।</div>

            <div class="prof-ref-strip">
              <div class="row-gap" style="justify-content:space-between;margin-bottom:6px;">
                <strong style="font-size:13px;color:var(--navy);">🤝 বন্ধু ইনভাইট (+100 XP)</strong>
                <span class="small muted">সফল: <strong>${p.referral_count || 0} জন</strong></span>
              </div>
              <div class="row-gap" style="flex-wrap:nowrap;">
                <input type="text" class="text-input prof-ref-input" id="myRefLinkInput" readonly value="${esc(refLink)}" />
                <button class="btn btn-primary btn-sm" id="btnCopyRefLink" style="white-space:nowrap;">📋 Copy</button>
              </div>
              ${!p.referred_by ? `
                <details class="prof-claim-details">
                  <summary class="small muted">বন্ধুর রেফারেল কোড আছে?</summary>
                  <div class="row-gap" style="margin-top:8px;flex-wrap:nowrap;">
                    <input type="text" class="text-input" id="claimRefInput" placeholder="কোড দিন (যেমন: A1B2C3D4)" style="font-size:12px;padding:6px 9px;" />
                    <button class="btn btn-outline btn-sm" id="btnClaimRef" style="white-space:nowrap;">Claim</button>
                  </div>
                </details>
              ` : `<div class="small" style="color:var(--primary);margin-top:6px;">✓ রেফারেল বোনাস গ্রহণ করা হয়েছে।</div>`}
            </div>
          </div>

          <div class="prof-section-card prof-coach-card">
            <div class="prof-card-head">
              <span class="prof-card-eyebrow">🧠 স্মার্ট কোচ ও আজকের রুটিন</span>
            </div>
            ${weakest.length > 0 ? `
              <p class="small" style="margin:0 0 8px;">ফোকাস বিষয়: <strong>${weakest.map(w => esc(w.name) + ' (' + w.pct + '%)').join(', ')}</strong></p>
            ` : `<p class="small muted" style="margin:0 0 8px;">প্রথম ১–২টি পরীক্ষা দিলেই আপনার ব্যক্তিগত দুর্বল বিষয় অনুযায়ী রুটিন তৈরি হবে।</p>`}
            <ol class="prof-routine-steps small">
              <li><strong>২০ মি.</strong> ${weakest[0] ? esc(weakest[0].name) + ' — বইয়ের উৎস ও মূল সূত্র রিভিশন' : 'Subject Care থেকে ১টি অধ্যায় সম্পন্ন করুন'}</li>
              <li><strong>১০ মি.</strong> ${dueItems.length > 0 ? `আজকের ডিউ রিভিশন সম্পন্ন করুন (${dueItems.length}টি প্রশ্ন অপেক্ষা করছে)` : `Mistake Lab থেকে রিভিশন রি-টেস্ট (${cloud.mistakes.length}টি বাকি)`}</li>
              <li><strong>১০ মি.</strong> 3D Flashcards &amp; 60s Rapid Drill খেলুন</li>
            </ol>

            <div class="prof-quote-box">
              <div class="row-gap" style="justify-content:space-between;margin-bottom:5px;">
                <span class="prof-quote-tag">💡 ক্যাডার অনুপ্রেরণা ও তথ্য</span>
                <button type="button" class="prof-mini-refresh" id="btnNextMotivation" title="নতুন তথ্য দেখুন">🔄 আরেকটি</button>
              </div>
              <div class="prof-quote-text" id="profileMotQuote">“${esc(mot.quote)}”</div>
              <div class="prof-quote-fact" id="profileMotFact"><strong>📚 ${esc(mot.tag)}:</strong> ${esc(mot.fact)}</div>
            </div>
          </div>
        </section>

        <!-- 3.5. 30-DAY STUDY HEATMAP & STREAK FREEZE -->
        ${heatmapHtml}

        <!-- 4. SKILL & GROWTH ANALYZER (UPLIFTING EXECUTIVE BENTO) -->
        <section class="prof-section-card growth-analyzer-card">
          <div class="prof-card-head" style="margin-bottom:12px;">
            <div>
              <span class="prof-card-eyebrow">🌱 সাবজেক্টভিত্তিক দক্ষতা ও অগ্রগতির মানচিত্র (Skill &amp; Growth Analyzer)</span>
              <div class="small muted" style="margin-top:2px;">কোন বিষয়ে কতটা এগিয়েছেন এবং কোথায় ১০ মিনিট ঝালাই দিলেই স্কোর বাড়বে — এক নজরে দেখুন!</div>
            </div>
            <span class="bcs-tag">${subjStats.length}টি বিষয় ট্র্যাকড</span>
          </div>

          ${subjStats.length === 0 ? `
            <div class="growth-empty-box">
              <div class="growth-empty-ico">🚀</div>
              <div>
                <strong>আপনার দক্ষতার মানচিত্র প্রস্তুত হচ্ছে!</strong>
                <p class="small muted" style="margin:4px 0 10px;">চাপমুক্তভাবে প্রথম একটি ছোট ১০ প্রশ্নের অনুশীলন দিন — আমরা সুন্দরভাবে আপনার অগ্রগতি সাজিয়ে দেব।</p>
                <button type="button" class="btn btn-primary btn-sm" id="btnGrowthQuickStart">⚡ প্রথম অনুশীলন শুরু করুন →</button>
              </div>
            </div>
          ` : `
            <div class="growth-coach-banner">
              <div class="growth-summary-pills">
                <span class="growth-tier-pill tier-mastery">🏆 মাস্টারি: ${masteryCnt}</span>
                <span class="growth-tier-pill tier-advancing">🚀/📈 অগ্রগতির পথে: ${growingCnt}</span>
                <span class="growth-tier-pill tier-foundation">🌱 ফোকাস জোন: ${focusCnt}</span>
              </div>
              <div class="growth-coach-copy">
                ${focusCnt > 0
                  ? `💡 <strong>ইতিবাচক পরামর্শ:</strong> নিচের <strong>ফাউন্ডেশন ধাপের</strong> যেকোনো ১টি বিষয়ে "📖 পড়ুন" ক্লিক করে ১৫ মিনিট দাগিয়ে পড়লেই পরের পরীক্ষায় দারুণ উন্নতি দেখবেন!`
                  : masteryCnt === subjStats.length
                    ? `🎉 <strong>অসাধারণ!</strong> আপনার সবগুলো ট্র্যাকড বিষয়ই এখন মাস্টারি জোনে — নিয়মিত রিভিশন ধরে রাখুন!`
                    : `✨ <strong>চমৎকার গতি!</strong> আপনি দারুণভাবে এগিয়ে যাচ্ছেন — নিয়মিত অনুশীলন করলেই প্রতিটি বিষয় মাস্টারি জোনে পৌঁছে যাবে!`}
              </div>
            </div>

            <div class="growth-subj-grid">
              ${subjStats.slice(0, 12).map(s => {
                const tier = getGrowthTier(s.pct);
                const sid = resolveSubjectIdByName(s.name);
                const barW = s.pct === 0 ? 4 : Math.max(s.pct, 6);
                return `
                  <article class="growth-subj-card tier-${tier.key}">
                    <div class="growth-card-main">
                      ${renderMiniRingSvg(s.pct, tier.color, 52, 5)}
                      <div class="growth-card-info">
                        <div class="growth-card-top">
                          <h4 class="growth-subj-name">${esc(s.name)}</h4>
                          <span class="growth-tier-pill tier-${tier.key}">${tier.icon} ${tier.label}</span>
                        </div>
                        <div class="growth-bar-track">
                          <div class="growth-bar-fill tier-${tier.key}" style="width:${barW}%"></div>
                        </div>
                        <div class="growth-card-foot">
                          <div class="growth-stat-chips">
                            <span class="g-chip g-chip-ok">✨ ${s.right} সঠিক</span>
                            <span class="g-chip g-chip-learn">📖 ${s.wrong} শেখার বাকি</span>
                          </div>
                          ${sid ? `<button type="button" class="growth-study-btn btn-growth-open-subj" data-sid="${esc(sid)}">📖 পড়ুন →</button>` : `<button type="button" class="growth-study-btn btn-growth-practice">অনুশীলন →</button>`}
                        </div>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </section>

        <!-- 5. EXAM JOURNEY & HISTORY (EXECUTIVE FEED + SPARKLINE) -->
        <section class="prof-section-card exam-journey-section">
          <div class="prof-card-head" style="margin-bottom:12px;flex-wrap:wrap;gap:10px;">
            <div>
              <span class="prof-card-eyebrow">📜 সাম্প্রতিক পরীক্ষার রেজাল্ট ও অগ্রগতির যাত্রা</span>
              <div class="small muted" style="margin-top:2px;">প্রতিটি পরীক্ষাই আপনার প্রস্তুতির একেকটি মাইলফলক — যেকোনো পরীক্ষার ব্যাখ্যা এক ক্লিকে দেখুন।</div>
            </div>
            <div class="chip-group" style="margin:0;">
              <button type="button" class="chip ${profileHistoryFilter === 'all' ? 'active' : ''}" data-phf="all">সব (${attempts.length})</button>
              <button type="button" class="chip ${profileHistoryFilter === 'strong' ? 'active' : ''}" data-phf="strong">🏆 ৬০%+</button>
              <button type="button" class="chip ${profileHistoryFilter === 'review' ? 'active' : ''}" data-phf="review">🌱 রিভিশনযোগ্য</button>
            </div>
          </div>

          ${attempts.length === 0 ? `
            <div class="growth-empty-box">
              <div class="growth-empty-ico">🎯</div>
              <div>
                <strong>এখনো কোনো পরীক্ষা দেননি!</strong>
                <p class="small muted" style="margin:4px 0 10px;">নিজের পছন্দের বিষয় ও সময় বেছে নিয়ে আজই প্রথম মডেল টেস্টটি দিন।</p>
                <button type="button" class="btn btn-primary btn-sm" id="btnHistoryQuickStart">🎯 নতুন কাস্টম টেস্ট দিন →</button>
              </div>
            </div>
          ` : `
            ${sparkHtml}

            ${visibleAttempts.length === 0 ? `
              <div class="empty-state">এই ফিল্টারে কোনো পরীক্ষা পাওয়া যায়নি।</div>
            ` : `
              <div class="exam-journey-list">
                ${visibleAttempts.map((a) => {
                  const origIdx = attempts.indexOf(a);
                  const tier = getGrowthTier(a.accuracy_pct);
                  const tot = Math.max(1, Number(a.total_questions || 1));
                  const okW = Math.round(((a.correct_count || 0) / tot) * 100);
                  const learnW = Math.round(((a.wrong_count || 0) / tot) * 100);
                  const skipW = Math.max(0, 100 - okW - learnW);
                  const durMin = Math.max(1, Math.round(Number(a.duration_seconds || 60) / 60));
                  return `
                    <article class="exam-journey-card tier-${tier.key}">
                      <div class="ej-left">
                        ${renderMiniRingSvg(a.accuracy_pct, tier.color, 58, 5.2, `${Math.round(Number(a.accuracy_pct || 0))}%`)}
                        <span class="ej-net-badge">Net ${a.net_score}/${a.total_questions}</span>
                      </div>

                      <div class="ej-center">
                        <div class="ej-title-row">
                          <h4 class="ej-title">${esc(a.exam_title)}</h4>
                          <span class="growth-tier-pill tier-${tier.key}">${tier.icon} ${tier.label}</span>
                        </div>
                        <div class="ej-meta">
                          <span class="bcs-tag">${esc(a.exam_category)}</span>
                          <span>📅 ${esc(formatDateBn(a.created_at))}</span>
                          <span>⏱ ${durMin} মি.</span>
                        </div>
                        <div class="ej-encourage">${tier.msg}</div>
                        <div class="ej-ratio-bar" title="সঠিক: ${a.correct_count} | রিভিশনযোগ্য: ${a.wrong_count} | স্কিপ: ${a.skipped_count}">
                          <span class="ej-seg ej-seg-ok" style="width:${okW}%"></span>
                          <span class="ej-seg ej-seg-learn" style="width:${learnW}%"></span>
                          <span class="ej-seg ej-seg-skip" style="width:${skipW}%"></span>
                        </div>
                        <div class="ej-stats-row">
                          <span class="g-chip g-chip-ok">✅ ${a.correct_count} সঠিক</span>
                          <span class="g-chip g-chip-learn">📖 ${a.wrong_count} রিভিশন</span>
                          <span class="g-chip g-chip-skip">⏭ ${a.skipped_count} স্কিপ</span>
                        </div>
                      </div>

                      <div class="ej-actions">
                        <button type="button" class="btn btn-primary btn-sm btn-review-attempt" data-aidx="${origIdx}">👁 ব্যাখ্যা দেখুন</button>
                        ${(a.wrong_count || 0) > 0 ? `<button type="button" class="btn btn-outline btn-sm btn-review-wrong" data-aidx="${origIdx}">🌱 ভুলগুলো রিভিউ</button>` : ''}
                      </div>
                    </article>
                  `;
                }).join('')}
              </div>

              ${filteredAttempts.length > 8 ? `
                <div style="text-align:center;margin-top:12px;">
                  <button type="button" class="btn btn-outline btn-sm" id="btnToggleAllHistory">
                    ${profileHistoryShowAll ? 'সংক্ষিপ্ত করুন ↑' : `আরও ${filteredAttempts.length - 8}টি পরীক্ষা দেখুন ↓`}
                  </button>
                </div>
              ` : ''}
            `}
          `}
        </section>

        <!-- 6. PLATFORM DISCOVERY STRIP -->
        <section class="prof-section-card">
          <div class="prof-card-head" style="margin-bottom:12px;">
            <span class="prof-card-eyebrow">✨ আজ আরও যা ঘুরে দেখতে পারেন</span>
            <span class="small muted">১০০% ফ্রি • ১ ক্লিকে চালু</span>
          </div>
          <div class="prof-discover-grid">
            <button type="button" class="prof-discover-card" data-jump-view="ielts-hub">
              <span class="pd-ico">🌍</span>
              <strong>IELTS Complete Hub</strong>
              <span class="small muted">৬ সিরিজ • R/L/W/S ও ৩২৬টি Band-9 Vocab</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="typing-office">
              <span class="pd-ico">⌨️</span>
              <strong>Typing Lab &amp; MS Office</strong>
              <span class="small muted">${(window.TypingOfficeLab?.getTypingSummary?.().bestWpm || 0) > 0 ? `Best: ${window.TypingOfficeLab.getTypingSummary().bestWpm} WPM • ` : ''}EN / Avro / Bijoy ও Excel ৩০ লেসন</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="pdf-vault">
              <span class="pd-ico">📄</span>
              <strong>My Personal PDF Vault</strong>
              <span class="small muted">${(window.PdfVaultHub?.getVaultSummary?.().count || 0)}টি PDF সেভ করা • পড়ুন ও কাস্টম এক্সাম দিন</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="subject-care">
              <span class="pd-ico">🖍️</span>
              <strong>বই দাগিয়ে পড়ুন (২৫টি বই)</strong>
              <span class="small muted">৪ রঙের হাইলাইটার ও পেন্সিল দিয়ে গুরুত্বপূর্ণ লাইন সেভ করুন</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="career-guide">
              <span class="pd-ico">🏛️</span>
              <strong>Govt &amp; BCS Career Guide</strong>
              <span class="small muted">২৬ ক্যাডার, ৩৬ সংস্থা ও ৯ম পে-স্কেল ২০২৬ ক্যালকুলেটর</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="viva-hub">
              <span class="pd-ico">🎙️</span>
              <strong>Viva Experience &amp; মক ড্রিল</strong>
              <span class="small muted">৬ বোর্ড, ২১৮ প্রশ্নোত্তর ও ৪৫ সেকেন্ড প্র্যাকটিস</span>
            </button>
            <button type="button" class="prof-discover-card" data-jump-view="flashcards">
              <span class="pd-ico">🃏</span>
              <strong>3D Flashcards ও ৬০ সে. স্প্রিন্ট</strong>
              <span class="small muted">আনন্দের সাথে সূত্র, অনুচ্ছেদ ও ভোকাবুলারি মুখস্থ</span>
            </button>
          </div>
        </section>
      </div>
    `;

    el.querySelector('#btnProfileLogout')?.addEventListener('click', signOut);
    el.querySelector('#btnToggleEditProfile')?.addEventListener('click', () => {
      el.querySelector('#editProfilePanel')?.classList.toggle('hidden');
    });
    el.querySelector('#btnCancelEditProfile')?.addEventListener('click', () => {
      el.querySelector('#editProfilePanel')?.classList.add('hidden');
    });
    el.querySelector('#editProfileForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const newPhone = normalizePhone(el.querySelector('#epPhone').value) || null;
        if (newPhone && (newPhone.length !== 11 || !newPhone.startsWith('01'))) {
          toast('সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (01XXXXXXXXX)।');
          return;
        }
        const updated = await sbFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(cloud.user.id)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=representation' },
          body: JSON.stringify({
            full_name: el.querySelector('#epName').value.trim(),
            phone: newPhone,
            target_exam: el.querySelector('#epTarget').value
          })
        });
        if (Array.isArray(updated) && updated[0]) cloud.profile = updated[0];
        updateAuthUI();
        renderProfileView();
        toast('✅ প্রোফাইল আপডেট হয়েছে!');
      } catch (err) {
        toast('আপডেট করতে সমস্যা: ' + err.message);
      }
    });

    el.querySelector('#btnGoCustomExam')?.addEventListener('click', () => switchToView('custom-exam'));
    el.querySelector('#btnGoMistakes')?.addEventListener('click', () => {
      cloud.mistakeUi.tab = 'active';
      switchToView('mistake-bank');
    });
    el.querySelector('#btnGoDueReview')?.addEventListener('click', () => {
      cloud.mistakeUi.tab = 'due';
      switchToView('mistake-bank');
    });
    el.querySelector('#btnUseStreakFreeze')?.addEventListener('click', () => {
      const freeze = getStreakFreezeState();
      const yKey = getDhakaDateKey(-1);
      if (freeze.remaining <= 0) {
        toast('এই মাসের ২টি Streak Freeze ইতিমধ্যে ব্যবহার হয়ে গেছে!');
        return;
      }
      if (!freeze.frozenDays.includes(yKey)) {
        freeze.frozenDays.push(yKey);
        freeze.remaining = Math.max(0, freeze.remaining - 1);
        saveStreakFreezeState(freeze);
        toast(`🧊 Streak Freeze চালু! গতকাল (${yKey})-এর স্ট্রিক সুরক্ষিত রাখা হয়েছে (${freeze.remaining}/২ বাকি)।`);
        renderProfileView();
      }
    });
    el.querySelector('#btnGoLeaderboard')?.addEventListener('click', () => switchToView('leaderboard'));
    el.querySelector('#btnGoFlashcards')?.addEventListener('click', () => switchToView('flashcards'));
    el.querySelector('#btnGoAdmin')?.addEventListener('click', () => switchToView('admin'));
    el.querySelector('#btnOpenCertModal')?.addEventListener('click', openCertificateModal);
    el.querySelector('#btnCopyRefLink')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(refLink);
        toast('📋 রেফারেল লিংক কপি হয়েছে! বন্ধুদের শেয়ার করুন।');
      } catch {
        el.querySelector('#myRefLinkInput')?.select();
        toast('লিংক সিলেক্ট হয়েছে — Ctrl+C দিয়ে কপি করুন।');
      }
    });
    el.querySelector('#btnClaimRef')?.addEventListener('click', async () => {
      const val = el.querySelector('#claimRefInput')?.value || '';
      const res = await claimReferralCode(val, false);
      if (res?.ok) renderProfileView();
    });
    let motCursor = 0;
    el.querySelector('#btnNextMotivation')?.addEventListener('click', () => {
      motCursor++;
      const nextM = pickMotivation(motCursor + Math.floor(Math.random() * 5));
      const qEl = el.querySelector('#profileMotQuote');
      const fEl = el.querySelector('#profileMotFact');
      if (qEl) qEl.textContent = `“${nextM.quote}”`;
      if (fEl) fEl.innerHTML = `<strong>📚 ${esc(nextM.tag)}:</strong> ${esc(nextM.fact)}`;
    });

    el.querySelectorAll('.btn-review-attempt').forEach(btn => {
      btn.addEventListener('click', () => {
        const att = attempts[Number(btn.dataset.aidx)];
        if (att) openExamReviewModal(att, p.full_name, 'all');
      });
    });

    el.querySelectorAll('.btn-review-wrong').forEach(btn => {
      btn.addEventListener('click', () => {
        const att = attempts[Number(btn.dataset.aidx)];
        if (att) openExamReviewModal(att, p.full_name, 'wrong');
      });
    });

    el.querySelectorAll('[data-phf]').forEach(btn => {
      btn.addEventListener('click', () => {
        profileHistoryFilter = btn.dataset.phf;
        profileHistoryShowAll = false;
        renderProfileView();
      });
    });

    el.querySelector('#btnToggleAllHistory')?.addEventListener('click', () => {
      profileHistoryShowAll = !profileHistoryShowAll;
      renderProfileView();
    });

    el.querySelector('#btnGrowthQuickStart')?.addEventListener('click', () => switchToView('custom-exam'));
    el.querySelector('#btnHistoryQuickStart')?.addEventListener('click', () => switchToView('custom-exam'));
    el.querySelectorAll('.btn-growth-practice').forEach(btn => {
      btn.addEventListener('click', () => switchToView('custom-exam'));
    });
    el.querySelectorAll('.btn-growth-open-subj').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.sid;
        if (sid && window.openStudySubjectTopic) {
          window.openStudySubjectTopic(sid, 0);
        } else {
          switchToView('subject-care');
        }
      });
    });
    el.querySelectorAll('[data-jump-view]').forEach(btn => {
      btn.addEventListener('click', () => switchToView(btn.dataset.jumpView));
    });

    // Ensure catalog is fetched silently once so "📖 পড়ুন →" buttons map accurately
    if (!cloud.allCatalog && subjStats.length > 0) {
      ensureExamSources().then(() => {
        if (document.getElementById('view-profile')?.classList.contains('active')) {
          renderProfileView();
        }
      }).catch(() => {});
    }
  }

  // ==================== EXAM REVIEW & PRINTABLE SCORECARD MODAL ====================
  function openExamReviewModal(attempt, candidateName, initialFilter = 'all') {
    const modal = document.getElementById('examReviewModal');
    const body = document.getElementById('examReviewBody');
    if (!modal || !body) return;
    modal.classList.remove('hidden');

    const details = Array.isArray(attempt.answers_detail) ? attempt.answers_detail : [];
    const letters = ['A', 'B', 'C', 'D'];
    let filterMode = initialFilter || 'all';
    const revTier = getGrowthTier(attempt.accuracy_pct);

    function draw() {
      const visible = details.filter(d => {
        if (filterMode === 'wrong') return d.chosen !== null && d.chosen !== d.ans;
        if (filterMode === 'right') return d.chosen === d.ans;
        if (filterMode === 'skipped') return d.chosen === null;
        return true;
      });

      body.innerHTML = `
        <div class="scorecard-box" id="printableScorecard">
          <div class="row-gap" style="justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;">
            <div>
              <span class="growth-banner-pill">${revTier.icon} ${revTier.label}</span>
              <h3 style="margin:5px 0 2px;color:#fff;">${esc(attempt.exam_title)}</h3>
              <div class="small" style="opacity:0.92;">👤 ${esc(candidateName || 'Candidate')} • 📅 ${esc(formatDateBn(attempt.created_at))}</div>
              <div class="small" style="opacity:0.94;margin-top:4px;">${revTier.msg}</div>
            </div>
            <button class="btn btn-sm btn-light-ghost" id="btnPrintScorecard">🖨 Print / Save PDF</button>
          </div>
          <div class="scorecard-stats">
            <div><span>Net Score</span><strong>${attempt.net_score} / ${attempt.total_questions}</strong></div>
            <div><span>সঠিক ✅</span><strong>${attempt.correct_count}</strong></div>
            <div><span>রিভিশনযোগ্য 📖</span><strong>${attempt.wrong_count}</strong></div>
            <div><span>স্কিপ ⏭</span><strong>${attempt.skipped_count}</strong></div>
            <div><span>Accuracy</span><strong>${attempt.accuracy_pct}%</strong></div>
          </div>
        </div>

        <div class="chip-group" style="margin:14px 0;">
          <button class="chip ${filterMode === 'all' ? 'active' : ''}" data-rf="all">সবগুলো (${details.length})</button>
          <button class="chip ${filterMode === 'wrong' ? 'active' : ''}" data-rf="wrong">📖 রিভিশনযোগ্য (${attempt.wrong_count})</button>
          <button class="chip ${filterMode === 'right' ? 'active' : ''}" data-rf="right">✅ সঠিক (${attempt.correct_count})</button>
          <button class="chip ${filterMode === 'skipped' ? 'active' : ''}" data-rf="skipped">⏭ স্কিপ (${attempt.skipped_count})</button>
        </div>

        ${visible.length === 0 ? `<div class="empty-state">এই ফিল্টারে কোনো প্রশ্ন নেই।</div>` : visible.map((d, i) => `
          <div class="mcq-card">
            <div class="card-meta-top">
              <span class="bcs-tag">Q${i + 1} • ${esc(d.tag || 'Exam')}</span>
              <span class="small" style="font-weight:700;color:${d.chosen === d.ans ? 'var(--primary)' : d.chosen === null ? 'var(--ink-muted)' : 'var(--red)'};">
                ${d.chosen === d.ans ? '✅ সঠিক' : d.chosen === null ? '⏭ স্কিপড' : '❌ ভুল উত্তর'}
              </span>
            </div>
            <div class="mcq-question">${esc(d.q)}</div>
            <div class="mcq-options">
              ${(d.options || []).map((opt, oi) => {
                let cls = 'mcq-opt';
                if (oi === d.ans) cls += ' is-correct';
                else if (d.chosen === oi) cls += ' is-wrong';
                return `<div class="${cls}" style="cursor:default;"><strong>${letters[oi]}.</strong> ${esc(opt)}${oi === d.ans ? '<span class="mcq-tick-mark"> ✓</span>' : d.chosen === oi ? ' ✗' : ''}</div>`;
              }).join('')}
            </div>
            ${d.exp ? `<div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(d.exp, { compact: true }) : esc(d.exp)}</div>` : `<div class="mcq-exp hidden"><strong>ব্যাখ্যা:</strong> এই প্রশ্নের সংক্ষিপ্ত ব্যাখ্যা বইয়ের উৎস থেকে পড়ুন।</div>`}
            ${renderMcqActionBar(d, { sourceLabel: attempt.exam_title, fallbackSrc: d.src || resolveSubjectFallbackSrc(d.tag, d.q), idxKey: `rev_${i}`, alreadyOpen: true })}
          </div>
        `).join('')}
      `;

      body.querySelectorAll('[data-rf]').forEach(btn => {
        btn.addEventListener('click', () => { filterMode = btn.dataset.rf; draw(); });
      });
      body.querySelector('#btnPrintScorecard')?.addEventListener('click', () => window.print());
      bindMcqActionBar(body);
    }
    ensureExamSources().catch(() => {});
    draw();
  }

  // ==================== VIEW 12: CUSTOM MODEL TEST BUILDER & DAILY CHALLENGE ====================
  async function ensureExamSources() {
    if (!cloud.allCatalog) {
      const res = await fetch(`/data/study/catalog.json?v=${ASSET_VER}`, { cache: 'no-cache' });
      cloud.allCatalog = await res.json();
    }
    if (!cloud.allBanks) {
      const res = await fetch(`/data/study/banks-index.json?v=${ASSET_VER}`, { cache: 'no-cache' });
      cloud.allBanks = await res.json();
    }
  }

  function shuffleArray(arr, seed) {
    const a = [...arr];
    let s = seed || (Date.now() & 0xfffffff);
    const rand = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor((seed ? rand() : Math.random()) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  async function collectQuestionsForSubjects(subjectIds) {
    await ensureExamSources();
    const subjects = (cloud.allCatalog?.subjects || []).filter(s => subjectIds.includes(s.id));
    // Files arrive in any order, so each subject fills its own list and the lists are
    // joined in catalog order. Without this the seeded Daily Challenge differs per load.
    const perSubject = await Promise.all(subjects.map(async (s) => {
      const found = [];
      try {
        let data = cloud.subjectMcqCache[s.id];
        if (!data) {
          // Ultra-fast compact MCQ-only bundle (~15x smaller than full textbook JSON!)
          let res = await fetch(`/data/study/mcqs/${s.id}.json?v=${ASSET_VER}`);
          if (!res.ok) res = await fetch(`/data/study/${s.file}?v=${ASSET_VER}`);
          data = await res.json();
          cloud.subjectMcqCache[s.id] = data;
        }
        const shortName = s.name.split('(')[0].trim();
        (data.topics || []).forEach((t, arrIdx) => {
          const tidx = typeof t.tidx === 'number' ? t.tidx : arrIdx;
          const tMcqs = t.mcqs || [];
          tMcqs.forEach((m, mi) => {
            found.push({
              ...m,
              difficulty: classifyDifficulty(m, mi, tMcqs.length),
              tag: m.examTag || m.tag || s.name,
              subjectName: shortName,
              src: { sid: s.id, sname: shortName, tidx, ttitle: t.title }
            });
          });
        });
      } catch {}
      return found;
    }));
    const seen = new Set();
    return perSubject.flat().filter(q => {
      const key = hashQuestion(q.q);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function stopCustomTimer() {
    if (cloud.customExam.interval) {
      clearInterval(cloud.customExam.interval);
      cloud.customExam.interval = null;
    }
  }

  async function startCustomExam({ title, category, subjectIds, count, difficulty = 'all', negMark, timeMin, dailySeed = null }) {
    if (!requireAuth(() => startCustomExam({ title, category, subjectIds, count, difficulty, negMark, timeMin, dailySeed }), 'লাইভ পরীক্ষা দিতে ও রেজাল্ট সেভ করতে অনুগ্রহ করে ফ্রি লগইন করুন!')) {
      return;
    }
    toast('⏳ প্রশ্নপত্র তৈরি হচ্ছে...');
    const pool = await collectQuestionsForSubjects(subjectIds);
    if (pool.length === 0) {
      toast('অন্তত একটি সাবজেক্ট সিলেক্ট করুন।');
      return;
    }
    let picked;
    if (difficulty && difficulty !== 'all') {
      const exact = shuffleArray(pool.filter(q => q.difficulty === difficulty), dailySeed);
      const fallbackOrder = difficulty === 'medium'
        ? pool.filter(q => q.difficulty !== 'medium')
        : [...pool.filter(q => q.difficulty === 'medium'), ...pool.filter(q => q.difficulty !== difficulty && q.difficulty !== 'medium')];
      const merged = [...exact, ...shuffleArray(fallbackOrder, dailySeed)];
      picked = merged.slice(0, Math.min(count, merged.length));
    } else {
      picked = shuffleArray(pool, dailySeed).slice(0, Math.min(count, pool.length));
    }
    stopCustomTimer();
    cloud.customExam.active = true;
    cloud.customExam.submitted = false;
    cloud.customExam.title = title;
    cloud.customExam.category = category;
    cloud.customExam.questions = picked;
    cloud.customExam.answers = {};
    cloud.customExam.negMark = negMark;
    cloud.customExam.timerSec = Math.max(60, Math.round(timeMin * 60));
    cloud.customExam.startTs = Date.now();
    cloud.customExam.lastAttemptId = null;
    cloud.customExam.confidence = createConfidenceTracker();

    cloud.customExam.interval = setInterval(() => {
      cloud.customExam.timerSec--;
      const disp = document.getElementById('customExamTimer');
      if (disp) disp.textContent = '⏱ ' + formatTimeMMSS(cloud.customExam.timerSec);
      if (cloud.customExam.timerSec <= 0) {
        submitCustomExam();
      }
    }, 1000);

    renderCustomExamView();
  }

  function closeExamSubmitConfirm() {
    document.getElementById('examSubmitConfirmModal')?.classList.add('hidden');
  }

  function openExamSubmitConfirm({ title = 'Model Test', total = 0, answers = {}, doubtFlags = {}, qIdPrefix = 'ce-q-', onConfirm = null }) {
    const cleanTotal = Math.max(0, Number(total || 0));
    const unansweredIndices = [];
    const doubtIndices = [];
    let answered = 0;

    for (let i = 0; i < cleanTotal; i++) {
      const ch = answers?.[i];
      if (ch === undefined || ch === null) unansweredIndices.push(i);
      else answered++;
      if (doubtFlags?.[i]) doubtIndices.push(i);
    }

    const skipped = unansweredIndices.length;
    const allDone = skipped === 0;

    let modal = document.getElementById('examSubmitConfirmModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'examSubmitConfirmModal';
      modal.className = 'modal-backdrop hidden';
      modal.style.zIndex = '1300';
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeExamSubmitConfirm();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeExamSubmitConfirm();
      });
      document.body.appendChild(modal);
    }

    const shownSkips = unansweredIndices.slice(0, 24);
    const extraSkips = Math.max(0, unansweredIndices.length - shownSkips.length);

    modal.innerHTML = `
      <div class="submit-confirm-card bn-text" role="dialog" aria-modal="true" aria-label="Exam Submit Confirmation">
        <div class="sc-head">
          <span class="sc-status-pill ${allDone ? 'is-all-done' : 'is-partial'}">
            ${allDone ? `✅ ${cleanTotal}টির মধ্যে ${cleanTotal}টিই দাগানো হয়েছে!` : `📋 ${cleanTotal}টির মধ্যে ${answered}টি দাগানো হয়েছে (${skipped}টি বাকি)`}
          </span>
          <button type="button" class="close-btn" id="btnScCloseX" aria-label="Close">✕</button>
        </div>

        <h3 class="sc-title">${allDone ? 'খাতা জমা দেওয়ার জন্য প্রস্তুত!' : 'আপনি কি বাকি প্রশ্নগুলো না দাগিয়েই Submit করতে চান?'}</h3>
        <p class="sc-sub muted">
          ${allDone
            ? `<strong>${esc(title)}</strong> — সবগুলো প্রশ্নের উত্তর দেওয়া সম্পন্ন হয়েছে। এখনই জমা দিয়ে রেজাল্ট ও ব্যাখ্যা দেখবেন?`
            : `<strong>${esc(title)}</strong> — নিচে যে প্রশ্নগুলো বাদ পড়েছে সেগুলোতে ক্লিক করে সরাসরি ফিরে গিয়ে উত্তর দিতে পারেন।`}
        </p>

        <div class="sc-stats-row">
          <div class="sc-stat-tile"><span>মোট প্রশ্ন</span><strong>${cleanTotal}</strong></div>
          <div class="sc-stat-tile is-ok"><span>✅ দাগানো</span><strong>${answered}</strong></div>
          <div class="sc-stat-tile ${skipped > 0 ? 'is-skip' : 'is-zero'}"><span>⏭ বাকি / স্কিপ</span><strong>${skipped}</strong></div>
          ${doubtIndices.length > 0 ? `<div class="sc-stat-tile is-doubt"><span>🤔 দ্বিধা মার্ক</span><strong>${doubtIndices.length}</strong></div>` : ''}
        </div>

        ${skipped > 0 ? `
          <div class="sc-skip-box">
            <div class="small" style="font-weight:700;color:var(--navy);margin-bottom:6px;">⏭ বাদ পড়া প্রশ্ন (ক্লিক করে সরাসরি যান):</div>
            <div class="sc-skip-pills">
              ${shownSkips.map(i => `<button type="button" class="sc-skip-chip" data-sc-jump="${esc(qIdPrefix + i)}">Q${i + 1}</button>`).join('')}
              ${extraSkips > 0 ? `<span class="small muted" style="align-self:center;">+${extraSkips}টি আরও</span>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="sc-actions">
          <button type="button" class="btn btn-outline" id="btnScBackReview">← ফিরে গিয়ে দেখে নিই</button>
          <button type="button" class="btn btn-primary" id="btnScConfirmSubmit">✓ নিশ্চিত, এখনই Submit করুন →</button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');

    modal.querySelector('#btnScCloseX')?.addEventListener('click', closeExamSubmitConfirm);
    modal.querySelector('#btnScBackReview')?.addEventListener('click', closeExamSubmitConfirm);
    modal.querySelector('#btnScConfirmSubmit')?.addEventListener('click', () => {
      closeExamSubmitConfirm();
      if (typeof onConfirm === 'function') onConfirm();
    });
    modal.querySelectorAll('[data-sc-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetEl = document.getElementById(btn.dataset.scJump);
        closeExamSubmitConfirm();
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetEl.classList.remove('sc-jump-pulse');
          void targetEl.offsetWidth;
          targetEl.classList.add('sc-jump-pulse');
          setTimeout(() => targetEl.classList.remove('sc-jump-pulse'), 2100);
        }
      });
    });
  }

  async function submitCustomExam() {
    closeExamSubmitConfirm();
    if (cloud.customExam.submitted) return;
    stopCustomTimer();
    cloud.customExam.submitted = true;
    const durationSec = Math.round((Date.now() - cloud.customExam.startTs) / 1000);
    const saved = await saveExamAttempt({
      category: cloud.customExam.category,
      title: cloud.customExam.title,
      questions: cloud.customExam.questions,
      answers: cloud.customExam.answers,
      negMark: cloud.customExam.negMark,
      durationSec
    });
    cloud.customExam.lastAttemptId = saved?.id || null;
    renderCustomExamView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function renderCustomExamView() {
    const el = document.getElementById('customExamContainer');
    if (!el) return;
    await ensureExamSources();
    const ce = cloud.customExam;
    const letters = ['A', 'B', 'C', 'D'];

    if (ce.active) {
      const bnLetters = ['ক', 'খ', 'গ', 'ঘ'];
      let resultHtml = '';
      if (ce.submitted) {
        let right = 0, wrong = 0, skipped = 0;
        ce.questions.forEach((q, idx) => {
          const ch = ce.answers[idx];
          if (ch === undefined) skipped++;
          else if (ch === q.ans) right++;
          else wrong++;
        });
        const negCut = wrong * ce.negMark;
        const net = Math.max(0, right - negCut).toFixed(2);
        const accNum = (right + wrong) > 0 ? Number(((right / (right + wrong)) * 100).toFixed(1)) : 0;
        const acc = accNum.toFixed(1);
        const ceTier = getGrowthTier(accNum);
        resultHtml = `
          <div class="score-banner bn-text">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <div>
                <span class="growth-banner-pill">${ceTier.icon} ${ceTier.label}</span>
                <h3 style="margin:5px 0 2px;color:#fff;">✨ ফলাফল প্রকাশিত — ${esc(ce.title)}</h3>
                <p class="small" style="margin:0;opacity:0.95;">${ceTier.msg}</p>
              </div>
              <div class="row-gap">
                ${wrong > 0 ? `<button class="btn btn-sm btn-light-ghost" id="btnScrollFirstWrong">📖 ভুলগুলো রিভিউ</button>` : ''}
                <button class="btn btn-sm btn-light-ghost" id="btnPrintCustomResult">🖨 Print Scorecard</button>
                <button class="btn btn-sm btn-light-ghost" id="btnNewCustomExam">↺ New Exam</button>
              </div>
            </div>
            <div class="scorecard-stats">
              <div><span>Net Score</span><strong>${net} / ${ce.questions.length}</strong></div>
              <div><span>সঠিক ✅</span><strong>${right}</strong></div>
              <div><span>রিভিশনযোগ্য 📖</span><strong>${wrong}</strong></div>
              <div><span>স্কিপ ⏭</span><strong>${skipped}</strong></div>
              <div><span>নেগেটিভ (-${ce.negMark})</span><strong>-${negCut.toFixed(2)}</strong></div>
              <div><span>Accuracy</span><strong>${acc}%</strong></div>
            </div>
            <p class="small" style="opacity:0.92;margin-top:8px;">💡 আপনার রেজাল্ট প্রোফাইলে এবং শেখার বাকি প্রশ্নগুলো ক্লাউড <strong>Mistake-to-Mastery Bank</strong>-এ স্বয়ংক্রিয়ভাবে সেভ হয়েছে!</p>
          </div>
          ${renderPostExamCoachHtml(ce.title, right, wrong, skipped)}
          ${renderConfidenceInsightsHtml(ce.questions, ce.answers, ce.confidence, 'ceConfBox')}
        `;
      }
      const ceConfAnalysis = ce.submitted ? analyzeExamConfidence(ce.questions, ce.answers, ce.confidence) : null;

      const showOmrSheet = !ce.submitted && ce.viewStyle === 'sheet';
      const omrSheetHtml = showOmrSheet ? `
        <aside class="omr-sheet-panel" aria-label="BPSC OMR Bubble Sheet">
          <div class="omr-sheet-head">
            <strong>📄 OMR উত্তরপত্র (Bubble Sheet)</strong>
            <span class="small muted">${Object.keys(ce.answers).length}/${ce.questions.length} Filled</span>
          </div>
          <div class="omr-sheet-grid">
            ${ce.questions.map((q, qIdx) => {
              const chosen = ce.answers[qIdx];
              const isLocked = ce.strictOmrLock && chosen !== undefined;
              const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
              return `
                <div class="omr-row ${chosen !== undefined ? 'is-filled' : ''} ${isLocked ? 'is-locked' : ''}">
                  <button type="button" class="omr-qnum" data-scroll-q="ce-q-${qIdx}">${qIdx + 1}</button>
                  <div class="omr-bubbles">
                    ${[0, 1, 2, 3].map(oi => `
                      <button type="button" class="omr-bubble ${chosen === oi ? 'filled' : ''}" data-cqi="${qIdx}" data-coi="${oi}" ${isLocked ? 'disabled' : ''}>${rowLbls[oi]}</button>
                    `).join('')}
                  </div>
                  ${isLocked ? '<span class="omr-lock-ico" title="Locked">🔒</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </aside>
      ` : '';

      el.innerHTML = `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;">
          <button class="btn btn-outline btn-sm" id="btnExitCustomExam">← Back to Exam Builder</button>
          <span class="bcs-tag">${esc(ce.title)} • ${ce.questions.length} Questions</span>
        </div>

        ${!ce.submitted ? `
          <div class="omr-bar">
            <div>📝 <strong>${esc(ce.title)}</strong> • Neg: <strong>-${ce.negMark}</strong> • Answered: <strong>${Object.keys(ce.answers).length}/${ce.questions.length}</strong></div>
            <div class="row-gap">
              <div class="chip-group" style="margin:0;">
                <button type="button" class="chip ${ce.viewStyle === 'cards' ? 'active' : ''}" id="btnCeStyleCards">📝 Cards</button>
                <button type="button" class="chip ${ce.viewStyle === 'sheet' ? 'active' : ''}" id="btnCeStyleSheet">📄 OMR Sheet</button>
              </div>
              <label class="omr-lock-toggle" title="একবার বৃত্ত ভরাট করলে আর পরিবর্তন করা যাবে না">
                <input type="checkbox" id="cbCeStrictLock" ${ce.strictOmrLock ? 'checked' : ''} />
                <span>🔒 Lock</span>
              </label>
              <span id="customExamTimer" style="font-weight:800;font-size:15px;">⏱ ${formatTimeMMSS(ce.timerSec)}</span>
              <button class="btn btn-sm btn-primary" id="btnSubmitCustomExam">✓ Submit &amp; Publish Result</button>
            </div>
          </div>
        ` : resultHtml}

        <div class="${showOmrSheet ? 'omr-exam-layout' : ''}">
          <div class="omr-questions-col">
            ${ce.questions.map((q, idx) => {
              const chosen = ce.answers[idx];
              const reveal = ce.submitted;
              const isLocked = !ce.submitted && ce.strictOmrLock && chosen !== undefined;
              const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
              return `
                <div class="mcq-card" id="ce-q-${idx}">
                  <div class="card-meta-top">
                    <div class="row-gap">
                      <span class="bcs-tag">Q${idx + 1} • ${esc(q.subjectName || q.tag || 'Exam')}</span>
                      ${reveal ? diffBadgeHtml(q.difficulty) : ''}
                      ${reveal && ceConfAnalysis?.uncertainByIdx?.[idx] ? `<span class="lucky-guess-badge" title="${esc(ceConfAnalysis.uncertainByIdx[idx])}">🎲 দ্বিধায় সঠিক</span>` : ''}
                    </div>
                    ${reveal
                      ? `<button class="report-btn-inline" data-rep-idx="${idx}" title="Report issue in this question">🚩 Report</button>`
                      : `<div class="row-gap" style="gap:6px;">
                          <button type="button" class="doubt-flag-btn ${ce.confidence?.flags?.[idx] ? 'is-flagged' : ''}" data-cedoubt="${idx}" title="ঐচ্ছিক: দ্বিধা বা আন্দাজ হলে মার্ক করুন">🤔 দ্বিধা</button>
                          ${chosen !== undefined ? `<span class="small" style="color:var(--primary);font-weight:700;">${isLocked ? '🔒 Locked' : '● Filled'}</span>` : ''}
                        </div>`}
                  </div>
                  <div class="mcq-question">${esc(q.q)}</div>
                  <div class="mcq-options">
                    ${q.options.map((opt, oi) => {
                      let cls = 'mcq-opt';
                      if (reveal) {
                        if (oi === q.ans) cls += ' is-correct';
                        else if (chosen === oi) cls += ' is-wrong';
                      } else if (chosen === oi) {
                        cls += ' is-selected';
                      }
                      return `<button class="${cls}" data-cqi="${idx}" data-coi="${oi}" ${reveal || isLocked ? 'disabled' : ''}>
                        <strong>${rowLbls[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                      </button>`;
                    }).join('')}
                  </div>
                  ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>` : ''}
                  ${reveal ? renderMcqActionBar(q, { sourceLabel: ce.title, fallbackSrc: q.src || null, idxKey: `ce_${idx}`, alreadyOpen: true }) : ''}
                </div>
              `;
            }).join('')}
          </div>
          ${omrSheetHtml}
        </div>

        ${!ce.submitted ? `
          <div style="text-align:center;margin:20px 0;">
            <button class="btn btn-primary" id="btnSubmitCustomExamBottom" style="padding:12px 28px;font-size:15px;">✓ Submit Exam &amp; Publish Result</button>
          </div>
        ` : ''}
      `;

      el.querySelector('#btnExitCustomExam')?.addEventListener('click', () => {
        stopCustomTimer();
        ce.active = false;
        renderCustomExamView();
      });
      el.querySelector('#btnNewCustomExam')?.addEventListener('click', () => {
        stopCustomTimer();
        ce.active = false;
        renderCustomExamView();
      });
      el.querySelector('#btnPrintCustomResult')?.addEventListener('click', () => window.print());
      el.querySelector('#btnScrollFirstWrong')?.addEventListener('click', () => {
        const wIdx = ce.questions.findIndex((q, idx) => ce.answers[idx] !== undefined && ce.answers[idx] !== q.ans);
        if (wIdx >= 0) document.getElementById(`ce-q-${wIdx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      el.querySelector('#btnCeStyleCards')?.addEventListener('click', () => { ce.viewStyle = 'cards'; renderCustomExamView(); });
      el.querySelector('#btnCeStyleSheet')?.addEventListener('click', () => { ce.viewStyle = 'sheet'; renderCustomExamView(); });
      el.querySelector('#cbCeStrictLock')?.addEventListener('change', (e) => { ce.strictOmrLock = e.target.checked; renderCustomExamView(); });
      el.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
      const promptCeSubmit = () => openExamSubmitConfirm({
        title: ce.title,
        total: ce.questions.length,
        answers: ce.answers,
        doubtFlags: ce.confidence?.flags,
        qIdPrefix: 'ce-q-',
        onConfirm: submitCustomExam
      });
      el.querySelector('#btnSubmitCustomExam')?.addEventListener('click', promptCeSubmit);
      el.querySelector('#btnSubmitCustomExamBottom')?.addEventListener('click', promptCeSubmit);
      el.querySelectorAll('[data-cedoubt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const on = toggleConfidenceDoubt(ce.confidence, Number(btn.dataset.cedoubt));
          btn.classList.toggle('is-flagged', on);
        });
      });
      el.querySelector('.btn-save-lucky-guesses[data-conf-target="ceConfBox"]')?.addEventListener('click', async (e) => {
        if (!ceConfAnalysis?.luckyGuesses?.length) return;
        e.currentTarget.disabled = true;
        await saveLuckyGuessesToBank(ceConfAnalysis.luckyGuesses, ce.title);
        e.currentTarget.textContent = '✓ Mistake Lab-এ সেভ হয়েছে!';
      });
      el.querySelectorAll('[data-cqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.dataset.cqi);
          const newOi = Number(btn.dataset.coi);
          if (ce.strictOmrLock && ce.answers[qi] !== undefined) return;
          recordConfidenceAnswer(ce.confidence, qi, ce.answers[qi], newOi);
          ce.answers[qi] = newOi;
          renderCustomExamView();
        });
      });
      el.querySelectorAll('.report-btn-inline').forEach(btn => {
        btn.addEventListener('click', () => {
          const q = ce.questions[Number(btn.dataset.repIdx)];
          if (q) reportQuestion(ce.title, q.q);
        });
      });
      bindMcqActionBar(el);
      return;
    }

    // Builder Screen
    const subjects = cloud.allCatalog?.subjects || [];
    const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
    const dailySeed = Number(todayStr.replace(/-/g, ''));

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:20px;">
        <h2>🎯 Live Custom Model Test &amp; Daily Challenge</h2>
        <p>নিজের পছন্দের সাবজেক্ট, প্রশ্ন সংখ্যা ও নেগেটিভ মার্কিং বেছে নিয়ে তাৎক্ষণিক OMR পরীক্ষা দিন — রেজাল্ট ও ভুল প্রশ্ন অটো ক্লাউডে সেভ হবে!</p>
      </div>

      <div class="daily-challenge-card">
        <div>
          <span class="notice-badge">🔥 Daily 10-MCQ Challenge • ${esc(todayStr)}</span>
          <h3 class="bn-text" style="margin:6px 0 4px;">আজকের ১০ প্রশ্নের কুইক চ্যালেঞ্জ (৭ মিনিট)</h3>
          <p class="small muted bn-text">প্রতিদিন এই চ্যালেঞ্জটি দিলে আপনার <strong>🔥 Study Streak</strong> বাড়বে এবং লিডারবোর্ডে র‍্যাংক এগোবে!</p>
        </div>
        <button class="btn btn-primary" id="btnStartDailyChallenge">⚡ Start Today's Challenge →</button>
      </div>

      <div class="card-panel" style="margin-top:18px;">
        <h3 class="panel-title">⚡ ১-ক্লিক রেডিমেড মডেল টেস্ট (Preset Exams)</h3>
        <div class="preset-grid">
          <button class="preset-card" data-preset="bcs-mega">
            <strong>🏛 BCS Mega Mixed (50 Q)</strong>
            <span class="small muted">বাংলা + English + সংবিধান + GK • -0.50 Neg • 35 min</span>
          </button>
          <button class="preset-card" data-preset="bangla-30">
            <strong>🇧🇩 সম্পূর্ণ বাংলা (30 Q)</strong>
            <span class="small muted">বাংলা ১ম + ২য় পত্র • -0.50 Neg • 20 min</span>
          </button>
          <button class="preset-card" data-preset="english-30">
            <strong>📘 Complete English (30 Q)</strong>
            <span class="small muted">English Literature + Grammar • -0.50 Neg • 20 min</span>
          </button>
          <button class="preset-card" data-preset="bd-const-25">
            <strong>🏛️ বাংলাদেশ ও সংবিধান (25 Q)</strong>
            <span class="small muted">ইতিহাস, মুক্তিযুদ্ধ ও ১৫৩ অনুচ্ছেদ • -0.50 Neg • 18 min</span>
          </button>
          <button class="preset-card" data-preset="eee-tech">
            <strong>⚡ EEE Power &amp; BCS Tech (30 Q)</strong>
            <span class="small muted">Circuits, Machines, Power, Electronics • -0.25 Neg • 25 min</span>
          </button>
          <button class="preset-card" data-preset="bank-it">
            <strong>🏦 Bank &amp; IT Combined (30 Q)</strong>
            <span class="small muted">English Medium Bank + CSE/IT • -0.25 Neg • 25 min</span>
          </button>
        </div>
      </div>

      <div class="card-panel" style="margin-top:18px;">
        <h3 class="panel-title">🛠 Custom Exam Builder (নিজের মতো পরীক্ষা সাজান)</h3>
        <p class="small muted bn-text" style="margin-bottom:12px;">নিচে থেকে যেকোনো ১ বা একাধিক সাবজেক্ট টিক দিন:</p>

        <div class="subject-check-grid">
          ${subjects.map(s => {
            const checked = ce.selectedSubjects.includes(s.id);
            return `
              <label class="subj-check-pill ${checked ? 'checked' : ''}">
                <input type="checkbox" class="ce-subj-cb" value="${esc(s.id)}" ${checked ? 'checked' : ''} />
                <span>${esc(s.icon)} ${esc(s.name.split('(')[0].trim())}</span>
              </label>
            `;
          }).join('')}
        </div>

        <div class="form-grid-4" style="margin-top:16px;">
          <div>
            <label class="form-label">প্রশ্ন সংখ্যা (Questions)</label>
            <select id="ceCount" class="select-input">
              ${[10, 20, 30, 50, 100].map(n => `<option value="${n}" ${ce.count === n ? 'selected' : ''}>${n} Questions</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">কঠিনত্ব (Difficulty Level)</label>
            <select id="ceDiff" class="select-input">
              <option value="all" ${ce.difficulty === 'all' ? 'selected' : ''}>🎯 All Mixed (সব স্তর)</option>
              <option value="easy" ${ce.difficulty === 'easy' ? 'selected' : ''}>🟢 Easy (বেসিক ও ফাউন্ডেশন)</option>
              <option value="medium" ${ce.difficulty === 'medium' ? 'selected' : ''}>🟡 Medium (BCS / স্ট্যান্ডার্ড)</option>
              <option value="hard" ${ce.difficulty === 'hard' ? 'selected' : ''}>🔴 Hard (কঠিন ও ট্র্যাপ প্রশ্ন)</option>
            </select>
          </div>
          <div>
            <label class="form-label">নেগেটিভ মার্কিং (Negative Mark)</label>
            <select id="ceNeg" class="select-input">
              <option value="0.5" ${ce.negMark === 0.5 ? 'selected' : ''}>-0.50 (BCS / BPSC Standard)</option>
              <option value="0.25" ${ce.negMark === 0.25 ? 'selected' : ''}>-0.25 (Bank / EEE / NSI)</option>
              <option value="0" ${ce.negMark === 0 ? 'selected' : ''}>0.00 (Practice — No Negative)</option>
            </select>
          </div>
          <div>
            <label class="form-label">সময় (Minutes)</label>
            <select id="ceTime" class="select-input">
              ${[7, 10, 15, 20, 30, 45, 60].map(t => `<option value="${t}" ${ce.timeMin === t ? 'selected' : ''}>${t} Minutes</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="margin-top:16px;" class="row-gap">
          <button class="btn btn-primary" id="btnLaunchCustomExam">🚀 Start Custom Model Test →</button>
          <button class="btn btn-outline btn-sm" id="btnSelectAllBcs">Select All BCS (12)</button>
          <button class="btn btn-outline btn-sm" id="btnClearSubj">Clear All</button>
        </div>
      </div>
    `;

    el.querySelector('#btnStartDailyChallenge')?.addEventListener('click', () => {
      startCustomExam({
        title: `Daily 10-MCQ Challenge (${todayStr})`,
        category: 'daily-challenge',
        subjectIds: ['bn-grammar', 'bn-literature', 'en-grammar', 'en-literature', 'gk-bd-constitution', 'gk-intl', 'math-general', 'general-science', 'bcs-ict', 'mental-ability', 'ethics-governance', 'geo-environment'],
        count: 10,
        negMark: 0.5,
        timeMin: 7,
        dailySeed
      });
    });

    const presetMap = {
      'bcs-mega': { title: 'BCS Mega Mixed Model Test (50 Q)', category: 'bcs-constitution', subjectIds: ['bn-grammar', 'bn-literature', 'en-grammar', 'en-literature', 'gk-bd-constitution', 'gk-intl', 'math-general', 'general-science', 'bcs-ict', 'mental-ability', 'ethics-governance', 'geo-environment'], count: 50, negMark: 0.5, timeMin: 35 },
      'bangla-30': { title: 'সম্পূর্ণ বাংলা মডেল টেস্ট (৩০ প্রশ্ন)', category: 'bcs-constitution', subjectIds: ['bn-grammar', 'bn-literature'], count: 30, negMark: 0.5, timeMin: 20 },
      'english-30': { title: 'Complete English Model Test (30 Q)', category: 'bcs-constitution', subjectIds: ['en-grammar', 'en-literature'], count: 30, negMark: 0.5, timeMin: 20 },
      'bd-const-25': { title: 'বাংলাদেশ ও সংবিধান স্পেশাল টেস্ট (২৫ প্রশ্ন)', category: 'bcs-constitution', subjectIds: ['gk-bd-constitution'], count: 25, negMark: 0.5, timeMin: 18 },
      'eee-tech': { title: 'EEE Power Sector & BCS Tech Test (30 Q)', category: 'eee-power-tech', subjectIds: ['eee-circuits', 'eee-machines', 'eee-power-systems', 'eee-electronics', 'eee-comm-control-digital', 'eee-measurements-em-signals'], count: 30, negMark: 0.25, timeMin: 25 },
      'bank-it': { title: 'Bangladesh Bank & IT Combined Test (30 Q)', category: 'bb-combined-bank', subjectIds: ['en-grammar', 'bank-math', 'banking-finance', 'it-programming-dsa', 'it-dbms', 'it-networks-security', 'it-os-se'], count: 30, negMark: 0.25, timeMin: 25 }
    };

    el.querySelectorAll('.preset-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const cfg = presetMap[btn.dataset.preset];
        if (cfg) startCustomExam(cfg);
      });
    });

    el.querySelectorAll('.ce-subj-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        ce.selectedSubjects = [...el.querySelectorAll('.ce-subj-cb:checked')].map(c => c.value);
        cb.closest('.subj-check-pill')?.classList.toggle('checked', cb.checked);
      });
    });
    el.querySelector('#ceCount')?.addEventListener('change', e => { ce.count = Number(e.target.value); });
    el.querySelector('#ceDiff')?.addEventListener('change', e => { ce.difficulty = e.target.value; });
    el.querySelector('#ceNeg')?.addEventListener('change', e => { ce.negMark = Number(e.target.value); });
    el.querySelector('#ceTime')?.addEventListener('change', e => { ce.timeMin = Number(e.target.value); });

    el.querySelector('#btnSelectAllBcs')?.addEventListener('click', () => {
      ce.selectedSubjects = subjects.filter(s => s.group === 'BCS Subjects').map(s => s.id);
      renderCustomExamView();
    });
    el.querySelector('#btnClearSubj')?.addEventListener('click', () => {
      ce.selectedSubjects = [];
      renderCustomExamView();
    });
    el.querySelector('#btnLaunchCustomExam')?.addEventListener('click', () => {
      if (!ce.selectedSubjects.length) { toast('অন্তত ১টি সাবজেক্ট সিলেক্ট করুন।'); return; }
      const diffLabelMap = { all: 'Mixed', easy: 'Easy', medium: 'Medium', hard: 'Hard' };
      const diffLbl = diffLabelMap[ce.difficulty] || 'Mixed';
      startCustomExam({
        title: `Custom Model Test (${ce.selectedSubjects.length} Subj • ${diffLbl} • ${ce.count} Q)`,
        category: 'custom-model-test',
        subjectIds: ce.selectedSubjects,
        count: ce.count,
        difficulty: ce.difficulty,
        negMark: ce.negMark,
        timeMin: ce.timeMin
      });
    });
  }

  // ==================== VIEW 13: LIVE LEADERBOARD ====================
  async function renderLeaderboardView() {
    const el = document.getElementById('leaderboardContainer');
    if (!el) return;

    if (!cloud.user) {
      el.innerHTML = `
        <div class="guest-wall-card">
          <div class="guest-wall-icon">🏆</div>
          <h2 class="bn-text">Live Merit List &amp; Leaderboard</h2>
          <p class="bn-text muted" style="max-width:540px;margin:10px auto 20px;">
            প্রতিটি ক্যাটাগরির সেরা পরীক্ষার্থীদের মেধা তালিকা ও নিজের র‍্যাংক দেখতে অনুগ্রহ করে ফ্রি লগইন করুন।
          </p>
          <div class="row-gap" style="justify-content:center;">
            <button class="btn btn-primary" id="btnLbSignup">✨ ফ্রি অ্যাকাউন্ট খুলুন</button>
            <button class="btn btn-outline" id="btnLbLogin">🔑 লগইন করুন</button>
          </div>
        </div>
      `;
      el.querySelector('#btnLbSignup')?.addEventListener('click', () => openAuthModal('signup'));
      el.querySelector('#btnLbLogin')?.addEventListener('click', () => openAuthModal('login'));
      return;
    }

    el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🏆 মেধা তালিকা ও সাপ্তাহিক লিগ প্রস্তুত হচ্ছে...</span></div>`;
    const isWeekly = cloud.leaderboardTab === 'weekly';
    try {
      const rows = await sbFetch('/rest/v1/rpc/get_leaderboard', {
        method: 'POST',
        body: JSON.stringify({ p_category: isWeekly ? 'all' : cloud.leaderboardCat, p_limit: isWeekly ? 100 : 30 })
      });
      cloud.leaderboard = Array.isArray(rows) ? rows : [];
    } catch (err) {
      el.innerHTML = `<div class="trap-card">লিডারবোর্ড লোড করতে সমস্যা হয়েছে: ${esc(err.message)}</div>`;
      return;
    }

    const cats = [
      { id: 'all', label: '🌐 All Exams' },
      { id: 'bcs-constitution', label: '🏛 BCS & সংবিধান' },
      { id: 'custom-model-test', label: '🎯 Custom Model Test' },
      { id: 'daily-challenge', label: '🔥 Daily Challenge' },
      { id: 'eee-power-tech', label: '⚡ EEE Power' },
      { id: 'bb-combined-bank', label: '🏦 Bank (EN)' },
      { id: 'nsi-iba-petrobangla', label: '🕵️ NSI & IBA' },
      { id: 'it-bank-govt-bank', label: '💻 IT & CSE' },
      { id: 'grade-9-20-noncadre', label: '📋 ৯ম–২০তম গ্রেড' }
    ];

    const list = cloud.leaderboard;
    const medals = ['🥇', '🥈', '🥉'];

    const tabBarHtml = `
      <div class="chip-group" style="margin-bottom:16px;">
        <button type="button" class="chip ${isWeekly ? 'active' : ''}" data-lbtab="weekly">🏅 সাপ্তাহিক ২০ জনের লিগ</button>
        <button type="button" class="chip ${!isWeekly ? 'active' : ''}" data-lbtab="alltime">🌐 সার্বিক মেধা তালিকা</button>
      </div>
    `;

    let bodyHtml = '';
    if (isWeekly) {
      const myName = String(cloud.profile?.full_name || 'আপনি').trim();
      const myShort = getShortDisplayName(myName).toLowerCase();
      const ranked = list.map(r => {
        const leaguePts = Number(r.exams_taken || 0) * 20 + Number(r.total_correct || 0) * 2 + Number(r.study_streak || 0) * 15;
        return { ...r, leaguePts };
      });
      const myAttemptCount = (cloud.attempts || []).length;
      const myRight = (cloud.attempts || []).reduce((s, a) => s + Number(a.correct_count || 0), 0);
      const myStreak = Number(cloud.profile?.study_streak || 0);
      const myPts = myAttemptCount * 20 + myRight * 2 + myStreak * 15;

      let myIdxInAll = ranked.findIndex(r => String(r.display_name || '').toLowerCase() === myName.toLowerCase() || String(r.display_name || '').toLowerCase().includes(myShort));
      if (myIdxInAll === -1) {
        ranked.push({
          display_name: myName,
          target_exam: cloud.profile?.target_exam || 'BCS Cadre',
          exams_taken: myAttemptCount,
          total_correct: myRight,
          best_score: 0,
          avg_accuracy: 0,
          study_streak: myStreak,
          leaguePts: myPts,
          _isMe: true
        });
      } else {
        ranked[myIdxInAll]._isMe = true;
      }
      ranked.sort((a, b) => b.leaguePts - a.leaguePts || Number(b.avg_accuracy || 0) - Number(a.avg_accuracy || 0));
      const myGlobalIdx = ranked.findIndex(r => r._isMe);
      const cohortNum = Math.floor(Math.max(0, myGlobalIdx) / 20);
      const cohort = ranked.slice(cohortNum * 20, cohortNum * 20 + 20);
      const myCohortRank = cohort.findIndex(r => r._isMe) + 1;
      const fifthPts = cohort[4]?.leaguePts ?? 0;
      const myEntry = cohort.find(r => r._isMe) || ranked[myGlobalIdx] || { leaguePts: 0 };
      const ptsToTop5 = Math.max(0, fifthPts - Number(myEntry.leaguePts || 0) + 1);

      const leagueTier = cohortNum === 0
        ? { icon: '💎', name: 'ডায়মন্ড ক্যাডার লিগ' }
        : cohortNum === 1
          ? { icon: '🥇', name: 'গোল্ড লিগ' }
          : cohortNum === 2
            ? { icon: '🥈', name: 'সিলভার লিগ' }
            : { icon: '🥉', name: 'ব্রোঞ্জ লিগ' };

      bodyHtml = `
        <div class="league-banner-card bn-text">
          <div class="league-banner-top">
            <div>
              <span class="growth-banner-pill">${leagueTier.icon} ${leagueTier.name} • গ্রুপ #${cohortNum + 1}</span>
              <h3 style="margin:6px 0 3px;color:#fff;">২০ জনের চাপমুক্ত ফ্রেন্ডলি লিগ</h3>
              <p class="small" style="margin:0;opacity:0.94;">
                ${myCohortRank > 0 && myCohortRank <= 5
                  ? `🎉 অভিনন্দন! আপনি এখন <strong>টপ-৫ প্রোমোশন জোনে</strong> আছেন (গ্রুপ র‍্যাংক #${myCohortRank})!`
                  : `🚀 আর মাত্র <strong>${ptsToTop5} লিগ পয়েন্ট</strong> পেলেই আপনি টপ-৫ প্রোমোশন জোনে উঠবেন! (১টি পরীক্ষা = +২০ পয়েন্ট)`}
              </p>
            </div>
            <div class="mistake-hero-stat">
              <span>⏳ সপ্তাহ শেষ হতে</span>
              <strong>${getWeeklyResetCountdown()}</strong>
            </div>
          </div>
          <div class="small" style="opacity:0.86;margin-top:8px;">
            💡 লিগ পয়েন্ট = (প্রতি পরীক্ষা × ২০) + (সঠিক উত্তর × ২) + (স্ট্রিক দিন × ১৫) • সবার ইমেইল ও মোবাইল ১০০% গোপন!
          </div>
        </div>

        <div class="card-panel bn-text">
          <div class="league-list">
            ${cohort.map((r, i) => {
              const rank = i + 1;
              const isTop5 = rank <= 5;
              return `
                <div class="league-row ${isTop5 ? 'is-top5' : ''} ${r._isMe ? 'is-me' : ''}">
                  <div class="lr-rank">${rank <= 3 ? medals[rank - 1] : '#' + rank}</div>
                  <div class="lr-info">
                    <strong>${esc(r.display_name)} ${r._isMe ? '<span class="bcs-tag" style="margin-left:4px;">👤 আপনি</span>' : ''}</strong>
                    <div class="small muted">${esc(r.target_exam || 'BCS & Govt')} • ${r.exams_taken || 0} পরীক্ষা • 🔥${r.study_streak || 0}</div>
                  </div>
                  <div class="lr-score">
                    <strong>${r.leaguePts} pts</strong>
                    <span class="small muted">${r.avg_accuracy || 0}% acc</span>
                  </div>
                </div>
                ${rank === 5 && cohort.length > 5 ? `<div class="league-promo-divider">▲ টপ-৫ প্রোমোশন জোন ▲</div>` : ''}
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="chip-group" style="margin-bottom:18px;">
          ${cats.map(c => `<button class="chip ${cloud.leaderboardCat === c.id ? 'active' : ''}" data-lbcat="${esc(c.id)}">${esc(c.label)}</button>`).join('')}
        </div>

        ${list.length === 0 ? `<div class="empty-state">এই ক্যাটাগরিতে এখনো কেউ পরীক্ষা দেয়নি — প্রথম পরীক্ষা দিয়ে ১ম স্থান দখল করুন! 🚀</div>` : `
          <div class="podium-3-grid">
            ${list.slice(0, 3).map((r, i) => `
              <div class="podium-card rank-${i + 1}">
                <div class="podium-medal">${medals[i]}</div>
                <div class="podium-name">${esc(r.display_name)}</div>
                <div class="small muted">${esc(r.target_exam)}</div>
                <div class="podium-score">${r.best_score} pts</div>
                <div class="small">Accuracy: <strong>${r.avg_accuracy}%</strong> • Exams: <strong>${r.exams_taken}</strong> • 🔥${r.study_streak || 0}</div>
              </div>
            `).join('')}
          </div>

          <div class="card-panel" style="margin-top:16px;">
            <div class="table-scroll">
              <table class="blueprint-table" style="margin:0;">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Candidate Name</th>
                    <th>Target Track</th>
                    <th>Exams</th>
                    <th>Total Right</th>
                    <th>Best Score</th>
                    <th>Avg Accuracy</th>
                    <th>Streak</th>
                  </tr>
                </thead>
                <tbody>
                  ${list.map((r, i) => `
                    <tr>
                      <td><strong>${i < 3 ? medals[i] : '#' + (i + 1)}</strong></td>
                      <td><strong>${esc(r.display_name)}</strong></td>
                      <td class="small">${esc(r.target_exam)}</td>
                      <td>${r.exams_taken}</td>
                      <td>✅ ${r.total_correct}</td>
                      <td><strong>${r.best_score}</strong></td>
                      <td><strong>${r.avg_accuracy}%</strong></td>
                      <td>🔥 ${r.study_streak || 0}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `}
      `;
    }

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:16px;">
        <h2>🏆 Live Merit List &amp; Friendly Weekly League</h2>
        <p>ছোট ২০ জনের গ্রুপে চাপমুক্ত প্রতিযোগিতা অথবা ক্যাটাগরিভিত্তিক সার্বিক মেধা তালিকা! (সবার ইমেইল ও মোবাইল ১০০% গোপন থাকে!)</p>
      </div>
      ${tabBarHtml}
      ${bodyHtml}
    `;

    el.querySelectorAll('[data-lbtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        cloud.leaderboardTab = btn.dataset.lbtab;
        renderLeaderboardView();
      });
    });

    el.querySelectorAll('[data-lbcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        cloud.leaderboardCat = btn.dataset.lbcat;
        renderLeaderboardView();
      });
    });
  }

  // ==================== VIEW 10 (UPGRADED): 5-FEATURE MISTAKE-TO-MASTERY EXAM SYSTEM ====================
  function stopMistakeTimer() {
    if (cloud.mistakeRetest.interval) {
      clearInterval(cloud.mistakeRetest.interval);
      cloud.mistakeRetest.interval = null;
    }
  }

  function startMistakeExam({ sourceTab = 'active', pool = null }) {
    const ui = cloud.mistakeUi;
    const rt = cloud.mistakeRetest;
    const srcArr = Array.isArray(pool) ? pool : (sourceTab === 'mastered' ? cloud.masteredMistakes : cloud.mistakes);
    if (!srcArr.length) {
      toast('এই তালিকায় পরীক্ষা দেওয়ার মতো কোনো প্রশ্ন নেই।');
      return;
    }
    const cnt = ui.examCount === 0 ? srcArr.length : Math.min(ui.examCount, srcArr.length);
    const picked = shuffleArray(srcArr).slice(0, cnt);

    stopMistakeTimer();
    rt.active = true;
    rt.submitted = false;
    rt.mode = sourceTab;
    rt.questions = picked;
    rt.answers = {};
    rt.negMark = Number(ui.examNeg || 0);
    rt.timerSec = Math.max(180, Math.min(3600, picked.length * 45));
    rt.startTs = Date.now();
    rt.summary = null;
    rt.confidence = createConfidenceTracker();

    rt.interval = setInterval(() => {
      rt.timerSec--;
      const disp = document.getElementById('mistakeExamTimer');
      if (disp) disp.textContent = '⏱ ' + formatTimeMMSS(rt.timerSec);
      if (rt.timerSec <= 0) submitMistakeExam();
    }, 1000);

    renderCloudMistakeBank();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function submitMistakeExam() {
    closeExamSubmitConfirm();
    const rt = cloud.mistakeRetest;
    const ui = cloud.mistakeUi;
    if (rt.submitted) return;
    stopMistakeTimer();
    rt.submitted = true;

    const meta = getMistakeMetaMap();
    const nowIso = new Date().toISOString();
    let right = 0, wrong = 0, skipped = 0;
    let masteredNow = 0, halfStep = 0, keptWrong = 0;
    const toMasterIds = [];

    const todayKey = getDhakaDateKey(0);
    const toUnmasterIds = [];

    rt.questions.forEach((m, idx) => {
      const ch = rt.answers[idx];
      const qHash = m.question_hash || hashQuestion(m.question_text);
      const prev = meta[qHash] || { missCount: 1, streak: 0, srsBox: 0 };

      if (ch === undefined || ch === null) {
        skipped++;
        if (rt.mode === 'active') keptWrong++;
      } else if (ch === m.correct_ans) {
        right++;
        const nextBox = Math.min(4, Number(prev.srsBox || 0) + 1);
        const nextRev = getDhakaDateKey(SRS_INTERVALS[nextBox]);
        if (rt.mode === 'active' || (rt.mode === 'due' && !m.mastered)) {
          const curStreak = Number(prev.streak || 0);
          if (!ui.strict2x || curStreak >= 1) {
            toMasterIds.push(m.id);
            meta[qHash] = { ...prev, streak: 2, srsBox: nextBox, nextReviewAt: nextRev, updatedAt: nowIso };
            masteredNow++;
          } else {
            meta[qHash] = { ...prev, streak: 1, srsBox: Math.max(1, nextBox), nextReviewAt: getDhakaDateKey(1), updatedAt: nowIso };
            halfStep++;
          }
        } else {
          // Mastered / due-mastered review: advance Anki interval (1d -> 3d -> 7d -> 21d)
          meta[qHash] = { ...prev, srsBox: nextBox, nextReviewAt: nextRev, updatedAt: nowIso };
        }
      } else {
        wrong++;
        meta[qHash] = {
          ...prev,
          missCount: Math.max(1, Number(prev.missCount || 1)) + 1,
          streak: 0,
          srsBox: 0,
          nextReviewAt: todayKey,
          updatedAt: nowIso
        };
        if (rt.mode === 'active' || rt.mode === 'due') keptWrong++;
        if ((rt.mode === 'due' || rt.mode === 'mastered') && m.mastered) {
          toUnmasterIds.push(m.id);
        }
      }
    });

    saveMistakeMetaMap(meta);

    if (toMasterIds.length > 0) {
      try {
        const idList = toMasterIds.map(encodeURIComponent).join(',');
        await sbFetch(`/rest/v1/mistake_bank?id=in.(${idList})`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify({ mastered: true, updated_at: nowIso })
        });
        const idSet = new Set(toMasterIds);
        const moved = cloud.mistakes.filter(x => idSet.has(x.id)).map(x => ({ ...x, mastered: true, updated_at: nowIso }));
        cloud.mistakes = cloud.mistakes.filter(x => !idSet.has(x.id));
        cloud.masteredMistakes = [...moved, ...cloud.masteredMistakes];
        updateAuthUI();
      } catch (err) {
        console.warn('Auto-mastery batch PATCH skipped:', err.message);
      }
    }

    if (toUnmasterIds.length > 0) {
      try {
        const idList = toUnmasterIds.map(encodeURIComponent).join(',');
        await sbFetch(`/rest/v1/mistake_bank?id=in.(${idList})`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify({ mastered: false, updated_at: nowIso })
        });
        const uSet = new Set(toUnmasterIds);
        const pulled = cloud.masteredMistakes.filter(x => uSet.has(x.id)).map(x => ({ ...x, mastered: false, updated_at: nowIso }));
        cloud.masteredMistakes = cloud.masteredMistakes.filter(x => !uSet.has(x.id));
        cloud.mistakes = [...pulled, ...cloud.mistakes];
        updateAuthUI();
      } catch {}
    }

    const negCut = wrong * Number(rt.negMark || 0);
    const netScore = Math.max(0, Number((right - negCut).toFixed(2)));
    const attempted = right + wrong;
    const accNum = attempted > 0 ? Number(((right / attempted) * 100).toFixed(1)) : 0;
    const durationSec = Math.max(1, Math.round((Date.now() - rt.startTs) / 1000));

    rt.summary = { right, wrong, skipped, negCut, netScore, accNum, masteredNow, halfStep, keptWrong };

    // Record inside Exam Journey & award XP without re-inserting mistakes
    const mappedQs = rt.questions.map(m => ({
      q: m.question_text,
      options: m.options || [],
      ans: m.correct_ans,
      exp: m.explanation || '',
      tag: m.source_tag || m.subject_name || 'Mistake Recovery',
      subjectName: m.subject_name || 'General',
      src: resolveSubjectFallbackSrc(m.subject_name || m.source_tag, m.question_text)
    }));
    const examTitle = rt.mode === 'mastered'
      ? `Mastered Vault Mega Revision (${rt.questions.length} Q)`
      : `Mistake Recovery Exam (${rt.questions.length} Q${ui.strict2x ? ' • 2× Strict' : ''})`;
    saveExamAttempt({
      category: 'mistake-recovery',
      title: examTitle,
      questions: mappedQs,
      answers: rt.answers,
      negMark: rt.negMark,
      durationSec,
      skipMistakeUpsert: true
    }).catch(() => {});

    if (rt.mode === 'active' && masteredNow > 0) {
      toast(`🏆 দারুণ! ${masteredNow}টি ভুল প্রশ্ন পরীক্ষায় সঠিক করে অটো-মাস্টার করেছেন!`);
    }
    renderCloudMistakeBank();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCloudMistakeBank() {
    const el = document.getElementById('mistakeBankContainer');
    if (!el) return;

    if (!cloud.user) {
      el.innerHTML = `
        <div class="guest-wall-card">
          <div class="guest-wall-icon">💡</div>
          <h2 class="bn-text">Mistake-to-Mastery Bank (ভুল জয়ের স্মার্ট ল্যাব)</h2>
          <p class="bn-text muted" style="max-width:560px;margin:10px auto 20px;">
            পরীক্ষায় যেসব প্রশ্ন ভুল করবেন সেগুলো এখানে জমা থাকবে — <strong>Active Recall &amp; Spaced Repetition</strong> পদ্ধতিতে আবার পরীক্ষা দিয়ে সঠিক উত্তর করলেই প্রশ্নটি অটো-মাস্টার্ড হয়ে <strong>🏆 জয় করা প্রশ্নের ভল্টে</strong> চলে যাবে!
          </p>
          <div class="row-gap" style="justify-content:center;">
            <button class="btn btn-primary" id="btnMbSignup">✨ ফ্রি অ্যাকাউন্ট খুলুন</button>
            <button class="btn btn-outline" id="btnMbLogin">🔑 লগইন করুন</button>
          </div>
        </div>
      `;
      el.querySelector('#btnMbSignup')?.addEventListener('click', () => openAuthModal('signup'));
      el.querySelector('#btnMbLogin')?.addEventListener('click', () => openAuthModal('login'));
      return;
    }

    const activeList = cloud.mistakes || [];
    const masteredList = cloud.masteredMistakes || [];
    const ui = cloud.mistakeUi;
    const rt = cloud.mistakeRetest;
    const meta = getMistakeMetaMap();
    const letters = ['A', 'B', 'C', 'D'];
    const bnLetters = ['ক', 'খ', 'গ', 'ঘ'];

    // ==================== RUNNING / SUBMITTED MISTAKE RECOVERY EXAM ====================
    if (rt.active) {
      const isLive = !rt.submitted;
      const showOmrSheet = isLive && rt.viewStyle === 'sheet';
      let resultHtml = '';

      if (rt.submitted && rt.summary) {
        const s = rt.summary;
        const tier = getGrowthTier(s.accNum);
        resultHtml = `
          <div class="score-banner bn-text">
            <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
              <div>
                <span class="growth-banner-pill">${tier.icon} ${tier.label}</span>
                <h3 style="margin:5px 0 2px;color:#fff;">${rt.mode === 'mastered' ? '🏆 Mastered Vault রিভিশন সম্পন্ন!' : '🎯 Mistake Recovery Exam সম্পন্ন!'}</h3>
                <p class="small" style="margin:0;opacity:0.95;">${rt.mode === 'active'
                  ? (s.masteredNow > 0 ? `দারুণ জয়! এই রাউন্ডে আপনি ${s.masteredNow}টি ভুল অটো-মাস্টার করেছেন${s.halfStep > 0 ? ` • আরও ${s.halfStep}টি ১/২ ধাপ পার!` : ''}!` : tier.msg)
                  : tier.msg}</p>
              </div>
              <div class="row-gap">
                ${rt.mode === 'active' && activeList.length > 0 ? `<button type="button" class="btn btn-sm btn-light-ghost" id="btnRetryRemaining">🔁 বাকি ভুলগুলো (${activeList.length})</button>` : ''}
                <button type="button" class="btn btn-sm btn-light-ghost" id="btnPrintMistakeResult">🖨 Print</button>
                <button type="button" class="btn btn-sm btn-light-ghost" id="btnExitRetest">← Mistake Bank</button>
              </div>
            </div>
            <div class="scorecard-stats">
              <div><span>Net Score</span><strong>${s.netScore} / ${rt.questions.length}</strong></div>
              <div><span>সঠিক ✅</span><strong>${s.right}</strong></div>
              ${rt.mode === 'active' ? `<div><span>অটো-মাস্টার্ড 🏆</span><strong>${s.masteredNow}</strong></div>` : `<div><span>রিভিশনযোগ্য 📖</span><strong>${s.wrong}</strong></div>`}
              ${rt.mode === 'active' && s.halfStep > 0 ? `<div><span>১/২ ধাপ পার ⭐</span><strong>${s.halfStep}</strong></div>` : ''}
              ${rt.mode === 'active' ? `<div><span>ডাবল রিভিশনে 🔁</span><strong>${s.keptWrong}</strong></div>` : `<div><span>স্কিপ ⏭</span><strong>${s.skipped}</strong></div>`}
              <div><span>Accuracy</span><strong>${s.accNum.toFixed(1)}%</strong></div>
            </div>
            <p class="small" style="opacity:0.92;margin-top:8px;">
              ${rt.mode === 'active'
                ? '💡 যেগুলো ঠিক করেছেন সেগুলো স্বয়ংক্রিয়ভাবে <strong>🏆 জয় করা প্রশ্নের ভল্টে</strong> সরে গেছে; বাকিগুলো ডাবল রিভিশনের জন্য এখানেই সংরক্ষিত আছে!'
                : '💡 এই রিভিশনের রেজাল্টও আপনার <strong>Exam Journey</strong>-তে সেভ হয়েছে।'}
            </p>
          </div>
          ${renderPostExamCoachHtml(rt.mode === 'mastered' ? 'Mastered Vault Revision' : rt.mode === 'due' ? 'Today Spaced Revision' : 'Mistake Recovery Exam', s.right, s.wrong, s.skipped)}
          ${renderConfidenceInsightsHtml(rt.questions, rt.answers, rt.confidence, 'mbConfBox')}
        `;
      }
      const mbConfAnalysis = rt.submitted ? analyzeExamConfidence(rt.questions, rt.answers, rt.confidence) : null;

      const omrSheetHtml = showOmrSheet ? `
        <aside class="omr-sheet-panel" aria-label="BPSC OMR Bubble Sheet">
          <div class="omr-sheet-head">
            <strong>📄 OMR উত্তরপত্র</strong>
            <span class="small muted" id="mbSheetFilledCount">${Object.keys(rt.answers).length}/${rt.questions.length} Filled</span>
          </div>
          <div class="omr-sheet-grid">
            ${rt.questions.map((m, qIdx) => {
              const chosen = rt.answers[qIdx];
              const isLocked = rt.strictOmrLock && chosen !== undefined;
              const rowLbls = /[\u0980-\u09FF]/.test(m.question_text || '') ? bnLetters : letters;
              return `
                <div class="omr-row ${chosen !== undefined ? 'is-filled' : ''} ${isLocked ? 'is-locked' : ''}" data-omr-row="${qIdx}">
                  <button type="button" class="omr-qnum" data-scroll-q="mb-q-${qIdx}">${qIdx + 1}</button>
                  <div class="omr-bubbles">
                    ${[0, 1, 2, 3].map(oi => `
                      <button type="button" class="omr-bubble ${chosen === oi ? 'filled' : ''}" data-rqi="${qIdx}" data-roi="${oi}" ${isLocked ? 'disabled' : ''}>${rowLbls[oi]}</button>
                    `).join('')}
                  </div>
                  ${isLocked ? '<span class="omr-lock-ico" title="Locked">🔒</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </aside>
      ` : '';

      el.innerHTML = `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="btnExitRetestTop">← Back to Mistake Bank</button>
          <span class="bcs-tag">${rt.mode === 'mastered' ? '🏆 Mastered Vault Revision' : '🎯 Mistake Recovery Exam'} • ${rt.questions.length} প্রশ্ন${rt.negMark > 0 ? ` • -${rt.negMark} Neg` : ''}</span>
        </div>

        ${isLive ? `
          <div class="omr-bar">
            <div>🎯 <strong>Recovery Live Exam</strong> • Answered: <strong id="mbOmrAnsweredCount">${Object.keys(rt.answers).length}/${rt.questions.length}</strong>${ui.strict2x && rt.mode === 'active' ? ' • <span class="bcs-tag">🛡️ ২× Strict</span>' : ''}</div>
            <div class="row-gap">
              <div class="chip-group" style="margin:0;">
                <button type="button" class="chip ${rt.viewStyle === 'cards' ? 'active' : ''}" id="btnMbStyleCards">📝 Cards</button>
                <button type="button" class="chip ${rt.viewStyle === 'sheet' ? 'active' : ''}" id="btnMbStyleSheet">📄 OMR Sheet</button>
              </div>
              <label class="omr-lock-toggle" title="একবার বৃত্ত ভরাট করলে আর পরিবর্তন করা যাবে না">
                <input type="checkbox" id="cbMbStrictLock" ${rt.strictOmrLock ? 'checked' : ''} />
                <span>🔒 Lock</span>
              </label>
              <span id="mistakeExamTimer" style="font-weight:800;font-size:15px;">⏱ ${formatTimeMMSS(rt.timerSec)}</span>
              <button type="button" class="btn btn-sm btn-primary" id="btnSubmitRetest">✓ Submit &amp; Auto-Check</button>
            </div>
          </div>
        ` : resultHtml}

        <div class="${showOmrSheet ? 'omr-exam-layout' : ''}">
          <div class="omr-questions-col">
            ${rt.questions.map((m, idx) => {
              const chosen = rt.answers[idx];
              const reveal = rt.submitted;
              const isLocked = isLive && rt.strictOmrLock && chosen !== undefined;
              const rowLbls = /[\u0980-\u09FF]/.test(m.question_text || '') ? bnLetters : letters;
              return `
                <div class="mcq-card" id="mb-q-${idx}">
                  <div class="card-meta-top">
                    <div class="row-gap" style="gap:6px;">
                      <span class="bcs-tag">Q${idx + 1} • ${esc(m.subject_name || m.source_tag || 'Exam')}</span>
                      ${reveal && mbConfAnalysis?.uncertainByIdx?.[idx] ? `<span class="lucky-guess-badge" title="${esc(mbConfAnalysis.uncertainByIdx[idx])}">🎲 দ্বিধায় সঠিক</span>` : ''}
                    </div>
                    ${isLive
                      ? `<div class="row-gap" style="gap:6px;">
                          <button type="button" class="doubt-flag-btn ${rt.confidence?.flags?.[idx] ? 'is-flagged' : ''}" data-mbdoubt="${idx}" title="ঐচ্ছিক: দ্বিধা বা আন্দাজ হলে মার্ক করুন">🤔 দ্বিধা</button>
                          <span class="small mb-q-status" style="color:var(--primary);font-weight:700;">${chosen !== undefined ? (isLocked ? '🔒 Locked' : '● Filled') : ''}</span>
                        </div>`
                      : ''}
                  </div>
                  <div class="mcq-question">${esc(m.question_text)}</div>
                  <div class="mcq-options">
                    ${(m.options || []).map((opt, oi) => {
                      let cls = 'mcq-opt';
                      if (reveal) {
                        if (oi === m.correct_ans) cls += ' is-correct';
                        else if (chosen === oi) cls += ' is-wrong';
                      } else if (chosen === oi) {
                        cls += ' is-selected';
                      }
                      return `<button type="button" class="${cls}" data-rqi="${idx}" data-roi="${oi}" ${reveal || isLocked ? 'disabled' : ''}>
                        <strong>${rowLbls[oi]}.</strong> ${esc(opt)}${reveal && oi === m.correct_ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                      </button>`;
                    }).join('')}
                  </div>
                  ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.explanation, { compact: true }) : esc(m.explanation)}</div>` : ''}
                  ${reveal ? renderMcqActionBar({ q: m.question_text, options: m.options, ans: m.correct_ans, exp: m.explanation }, { sourceLabel: m.subject_name || m.source_tag || 'Mistake Bank', fallbackSrc: resolveSubjectFallbackSrc(m.subject_name || m.source_tag, m.question_text), idxKey: `mbrt_${idx}`, alreadyOpen: true }) : ''}
                </div>
              `;
            }).join('')}
          </div>
          ${omrSheetHtml}
        </div>

        ${isLive ? `
          <div style="text-align:center;margin:20px 0;">
            <button type="button" class="btn btn-primary" id="btnSubmitRetestBottom" style="padding:12px 28px;font-size:15px;">✓ Submit Exam &amp; Auto-Clear Mastered →</button>
          </div>
        ` : ''}
      `;

      const exit = () => { stopMistakeTimer(); rt.active = false; renderCloudMistakeBank(); };
      el.querySelector('#btnExitRetestTop')?.addEventListener('click', exit);
      el.querySelector('#btnExitRetest')?.addEventListener('click', exit);
      el.querySelector('#btnPrintMistakeResult')?.addEventListener('click', () => window.print());
      el.querySelector('#btnRetryRemaining')?.addEventListener('click', () => {
        ui.tab = 'active';
        ui.subjectFilter = 'all';
        startMistakeExam({ sourceTab: 'active', pool: activeList });
      });
      el.querySelector('#btnMbStyleCards')?.addEventListener('click', () => { rt.viewStyle = 'cards'; renderCloudMistakeBank(); });
      el.querySelector('#btnMbStyleSheet')?.addEventListener('click', () => { rt.viewStyle = 'sheet'; renderCloudMistakeBank(); });
      el.querySelector('#cbMbStrictLock')?.addEventListener('change', (e) => { rt.strictOmrLock = e.target.checked; renderCloudMistakeBank(); });
      el.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
      const promptMbSubmit = () => openExamSubmitConfirm({
        title: rt.mode === 'mastered' ? 'Mastered Vault Revision' : (rt.mode === 'due' ? 'Today Spaced Revision' : 'Mistake Recovery Exam'),
        total: rt.questions.length,
        answers: rt.answers,
        doubtFlags: rt.confidence?.flags,
        qIdPrefix: 'mb-q-',
        onConfirm: submitMistakeExam
      });
      el.querySelector('#btnSubmitRetest')?.addEventListener('click', promptMbSubmit);
      el.querySelector('#btnSubmitRetestBottom')?.addEventListener('click', promptMbSubmit);
      el.querySelectorAll('[data-mbdoubt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const on = toggleConfidenceDoubt(rt.confidence, Number(btn.dataset.mbdoubt));
          btn.classList.toggle('is-flagged', on);
        });
      });
      el.querySelector('.btn-save-lucky-guesses[data-conf-target="mbConfBox"]')?.addEventListener('click', async (e) => {
        if (!mbConfAnalysis?.luckyGuesses?.length) return;
        e.currentTarget.disabled = true;
        await saveLuckyGuessesToBank(mbConfAnalysis.luckyGuesses, 'Mistake Recovery');
        e.currentTarget.textContent = '✓ রিভিশন লিস্টে রাখা হয়েছে!';
      });
      // Zero-lag in-place OMR click updates (0ms DOM rebuild!)
      el.querySelectorAll('[data-rqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (rt.submitted) return;
          const qi = Number(btn.dataset.rqi);
          const newOi = Number(btn.dataset.roi);
          if (rt.strictOmrLock && rt.answers[qi] !== undefined) return;
          recordConfidenceAnswer(rt.confidence, qi, rt.answers[qi], newOi);
          rt.answers[qi] = newOi;

          const card = document.getElementById(`mb-q-${qi}`);
          if (card) {
            card.querySelectorAll('.mcq-options .mcq-opt').forEach(ob => {
              ob.classList.toggle('is-selected', Number(ob.dataset.roi) === newOi);
              if (rt.strictOmrLock) ob.disabled = true;
            });
            const statusEl = card.querySelector('.mb-q-status');
            if (statusEl) statusEl.textContent = rt.strictOmrLock ? '🔒 Locked' : '● Filled';
          }
          const row = el.querySelector(`.omr-row[data-omr-row="${qi}"]`);
          if (row) {
            row.classList.add('is-filled');
            if (rt.strictOmrLock) row.classList.add('is-locked');
            row.querySelectorAll('.omr-bubble').forEach(bb => {
              bb.classList.toggle('filled', Number(bb.dataset.roi) === newOi);
              if (rt.strictOmrLock) bb.disabled = true;
            });
            if (rt.strictOmrLock && !row.querySelector('.omr-lock-ico')) {
              const ico = document.createElement('span');
              ico.className = 'omr-lock-ico';
              ico.title = 'Locked';
              ico.textContent = '🔒';
              row.appendChild(ico);
            }
          }
          const ansCount = Object.keys(rt.answers).length;
          const barCnt = el.querySelector('#mbOmrAnsweredCount');
          if (barCnt) barCnt.textContent = `${ansCount}/${rt.questions.length}`;
          const sheetCnt = el.querySelector('#mbSheetFilledCount');
          if (sheetCnt) sheetCnt.textContent = `${ansCount}/${rt.questions.length} Filled`;
        });
      });
      if (rt.submitted) bindMcqActionBar(el);
      return;
    }

    // ==================== MISTAKE-TO-MASTERY HUB (ACTIVE + DUE SRS + MASTERED VAULT) ====================
    const dueList = computeDueItems();
    const todayKey = getDhakaDateKey(0);
    const isMasteredTab = ui.tab === 'mastered';
    const isDueTab = ui.tab === 'due';
    const tabSourceList = isMasteredTab ? masteredList : (isDueTab ? dueList : activeList);
    const totalTracked = activeList.length + masteredList.length;
    const masteryPct = totalTracked > 0 ? Math.round((masteredList.length / totalTracked) * 100) : 0;

    // Subject counts for current tab
    const subjCountMap = {};
    tabSourceList.forEach(m => {
      const s = String(m.subject_name || m.source_tag || 'General').trim();
      subjCountMap[s] = (subjCountMap[s] || 0) + 1;
    });
    const subjEntries = Object.entries(subjCountMap).sort((a, b) => b[1] - a[1]);
    if (ui.subjectFilter !== 'all' && !subjCountMap[ui.subjectFilter]) ui.subjectFilter = 'all';

    const filteredList = ui.subjectFilter === 'all'
      ? tabSourceList
      : tabSourceList.filter(m => String(m.subject_name || m.source_tag || 'General').trim() === ui.subjectFilter);

    const isSelf = ui.studyMode === 'self';
    const MB_PAGE_SIZE = 30;
    const mbTotalPages = Math.max(1, Math.ceil(filteredList.length / MB_PAGE_SIZE));
    ui.page = Math.min(Math.max(1, ui.page || 1), mbTotalPages);
    const mbStartIdx = (ui.page - 1) * MB_PAGE_SIZE;
    const mbEndIdx = Math.min(filteredList.length, mbStartIdx + MB_PAGE_SIZE);
    const mbPageSlice = filteredList.slice(mbStartIdx, mbEndIdx);
    const mbPagerHtml = filteredList.length > MB_PAGE_SIZE ? (() => {
      const opts = [];
      for (let p = 1; p <= mbTotalPages; p++) opts.push(`<option value="${p}" ${p === ui.page ? 'selected' : ''}>পেজ ${p}</option>`);
      return `
        <div class="smart-pager-bar bn-text" data-pager-wrap="mb">
          <button type="button" class="pager-btn" data-pager-prev="mb" ${ui.page <= 1 ? 'disabled' : ''}>← আগের ৩০টি</button>
          <div class="pager-center">
            <span class="pager-info">পেজ ${ui.page} / ${mbTotalPages} • প্রশ্ন ${mbStartIdx + 1}–${mbEndIdx} / মোট ${filteredList.length}</span>
            <select class="pager-select" data-pager-jump="mb" aria-label="Jump to page">${opts.join('')}</select>
          </div>
          <button type="button" class="pager-btn" data-pager-next="mb" ${ui.page >= mbTotalPages ? 'disabled' : ''}>পরের ৩০টি →</button>
        </div>
      `;
    })() : '';

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="growth-banner-pill">🧠 Active Recall • Spaced Repetition</span>
            <h2 style="margin:6px 0 4px;">Mistake-to-Mastery Exam Lab</h2>
            <p style="margin:0;">ম্যানুয়ালি মুছে ফেলা নয় — <strong>পরীক্ষা দিয়ে সঠিক উত্তর করলেই</strong> ভুলগুলো অটো ক্লিয়ার হয়ে <strong>🏆 জয় করা প্রশ্নের ভল্টে</strong> জমা হবে; আবার ভুল হলে ডাবল রিভিশনে থাকবে!</p>
          </div>
          <div class="mistake-hero-stat">
            <span>মোট জয় করা</span>
            <strong>${masteredList.length} / ${totalTracked} (${masteryPct}%)</strong>
          </div>
        </div>
        ${totalTracked > 0 ? `
          <div class="mistake-mastery-bar">
            <div class="mistake-mastery-fill" style="width:${Math.max(masteredList.length > 0 ? 5 : 0, masteryPct)}%"></div>
          </div>
        ` : ''}
      </div>

      <!-- ACTIVE vs DUE SRS vs MASTERED VAULT TABS -->
      <div class="chip-group" style="margin-bottom:14px;">
        <button type="button" class="chip ${ui.tab === 'active' ? 'active' : ''}" data-mtab="active">🎯 রিভিশনযোগ্য ভুল (${activeList.length})</button>
        <button type="button" class="chip ${isDueTab ? 'active' : ''}" data-mtab="due">📅 আজকের ডিউ রিভিশন (${dueList.length})</button>
        <button type="button" class="chip ${isMasteredTab ? 'active' : ''}" data-mtab="mastered">🏆 জয় করা প্রশ্ন (${masteredList.length})</button>
      </div>

      <!-- MISTAKE RECOVERY EXAM LAUNCHER -->
      ${tabSourceList.length > 0 ? `
        <div class="mistake-exam-launcher bn-text">
          <div class="ml-head">
            <strong>${isMasteredTab ? '🔁 জয় করা প্রশ্নগুলোর মেগা রিভিশন টেস্ট' : '🎯 Mistake Recovery Exam সাজান'}</strong>
            <span class="small muted">${filteredList.length}টি প্রশ্ন পাওয়া গেছে</span>
          </div>
          <div class="ml-grid">
            <div>
              <label class="form-label">সাবজেক্ট ফিল্টার</label>
              <select id="mbSubjFilter" class="select-input">
                <option value="all" ${ui.subjectFilter === 'all' ? 'selected' : ''}>🌐 সব সাবজেক্ট (${tabSourceList.length})</option>
                ${subjEntries.map(([sn, cnt]) => `<option value="${esc(sn)}" ${ui.subjectFilter === sn ? 'selected' : ''}>${esc(sn)} (${cnt})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">প্রশ্ন সংখ্যা</label>
              <select id="mbExamCount" class="select-input">
                ${[10, 20, 30].map(n => `<option value="${n}" ${ui.examCount === n ? 'selected' : ''}>${n}টি প্রশ্ন</option>`).join('')}
                <option value="0" ${ui.examCount === 0 ? 'selected' : ''}>সবগুলো (${filteredList.length}টি)</option>
              </select>
            </div>
            <div>
              <label class="form-label">নেগেটিভ মার্ক</label>
              <select id="mbExamNeg" class="select-input">
                <option value="0" ${ui.examNeg === 0 ? 'selected' : ''}>0.00 (Practice)</option>
                <option value="0.25" ${ui.examNeg === 0.25 ? 'selected' : ''}>-0.25 (Bank / EEE)</option>
                <option value="0.5" ${ui.examNeg === 0.5 ? 'selected' : ''}>-0.50 (BCS Standard)</option>
              </select>
            </div>
            ${!isMasteredTab ? `
              <label class="ml-strict-toggle" title="অন করলে একই ভুল প্রশ্ন পরপর ২ বার পরীক্ষায় সঠিক না হওয়া পর্যন্ত ক্লিয়ার হবে না!">
                <input type="checkbox" id="cbMbStrict2x" ${ui.strict2x ? 'checked' : ''} />
                <span><strong>🛡️ ২× Strict Mastery</strong><br/><span class="small muted">পরপর ২ বার ঠিক হলে ক্লিয়ার</span></span>
              </label>
            ` : '<div></div>'}
          </div>
          <div class="row-gap" style="justify-content:space-between;margin-top:12px;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-primary" id="btnStartMistakeRetest">
              ${isMasteredTab ? '🔁 জয় করা প্রশ্ন রিভিশন টেস্ট শুরু করুন →' : `🎯 Mistake Recovery Exam শুরু করুন (${ui.examCount === 0 ? filteredList.length : Math.min(ui.examCount, filteredList.length)} Q) →`}
            </button>
            <div class="row-gap" style="flex-wrap:wrap;gap:7px;">
              <button type="button" class="btn btn-sm btn-outline" id="btnMbAudioPlay" title="ভুল প্রশ্ন ও ব্যাখ্যা অডিও পডকাস্টের মতো শুনুন">🎧 অডিও শুনুন</button>
              <div class="chip-group" style="margin:0;">
                <button type="button" class="chip ${!isSelf ? 'active' : ''}" data-mmode="read">📖 Read Mode (উত্তর খোলা)</button>
                <button type="button" class="chip ${isSelf ? 'active' : ''}" data-mmode="self">🧠 নিজে যাচাই (উত্তর লুকানো)</button>
              </div>
            </div>
          </div>
        </div>
      ` : ''}

      ${isSelf && filteredList.length > 0 ? `
        <div class="self-check-banner bn-text">
          🧠 <strong>নিজে যাচাই মোড:</strong> আগে মনে মনে উত্তর ভাবুন বা অপশনে ক্লিক করুন — এরপর নিচের <strong>✅ উত্তর ও ব্যাখ্যা দেখুন</strong> বাটনে ক্লিক করে মিলিয়ে নিন! (চূড়ান্তভাবে ক্লিয়ার করতে উপরের <strong>🎯 Mistake Recovery Exam</strong> দিন।)
        </div>
      ` : ''}

      ${filteredList.length === 0 ? `
        <div class="empty-state bn-text">
          ${isMasteredTab
            ? '🏆 এখনো কোনো প্রশ্ন জয় করা ভল্টে নেই। রিভিশনযোগ্য ভুলগুলোর ওপর <strong>🎯 Mistake Recovery Exam</strong> দিলেই সঠিক উত্তরগুলো এখানে জমতে থাকবে!'
            : '🎉 দারুণ! এই মুহূর্তে কোনো অমীমাংসিত ভুল প্রশ্ন নেই। <strong>🎯 Custom Model Test</strong> বা <strong>💼 Job Solution Banks</strong>-এ নতুন অনুশীলন শুরু করুন।'}
        </div>
      ` : `${mbPagerHtml}${mbPageSlice.map((m, localIdx) => {
        const idx = mbStartIdx + localIdx;
        const qHash = m.question_hash || hashQuestion(m.question_text);
        const mm = meta[qHash] || { missCount: 1, streak: 0 };
        const selfChosen = ui.selfAnswers[m.id];
        const reveal = !isSelf || selfChosen !== undefined;
        const rowLbls = /[\u0980-\u09FF]/.test(m.question_text || '') ? bnLetters : letters;
        return `
          <div class="mcq-card" id="mb-card-${esc(m.id)}">
            <div class="card-meta-top" style="flex-wrap:wrap;gap:6px;">
              <div class="row-gap" style="flex-wrap:wrap;gap:6px;">
                <span class="bcs-tag">Q${idx + 1} • ${esc(m.subject_name || m.source_tag || 'Exam')}</span>
                ${!isMasteredTab && Number(mm.missCount || 1) >= 2 ? `<span class="mistake-repeat-pill">🔁 আবার রিভিশন (${mm.missCount}×)</span>` : ''}
                ${!isMasteredTab && Number(mm.streak || 0) === 1 ? `<span class="mistake-streak-pill">⭐ ১/২ ধাপ পার</span>` : ''}
                ${isMasteredTab ? `<span class="mistake-conquered-pill">🏆 পরীক্ষায় জয় করা হয়েছে</span>` : `<span class="mistake-auto-hint">🎯 পরীক্ষায় ঠিক করলেই অটো-ক্লিয়ার</span>`}
                ${formatSrsBadgeHtml(mm, todayKey)}
              </div>
              ${isMasteredTab ? `<button type="button" class="btn btn-sm btn-outline btn-restore-mistake" data-mid="${esc(m.id)}">↩️ রিভিশনে ফিরান</button>` : ''}
            </div>
            <div class="mcq-question">${esc(m.question_text)}</div>
            <div class="mcq-options">
              ${(m.options || []).map((opt, oi) => {
                let cls = 'mcq-opt';
                if (reveal) {
                  if (oi === m.correct_ans) cls += ' is-correct';
                  else if (isSelf && selfChosen === oi) cls += ' is-wrong';
                  else if (!isSelf && m.chosen_ans === oi) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" ${isSelf ? `data-mbself-id="${esc(m.id)}" data-mbself-oi="${oi}" data-mbself-ans="${m.correct_ans}"` : 'disabled style="cursor:default;"'}>
                  <strong>${rowLbls[oi]}.</strong> ${esc(opt)}${reveal && oi === m.correct_ans ? '<span class="mcq-tick-mark"> ✓</span>' : (!isSelf && m.chosen_ans === oi ? ' ✗ (আগের উত্তর)' : '')}
                </button>`;
              }).join('')}
            </div>
            <div class="mcq-exp${reveal ? '' : ' hidden'}"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.explanation, { compact: true }) : esc(m.explanation)}</div>
            ${renderMcqActionBar({ q: m.question_text, options: m.options, ans: m.correct_ans, exp: m.explanation }, { sourceLabel: m.subject_name || m.source_tag || 'Mistake Bank', fallbackSrc: resolveSubjectFallbackSrc(m.subject_name || m.source_tag, m.question_text), idxKey: `mb_${idx}`, alreadyOpen: reveal })}
          </div>
        `;
      }).join('')}${mbPagerHtml}`}
    `;
    bindMcqActionBar(el);

    const scrollMbTop = () => el.querySelector('.smart-pager-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.querySelectorAll('[data-pager-prev="mb"]').forEach(btn => {
      btn.addEventListener('click', () => { if (ui.page > 1) { ui.page--; renderCloudMistakeBank(); scrollMbTop(); } });
    });
    el.querySelectorAll('[data-pager-next="mb"]').forEach(btn => {
      btn.addEventListener('click', () => { ui.page++; renderCloudMistakeBank(); scrollMbTop(); });
    });
    el.querySelectorAll('[data-pager-jump="mb"]').forEach(sel => {
      sel.addEventListener('change', (e) => { ui.page = Number(e.target.value) || 1; renderCloudMistakeBank(); scrollMbTop(); });
    });

    el.querySelectorAll('[data-mtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.mtab;
        ui.subjectFilter = 'all';
        ui.selfAnswers = {};
        ui.page = 1;
        renderCloudMistakeBank();
      });
    });

    el.querySelectorAll('[data-mmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.studyMode = btn.dataset.mmode;
        ui.selfAnswers = {};
        ui.page = 1;
        renderCloudMistakeBank();
      });
    });

    el.querySelector('#mbSubjFilter')?.addEventListener('change', (e) => {
      ui.subjectFilter = e.target.value;
      ui.page = 1;
      renderCloudMistakeBank();
    });
    el.querySelector('#mbExamCount')?.addEventListener('change', (e) => {
      ui.examCount = Number(e.target.value);
      renderCloudMistakeBank();
    });
    el.querySelector('#mbExamNeg')?.addEventListener('change', (e) => {
      ui.examNeg = Number(e.target.value);
    });
    el.querySelector('#cbMbStrict2x')?.addEventListener('change', (e) => {
      ui.strict2x = e.target.checked;
    });

    el.querySelector('#btnStartMistakeRetest')?.addEventListener('click', () => {
      startMistakeExam({ sourceTab: ui.tab, pool: filteredList });
    });

    el.querySelector('#btnMbAudioPlay')?.addEventListener('click', () => {
      if (!filteredList.length || !window.AudioRevision?.startQueue) return;
      const lettersBn = ['ক', 'খ', 'গ', 'ঘ'];
      window.AudioRevision.startQueue({
        title: isMasteredTab ? 'Mastered Vault Audio' : isDueTab ? 'Today Revision Audio' : 'Mistake Lab Audio',
        items: filteredList.slice(0, 50).map(m => {
          const ansText = (Array.isArray(m.options) && m.options[m.correct_ans]) ? m.options[m.correct_ans] : '';
          return {
            label: m.question_text,
            segments: [
              { text: m.question_text, display: `❓ ${String(m.question_text || '').slice(0, 120)}`, pauseAfterMs: 1700 },
              { text: `সঠিক উত্তর: ${ansText}`, display: `✅ (${lettersBn[m.correct_ans] || 'A'}) ${ansText}`, pauseAfterMs: 850 },
              ...(m.explanation ? [{ text: m.explanation, display: `💡 ${String(m.explanation).slice(0, 140)}`, pauseAfterMs: 1100 }] : [])
            ]
          };
        })
      });
    });

    el.querySelectorAll('[data-mbself-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mid = btn.dataset.mbselfId;
        const chosenOi = Number(btn.dataset.mbselfOi);
        const ansOi = Number(btn.dataset.mbselfAns);
        ui.selfAnswers[mid] = chosenOi;
        const card = document.getElementById(`mb-card-${mid}`);
        if (card) {
          const opts = card.querySelectorAll('.mcq-options .mcq-opt');
          opts.forEach((ob, idx) => {
            ob.classList.remove('is-correct', 'is-wrong');
            ob.querySelector('.mcq-tick-mark')?.remove();
            if (idx === ansOi) {
              ob.classList.add('is-correct');
              const tk = document.createElement('span');
              tk.className = 'mcq-tick-mark';
              tk.textContent = ' ✓';
              ob.appendChild(tk);
            } else if (idx === chosenOi) {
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

    el.querySelectorAll('.btn-restore-mistake').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.mid;
        try {
          await sbFetch(`/rest/v1/mistake_bank?id=eq.${encodeURIComponent(id)}`, {
            method: 'PATCH',
            headers: { 'Prefer': 'return=minimal' },
            body: JSON.stringify({ mastered: false, updated_at: new Date().toISOString() })
          });
          const item = cloud.masteredMistakes.find(x => x.id === id);
          cloud.masteredMistakes = cloud.masteredMistakes.filter(x => x.id !== id);
          if (item) cloud.mistakes.unshift({ ...item, mastered: false });
          updateAuthUI();
          renderCloudMistakeBank();
          toast('↩️ প্রশ্নটি পুনরায় রিভিশনযোগ্য ভুলের তালিকায় যোগ করা হয়েছে!');
        } catch (err) {
          toast('সমস্যা: ' + err.message);
        }
      });
    });
  }

  // ==================== VIEW 14: ADMIN PANEL (OWNER ONLY — RLS ENFORCED) ====================
  async function loadAdminData() {
    const [level, users, attempts, notices, reports] = await Promise.all([
      sbFetch('/rest/v1/rpc/get_my_admin_level', { method: 'POST', body: '{}' }).catch(() => 'admin'),
      sbFetch('/rest/v1/profiles?order=created_at.desc&limit=500'),
      sbFetch('/rest/v1/exam_attempts?order=created_at.desc&limit=300'),
      sbFetch('/rest/v1/notices?order=created_at.desc&limit=50'),
      sbFetch('/rest/v1/question_reports?order=created_at.desc&limit=100')
    ]);
    cloud.adminLevel = typeof level === 'string' ? level : 'admin';
    cloud.adminUsers = Array.isArray(users) ? users : [];
    cloud.adminAttempts = Array.isArray(attempts) ? attempts : [];
    cloud.adminNotices = Array.isArray(notices) ? notices : [];
    cloud.adminReports = Array.isArray(reports) ? reports : [];
  }

  async function renderAdminView() {
    const el = document.getElementById('adminContainer');
    if (!el) return;

    if (!cloud.user || cloud.profile?.role !== 'admin') {
      el.innerHTML = `<div class="trap-card">🔒 Access Denied — এই প্যানেলটি শুধুমাত্র সাইটের অ্যাডমিনের জন্য সংরক্ষিত।</div>`;
      return;
    }

    el.innerHTML = `<div class="empty-state">👑 Loading Admin Dashboard...</div>`;
    try {
      await loadAdminData();
    } catch (err) {
      el.innerHTML = `<div class="trap-card">Admin data লোড করতে সমস্যা হয়েছে: ${esc(err.message)}</div>`;
      return;
    }

    drawAdminUI();
  }

  function drawAdminUI() {
    const el = document.getElementById('adminContainer');
    if (!el) return;

    const users = cloud.adminUsers;
    const attempts = cloud.adminAttempts;
    const reports = cloud.adminReports;
    const notices = cloud.adminNotices;
    const userById = Object.fromEntries(users.map(u => [u.id, u]));

    // Per-user exam aggregates
    const statsByUser = {};
    attempts.forEach(a => {
      if (!statsByUser[a.user_id]) statsByUser[a.user_id] = { count: 0, right: 0, wrong: 0, best: 0, accSum: 0 };
      const st = statsByUser[a.user_id];
      st.count++;
      st.right += a.correct_count || 0;
      st.wrong += a.wrong_count || 0;
      st.best = Math.max(st.best, Number(a.net_score || 0));
      st.accSum += Number(a.accuracy_pct || 0);
    });

    const openReports = reports.filter(r => r.status === 'open').length;
    const avgPlatformAcc = attempts.length
      ? (attempts.reduce((s, a) => s + Number(a.accuracy_pct || 0), 0) / attempts.length).toFixed(1)
      : '0.0';

    const q = cloud.adminSearch.trim().toLowerCase();
    const filteredUsers = users.filter(u => !q || `${u.full_name} ${u.email} ${u.phone || ''} ${u.target_exam}`.toLowerCase().includes(q));
    const filteredAttempts = attempts.filter(a => {
      const u = userById[a.user_id];
      return !q || `${u?.full_name || ''} ${u?.email || ''} ${a.exam_title} ${a.exam_category}`.toLowerCase().includes(q);
    });

    const isOwner = cloud.adminLevel === 'owner';
    el.innerHTML = `
      <div class="hero-banner" style="background:linear-gradient(135deg,#1e1b4b,#0f766e);margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;">
          <div>
            <h2>${isOwner ? '👑 Owner Boss Panel — অধ্যবসায়' : '🛡️ Admin Panel — অধ্যবসায়'}</h2>
            <p>${isOwner ? 'সকল অ্যাডমিন, রেজিস্টার্ড ইউজার, পরীক্ষার রেজাল্ট, নোটিশ বোর্ড ও রিপোর্ট — সম্পূর্ণ সর্বোচ্চ নিয়ন্ত্রণ।' : 'সকল ইউজার, পরীক্ষার রেজাল্ট, নোটিশ বোর্ড ও রিপোর্ট ম্যানেজমেন্ট (অ্যাডমিন নিয়ন্ত্রণ শুধুমাত্র Owner Boss-এর হাতে)।'}</p>
          </div>
          <button class="btn btn-sm btn-light-ghost" id="btnRefreshAdmin">↻ Refresh Data</button>
        </div>
      </div>

      <div class="kpi-6-grid" style="margin-bottom:18px;">
        <div class="kpi-card"><div class="kpi-label">মোট ইউজার 👥</div><div class="kpi-val">${users.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">মোট পরীক্ষা 📝</div><div class="kpi-val">${attempts.length}</div></div>
        <div class="kpi-card kpi-blue"><div class="kpi-label">গড় অ্যাকুরেসি</div><div class="kpi-val">${avgPlatformAcc}%</div></div>
        <div class="kpi-card kpi-amber"><div class="kpi-label">Open Reports 🚩</div><div class="kpi-val">${openReports}</div></div>
        <div class="kpi-card kpi-green"><div class="kpi-label">Active Notices 📢</div><div class="kpi-val">${notices.filter(n => n.is_active).length}</div></div>
        <div class="kpi-card kpi-red"><div class="kpi-label">Blocked Users 🚫</div><div class="kpi-val">${users.filter(u => u.is_blocked).length}</div></div>
      </div>

      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;">
        <div class="chip-group">
          <button class="chip ${cloud.adminTab === 'users' ? 'active' : ''}" data-atab="users">👥 All Users (${users.length})</button>
          <button class="chip ${cloud.adminTab === 'attempts' ? 'active' : ''}" data-atab="attempts">📊 All Exam Results (${attempts.length})</button>
          <button class="chip ${cloud.adminTab === 'notices' ? 'active' : ''}" data-atab="notices">📢 Notice Board (${notices.length})</button>
          <button class="chip ${cloud.adminTab === 'reports' ? 'active' : ''}" data-atab="reports">🚩 Question Reports (${openReports})</button>
        </div>
        <input type="text" id="adminSearchInput" class="text-input" style="max-width:260px;" value="${esc(cloud.adminSearch)}" placeholder="Search name, email, phone..." />
      </div>

      ${cloud.adminTab === 'users' ? `
        <div class="card-panel">
          <div class="table-scroll">
            <table class="blueprint-table" style="margin:0;">
              <thead>
                <tr>
                  <th>ইউজার ও প্রোফাইল</th>
                  <th>মোবাইল ও টার্গেট</th>
                  <th>যোগদান</th>
                  <th>পরীক্ষা ও স্কোর</th>
                  <th>রাইট / ভুল</th>
                  <th>অবস্থা</th>
                  <th>অ্যাকশন</th>
                </tr>
              </thead>
              <tbody>
                ${filteredUsers.map(u => {
                  const st = statsByUser[u.id] || { count: 0, right: 0, wrong: 0, best: 0, accSum: 0 };
                  const avgAcc = st.count ? (st.accSum / st.count).toFixed(1) : '0.0';
                  const isOwnerRow = String(u.email || '').toLowerCase() === 'obayedhasanbubt@gmail.com';
                  return `
                    <tr>
                      <td>
                        <strong>${esc(u.full_name)}</strong> ${isOwnerRow ? '<span class="bcs-tag">👑 Owner Boss</span>' : u.role === 'admin' ? '<span class="bcs-tag">🛡️ Admin</span>' : ''}<br/>
                        <span class="small muted">${esc(u.email)}</span>
                      </td>
                      <td>
                        <span>📱 ${esc(u.phone || '—')}</span><br/>
                        <span class="small muted">🎯 ${esc(u.target_exam)}</span>
                      </td>
                      <td class="small">${esc(formatDateBn(u.created_at))}<br/>🔥 Streak: ${u.study_streak || 0}</td>
                      <td><strong>${st.count}</strong> exams<br/><span class="small">Best: ${st.best.toFixed(2)} • Avg: ${avgAcc}%</span></td>
                      <td><span style="color:var(--primary);font-weight:700;">✅ ${st.right}</span> / <span style="color:var(--red);font-weight:700;">❌ ${st.wrong}</span></td>
                      <td>${u.is_blocked ? '<span class="wrong-pill" style="text-decoration:none;">Blocked</span>' : '<span class="syn-pill">Active</span>'}</td>
                      <td>
                        <div class="row-gap">
                          <button class="btn btn-sm btn-outline btn-admin-user-exams" data-uid="${esc(u.id)}">👁 Exams</button>
                          ${isOwner && !isOwnerRow ? (
                            u.role === 'admin' ? `
                              <button class="btn btn-sm btn-outline btn-owner-admin-act" data-uid="${esc(u.id)}" data-oact="${u.is_blocked ? 'unblock' : 'block'}">
                                ${u.is_blocked ? '✅ Unblock Admin' : '🚫 Block Admin'}
                              </button>
                              <button class="btn btn-sm btn-outline btn-owner-admin-act" data-uid="${esc(u.id)}" data-oact="demote">⬇️ Remove Admin</button>
                            ` : `
                              <button class="btn btn-sm btn-outline btn-admin-block" data-uid="${esc(u.id)}" data-blk="${u.is_blocked ? '1' : '0'}">
                                ${u.is_blocked ? '✅ Unblock' : '🚫 Block'}
                              </button>
                              <button class="btn btn-sm btn-outline btn-owner-admin-act" data-uid="${esc(u.id)}" data-oact="promote">🛡️ Make Admin</button>
                            `
                          ) : (!isOwner ? (
                            u.role !== 'admin' ? `
                              <button class="btn btn-sm btn-outline btn-admin-block" data-uid="${esc(u.id)}" data-blk="${u.is_blocked ? '1' : '0'}">
                                ${u.is_blocked ? '✅ Unblock' : '🚫 Block'}
                              </button>
                            ` : `<span class="small muted">🔒 Owner Controlled</span>`
                          ) : `<span class="small muted">👑 Boss</span>`)}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : cloud.adminTab === 'attempts' ? `
        <div class="card-panel">
          <div class="table-scroll">
            <table class="blueprint-table" style="margin:0;">
              <thead>
                <tr>
                  <th>সময়</th>
                  <th>ইউজার</th>
                  <th>পরীক্ষা</th>
                  <th>সঠিক / ভুল / স্কিপ</th>
                  <th>Net Score</th>
                  <th>Accuracy</th>
                  <th>রিভিউ</th>
                </tr>
              </thead>
              <tbody>
                ${filteredAttempts.map((a, idx) => {
                  const u = userById[a.user_id];
                  return `
                    <tr>
                      <td class="small">${esc(formatDateBn(a.created_at))}</td>
                      <td><strong>${esc(u?.full_name || 'Unknown')}</strong><br/><span class="small muted">${esc(u?.phone || u?.email || '')}</span></td>
                      <td><strong>${esc(a.exam_title)}</strong><br/><span class="small muted">${esc(a.exam_category)}</span></td>
                      <td>✅ ${a.correct_count} / ❌ ${a.wrong_count} / ⏭ ${a.skipped_count}</td>
                      <td><strong>${a.net_score} / ${a.total_questions}</strong></td>
                      <td><strong>${a.accuracy_pct}%</strong></td>
                      <td><button class="btn btn-sm btn-outline btn-admin-review-att" data-faidx="${idx}">👁 Details</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : cloud.adminTab === 'notices' ? `
        <div class="card-panel" style="margin-bottom:16px;">
          <h4 style="margin-bottom:10px;">📢 নতুন নোটিশ পাবলিশ করুন (সব ইউজারের হোমপেজে দেখাবে)</h4>
          <form id="adminNoticeForm" class="auth-form">
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">শিরোনাম (Title)</label>
                <input type="text" id="ntTitle" class="text-input" placeholder="যেমন: শুক্রবার রাত ৯টায় ২০০ নম্বরের BCS মডেল টেস্ট!" required />
              </div>
              <div class="form-group">
                <label class="form-label">ব্যাজ (Badge)</label>
                <input type="text" id="ntBadge" class="text-input" value="Live Exam Notice" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">বিস্তারিত বার্তা</label>
              <textarea id="ntBody" class="note-textarea" style="min-height:76px;" placeholder="নোটিশের বিস্তারিত লিখুন..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">📢 Publish Notice</button>
          </form>
        </div>
        <div class="card-panel">
          ${notices.map(n => `
            <div class="written-card" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
              <div>
                <span class="bcs-tag">${esc(n.badge)}</span>
                <span class="small muted" style="margin-left:8px;">${esc(formatDateBn(n.created_at))}</span>
                <div style="font-weight:700;margin-top:4px;">${esc(n.title)}</div>
                <div class="small muted bn-text">${esc(n.body)}</div>
              </div>
              <div class="row-gap">
                <button class="btn btn-sm btn-outline btn-toggle-notice" data-nid="${esc(n.id)}" data-act="${n.is_active ? '1' : '0'}">${n.is_active ? '⏸ Hide' : '▶ Show'}</button>
                <button class="btn btn-sm btn-outline btn-del-notice" data-nid="${esc(n.id)}">🗑</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="card-panel">
          ${reports.length === 0 ? `<div class="empty-state">কোনো প্রশ্ন রিপোর্ট আসেনি।</div>` : reports.map(r => {
            const u = userById[r.user_id];
            return `
              <div class="written-card">
                <div class="card-meta-top">
                  <span class="bcs-tag">${esc(r.source_label)} • ${esc(r.status.toUpperCase())}</span>
                  <span class="small muted">👤 ${esc(u?.full_name || 'User')} • ${esc(formatDateBn(r.created_at))}</span>
                </div>
                <div style="font-weight:700;margin:6px 0;">Q: ${esc(r.question_text)}</div>
                <div class="trap-card" style="margin:6px 0;"><strong>User Issue:</strong> ${esc(r.issue_note)}</div>
                <div class="row-gap" style="margin-top:8px;">
                  <button class="btn btn-sm btn-primary btn-rep-status" data-rid="${esc(r.id)}" data-st="resolved">✓ Mark Resolved</button>
                  <button class="btn btn-sm btn-outline btn-rep-status" data-rid="${esc(r.id)}" data-st="dismissed">✕ Dismiss</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    el.querySelector('#btnRefreshAdmin')?.addEventListener('click', renderAdminView);
    el.querySelectorAll('[data-atab]').forEach(btn => {
      btn.addEventListener('click', () => { cloud.adminTab = btn.dataset.atab; drawAdminUI(); });
    });
    el.querySelector('#adminSearchInput')?.addEventListener('input', (e) => {
      cloud.adminSearch = e.target.value;
      drawAdminUI();
    });

    el.querySelectorAll('.btn-admin-block').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uid = btn.dataset.uid;
        const nextBlk = btn.dataset.blk !== '1';
        await sbFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify({ is_blocked: nextBlk })
        });
        toast(nextBlk ? '🚫 ইউজার ব্লক করা হয়েছে।' : '✅ ইউজার আনব্লক করা হয়েছে।');
        renderAdminView();
      });
    });

    el.querySelectorAll('.btn-owner-admin-act').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uid = btn.dataset.uid;
        const act = btn.dataset.oact;
        try {
          await sbFetch('/rest/v1/rpc/owner_manage_admin', {
            method: 'POST',
            body: JSON.stringify({ p_target_user_id: uid, p_action: act })
          });
          const msgs = {
            promote: '🛡️ ইউজারকে অ্যাডমিন করা হয়েছে।',
            demote: '⬇️ অ্যাডমিন পদ সরানো হয়েছে।',
            block: '🚫 অ্যাডমিন ব্লক করা হয়েছে।',
            unblock: '✅ অ্যাডমিন আনব্লক করা হয়েছে।'
          };
          toast(msgs[act] || '✅ আপডেট সম্পন্ন।');
          renderAdminView();
        } catch (err) {
          toast(`⚠️ ${err.message}`);
        }
      });
    });

    el.querySelectorAll('.btn-admin-user-exams').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = userById[btn.dataset.uid];
        cloud.adminSearch = u?.email || u?.full_name || '';
        cloud.adminTab = 'attempts';
        drawAdminUI();
      });
    });

    el.querySelectorAll('.btn-admin-review-att').forEach(btn => {
      btn.addEventListener('click', () => {
        const a = filteredAttempts[Number(btn.dataset.faidx)];
        const u = userById[a?.user_id];
        if (a) openExamReviewModal(a, u?.full_name || 'Candidate');
      });
    });

    el.querySelector('#adminNoticeForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await sbFetch('/rest/v1/notices', {
        method: 'POST',
        headers: { 'Prefer': 'return=minimal' },
        body: JSON.stringify({
          title: el.querySelector('#ntTitle').value.trim(),
          badge: el.querySelector('#ntBadge').value.trim() || 'Notice',
          body: el.querySelector('#ntBody').value.trim(),
          created_by: cloud.user.id,
          is_active: true
        })
      });
      localStorage.removeItem(DISMISSED_NOTICE_KEY);
      toast('📢 নতুন নোটিশ লাইভ হয়ে গেছে!');
      await loadPublicNotices();
      renderAdminView();
    });

    el.querySelectorAll('.btn-toggle-notice').forEach(btn => {
      btn.addEventListener('click', async () => {
        await sbFetch(`/rest/v1/notices?id=eq.${encodeURIComponent(btn.dataset.nid)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify({ is_active: btn.dataset.act !== '1' })
        });
        await loadPublicNotices();
        renderAdminView();
      });
    });

    el.querySelectorAll('.btn-del-notice').forEach(btn => {
      btn.addEventListener('click', async () => {
        await sbFetch(`/rest/v1/notices?id=eq.${encodeURIComponent(btn.dataset.nid)}`, { method: 'DELETE' });
        await loadPublicNotices();
        renderAdminView();
      });
    });

    el.querySelectorAll('.btn-rep-status').forEach(btn => {
      btn.addEventListener('click', async () => {
        await sbFetch(`/rest/v1/question_reports?id=eq.${encodeURIComponent(btn.dataset.rid)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify({ status: btn.dataset.st })
        });
        toast('✅ রিপোর্ট স্ট্যাটাস আপডেট হয়েছে।');
        renderAdminView();
      });
    });
  }

  // ==================== BOOT & WIRE GLOBAL API ====================
  function bindGlobalEvents() {
    document.getElementById('btnCloseAuthModal')?.addEventListener('click', closeAuthModal);
    document.getElementById('authModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'authModal') closeAuthModal();
    });
    document.getElementById('btnCloseReviewModal')?.addEventListener('click', () => {
      document.getElementById('examReviewModal')?.classList.add('hidden');
    });
    document.getElementById('examReviewModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'examReviewModal') document.getElementById('examReviewModal').classList.add('hidden');
    });

    // Global Reading Font Size Cycle (Normal -> Large -> XL)
    const FONT_KEY = 'bcs_hub_font_scale_v1';
    const scales = ['md', 'lg', 'xl'];
    const labels = { md: 'Normal (100%)', lg: 'Large (+10%)', xl: 'Extra Large (+20%)' };
    const applyFontScale = (val) => {
      const clean = scales.includes(val) ? val : 'md';
      document.documentElement.setAttribute('data-font-size', clean);
      const btn = document.getElementById('btnFontScale');
      if (btn) btn.textContent = clean === 'md' ? 'Aa' : clean === 'lg' ? 'Aa+' : 'Aa++';
      try { localStorage.setItem(FONT_KEY, clean); } catch {}
    };
    applyFontScale(localStorage.getItem(FONT_KEY) || 'md');
    document.getElementById('btnFontScale')?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-font-size') || 'md';
      const next = scales[(scales.indexOf(cur) + 1) % scales.length];
      applyFontScale(next);
      toast(`🔤 ফন্ট সাইজ: ${labels[next]}`);
    });

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view;
        if (v === 'profile') renderProfileView();
        if (v === 'custom-exam') renderCustomExamView();
        if (v === 'leaderboard') renderLeaderboardView();
        if (v === 'mistake-bank') renderCloudMistakeBank();
        if (v === 'admin') renderAdminView();
      });
    });
  }

  async function init() {
    bindGlobalEvents();
    const saved = loadSavedSession();
    if (saved) {
      cloud.session = saved;
      cloud.user = saved.user || null;
      const ok = await refreshSessionIfNeeded();
      if (ok) {
        await loadProfileAndData();
        refreshCurrentView();
      }
    }
    updateAuthUI();
    await loadPublicNotices();
  }

  window.BCSCloud = {
    isLoggedIn: () => Boolean(cloud.user),
    getProfile: () => cloud.profile,
    getMistakes: () => cloud.mistakes || [],
    hashQuestion,
    requireAuth,
    openAuthModal,
    saveExamAttempt,
    saveSingleMistake,
    syncMasteredTopics,
    syncStudyState,
    awardXp,
    claimReferralCode,
    fetchQuestionStats,
    recordQuestionStatsBatch,
    renderMcqActionBar,
    bindMcqActionBar,
    renderPostExamCoachHtml,
    createConfidenceTracker,
    recordConfidenceAnswer,
    toggleConfidenceDoubt,
    analyzeExamConfidence,
    renderConfidenceInsightsHtml,
    saveLuckyGuessesToBank,
    openExamSubmitConfirm,
    closeExamSubmitConfirm,
    getSubjectAccuracyFor,
    reportQuestion,
    renderCloudMistakeBank,
    openExamReviewModal,
    renderView: (v) => {
      if (v === 'profile') renderProfileView();
      if (v === 'custom-exam') renderCustomExamView();
      if (v === 'leaderboard') renderLeaderboardView();
      if (v === 'mistake-bank') renderCloudMistakeBank();
      if (v === 'admin') renderAdminView();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
