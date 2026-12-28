// BCS Editorial & Exam Hub — Cloud Auth, Profile Analytics, Custom Exam Builder,
// Cloud Mistake Bank, Live Leaderboard, Notice Board, Question Reports & Admin Panel
// Connects directly to Supabase (Singapore ap-southeast-1) via pure fetch() — zero third-party CDN scripts!

(function () {
  const SUPABASE_URL = 'https://alatbwgudcdzoboutbqy.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_AFP0MRdi7nO59PPOtBa1ZQ_7x2qLBx5';
  const SESSION_KEY = 'bcs_hub_supabase_session_v1';
  const DISMISSED_NOTICE_KEY = 'bcs_hub_dismissed_notice_v1';
  const PENDING_REF_KEY = 'oddhoboshay_pending_ref';
  const ASSET_VER = '20261229v53';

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
    leaderboard: [],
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
      lastAttemptId: null
    },
    // Admin State
    adminTab: 'users', // 'users' | 'attempts' | 'notices' | 'reports'
    adminUsers: [],
    adminAttempts: [],
    adminReports: [],
    adminNotices: [],
    adminSearch: '',
    // Mistake Retest State
    mistakeRetest: { active: false, submitted: false, questions: [], answers: {} }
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
        sbFetch(`/rest/v1/mistake_bank?user_id=eq.${encodeURIComponent(cloud.user.id)}&mastered=eq.false&order=updated_at.desc&limit=200`)
      ]);
      cloud.attempts = Array.isArray(attempts) ? attempts : [];
      cloud.mistakes = Array.isArray(mistakes) ? mistakes : [];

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
  async function saveExamAttempt({ category, title, questions, answers, negMark, durationSec }) {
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
        tag: q.tag || q.examTag || subj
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
    if (wrongItems.length > 0) {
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

  function renderMcqActionBar(qObj, { sourceLabel = 'Exam', fallbackSrc = null, idxKey = '0', alreadyOpen = false } = {}) {
    if (!qObj || !qObj.q) return '';
    const qHash = hashQuestion(qObj.q);
    const src = qObj.src || fallbackSrc || null;
    const safeKey = String(idxKey).replace(/[^a-zA-Z0-9_-]/g, '_');
    const qEnc = esc(qObj.q);
    const ansOptText = (Array.isArray(qObj.options) && qObj.ans !== undefined) ? String(qObj.options[qObj.ans] || '') : '';
    const expSnippet = String(qObj.exp || '').slice(0, 280);
    return `
      <div class="mcq-action-bar" data-abar-key="${safeKey}">
        <span class="mcq-act-pill mcq-act-ans ${alreadyOpen ? 'is-on' : ''}" title="যাচাইকৃত উত্তর ও ব্যাখ্যা">✅ উত্তর ও ব্যাখ্যা</span>
        <button type="button" class="mcq-act-pill btn-mcq-analytics" data-qhash="${esc(qHash)}" data-target="an_${safeKey}" title="এই প্রশ্নে অন্যদের পারফরম্যান্স দেখুন">📊 Analytics</button>
        ${src ? `<button type="button" class="mcq-act-pill mcq-act-src btn-mcq-jump-src" data-sid="${esc(src.sid)}" data-tidx="${Number(src.tidx || 0)}" data-rq="${qEnc}" data-rans="${esc(ansOptText)}" data-rexp="${esc(expSnippet)}" title="${esc(src.ttitle || '')}">📖 বইয়ের উৎস: ${esc(src.sname)} →</button>` : ''}
        <button type="button" class="mcq-act-pill btn-mcq-bar-report" data-rsrc="${esc(sourceLabel)}" data-rq="${qEnc}" title="ভুল বা টাইপো রিপোর্ট করুন">🚩 রিপোর্ট</button>
      </div>
      <div class="mcq-analytics-drawer hidden" id="an_${safeKey}"></div>
    `;
  }

  function bindMcqActionBar(container) {
    if (!container) return;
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

  function renderPostExamCoachHtml(examTitle, right, wrong, skipped) {
    const mot = pickMotivation();
    const total = Math.max(1, right + wrong + skipped);
    const acc = (right + wrong) > 0 ? Math.round((right / (right + wrong)) * 100) : 0;
    const tip = acc >= 80
      ? 'দারুণ পারফরম্যান্স! এখন কঠিন (Hard) ও ট্র্যাপ প্রশ্নগুলোতে ফোকাস করুন এবং নেগেটিভ মার্ক কমান।'
      : acc >= 55
        ? 'ভালো অগ্রগতি! ভুল হওয়া প্রশ্নগুলোর "📖 বইয়ের উৎস" খুলে মূল অধ্যায়টি ১৫ মিনিট রিভিশন দিন।'
        : 'ভয় নেই — প্রতিটি ভুল থেকে শেখার এটাই সেরা সময়। আজ শুধু এই ভুল প্রশ্নগুলো Mistake Bank ও Flashcards-এ পড়ুন।';
    return `
      <div class="coach-motivation-card bn-text">
        <div class="coach-col">
          <div class="coach-title">🧠 স্মার্ট কোচ পরামর্শ (${esc(examTitle)})</div>
          <p class="small" style="margin:4px 0 0;">${tip}${wrong > 0 ? ` (এ পরীক্ষায় <strong>${wrong}টি</strong> ভুল ও <strong>${skipped}টি</strong> স্কিপ — নির্ভুলতা ${acc}% / ${total}Q)` : ''}</p>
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

  async function upsertMistakes(wrongItems) {
    if (!cloud.user?.id || !wrongItems.length) return;
    const dedupMap = new Map();
    wrongItems.forEach(({ q, chosen, subj }) => {
      const qHash = hashQuestion(q.q);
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
          updated_at: new Date().toISOString()
        });
      }
    });
    const payload = [...dedupMap.values()];
    try {
      await sbFetch('/rest/v1/mistake_bank?on_conflict=user_id,question_hash', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(payload)
      });
      const fresh = await sbFetch(`/rest/v1/mistake_bank?user_id=eq.${encodeURIComponent(cloud.user.id)}&mastered=eq.false&order=updated_at.desc&limit=200`);
      cloud.mistakes = Array.isArray(fresh) ? fresh : cloud.mistakes;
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
    const ringOffset = C * (1 - Math.min(100, Math.max(0, overallAccNum)) / 100);
    const accColor = overallAccNum >= 75 ? '#0f766e' : overallAccNum >= 50 ? '#d97706' : '#64748b';
    const greeting = getGreetingBn();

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
            <button class="prof-rib-btn" id="btnGoMistakes">❌ Mistake Bank <span class="prof-rib-cnt">${cloud.mistakes.length}</span></button>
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
                <circle class="prof-ring-track" cx="65" cy="65" r="${R}"></circle>
                <circle class="prof-ring-prog" cx="65" cy="65" r="${R}"
                  stroke="${accColor}"
                  stroke-dasharray="${C.toFixed(1)}"
                  stroke-dashoffset="${ringOffset.toFixed(1)}"></circle>
              </svg>
              <div class="prof-ring-center">
                <strong class="prof-ring-val">${overallAcc}%</strong>
                <span class="prof-ring-lbl">Accuracy</span>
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
            <div class="prof-kpi-card tone-rose">
              <span class="prof-kpi-ico">❌</span>
              <div><div class="prof-kpi-lbl">ভুল উত্তর</div><div class="prof-kpi-num">${totalWrong}</div></div>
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
              <li><strong>১০ মি.</strong> Mistake Bank থেকে ভুল প্রশ্ন রি-টেস্ট (${cloud.mistakes.length}টি বাকি)</li>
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

        <!-- 4. WEAK-SUBJECT ANALYZER -->
        <section class="prof-section-card">
          <div class="prof-card-head" style="margin-bottom:12px;">
            <span class="prof-card-eyebrow">📊 সাবজেক্টভিত্তিক দক্ষতা বিশ্লেষণ (Weak-Subject Analyzer)</span>
            <span class="small muted">${subjStats.length}টি বিষয় ট্র্যাকড</span>
          </div>
          ${subjStats.length === 0 ? `<p class="muted small" style="margin:0;">পরীক্ষা দেওয়া শুরু করলেই এখানে প্রতিটি বিষয়ের শক্তি ও দুর্বলতার গ্রাফ দেখাবে।</p>` : `
            <div class="analyzer-grid">
              ${subjStats.slice(0, 12).map(s => {
                const lvl = s.pct >= 75 ? 'strong' : s.pct >= 50 ? 'mid' : 'weak';
                const tag = s.pct >= 75 ? 'Strong' : s.pct >= 50 ? 'Improving' : 'Needs Focus';
                return `
                  <div class="analyzer-row">
                    <div class="analyzer-top">
                      <strong>${esc(s.name)}</strong>
                      <span class="small muted">✅ ${s.right} • ❌ ${s.wrong} &nbsp;<span class="prof-lvl-pill lvl-${lvl}">${s.pct}% • ${tag}</span></span>
                    </div>
                    <div class="progress-track"><div class="progress-fill ${lvl}" style="width:${s.pct}%"></div></div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </section>

        <!-- 5. EXAM HISTORY TABLE -->
        <section class="prof-section-card">
          <div class="prof-card-head" style="margin-bottom:12px;">
            <span class="prof-card-eyebrow">📜 সাম্প্রতিক পরীক্ষার রেজাল্ট ও হিস্ট্রি</span>
            <span class="bcs-tag">${attempts.length}টি পরীক্ষা</span>
          </div>
          ${attempts.length === 0 ? `<div class="empty-state">এখনো কোনো পরীক্ষা দেননি! উপরের <strong>🎯 নতুন কাস্টম টেস্ট</strong> বাটন থেকে প্রথম পরীক্ষা শুরু করুন।</div>` : `
            <div class="table-scroll">
              <table class="blueprint-table prof-history-table" style="margin:0;">
                <thead>
                  <tr>
                    <th>তারিখ</th>
                    <th>পরীক্ষার নাম</th>
                    <th>প্রশ্ন</th>
                    <th>ফলাফল</th>
                    <th>Net Score</th>
                    <th>Accuracy</th>
                    <th>রিভিউ</th>
                  </tr>
                </thead>
                <tbody>
                  ${attempts.map((a, idx) => `
                    <tr>
                      <td class="small muted">${esc(formatDateBn(a.created_at))}</td>
                      <td><strong>${esc(a.exam_title)}</strong><br/><span class="small muted">${esc(a.exam_category)}</span></td>
                      <td>${a.total_questions}</td>
                      <td><span style="color:var(--primary);font-weight:700;">✅ ${a.correct_count}</span> <span class="muted">/</span> <span style="color:var(--red);font-weight:700;">❌ ${a.wrong_count}</span> <span class="muted">/ ⏭ ${a.skipped_count}</span></td>
                      <td><span class="prof-score-chip">${a.net_score}</span></td>
                      <td><strong>${a.accuracy_pct}%</strong></td>
                      <td><button class="btn btn-sm btn-outline btn-review-attempt" data-aidx="${idx}">👁 রিভিউ</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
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
    el.querySelector('#btnGoMistakes')?.addEventListener('click', () => switchToView('mistake-bank'));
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
        if (att) openExamReviewModal(att, p.full_name);
      });
    });
  }

  // ==================== EXAM REVIEW & PRINTABLE SCORECARD MODAL ====================
  function openExamReviewModal(attempt, candidateName) {
    const modal = document.getElementById('examReviewModal');
    const body = document.getElementById('examReviewBody');
    if (!modal || !body) return;
    modal.classList.remove('hidden');

    const details = Array.isArray(attempt.answers_detail) ? attempt.answers_detail : [];
    const letters = ['A', 'B', 'C', 'D'];
    let filterMode = 'all';

    function draw() {
      const visible = details.filter(d => {
        if (filterMode === 'wrong') return d.chosen !== null && d.chosen !== d.ans;
        if (filterMode === 'right') return d.chosen === d.ans;
        if (filterMode === 'skipped') return d.chosen === null;
        return true;
      });

      body.innerHTML = `
        <div class="scorecard-box" id="printableScorecard">
          <div class="row-gap" style="justify-content:space-between;margin-bottom:10px;">
            <div>
              <div class="small" style="opacity:0.85;">অধ্যবসায় — Official Exam Scorecard</div>
              <h3 style="margin:2px 0;color:#fff;">${esc(attempt.exam_title)}</h3>
              <div class="small" style="opacity:0.9;">👤 ${esc(candidateName || 'Candidate')} • 📅 ${esc(formatDateBn(attempt.created_at))}</div>
            </div>
            <button class="btn btn-sm btn-light-ghost" id="btnPrintScorecard">🖨 Print / Save PDF</button>
          </div>
          <div class="scorecard-stats">
            <div><span>Net Score</span><strong>${attempt.net_score} / ${attempt.total_questions}</strong></div>
            <div><span>Right ✅</span><strong>${attempt.correct_count}</strong></div>
            <div><span>Wrong ❌</span><strong>${attempt.wrong_count}</strong></div>
            <div><span>Skipped ⏭</span><strong>${attempt.skipped_count}</strong></div>
            <div><span>Accuracy</span><strong>${attempt.accuracy_pct}%</strong></div>
          </div>
        </div>

        <div class="chip-group" style="margin:14px 0;">
          <button class="chip ${filterMode === 'all' ? 'active' : ''}" data-rf="all">All (${details.length})</button>
          <button class="chip ${filterMode === 'wrong' ? 'active' : ''}" data-rf="wrong">❌ Wrong Only (${attempt.wrong_count})</button>
          <button class="chip ${filterMode === 'right' ? 'active' : ''}" data-rf="right">✅ Right (${attempt.correct_count})</button>
          <button class="chip ${filterMode === 'skipped' ? 'active' : ''}" data-rf="skipped">⏭ Skipped (${attempt.skipped_count})</button>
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
                return `<div class="${cls}" style="cursor:default;"><strong>${letters[oi]}.</strong> ${esc(opt)} ${oi === d.ans ? '✓' : d.chosen === oi ? '✗' : ''}</div>`;
              }).join('')}
            </div>
            ${d.exp ? `<div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(d.exp, { compact: true }) : esc(d.exp)}</div>` : ''}
          </div>
        `).join('')}
      `;

      body.querySelectorAll('[data-rf]').forEach(btn => {
        btn.addEventListener('click', () => { filterMode = btn.dataset.rf; draw(); });
      });
      body.querySelector('#btnPrintScorecard')?.addEventListener('click', () => window.print());
    }
    draw();
  }

  // ==================== VIEW 12: CUSTOM MODEL TEST BUILDER & DAILY CHALLENGE ====================
  async function ensureExamSources() {
    if (!cloud.allCatalog) {
      const res = await fetch(`./data/study/catalog.json?v=${ASSET_VER}`, { cache: 'no-cache' });
      cloud.allCatalog = await res.json();
    }
    if (!cloud.allBanks) {
      const res = await fetch(`./data/study/banks-index.json?v=${ASSET_VER}`, { cache: 'no-cache' });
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
    const pool = [];
    const seen = new Set();

    await Promise.all(subjects.map(async (s) => {
      try {
        let data = cloud.subjectMcqCache[s.id];
        if (!data) {
          // Ultra-fast compact MCQ-only bundle (~15x smaller than full textbook JSON!)
          let res = await fetch(`./data/study/mcqs/${s.id}.json?v=${ASSET_VER}`);
          if (!res.ok) res = await fetch(`./data/study/${s.file}?v=${ASSET_VER}`);
          data = await res.json();
          cloud.subjectMcqCache[s.id] = data;
        }
        const shortName = s.name.split('(')[0].trim();
        (data.topics || []).forEach((t, arrIdx) => {
          const tidx = typeof t.tidx === 'number' ? t.tidx : arrIdx;
          const tMcqs = t.mcqs || [];
          tMcqs.forEach((m, mi) => {
            const key = hashQuestion(m.q);
            if (!seen.has(key)) {
              seen.add(key);
              pool.push({
                ...m,
                difficulty: classifyDifficulty(m, mi, tMcqs.length),
                tag: m.examTag || m.tag || s.name,
                subjectName: shortName,
                src: { sid: s.id, sname: shortName, tidx, ttitle: t.title }
              });
            }
          });
        });
      } catch {}
    }));
    return pool;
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

  async function submitCustomExam() {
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
        const acc = (right + wrong) > 0 ? ((right / (right + wrong)) * 100).toFixed(1) : '0.0';
        resultHtml = `
          <div class="score-banner">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:8px;">
              <h3 style="margin:0;color:#fff;">🏆 Exam Result Published — ${esc(ce.title)}</h3>
              <div class="row-gap">
                <button class="btn btn-sm btn-light-ghost" id="btnPrintCustomResult">🖨 Print Scorecard</button>
                <button class="btn btn-sm btn-light-ghost" id="btnNewCustomExam">↺ New Exam</button>
              </div>
            </div>
            <div class="scorecard-stats">
              <div><span>Net Score</span><strong>${net} / ${ce.questions.length}</strong></div>
              <div><span>Right ✅</span><strong>${right}</strong></div>
              <div><span>Wrong ❌</span><strong>${wrong}</strong></div>
              <div><span>Skipped ⏭</span><strong>${skipped}</strong></div>
              <div><span>Neg Cut (-${ce.negMark})</span><strong>-${negCut.toFixed(2)}</strong></div>
              <div><span>Accuracy</span><strong>${acc}%</strong></div>
            </div>
            <p class="small" style="opacity:0.92;margin-top:8px;">✅ আপনার রেজাল্ট প্রোফাইলে এবং সব ভুল প্রশ্ন ক্লাউড <strong>Mistake Bank</strong>-এ স্বয়ংক্রিয়ভাবে সেভ হয়েছে!</p>
          </div>
          ${renderPostExamCoachHtml(ce.title, right, wrong, skipped)}
        `;
      }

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
                    </div>
                    ${reveal ? `<button class="report-btn-inline" data-rep-idx="${idx}" title="Report issue in this question">🚩 Report</button>` : (chosen !== undefined ? `<span class="small" style="color:var(--primary);font-weight:700;">${isLocked ? '🔒 Locked' : '● Filled'}</span>` : '')}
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
                        <strong>${rowLbls[oi]}.</strong> ${esc(opt)} ${reveal && oi === q.ans ? ' ✓' : ''}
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
      el.querySelector('#btnCeStyleCards')?.addEventListener('click', () => { ce.viewStyle = 'cards'; renderCustomExamView(); });
      el.querySelector('#btnCeStyleSheet')?.addEventListener('click', () => { ce.viewStyle = 'sheet'; renderCustomExamView(); });
      el.querySelector('#cbCeStrictLock')?.addEventListener('change', (e) => { ce.strictOmrLock = e.target.checked; renderCustomExamView(); });
      el.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
      el.querySelector('#btnSubmitCustomExam')?.addEventListener('click', submitCustomExam);
      el.querySelector('#btnSubmitCustomExamBottom')?.addEventListener('click', submitCustomExam);
      el.querySelectorAll('[data-cqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.dataset.cqi);
          if (ce.strictOmrLock && ce.answers[qi] !== undefined) return;
          ce.answers[qi] = Number(btn.dataset.coi);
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

    el.innerHTML = `<div class="empty-state">🏆 Loading Live Leaderboard...</div>`;
    try {
      const rows = await sbFetch('/rest/v1/rpc/get_leaderboard', {
        method: 'POST',
        body: JSON.stringify({ p_category: cloud.leaderboardCat, p_limit: 30 })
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

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <h2>🏆 Live Merit List &amp; Leaderboard</h2>
        <p>সর্বোচ্চ নেট স্কোর ও অ্যাকুরেসির ভিত্তিতে ক্যাটাগরিভিত্তিক মেধা তালিকা। (সবার ইমেইল ও মোবাইল ১০০% গোপন থাকে!)</p>
      </div>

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

    el.querySelectorAll('[data-lbcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        cloud.leaderboardCat = btn.dataset.lbcat;
        renderLeaderboardView();
      });
    });
  }

  // ==================== VIEW 10 (UPGRADED): CLOUD MISTAKE BANK + RE-TEST ====================
  function renderCloudMistakeBank() {
    const el = document.getElementById('mistakeBankContainer');
    if (!el) return;

    if (!cloud.user) {
      el.innerHTML = `
        <div class="guest-wall-card">
          <div class="guest-wall-icon">❌</div>
          <h2 class="bn-text">Cloud Mistake Bank (ভুল প্রশ্ন ব্যাংক)</h2>
          <p class="bn-text muted" style="max-width:560px;margin:10px auto 20px;">
            পরীক্ষায় যেসব প্রশ্ন ভুল করবেন সেগুলো অটোমেটিক আপনার অ্যাকাউন্টে জমা থাকবে — যেন যেকোনো সময় মোবাইল বা পিসি থেকে শুধু ভুল প্রশ্নগুলো আবার পড়ে রি-টেস্ট দিতে পারেন!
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

    const list = cloud.mistakes || [];
    const letters = ['A', 'B', 'C', 'D'];
    const rt = cloud.mistakeRetest;

    if (rt.active) {
      let scoreHtml = '';
      if (rt.submitted) {
        let right = 0, wrong = 0;
        rt.questions.forEach((m, idx) => {
          if (rt.answers[idx] === m.correct_ans) right++;
          else wrong++;
        });
        scoreHtml = `
          <div class="score-banner">
            <h3 style="margin:0 0 6px;color:#fff;">🔁 Mistake Re-Test Complete!</h3>
            <div>✅ Mastered This Round: <strong>${right} / ${rt.questions.length}</strong> &nbsp;|&nbsp; ❌ Still Need Revision: <strong>${wrong}</strong></div>
            <div class="row-gap" style="margin-top:10px;">
              <button class="btn btn-sm btn-light-ghost" id="btnMarkRightMastered">✓ Mark All ${right} Correct Answers as Mastered</button>
              <button class="btn btn-sm btn-light-ghost" id="btnExitRetest">← Back to Mistake Bank</button>
            </div>
          </div>
        `;
      }

      el.innerHTML = `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;">
          <button class="btn btn-outline btn-sm" id="btnExitRetestTop">← Back to Mistake Bank</button>
          ${!rt.submitted ? `<button class="btn btn-primary btn-sm" id="btnSubmitRetest">✓ Submit Re-Test</button>` : ''}
        </div>
        ${scoreHtml}
        ${rt.questions.map((m, idx) => {
          const chosen = rt.answers[idx];
          const reveal = rt.submitted;
          return `
            <div class="mcq-card">
              <div class="card-meta-top"><span class="bcs-tag">Q${idx + 1} • ${esc(m.source_tag || m.subject_name)}</span></div>
              <div class="mcq-question">${esc(m.question_text)}</div>
              <div class="mcq-options">
                ${(m.options || []).map((opt, oi) => {
                  let cls = 'mcq-opt';
                  if (reveal) {
                    if (oi === m.correct_ans) cls += ' is-correct';
                    else if (chosen === oi) cls += ' is-wrong';
                  } else if (chosen === oi) cls += ' is-selected';
                  return `<button class="${cls}" data-rqi="${idx}" data-roi="${oi}" ${reveal ? 'disabled' : ''}>
                    <strong>${letters[oi]}.</strong> ${esc(opt)} ${reveal && oi === m.correct_ans ? '✓' : ''}
                  </button>`;
                }).join('')}
              </div>
              ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.explanation, { compact: true }) : esc(m.explanation)}</div>` : ''}
            </div>
          `;
        }).join('')}
      `;

      const exit = () => { rt.active = false; renderCloudMistakeBank(); };
      el.querySelector('#btnExitRetestTop')?.addEventListener('click', exit);
      el.querySelector('#btnExitRetest')?.addEventListener('click', exit);
      el.querySelector('#btnSubmitRetest')?.addEventListener('click', () => { rt.submitted = true; renderCloudMistakeBank(); });
      el.querySelectorAll('.mcq-opt[data-rqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          rt.answers[Number(btn.dataset.rqi)] = Number(btn.dataset.roi);
          renderCloudMistakeBank();
        });
      });
      el.querySelector('#btnMarkRightMastered')?.addEventListener('click', async () => {
        const rightIds = rt.questions.filter((m, idx) => rt.answers[idx] === m.correct_ans).map(m => m.id);
        for (const id of rightIds) {
          try {
            await sbFetch(`/rest/v1/mistake_bank?id=eq.${encodeURIComponent(id)}`, {
              method: 'PATCH',
              headers: { 'Prefer': 'return=minimal' },
              body: JSON.stringify({ mastered: true })
            });
          } catch {}
        }
        cloud.mistakes = cloud.mistakes.filter(m => !rightIds.includes(m.id));
        updateAuthUI();
        rt.active = false;
        renderCloudMistakeBank();
        toast(`✅ ${rightIds.length}টি প্রশ্ন Mastered হিসেবে চিহ্নিত হয়েছে!`);
      });
      return;
    }

    el.innerHTML = `
      <div class="page-header-row">
        <div>
          <h2>❌ Cloud Mistake Bank (${list.length} ভুল প্রশ্ন)</h2>
          <p class="muted bn-text">আপনার সব পরীক্ষার ভুল প্রশ্ন এখানে ক্লাউডে সংরক্ষিত আছে। প্রতিটি ব্যাখ্যা পড়ে নিন অথবা ভুল প্রশ্নগুলো নিয়ে রি-টেস্ট দিন!</p>
        </div>
        ${list.length > 0 ? `<button class="btn btn-primary" id="btnStartMistakeRetest">🔁 Re-Test Only My Mistakes (${Math.min(20, list.length)})</button>` : ''}
      </div>

      ${list.length === 0 ? `<div class="empty-state">🎉 কোনো অমীমাংসিত ভুল প্রশ্ন নেই! <strong>🎯 Custom Model Test</strong> বা <strong>💼 Job Solution Banks</strong>-এ পরীক্ষা দিন।</div>` : list.map((m) => `
        <div class="mcq-card">
          <div class="card-meta-top">
            <span class="bcs-tag">${esc(m.subject_name || m.source_tag || 'Exam')}</span>
            <button class="btn btn-sm btn-outline btn-master-mistake" data-mid="${esc(m.id)}">✓ Mastered (Remove)</button>
          </div>
          <div class="mcq-question">${esc(m.question_text)}</div>
          <div class="mcq-options">
            ${(m.options || []).map((opt, oi) => {
              let cls = 'mcq-opt';
              if (oi === m.correct_ans) cls += ' is-correct';
              else if (m.chosen_ans === oi) cls += ' is-wrong';
              return `<div class="${cls}" style="cursor:default;"><strong>${letters[oi]}.</strong> ${esc(opt)} ${oi === m.correct_ans ? '✓' : m.chosen_ans === oi ? '✗ (আপনার উত্তর)' : ''}</div>`;
            }).join('')}
          </div>
          <div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.explanation, { compact: true }) : esc(m.explanation)}</div>
        </div>
      `).join('')}
    `;

    el.querySelector('#btnStartMistakeRetest')?.addEventListener('click', () => {
      rt.active = true;
      rt.submitted = false;
      rt.questions = shuffleArray(list).slice(0, 20);
      rt.answers = {};
      renderCloudMistakeBank();
    });

    el.querySelectorAll('.btn-master-mistake').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.mid;
        try {
          await sbFetch(`/rest/v1/mistake_bank?id=eq.${encodeURIComponent(id)}`, {
            method: 'PATCH',
            headers: { 'Prefer': 'return=minimal' },
            body: JSON.stringify({ mastered: true })
          });
          cloud.mistakes = cloud.mistakes.filter(x => x.id !== id);
          updateAuthUI();
          renderCloudMistakeBank();
          toast('✅ প্রশ্নটি Mastered হিসেবে সরানো হয়েছে!');
        } catch (err) {
          toast('সমস্যা: ' + err.message);
        }
      });
    });
  }

  // ==================== VIEW 14: ADMIN PANEL (OWNER ONLY — RLS ENFORCED) ====================
  async function loadAdminData() {
    const [users, attempts, notices, reports] = await Promise.all([
      sbFetch('/rest/v1/profiles?order=created_at.desc&limit=500'),
      sbFetch('/rest/v1/exam_attempts?order=created_at.desc&limit=300'),
      sbFetch('/rest/v1/notices?order=created_at.desc&limit=50'),
      sbFetch('/rest/v1/question_reports?order=created_at.desc&limit=100')
    ]);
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

    el.innerHTML = `
      <div class="hero-banner" style="background:linear-gradient(135deg,#1e1b4b,#0f766e);margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;">
          <div>
            <h2>👑 Owner Admin Panel — অধ্যবসায়</h2>
            <p>সকল রেজিস্টার্ড ইউজার, প্রোফাইল, পরীক্ষার রেজাল্ট, নোটিশ বোর্ড ও রিপোর্ট — সম্পূর্ণ রিয়েল-টাইম কন্ট্রোল।</p>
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
                  return `
                    <tr>
                      <td>
                        <strong>${esc(u.full_name)}</strong> ${u.role === 'admin' ? '<span class="bcs-tag">👑 Admin</span>' : ''}<br/>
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
                          ${u.role !== 'admin' ? `
                            <button class="btn btn-sm btn-outline btn-admin-block" data-uid="${esc(u.id)}" data-blk="${u.is_blocked ? '1' : '0'}">
                              ${u.is_blocked ? '✅ Unblock' : '🚫 Block'}
                            </button>
                          ` : ''}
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
