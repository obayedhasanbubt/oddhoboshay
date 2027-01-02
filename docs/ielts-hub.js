/* অধ্যবসায় — Phase 6: IELTS Complete Hub (6 Full Series × Reading, Listening, Writing, Speaking + 300 Band-9 Vocab + Band Calculator)
 * 100% Free (৳0), 100% Original Copyright-Clean Content, Strictly CSP-Safe!
 */
(function () {
  'use strict';

  const ASSET_VER = '20261229v73';
  const PROGRESS_KEY = 'oddhoboshay_ielts_progress_v1';
  const VOCAB_MASTERED_KEY = 'oddhoboshay_ielts_vocab_done_v1';
  const PAGE_SIZE = 30;

  // ==================== OFFICIAL IELTS BAND SCORE LOGIC ====================
  function rawToBand(raw, mode = 'listening') {
    const r = Math.max(0, Math.min(40, Math.round(Number(raw) || 0)));
    if (mode === 'academic-reading') {
      if (r >= 39) return 9.0; if (r >= 37) return 8.5; if (r >= 35) return 8.0;
      if (r >= 33) return 7.5; if (r >= 30) return 7.0; if (r >= 27) return 6.5;
      if (r >= 23) return 6.0; if (r >= 19) return 5.5; if (r >= 15) return 5.0;
      if (r >= 13) return 4.5; if (r >= 10) return 4.0; if (r >= 6) return 3.5;
      return r > 0 ? 3.0 : 0;
    }
    if (mode === 'gt-reading') {
      if (r >= 40) return 9.0; if (r >= 39) return 8.5; if (r >= 37) return 8.0;
      if (r >= 36) return 7.5; if (r >= 34) return 7.0; if (r >= 32) return 6.5;
      if (r >= 30) return 6.0; if (r >= 27) return 5.5; if (r >= 23) return 5.0;
      if (r >= 19) return 4.5; if (r >= 15) return 4.0; if (r >= 9) return 3.5;
      return r > 0 ? 3.0 : 0;
    }
    // Listening (Academic & GT share identical table)
    if (r >= 39) return 9.0; if (r >= 37) return 8.5; if (r >= 35) return 8.0;
    if (r >= 32) return 7.5; if (r >= 30) return 7.0; if (r >= 26) return 6.5;
    if (r >= 23) return 6.0; if (r >= 18) return 5.5; if (r >= 16) return 5.0;
    if (r >= 13) return 4.5; if (r >= 10) return 4.0; if (r >= 6) return 3.5;
    return r > 0 ? 3.0 : 0;
  }

  function calcOverallBand(l, r, w, s) {
    const avg = (Number(l || 0) + Number(r || 0) + Number(w || 0) + Number(s || 0)) / 4;
    const base = Math.floor(avg);
    const frac = avg - base;
    if (frac >= 0.75) return base + 1.0;
    if (frac >= 0.25) return base + 0.5;
    return base;
  }

  // ==================== OFFLINE WRITING RUBRIC ANALYZER ====================
  const LINKERS = ['however', 'furthermore', 'moreover', 'consequently', 'nevertheless', 'nonetheless', 'therefore', 'in addition', 'whereas', 'by contrast', 'on the other hand', 'overall', 'in conclusion', 'specifically', 'firstly', 'secondly', 'finally', 'meanwhile', 'additionally', 'conversely'];
  const COMPLEX_MARKERS = ['although', 'though', 'while', 'whereas', 'despite', 'because', 'provided', 'unless', 'which', 'whose', 'not only', 'whether', 'since', 'even if'];

  function analyzeEssay(text, minWords = 250) {
    const clean = String(text || '').trim();
    const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const paras = clean ? clean.split(/\n+/).map(p => p.trim()).filter(p => p.length > 0).length : 0;
    const low = clean.toLowerCase();

    const linkerHits = LINKERS.filter(lk => low.includes(lk)).length;
    const complexHits = COMPLEX_MARKERS.filter(cm => new RegExp(`\\b${cm.replace(/\s+/g, '\\s+')}\\b`, 'i').test(low)).length;
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(w => w.length >= 3)).size;
    const ttr = wordCount > 0 ? uniqueWords / Math.max(1, wordCount) : 0;
    const longWords = words.filter(w => w.replace(/[^a-zA-Z]/g, '').length >= 7).length;
    const longRatio = wordCount > 0 ? longWords / Math.max(1, wordCount) : 0;

    // 4 IELTS Criteria scores (4.0 - 8.5)
    let tr = wordCount >= minWords * 1.05 && paras >= 4 ? 8.0 : (wordCount >= minWords ? 7.0 : (wordCount >= minWords * 0.7 ? 6.0 : 5.0));
    let cc = linkerHits >= 6 && paras >= 4 ? 8.0 : (linkerHits >= 4 ? 7.0 : (linkerHits >= 2 ? 6.0 : 5.0));
    let lr = longRatio >= 0.24 && ttr >= 0.48 ? 8.0 : (longRatio >= 0.18 && ttr >= 0.40 ? 7.0 : (longRatio >= 0.12 ? 6.0 : 5.0));
    let gr = complexHits >= 5 ? 8.0 : (complexHits >= 3 ? 7.0 : (complexHits >= 1 ? 6.0 : 5.0));
    if (wordCount < 60) { tr = 4.0; cc = 4.5; lr = 4.5; gr = 4.5; }

    const overall = calcOverallBand(tr, cc, lr, gr);
    const tips = [];
    if (wordCount < minWords) tips.push(`আরও কমপক্ষে ${minWords - wordCount}টি শব্দ লিখুন (লক্ষ্য: ${minWords}+ words)।`);
    if (paras < 4) tips.push('স্পষ্ট ৪টি প্যারাগ্রাফ করুন: Intro → Body 1 → Body 2 → Conclusion।');
    if (linkerHits < 4) tips.push('Cohesion বাড়াতে academic linkers ব্যবহার করুন (However, Furthermore, Consequently, Overall)।');
    if (complexHits < 3) tips.push('Complex sentence বাড়াতে although, whereas, despite, which দিয়ে বাক্য যুক্ত করুন।');
    if (longRatio < 0.18) tips.push('Band 7.5+ পেতে সাধারণ শব্দের বদলে আমাদের Band-9 Vocab থেকে সুনির্দিষ্ট শব্দ ব্যবহার করুন।');
    if (!tips.length) tips.push('অসাধারণ কাঠামো! এবার Band 8.5 Model Answer-এর সাথে যুক্তি ও collocation মিলিয়ে দেখুন।');

    return { wordCount, paras, linkerHits, complexHits, longRatio: Math.round(longRatio * 100), tr, cc, lr, gr, overall, tips };
  }

  // ==================== STATE & PERSISTENCE ====================
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch {}
  }
  function loadVocabDone() {
    try {
      const a = JSON.parse(localStorage.getItem(VOCAB_MASTERED_KEY) || '[]');
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveVocabDone(s) {
    try { localStorage.setItem(VOCAB_MASTERED_KEY, JSON.stringify([...s])); } catch {}
  }

  const ih = {
    seriesData: null,
    vocabData: null,
    activeTab: 'series', // 'series' | 'reading' | 'listening' | 'writing' | 'speaking' | 'vocab'
    activeSeriesIdx: 0,
    progress: loadProgress(),
    vocabDone: loadVocabDone(),
    // Band calc state
    calcL: 7.0, calcR: 7.0, calcW: 6.5, calcS: 6.5,
    // Reading state
    readMode: 'study', // 'study' | 'exam'
    readAns: {},
    readSubmitted: false,
    readTimerSec: 1200,
    readInterval: null,
    // Listening state
    listenAns: {},
    listenSubmitted: false,
    listenShowTranscript: false,
    listenRate: 0.95,
    listenPlaying: false,
    listenLineIdx: -1,
    listenQueueToken: 0,
    // Writing state
    writeTask: 'task2', // 'task1' | 'task2'
    writeDrafts: {},
    writeAnalysis: null,
    writeTimerSec: 2400,
    writeInterval: null,
    writeRunning: false,
    // Speaking state
    speakPart: 'part2', // 'part1' | 'part2' | 'part3'
    speakTimerSec: 0,
    speakTimerLbl: '',
    speakInterval: null,
    mediaRecorder: null,
    mediaStream: null,
    audioChunks: [],
    recording: false,
    recordedUrl: null,
    // Vocab state
    vocabTopic: 'all',
    vocabSearch: '',
    vocabSearchTimer: null,
    vocabPage: 1,
    vocabQuizActive: false,
    vocabQuizPool: [],
    vocabQuizAns: {},
    vocabQuizDone: false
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
    clearTimeout(el._ihT);
    el._ihT = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function stopSpeech() {
    ih.listenQueueToken++;
    ih.listenPlaying = false;
    ih.listenLineIdx = -1;
    try { window.speechSynthesis?.cancel(); } catch {}
  }

  function stopRecorder() {
    try {
      if (ih.mediaRecorder && ih.recording) ih.mediaRecorder.stop();
      if (ih.mediaStream) { ih.mediaStream.getTracks().forEach(t => t.stop()); ih.mediaStream = null; }
    } catch {}
    ih.recording = false;
  }

  function cleanup() {
    stopSpeech();
    stopRecorder();
    if (ih.readInterval) { clearInterval(ih.readInterval); ih.readInterval = null; }
    if (ih.writeInterval) { clearInterval(ih.writeInterval); ih.writeInterval = null; ih.writeRunning = false; }
    if (ih.speakInterval) { clearInterval(ih.speakInterval); ih.speakInterval = null; }
  }

  function pickEnglishVoice(accent = 'en-GB') {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    const pref = voices.find(v => v.lang?.toLowerCase().startsWith(accent.toLowerCase()));
    if (pref) return pref;
    return voices.find(v => /^en[-_]/i.test(v.lang || '')) || null;
  }

  function speakText(text, accent = 'en-GB', rate = 0.95) {
    if (!('speechSynthesis' in window)) { toast('এই ব্রাউজারে অডিও প্লেব্যাক সাপোর্ট নেই।'); return; }
    stopSpeech();
    const u = new SpeechSynthesisUtterance(String(text || ''));
    u.lang = accent;
    u.rate = rate;
    const v = pickEnglishVoice(accent);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  }

  function buildPagerHtml(page, totalPages, totalItems, startIdx, endIdx, prefix) {
    if (totalItems <= PAGE_SIZE) return '';
    const opts = [];
    for (let p = 1; p <= totalPages; p++) opts.push(`<option value="${p}" ${p === page ? 'selected' : ''}>পেজ ${p}</option>`);
    return `
      <div class="smart-pager-bar bn-text" data-pager-wrap="${prefix}">
        <button type="button" class="pager-btn" data-pager-prev="${prefix}" ${page <= 1 ? 'disabled' : ''}>← আগের ৩০টি</button>
        <div class="pager-center">
          <span class="pager-info">পেজ ${page} / ${totalPages} • শব্দ ${startIdx + 1}–${endIdx} / মোট ${totalItems}</span>
          <select class="pager-select" data-pager-jump="${prefix}">${opts.join('')}</select>
        </div>
        <button type="button" class="pager-btn" data-pager-next="${prefix}" ${page >= totalPages ? 'disabled' : ''}>পরের ৩০টি →</button>
      </div>
    `;
  }

  function getIeltsSummary() {
    const p = loadProgress();
    const seriesDone = Object.values(p).filter(x => x && (x.rDone || x.lDone)).length;
    return { seriesDone, vocabDone: loadVocabDone().size };
  }

  async function ensureSeriesLoaded() {
    if (ih.seriesData) return ih.seriesData;
    const res = await fetch(`./data/ielts/series-tests.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    ih.seriesData = await res.json();
    return ih.seriesData;
  }

  async function ensureVocabLoaded() {
    if (ih.vocabData) return ih.vocabData;
    const res = await fetch(`./data/ielts/vocab-master.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    ih.vocabData = await res.json();
    return ih.vocabData;
  }

  function getActiveSeries() {
    const list = ih.seriesData?.series || [];
    return list[ih.activeSeriesIdx] || list[0];
  }

  function renderSeriesPillsHtml(list) {
    return `
      <div class="topic-pills-row" style="margin-bottom:12px;">
        ${list.map((s, idx) => `
          <button type="button" class="topic-pill-btn ${idx === ih.activeSeriesIdx ? 'active' : ''}" data-isidx="${idx}">
            Series ${s.num} • ${esc(s.type === 'General Training' ? 'GT' : 'Academic')}
          </button>
        `).join('')}
      </div>
    `;
  }

  // ==================== TAB 1: SERIES HUB & BAND CALCULATOR ====================
  function renderSeriesTab(el) {
    const body = el.querySelector('#ihTabBody');
    const list = ih.seriesData?.series || [];
    const overall = calcOverallBand(ih.calcL, ih.calcR, ih.calcW, ih.calcS);

    body.innerHTML = `
      <!-- Official Band Calculator -->
      <div class="ielts-calc-box card-panel bn-text" style="margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <strong style="color:var(--navy);font-size:15px;">🧮 অফিশিয়াল IELTS Band Score Calculator</strong>
            <div class="small muted">IDP / British Council-এর আসল রাউন্ডিং নিয়ম (০.২৫ → ০.৫, ০.৭৫ → পরবর্তী পূর্ণ ব্যান্ড)</div>
          </div>
          <div class="ielts-overall-badge">Overall: <strong id="ihCalcOverall">${overall.toFixed(1)}</strong></div>
        </div>
        <div class="form-grid-4">
          ${[
            ['Listening', 'calcL', ih.calcL],
            ['Reading', 'calcR', ih.calcR],
            ['Writing', 'calcW', ih.calcW],
            ['Speaking', 'calcS', ih.calcS]
          ].map(([lbl, key, val]) => `
            <div>
              <label class="form-label">${lbl}</label>
              <select class="select-input ih-calc-sel" data-calckey="${key}">
                ${[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(v => `<option value="${v}" ${Number(val) === v ? 'selected' : ''}>Band ${v.toFixed(1)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 6 Full Practice Series Grid -->
      <div class="ielts-series-grid bn-text">
        ${list.map((s, idx) => {
          const sp = ih.progress[s.id] || {};
          return `
            <article class="ielts-series-card">
              <div class="row-gap" style="justify-content:space-between;gap:6px;">
                <span class="agency-sector-pill">${esc(s.type)}</span>
                <span class="ielts-band-pill">${esc(s.bandTarget)}</span>
              </div>
              <div class="ielts-series-title">${esc(s.title)}</div>
              <div class="ielts-skill-pills">
                <span class="${sp.rDone ? 'is-done' : ''}">📖 R (${s.reading.questions.length}Q)${sp.rBand ? ` • ${sp.rBand}` : ''}</span>
                <span class="${sp.lDone ? 'is-done' : ''}">🎧 L (${s.listening.questions.length}Q)${sp.lBand ? ` • ${sp.lBand}` : ''}</span>
                <span class="${sp.wDone ? 'is-done' : ''}">✍️ W (2 Tasks)</span>
                <span class="${sp.sDone ? 'is-done' : ''}">🎤 S (3 Parts)</span>
              </div>
              <div class="ielts-card-actions">
                <button type="button" class="btn btn-sm btn-primary" data-jump-skill="reading" data-isidx="${idx}">📖 Reading</button>
                <button type="button" class="btn btn-sm btn-outline" data-jump-skill="listening" data-isidx="${idx}">🎧 Listen</button>
                <button type="button" class="btn btn-sm btn-outline" data-jump-skill="writing" data-isidx="${idx}">✍️ Write</button>
                <button type="button" class="btn btn-sm btn-outline" data-jump-skill="speaking" data-isidx="${idx}">🎤 Speak</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('.ih-calc-sel').forEach(sel => {
      sel.addEventListener('change', (e) => {
        ih[sel.dataset.calckey] = Number(e.target.value);
        const o = calcOverallBand(ih.calcL, ih.calcR, ih.calcW, ih.calcS);
        const out = body.querySelector('#ihCalcOverall');
        if (out) out.textContent = o.toFixed(1);
      });
    });
    body.querySelectorAll('[data-jump-skill]').forEach(btn => {
      btn.addEventListener('click', () => {
        cleanup();
        ih.activeSeriesIdx = Number(btn.dataset.isidx);
        ih.activeTab = btn.dataset.jumpSkill;
        ih.readAns = {}; ih.readSubmitted = false;
        ih.listenAns = {}; ih.listenSubmitted = false; ih.listenShowTranscript = false;
        ih.writeAnalysis = null;
        render();
      });
    });
  }

  // ==================== TAB 2: READING LAB ====================
  function renderReadingTab(el) {
    const body = el.querySelector('#ihTabBody');
    const list = ih.seriesData?.series || [];
    const s = getActiveSeries();
    const rd = s.reading;
    const isExam = ih.readMode === 'exam';
    const reveal = !isExam || ih.readSubmitted;

    let scoreHtml = '';
    if (ih.readSubmitted) {
      let right = 0;
      rd.questions.forEach((q, i) => { if (ih.readAns[i] === q.ans) right++; });
      const scaled40 = Math.round((right / rd.questions.length) * 40);
      const band = rawToBand(scaled40, rd.type === 'General Training' ? 'gt-reading' : 'academic-reading');
      ih.progress[s.id] = { ...(ih.progress[s.id] || {}), rDone: true, rBand: band.toFixed(1) };
      saveProgress(ih.progress);
      scoreHtml = `
        <div class="score-banner bn-text" style="margin-bottom:14px;">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="growth-banner-pill">🏆 Estimated Band ${band.toFixed(1)}</span>
              <h3 style="margin:5px 0 0;color:#fff;">Reading Score: ${right} / ${rd.questions.length} (${Math.round((right / rd.questions.length) * 100)}%)</h3>
            </div>
            <button type="button" class="btn btn-sm btn-light-ghost" id="btnIhReadRetry">↻ আবার দিন</button>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      ${renderSeriesPillsHtml(list)}
      <div class="reader-toolbar" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${!isExam ? 'active' : ''}" id="btnIhReadStudy">📖 Study &amp; Evidence Mode</button>
          <button type="button" class="chip ${isExam ? 'active' : ''}" id="btnIhReadExam">⏱ Timed Exam (20m)</button>
        </div>
        ${isExam && !ih.readSubmitted ? `<div class="row-gap"><strong id="ihReadTimer">⏱ ${formatMMSS(ih.readTimerSec)}</strong><button type="button" class="btn btn-sm btn-primary" id="btnIhReadSubmit">✓ Submit Answers</button></div>` : ''}
      </div>

      ${scoreHtml}

      <div class="ielts-reading-split">
        <article class="ielts-passage-pane card-panel" id="ihPassageHlHost">
          <div id="chapterHlBarSlot"></div>
          <span class="agency-sector-pill">${esc(rd.type)}</span>
          <h3 style="margin:8px 0 2px;color:var(--navy);">${esc(rd.title)}</h3>
          <div class="small muted" style="margin-bottom:12px;">${esc(rd.subtitle)}</div>
          ${(rd.passage || []).map(p => `<p class="ielts-passage-p">${esc(p)}</p>`).join('')}
        </article>

        <div class="ielts-q-pane bn-text">
          ${rd.questions.map((q, i) => {
            const ch = ih.readAns[i];
            return `
              <div class="mcq-card">
                <div class="card-meta-top">
                  <span class="bcs-tag">Q${i + 1} • ${esc(q.type)}</span>
                </div>
                <div class="mcq-question">${esc(q.q)}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (reveal) {
                      if (oi === q.ans) cls += ' is-correct';
                      else if (ch === oi) cls += ' is-wrong';
                    } else if (ch === oi) cls += ' is-selected';
                    return `<button type="button" class="${cls}" data-ihrqi="${i}" data-ihroi="${oi}" ${reveal ? 'disabled' : ''}>${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}</button>`;
                  }).join('')}
                </div>
                ${reveal ? `<div class="mcq-exp"><strong>🔎 Evidence:</strong> <em>"${esc(q.evidence)}"</em><br/><strong>ব্যাখ্যা:</strong> ${esc(q.expBn)}</div>` : ''}
              </div>
            `;
          }).join('')}
          ${isExam && !ih.readSubmitted ? `<button type="button" class="btn btn-primary" id="btnIhReadSubmitBottom" style="width:100%;">✓ Submit &amp; Check Band Score →</button>` : ''}
        </div>
      </div>
    `;

    // Mount Reading Highlighter safely on passage
    const hlHost = body.querySelector('#ihPassageHlHost');
    if (hlHost && window.StudyHighlighter?.mountChapterHighlighter) {
      window.StudyHighlighter.mountChapterHighlighter(hlHost, {
        contextKey: `ielts:${s.id}:reading`,
        subjectId: '',
        subjectName: `IELTS S${s.num}`,
        topicIdx: 0,
        topicTitle: rd.title
      });
    }

    body.querySelectorAll('[data-isidx]').forEach(btn => btn.addEventListener('click', () => {
      cleanup(); ih.activeSeriesIdx = Number(btn.dataset.isidx); ih.readAns = {}; ih.readSubmitted = false; renderReadingTab(el);
    }));
    body.querySelector('#btnIhReadStudy')?.addEventListener('click', () => {
      if (ih.readInterval) clearInterval(ih.readInterval);
      ih.readMode = 'study'; ih.readSubmitted = false; renderReadingTab(el);
    });
    body.querySelector('#btnIhReadExam')?.addEventListener('click', () => {
      if (ih.readInterval) clearInterval(ih.readInterval);
      ih.readMode = 'exam'; ih.readAns = {}; ih.readSubmitted = false; ih.readTimerSec = 1200;
      ih.readInterval = setInterval(() => {
        ih.readTimerSec--;
        const t = body.querySelector('#ihReadTimer'); if (t) t.textContent = `⏱ ${formatMMSS(ih.readTimerSec)}`;
        if (ih.readTimerSec <= 0) { clearInterval(ih.readInterval); ih.readSubmitted = true; renderReadingTab(el); }
      }, 1000);
      renderReadingTab(el);
    });
    const submitRd = () => {
      if (ih.readInterval) clearInterval(ih.readInterval);
      ih.readSubmitted = true;
      window.BCSCloud?.awardXp?.(15, 'ielts_reading');
      renderReadingTab(el);
    };
    body.querySelector('#btnIhReadSubmit')?.addEventListener('click', submitRd);
    body.querySelector('#btnIhReadSubmitBottom')?.addEventListener('click', submitRd);
    body.querySelector('#btnIhReadRetry')?.addEventListener('click', () => { ih.readAns = {}; ih.readSubmitted = false; renderReadingTab(el); });
    body.querySelectorAll('[data-ihrqi]').forEach(btn => btn.addEventListener('click', () => {
      const qi = Number(btn.dataset.ihrqi), oi = Number(btn.dataset.ihroi);
      ih.readAns[qi] = oi;
      btn.closest('.mcq-options')?.querySelectorAll('.mcq-opt').forEach((ob, idx) => ob.classList.toggle('is-selected', idx === oi));
    }));
  }

  // ==================== TAB 3: LISTENING LAB (WEB SPEECH AUDIO PLAYER) ====================
  function playListeningScript(el, ls) {
    if (!('speechSynthesis' in window)) { toast('এই ব্রাউজারে অডিও সাপোর্ট নেই। Transcript পড়ে অনুশীলন করুন।'); return; }
    stopSpeech();
    const myTok = ++ih.listenQueueToken;
    ih.listenPlaying = true;
    const lines = ls.scriptLines || [];
    let idx = 0;

    const updateActiveLine = () => {
      el.querySelectorAll('.ielts-transcript-line').forEach((row, i) => row.classList.toggle('is-active', i === idx));
      const pBtn = el.querySelector('#btnIhListenPlay');
      if (pBtn) pBtn.textContent = ih.listenPlaying ? '⏹ Stop Audio' : '▶ Play Audio';
    };

    const next = () => {
      if (myTok !== ih.listenQueueToken || idx >= lines.length) {
        ih.listenPlaying = false;
        ih.listenLineIdx = -1;
        updateActiveLine();
        return;
      }
      ih.listenLineIdx = idx;
      updateActiveLine();
      const ln = lines[idx];
      const u = new SpeechSynthesisUtterance(ln.text);
      u.lang = ls.accent || 'en-GB';
      u.rate = ih.listenRate;
      // Slightly differentiate speakers via pitch
      u.pitch = idx % 2 === 0 ? 0.96 : 1.08;
      const v = pickEnglishVoice(ls.accent || 'en-GB');
      if (v) u.voice = v;
      u.onend = () => { idx++; setTimeout(next, 420); };
      u.onerror = () => { idx++; setTimeout(next, 200); };
      window.speechSynthesis.speak(u);
    };
    next();
  }

  function renderListeningTab(el) {
    const body = el.querySelector('#ihTabBody');
    const list = ih.seriesData?.series || [];
    const s = getActiveSeries();
    const ls = s.listening;
    const reveal = ih.listenSubmitted;

    let scoreHtml = '';
    if (ih.listenSubmitted) {
      let right = 0;
      ls.questions.forEach((q, i) => { if (ih.listenAns[i] === q.ans) right++; });
      const scaled40 = Math.round((right / ls.questions.length) * 40);
      const band = rawToBand(scaled40, 'listening');
      ih.progress[s.id] = { ...(ih.progress[s.id] || {}), lDone: true, lBand: band.toFixed(1) };
      saveProgress(ih.progress);
      scoreHtml = `
        <div class="score-banner bn-text" style="margin-bottom:14px;">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="growth-banner-pill">🎧 Estimated Band ${band.toFixed(1)}</span>
              <h3 style="margin:5px 0 0;color:#fff;">Listening Score: ${right} / ${ls.questions.length}</h3>
            </div>
            <button type="button" class="btn btn-sm btn-light-ghost" id="btnIhListenRetry">↻ আবার দিন</button>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      ${renderSeriesPillsHtml(list)}
      <div class="ielts-audio-bar card-panel bn-text" style="margin-bottom:14px;">
        <div>
          <span class="agency-sector-pill">${esc(ls.section)} • ${esc(ls.accent === 'en-GB' ? '🇬🇧 British' : '🇺🇸 American')}</span>
          <h3 style="margin:6px 0 2px;color:var(--navy);">${esc(ls.title)}</h3>
          <div class="small muted">${esc(ls.context)}</div>
        </div>
        <div class="row-gap" style="flex-wrap:wrap;gap:8px;margin-top:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btnIhListenPlay">${ih.listenPlaying ? '⏹ Stop Audio' : '▶ Play Audio'}</button>
          <select id="ihListenRate" class="pager-select">
            <option value="0.82" ${ih.listenRate === 0.82 ? 'selected' : ''}>0.82× (Slow)</option>
            <option value="0.95" ${ih.listenRate === 0.95 ? 'selected' : ''}>0.95× (Exam)</option>
            <option value="1.1" ${ih.listenRate === 1.1 ? 'selected' : ''}>1.10× (Fast)</option>
          </select>
          <button type="button" class="btn btn-outline btn-sm" id="btnIhToggleTranscript">${ih.listenShowTranscript ? '🙈 Transcript লুকান' : '👁 Transcript দেখুন'}</button>
          ${!reveal ? `<button type="button" class="btn btn-primary btn-sm" id="btnIhListenSubmit" style="margin-left:auto;">✓ Check Answers</button>` : ''}
        </div>

        ${ih.listenShowTranscript ? `
          <div class="ielts-transcript-box">
            ${(ls.scriptLines || []).map((ln, i) => `
              <div class="ielts-transcript-line ${ih.listenLineIdx === i ? 'is-active' : ''}">
                <strong>${esc(ln.speaker)}:</strong> ${esc(ln.text)}
              </div>
            `).join('')}
          </div>
        ` : `<div class="small muted" style="margin-top:8px;">🎧 আসল পরীক্ষার মতো ট্রান্সক্রিপ্ট লুকানো আছে — আগে অডিও শুনে উত্তর দিন!</div>`}
      </div>

      ${scoreHtml}

      <div class="bn-text">
        ${ls.questions.map((q, i) => {
          const ch = ih.listenAns[i];
          return `
            <div class="mcq-card">
              <div class="card-meta-top"><span class="bcs-tag">Q${i + 1} • Listening</span></div>
              <div class="mcq-question">${esc(q.q)}</div>
              <div class="mcq-options">
                ${q.options.map((opt, oi) => {
                  let cls = 'mcq-opt';
                  if (reveal) {
                    if (oi === q.ans) cls += ' is-correct';
                    else if (ch === oi) cls += ' is-wrong';
                  } else if (ch === oi) cls += ' is-selected';
                  return `<button type="button" class="${cls}" data-ihlqi="${i}" data-ihloi="${oi}" ${reveal ? 'disabled' : ''}>${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}</button>`;
                }).join('')}
              </div>
              ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${esc(q.expBn)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-isidx]').forEach(btn => btn.addEventListener('click', () => {
      cleanup(); ih.activeSeriesIdx = Number(btn.dataset.isidx); ih.listenAns = {}; ih.listenSubmitted = false; ih.listenShowTranscript = false; renderListeningTab(el);
    }));
    body.querySelector('#btnIhListenPlay')?.addEventListener('click', () => {
      if (ih.listenPlaying) { stopSpeech(); body.querySelector('#btnIhListenPlay').textContent = '▶ Play Audio'; }
      else playListeningScript(el, ls);
    });
    body.querySelector('#ihListenRate')?.addEventListener('change', (e) => { ih.listenRate = Number(e.target.value); });
    body.querySelector('#btnIhToggleTranscript')?.addEventListener('click', () => { ih.listenShowTranscript = !ih.listenShowTranscript; renderListeningTab(el); });
    body.querySelector('#btnIhListenSubmit')?.addEventListener('click', () => {
      stopSpeech(); ih.listenSubmitted = true; ih.listenShowTranscript = true;
      window.BCSCloud?.awardXp?.(15, 'ielts_listening');
      renderListeningTab(el);
    });
    body.querySelector('#btnIhListenRetry')?.addEventListener('click', () => {
      ih.listenAns = {}; ih.listenSubmitted = false; ih.listenShowTranscript = false; renderListeningTab(el);
    });
    body.querySelectorAll('[data-ihlqi]').forEach(btn => btn.addEventListener('click', () => {
      const qi = Number(btn.dataset.ihlqi), oi = Number(btn.dataset.ihloi);
      ih.listenAns[qi] = oi;
      btn.closest('.mcq-options')?.querySelectorAll('.mcq-opt').forEach((ob, idx) => ob.classList.toggle('is-selected', idx === oi));
    }));
  }

  // ==================== TAB 4: WRITING STUDIO ====================
  function renderWritingTab(el) {
    const body = el.querySelector('#ihTabBody');
    const list = ih.seriesData?.series || [];
    const s = getActiveSeries();
    const task = s.writing[ih.writeTask];
    const draftKey = `${s.id}:${ih.writeTask}`;
    const draft = ih.writeDrafts[draftKey] || '';
    const wc = draft.trim() ? draft.trim().split(/\s+/).filter(Boolean).length : 0;

    body.innerHTML = `
      ${renderSeriesPillsHtml(list)}
      <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${ih.writeTask === 'task1' ? 'active' : ''}" data-ihwt="task1">📊 Task 1 (${s.writing.task1.minWords}+ words • 20m)</button>
          <button type="button" class="chip ${ih.writeTask === 'task2' ? 'active' : ''}" data-ihwt="task2">📝 Task 2 (${s.writing.task2.minWords}+ words • 40m)</button>
        </div>
        <div class="row-gap" style="gap:6px;">
          <strong id="ihWriteTimer">⏱ ${formatMMSS(ih.writeTimerSec)}</strong>
          <button type="button" class="btn btn-sm btn-outline" id="btnIhWriteTimerToggle">${ih.writeRunning ? '⏸ Pause' : '▶ Start Timer'}</button>
        </div>
      </div>

      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <span class="agency-sector-pill">${esc(task.type)}</span>
        <p style="font-size:15px;font-weight:700;color:var(--navy);margin:10px 0 8px;line-height:1.6;">${esc(task.prompt)}</p>
        <div class="small muted"><strong>Key Checklist:</strong> ${(task.keyPoints || []).map(esc).join(' • ')}</div>
      </div>

      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <div class="row-gap" style="justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
          <span class="ielts-word-pill ${wc >= task.minWords ? 'is-ok' : ''}" id="ihWordPill">📝 Words: ${wc} / ${task.minWords}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btnIhAnalyzeEssay">📊 Analyze My Essay (Instant Rubric)</button>
        </div>
        <textarea id="ihWriteArea" class="ielts-writing-editor" rows="10" placeholder="এখানে আপনার IELTS Essay / Report ইংরেজিতে লিখুন...">${esc(draft)}</textarea>

        ${ih.writeAnalysis ? `
          <div class="ielts-rubric-box">
            <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <strong>📊 Instant Writing Readiness Estimate</strong>
              <span class="ielts-overall-badge">Est. Band: <strong>${ih.writeAnalysis.overall.toFixed(1)}</strong></span>
            </div>
            <div class="ielts-rubric-grid">
              <div><span>Task Response</span><strong>${ih.writeAnalysis.tr.toFixed(1)}</strong><small>${ih.writeAnalysis.wordCount}w • ${ih.writeAnalysis.paras} para</small></div>
              <div><span>Coherence</span><strong>${ih.writeAnalysis.cc.toFixed(1)}</strong><small>${ih.writeAnalysis.linkerHits} linkers</small></div>
              <div><span>Lexical</span><strong>${ih.writeAnalysis.lr.toFixed(1)}</strong><small>${ih.writeAnalysis.longRatio}% academic</small></div>
              <div><span>Grammar</span><strong>${ih.writeAnalysis.gr.toFixed(1)}</strong><small>${ih.writeAnalysis.complexHits} complex</small></div>
            </div>
            <ul class="tb-bullets small" style="margin:8px 0 0;">
              ${ih.writeAnalysis.tips.map(t => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>

      <details class="card-panel bn-text">
        <summary style="cursor:pointer;font-weight:800;color:var(--primary);">🏆 Show / Hide Band 8.5 Model Answer</summary>
        <div style="margin-top:12px;white-space:pre-line;line-height:1.8;font-family:'Source Serif 4', Georgia, serif;font-size:15.5px;">${esc(task.modelAnswer)}</div>
        <div class="info-callout small" style="margin-top:12px;">✨ ${esc(task.bandNotes)}</div>
      </details>
    `;

    body.querySelectorAll('[data-isidx]').forEach(btn => btn.addEventListener('click', () => {
      cleanup(); ih.activeSeriesIdx = Number(btn.dataset.isidx); ih.writeAnalysis = null;
      ih.writeTimerSec = s.writing[ih.writeTask].timeMin * 60; renderWritingTab(el);
    }));
    body.querySelectorAll('[data-ihwt]').forEach(btn => btn.addEventListener('click', () => {
      if (ih.writeInterval) clearInterval(ih.writeInterval);
      ih.writeRunning = false;
      ih.writeTask = btn.dataset.ihwt;
      ih.writeAnalysis = null;
      ih.writeTimerSec = s.writing[ih.writeTask].timeMin * 60;
      renderWritingTab(el);
    }));
    body.querySelector('#btnIhWriteTimerToggle')?.addEventListener('click', () => {
      if (ih.writeRunning) {
        clearInterval(ih.writeInterval); ih.writeInterval = null; ih.writeRunning = false;
      } else {
        ih.writeRunning = true;
        ih.writeInterval = setInterval(() => {
          ih.writeTimerSec--;
          const t = body.querySelector('#ihWriteTimer'); if (t) t.textContent = `⏱ ${formatMMSS(ih.writeTimerSec)}`;
          if (ih.writeTimerSec <= 0) { clearInterval(ih.writeInterval); ih.writeRunning = false; toast('⏰ Writing সময় শেষ!'); }
        }, 1000);
      }
      renderWritingTab(el);
    });
    const ta = body.querySelector('#ihWriteArea');
    ta?.addEventListener('input', () => {
      ih.writeDrafts[draftKey] = ta.value;
      const n = ta.value.trim() ? ta.value.trim().split(/\s+/).filter(Boolean).length : 0;
      const pill = body.querySelector('#ihWordPill');
      if (pill) {
        pill.textContent = `📝 Words: ${n} / ${task.minWords}`;
        pill.classList.toggle('is-ok', n >= task.minWords);
      }
    });
    body.querySelector('#btnIhAnalyzeEssay')?.addEventListener('click', () => {
      ih.writeAnalysis = analyzeEssay(ih.writeDrafts[draftKey] || '', task.minWords);
      ih.progress[s.id] = { ...(ih.progress[s.id] || {}), wDone: true };
      saveProgress(ih.progress);
      window.BCSCloud?.awardXp?.(15, 'ielts_writing');
      renderWritingTab(el);
    });
  }

  // ==================== TAB 5: SPEAKING / VIVA FACE SIMULATOR ====================
  function renderSpeakingTab(el) {
    const body = el.querySelector('#ihTabBody');
    const list = ih.seriesData?.series || [];
    const s = getActiveSeries();
    const sp = s.speaking;

    const startSpeakTimer = (sec, label) => {
      if (ih.speakInterval) clearInterval(ih.speakInterval);
      ih.speakTimerSec = sec;
      ih.speakTimerLbl = label;
      const upd = () => {
        const d = body.querySelector('#ihSpeakTimerDisp');
        if (d) d.textContent = `${ih.speakTimerLbl}: ${formatMMSS(ih.speakTimerSec)}`;
      };
      upd();
      ih.speakInterval = setInterval(() => {
        ih.speakTimerSec--;
        upd();
        if (ih.speakTimerSec <= 0) { clearInterval(ih.speakInterval); ih.speakInterval = null; toast(`⏰ ${label} শেষ!`); }
      }, 1000);
    };

    let partHtml = '';
    if (ih.speakPart === 'part2') {
      const p2 = sp.part2;
      partHtml = `
        <div class="ielts-cue-card bn-text">
          <div class="small muted" style="text-transform:uppercase;font-weight:800;letter-spacing:0.5px;">IELTS Speaking • Part 2 Cue Card</div>
          <h3 style="margin:8px 0 10px;color:var(--navy);">${esc(p2.cueTitle)}</h3>
          <div class="small" style="font-weight:700;margin-bottom:6px;">You should say:</div>
          <ul class="tb-bullets">${(p2.bullets || []).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          <div class="row-gap" style="flex-wrap:wrap;gap:8px;margin-top:14px;">
            <button type="button" class="btn btn-outline btn-sm" id="btnIhSpeakListenCue">🔊 Examiner Voice</button>
            <button type="button" class="btn btn-outline btn-sm" id="btnIhPrep1m">⏱ 1-Min Prep</button>
            <button type="button" class="btn btn-primary btn-sm" id="btnIhTalk2m">🎤 2-Min Speak</button>
            <strong id="ihSpeakTimerDisp" style="color:var(--primary);">${ih.speakTimerSec > 0 ? `${esc(ih.speakTimerLbl)}: ${formatMMSS(ih.speakTimerSec)}` : ''}</strong>
          </div>
        </div>

        <div class="ielts-rec-bar card-panel bn-text" style="margin:12px 0;">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <strong>🎙️ নিজের কণ্ঠ রেকর্ড করে শুনুন (১০০% প্রাইভেট)</strong>
              <div class="small muted">রেকর্ডিং শুধু আপনার ব্রাউজারেই থাকবে — কোনো সার্ভারে যায় না!</div>
            </div>
            <button type="button" class="btn btn-sm ${ih.recording ? 'btn-primary' : 'btn-outline'}" id="btnIhToggleRec">${ih.recording ? '⏹ Stop Recording' : '🎙️ Record Answer'}</button>
          </div>
          ${ih.recordedUrl ? `<audio controls src="${ih.recordedUrl}" style="width:100%;margin-top:10px;"></audio>` : ''}
        </div>

        <details class="card-panel bn-text">
          <summary style="cursor:pointer;font-weight:800;color:var(--primary);">🏆 Show / Hide Band 8.5 Sample Answer</summary>
          <p style="margin:10px 0;line-height:1.75;font-family:'Source Serif 4', Georgia, serif;font-size:15.5px;">${esc(p2.model)}</p>
          <div class="row-gap" style="flex-wrap:wrap;gap:6px;">
            ${(p2.vocab || []).map(v => `<span class="ielts-band-pill">✨ ${esc(v)}</span>`).join('')}
          </div>
        </details>
      `;
    } else {
      const items = ih.speakPart === 'part1' ? sp.part1 : sp.part3;
      partHtml = items.map((item, i) => `
        <div class="card-panel bn-text" style="margin-bottom:10px;">
          <div class="row-gap" style="justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong style="color:var(--navy);font-size:15px;">Q${i + 1}. ${esc(item.q)}</strong>
            <button type="button" class="btn btn-sm btn-outline btn-ih-speak-q" data-qtext="${esc(item.q)}">🔊 Listen</button>
          </div>
          <details style="margin-top:8px;">
            <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--primary);">👁 Band 8.5 Model Answer</summary>
            <p style="margin:8px 0;line-height:1.7;font-family:'Source Serif 4', Georgia, serif;">${esc(item.model)}</p>
            <div class="row-gap" style="flex-wrap:wrap;gap:5px;">
              ${(item.vocab || []).map(v => `<span class="ielts-band-pill">✨ ${esc(v)}</span>`).join('')}
            </div>
          </details>
        </div>
      `).join('');
    }

    body.innerHTML = `
      ${renderSeriesPillsHtml(list)}
      <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${ih.speakPart === 'part1' ? 'active' : ''}" data-ihsp="part1">Part 1: Interview</button>
          <button type="button" class="chip ${ih.speakPart === 'part2' ? 'active' : ''}" data-ihsp="part2">Part 2: Cue Card</button>
          <button type="button" class="chip ${ih.speakPart === 'part3' ? 'active' : ''}" data-ihsp="part3">Part 3: Discussion</button>
        </div>
        <span class="bcs-tag">Topic: ${esc(sp.topic)}</span>
      </div>
      ${partHtml}
    `;

    body.querySelectorAll('[data-isidx]').forEach(btn => btn.addEventListener('click', () => {
      cleanup(); ih.activeSeriesIdx = Number(btn.dataset.isidx); renderSpeakingTab(el);
    }));
    body.querySelectorAll('[data-ihsp]').forEach(btn => btn.addEventListener('click', () => {
      ih.speakPart = btn.dataset.ihsp; renderSpeakingTab(el);
    }));
    body.querySelectorAll('.btn-ih-speak-q').forEach(btn => btn.addEventListener('click', () => speakText(btn.dataset.qtext, 'en-GB', 0.94)));
    body.querySelector('#btnIhSpeakListenCue')?.addEventListener('click', () => speakText(`${sp.part2.cueTitle}. You should say: ${sp.part2.bullets.join('. ')}`, 'en-GB', 0.92));
    body.querySelector('#btnIhPrep1m')?.addEventListener('click', () => startSpeakTimer(60, 'Prep'));
    body.querySelector('#btnIhTalk2m')?.addEventListener('click', () => {
      ih.progress[s.id] = { ...(ih.progress[s.id] || {}), sDone: true };
      saveProgress(ih.progress);
      startSpeakTimer(120, 'Speaking');
    });
    body.querySelector('#btnIhToggleRec')?.addEventListener('click', async () => {
      if (ih.recording) {
        stopRecorder();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        toast('এই ব্রাউজার বা ডিভাইসে মাইক্রোফোন রেকর্ডিং সাপোর্ট নেই।');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        ih.mediaStream = stream;
        ih.audioChunks = [];
        const mr = new MediaRecorder(stream);
        ih.mediaRecorder = mr;
        mr.ondataavailable = (ev) => { if (ev.data.size > 0) ih.audioChunks.push(ev.data); };
        mr.onstop = () => {
          const blob = new Blob(ih.audioChunks, { type: 'audio/webm' });
          if (ih.recordedUrl) URL.revokeObjectURL(ih.recordedUrl);
          ih.recordedUrl = URL.createObjectURL(blob);
          ih.recording = false;
          ih.progress[s.id] = { ...(ih.progress[s.id] || {}), sDone: true };
          saveProgress(ih.progress);
          renderSpeakingTab(el);
        };
        mr.start();
        ih.recording = true;
        renderSpeakingTab(el);
      } catch {
        toast('মাইক্রোফোন পারমিশন পাওয়া যায়নি। ব্রাউজার সেটিংস থেকে Allow দিন।');
      }
    });
  }

  // ==================== TAB 6: BAND 9 VOCABULARY (300+ WORDS + QUIZ) ====================
  function renderVocabListHost(el) {
    const host = el.querySelector('#ihVocabHost');
    if (!host || !ih.vocabData) return;
    const all = ih.vocabData.vocab || [];
    const ql = String(ih.vocabSearch || '').toLowerCase().trim();
    const filtered = all.filter(v => {
      if (ih.vocabTopic !== 'all' && v.topic !== ih.vocabTopic) return false;
      if (ql && !`${v.word} ${v.bn} ${v.en} ${v.collocation} ${(v.synonyms || []).join(' ')}`.toLowerCase().includes(ql)) return false;
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    ih.vocabPage = Math.min(Math.max(1, ih.vocabPage || 1), totalPages);
    const startIdx = (ih.vocabPage - 1) * PAGE_SIZE;
    const endIdx = Math.min(filtered.length, startIdx + PAGE_SIZE);
    const slice = filtered.slice(startIdx, endIdx);
    const pagerHtml = buildPagerHtml(ih.vocabPage, totalPages, filtered.length, startIdx, endIdx, 'ihv');

    host.innerHTML = `
      ${pagerHtml}
      <div class="ielts-vocab-grid bn-text">
        ${slice.map(v => {
          const done = ih.vocabDone.has(v.word);
          return `
            <article class="ielts-vocab-card ${done ? 'is-done' : ''}">
              <div class="row-gap" style="justify-content:space-between;gap:6px;">
                <span class="ielts-band-pill">Band ${esc(v.band)}</span>
                <div class="row-gap" style="gap:5px;">
                  <button type="button" class="btn btn-sm btn-outline btn-ih-pron" data-w="${esc(v.word)}" title="Listen">🔊</button>
                  <button type="button" class="btn btn-sm ${done ? 'btn-primary' : 'btn-outline'} btn-ih-vdone" data-w="${esc(v.word)}">${done ? '✓' : '○'}</button>
                </div>
              </div>
              <div class="ielts-vw">${esc(v.word)} <span class="small muted">(${esc(v.pos)})</span></div>
              <div class="small muted">${esc(v.ipa)}</div>
              <div class="ielts-vbn">${esc(v.bn)}</div>
              <div class="small">${esc(v.en)}</div>
              <div class="small" style="margin-top:4px;"><strong>Collocation:</strong> <em>${esc(v.collocation)}</em></div>
              <div class="small muted" style="margin-top:2px;">“${esc(v.example)}”</div>
              <div class="small" style="margin-top:4px;"><strong>Syn:</strong> ${(v.synonyms || []).map(esc).join(', ')}</div>
            </article>
          `;
        }).join('')}
      </div>
      ${pagerHtml}
    `;

    const scrollHost = () => host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    host.querySelectorAll('[data-pager-prev="ihv"]').forEach(b => b.addEventListener('click', () => { if (ih.vocabPage > 1) { ih.vocabPage--; renderVocabListHost(el); scrollHost(); } }));
    host.querySelectorAll('[data-pager-next="ihv"]').forEach(b => b.addEventListener('click', () => { ih.vocabPage++; renderVocabListHost(el); scrollHost(); }));
    host.querySelectorAll('[data-pager-jump="ihv"]').forEach(sel => sel.addEventListener('change', (e) => { ih.vocabPage = Number(e.target.value) || 1; renderVocabListHost(el); scrollHost(); }));
    host.querySelectorAll('.btn-ih-pron').forEach(b => b.addEventListener('click', () => speakText(b.dataset.w, 'en-GB', 0.9)));
    host.querySelectorAll('.btn-ih-vdone').forEach(b => b.addEventListener('click', () => {
      const w = b.dataset.w;
      if (ih.vocabDone.has(w)) ih.vocabDone.delete(w);
      else { ih.vocabDone.add(w); window.BCSCloud?.awardXp?.(2, 'ielts_vocab'); }
      saveVocabDone(ih.vocabDone);
      renderVocabListHost(el);
    }));
  }

  function renderVocabTab(el) {
    const body = el.querySelector('#ihTabBody');
    const topics = ih.vocabData?.topics || [];
    const total = ih.vocabData?.vocab?.length || 0;

    if (ih.vocabQuizActive) {
      const qs = ih.vocabQuizPool;
      let right = 0;
      if (ih.vocabQuizDone) qs.forEach((q, i) => { if (ih.vocabQuizAns[i] === q.ans) right++; });
      body.innerHTML = `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:12px;">
          <button type="button" class="btn btn-outline btn-sm" id="btnIhExitQuiz">← Back to Vocabulary</button>
          ${!ih.vocabQuizDone ? `<button type="button" class="btn btn-primary btn-sm" id="btnIhSubmitQuiz">✓ Submit Quiz</button>` : `<span class="pdf-ok-pill">🏆 Score: ${right} / ${qs.length}</span>`}
        </div>
        <div class="bn-text">
          ${qs.map((q, i) => {
            const ch = ih.vocabQuizAns[i];
            return `
              <div class="mcq-card">
                <div class="mcq-question">Q${i + 1}. What is the meaning of <strong>"${esc(q.word)}"</strong> (${esc(q.pos)})?</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (ih.vocabQuizDone) {
                      if (oi === q.ans) cls += ' is-correct';
                      else if (ch === oi) cls += ' is-wrong';
                    } else if (ch === oi) cls += ' is-selected';
                    return `<button type="button" class="${cls}" data-ihvq="${i}" data-ihvo="${oi}" ${ih.vocabQuizDone ? 'disabled' : ''}>${esc(opt)}</button>`;
                  }).join('')}
                </div>
                ${ih.vocabQuizDone ? `<div class="mcq-exp"><strong>Collocation:</strong> ${esc(q.collocation)} • <em>${esc(q.example)}</em></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
      body.querySelector('#btnIhExitQuiz')?.addEventListener('click', () => { ih.vocabQuizActive = false; renderVocabTab(el); });
      body.querySelector('#btnIhSubmitQuiz')?.addEventListener('click', () => {
        ih.vocabQuizDone = true;
        window.BCSCloud?.awardXp?.(12, 'ielts_vocab_quiz');
        renderVocabTab(el);
      });
      body.querySelectorAll('[data-ihvq]').forEach(b => b.addEventListener('click', () => {
        const qi = Number(b.dataset.ihvq), oi = Number(b.dataset.ihvo);
        ih.vocabQuizAns[qi] = oi;
        b.closest('.mcq-options')?.querySelectorAll('.mcq-opt').forEach((ob, idx) => ob.classList.toggle('is-selected', idx === oi));
      }));
      return;
    }

    body.innerHTML = `
      <div class="reader-toolbar" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div class="row-gap" style="flex-wrap:wrap;gap:6px;">
          <span class="pdf-ok-pill">✅ Mastered: ${ih.vocabDone.size} / ${total}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btnIhStartVocabQuiz">🎯 Quick Vocab Quiz (10 Q)</button>
        </div>
        <input type="text" id="ieltsVocabSearch" class="text-input" style="max-width:250px;" value="${esc(ih.vocabSearch)}" placeholder="Search word / meaning..." />
      </div>

      <div class="chip-group" style="margin-bottom:12px;">
        <button type="button" class="chip ${ih.vocabTopic === 'all' ? 'active' : ''}" data-ihvt="all">সব (${total})</button>
        ${topics.map(t => `<button type="button" class="chip ${ih.vocabTopic === t ? 'active' : ''}" data-ihvt="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>

      <div id="ihVocabHost"></div>
    `;

    body.querySelectorAll('[data-ihvt]').forEach(b => b.addEventListener('click', () => {
      ih.vocabTopic = b.dataset.ihvt;
      ih.vocabPage = 1;
      body.querySelectorAll('[data-ihvt]').forEach(x => x.classList.toggle('active', x.dataset.ihvt === ih.vocabTopic));
      renderVocabListHost(el);
    }));
    body.querySelector('#ieltsVocabSearch')?.addEventListener('input', (e) => {
      clearTimeout(ih.vocabSearchTimer);
      const val = e.target.value;
      ih.vocabSearchTimer = setTimeout(() => { ih.vocabSearch = val; ih.vocabPage = 1; renderVocabListHost(el); }, 180);
    });
    body.querySelector('#btnIhStartVocabQuiz')?.addEventListener('click', () => {
      const pool = [...(ih.vocabData.vocab || [])].sort(() => Math.random() - 0.5);
      const picked = pool.slice(0, 10);
      ih.vocabQuizPool = picked.map(item => {
        const dist = pool.filter(x => x.word !== item.word).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x.bn);
        const opts = [item.bn, ...dist].sort(() => Math.random() - 0.5);
        return { word: item.word, pos: item.pos, collocation: item.collocation, example: item.example, options: opts, ans: opts.indexOf(item.bn) };
      });
      ih.vocabQuizAns = {};
      ih.vocabQuizDone = false;
      ih.vocabQuizActive = true;
      renderVocabTab(el);
    });
    renderVocabListHost(el);
  }

  // ==================== MAIN RENDER ====================
  async function render() {
    const el = document.getElementById('ieltsHubContainer');
    if (!el) return;
    if (!ih.seriesData) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🌍 IELTS Complete Hub লোড হচ্ছে...</span></div>`;
      await ensureSeriesLoaded();
    }

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="growth-banner-pill">🌍 Phase 6 • Band 7.0–9.0 Complete Prep</span>
            <h2 style="margin:6px 0 4px;">IELTS Complete Hub (Academic &amp; GT)</h2>
            <p style="margin:0;"><strong>৬টি সম্পূর্ণ অরিজিনাল সিরিজ</strong> — Reading (Highlighter সহ), Listening Audio Player, Writing Studio (Instant Rubric Analyzer), Speaking/Viva Cue Card + Voice Recorder, <strong>৩২৬টি Band-9 Vocab</strong> ও Official Band Calculator!</p>
          </div>
          <div class="mistake-hero-stat">
            <span>মোট কন্টেন্ট</span>
            <strong>6 Series • 326 W</strong>
          </div>
        </div>
      </div>

      <div class="study-tabs" style="margin-bottom:14px;">
        <button type="button" class="study-tab ${ih.activeTab === 'series' ? 'active' : ''}" data-ihtab="series">📚 ৬টি সিরিজ ও Calculator</button>
        <button type="button" class="study-tab ${ih.activeTab === 'reading' ? 'active' : ''}" data-ihtab="reading">📖 Reading</button>
        <button type="button" class="study-tab ${ih.activeTab === 'listening' ? 'active' : ''}" data-ihtab="listening">🎧 Listening</button>
        <button type="button" class="study-tab ${ih.activeTab === 'writing' ? 'active' : ''}" data-ihtab="writing">✍️ Writing</button>
        <button type="button" class="study-tab ${ih.activeTab === 'speaking' ? 'active' : ''}" data-ihtab="speaking">🎤 Speaking / Viva</button>
        <button type="button" class="study-tab ${ih.activeTab === 'vocab' ? 'active' : ''}" data-ihtab="vocab">💎 Band-9 Vocab (326)</button>
      </div>

      <div id="ihTabBody"></div>
    `;

    el.querySelectorAll('[data-ihtab]').forEach(btn => btn.addEventListener('click', () => {
      cleanup();
      ih.activeTab = btn.dataset.ihtab;
      ih.vocabQuizActive = false;
      render();
    }));

    if (ih.activeTab === 'series') renderSeriesTab(el);
    else if (ih.activeTab === 'reading') renderReadingTab(el);
    else if (ih.activeTab === 'listening') renderListeningTab(el);
    else if (ih.activeTab === 'writing') renderWritingTab(el);
    else if (ih.activeTab === 'speaking') renderSpeakingTab(el);
    else {
      const b = el.querySelector('#ihTabBody');
      if (!ih.vocabData && b) b.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>💎 ৩০০টি Band-9 Vocabulary লোড হচ্ছে...</span></div>`;
      await ensureVocabLoaded();
      renderVocabTab(el);
    }
  }

  function restoreFromHistory() {
    cleanup();
    render();
  }

  window.IeltsHub = {
    render,
    restoreFromHistory,
    cleanup,
    getIeltsSummary,
    _test: { calcOverallBand, rawToBand, analyzeEssay }
  };
})();
