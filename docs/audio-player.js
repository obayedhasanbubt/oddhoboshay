/* অধ্যবসায় — Studio-Clear Bilingual Audio Revision / Podcast Player
 * Features:
 *  - Calm teacher pacing (0.88x default: 0.75x / 0.88x / 1.0x / 1.15x)
 *  - Real punctuation pauses after commas (350ms), colons/dashes (460ms) & sentences (640ms)
 *  - Smart 3-tier voice ranking: Online Natural/Neural (Edge Nabanita/Pradeep/Aria) > Google/Enhanced > Online Neural MP3 fallback
 *  - 1-click Voice Engine switcher (Auto / Neural Web / Browser) + monotonic playToken guard
 */
(function () {
  'use strict';

  const SPEEDS = [0.75, 0.88, 1.0, 1.15];
  const ENGINE_MODES = [
    { id: 'auto',    label: 'Auto',    title: 'Auto (সেরা ন্যাচারাল ভয়েস)' },
    { id: 'web',     label: 'Neural',  title: 'Online Neural বাংলা/ইংরেজি ভয়েস' },
    { id: 'browser', label: 'Browser', title: 'ব্রাউজারের বিল্ট-ইন ভয়েস' }
  ];
  const ENGINE_PREF_KEY = 'oddhoboshay_audio_engine_v1';
  const SPEED_PREF_KEY = 'oddhoboshay_audio_speed_v1';
  const MAX_CLAUSE_LEN = 115;

  const savedEngine = localStorage.getItem(ENGINE_PREF_KEY) || 'auto';
  const savedSpeedIdx = Number(localStorage.getItem(SPEED_PREF_KEY));

  const arState = {
    open: false,
    playing: false,
    title: 'Audio Revision',
    items: [],
    idx: 0,
    clauses: [],
    clauseIdx: 0,
    speedIdx: Number.isInteger(savedSpeedIdx) && savedSpeedIdx >= 0 && savedSpeedIdx < SPEEDS.length ? savedSpeedIdx : 1, // 0.88x default
    engineMode: ENGINE_MODES.some(m => m.id === savedEngine) ? savedEngine : 'auto',
    activeVoiceLabel: 'Auto',
    loop: false,
    caption: '',
    pauseTimer: null,
    activeAudio: null,
    playToken: 0,
    barEl: null,
    voices: [],
    voicesReady: false
  };

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._arToastT);
    el._arToastT = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // ==================== SMART 3-TIER NATURAL VOICE RANKING ====================
  function refreshVoices() {
    try {
      if ('speechSynthesis' in window) {
        const list = window.speechSynthesis.getVoices() || [];
        if (list.length) {
          arState.voices = list;
          arState.voicesReady = true;
        }
      }
    } catch {}
    return arState.voices;
  }

  function waitForVoices(timeoutMs = 450) {
    const existing = refreshVoices();
    if (existing.length || !('speechSynthesis' in window)) return Promise.resolve(existing);
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve(refreshVoices());
      };
      const t = setTimeout(finish, timeoutMs);
      const prev = window.speechSynthesis.onvoiceschanged;
      window.speechSynthesis.onvoiceschanged = () => {
        clearTimeout(t);
        if (typeof prev === 'function') { try { prev(); } catch {} }
        finish();
      };
    });
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.onvoiceschanged = refreshVoices; } catch {}
  }

  function scoreVoice(v, langHint) {
    const lang = String(v.lang || '').toLowerCase();
    const name = String(v.name || '').toLowerCase();

    if (langHint === 'bn') {
      if (!lang.startsWith('bn') && !/bangla|bengali|nabanita|pradeep|tanishaa|bashkar/.test(name)) return -999;
    } else {
      if (!lang.startsWith('en')) return -999;
    }

    let score = 0;
    // Tier A: Microsoft Edge / Cloud Studio Neural voices (sound remarkably human!)
    if (/natural|neural|online/.test(name)) score += 110;
    if (/nabanita|pradeep|tanishaa|bashkar|aria|jenny|guy|sonia|ryan/.test(name)) score += 90;
    // Tier B: Google / Apple Enhanced / Premium / Siri voices
    if (/google|enhanced|premium|siri|wavenet/.test(name)) score += 62;
    // Region preferences
    if (langHint === 'bn') {
      if (/bn[-_]bd/.test(lang)) score += 30;
      else if (/bn[-_]in/.test(lang)) score += 15;
    } else {
      if (/en[-_]us/.test(lang)) score += 22;
      else if (/en[-_]gb/.test(lang)) score += 20;
    }
    // Penalize legacy robotic SAPI/eSpeak voices
    if (/espeak|festival|mbrola|kalpana|david desktop|zira desktop/.test(name)) score -= 60;
    return score;
  }

  function pickBestBrowserVoice(langHint) {
    const list = arState.voices.length ? arState.voices : refreshVoices();
    if (!list.length) return { voice: null, score: -999 };
    let best = null;
    let bestScore = -999;
    for (const v of list) {
      const sc = scoreVoice(v, langHint);
      if (sc > bestScore) {
        bestScore = sc;
        best = v;
      }
    }
    return { voice: best, score: bestScore };
  }

  function shortVoiceName(v) {
    if (!v) return 'Neural Web';
    const raw = String(v.name || '');
    const m = raw.match(/(Nabanita|Pradeep|Tanishaa|Bashkar|Aria|Jenny|Guy|Sonia|Ryan|Google|Samantha|Zira|David)/i);
    if (m) return m[1];
    return raw.replace(/microsoft|online|\(natural\)|bengali|bangladesh|india|english/gi, '').trim().slice(0, 14) || 'Browser';
  }

  // ==================== CLEAN TEXT & PUNCTUATION-AWARE CLAUSE SPLITTER ====================
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  function toBnDigitsInPlainNumbers(str) {
    // Convert ASCII digits to Bangla digits ONLY when not adjacent to Latin letters (keeps CO2, IPv4, H2O, 3G, kVA safe!)
    return str.replace(/(?<![A-Za-z])[0-9]+(?![A-Za-z])/g, (num) =>
      num.replace(/[0-9]/g, d => BN_DIGITS[Number(d)])
    );
  }

  function cleanForSpeech(raw, langHint) {
    let s = String(raw || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[\[.*?\]\]/g, ' ')
      .replace(/[✓✗•►→←↑↓⭐🏆🎯🧠📖❌✅🔥🎧🔁⏭⏮⏸▶💡📌🤔🎲🛡️📅🔔⏳💎🥇🥈🥉⚡🏅🌱📘]/g, ' ');

    // Remove thousand-separator commas inside numbers so "৪৪,০০০" or "10,000" is never paused mid-number!
    s = s.replace(/([0-9০-৯]),(?=[0-9০-৯]{3}(?![0-9০-৯]))/g, '$1');

    // Protect & expand common abbreviations BEFORE punctuation splitting
    if (langHint === 'bn') {
      s = s
        .replace(/খ্রি\.?\s*পূ\.?/g, 'খ্রিস্টপূর্ব ')
        .replace(/খ্রি[:ঃ.]/g, 'খ্রিস্টাব্দ ')
        .replace(/কি\.?\s*মি\.?/g, 'কিলোমিটার')
        .replace(/ড\.(?=\s)/g, 'ডক্টর')
        .replace(/মো[:ঃ.]+(?=\s)/g, 'মোহাম্মদ')
        .replace(/অধ্যা\.?(?=\s)/g, 'অধ্যায়')
        .replace(/অনু[:ঃ.]/g, 'অনুচ্ছেদ ')
        .replace(/নং(?=$|[\s,।.;:?!])/g, 'নম্বর')
        .replace(/\be\.g\./gi, 'যেমন ')
        .replace(/\bi\.e\./gi, 'অর্থাৎ ')
        .replace(/\bvs\.?(?=$|\s)/gi, 'বনাম')
        .replace(/km\/h/gi, 'কিলোমিটার প্রতি ঘণ্টা')
        .replace(/m\/s/gi, 'মিটার প্রতি সেকেন্ড');
    } else {
      s = s
        .replace(/\be\.g\./gi, 'for example, ')
        .replace(/\bi\.e\./gi, 'that is, ')
        .replace(/\bvs\.?(?=$|\s)/gi, 'versus')
        .replace(/km\/h/gi, 'kilometers per hour')
        .replace(/m\/s/gi, 'meters per second');
    }

    // Protect acronyms with dots like U.S.A. / U.K. / V.K. by removing inner pauses
    s = s.replace(/\b([A-Za-z])\.(?=[A-Za-z]\.)/g, '$1 ');
    s = s.replace(/\b([A-Za-z]) ([A-Za-z])\./g, '$1 $2');

    // Currency, units & math symbols
    if (langHint === 'bn') {
      s = toBnDigitsInPlainNumbers(s);
      s = s
        .replace(/৳\s*([০-৯0-9.]+)/g, '$1 টাকা')
        .replace(/৳/g, 'টাকা ')
        .replace(/\$\s*([০-৯0-9.]+)/g, '$1 ডলার')
        .replace(/\$/g, 'ডলার ')
        .replace(/°\s*C/gi, ' ডিগ্রি সেলসিয়াস')
        .replace(/°/g, ' ডিগ্রি')
        .replace(/Ω/g, ' ওহম')
        .replace(/×/g, ' গুণ ')
        .replace(/÷/g, ' ভাগ ')
        .replace(/²/g, ' স্কয়ার')
        .replace(/³/g, ' কিউব')
        .replace(/√/g, 'বর্গমূল ')
        .replace(/≈/g, ' প্রায় সমান ')
        .replace(/≥/g, ' বড় বা সমান ')
        .replace(/≤/g, ' ছোট বা সমান ')
        .replace(/%/g, ' শতাংশ')
        .replace(/\+/g, ' যোগ ')
        .replace(/=/g, ' সমান ')
        .replace(/\s*&\s*/g, ' এবং ')
        // Numeric fractions like ২/৩ -> ২ বাই ৩ (keep word slashes as বা)
        .replace(/([০-৯]+)\s*\/\s*([০-৯]+)/g, '$1 বাই $2')
        .replace(/\s*\/\s*/g, ' বা ');

      // Convert numeric / ordinal / article ranges like "১-৭ক", "২৬–৪৭ক", "৯ম–২০তম", "১৯৫২-১৯৭১" -> "... থেকে ..."
      // Careful: preserve unspaced word hyphens like "সু-শাসন" or negative numbers like " -০.২৫"
      s = s.replace(/([০-৯]+(?:ম|তম|লা|রা|ঠা|ই|শে|য়|য়|র্থ|ষ্ঠ)?)\s*[-–—]\s*([০-৯]+(?:[কখগঘঙচছজ]|ম|তম|লা|রা|ঠা|ই|শে|য়|য়|র্থ|ষ্ঠ)?)/g, '$1 থেকে $2');
      // Handle leading negative sign before number: "-০.২৫" -> "মাইনাস ০.২৫"
      s = s.replace(/(^|[\s(,;:])-([০-৯]+(?:\.[০-৯]+)?)/g, '$1মাইনাস $2');

      // Nested Constitution sub-clauses: "১৪২(১ক)" -> "১৪২ এর ১ এর ক", "১০২(২)" -> "১০২ এর ২"
      s = s.replace(/([০-৯]+)\s*\(\s*([০-৯]+)\s*([কখগঘঙচছজ])\s*\)/g, '$1 এর $2 এর $3');
      s = s.replace(/([০-৯]+)\s*\(\s*([০-৯]+)\s*\)/g, '$1 এর $2');

      // Single-letter Bangla sub-clause attached to digit: "৭ক" -> "৭ এর ক", "৭(খ)" -> "৭ এর খ"
      // Strict trailing boundary guarantees ordinals/counters (৭ম, ৭টি, ৭টা, ৭জন, ৭দিন, ৭বার, ১লা) are NEVER touched!
      s = s.replace(/([০-৯]+)\s*\(\s*([কখগঘঙচছজ])\s*\)/g, '$1 এর $2');
      s = s.replace(/([০-৯]+)([কখগঘঙচছজ])(?=$|[\s,।.;:?!—–\-\)])/g, '$1 এর $2');
    } else {
      s = s
        .replace(/৳\s*([0-9.]+)/g, '$1 taka')
        .replace(/\$\s*([0-9.]+)/g, '$1 dollars')
        .replace(/°\s*C/gi, ' degrees Celsius')
        .replace(/°/g, ' degrees')
        .replace(/Ω/g, ' ohm')
        .replace(/×/g, ' times ')
        .replace(/÷/g, ' divided by ')
        .replace(/²/g, ' squared')
        .replace(/³/g, ' cubed')
        .replace(/√/g, 'square root of ')
        .replace(/≈/g, ' approximately equal to ')
        .replace(/≥/g, ' greater than or equal to ')
        .replace(/≤/g, ' less than or equal to ')
        .replace(/%/g, ' percent')
        .replace(/\+/g, ' plus ')
        .replace(/=/g, ' equals ')
        .replace(/\s*&\s*/g, ' and ')
        .replace(/([0-9]+)\s*\/\s*([0-9]+)/g, '$1 over $2')
        .replace(/([0-9]+)\s*[-–]\s*([0-9]+[a-zA-Z]?)/g, '$1 to $2')
        .replace(/(^|[\s(,;:])-([0-9]+(?:\.[0-9]+)?)/g, '$1minus $2');
    }

    // Turn remaining parentheticals into gentle comma-paused asides
    s = s
      .replace(/\s*\(\s*\)\s*/g, ' ')
      .replace(/\(\s*([^)]+?)\s*\)/g, ', $1, ')
      .replace(/["'“”‘’]/g, '')
      .replace(/,\s*,+/g, ',')
      .replace(/^,\s*|\s*,$/g, '')
      .replace(/\s+([,;:।.?!])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();

    return s;
  }

  function splitLongChunk(text, maxLen) {
    if (text.length <= maxLen) return [text];
    const words = text.split(' ');
    const out = [];
    let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length <= maxLen) {
        cur = (cur + ' ' + w).trim();
      } else {
        if (cur) out.push(cur);
        cur = w;
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  function splitIntoNaturalClauses(rawText, langHint, finalPauseMs) {
    const cleaned = cleanForSpeech(rawText, langHint);
    if (!cleaned) return [];

    // Safe tokenizer that NEVER splits decimals (3.14 / ৩.১৪) or unspaced word hyphens (সু-শাসন)!
    const parts = [];
    let buf = '';
    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      const prev = cleaned[i - 1] || '';
      const next = cleaned[i + 1] || '';
      buf += ch;

      let pause = 0;
      if (ch === ',' || ch === '、') {
        pause = 360;
      } else if (ch === ':' || ch === ';' || ch === '\n') {
        pause = 460;
      } else if ((ch === '—' || ch === '–') && (prev === ' ' || next === ' ')) {
        pause = 460;
      } else if (ch === '।' || ch === '?' || ch === '!') {
        pause = 640;
      } else if (ch === '.') {
        const isDecimal = /[0-9০-৯]/.test(prev) && /[0-9০-৯]/.test(next);
        const isEndOrSpace = next === '' || next === ' ' || next === '\n';
        if (!isDecimal && isEndOrSpace) {
          pause = 640;
        }
      }

      if (pause > 0) {
        const trimmed = buf.trim();
        if (trimmed) parts.push({ text: trimmed, pause });
        buf = '';
      }
    }
    const tail = buf.trim();
    if (tail) parts.push({ text: tail, pause: 300 });

    const clauses = [];
    parts.forEach((p) => {
      const subChunks = splitLongChunk(p.text, MAX_CLAUSE_LEN);
      subChunks.forEach((sub, si) => {
        clauses.push({
          text: sub,
          lang: langHint,
          pauseAfterMs: si === subChunks.length - 1 ? p.pause : 220
        });
      });
    });

    if (clauses.length) {
      clauses[clauses.length - 1].pauseAfterMs = Math.max(clauses[clauses.length - 1].pauseAfterMs, Number(finalPauseMs || 700));
    }
    return clauses;
  }

  function buildItemClauses(item) {
    const out = [];
    const segs = Array.isArray(item?.segments) ? item.segments : [];
    segs.forEach((seg, si) => {
      const raw = String(seg?.text || '').trim();
      if (!raw) return;
      const isBn = seg.lang === 'bn' || (!seg.lang && /[\u0980-\u09FF]/.test(raw));
      const langHint = isBn ? 'bn' : 'en';
      // Ensure generous breathing & thinking gap between Question and Answer
      const defaultPause = si === 0 && segs.length >= 2 ? 1500 : 750;
      const segPause = Math.max(Number(seg.pauseAfterMs || defaultPause), si === 0 && segs.length >= 2 ? 1300 : 500);
      const cls = splitIntoNaturalClauses(raw, langHint, segPause);
      cls.forEach((c, ci) => {
        c.display = ci === 0 && seg.display ? seg.display : c.text;
        out.push(c);
      });
    });
    return out;
  }

  // ==================== SAFE CANCELLATION (TOKEN GUARD) ====================
  function cancelSpeech() {
    arState.playToken++;
    clearTimeout(arState.pauseTimer);
    arState.pauseTimer = null;
    if (arState.activeAudio) {
      try {
        arState.activeAudio.onended = null;
        arState.activeAudio.onerror = null;
        arState.activeAudio.pause();
        arState.activeAudio.src = '';
      } catch {}
      arState.activeAudio = null;
    }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {}
  }

  // ==================== FLOATING PODCAST BAR UI ====================
  function ensureBar() {
    if (arState.barEl) return arState.barEl;
    const el = document.createElement('aside');
    el.id = 'audioRevisionBar';
    el.className = 'audio-rev-bar hidden bn-text';
    el.setAttribute('aria-label', 'Audio Revision Player');
    document.body.appendChild(el);
    arState.barEl = el;
    return el;
  }

  function renderBar() {
    const el = ensureBar();
    if (!arState.open) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    const total = arState.items.length;
    const cur = Math.min(total, arState.idx + 1);
    const pct = total > 0 ? Math.round((cur / total) * 100) : 0;
    const speed = SPEEDS[arState.speedIdx];
    const modeObj = ENGINE_MODES.find(m => m.id === arState.engineMode) || ENGINE_MODES[0];

    el.innerHTML = `
      <div class="ar-top">
        <div class="ar-meta">
          <span class="ar-ico">${arState.playing ? '🎧' : '⏸️'}</span>
          <strong class="ar-title">${esc(arState.title)}</strong>
          <span class="ar-counter">${cur} / ${total}</span>
        </div>
        <button type="button" class="close-btn ar-close" id="btnArClose" aria-label="Close Audio Player">✕</button>
      </div>
      <div class="ar-caption">${esc(arState.caption || (arState.items[arState.idx]?.label || 'প্রস্তুত...'))}</div>
      <div class="ar-prog"><div class="ar-prog-fill" style="width:${pct}%"></div></div>
      <div class="ar-controls">
        <button type="button" class="ar-btn" id="btnArPrev" title="আগেরটি">⏮</button>
        <button type="button" class="ar-btn ar-play-btn" id="btnArPlayPause" title="${arState.playing ? 'বিরতি' : 'চালু করুন'}">${arState.playing ? '⏸ Pause' : '▶ Play'}</button>
        <button type="button" class="ar-btn" id="btnArNext" title="পরেরটি">⏭</button>
        <button type="button" class="ar-btn ar-pill" id="btnArSpeed" title="গতি পরিবর্তন (${speed}×)">${speed}×</button>
        <button type="button" class="ar-btn ar-pill" id="btnArVoice" title="${esc(modeObj.title)}">🎙️ ${esc(arState.activeVoiceLabel || modeObj.label)}</button>
        <button type="button" class="ar-btn ar-pill ${arState.loop ? 'is-on' : ''}" id="btnArLoop" title="লুপ চালু/বন্ধ">🔁</button>
      </div>
    `;

    el.querySelector('#btnArClose')?.addEventListener('click', closePlayer);
    el.querySelector('#btnArPrev')?.addEventListener('click', () => jumpTo(arState.idx - 1));
    el.querySelector('#btnArNext')?.addEventListener('click', () => jumpTo(arState.idx + 1));
    el.querySelector('#btnArPlayPause')?.addEventListener('click', togglePlayPause);
    el.querySelector('#btnArSpeed')?.addEventListener('click', () => {
      arState.speedIdx = (arState.speedIdx + 1) % SPEEDS.length;
      try { localStorage.setItem(SPEED_PREF_KEY, String(arState.speedIdx)); } catch {}
      if (arState.playing) {
        cancelSpeech();
        playCurrentClause(arState.playToken);
      } else {
        renderBar();
      }
    });
    el.querySelector('#btnArVoice')?.addEventListener('click', () => {
      const i = ENGINE_MODES.findIndex(m => m.id === arState.engineMode);
      arState.engineMode = ENGINE_MODES[(i + 1) % ENGINE_MODES.length].id;
      try { localStorage.setItem(ENGINE_PREF_KEY, arState.engineMode); } catch {}
      const nextMode = ENGINE_MODES.find(m => m.id === arState.engineMode);
      arState.activeVoiceLabel = nextMode.label;
      toast(`🎙️ ভয়েস মোড: ${nextMode.title}`);
      if (arState.playing) {
        cancelSpeech();
        playCurrentClause(arState.playToken);
      } else {
        renderBar();
      }
    });
    el.querySelector('#btnArLoop')?.addEventListener('click', () => {
      arState.loop = !arState.loop;
      renderBar();
    });
  }

  // ==================== PLAYBACK ENGINE (NEURAL WEB + STUDIO BROWSER FALLBACK) ====================
  function scheduleNextClause(token, pauseMs) {
    if (token !== arState.playToken || !arState.open || !arState.playing) return;
    arState.pauseTimer = setTimeout(() => {
      if (token !== arState.playToken || !arState.open || !arState.playing) return;
      arState.clauseIdx++;
      playCurrentClause(token);
    }, Math.max(120, Number(pauseMs || 300)));
  }

  function playViaBrowserTts(clause, token, bestVoiceObj) {
    if (token !== arState.playToken || !arState.open || !arState.playing) return;
    if (!('speechSynthesis' in window)) {
      scheduleNextClause(token, 260);
      return;
    }
    const u = new SpeechSynthesisUtterance(clause.text);
    u.lang = clause.lang === 'bn' ? 'bn-BD' : 'en-US';
    u.rate = SPEEDS[arState.speedIdx];
    u.pitch = 1.0;
    if (bestVoiceObj?.voice) {
      u.voice = bestVoiceObj.voice;
      arState.activeVoiceLabel = shortVoiceName(bestVoiceObj.voice);
    } else {
      arState.activeVoiceLabel = 'Browser';
    }
    renderBar();

    u.onend = () => scheduleNextClause(token, clause.pauseAfterMs);
    u.onerror = () => scheduleNextClause(token, 250);
    try {
      window.speechSynthesis.speak(u);
    } catch {
      scheduleNextClause(token, 250);
    }
  }

  function playViaNeuralWeb(clause, token, fallbackVoiceObj) {
    if (token !== arState.playToken || !arState.open || !arState.playing) return;
    const tl = clause.lang === 'bn' ? 'bn' : 'en';
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(clause.text)}`;
    const audio = new Audio();
    audio.referrerPolicy = 'no-referrer';
    audio.preload = 'auto';
    audio.playbackRate = SPEEDS[arState.speedIdx];
    audio.src = url;
    arState.activeAudio = audio;
    arState.activeVoiceLabel = 'Neural';
    renderBar();

    let fellBack = false;
    const doFallback = () => {
      if (fellBack || token !== arState.playToken || !arState.open || !arState.playing) return;
      fellBack = true;
      arState.activeAudio = null;
      playViaBrowserTts(clause, token, fallbackVoiceObj);
    };

    audio.onended = () => {
      if (token !== arState.playToken) return;
      arState.activeAudio = null;
      scheduleNextClause(token, clause.pauseAfterMs);
    };
    audio.onerror = doFallback;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(doFallback);
    }
  }

  function playCurrentClause(token) {
    if (token !== arState.playToken || !arState.open || !arState.playing) return;

    if (arState.clauseIdx >= arState.clauses.length) {
      advanceItem(token);
      return;
    }

    const clause = arState.clauses[arState.clauseIdx];
    arState.caption = clause.display || clause.text;

    const best = pickBestBrowserVoice(clause.lang);
    const hasStudioVoice = best.voice && best.score >= 70;

    if (arState.engineMode === 'web') {
      playViaNeuralWeb(clause, token, best);
    } else if (arState.engineMode === 'browser') {
      playViaBrowserTts(clause, token, best);
    } else {
      // Auto mode: prefer Edge Natural/Neural or Google Enhanced voice; otherwise stream crisp Online Neural MP3!
      if (hasStudioVoice) {
        playViaBrowserTts(clause, token, best);
      } else {
        playViaNeuralWeb(clause, token, best);
      }
    }
  }

  function loadAndPlayItem(idx) {
    cancelSpeech();
    const token = arState.playToken;
    arState.idx = idx;
    arState.clauses = buildItemClauses(arState.items[idx]);
    arState.clauseIdx = 0;
    if (!arState.clauses.length) {
      advanceItem(token);
      return;
    }
    playCurrentClause(token);
  }

  function advanceItem(token) {
    if (token !== arState.playToken || !arState.open) return;
    if (!arState.items.length) {
      closePlayer();
      return;
    }
    if (arState.idx + 1 < arState.items.length) {
      loadAndPlayItem(arState.idx + 1);
    } else if (arState.loop) {
      loadAndPlayItem(0);
    } else {
      arState.playing = false;
      arState.caption = '✅ অডিও রিভিশন শেষ হয়েছে!';
      renderBar();
    }
  }

  function jumpTo(targetIdx) {
    if (!arState.items.length) return;
    const len = arState.items.length;
    arState.playing = true;
    loadAndPlayItem(((targetIdx % len) + len) % len);
  }

  function togglePlayPause() {
    if (!arState.items.length) return;
    if (arState.playing) {
      arState.playing = false;
      cancelSpeech();
      renderBar();
    } else {
      arState.playing = true;
      cancelSpeech();
      if (!arState.clauses.length || arState.clauseIdx >= arState.clauses.length) {
        arState.clauses = buildItemClauses(arState.items[arState.idx]);
        arState.clauseIdx = 0;
      }
      playCurrentClause(arState.playToken);
    }
  }

  async function startQueue({ title = 'Audio Revision', items = [], startIndex = 0 } = {}) {
    const cleanItems = (items || []).filter(it => it && Array.isArray(it.segments) && it.segments.some(s => cleanForSpeech(s?.text, s?.lang || 'bn')));
    if (!cleanItems.length) {
      toast('শোনার মতো কোনো আইটেম পাওয়া যায়নি!');
      return;
    }
    cancelSpeech();
    arState.title = title;
    arState.items = cleanItems;
    arState.idx = Math.max(0, Math.min(cleanItems.length - 1, Number(startIndex || 0)));
    arState.open = true;
    arState.playing = true;
    arState.caption = '🎧 ন্যাচারাল ভয়েস প্রস্তুত হচ্ছে...';
    renderBar();

    const myTok = arState.playToken;
    await waitForVoices(450);
    if (myTok !== arState.playToken || !arState.open || !arState.playing) return;
    loadAndPlayItem(arState.idx);
  }

  function closePlayer() {
    cancelSpeech();
    arState.open = false;
    arState.playing = false;
    arState.caption = '';
    renderBar();
  }

  window.addEventListener('beforeunload', cancelSpeech);

  window.AudioRevision = {
    startQueue,
    close: closePlayer,
    togglePlayPause,
    isOpen: () => arState.open
  };
})();
