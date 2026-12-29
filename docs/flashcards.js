// অধ্যবসায় — Interactive 3D Flip/Swipe Flashcard Drill & 60s Rapid-Fire Knowledge Sprint
// Dynamic decks built straight from existing verified JSON files (zero duplicate bloat!)

(function () {
  const FC_KEY = 'oddhoboshay_flashcards_v1';
  const ASSET_VER = '20261229v64';

  const DECKS = [
    { id: 'constitution', label: '⚖️ সংবিধানের অনুচ্ছেদ', desc: 'গুরুত্বপূর্ণ অনুচ্ছেদ ও মূল বিষয়বস্তু' },
    { id: 'formulas', label: '📐 গণিত, বিজ্ঞান ও EEE সূত্র', desc: 'Theraja ফরম্যাটে স্ট্যান্ডার্ড সূত্রাবলি' },
    { id: 'vocab', label: '📚 BCS & IELTS ভোকাবুলারি', desc: 'বাংলা অর্থ, উচ্চারণ (🔊), Synonym ও Antonym' },
    { id: 'mistakes', label: '❌ আমার Mistake Bank', desc: 'পরীক্ষায় ভুল করা প্রশ্নগুলোর দ্রুত রিভিশন' }
  ];

  const state = {
    deckId: 'constitution',
    mode: 'cards', // 'cards' | 'sprint'
    cards: [],
    idx: 0,
    flipped: false,
    sessionReviewed: 0,
    loading: false,
    deckCache: {},
    progress: loadProgress(),
    // 60s Rapid-Fire Sprint
    sprint: {
      active: false,
      done: false,
      timeLeft: 60,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answered: 0,
      correct: 0,
      interval: null,
      currentQ: null,
      feedback: null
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

  function notify(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(FC_KEY) || '{}');
      return {
        mastered: p.mastered && typeof p.mastered === 'object' ? p.mastered : {},
        bestSprint: Number(p.bestSprint || 0),
        totalReviewed: Number(p.totalReviewed || 0)
      };
    } catch {
      return { mastered: {}, bestSprint: 0, totalReviewed: 0 };
    }
  }

  function saveProgress() {
    try { localStorage.setItem(FC_KEY, JSON.stringify(state.progress)); } catch {}
    if (window.BCSCloud?.isLoggedIn?.()) {
      window.BCSCloud.syncStudyState?.({ flashcard_progress: state.progress });
    }
  }

  function hydrateFromCloud(cloudProg) {
    if (!cloudProg || typeof cloudProg !== 'object') return;
    const mergedMastered = { ...(cloudProg.mastered || {}), ...(state.progress.mastered || {}) };
    state.progress = {
      mastered: mergedMastered,
      bestSprint: Math.max(Number(cloudProg.bestSprint || 0), Number(state.progress.bestSprint || 0)),
      totalReviewed: Math.max(Number(cloudProg.totalReviewed || 0), Number(state.progress.totalReviewed || 0))
    };
    try { localStorage.setItem(FC_KEY, JSON.stringify(state.progress)); } catch {}
    if (document.getElementById('view-flashcards')?.classList.contains('active')) render();
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function speakText(word) {
    if (window.BCSApp?.speakWord) { window.BCSApp.speakWord(word); return; }
    if (!word || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-GB';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  }

  async function loadDeckCards(deckId) {
    if (deckId !== 'mistakes' && state.deckCache[deckId]) return state.deckCache[deckId];
    let cards = [];

    if (deckId === 'constitution') {
      const cat = await fetch(`./data/study/catalog.json?v=${ASSET_VER}`, { cache: 'no-cache' }).then(r => r.json());
      (cat.constitutionQuickSheet || []).forEach((c, i) => {
        cards.push({
          id: `const_qs_${i}`,
          front: c.article,
          frontSub: c.exam || 'Bangladesh Constitution',
          back: c.title,
          backSub: 'মুখস্থ টিপ: সংবিধানের মূল ধারা ও পরীক্ষায় বারবার আসা তথ্য',
          isMath: false
        });
      });
      try {
        const bd = await fetch(`./data/study/gk-bd-constitution.json?v=${ASSET_VER}`, { cache: 'no-cache' }).then(r => r.json());
        (bd.topics || []).forEach((t, ti) => {
          (t.formulas || []).forEach((f, fi) => {
            if (typeof f === 'string') return;
            if (f.name && f.eq && /অনুচ্ছেদ|সংশোধনী|ধারা|তফসিল|Article/i.test(f.name + ' ' + f.eq)) {
              cards.push({
                id: `const_f_${ti}_${fi}`,
                front: f.name,
                frontSub: t.title,
                back: f.eq,
                backSub: 'বাংলাদেশ বিষয়াবলি ও সংবিধান',
                isMath: true
              });
            }
          });
        });
      } catch {}
    } else if (deckId === 'formulas') {
      const files = [
        { file: 'math-general.json', label: 'গণিত' },
        { file: 'general-science.json', label: 'সাধারণ বিজ্ঞান' },
        { file: 'eee-circuits.json', label: 'EEE Circuits' },
        { file: 'eee-machines.json', label: 'EEE Machines' },
        { file: 'eee-power-systems.json', label: 'EEE Power' },
        { file: 'eee-electronics.json', label: 'EEE Electronics' }
      ];
      const loaded = await Promise.all(files.map(f =>
        fetch(`./data/study/${f.file}?v=${ASSET_VER}`, { cache: 'no-cache' })
          .then(r => r.json()).then(data => ({ data, label: f.label })).catch(() => null)
      ));
      loaded.filter(Boolean).forEach(({ data, label }) => {
        (data.topics || []).forEach((t, ti) => {
          (t.formulas || []).slice(0, 6).forEach((f, fi) => {
            if (typeof f === 'object' && f.name && f.eq) {
              cards.push({
                id: `fml_${label}_${ti}_${fi}`,
                front: f.name,
                frontSub: `${label} • ${t.title.slice(0, 42)}`,
                back: f.eq,
                backSub: 'সূত্র ও মূল শর্ত (Theraja Format)',
                isMath: true
              });
            }
          });
        });
      });
      cards = shuffle(cards).slice(0, 120);
    } else if (deckId === 'vocab') {
      const dict = await fetch(`./data/dictionary.json?v=${ASSET_VER}`, { cache: 'no-cache' }).then(r => r.json());
      cards = Object.entries(dict).map(([word, d]) => ({
        id: `voc_${word}`,
        front: word.charAt(0).toUpperCase() + word.slice(1),
        frontSub: `${d.pos || 'word'} • ${d.uccharon || ''}`,
        back: `${d.bn || ''}${d.en ? '\n' + d.en : ''}`,
        backSub: `${(d.synonyms || []).length ? 'Syn: ' + d.synonyms.slice(0, 4).join(', ') : ''}${(d.antonyms || []).length ? ' | Ant: ' + d.antonyms.slice(0, 3).join(', ') : ''}`,
        speakWord: word,
        isMath: false
      }));
      cards = shuffle(cards);
    } else if (deckId === 'mistakes') {
      const cloudList = window.BCSCloud?.getMistakes?.() || [];
      let localList = [];
      try {
        const parsed = JSON.parse(localStorage.getItem('bcs_hub_study_progress_v1') || '{}');
        localList = Array.isArray(parsed.mistakes) ? parsed.mistakes : [];
      } catch {}
      const seen = new Set();
      cloudList.forEach((m, i) => {
        const q = m.question_text || '';
        if (!q || seen.has(q)) return;
        seen.add(q);
        const ansTxt = cleanAnswerText((m.options || [])[m.correct_ans] || '');
        cards.push({
          id: `mb_c_${m.id || i}`,
          front: q,
          frontSub: m.subject_name || m.source_tag || 'Mistake Bank',
          back: ansTxt,
          backSub: String(m.explanation || '').slice(0, 260),
          isMath: true
        });
      });
      localList.forEach((m, i) => {
        const q = m.q || '';
        if (!q || seen.has(q)) return;
        seen.add(q);
        const ansTxt = cleanAnswerText((m.options || [])[m.ans] || '');
        cards.push({
          id: `mb_l_${i}`,
          front: q,
          frontSub: m.sourceLabel || m.tag || 'Mistake Bank',
          back: ansTxt,
          backSub: String(m.exp || '').slice(0, 260),
          isMath: true
        });
      });
    }

    if (deckId !== 'mistakes') state.deckCache[deckId] = cards;
    return cards;
  }

  function cleanAnswerText(raw = '') {
    return String(raw || '')
      .replace(/^\s*উত্তর\s*\([^)]+\)\s*[:：-]\s*/i, '')
      .replace(/^\s*(?:Answer|Ans)\s*\(?[A-Dক-ঘ]?\)?\s*[:：-]\s*/i, '')
      .replace(/^\s*[A-Dক-ঘ][.)]\s+/, '')
      .trim();
  }

  function renderMathText(txt, isMath) {
    if (isMath && window.MathRender?.formatInlineMath) return window.MathRender.formatInlineMath(txt);
    return esc(txt).replace(/\n/g, '<br/>');
  }

  function stopSprint() {
    if (state.sprint.interval) {
      clearInterval(state.sprint.interval);
      state.sprint.interval = null;
    }
  }

  function nextSprintQuestion() {
    const pool = state.cards;
    if (pool.length < 4) return null;
    const correctIdx = Math.floor(Math.random() * pool.length);
    const card = pool[correctIdx];
    const distractors = shuffle(pool.filter((_, i) => i !== correctIdx)).slice(0, 3);
    const options = shuffle([
      { text: cleanAnswerText(card.back), ok: true },
      ...distractors.map(d => ({ text: cleanAnswerText(d.back), ok: false }))
    ]);
    return { card, options };
  }

  function startSprint() {
    if (state.cards.length < 4) {
      notify('স্প্রিন্ট খেলতে এই ডেকে অন্তত ৪টি কার্ড থাকতে হবে!');
      return;
    }
    stopSprint();
    state.sprint = {
      active: true,
      done: false,
      timeLeft: 60,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answered: 0,
      correct: 0,
      interval: null,
      currentQ: nextSprintQuestion(),
      feedback: null
    };
    state.sprint.interval = setInterval(() => {
      state.sprint.timeLeft--;
      const tEl = document.getElementById('fcSprintTimer');
      if (tEl) tEl.textContent = `⏱ ${Math.max(0, state.sprint.timeLeft)}s`;
      if (state.sprint.timeLeft <= 0) finishSprint();
    }, 1000);
    draw();
  }

  function finishSprint() {
    stopSprint();
    state.sprint.active = false;
    state.sprint.done = true;
    if (state.sprint.score > state.progress.bestSprint) {
      state.progress.bestSprint = state.sprint.score;
      saveProgress();
    }
    if (window.BCSCloud?.isLoggedIn?.()) {
      window.BCSCloud.awardXp?.(15, 'rapid_sprint');
    }
    draw();
  }

  async function selectDeck(deckId) {
    stopSprint();
    state.deckId = deckId;
    state.idx = 0;
    state.flipped = false;
    state.sprint.active = false;
    state.sprint.done = false;
    state.loading = true;
    draw();
    try {
      state.cards = await loadDeckCards(deckId);
    } catch {
      state.cards = [];
    }
    state.loading = false;
    draw();
  }

  function markCard(mastered) {
    const card = state.cards[state.idx];
    if (!card) return;
    if (mastered) state.progress.mastered[card.id] = 1;
    else delete state.progress.mastered[card.id];
    state.progress.totalReviewed++;
    state.sessionReviewed++;
    saveProgress();

    if (state.sessionReviewed > 0 && state.sessionReviewed % 10 === 0) {
      if (window.BCSCloud?.isLoggedIn?.()) {
        window.BCSCloud.awardXp?.(10, 'flashcards_10');
      } else {
        notify('🎉 দারুণ! টানা ১০টি ফ্ল্যাশকার্ড রিভিশন শেষ!');
      }
    }

    state.flipped = false;
    state.idx = (state.idx + 1) % state.cards.length;
    draw();
  }

  function draw() {
    const el = document.getElementById('flashcardsContainer');
    if (!el) return;

    const masteredInDeck = state.cards.filter(c => state.progress.mastered[c.id]).length;
    const pct = state.cards.length ? Math.round((masteredInDeck / state.cards.length) * 100) : 0;

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;">
          <h2>🃏 3D Flashcard Drill &amp; 60s Rapid-Fire Sprint</h2>
          <span class="sync-status-pill">${window.BCSCloud?.isLoggedIn?.() ? '☁️ Cloud Synced' : '💾 Local Only'}</span>
        </div>
        <p>সংবিধানের অনুচ্ছেদ, গণিত/বিজ্ঞান/EEE সূত্র, ভোকাবুলারি ও আপনার ভুল প্রশ্ন — কার্ড উল্টে (Flip &amp; Swipe) বা ৬০ সেকেন্ডের র‍্যাপিড ফায়ার গেমে দ্রুত মুখস্থ করুন! (১০০% ফ্রি • +XP)</p>
      </div>

      <div class="fc-deck-grid">
        ${DECKS.map(d => `
          <button type="button" class="fc-deck-card ${state.deckId === d.id ? 'active' : ''}" data-deck="${d.id}">
            <strong>${esc(d.label)}</strong>
            <span class="small muted">${esc(d.desc)}</span>
          </button>
        `).join('')}
      </div>

      <div class="row-gap" style="justify-content:space-between;margin:14px 0;">
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${state.mode === 'cards' ? 'active' : ''}" id="btnFcModeCards">🃏 3D Flip Cards</button>
          <button type="button" class="chip ${state.mode === 'sprint' ? 'active' : ''}" id="btnFcModeSprint">⚡ 60s Rapid-Fire Drill</button>
        </div>
        <div class="row-gap small muted">
          <button type="button" class="btn btn-sm btn-outline" id="btnFcAudioPlay" title="চোখ বন্ধ করে অডিও রিভিশন শুনুন">🎧 অডিও শুনুন</button>
          <span>মাস্টার্ড: <strong>${masteredInDeck}/${state.cards.length} (${pct}%)</strong></span>
          <span>•</span>
          <span>সেরা স্প্রিন্ট: <strong>${state.progress.bestSprint} pts</strong></span>
        </div>
      </div>

      ${state.loading ? `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>কার্ড প্রস্তুত হচ্ছে...</span></div>` : state.cards.length === 0 ? `
        <div class="empty-state bn-text">
          ${state.deckId === 'mistakes' ? '🎉 আপনার Mistake Bank-এ এখনো কোনো ভুল প্রশ্ন নেই! কোনো পরীক্ষা দিলে ভুল প্রশ্নগুলো এখানে কার্ড হিসেবে চলে আসবে।' : 'এই ডেকে কোনো কার্ড পাওয়া যায়নি।'}
        </div>
      ` : state.mode === 'cards' ? renderCardStage() : renderSprintStage()}
    `;

    el.querySelectorAll('[data-deck]').forEach(btn => {
      btn.addEventListener('click', () => selectDeck(btn.dataset.deck));
    });
    el.querySelector('#btnFcModeCards')?.addEventListener('click', () => {
      stopSprint();
      state.mode = 'cards';
      state.sprint.active = false;
      draw();
    });
    el.querySelector('#btnFcModeSprint')?.addEventListener('click', () => {
      state.mode = 'sprint';
      draw();
    });
    el.querySelector('#btnFcAudioPlay')?.addEventListener('click', () => {
      if (!state.cards.length || !window.AudioRevision?.startQueue) return;
      const deckLabel = DECKS.find(d => d.id === state.deckId)?.label || 'Flashcards Audio';
      const slice = state.cards.slice(0, 60);
      window.AudioRevision.startQueue({
        title: deckLabel,
        startIndex: Math.min(state.idx, slice.length - 1),
        items: slice.map(c => ({
          label: c.front,
          segments: [
            { text: String(c.front || '').replace(/\[\[.*?\]\]/g, ''), display: `❓ ${String(c.front || '').slice(0, 120)}`, pauseAfterMs: 1700 },
            { text: String(c.back || '').replace(/\[\[.*?\]\]/g, ''), display: `✅ ${String(c.back || '').slice(0, 140)}`, pauseAfterMs: 1100 }
          ]
        }))
      });
    });

    if (state.mode === 'cards' && state.cards.length) bindCardStage(el);
    if (state.mode === 'sprint' && state.cards.length) bindSprintStage(el);
  }

  function renderCardStage() {
    const card = state.cards[state.idx] || state.cards[0];
    const isMastered = Boolean(state.progress.mastered[card.id]);
    return `
      <div class="fc-stage-wrap">
        <div class="fc-card-3d ${state.flipped ? 'is-flipped' : ''}" id="fcCard3d" tabindex="0" role="button" aria-label="Flip Flashcard">
          <div class="fc-face fc-front">
            <div class="fc-face-top">
              <span class="bcs-tag">${state.idx + 1} / ${state.cards.length}</span>
              ${isMastered ? '<span class="syn-pill">✓ পারি</span>' : '<span class="small muted">Tap / Space to Flip</span>'}
            </div>
            <div class="fc-main-text bn-text">${renderMathText(card.front, card.isMath)}</div>
            <div class="fc-sub-text small muted bn-text">${esc(card.frontSub || '')}</div>
            ${card.speakWord ? `<button type="button" class="btn btn-sm btn-outline fc-speak-btn" id="btnFcSpeak">🔊 উচ্চারণ শুনুন</button>` : ''}
          </div>
          <div class="fc-face fc-back">
            <div class="fc-face-top">
              <span class="bcs-tag">✅ উত্তর / মূল সূত্র</span>
              <span class="small muted">আবার ক্লিক করে উল্টান</span>
            </div>
            <div class="fc-main-text bn-text">${renderMathText(card.back, card.isMath)}</div>
            ${card.backSub ? `<div class="fc-sub-text small bn-text">${renderMathText(card.backSub, card.isMath)}</div>` : ''}
          </div>
        </div>

        <div class="fc-controls">
          <button type="button" class="btn btn-outline" id="btnFcPrev">← আগের কার্ড</button>
          <button type="button" class="btn btn-danger-soft" id="btnFcRetry">↺ আবার দেখব (←)</button>
          <button type="button" class="btn btn-primary" id="btnFcMaster">✓ পারি (→)</button>
          <button type="button" class="btn btn-outline" id="btnFcShuffle">🔀 Shuffle</button>
        </div>
        <p class="small muted" style="text-align:center;margin-top:8px;">টিপ: ফোনে কার্ডে <strong>বাম/ডানে Swipe</strong> করুন অথবা কিবোর্ডে <strong>Space</strong> (Flip), <strong>→</strong> (পারি), <strong>←</strong> (আবার দেখব) চাপুন। প্রতি ১০ কার্ডে <strong>+10 XP</strong>!</p>
      </div>
    `;
  }

  function bindCardStage(el) {
    const cardEl = el.querySelector('#fcCard3d');
    const flip = () => {
      state.flipped = !state.flipped;
      cardEl?.classList.toggle('is-flipped', state.flipped);
    };
    cardEl?.addEventListener('click', (e) => {
      if (e.target.closest('#btnFcSpeak')) return;
      flip();
    });
    el.querySelector('#btnFcSpeak')?.addEventListener('click', (e) => {
      e.stopPropagation();
      speakText(state.cards[state.idx]?.speakWord);
    });
    el.querySelector('#btnFcPrev')?.addEventListener('click', () => {
      state.flipped = false;
      state.idx = (state.idx - 1 + state.cards.length) % state.cards.length;
      draw();
    });
    el.querySelector('#btnFcRetry')?.addEventListener('click', () => markCard(false));
    el.querySelector('#btnFcMaster')?.addEventListener('click', () => markCard(true));
    el.querySelector('#btnFcShuffle')?.addEventListener('click', () => {
      state.cards = shuffle(state.cards);
      state.idx = 0;
      state.flipped = false;
      notify('🔀 কার্ডগুলো এলোমেলো (Shuffled) করা হয়েছে!');
      draw();
    });

    // Touch swipe left/right on mobile
    if (cardEl) {
      let sx = 0;
      cardEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      cardEl.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 65) {
          markCard(dx > 0);
        }
      }, { passive: true });
    }
  }

  function renderSprintStage() {
    const sp = state.sprint;
    if (sp.done) {
      const acc = sp.answered > 0 ? Math.round((sp.correct / sp.answered) * 100) : 0;
      return `
        <div class="card-panel" style="text-align:center;padding:30px;">
          <div style="font-size:46px;">🏁</div>
          <h3 style="margin:6px 0;color:var(--navy);">৬০ সেকেন্ডের র‍্যাপিড ফায়ার শেষ!</h3>
          <div class="kpi-6-grid" style="max-width:680px;margin:16px auto;">
            <div class="kpi-card kpi-amber"><div class="kpi-label">স্কোর</div><div class="kpi-val">${sp.score}</div></div>
            <div class="kpi-card kpi-green"><div class="kpi-label">সঠিক</div><div class="kpi-val">${sp.correct}/${sp.answered}</div></div>
            <div class="kpi-card kpi-blue"><div class="kpi-label">নির্ভুলতা</div><div class="kpi-val">${acc}%</div></div>
            <div class="kpi-card"><div class="kpi-label">সেরা কম্বো</div><div class="kpi-val">🔥 ${sp.maxStreak}</div></div>
            <div class="kpi-card kpi-amber"><div class="kpi-label">সেরা রেকর্ড</div><div class="kpi-val">${state.progress.bestSprint}</div></div>
            <div class="kpi-card kpi-green"><div class="kpi-label">XP</div><div class="kpi-val">+15</div></div>
          </div>
          <button type="button" class="btn btn-primary" id="btnStartSprint">⚡ আবার খেলুন (60s)</button>
        </div>
      `;
    }

    if (!sp.active) {
      return `
        <div class="card-panel bn-text" style="text-align:center;padding:32px;">
          <div style="font-size:42px;">⚡</div>
          <h3 style="margin:8px 0;color:var(--navy);">৬০ সেকেন্ডের র‍্যাপিড-ফায়ার নলেজ স্প্রিন্ট</h3>
          <p class="muted" style="max-width:520px;margin:0 auto 16px;">টানা সঠিক উত্তর দিলে কম্বো মাল্টিপ্লায়ারে (+10, +15, +20!) স্কোর বাড়বে! কোনো কয়েন বা পেওয়াল নেই — খেলার ছলে রিভিশন আর শেষ করলেই <strong>+15 XP</strong>।</p>
          <button type="button" class="btn btn-primary" id="btnStartSprint" style="padding:12px 26px;font-size:15px;">🚀 Start 60s Sprint →</button>
        </div>
      `;
    }

    const q = sp.currentQ;
    return `
      <div class="card-panel">
        <div class="omr-bar" style="position:static;margin-bottom:14px;">
          <div>🏆 Score: <strong>${sp.score}</strong> &nbsp;|&nbsp; 🔥 Combo: <strong>${sp.streak}</strong> &nbsp;|&nbsp; ✅ ${sp.correct}/${sp.answered}</div>
          <div id="fcSprintTimer" style="font-weight:800;font-size:16px;">⏱ ${sp.timeLeft}s</div>
        </div>
        <div class="fc-sprint-prompt bn-text">${renderMathText(q.card.front, q.card.isMath)}</div>
        <div class="small muted" style="text-align:center;margin-bottom:14px;">${esc(q.card.frontSub || '')}</div>
        <div class="mcq-options">
          ${q.options.map((o, i) => `
            <button type="button" class="mcq-opt ${sp.feedback !== null ? (o.ok ? 'is-correct' : (sp.feedback === i ? 'is-wrong' : '')) : ''}" data-spopt="${i}" ${sp.feedback !== null ? 'disabled' : ''}>
              ${renderMathText(String(o.text || '').slice(0, 180), q.card.isMath)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindSprintStage(el) {
    el.querySelector('#btnStartSprint')?.addEventListener('click', startSprint);
    el.querySelectorAll('[data-spopt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.sprint.feedback !== null) return;
        const oi = Number(btn.dataset.spopt);
        const picked = state.sprint.currentQ.options[oi];
        state.sprint.feedback = oi;
        state.sprint.answered++;
        if (picked?.ok) {
          state.sprint.correct++;
          state.sprint.streak++;
          state.sprint.maxStreak = Math.max(state.sprint.maxStreak, state.sprint.streak);
          state.sprint.score += 10 + Math.min(20, (state.sprint.streak - 1) * 5);
        } else {
          state.sprint.streak = 0;
        }
        draw();
        setTimeout(() => {
          if (!state.sprint.active) return;
          state.sprint.feedback = null;
          state.sprint.currentQ = nextSprintQuestion();
          draw();
        }, 420);
      });
    });
  }

  // Keyboard shortcuts when Flashcards view is active
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('view-flashcards')?.classList.contains('active')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (state.mode !== 'cards' || !state.cards.length) return;
    if (e.code === 'Space') {
      e.preventDefault();
      state.flipped = !state.flipped;
      document.getElementById('fcCard3d')?.classList.toggle('is-flipped', state.flipped);
    } else if (e.key === 'ArrowRight') {
      markCard(true);
    } else if (e.key === 'ArrowLeft') {
      markCard(false);
    }
  });

  window.FlashcardsHub = {
    render: () => {
      if (!state.cards.length || state.deckId === 'mistakes') selectDeck(state.deckId);
      else draw();
    },
    hydrateFromCloud
  };
})();
