/* অধ্যবসায় — Phase 3A: MSc / MBA Admission & Higher-Study Question Bank Hub
 * 6 University Tracks: BUET IICT MSc, DU EMBA, DU IIT/ICT, DU InfoSec, MIST/BUP, JU MSc CSE
 * Features:
 *  - Admission Blueprint, Eligibility, Syllabus, Ref Books & Winning Tips
 *  - 3-Mode Specialized MCQ Bank (Read / নিজে যাচাই / Live OMR Exam + Pre-Submit Confirmation + Confidence)
 *  - Written & Analytical Solutions with MathRender + 🖍️ Reading Highlighter
 *  - Mega Model Test Builder (1,000+ merged MCQs from track + linked Subject Care books)
 *  - 🎧 Audio Revision Podcast button + 100% 📖 বইয়ের উৎস slide-over drawer
 */
(function () {
  'use strict';

  const ASSET_VER = '20261229v69';

  const hs = {
    index: null,
    tracksCache: {},
    megaPoolsCache: {},
    activeTrackId: null,
    activeTab: 'guide', // 'guide' | 'mcq' | 'written' | 'mega'
    mcqSource: 'special', // 'special' | 'unified'
    mcqPage: 1,
    mcqPageSize: 30,
    omrReviewPage: 1,
    searchTimer: null,
    sectionFilter: 'all',
    search: '',
    mcqMode: 'read', // 'read' | 'self' | 'omr'
    selfAnswers: {},
    omrAnswers: {},
    omrSubmitted: false,
    omrViewStyle: 'cards', // 'cards' | 'sheet'
    strictOmrLock: false,
    omrTimerSec: 0,
    omrInterval: null,
    omrStartTs: 0,
    omrConfidence: null,
    omrPool: [],
    omrTitle: '',
    omrIsMega: false,
    megaCount: 40,
    megaNeg: 0.25,
    megaTimeMin: 40
  };

  function buildPagerHtml(page, totalPages, totalItems, startIdx, endIdx, prefix) {
    if (totalItems <= 30) return '';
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
    clearTimeout(el._hsToastT);
    el._hsToastT = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (hs.omrInterval) {
      clearInterval(hs.omrInterval);
      hs.omrInterval = null;
    }
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  async function ensureIndex() {
    if (hs.index) return hs.index;
    const res = await fetch(`/data/higher-study/index.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    hs.index = await res.json();
    return hs.index;
  }

  async function loadTrack(trackId) {
    if (hs.tracksCache[trackId]) return hs.tracksCache[trackId];
    const idx = await ensureIndex();
    const meta = (idx.tracks || []).find(t => t.id === trackId);
    if (!meta) return null;
    const res = await fetch(`/data/higher-study/${meta.file}?v=${ASSET_VER}`, { cache: 'no-cache' });
    const data = await res.json();
    hs.tracksCache[trackId] = data;
    return data;
  }

  async function loadMegaPool(track) {
    if (hs.megaPoolsCache[track.id]) return hs.megaPoolsCache[track.id];
    const seen = new Set();
    const pool = [];
    const normKey = (q) => String(q || '').toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 140);

    (track.mcqs || []).forEach(m => {
      const k = normKey(m.q);
      if (k && !seen.has(k)) {
        seen.add(k);
        pool.push({ ...m, subjectName: m.section || track.shortName });
      }
    });

    const sids = Array.isArray(track.megaSources) ? track.megaSources : [];
    await Promise.all(sids.map(async (sid) => {
      try {
        const res = await fetch(`/data/study/mcqs/${sid}.json?v=${ASSET_VER}`);
        if (!res.ok) return;
        const data = await res.json();
        const shortName = String(data.name || sid).split('(')[0].trim();
        (data.topics || []).forEach((t, arrIdx) => {
          const tidx = typeof t.tidx === 'number' ? t.tidx : arrIdx;
          (t.mcqs || []).forEach(m => {
            const k = normKey(m.q);
            if (k && !seen.has(k)) {
              seen.add(k);
              pool.push({
                ...m,
                tag: m.examTag || m.tag || shortName,
                subjectName: shortName,
                src: { sid, sname: shortName, tidx, ttitle: t.title || '' }
              });
            }
          });
        });
      } catch {}
    }));
    hs.megaPoolsCache[track.id] = pool;
    return pool;
  }

  // ==================== EXAM RUNNER ====================
  function startOmr(track, qs, title, negMark, timeMin, isMega = false) {
    const launch = () => {
      stopTimer();
      hs.mcqMode = 'omr';
      hs.omrPool = qs;
      hs.omrTitle = title;
      hs.omrIsMega = isMega;
      hs.omrAnswers = {};
      hs.omrSubmitted = false;
      hs.omrReviewPage = 1;
      hs.omrStartTs = Date.now();
      hs.omrTimerSec = Math.max(180, Math.round(Number(timeMin || 40) * 60));
      hs.omrConfidence = window.BCSCloud?.createConfidenceTracker ? window.BCSCloud.createConfidenceTracker() : null;
      hs._activeNegMark = Number(negMark ?? track.negMark ?? 0.25);

      hs.omrInterval = setInterval(() => {
        hs.omrTimerSec--;
        const disp = document.getElementById('hsOmrTimer');
        if (disp) disp.textContent = '⏱ ' + formatMMSS(hs.omrTimerSec);
        if (hs.omrTimerSec <= 0) submitOmr(track);
      }, 1000);

      renderTrackWorkspace(track);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (window.BCSCloud && !window.BCSCloud.requireAuth(launch, 'লাইভ MSc/MBA OMR পরীক্ষা দিতে ও রেজাল্ট সেভ করতে অনুগ্রহ করে ফ্রি লগইন করুন!')) {
      return;
    }
    launch();
  }

  async function submitOmr(track) {
    window.BCSCloud?.closeExamSubmitConfirm?.();
    if (hs.omrSubmitted) return;
    stopTimer();
    hs.omrSubmitted = true;
    hs.omrReviewPage = 1;

    const neg = Number(hs._activeNegMark ?? track.negMark ?? 0.25);
    if (window.BCSCloud?.isLoggedIn?.()) {
      const durationSec = Math.max(1, Math.round((Date.now() - (hs.omrStartTs || Date.now())) / 1000));
      window.BCSCloud.saveExamAttempt({
        category: track.id,
        title: hs.omrTitle || track.name,
        questions: hs.omrPool.map(q => ({ ...q, subjectName: q.subjectName || q.section || track.shortName })),
        answers: hs.omrAnswers,
        negMark: neg,
        durationSec
      }).catch(() => {});
    }

    renderTrackWorkspace(track);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== DIRECTORY LANDING ====================
  async function renderDirectory() {
    const el = document.getElementById('higherStudyContainer');
    if (!el) return;
    if (!hs.index) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🎓 MSc / MBA Admission Hub লোড হচ্ছে...</span></div>`;
    }
    const idx = await ensureIndex();
    const tracks = idx.tracks || [];

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:20px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="growth-banner-pill">🎓 Phase 3A • Higher Study &amp; Admission Hub</span>
            <h2 style="margin:6px 0 4px;">MSc / MBA Admission Question Banks</h2>
            <p style="margin:0;">BUET IICT, DU EMBA, DU IIT/ICT, DU InfoSec, MIST/BUP ও JU MSc CSE — <strong>${idx.totalMcqs || 0}টি স্পেশাল MCQ</strong>, <strong>${idx.totalWritten || 0}টি লিখিত/অ্যানালিটিক্যাল সমাধান</strong> ও প্রতিটি ট্র্যাকে <strong>১,০০০+ প্রশ্নের Mega Model Test!</strong></p>
          </div>
          <div class="mistake-hero-stat">
            <span>মোট ট্র্যাক</span>
            <strong>${tracks.length}টি বিশ্ববিদ্যালয়</strong>
          </div>
        </div>
      </div>

      <div class="hs-track-grid bn-text">
        ${tracks.map(t => `
          <article class="hs-track-card" data-hstrack="${esc(t.id)}">
            <div class="track-head">
              <span class="region-pill">${esc(t.shortName)}</span>
              <span class="bcs-tag">-${t.negMark} Neg</span>
            </div>
            <div class="hs-track-title">${esc(t.icon)} ${esc(t.name)}</div>
            <div class="small muted" style="margin-bottom:8px;">🏛️ ${esc(t.university)}<br/>🎓 ${esc(t.degree)}</div>
            <div class="tag-row">
              <span class="bcs-tag">✅ ${t.mcqCount} Special MCQs</span>
              <span class="bcs-tag">✍️ ${t.writtenCount} Written</span>
              <span class="bcs-tag">🚀 ${t.megaPoolCount}+ Mega Pool</span>
            </div>
            <div class="hs-card-foot">
              <span class="small muted">Read • নিজে যাচাই • Live OMR</span>
              <span class="hs-open-cta">প্রবেশ করুন →</span>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('.hs-track-card').forEach(card => {
      card.addEventListener('click', () => {
        stopTimer();
        hs.activeTrackId = card.dataset.hstrack;
        hs.activeTab = 'guide';
        hs.mcqSource = 'special';
        hs.mcqPage = 1;
        hs.omrReviewPage = 1;
        hs.sectionFilter = 'all';
        hs.search = '';
        hs.mcqMode = 'read';
        hs.selfAnswers = {};
        hs.omrAnswers = {};
        hs.omrSubmitted = false;
        try {
          appHistory.pushState({ view: 'higher-study', sub: 'hs-track', trackId: hs.activeTrackId }, '', '/higher-study/');
        } catch {}
        render();
      });
    });
  }

  // ==================== TRACK WORKSPACE ====================
  function renderOmrQuestionArea(track, qs, negMark, isMegaLabel) {
    const letters = ['A', 'B', 'C', 'D'];
    const isLive = !hs.omrSubmitted;
    const showOmrSheet = isLive && hs.omrViewStyle === 'sheet';

    let resultHtml = '';
    if (hs.omrSubmitted) {
      let right = 0, wrong = 0, skipped = 0;
      qs.forEach((q, i) => {
        const ch = hs.omrAnswers[i];
        if (ch === undefined || ch === null) skipped++;
        else if (ch === q.ans) right++;
        else wrong++;
      });
      const negCut = wrong * negMark;
      const netScore = Math.max(0, right - negCut).toFixed(2);
      const accNum = (right + wrong) > 0 ? Number(((right / (right + wrong)) * 100).toFixed(1)) : 0;
      const tier = accNum >= 80
        ? { icon: '🏆', label: 'মাস্টারি জোন', msg: 'অসাধারণ প্রস্তুতি! এই বিশ্ববিদ্যালয়ে চান্স পাওয়ার পথে দারুণ এগিয়ে আছেন।' }
        : accNum >= 60
          ? { icon: '🚀', label: 'দারুণ অগ্রগতি', msg: 'চমৎকার গতি! ব্যাখ্যাগুলো একবার দেখলেই স্কোর আরও বাড়বে।' }
          : accNum >= 35
            ? { icon: '📈', label: 'গড়ে উঠছে', msg: 'ভালো চেষ্টা! রিভিশনযোগ্য প্রশ্নগুলো বইয়ের উৎস থেকে ঝালাই করে নিন।' }
            : { icon: '🌱', label: 'ফাউন্ডেশন ধাপ', msg: 'সাহসী শুরু! প্রতিটি চেষ্টাই আপনাকে ১ ধাপ এগিয়ে নিচ্ছে।' };

      resultHtml = `
        <div class="score-banner bn-text">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
            <div>
              <span class="growth-banner-pill">${tier.icon} ${tier.label}</span>
              <h3 style="margin:5px 0 2px;color:#fff;">✨ ফলাফল প্রকাশিত — ${esc(hs.omrTitle || track.name)}</h3>
              <p class="small" style="margin:0;opacity:0.95;">${tier.msg}</p>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnHsPrintResult">🖨 Print</button>
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnHsExitOmr">← ফিরে যান</button>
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
        ${window.BCSCloud?.renderPostExamCoachHtml ? window.BCSCloud.renderPostExamCoachHtml(hs.omrTitle || track.name, right, wrong, skipped) : ''}
        ${window.BCSCloud?.renderConfidenceInsightsHtml ? window.BCSCloud.renderConfidenceInsightsHtml(qs, hs.omrAnswers, hs.omrConfidence, 'hsConfBox') : ''}
      `;
    }

    const confAnalysis = (hs.omrSubmitted && window.BCSCloud?.analyzeExamConfidence)
      ? window.BCSCloud.analyzeExamConfidence(qs, hs.omrAnswers, hs.omrConfidence)
      : null;

    const omrSheetHtml = showOmrSheet ? `
      <aside class="omr-sheet-panel" aria-label="OMR Bubble Sheet">
        <div class="omr-sheet-head">
          <strong>📄 OMR উত্তরপত্র</strong>
          <span class="small muted" id="hsSheetFilledCount">${Object.keys(hs.omrAnswers).length}/${qs.length} Filled</span>
        </div>
        <div class="omr-sheet-grid">
          ${qs.map((q, qIdx) => {
            const chosen = hs.omrAnswers[qIdx];
            const isLocked = hs.strictOmrLock && chosen !== undefined;
            return `
              <div class="omr-row ${chosen !== undefined ? 'is-filled' : ''} ${isLocked ? 'is-locked' : ''}" data-omr-row="${qIdx}">
                <button type="button" class="omr-qnum" data-scroll-q="hs-q-${qIdx}">${qIdx + 1}</button>
                <div class="omr-bubbles">
                  ${[0, 1, 2, 3].map(oi => `<button type="button" class="omr-bubble ${chosen === oi ? 'filled' : ''}" data-hsqi="${qIdx}" data-hsoi="${oi}" ${isLocked ? 'disabled' : ''}>${letters[oi]}</button>`).join('')}
                </div>
                ${isLocked ? '<span class="omr-lock-ico">🔒</span>' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </aside>
    ` : '';

    // Paginate submitted review if > 30 Qs
    const pageSize = hs.mcqPageSize || 30;
    let displayStart = 0;
    let displayEnd = qs.length;
    let reviewPagerHtml = '';
    if (hs.omrSubmitted && qs.length > pageSize) {
      const revPages = Math.max(1, Math.ceil(qs.length / pageSize));
      hs.omrReviewPage = Math.min(Math.max(1, hs.omrReviewPage || 1), revPages);
      displayStart = (hs.omrReviewPage - 1) * pageSize;
      displayEnd = Math.min(qs.length, displayStart + pageSize);
      reviewPagerHtml = buildPagerHtml(hs.omrReviewPage, revPages, qs.length, displayStart, displayEnd, 'hsrev');
    }
    const displaySlice = qs.slice(displayStart, displayEnd);

    return `
      ${isLive ? `
        <div class="omr-bar">
          <div>⏱ <strong>${esc(isMegaLabel)}</strong> • Neg: <strong>-${negMark}</strong> • Answered: <strong id="hsOmrAnsweredCount">${Object.keys(hs.omrAnswers).length}/${qs.length}</strong></div>
          <div class="row-gap">
            <div class="chip-group" style="margin:0;">
              <button type="button" class="chip ${hs.omrViewStyle === 'cards' ? 'active' : ''}" id="btnHsStyleCards">📝 Cards</button>
              <button type="button" class="chip ${hs.omrViewStyle === 'sheet' ? 'active' : ''}" id="btnHsStyleSheet">📄 OMR Sheet</button>
            </div>
            <label class="omr-lock-toggle"><input type="checkbox" id="cbHsStrictLock" ${hs.strictOmrLock ? 'checked' : ''} /><span>🔒 Lock</span></label>
            <span id="hsOmrTimer" style="font-weight:800;font-size:15px;">⏱ ${formatMMSS(hs.omrTimerSec)}</span>
            <button type="button" class="btn btn-sm btn-primary" id="btnHsSubmitOmr">✓ Submit Exam</button>
          </div>
        </div>
      ` : resultHtml}

      ${reviewPagerHtml}

      <div class="${showOmrSheet ? 'omr-exam-layout' : ''}">
        <div class="omr-questions-col">
          ${displaySlice.map((q, localIdx) => {
            const qIdx = displayStart + localIdx;
            const chosen = hs.omrAnswers[qIdx];
            const reveal = hs.omrSubmitted;
            const isLocked = isLive && hs.strictOmrLock && chosen !== undefined;
            return `
              <div class="mcq-card" id="hs-q-${qIdx}">
                <div class="card-meta-top">
                  <div class="row-gap" style="gap:6px;">
                    <span class="bcs-tag">Q${qIdx + 1} • ${esc(q.section || q.subjectName || q.tag || track.shortName)}</span>
                    ${reveal && confAnalysis?.uncertainByIdx?.[qIdx] ? `<span class="lucky-guess-badge" title="${esc(confAnalysis.uncertainByIdx[qIdx])}">🎲 দ্বিধায় সঠিক</span>` : ''}
                  </div>
                  <div class="row-gap" style="gap:6px;">
                    ${isLive ? `<button type="button" class="doubt-flag-btn ${hs.omrConfidence?.flags?.[qIdx] ? 'is-flagged' : ''}" data-hsdoubt="${qIdx}">🤔 দ্বিধা</button>` : ''}
                    ${isLive ? `<span class="small hs-q-status" style="color:var(--primary);font-weight:700;">${chosen !== undefined ? (isLocked ? '🔒 Locked' : '● Filled') : ''}</span>` : ''}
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
                    return `<button type="button" class="${cls}" data-hsqi="${qIdx}" data-hsoi="${oi}" ${reveal || isLocked ? 'disabled' : ''}>
                      <strong>${letters[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                    </button>`;
                  }).join('')}
                </div>
                ${reveal ? `<div class="mcq-exp"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>` : ''}
                ${reveal && window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(q, {
                  sourceLabel: track.name,
                  fallbackSrc: q.src || null,
                  idxKey: `hsomr_${track.id}_${qIdx}`,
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
          <button type="button" class="btn btn-primary" id="btnHsSubmitOmrBottom" style="padding:12px 28px;font-size:15px;">✓ Submit Exam &amp; Publish Result →</button>
        </div>
      ` : ''}
    `;
  }

  function bindOmrEvents(el, track) {
    const neg = Number(hs._activeNegMark ?? track.negMark ?? 0.25);
    const promptSubmit = () => {
      if (window.BCSCloud?.openExamSubmitConfirm) {
        window.BCSCloud.openExamSubmitConfirm({
          title: hs.omrTitle || track.name,
          total: hs.omrPool.length,
          answers: hs.omrAnswers,
          doubtFlags: hs.omrConfidence?.flags,
          qIdPrefix: 'hs-q-',
          onConfirm: () => submitOmr(track)
        });
      } else {
        submitOmr(track);
      }
    };
    el.querySelector('#btnHsSubmitOmr')?.addEventListener('click', promptSubmit);
    el.querySelector('#btnHsSubmitOmrBottom')?.addEventListener('click', promptSubmit);
    el.querySelector('#btnHsPrintResult')?.addEventListener('click', () => window.print());
    el.querySelector('#btnHsExitOmr')?.addEventListener('click', () => {
      stopTimer();
      hs.mcqMode = 'read';
      hs.omrSubmitted = false;
      hs.omrAnswers = {};
      if (hs.omrIsMega) hs.activeTab = 'mega';
      renderTrackWorkspace(track);
    });
    el.querySelector('#btnHsStyleCards')?.addEventListener('click', () => { hs.omrViewStyle = 'cards'; renderTrackWorkspace(track); });
    el.querySelector('#btnHsStyleSheet')?.addEventListener('click', () => { hs.omrViewStyle = 'sheet'; renderTrackWorkspace(track); });
    el.querySelector('#cbHsStrictLock')?.addEventListener('change', (e) => { hs.strictOmrLock = e.target.checked; renderTrackWorkspace(track); });
    el.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    });
    el.querySelectorAll('[data-hsdoubt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!window.BCSCloud?.toggleConfidenceDoubt) return;
        const on = window.BCSCloud.toggleConfidenceDoubt(hs.omrConfidence, Number(btn.dataset.hsdoubt));
        btn.classList.toggle('is-flagged', on);
      });
    });
    el.querySelector('.btn-save-lucky-guesses[data-conf-target="hsConfBox"]')?.addEventListener('click', async (e) => {
      const analysis = window.BCSCloud?.analyzeExamConfidence?.(hs.omrPool, hs.omrAnswers, hs.omrConfidence);
      if (!analysis?.luckyGuesses?.length) return;
      e.currentTarget.disabled = true;
      await window.BCSCloud.saveLuckyGuessesToBank(analysis.luckyGuesses, track.shortName);
      e.currentTarget.textContent = '✓ Mistake Lab-এ সেভ হয়েছে!';
    });
    // Zero-lag in-place OMR click updates (0ms DOM rebuild!)
    el.querySelectorAll('[data-hsqi]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (hs.omrSubmitted) return;
        const qi = Number(btn.dataset.hsqi);
        const oi = Number(btn.dataset.hsoi);
        if (hs.strictOmrLock && hs.omrAnswers[qi] !== undefined) return;
        if (window.BCSCloud?.recordConfidenceAnswer) window.BCSCloud.recordConfidenceAnswer(hs.omrConfidence, qi, hs.omrAnswers[qi], oi);
        hs.omrAnswers[qi] = oi;

        const card = document.getElementById(`hs-q-${qi}`);
        if (card) {
          card.querySelectorAll('.mcq-options .mcq-opt').forEach(ob => {
            ob.classList.toggle('is-selected', Number(ob.dataset.hsoi) === oi);
            if (hs.strictOmrLock) ob.disabled = true;
          });
          const statusEl = card.querySelector('.hs-q-status');
          if (statusEl) statusEl.textContent = hs.strictOmrLock ? '🔒 Locked' : '● Filled';
        }
        const row = el.querySelector(`.omr-row[data-omr-row="${qi}"]`);
        if (row) {
          row.classList.add('is-filled');
          if (hs.strictOmrLock) row.classList.add('is-locked');
          row.querySelectorAll('.omr-bubble').forEach(bb => {
            bb.classList.toggle('filled', Number(bb.dataset.hsoi) === oi);
            if (hs.strictOmrLock) bb.disabled = true;
          });
          if (hs.strictOmrLock && !row.querySelector('.omr-lock-ico')) {
            const ico = document.createElement('span');
            ico.className = 'omr-lock-ico';
            ico.textContent = '🔒';
            row.appendChild(ico);
          }
        }
        const ansCount = Object.keys(hs.omrAnswers).length;
        const barCnt = el.querySelector('#hsOmrAnsweredCount');
        if (barCnt) barCnt.textContent = `${ansCount}/${hs.omrPool.length}`;
        const sheetCnt = el.querySelector('#hsSheetFilledCount');
        if (sheetCnt) sheetCnt.textContent = `${ansCount}/${hs.omrPool.length} Filled`;
      });
    });
    const scrollHsTop = () => el.querySelector('.smart-pager-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.querySelectorAll('[data-pager-prev="hsrev"]').forEach(btn => {
      btn.addEventListener('click', () => { if (hs.omrReviewPage > 1) { hs.omrReviewPage--; renderTrackWorkspace(track); scrollHsTop(); } });
    });
    el.querySelectorAll('[data-pager-next="hsrev"]').forEach(btn => {
      btn.addEventListener('click', () => { hs.omrReviewPage++; renderTrackWorkspace(track); scrollHsTop(); });
    });
    el.querySelectorAll('[data-pager-jump="hsrev"]').forEach(sel => {
      sel.addEventListener('change', (e) => { hs.omrReviewPage = Number(e.target.value) || 1; renderTrackWorkspace(track); scrollHsTop(); });
    });
    if (hs.omrSubmitted && window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(el);
  }

  function getHsRawMcqList(track) {
    return hs.mcqSource === 'unified'
      ? (hs.megaPoolsCache[track.id] || [])
      : (track.mcqs || []);
  }

  function getHsFilteredMcqs(track) {
    const raw = getHsRawMcqList(track);
    const ql = String(hs.search || '').toLowerCase().trim();
    return raw.filter(m => {
      const secName = m.section || m.subjectName || '';
      if (hs.sectionFilter !== 'all' && secName !== hs.sectionFilter) return false;
      if (ql && !`${m.q} ${m.exp} ${secName} ${m.tag || ''} ${(m.options || []).join(' ')}`.toLowerCase().includes(ql)) return false;
      return true;
    });
  }

  function renderHsMcqListHost(el, track) {
    const host = el.querySelector('#hsMcqListHost');
    if (!host) return;
    const rawList = getHsRawMcqList(track);
    const sections = ['all', ...new Set(rawList.map(m => m.section || m.subjectName).filter(Boolean))];
    if (hs.sectionFilter !== 'all' && !sections.includes(hs.sectionFilter)) hs.sectionFilter = 'all';

    const filtered = getHsFilteredMcqs(track);
    const isSelf = hs.mcqMode === 'self';
    const letters = ['A', 'B', 'C', 'D'];
    const pageSize = hs.mcqPageSize || 30;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    hs.mcqPage = Math.min(Math.max(1, hs.mcqPage || 1), totalPages);
    const startIdx = (hs.mcqPage - 1) * pageSize;
    const endIdx = Math.min(filtered.length, startIdx + pageSize);
    const pageSlice = filtered.slice(startIdx, endIdx);
    const pagerHtml = buildPagerHtml(hs.mcqPage, totalPages, filtered.length, startIdx, endIdx, 'hs');

    const clrBtn = el.querySelector('#btnHsSearchClear');
    if (clrBtn) clrBtn.style.display = hs.search ? '' : 'none';

    const omrBtn = el.querySelector('#btnHsStartOmr');
    if (omrBtn) omrBtn.textContent = `⏱ Live OMR (এই পেজের ${pageSlice.length}টি)`;

    host.innerHTML = `
      <div class="chip-group" style="margin-bottom:12px;">
        ${sections.map(sec => `<button type="button" class="chip ${hs.sectionFilter === sec ? 'active' : ''}" data-hssec="${esc(sec)}">${sec === 'all' ? `সব (${rawList.length})` : esc(sec)}</button>`).join('')}
      </div>

      ${hs.search.trim() ? `<div class="search-result-badge bn-text">🔍 "${esc(hs.search.trim())}" — মোট ${filtered.length}টি প্রশ্ন পাওয়া গেছে</div>` : ''}
      ${isSelf ? `<div class="self-check-banner bn-text">🧠 <strong>নিজে যাচাই মোড:</strong> আগে মনে মনে উত্তর ভাবুন বা অপশনে ক্লিক করুন — এরপর নিচের <strong>✅ উত্তর ও ব্যাখ্যা দেখুন</strong> বাটনে ক্লিক করে মিলিয়ে নিন!</div>` : ''}

      ${filtered.length === 0 ? `<div class="empty-state bn-text">এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।</div>` : `
        ${pagerHtml}
        <div class="omr-questions-col">
          ${pageSlice.map((m, localIdx) => {
            const i = startIdx + localIdx;
            const selfChosen = hs.selfAnswers[i];
            const reveal = !isSelf || selfChosen !== undefined;
            return `
              <div class="mcq-card" id="hsmcq-card-${i}">
                <div class="card-meta-top">
                  <span class="bcs-tag">Q${i + 1} • ${esc(m.section || m.subjectName || m.tag || track.shortName)}</span>
                  <button type="button" class="report-btn-inline btn-hs-report" data-hsridx="${i}" title="Report issue">🚩</button>
                </div>
                <div class="mcq-question">${esc(m.q)}</div>
                <div class="mcq-options">
                  ${(m.options || []).map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (reveal) {
                      if (oi === m.ans) cls += ' is-correct';
                      else if (selfChosen === oi) cls += ' is-wrong';
                    }
                    return `<button type="button" class="${cls}" ${isSelf ? `data-hsself-i="${i}" data-hsself-oi="${oi}" data-hsself-ans="${m.ans}"` : 'disabled'}>
                      <strong>${letters[oi]}.</strong> ${esc(opt)}${reveal && oi === m.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                    </button>`;
                  }).join('')}
                </div>
                <div class="mcq-exp${reveal ? '' : ' hidden'}"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.exp, { compact: true }) : esc(m.exp)}</div>
                ${window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(m, {
                  sourceLabel: track.name,
                  fallbackSrc: m.src || null,
                  idxKey: `hs_${track.id}_${hs.mcqSource}_${i}`,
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
    host.querySelectorAll('[data-pager-prev="hs"]').forEach(btn => {
      btn.addEventListener('click', () => { if (hs.mcqPage > 1) { hs.mcqPage--; renderHsMcqListHost(el, track); scrollHost(); } });
    });
    host.querySelectorAll('[data-pager-next="hs"]').forEach(btn => {
      btn.addEventListener('click', () => { hs.mcqPage++; renderHsMcqListHost(el, track); scrollHost(); });
    });
    host.querySelectorAll('[data-pager-jump="hs"]').forEach(sel => {
      sel.addEventListener('change', (e) => { hs.mcqPage = Number(e.target.value) || 1; renderHsMcqListHost(el, track); scrollHost(); });
    });
    host.querySelectorAll('[data-hssec]').forEach(btn => {
      btn.addEventListener('click', () => {
        hs.sectionFilter = btn.dataset.hssec;
        hs.mcqPage = 1;
        hs.selfAnswers = {};
        renderHsMcqListHost(el, track);
      });
    });
    host.querySelectorAll('[data-hsself-i]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.hsselfI);
        const oi = Number(btn.dataset.hsselfOi);
        const ans = Number(btn.dataset.hsselfAns);
        hs.selfAnswers[qi] = oi;
        const card = document.getElementById(`hsmcq-card-${qi}`);
        if (card) {
          const opts = card.querySelectorAll('.mcq-options .mcq-opt');
          opts.forEach((ob, idx) => {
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
    host.querySelectorAll('.btn-hs-report').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = filtered[Number(btn.dataset.hsridx)];
        if (q && window.BCSCloud?.reportQuestion) window.BCSCloud.reportQuestion(track.name, q.q);
      });
    });
    if (window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(host);
  }

  function renderTrackWorkspace(track) {
    const el = document.getElementById('higherStudyContainer');
    if (!el || !track) return;

    const metaFromIdx = (hs.index?.tracks || []).find(t => t.id === track.id);
    const megaTotal = metaFromIdx?.megaPoolCount || (track.mcqs || []).length;
    const ep = track.examPattern || {};

    // Active running/submitted OMR overlay across MCQ or Mega tab
    if (hs.mcqMode === 'omr' && hs.omrPool.length) {
      el.innerHTML = `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="btnHsBackFromExam">← Back to ${esc(track.shortName)}</button>
          <span class="bcs-tag">${esc(track.icon)} ${esc(hs.omrTitle || track.name)}</span>
        </div>
        ${renderOmrQuestionArea(track, hs.omrPool, Number(hs._activeNegMark ?? track.negMark ?? 0.25), hs.omrIsMega ? 'Mega Model Test' : `${track.shortName} Live OMR`)}
      `;
      el.querySelector('#btnHsBackFromExam')?.addEventListener('click', () => {
        stopTimer();
        hs.mcqMode = 'read';
        hs.omrSubmitted = false;
        hs.omrAnswers = {};
        renderTrackWorkspace(track);
      });
      bindOmrEvents(el, track);
      return;
    }

    let tabBody = '';
    if (hs.activeTab === 'guide') {
      tabBody = `
        <div class="card-panel bn-text" style="margin-bottom:14px;">
          <h3 style="margin:0 0 12px;color:var(--navy);">📋 ভর্তি পরীক্ষার মানবণ্টন ও কাঠামো (Admission Blueprint)</h3>
          <div class="hs-blueprint-grid">
            <div><span>মোট নম্বর</span><strong>${esc(ep.totalMarks || '100')}</strong></div>
            <div><span>MCQ অংশ</span><strong>${esc(ep.mcqMarks || 'Variable')}</strong></div>
            <div><span>Written অংশ</span><strong>${esc(ep.writtenMarks || 'Variable')}</strong></div>
            <div><span>সময়</span><strong>${esc(ep.duration || '90 min')}</strong></div>
            <div><span>নেগেটিভ মার্ক</span><strong>${esc(ep.negativeMarking || '-0.25')}</strong></div>
            <div><span>Viva / Intake</span><strong>${esc(ep.viva || 'Shortlisted')} • ${esc(ep.intake || 'Bi-annual')}</strong></div>
          </div>
          <p class="small muted" style="margin:10px 0 0;">ℹ️ নোট: বিশ্ববিদ্যালয়ের প্রতিটি সেমিস্টার/সেশন অনুযায়ী মানবণ্টন সামান্য পরিবর্তিত হতে পারে — অফিশিয়াল সার্কুলার দেখে নিশ্চিত হয়ে নেবেন।</p>
        </div>

        <div class="card-panel bn-text" style="margin-bottom:14px;">
          <h3 style="margin:0 0 10px;color:var(--navy);">✅ যোগ্যতা (Eligibility)</h3>
          <ul class="tb-bullets">${(track.eligibility || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>

        <div class="card-panel bn-text" style="margin-bottom:14px;">
          <h3 style="margin:0 0 12px;color:var(--navy);">📚 বিস্তারিত সিলেবাস ও গুরুত্ব (Syllabus Breakdown)</h3>
          <div class="hs-syllabus-grid">
            ${(track.syllabus || []).map(s => `
              <div class="hs-syl-card">
                <div class="row-gap" style="justify-content:space-between;margin-bottom:4px;">
                  <strong>${esc(s.area)}</strong>
                  <span class="bcs-tag">${esc(s.weight || '')}</span>
                </div>
                <div class="small muted">${esc(s.topics)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="form-grid-2 bn-text">
          <div class="card-panel">
            <h4 style="margin:0 0 8px;color:var(--navy);">📖 সেরা রেফারেন্স বই</h4>
            <ul class="tb-bullets">${(track.refBooks || []).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          </div>
          <div class="card-panel">
            <h4 style="margin:0 0 8px;color:var(--navy);">💡 চান্স পাওয়ার স্মার্ট টিপস</h4>
            <ul class="tb-bullets">${(track.tips || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>
        </div>
      `;
    } else if (hs.activeTab === 'mcq') {
      const isSelf = hs.mcqMode === 'self';
      const isUnified = hs.mcqSource === 'unified';
      const unifiedCount = hs.megaPoolsCache[track.id]?.length || `${megaTotal}+`;

      tabBody = `
        <div class="hs-source-switch bn-text">
          <button type="button" class="hs-source-btn ${!isUnified ? 'active' : ''}" data-hssrc="special">⭐ স্পেশাল ভর্তি MCQ (${(track.mcqs || []).length})</button>
          <button type="button" class="hs-source-btn ${isUnified ? 'active' : ''}" data-hssrc="unified">🔥 ফুল ইউনিফায়েড ব্যাংক (${unifiedCount} Q — সর্বোচ্চ কমন)</button>
        </div>

        <div class="reader-toolbar" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div class="row-gap" style="flex-wrap:wrap;gap:7px;">
            <button type="button" class="btn btn-sm ${!isSelf ? 'btn-primary' : 'btn-outline'}" id="btnHsRead">📖 Read Mode</button>
            <button type="button" class="btn btn-sm ${isSelf ? 'btn-primary' : 'btn-outline'}" id="btnHsSelf">🧠 নিজে যাচাই (উত্তর লুকানো)</button>
            <button type="button" class="btn btn-sm btn-outline" id="btnHsStartOmr">⏱ Live OMR (এই পেজের ৩০টি)</button>
            <button type="button" class="btn btn-sm btn-outline" id="btnHsAudioPlay">🎧 অডিও শুনুন</button>
          </div>
          <div class="bank-search-wrap">
            <input type="text" id="hsSearchInput" class="text-input" value="${esc(hs.search)}" placeholder="Search MCQs..." />
            <button type="button" class="bank-search-clear" id="btnHsSearchClear" title="Clear search" style="${hs.search ? '' : 'display:none;'}">✕</button>
          </div>
        </div>

        <div id="hsMcqListHost"></div>
      `;
    } else if (hs.activeTab === 'written') {
      const mr = window.MathRender;
      tabBody = `
        <div id="hsWrittenHlHost" class="bn-text">
          <div id="chapterHlBarSlot"></div>
          ${(track.written || []).map((w, i) => `
            <div class="written-card">
              <div class="written-type">✍️ Problem ${i + 1} — ${esc(w.title)}${w.marks ? ` • ${esc(w.marks)}` : ''}${w.section ? ` (${esc(w.section)})` : ''}</div>
              <div class="written-prompt bn-text" style="margin-bottom:8px;">${mr ? mr.formatInlineMath(w.question) : esc(w.question)}</div>
              ${w.framework ? `<div class="small muted bn-text" style="margin-bottom:8px;"><strong>📐 সমাধান কাঠামো:</strong> ${esc(w.framework)}</div>` : ''}
              <button type="button" class="btn btn-sm btn-primary btn-hs-toggle-sol" data-hswidx="${i}">👁 Show / Hide Step-by-Step Solution</button>
              <div class="written-solution-wrap" id="hswsol-${i}">${mr ? mr.renderMathBlock(w.solution) : `<pre class="written-solution-pre">${esc(w.solution)}</pre>`}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      tabBody = `
        <div class="hs-mega-box card-panel bn-text">
          <span class="growth-banner-pill" style="background:var(--primary-soft);color:var(--primary);border-color:rgba(13,148,136,0.3);">🚀 ${megaTotal}+ Verified Question Pool</span>
          <h3 style="margin:10px 0 6px;color:var(--navy);">${esc(track.shortName)} — Full Mega Model Test</h3>
          <p class="small muted" style="margin:0 0 16px;">এই ট্র্যাকের <strong>${(track.mcqs || []).length}টি স্পেশাল MCQ</strong> + সংশ্লিষ্ট Subject Care বইগুলোর (<strong>${(track.megaSources || []).length}টি বই</strong>) মোট <strong>${megaTotal}+ যাচাইকৃত প্রশ্ন</strong> থেকে র‍্যান্ডম মডেল টেস্ট দিন — OMR Bubble Sheet, Pre-Submit Confirmation ও Confidence অ্যানালাইসিসসহ!</p>

          <div class="form-grid-3">
            <div>
              <label class="form-label">প্রশ্ন সংখ্যা</label>
              <select id="hsMegaCount" class="select-input">
                ${[20, 40, 60, 100].map(n => `<option value="${n}" ${hs.megaCount === n ? 'selected' : ''}>${n} Questions</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">নেগেটিভ মার্কিং</label>
              <select id="hsMegaNeg" class="select-input">
                <option value="0.25" ${hs.megaNeg === 0.25 ? 'selected' : ''}>-0.25 (BUET / DU / MIST Standard)</option>
                <option value="0.5" ${hs.megaNeg === 0.5 ? 'selected' : ''}>-0.50 (Strict Mode)</option>
                <option value="0" ${hs.megaNeg === 0 ? 'selected' : ''}>0.00 (Practice)</option>
              </select>
            </div>
            <div>
              <label class="form-label">সময় (Minutes)</label>
              <select id="hsMegaTime" class="select-input">
                ${[20, 30, 40, 60, 90].map(t => `<option value="${t}" ${hs.megaTimeMin === t ? 'selected' : ''}>${t} Minutes</option>`).join('')}
              </select>
            </div>
          </div>

          <div style="margin-top:16px;">
            <button type="button" class="btn btn-primary" id="btnHsLaunchMega" style="padding:11px 24px;font-size:15px;">🚀 Start Mega Model Test (${hs.megaCount} Q) →</button>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="btnHsBackDir">← সব বিশ্ববিদ্যালয় ট্র্যাক</button>
        <span class="bcs-tag">${esc(track.shortName)} • ${(track.mcqs || []).length} Special • ${(track.written || []).length} Written • ${megaTotal}+ Pool</span>
      </div>

      <div class="hero-banner bn-text" style="padding:20px 24px;margin-bottom:16px;">
        <h2 style="font-size:22px;margin:0 0 4px;">${esc(track.icon)} ${esc(track.name)}</h2>
        <p style="font-size:13.5px;margin:0;">🏛️ ${esc(track.university)} • 🎓 ${esc(track.degree)}</p>
      </div>

      <div class="study-tabs" style="margin-bottom:14px;">
        <button type="button" class="study-tab ${hs.activeTab === 'guide' ? 'active' : ''}" data-hstab="guide">📋 ভর্তি গাইড ও সিলেবাস</button>
        <button type="button" class="study-tab ${hs.activeTab === 'mcq' ? 'active' : ''}" data-hstab="mcq">✅ MCQ ব্যাংক (${megaTotal}+)</button>
        <button type="button" class="study-tab ${hs.activeTab === 'written' ? 'active' : ''}" data-hstab="written">✍️ লিখিত ও সমাধান (${(track.written || []).length})</button>
        <button type="button" class="study-tab ${hs.activeTab === 'mega' ? 'active' : ''}" data-hstab="mega">🚀 Mega Model Test (${megaTotal}+)</button>
      </div>

      ${tabBody}
    `;

    el.querySelector('#btnHsBackDir')?.addEventListener('click', () => {
      stopTimer();
      clearTimeout(hs.searchTimer);
      hs.activeTrackId = null;
      hs.mcqMode = 'read';
      renderDirectory();
    });

    el.querySelectorAll('[data-hstab]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        clearTimeout(hs.searchTimer);
        hs.activeTab = btn.dataset.hstab;
        hs.mcqMode = 'read';
        renderTrackWorkspace(track);
      });
    });

    // MCQ tab handlers (Zero-Lag 30 Q/page + Cached Unified Pool + Focus-Preserving Search)
    if (hs.activeTab === 'mcq') {
      el.querySelectorAll('[data-hssrc]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const nextSrc = btn.dataset.hssrc;
          if (hs.mcqSource === nextSrc) return;
          hs.mcqSource = nextSrc;
          hs.sectionFilter = 'all';
          hs.mcqPage = 1;
          hs.selfAnswers = {};
          el.querySelectorAll('[data-hssrc]').forEach(b => b.classList.toggle('active', b.dataset.hssrc === nextSrc));
          if (nextSrc === 'unified' && !hs.megaPoolsCache[track.id]) {
            const host = el.querySelector('#hsMcqListHost');
            if (host) host.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🔥 ${megaTotal}+ যাচাইকৃত প্রশ্নের ইউনিফায়েড ব্যাংক তৈরি হচ্ছে...</span></div>`;
            const pool = await loadMegaPool(track);
            const uBtn = el.querySelector('[data-hssrc="unified"]');
            if (uBtn) uBtn.textContent = `🔥 ফুল ইউনিফায়েড ব্যাংক (${pool.length} Q — সর্বোচ্চ কমন)`;
          }
          renderHsMcqListHost(el, track);
        });
      });
      el.querySelector('#btnHsRead')?.addEventListener('click', () => {
        hs.mcqMode = 'read';
        el.querySelector('#btnHsRead')?.classList.replace('btn-outline', 'btn-primary');
        el.querySelector('#btnHsSelf')?.classList.replace('btn-primary', 'btn-outline');
        renderHsMcqListHost(el, track);
      });
      el.querySelector('#btnHsSelf')?.addEventListener('click', () => {
        hs.mcqMode = 'self';
        hs.selfAnswers = {};
        el.querySelector('#btnHsSelf')?.classList.replace('btn-outline', 'btn-primary');
        el.querySelector('#btnHsRead')?.classList.replace('btn-primary', 'btn-outline');
        renderHsMcqListHost(el, track);
      });
      el.querySelector('#btnHsStartOmr')?.addEventListener('click', () => {
        const filtered = getHsFilteredMcqs(track);
        const startIdx = (Math.max(1, hs.mcqPage || 1) - 1) * (hs.mcqPageSize || 30);
        const slice = filtered.slice(startIdx, startIdx + 30);
        if (!slice.length) return;
        const srcTag = hs.mcqSource === 'unified' ? 'Unified' : 'Special';
        startOmr(track, slice, `${track.shortName} ${srcTag} Test (পেজ ${hs.mcqPage} • ${slice.length} Q)`, track.negMark || 0.25, Math.max(10, Math.round(slice.length * 0.75)), false);
      });
      el.querySelector('#btnHsAudioPlay')?.addEventListener('click', () => {
        const filtered = getHsFilteredMcqs(track);
        const startIdx = (Math.max(1, hs.mcqPage || 1) - 1) * (hs.mcqPageSize || 30);
        const slice = filtered.slice(startIdx, startIdx + 30);
        if (!slice.length || !window.AudioRevision?.startQueue) return;
        window.AudioRevision.startQueue({
          title: `${track.shortName} Audio (পেজ ${hs.mcqPage})`,
          items: slice.map(m => ({
            label: m.q,
            segments: [
              { text: m.q, display: `❓ ${String(m.q).slice(0, 120)}`, pauseAfterMs: 1700 },
              { text: `Correct answer: ${m.options?.[m.ans] || ''}`, display: `✅ ${m.options?.[m.ans] || ''}`, pauseAfterMs: 800 },
              ...(m.exp ? [{ text: m.exp, display: `💡 ${String(m.exp).slice(0, 140)}`, pauseAfterMs: 1100 }] : [])
            ]
          }))
        });
      });

      const searchInp = el.querySelector('#hsSearchInput');
      if (searchInp) {
        searchInp.addEventListener('input', (e) => {
          const val = e.target.value;
          clearTimeout(hs.searchTimer);
          const clr = el.querySelector('#btnHsSearchClear');
          if (clr) clr.style.display = val ? '' : 'none';
          hs.searchTimer = setTimeout(() => {
            hs.search = val;
            hs.mcqPage = 1;
            hs.selfAnswers = {};
            renderHsMcqListHost(el, track);
          }, 180);
        });
      }
      el.querySelector('#btnHsSearchClear')?.addEventListener('click', () => {
        clearTimeout(hs.searchTimer);
        hs.search = '';
        hs.mcqPage = 1;
        hs.selfAnswers = {};
        if (searchInp) { searchInp.value = ''; searchInp.focus(); }
        renderHsMcqListHost(el, track);
      });

      if (hs.mcqSource === 'unified' && !hs.megaPoolsCache[track.id]) {
        const host = el.querySelector('#hsMcqListHost');
        if (host) host.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>🔥 ${megaTotal}+ যাচাইকৃত প্রশ্নের ইউনিফায়েড ব্যাংক তৈরি হচ্ছে...</span></div>`;
        loadMegaPool(track).then(pool => {
          if (hs.activeTrackId === track.id && hs.activeTab === 'mcq' && hs.mcqSource === 'unified') {
            const uBtn = el.querySelector('[data-hssrc="unified"]');
            if (uBtn) uBtn.textContent = `🔥 ফুল ইউনিফায়েড ব্যাংক (${pool.length} Q — সর্বোচ্চ কমন)`;
            renderHsMcqListHost(el, track);
          }
        });
      } else {
        renderHsMcqListHost(el, track);
      }
    }

    // Written tab handlers + Reading Highlighter
    el.querySelectorAll('.btn-hs-toggle-sol').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById(`hswsol-${btn.dataset.hswidx}`)?.classList.toggle('hidden');
      });
    });
    if (hs.activeTab === 'written') {
      const host = el.querySelector('#hsWrittenHlHost');
      if (host && window.StudyHighlighter?.mountChapterHighlighter) {
        window.StudyHighlighter.mountChapterHighlighter(host, {
          contextKey: `hs:${track.id}:written`,
          subjectId: '',
          subjectName: track.shortName,
          topicIdx: 0,
          topicTitle: `${track.shortName} Written Solutions`
        });
      }
    }

    // Mega tab handlers
    el.querySelector('#hsMegaCount')?.addEventListener('change', (e) => {
      hs.megaCount = Number(e.target.value);
      const btn = el.querySelector('#btnHsLaunchMega');
      if (btn) btn.textContent = `🚀 Start Mega Model Test (${hs.megaCount} Q) →`;
    });
    el.querySelector('#hsMegaNeg')?.addEventListener('change', (e) => { hs.megaNeg = Number(e.target.value); });
    el.querySelector('#hsMegaTime')?.addEventListener('change', (e) => { hs.megaTimeMin = Number(e.target.value); });
    el.querySelector('#btnHsLaunchMega')?.addEventListener('click', async () => {
      const launchFn = async () => {
        toast('⏳ ১,০০০+ প্রশ্নের Mega Pool তৈরি হচ্ছে...');
        const pool = await loadMegaPool(track);
        const picked = shuffle(pool).slice(0, Math.min(hs.megaCount, pool.length));
        startOmr(track, picked, `${track.shortName} Mega Model Test (${picked.length} Q)`, hs.megaNeg, hs.megaTimeMin, true);
      };
      if (window.BCSCloud && !window.BCSCloud.requireAuth(launchFn, 'Mega Model Test দিতে ও রেজাল্ট সেভ করতে অনুগ্রহ করে ফ্রি লগইন করুন!')) {
        return;
      }
      launchFn();
    });
  }

  async function render() {
    if (!hs.activeTrackId) {
      await renderDirectory();
      return;
    }
    const el = document.getElementById('higherStudyContainer');
    if (el && !hs.tracksCache[hs.activeTrackId]) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>প্রশ্নব্যাংক লোড হচ্ছে...</span></div>`;
    }
    const track = await loadTrack(hs.activeTrackId);
    if (!track) {
      hs.activeTrackId = null;
      await renderDirectory();
      return;
    }
    renderTrackWorkspace(track);
  }

  function restoreFromHistory(stObj = {}) {
    stopTimer();
    hs.mcqMode = 'read';
    hs.omrSubmitted = false;
    hs.omrAnswers = {};
    if (stObj.sub === 'hs-track' && stObj.trackId) {
      hs.activeTrackId = stObj.trackId;
    } else {
      hs.activeTrackId = null;
    }
    render();
  }

  window.HigherStudyHub = {
    render,
    restoreFromHistory
  };
})();
