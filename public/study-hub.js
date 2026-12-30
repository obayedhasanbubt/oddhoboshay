// Master Job Prep Hub — Exam Tracks, 4-in-1 Subject Care (EEE + IT + BCS), Job Solution Banks (Read Mode + OMR Exam), & Mistake Bank

(function () {
  const PROGRESS_KEY = 'bcs_hub_study_progress_v1';
  const NAV_STATE_KEY = 'bcs_hub_study_nav_v1';

  function loadNavState() {
    try { return JSON.parse(sessionStorage.getItem(NAV_STATE_KEY) || '{}'); } catch { return {}; }
  }
  function saveNavState() {
    try {
      sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify({
        activeGroup: hub.activeGroup,
        activeSubjectId: hub.activeSubjectId,
        activeTopicIdx: hub.activeTopicIdx,
        activeTopicTab: hub.activeTopicTab,
        activeBankId: hub.activeBankId
      }));
    } catch {}
  }

  const savedNav = loadNavState();
  const hub = {
    catalog: null,
    banksData: null,
    loadedSubjects: {},
    activeGroup: savedNav.activeGroup || 'all',
    activeSubjectId: savedNav.activeSubjectId || null,
    activeTopicIdx: Number(savedNav.activeTopicIdx || 0),
    activeTopicTab: savedNav.activeTopicTab || 'guide',
    activeRefHighlight: null, // In-memory only: clears automatically when going back
    topicMcqMode: 'read', // 'read', 'self' (answer hidden until toggle/option click), or 'practice'
    topicMcqPage: 1,
    topicMcqPageSize: 30,
    topicPracticeAnswers: {},
    topicSelfAnswers: {},
    activeBankId: savedNav.activeBankId || 'eee-power-tech',
    banksIndex: null,
    loadedBanks: {},
    bankMode: 'read', // 'read', 'self' (answer hidden until toggle/option click), or 'omr'
    bankPage: 1,
    bankPageSize: 30,
    bankOmrCount: 30, // 30 = current page's 30 Qs; 50/100/200 = random exam slice
    bankOmrPool: [],
    bankOmrReviewPage: 1,
    bankSearchTimer: null,
    bankSelfAnswers: {},
    bankViewStyle: 'cards', // 'cards' or 'sheet' (BPSC OMR bubble sheet)
    strictOmrLock: false,
    bankSearch: '',
    omrAnswers: {},
    omrSubmitted: false,
    omrTimerSec: 0,
    omrInterval: null,
    omrConfidence: null,
    progress: loadProgress()
  };

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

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

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHex(c) {
    return /^#[0-9a-fA-F]{3,8}$/.test(String(c || '')) ? c : '#0f766e';
  }

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      return {
        masteredTopics: Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : [],
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
      };
    } catch {
      return { masteredTopics: [], mistakes: [] };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(hub.progress));
    } catch {}
    updateBadges();
  }

  function addMistake(qObj, sourceLabel) {
    const key = qObj.q.slice(0, 90);
    if (!hub.progress.mistakes.some(m => m.q.slice(0, 90) === key)) {
      hub.progress.mistakes.unshift({ ...qObj, sourceLabel, savedAt: new Date().toISOString() });
      if (hub.progress.mistakes.length > 300) hub.progress.mistakes.pop();
      saveProgress();
    }
  }

  function updateBadges() {
    const mEl = document.getElementById('navMistakeCount');
    if (mEl) mEl.textContent = hub.progress.mistakes.length;
    const sEl = document.getElementById('navSubjectCount');
    if (sEl && hub.catalog) {
      sEl.textContent = hub.catalog.subjects.filter(s => s.status === 'live').length;
    }
    const bEl = document.getElementById('navBankCount');
    if (bEl && hub.banksIndex) {
      bEl.textContent = hub.banksIndex.banks.length;
    }
  }

  async function ensureCatalogLoaded() {
    if (hub.catalog) return hub.catalog;
    const res = await fetch('/data/study/catalog.json?v=20261229v69', { cache: 'no-cache' });
    hub.catalog = await res.json();
    updateBadges();
    return hub.catalog;
  }

  async function ensureBanksIndexLoaded() {
    if (hub.banksIndex) return hub.banksIndex;
    const res = await fetch('/data/study/banks-index.json?v=20261229v69', { cache: 'no-cache' });
    hub.banksIndex = await res.json();
    updateBadges();
    return hub.banksIndex;
  }

  async function loadSingleBank(bankId) {
    const idx = await ensureBanksIndexLoaded();
    const meta = (idx.banks || []).find(b => b.id === bankId) || idx.banks[0];
    if (!meta) return null;
    if (hub.loadedBanks[meta.id]) return hub.loadedBanks[meta.id];
    try {
      const res = await fetch(`/data/study/${meta.file}?v=20261229v69`, { cache: 'no-cache' });
      const data = await res.json();
      hub.loadedBanks[meta.id] = data;
      return data;
    } catch {
      return null; // offline and this bank was never opened
    }
  }

  async function loadSubjectData(subjectObj) {
    if (hub.loadedSubjects[subjectObj.id]) return hub.loadedSubjects[subjectObj.id];
    const res = await fetch(`/data/study/${subjectObj.file}?v=20261229v69`, { cache: 'no-cache' });
    const data = await res.json();
    hub.loadedSubjects[subjectObj.id] = data;
    return data;
  }

  // ==================== VIEW 7: EXAM TRACKS & PATTERN DECODER ====================
  async function renderExamTracks() {
    const el = document.getElementById('examTracksContainer');
    const cat = await ensureCatalogLoaded();

    el.innerHTML = `
      <div class="hero-banner bn-text">
        <h2>🏛 7 Exam Tracks — Question Setter, Syllabus &amp; Smart Strategy Decoder</h2>
        <p>পরীক্ষা শুরু করার আগে জানুন প্রশ্ন কারা করে (BUET, BIBM, IBA, BPSC, DU), কোন ভাষায় পরীক্ষা হয় (BB/Bank = English, BCS = Bangla), এবং কোন স্ট্যান্ডার্ড টেক্সটবুক থেকে প্রশ্ন আসে।</p>
      </div>

      <div class="track-grid">
        ${cat.examTracks.map(t => `
          <div class="track-card" style="border-top-color:${safeHex(t.accent)}">
            <div class="track-head">
              <div class="track-title">${esc(t.icon)} ${esc(t.name)}</div>
              <span class="bcs-tag">${esc(t.badge)}</span>
            </div>
            <div class="track-kv"><strong>🎯 Target Exams:</strong> ${t.targetExams.map(esc).join(' • ')}</div>
            <div class="track-kv"><strong>✍️ Question Setters:</strong> ${esc(t.questionSetters)}</div>
            <div class="track-kv"><strong>📍 Exam Centers:</strong> ${esc(t.examCenters)}</div>
            <div class="track-kv"><strong>🗣 Exam Language:</strong> ${esc(t.examLanguage)}</div>
            <div class="track-kv"><strong>✅ MCQ Pattern:</strong> ${esc(t.mcqPattern)}</div>
            <div class="track-kv"><strong>📝 Written Pattern:</strong> ${esc(t.writtenPattern)}</div>
            <div class="track-kv"><strong>📚 Reference Textbooks:</strong> ${t.textbooks.map(esc).join('; ')}</div>
            <div class="trick-box">💡 <strong>Smart Strategy:</strong> ${esc(t.smartStrategy)}</div>
          </div>
        `).join('')}
      </div>

      <h3 class="bn-text" style="margin:24px 0 10px;color:var(--navy);">⚖️ গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান — সুপার হাই-ইল্ড অনুচ্ছেদ কুইক শিট (BCS, NSI, Bank &amp; 9th–20th)</h3>
      <table class="blueprint-table bn-text">
        <thead>
          <tr><th>অনুচ্ছেদ</th><th>মূল বিষয়বস্তু (মুখস্থ রাখুন)</th><th>গুরুত্ব / পরীক্ষা</th></tr>
        </thead>
        <tbody>
          ${cat.constitutionQuickSheet.map(c => `
            <tr>
              <td><strong>${esc(c.article)}</strong></td>
              <td>${esc(c.title)}</td>
              <td><span class="bcs-tag">${esc(c.exam)}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  // ==================== VIEW 8: SUBJECT CARE (4-IN-1 TOPIC CAPSULE) ====================
  async function renderSubjectCare() {
    const el = document.getElementById('subjectCareContainer');
    const cat = await ensureCatalogLoaded();

    if (hub.activeSubjectId) {
      const subjMeta = cat.subjects.find(s => s.id === hub.activeSubjectId);
      if (subjMeta && subjMeta.status === 'live') {
        const subjData = await loadSubjectData(subjMeta);
        renderSingleSubjectWorkspace(el, subjMeta, subjData);
        return;
      }
      hub.activeSubjectId = null;
    }

    const groups = ['all', 'BCS Subjects', 'EEE Technical', 'IT & CSE', 'Bank & IBA'];
    const filtered = cat.subjects.filter(s => hub.activeGroup === 'all' || s.group === hub.activeGroup);

    el.innerHTML = `
      <div class="page-header-row">
        <div>
          <h2>📖 Subject Care — BCS, EEE Technical, IT &amp; Bank Full Syllabus</h2>
          <p class="muted bn-text">অফিশিয়াল ২০০ নম্বরের বিসিএস সিলেবাস (১২টি আলাদা সাবজেক্ট), EEE Technical (৫টি), IT/CSE (৪টি) ও Bank/IBA (৩টি) — প্রতিটি অধ্যায়ে পূর্ণাঙ্গ টেক্সটবুক গাইড, টেবিল, MCQ ও লিখিত সমাধান!</p>
        </div>
      </div>

      <div class="chip-group" id="subjGroupChips">
        ${groups.map(g => {
          const cnt = g === 'all' ? cat.subjects.length : cat.subjects.filter(x => x.group === g).length;
          const label = g === 'all' ? `All Subjects (${cnt})` : `${g} (${cnt})`;
          return `<button class="chip ${hub.activeGroup === g ? 'active' : ''}" data-grp="${esc(g)}">${esc(label)}</button>`;
        }).join('')}
      </div>

      <div class="subject-grid">
        ${filtered.map(s => {
          const isLive = s.status === 'live';
          const masteredCount = hub.progress.masteredTopics.filter(k => k.startsWith(s.id + ':')).length;
          const chMatch = String(s.marks || '').match(/(\d+)\s*Ch/i);
          const estTotal = hub.loadedSubjects[s.id]?.topics?.length || (chMatch ? Number(chMatch[1]) : 1);
          const pct = Math.min(100, Math.round((masteredCount / Math.max(1, estTotal)) * 100));
          return `
            <div class="subject-card ${isLive ? '' : 'upcoming'}" data-subjid="${esc(s.id)}" data-live="${isLive ? '1' : '0'}">
              <img class="subj-banner" src="/subject-art/${esc(s.id)}.svg" alt="" width="640" height="280" loading="lazy">
              <div class="track-head">
                <span class="region-pill">${esc(s.group)}</span>
                <span class="bcs-tag">${esc(s.marks || '✓ Live')} ${masteredCount ? '• ' + masteredCount + ' Done' : ''}</span>
              </div>
              <div class="track-title bn-text" title="${esc(s.name)}">${esc(s.icon)} ${esc(s.name)}</div>
              <div class="small muted bn-text">📚 ${esc(s.textbook)}</div>
              <div class="tag-row">${s.exams.map(ex => `<span class="bcs-tag">${esc(ex)}</span>`).join('')}</div>
              ${window.StudyTools?.getSubjectMastery ? `<div class="subj-ladder-row">${window.StudyTools.getSubjectMastery(s.id, masteredCount, estTotal, s.name).html}</div>` : ''}
              ${masteredCount > 0 ? `
                <div class="subj-progress-mini">
                  <div class="subj-progress-meta"><span>সম্পন্ন: ${masteredCount}/${estTotal} অধ্যায়</span><span>${pct}%</span></div>
                  <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    el.querySelectorAll('#subjGroupChips .chip').forEach(ch => {
      ch.addEventListener('click', () => {
        hub.activeGroup = ch.dataset.grp;
        saveNavState();
        renderSubjectCare();
      });
    });

    el.querySelectorAll('.subject-card[data-live="1"]').forEach(card => {
      card.addEventListener('click', () => {
        hub.activeSubjectId = card.dataset.subjid;
        hub.activeTopicIdx = 0;
        hub.activeTopicTab = 'guide';
        hub.topicMcqPage = 1;
        hub.topicPracticeAnswers = {};
        hub.topicSelfAnswers = {};
        saveNavState();
        try {
          appHistory.pushState({ view: 'subject-care', sub: 'subject-book', subjectId: hub.activeSubjectId, topicIdx: 0 }, '', '/subject-care/');
        } catch {}
        renderSubjectCare();
      });
    });
  }

  function renderSingleSubjectWorkspace(el, subjMeta, subjData) {
    const topic = subjData.topics[hub.activeTopicIdx] || subjData.topics[0];
    const topicKey = `${subjMeta.id}:${topic.id}`;
    const isMastered = hub.progress.masteredTopics.includes(topicKey);
    const totalTopics = subjData.topics.length;
    const doneTopics = subjData.topics.filter(t => hub.progress.masteredTopics.includes(`${subjMeta.id}:${t.id}`)).length;

    const activeHl = (hub.activeRefHighlight && hub.activeRefHighlight.sid === subjMeta.id && Number(hub.activeRefHighlight.tidx) === Number(hub.activeTopicIdx) && hub.activeTopicTab === 'guide')
      ? hub.activeRefHighlight
      : null;

    el.innerHTML = `
      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;">
        <button class="btn btn-outline btn-sm" id="btnBackSubjects">← All Subjects</button>
        <div class="row-gap">
          <span class="bcs-tag">Progress: ${doneTopics}/${totalTopics} Topics Revised</span>
          <button class="btn btn-sm ${isMastered ? 'btn-primary' : 'btn-outline'}" id="btnMarkMastered">
            ${isMastered ? '✓ পড়া শেষ (Mastered)' : '☐ পড়া শেষ টিক দিন'}
          </button>
          <button class="btn btn-sm btn-outline" id="btnChapterZen" title="Focus / Zen Reading Mode">🧘 Focus</button>
        </div>
      </div>

      ${activeHl ? `
        <div class="ref-highlight-banner bn-text">
          <div>
            <strong>✨ রেফারেন্স হাইলাইট চালু আছে</strong>
            ${activeHl.correctOpt ? `<span class="small"> — মিলানো উত্তর: <em>${esc(activeHl.correctOpt.slice(0, 70))}</em></span>` : ''}
          </div>
          <div class="row-gap">
            ${activeHl.returnView && activeHl.returnView !== 'subject-care' ? `<button type="button" class="btn btn-primary btn-sm" id="btnReturnToExamSheet">← উত্তরপত্রে ফিরে যান</button>` : ''}
            <button type="button" class="btn btn-outline btn-sm" id="btnClearRefHighlight">✕ হাইলাইট সরান</button>
          </div>
        </div>
      ` : ''}

      <div class="hero-banner" style="padding:20px 24px;margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px;">
          <h2 style="font-size:22px;margin:0;">${esc(subjMeta.icon)} ${esc(subjData.name)}</h2>
          ${window.StudyTools?.getSubjectMastery ? `<div class="hero-ladder-badge">${window.StudyTools.getSubjectMastery(subjMeta.id, doneTopics, totalTopics, subjData.name).html}</div>` : ''}
        </div>
        <p style="font-size:13.5px;margin-top:4px;">📚 Textbooks: ${esc(subjData.textbookRef)}<br/>🎯 Exam Weight: ${esc(subjData.examWeight)}</p>
      </div>

      <div class="topic-pills-row">
        ${subjData.topics.map((t, i) => {
          const done = hub.progress.masteredTopics.includes(`${subjMeta.id}:${t.id}`);
          return `<button class="topic-pill-btn ${i === hub.activeTopicIdx ? 'active' : ''}" data-tidx="${i}">${done ? '✓ ' : ''}${esc(t.title)}</button>`;
        }).join('')}
      </div>

      <div class="study-companion" style="margin-top:0;">
        <div class="study-tabs">
          <button class="study-tab ${hub.activeTopicTab === 'guide' ? 'active' : ''}" data-ttab="guide">📖 Textbook Basics &amp; Formulas</button>
          <button class="study-tab ${hub.activeTopicTab === 'mcq' ? 'active' : ''}" data-ttab="mcq">✅ Topic MCQ Bank (${(topic.mcqs || []).length})</button>
          <button class="study-tab ${hub.activeTopicTab === 'written' ? 'active' : ''}" data-ttab="written">✍️ Detailed Written &amp; Numericals (${(topic.written || []).length})</button>
        </div>
        <div class="study-panel" id="topicStudyPanel">
          ${(hub.activeTopicTab === 'guide' || hub.activeTopicTab === 'written') ? '<div id="chapterHlBarSlot"></div>' : ''}
          ${renderTopicTabBody(topic, subjData.name, subjMeta.id, hub.activeTopicIdx)}
          <div class="chapter-note-box">
            <div class="row-gap" style="justify-content:space-between;">
              <strong style="font-size:13.5px;color:var(--navy);">📝 এই অধ্যায়ের ব্যক্তিগত নোট (Personal Revision Note)</strong>
              <button class="btn btn-sm btn-primary" id="btnSaveChapterNote">💾 Save Note</button>
            </div>
            <textarea id="chapterPersonalNote" class="chapter-note-textarea" placeholder="এই অধ্যায়ের গুরুত্বপূর্ণ সূত্র, শর্টকাট বা মনে রাখার ট্রিক এখানে লিখে Save করুন (Study Tools → Quick Revision Notes-এও পাবেন)...">${esc(window.StudyTools ? window.StudyTools.getChapterNote(topicKey) : '')}</textarea>
          </div>
        </div>
      </div>
    `;

    el.querySelector('#btnBackSubjects').addEventListener('click', () => {
      hub.activeSubjectId = null;
      hub.activeRefHighlight = null;
      saveNavState();
      renderSubjectCare();
    });

    el.querySelector('#btnReturnToExamSheet')?.addEventListener('click', () => {
      const targetView = activeHl?.returnView;
      hub.activeRefHighlight = null;
      if (targetView) {
        const navBtn = document.querySelector(`.nav-item[data-view="${targetView}"]`);
        if (navBtn) navBtn.click();
        else if (window.BCSApp?.switchView) window.BCSApp.switchView(targetView);
      } else {
        renderSubjectCare();
      }
    });

    el.querySelector('#btnClearRefHighlight')?.addEventListener('click', () => {
      hub.activeRefHighlight = null;
      renderSubjectCare();
    });

    el.querySelector('#btnChapterZen')?.addEventListener('click', () => {
      if (window.StudyTools) window.StudyTools.setZenMode(!document.body.classList.contains('zen-mode'));
    });

    el.querySelector('#btnSaveChapterNote')?.addEventListener('click', () => {
      const txt = el.querySelector('#chapterPersonalNote')?.value || '';
      if (window.StudyTools) {
        window.StudyTools.setChapterNote(topicKey, txt, {
          subjectId: subjMeta.id,
          subjectName: subjData.name,
          topicIdx: hub.activeTopicIdx,
          topicTitle: topic.title
        });
      }
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = txt.trim() ? '✅ এই অধ্যায়ের নোট সেভ হয়েছে!' : 'নোট খালি করা হয়েছে।';
        toast.classList.remove('hidden');
        clearTimeout(toast._t);
        toast._t = setTimeout(() => toast.classList.add('hidden'), 2400);
      }
    });

    el.querySelector('#btnMarkMastered').addEventListener('click', () => {
      const set = new Set(hub.progress.masteredTopics);
      if (set.has(topicKey)) set.delete(topicKey);
      else set.add(topicKey);
      hub.progress.masteredTopics = [...set];
      saveProgress();
      if (window.StudyTools?.updateSidebarProgressBadge) window.StudyTools.updateSidebarProgressBadge();
      if (window.BCSCloud?.isLoggedIn()) {
        window.BCSCloud.syncMasteredTopics(hub.progress.masteredTopics);
        if (set.has(topicKey)) window.BCSCloud.awardXp?.(10, 'chapter_mastered');
      }
      renderSubjectCare();
    });

    el.querySelectorAll('.topic-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        hub.activeTopicIdx = Number(btn.dataset.tidx);
        hub.activeRefHighlight = null;
        hub.topicMcqPage = 1;
        hub.topicPracticeAnswers = {};
        hub.topicSelfAnswers = {};
        saveNavState();
        renderSubjectCare();
      });
    });

    el.querySelectorAll('.study-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        hub.activeTopicTab = tab.dataset.ttab;
        if (hub.activeTopicTab !== 'guide') hub.activeRefHighlight = null;
        saveNavState();
        renderSubjectCare();
      });
    });

    bindTopicTabEvents(el, topic, subjData.name);

    const panelEl = el.querySelector('#topicStudyPanel');
    if (panelEl && (hub.activeTopicTab === 'guide' || hub.activeTopicTab === 'written') && window.StudyHighlighter?.mountChapterHighlighter) {
      window.StudyHighlighter.mountChapterHighlighter(panelEl, {
        contextKey: `subject:${subjMeta.id}:${hub.activeTopicIdx}:${hub.activeTopicTab}`,
        subjectId: subjMeta.id,
        subjectName: subjData.name,
        topicIdx: hub.activeTopicIdx,
        topicTitle: topic.title
      });
    }

    if (activeHl && panelEl) {
      applySmartRefHighlight(panelEl, activeHl);
    }
  }

  function renderTopicTabBody(topic, subjName = '', subjId = '', topicIdx = 0) {
    if (hub.activeTopicTab === 'guide') {
      const mr = window.MathRender;
      const fmtInline = (s) => (mr ? mr.formatInlineMath(s) : esc(s));
      const fmtBlock = (s, opts) => (mr ? mr.renderMathBlock(s, opts) : `<pre class="written-solution-pre">${esc(s)}</pre>`);
      const fmtDiag = (id, cap) => (mr && id ? mr.renderDiagram(id, cap) : '');

      const sectionsHtml = Array.isArray(topic.sections) && topic.sections.length > 0
        ? topic.sections.map((sec, si) => `
            <div class="textbook-section">
              <h4 class="tb-sec-heading">📘 ${si + 1}. ${esc(sec.heading)}</h4>
              ${sec.body ? `<p class="tb-sec-body bn-text">${fmtInline(sec.body)}</p>` : ''}
              ${sec.diagram ? fmtDiag(sec.diagram, sec.diagramCaption) : ''}
              ${Array.isArray(sec.bullets) && sec.bullets.length > 0 ? `
                <ul class="tb-bullets bn-text">
                  ${sec.bullets.map(b => `<li>${fmtInline(b)}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          `).join('')
        : '';

      const tablesHtml = Array.isArray(topic.tables) && topic.tables.length > 0
        ? topic.tables.map(tbl => `
            <div class="tb-table-block">
              <h4 class="tb-sub-title">📊 ${esc(tbl.title)}</h4>
              <div style="overflow-x:auto;">
                <table class="formula-table bn-text">
                  <thead><tr>${(tbl.headers || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${(tbl.rows || []).map(row => `<tr>${row.map(cell => `<td style="white-space:pre-line;">${esc(cell)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `).join('')
        : '';

      const workedHtml = Array.isArray(topic.workedExamples) && topic.workedExamples.length > 0
        ? `
            <h4 class="tb-sub-title">🧪 Worked Textbook Examples (ধাপে ধাপে সমাধান — Theraja / Sadiku ফরম্যাট)</h4>
            ${topic.workedExamples.map((ex, ei) => `
              <div class="worked-example-card">
                <div class="written-type">Example ${ei + 1}: ${esc(ex.title)}</div>
                <div class="written-prompt bn-text" style="margin-bottom:6px;">${fmtInline(ex.problem)}</div>
                ${ex.diagram ? fmtDiag(ex.diagram, ex.diagramCaption) : ''}
                ${fmtBlock(ex.steps)}
                ${ex.shortcut ? `<div class="worked-shortcut-box bn-text"><strong>⚡ শর্টকাট / Exam Tip:</strong> ${fmtInline(ex.shortcut)}</div>` : ''}
              </div>
            `).join('')}
          `
        : '';

      const formulasList = Array.isArray(topic.formulas) ? topic.formulas : [];
      const formulasHtml = formulasList.length > 0
        ? (typeof formulasList[0] === 'string'
            ? `
                <h4 class="tb-sub-title">📐 Must-Know Textbook Formulas &amp; Key Rules</h4>
                <table class="formula-table bn-text">
                  <thead><tr><th style="width:52px;">#</th><th>গুরুত্বপূর্ণ সূত্র / ফ্রেমওয়ার্ক / নিয়ম</th></tr></thead>
                  <tbody>
                    ${formulasList.map((f, fi) => `
                      <tr>
                        <td><strong>${fi + 1}</strong></td>
                        <td><span class="formula-code" style="white-space:pre-line;">${fmtInline(typeof f === 'string' ? f : (f.name + ': ' + f.eq))}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `
            : `
                <h4 class="tb-sub-title">📐 Must-Know Textbook Formulas &amp; Key Rules</h4>
                <table class="formula-table bn-text">
                  <thead><tr><th>Concept / Law</th><th>Formula / Key Condition</th></tr></thead>
                  <tbody>
                    ${formulasList.map(f => `
                      <tr>
                        <td><strong>${fmtInline(f.name)}</strong></td>
                        <td><span class="formula-code" style="white-space:pre-line;">${fmtInline(f.eq)}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `)
        : '';

      const trapsHtml = Array.isArray(topic.setterTraps) && topic.setterTraps.length > 0
        ? `
            <h4 style="color:var(--red);margin:18px 0 8px;">🔥 BUET / BIBM / BPSC Question Setter's Favorite Traps</h4>
            ${topic.setterTraps.map(tr => `<div class="trap-card">${esc(tr)}</div>`).join('')}
          `
        : '';

      const fwHtml = topic.uncommonFramework
        ? `
            <div class="framework-card">
              <strong>🧠 কমন না পড়লেও বেসিক থেকে লেখার কৌশল (Uncommon Question Attack Formula):</strong><br/>
              ${esc(topic.uncommonFramework)}
            </div>
          `
        : '';

      return `
        <div class="small muted" style="margin-bottom:10px;">📚 Reference Textbook: <strong>${esc(topic.textbook)}</strong></div>
        <div class="para-bn" style="margin:0 0 16px;font-size:15.5px;">
          <span class="para-bn-label">💡 Chapter Overview (মূল সারসংক্ষেপ)</span>
          ${esc(topic.basicsBn)}
        </div>

        ${sectionsHtml}
        ${tablesHtml}
        ${formulasHtml}
        ${workedHtml}
        ${trapsHtml}
        ${fwHtml}
      `;
    }

    if (hub.activeTopicTab === 'mcq') {
      const letters = ['A', 'B', 'C', 'D'];
      const isRead = hub.topicMcqMode === 'read';
      const isSelf = hub.topicMcqMode === 'self';
      const isPractice = hub.topicMcqMode === 'practice';
      const allMcqs = topic.mcqs || [];
      const pageSize = hub.topicMcqPageSize || 30;
      const totalPages = Math.max(1, Math.ceil(allMcqs.length / pageSize));
      hub.topicMcqPage = Math.min(Math.max(1, hub.topicMcqPage || 1), totalPages);
      const startIdx = (hub.topicMcqPage - 1) * pageSize;
      const endIdx = Math.min(allMcqs.length, startIdx + pageSize);
      const pageSlice = allMcqs.slice(startIdx, endIdx);
      const pagerHtml = buildPagerHtml(hub.topicMcqPage, totalPages, allMcqs.length, startIdx, endIdx, 'topic');

      return `
        <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <div class="chip-group" style="margin:0;">
            <button class="chip ${isRead ? 'active' : ''}" id="btnTopicMcqRead">📖 Read Mode (উত্তর খোলা)</button>
            <button class="chip ${isSelf ? 'active' : ''}" id="btnTopicMcqSelf">🧠 নিজে যাচাই (উত্তর লুকানো)</button>
            <button class="chip ${isPractice ? 'active' : ''}" id="btnTopicMcqPractice">⏱ Practice Mode (Test Yourself)</button>
          </div>
          ${isPractice ? `<button class="btn btn-sm btn-outline" id="btnResetTopicPractice">↺ Reset Answers</button>` : ''}
          ${isSelf ? `<button class="btn btn-sm btn-outline" id="btnResetTopicSelf">↺ সব উত্তর লুকান</button>` : ''}
        </div>

        ${isSelf ? `<div class="self-check-banner bn-text">🧠 <strong>নিজে যাচাই মোড:</strong> আগে মনে মনে উত্তর ভাবুন বা অপশনে ক্লিক করুন — এরপর নিচের <strong>✅ উত্তর ও ব্যাখ্যা দেখুন</strong> বাটনে ক্লিক করে মিলিয়ে নিন!</div>` : ''}

        ${pagerHtml}

        ${pageSlice.map((m, localI) => {
          const i = startIdx + localI;
          const chosen = isSelf ? hub.topicSelfAnswers[i] : hub.topicPracticeAnswers[i];
          const showAns = isRead || chosen !== undefined;
          const showActionBar = isRead || isSelf || chosen !== undefined;
          const optDisabled = isRead || (isPractice && chosen !== undefined);
          return `
            <div class="mcq-card" id="topic-q-${i}">
              <div class="card-meta-top">
                <span class="bcs-tag">Q${i + 1} • ${esc(m.examTag || m.tag || 'BCS / Exam')}</span>
                <div class="row-gap">
                  ${showAns ? '<span class="small muted">✓ Verified Solution</span>' : `<span class="small muted">${isSelf ? 'মনে মনে ভাবুন বা ক্লিক করুন' : 'Click an option'}</span>`}
                  ${showActionBar ? `<button class="report-btn-inline btn-report-topic-mcq" data-ridx="${i}" title="Report issue">🚩</button>` : ''}
                </div>
              </div>
              <div class="mcq-question">${esc(m.q)}</div>
              <div class="mcq-options">
                ${m.options.map((opt, oi) => {
                  let cls = 'mcq-opt';
                  if (showAns) {
                    if (oi === m.ans) cls += ' is-correct';
                    else if (chosen === oi) cls += ' is-wrong';
                  }
                  return `<button class="${cls}" data-qidx="${i}" data-oidx="${oi}" ${optDisabled ? 'disabled' : ''}>
                    <strong>${letters[oi]}.</strong> ${esc(opt)}${showAns && oi === m.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                  </button>`;
                }).join('')}
              </div>
              ${showActionBar ? `<div class="mcq-exp${showAns ? '' : ' hidden'}"><strong>ব্যাখ্যা / Solution:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.exp, { compact: true }) : esc(m.exp)}</div>` : ''}
              ${showActionBar && window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(m, {
                sourceLabel: `${subjName || 'Subject'} — ${topic.title}`,
                fallbackSrc: subjId ? { sid: subjId, sname: String(subjName || subjId).split('(')[0].trim(), tidx: topicIdx, ttitle: topic.title } : null,
                idxKey: `sc_${subjId}_${topicIdx}_${i}`,
                alreadyOpen: showAns
              }) : ''}
            </div>
          `;
        }).join('')}

        ${pagerHtml}
      `;
    }

    // Written tab
    const mrW = window.MathRender;
    return `
      ${topic.uncommonFramework ? `
        <div class="framework-card" style="margin-top:0;">
          <strong>🧠 Uncommon Written Question Attack Framework (কমন না পড়লেও নম্বর পাওয়ার নিয়ম):</strong><br/>
          ${esc(topic.uncommonFramework)}
        </div>
      ` : ''}
      ${(topic.written || []).map((w, i) => {
        const wTitle = w.title || (w.marks ? `BCS Written • ${w.marks} নম্বর` : 'BCS Written / Analytical');
        const wPrompt = w.question || w.q || '';
        const wSol = w.solution || w.modelAnswer || '';
        return `
          <div class="written-card">
            <div class="written-type">✍️ Written Problem ${i + 1} — ${esc(wTitle)}</div>
            <div class="written-prompt bn-text" style="margin-bottom:8px;">${mrW ? mrW.formatInlineMath(wPrompt) : esc(wPrompt)}</div>
            ${w.diagram && mrW ? mrW.renderDiagram(w.diagram, w.diagramCaption) : ''}
            ${w.framework ? `<div class="small muted bn-text" style="margin-bottom:8px;"><strong>📐 উত্তর কাঠামো:</strong> ${esc(w.framework)}</div>` : ''}
            <button class="btn btn-sm btn-primary btn-toggle-sol" data-widx="${i}">👁 Show / Hide Step-by-Step Textbook Solution</button>
            <div class="written-solution-wrap" id="wsol-${i}">${mrW ? mrW.renderMathBlock(wSol) : `<pre class="written-solution-pre">${esc(wSol)}</pre>`}</div>
          </div>
        `;
      }).join('')}
    `;
  }

  function bindTopicTabEvents(el, topic, subjName) {
    const rBtn = el.querySelector('#btnTopicMcqRead');
    const sBtn = el.querySelector('#btnTopicMcqSelf');
    const pBtn = el.querySelector('#btnTopicMcqPractice');
    if (rBtn) rBtn.addEventListener('click', () => { hub.topicMcqMode = 'read'; hub.topicMcqPage = 1; renderSubjectCare(); });
    if (sBtn) sBtn.addEventListener('click', () => { hub.topicMcqMode = 'self'; hub.topicMcqPage = 1; hub.topicSelfAnswers = {}; renderSubjectCare(); });
    if (pBtn) pBtn.addEventListener('click', () => {
      if (window.BCSCloud && !window.BCSCloud.requireAuth(() => { hub.topicMcqMode = 'practice'; hub.topicMcqPage = 1; hub.topicPracticeAnswers = {}; renderSubjectCare(); }, 'টপিক প্র্যাকটিস টেস্ট ও ভুল প্রশ্ন সেভ করতে অনুগ্রহ করে ফ্রি লগইন করুন!')) {
        return;
      }
      hub.topicMcqMode = 'practice';
      hub.topicMcqPage = 1;
      hub.topicPracticeAnswers = {};
      renderSubjectCare();
    });
    const scrollTopicPanel = () => {
      el.querySelector('#topicStudyPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    el.querySelectorAll('[data-pager-prev="topic"]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (hub.topicMcqPage > 1) { hub.topicMcqPage--; renderSubjectCare(); scrollTopicPanel(); }
      });
    });
    el.querySelectorAll('[data-pager-next="topic"]').forEach(btn => {
      btn.addEventListener('click', () => {
        hub.topicMcqPage++; renderSubjectCare(); scrollTopicPanel();
      });
    });
    el.querySelectorAll('[data-pager-jump="topic"]').forEach(sel => {
      sel.addEventListener('change', (e) => {
        hub.topicMcqPage = Number(e.target.value) || 1; renderSubjectCare(); scrollTopicPanel();
      });
    });
    const resetBtn = el.querySelector('#btnResetTopicPractice');
    if (resetBtn) resetBtn.addEventListener('click', () => { hub.topicPracticeAnswers = {}; renderSubjectCare(); });
    const resetSelfBtn = el.querySelector('#btnResetTopicSelf');
    if (resetSelfBtn) resetSelfBtn.addEventListener('click', () => { hub.topicSelfAnswers = {}; renderSubjectCare(); });

    el.querySelectorAll('#topicStudyPanel .mcq-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qidx);
        const oi = Number(btn.dataset.oidx);
        const qObj = topic.mcqs[qi];
        if (!qObj) return;

        if (hub.topicMcqMode === 'self') {
          hub.topicSelfAnswers[qi] = oi;
          const card = btn.closest('.mcq-card');
          if (card) {
            const opts = card.querySelectorAll('.mcq-options .mcq-opt');
            opts.forEach((ob, idx) => {
              ob.classList.remove('is-correct', 'is-wrong');
              ob.querySelector('.mcq-tick-mark')?.remove();
              if (idx === qObj.ans) {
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
          return;
        }

        hub.topicPracticeAnswers[qi] = oi;
        if (oi !== qObj.ans) {
          addMistake(qObj, `${subjName} — ${topic.title}`);
          if (window.BCSCloud?.isLoggedIn()) {
            window.BCSCloud.saveSingleMistake(qObj, subjName, oi);
          }
        }
        renderSubjectCare();
      });
    });

    el.querySelectorAll('.btn-report-topic-mcq').forEach(btn => {
      btn.addEventListener('click', () => {
        const qObj = topic.mcqs[Number(btn.dataset.ridx)];
        if (qObj && window.BCSCloud) window.BCSCloud.reportQuestion(`${subjName} — ${topic.title}`, qObj.q);
      });
    });

    el.querySelectorAll('.btn-toggle-sol').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = el.querySelector(`#wsol-${btn.dataset.widx}`);
        if (box) box.classList.toggle('hidden');
      });
    });

    if (window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(el);
  }

  // ==================== VIEW 9: MULTI-EXAM JOB SOLUTION BANKS (ZERO-LAG 30 Q/PAGE) ====================
  function getFilteredBankQs(bank) {
    const ql = String(hub.bankSearch || '').toLowerCase().trim();
    if (!ql) return bank.questions || [];
    return (bank.questions || []).filter(q =>
      `${q.q} ${q.exp} ${q.tag} ${(q.options || []).join(' ')}`.toLowerCase().includes(ql)
    );
  }

  function renderBankListHost(el, bank) {
    const host = el.querySelector('#bankListHost');
    if (!host) return;

    const filteredQs = getFilteredBankQs(bank);
    const letters = ['A', 'B', 'C', 'D'];
    const bnLetters = ['ক', 'খ', 'গ', 'ঘ'];
    const isBanglaBank = /[\u0980-\u09FF]/.test(bank.questions[0]?.q || '');
    const omrLabels = isBanglaBank ? bnLetters : letters;
    const pageSize = hub.bankPageSize || 30;

    // Update search clear button visibility
    const clrBtn = el.querySelector('#btnBankSearchClear');
    if (clrBtn) clrBtn.style.display = hub.bankSearch ? '' : 'none';

    if (hub.bankMode === 'omr') {
      const omrQs = hub.bankOmrPool.length ? hub.bankOmrPool : filteredQs.slice(0, 30);
      const isLive = !hub.omrSubmitted;
      let scoreHtml = '';
      if (hub.omrSubmitted) {
        let right = 0, wrong = 0, skipped = 0;
        omrQs.forEach((q, qIdx) => {
          const ans = hub.omrAnswers[qIdx];
          if (ans === undefined) skipped++;
          else if (ans === q.ans) right++;
          else wrong++;
        });
        const negCut = wrong * (bank.negMark || 0.25);
        const netScore = Math.max(0, right - negCut).toFixed(2);
        const accNum = (right + wrong) > 0 ? Number(((right / (right + wrong)) * 100).toFixed(1)) : 0;
        const acc = accNum.toFixed(1);
        const tier = accNum >= 80
          ? { icon: '🏆', label: 'মাস্টারি জোন', msg: 'অসাধারণ পারফরম্যান্স! এই ধারাবাহিকতা ধরে রাখলে সাফল্য নিশ্চিত।' }
          : accNum >= 60
            ? { icon: '🚀', label: 'দারুণ অগ্রগতি', msg: 'চমৎকার গতি! যে কয়েকটি প্রশ্ন বাদ পড়েছে সেগুলো দেখলেই স্কোর আরও বাড়বে।' }
            : accNum >= 35
              ? { icon: '📈', label: 'গড়ে উঠছে', msg: 'ভালো চেষ্টা! ব্যাখ্যাগুলো একবার মনোযোগ দিয়ে পড়লেই পরের বারে দারুণ করবেন।' }
              : { icon: '🌱', label: 'ফাউন্ডেশন ধাপ', msg: 'সাহসী শুরু! প্রতিটি অনুশীলনই আপনাকে ১ ধাপ এগিয়ে নিচ্ছে — আজকের শেখাই আগামীর শক্তি!' };
        scoreHtml = `
          <div class="score-banner bn-text">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;">
              <div>
                <span class="growth-banner-pill">${tier.icon} ${tier.label}</span>
                <h3 style="margin:6px 0 2px;color:#fff;">✨ OMR রেজাল্ট প্রকাশিত — ${esc(bank.name)} (${omrQs.length} Q)</h3>
                <p class="small" style="margin:0;opacity:0.95;">${tier.msg}</p>
              </div>
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnBankExitOmr">← Read মোডে ফিরুন</button>
            </div>
            <div class="scorecard-stats">
              <div><span>Net Score</span><strong>${netScore} / ${omrQs.length}</strong></div>
              <div><span>সঠিক ✅</span><strong>${right}</strong></div>
              <div><span>রিভিশনযোগ্য 📖</span><strong>${wrong}</strong></div>
              <div><span>স্কিপ ⏭</span><strong>${skipped}</strong></div>
              <div><span>নেগেটিভ (-${bank.negMark})</span><strong>-${negCut.toFixed(2)}</strong></div>
              <div><span>Accuracy</span><strong>${acc}%</strong></div>
            </div>
            <div class="small" style="opacity:0.92;margin-top:8px;">💡 শেখার বাকি প্রশ্নগুলো স্বয়ংক্রিয়ভাবে আপনার <strong>Mistake-to-Mastery Bank</strong>-এ সংরক্ষিত হয়েছে!</div>
          </div>
          ${window.BCSCloud?.renderPostExamCoachHtml ? window.BCSCloud.renderPostExamCoachHtml(bank.name, right, wrong, skipped) : ''}
          ${window.BCSCloud?.renderConfidenceInsightsHtml ? window.BCSCloud.renderConfidenceInsightsHtml(omrQs, hub.omrAnswers, hub.omrConfidence, 'bankConfBox') : ''}
        `;
      }

      const bankConfAnalysis = (hub.omrSubmitted && window.BCSCloud?.analyzeExamConfidence)
        ? window.BCSCloud.analyzeExamConfidence(omrQs, hub.omrAnswers, hub.omrConfidence)
        : null;

      const showOmrSheet = isLive && hub.bankViewStyle === 'sheet';
      const omrSheetHtml = showOmrSheet ? `
        <aside class="omr-sheet-panel" aria-label="BPSC OMR Bubble Sheet">
          <div class="omr-sheet-head">
            <strong>📄 OMR উত্তরপত্র (Bubble Sheet)</strong>
            <span class="small muted" id="bankSheetFilledCount">${Object.keys(hub.omrAnswers).length}/${omrQs.length} Filled</span>
          </div>
          <div class="omr-sheet-grid">
            ${omrQs.map((q, qIdx) => {
              const chosen = hub.omrAnswers[qIdx];
              const isLocked = hub.strictOmrLock && chosen !== undefined;
              const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
              return `
                <div class="omr-row ${chosen !== undefined ? 'is-filled' : ''} ${isLocked ? 'is-locked' : ''}" data-omr-row="${qIdx}">
                  <button type="button" class="omr-qnum" data-scroll-q="bank-q-${qIdx}" title="Jump to Q${qIdx + 1}">${qIdx + 1}</button>
                  <div class="omr-bubbles">
                    ${[0, 1, 2, 3].map(oi => `
                      <button type="button" class="omr-bubble ${chosen === oi ? 'filled' : ''}" data-bqi="${qIdx}" data-boi="${oi}" ${isLocked ? 'disabled' : ''} aria-label="Q${qIdx + 1} option ${rowLbls[oi]}">${rowLbls[oi]}</button>
                    `).join('')}
                  </div>
                  ${isLocked ? '<span class="omr-lock-ico" title="Locked (Strict OMR)">🔒</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </aside>
      ` : '';

      // Paginate review view when submitted and > 30 Qs
      let displayStart = 0;
      let displayEnd = omrQs.length;
      let reviewPagerHtml = '';
      if (hub.omrSubmitted && omrQs.length > pageSize) {
        const revPages = Math.max(1, Math.ceil(omrQs.length / pageSize));
        hub.bankOmrReviewPage = Math.min(Math.max(1, hub.bankOmrReviewPage || 1), revPages);
        displayStart = (hub.bankOmrReviewPage - 1) * pageSize;
        displayEnd = Math.min(omrQs.length, displayStart + pageSize);
        reviewPagerHtml = buildPagerHtml(hub.bankOmrReviewPage, revPages, omrQs.length, displayStart, displayEnd, 'bankrev');
      }
      const displaySlice = omrQs.slice(displayStart, displayEnd);

      host.innerHTML = `
        ${isLive ? `
          <div class="omr-bar">
            <div>⏱ <strong>OMR Live Exam (${omrQs.length} Q)</strong> • Neg: <strong>-${bank.negMark}</strong> • Answered: <strong id="bankOmrAnsweredCount">${Object.keys(hub.omrAnswers).length}/${omrQs.length}</strong></div>
            <div class="row-gap">
              <div class="chip-group" style="margin:0;">
                <button type="button" class="chip ${hub.bankViewStyle === 'cards' ? 'active' : ''}" id="btnBankStyleCards">📝 Cards</button>
                <button type="button" class="chip ${hub.bankViewStyle === 'sheet' ? 'active' : ''}" id="btnBankStyleSheet">📄 OMR Sheet</button>
              </div>
              <label class="omr-lock-toggle" title="একবার বৃত্ত ভরাট করলে আর পরিবর্তন করা যাবে না">
                <input type="checkbox" id="cbBankStrictLock" ${hub.strictOmrLock ? 'checked' : ''} />
                <span>🔒 Lock</span>
              </label>
              <span id="omrTimerDisplay" style="font-weight:800;font-size:15px;">⏱ ${formatTime(hub.omrTimerSec)}</span>
              <button class="btn btn-sm btn-primary" id="btnSubmitOmr">✓ Submit Exam</button>
            </div>
          </div>
        ` : scoreHtml}

        ${reviewPagerHtml}

        <div class="${showOmrSheet ? 'omr-exam-layout' : ''}">
          <div class="omr-questions-col">
            ${displaySlice.map((q, localIdx) => {
              const qIdx = displayStart + localIdx;
              const chosen = hub.omrAnswers[qIdx];
              const reveal = hub.omrSubmitted;
              const showActionBar = !isLive;
              const isLocked = isLive && hub.strictOmrLock && chosen !== undefined;
              const optDisabled = reveal || isLocked;
              const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
              return `
                <div class="mcq-card" id="bank-q-${qIdx}">
                  <div class="card-meta-top">
                    <div class="row-gap" style="gap:6px;">
                      <span class="bcs-tag">Q${qIdx + 1} • ${esc(q.tag)}</span>
                      ${reveal && bankConfAnalysis?.uncertainByIdx?.[qIdx] ? `<span class="lucky-guess-badge" title="${esc(bankConfAnalysis.uncertainByIdx[qIdx])}">🎲 দ্বিধায় সঠিক</span>` : ''}
                    </div>
                    <div class="row-gap" style="gap:6px;">
                      ${isLive ? `<button type="button" class="doubt-flag-btn ${hub.omrConfidence?.flags?.[qIdx] ? 'is-flagged' : ''}" data-bdoubt="${qIdx}" title="ঐচ্ছিক: দ্বিধা বা আন্দাজ হলে মার্ক করুন">🤔 দ্বিধা</button>` : ''}
                      ${isLive ? `<span class="small bank-q-status" style="color:var(--primary);font-weight:700;">${chosen !== undefined ? (isLocked ? '🔒 Locked' : '● Filled') : ''}</span>` : ''}
                      ${showActionBar ? `<button class="report-btn-inline btn-report-bank-mcq" data-bridx="${qIdx}" title="Report issue">🚩</button>` : ''}
                    </div>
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
                      return `<button class="${cls}" data-bqi="${qIdx}" data-boi="${oi}" ${optDisabled ? 'disabled' : ''}>
                        <strong>${rowLbls[oi] || omrLabels[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                      </button>`;
                    }).join('')}
                  </div>
                  ${showActionBar ? `<div class="mcq-exp"><strong>ব্যাখ্যা / Explanation:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>` : ''}
                  ${showActionBar && window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(q, {
                    sourceLabel: bank.name,
                    fallbackSrc: q.src || null,
                    idxKey: `bankomr_${bank.id}_${qIdx}`,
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
            <button type="button" class="btn btn-primary" id="btnSubmitOmrBottom" style="padding:12px 28px;font-size:15px;">✓ Submit Exam &amp; Publish Result →</button>
          </div>
        ` : ''}
      `;

      host.querySelector('#btnBankExitOmr')?.addEventListener('click', () => {
        stopOmrTimer();
        hub.bankMode = 'read';
        hub.bankOmrPool = [];
        hub.omrSubmitted = false;
        hub.omrAnswers = {};
        renderJobSolution();
      });
      host.querySelector('#btnBankStyleCards')?.addEventListener('click', () => { hub.bankViewStyle = 'cards'; renderBankListHost(el, bank); });
      host.querySelector('#btnBankStyleSheet')?.addEventListener('click', () => { hub.bankViewStyle = 'sheet'; renderBankListHost(el, bank); });
      host.querySelector('#cbBankStrictLock')?.addEventListener('change', (e) => { hub.strictOmrLock = e.target.checked; renderBankListHost(el, bank); });
      host.querySelectorAll('.omr-qnum[data-scroll-q]').forEach(btn => {
        btn.addEventListener('click', () => document.getElementById(btn.dataset.scrollQ)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      });
      host.querySelectorAll('[data-bdoubt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!window.BCSCloud?.toggleConfidenceDoubt) return;
          const on = window.BCSCloud.toggleConfidenceDoubt(hub.omrConfidence, Number(btn.dataset.bdoubt));
          btn.classList.toggle('is-flagged', on);
        });
      });
      host.querySelector('.btn-save-lucky-guesses[data-conf-target="bankConfBox"]')?.addEventListener('click', async (e) => {
        if (!bankConfAnalysis?.luckyGuesses?.length || !window.BCSCloud?.saveLuckyGuessesToBank) return;
        e.currentTarget.disabled = true;
        await window.BCSCloud.saveLuckyGuessesToBank(bankConfAnalysis.luckyGuesses, bank.name);
        e.currentTarget.textContent = '✓ Mistake Lab-এ সেভ হয়েছে!';
      });

      // Zero-lag in-place OMR click updates (0ms DOM rebuild!)
      host.querySelectorAll('[data-bqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (hub.omrSubmitted) return;
          const qIdx = Number(btn.dataset.bqi);
          const oIdx = Number(btn.dataset.boi);
          if (hub.strictOmrLock && hub.omrAnswers[qIdx] !== undefined) return;
          if (window.BCSCloud?.recordConfidenceAnswer) window.BCSCloud.recordConfidenceAnswer(hub.omrConfidence, qIdx, hub.omrAnswers[qIdx], oIdx);
          hub.omrAnswers[qIdx] = oIdx;

          const card = document.getElementById(`bank-q-${qIdx}`);
          if (card) {
            card.querySelectorAll('.mcq-options .mcq-opt').forEach(ob => {
              const isSel = Number(ob.dataset.boi) === oIdx;
              ob.classList.toggle('is-selected', isSel);
              if (hub.strictOmrLock) ob.disabled = true;
            });
            const statusEl = card.querySelector('.bank-q-status');
            if (statusEl) statusEl.textContent = hub.strictOmrLock ? '🔒 Locked' : '● Filled';
          }
          const row = host.querySelector(`.omr-row[data-omr-row="${qIdx}"]`);
          if (row) {
            row.classList.add('is-filled');
            if (hub.strictOmrLock) row.classList.add('is-locked');
            row.querySelectorAll('.omr-bubble').forEach(bb => {
              bb.classList.toggle('filled', Number(bb.dataset.boi) === oIdx);
              if (hub.strictOmrLock) bb.disabled = true;
            });
            if (hub.strictOmrLock && !row.querySelector('.omr-lock-ico')) {
              const ico = document.createElement('span');
              ico.className = 'omr-lock-ico';
              ico.title = 'Locked (Strict OMR)';
              ico.textContent = '🔒';
              row.appendChild(ico);
            }
          }
          const ansCount = Object.keys(hub.omrAnswers).length;
          const barCnt = host.querySelector('#bankOmrAnsweredCount');
          if (barCnt) barCnt.textContent = `${ansCount}/${omrQs.length}`;
          const sheetCnt = host.querySelector('#bankSheetFilledCount');
          if (sheetCnt) sheetCnt.textContent = `${ansCount}/${omrQs.length} Filled`;
        });
      });

      const promptSubmit = () => {
        if (window.BCSCloud?.openExamSubmitConfirm) {
          window.BCSCloud.openExamSubmitConfirm({
            title: bank.name,
            total: omrQs.length,
            answers: hub.omrAnswers,
            doubtFlags: hub.omrConfidence?.flags,
            qIdPrefix: 'bank-q-',
            onConfirm: () => submitOmrExam(bank, omrQs)
          });
        } else {
          submitOmrExam(bank, omrQs);
        }
      };
      host.querySelector('#btnSubmitOmr')?.addEventListener('click', promptSubmit);
      host.querySelector('#btnSubmitOmrBottom')?.addEventListener('click', promptSubmit);

      host.querySelectorAll('.btn-report-bank-mcq').forEach(btn => {
        btn.addEventListener('click', () => {
          const qObj = omrQs[Number(btn.dataset.bridx)];
          if (qObj && window.BCSCloud) window.BCSCloud.reportQuestion(bank.name, qObj.q);
        });
      });

      const scrollHost = () => host.scrollIntoView({ behavior: 'smooth', block: 'start' });
      host.querySelectorAll('[data-pager-prev="bankrev"]').forEach(btn => {
        btn.addEventListener('click', () => { if (hub.bankOmrReviewPage > 1) { hub.bankOmrReviewPage--; renderBankListHost(el, bank); scrollHost(); } });
      });
      host.querySelectorAll('[data-pager-next="bankrev"]').forEach(btn => {
        btn.addEventListener('click', () => { hub.bankOmrReviewPage++; renderBankListHost(el, bank); scrollHost(); });
      });
      host.querySelectorAll('[data-pager-jump="bankrev"]').forEach(sel => {
        sel.addEventListener('change', (e) => { hub.bankOmrReviewPage = Number(e.target.value) || 1; renderBankListHost(el, bank); scrollHost(); });
      });
      if (hub.omrSubmitted && window.BCSCloud?.bindMcqActionBar) window.BCSCloud.bindMcqActionBar(host);
      return;
    }

    // READ & SELF-CHECK MODES (30 Q/page Zero-Lag Smart Pagination)
    const isSelf = hub.bankMode === 'self';
    const totalPages = Math.max(1, Math.ceil(filteredQs.length / pageSize));
    hub.bankPage = Math.min(Math.max(1, hub.bankPage || 1), totalPages);
    const startIdx = (hub.bankPage - 1) * pageSize;
    const endIdx = Math.min(filteredQs.length, startIdx + pageSize);
    const pageSlice = filteredQs.slice(startIdx, endIdx);
    const pagerHtml = buildPagerHtml(hub.bankPage, totalPages, filteredQs.length, startIdx, endIdx, 'bank');

    host.innerHTML = `
      ${hub.bankSearch.trim() ? `<div class="search-result-badge bn-text">🔍 "${esc(hub.bankSearch.trim())}" — মোট ${filteredQs.length}টি প্রশ্ন পাওয়া গেছে</div>` : ''}
      ${isSelf ? `
        <div class="self-check-banner bn-text" style="margin-bottom:12px;">
          🧠 <strong>নিজে যাচাই মোড:</strong> আগে মনে মনে উত্তর ভাবুন বা অপশনে ক্লিক করুন — এরপর নিচের <strong>✅ উত্তর ও ব্যাখ্যা দেখুন</strong> বাটনে ক্লিক করে মিলিয়ে নিন! (সব প্রশ্নের সাথে <strong>📖 বইয়ের উৎস</strong> লিংক করা আছে।)
        </div>
      ` : ''}
      ${filteredQs.length === 0 ? `<div class="empty-state bn-text">এই সার্চে কোনো প্রশ্ন পাওয়া যায়নি। অন্য কোনো শব্দ দিয়ে চেষ্টা করুন।</div>` : `
        ${pagerHtml}
        <div class="omr-questions-col">
          ${pageSlice.map((q, localIdx) => {
            const qIdx = startIdx + localIdx;
            const chosen = hub.bankSelfAnswers[qIdx];
            const reveal = hub.bankMode === 'read' || (isSelf && chosen !== undefined);
            const optDisabled = hub.bankMode === 'read';
            const rowLbls = /[\u0980-\u09FF]/.test(q.q || '') ? bnLetters : letters;
            return `
              <div class="mcq-card" id="bank-q-${qIdx}">
                <div class="card-meta-top">
                  <span class="bcs-tag">Q${qIdx + 1} • ${esc(q.tag)}</span>
                  <button class="report-btn-inline btn-report-bank-mcq" data-bridx="${qIdx}" title="Report issue">🚩</button>
                </div>
                <div class="mcq-question">${esc(q.q)}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (reveal) {
                      if (oi === q.ans) cls += ' is-correct';
                      else if (chosen === oi) cls += ' is-wrong';
                    }
                    return `<button class="${cls}" data-bqi="${qIdx}" data-boi="${oi}" ${optDisabled ? 'disabled' : ''}>
                      <strong>${rowLbls[oi] || omrLabels[oi]}.</strong> ${esc(opt)}${reveal && oi === q.ans ? '<span class="mcq-tick-mark"> ✓</span>' : ''}
                    </button>`;
                  }).join('')}
                </div>
                <div class="mcq-exp${reveal ? '' : ' hidden'}"><strong>ব্যাখ্যা / Explanation:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(q.exp, { compact: true }) : esc(q.exp)}</div>
                ${window.BCSCloud?.renderMcqActionBar ? window.BCSCloud.renderMcqActionBar(q, {
                  sourceLabel: bank.name,
                  fallbackSrc: q.src || null,
                  idxKey: `bank_${bank.id}_${qIdx}`,
                  alreadyOpen: reveal
                }) : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${pagerHtml}
      `}
    `;

    const scrollTopHost = () => host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    host.querySelectorAll('[data-pager-prev="bank"]').forEach(btn => {
      btn.addEventListener('click', () => { if (hub.bankPage > 1) { hub.bankPage--; renderBankListHost(el, bank); scrollTopHost(); } });
    });
    host.querySelectorAll('[data-pager-next="bank"]').forEach(btn => {
      btn.addEventListener('click', () => { hub.bankPage++; renderBankListHost(el, bank); scrollTopHost(); });
    });
    host.querySelectorAll('[data-pager-jump="bank"]').forEach(sel => {
      sel.addEventListener('change', (e) => { hub.bankPage = Number(e.target.value) || 1; renderBankListHost(el, bank); scrollTopHost(); });
    });

    host.querySelectorAll('.btn-report-bank-mcq').forEach(btn => {
      btn.addEventListener('click', () => {
        const qObj = filteredQs[Number(btn.dataset.bridx)];
        if (qObj && window.BCSCloud) window.BCSCloud.reportQuestion(bank.name, qObj.q);
      });
    });

    if (isSelf) {
      host.querySelectorAll('[data-bqi]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qIdx = Number(btn.dataset.bqi);
          const oIdx = Number(btn.dataset.boi);
          const qObj = filteredQs[qIdx];
          if (!qObj) return;
          hub.bankSelfAnswers[qIdx] = oIdx;
          const card = document.getElementById(`bank-q-${qIdx}`);
          if (card) {
            const opts = card.querySelectorAll('.mcq-options .mcq-opt');
            opts.forEach((ob, idx) => {
              ob.classList.remove('is-correct', 'is-wrong');
              ob.querySelector('.mcq-tick-mark')?.remove();
              if (idx === qObj.ans) {
                ob.classList.add('is-correct');
                const tk = document.createElement('span');
                tk.className = 'mcq-tick-mark';
                tk.textContent = ' ✓';
                ob.appendChild(tk);
              } else if (idx === oIdx) {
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

  async function renderJobSolution() {
    const el = document.getElementById('jobSolutionContainer');
    const idx = await ensureBanksIndexLoaded();
    const activeMeta = idx.banks.find(b => b.id === hub.activeBankId) || idx.banks[0];
    if (!hub.loadedBanks[activeMeta.id]) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>${esc(activeMeta.name)} প্রস্তুত হচ্ছে...</span></div>`;
    }
    const bank = await loadSingleBank(activeMeta.id);
    if (!bank) {
      el.innerHTML = `<div class="trap-card">প্রশ্নব্যাংক লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে রিফ্রেশ করুন।</div>`;
      return;
    }

    el.innerHTML = `
      <div class="page-header-row" style="flex-wrap:wrap;gap:10px;">
        <div>
          <h2>💼 Multi-Exam Job Solution Question Banks</h2>
          <p class="muted bn-text">⚡ জিরো-ল্যাগ স্প্লিট ব্যাংক (${idx.totalQuestions} যাচাইকৃত প্রশ্ন • প্রতি পেজে ৩০টি • ${Math.round(((idx.totalWithSrc || 0) / Math.max(1, idx.totalQuestions)) * 100)}% সরাসরি বইয়ের উৎসে লিংকড)!</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenExamArchiveShortcut">🗂️ BCS 10th–50th ও Multi-Filter Archive →</button>
      </div>

      <div class="topic-pills-row" style="margin-top:4px;">
        ${idx.banks.map(b => `
          <button class="topic-pill-btn ${b.id === bank.id ? 'active' : ''}" data-bankid="${esc(b.id)}">
            ${esc(b.name)} (${b.count})
          </button>
        `).join('')}
      </div>

      <div class="reader-toolbar" style="justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div class="row-gap" style="flex-wrap:wrap;">
          <button class="btn btn-sm ${hub.bankMode === 'read' ? 'btn-primary' : 'btn-outline'}" id="btnBankReadMode">📖 Read Mode</button>
          <button class="btn btn-sm ${hub.bankMode === 'self' ? 'btn-primary' : 'btn-outline'}" id="btnBankSelfMode">🧠 নিজে যাচাই (উত্তর লুকানো)</button>
          <div class="bank-omr-picker">
            <select id="bankOmrCountSel" class="pager-select" title="OMR পরীক্ষার প্রশ্ন সংখ্যা">
              <option value="30" ${hub.bankOmrCount === 30 ? 'selected' : ''}>এই পেজের ৩০টি</option>
              <option value="50" ${hub.bankOmrCount === 50 ? 'selected' : ''}>৫০টি (র‍্যান্ডম)</option>
              <option value="100" ${hub.bankOmrCount === 100 ? 'selected' : ''}>১০০টি (র‍্যান্ডম)</option>
              <option value="200" ${hub.bankOmrCount === 200 ? 'selected' : ''}>২০০টি (BCS ফুল)</option>
            </select>
            <button class="btn btn-sm ${hub.bankMode === 'omr' ? 'btn-primary' : 'btn-outline'}" id="btnBankOmrMode">⏱ Start OMR (-${bank.negMark} Neg)</button>
          </div>
        </div>
        <div class="bank-search-wrap">
          <input type="text" id="bankSearchInput" class="text-input" value="${esc(hub.bankSearch)}" placeholder="Search questions in this bank..." />
          <button type="button" class="bank-search-clear" id="btnBankSearchClear" title="Clear search" style="${hub.bankSearch ? '' : 'display:none;'}">✕</button>
        </div>
      </div>

      <div class="info-callout" style="margin-bottom:14px;">
        <strong>${esc(bank.name)}</strong> — <span class="bcs-tag">${esc(bank.language)}</span> <span class="bcs-tag">✓ ${bank.questions.length}টি যাচাইকৃত প্রশ্ন</span> <span class="bcs-tag">⚡ ৩০ Q/পেজ</span> <span class="bcs-tag">📖 ১০০% বইয়ের উৎস লিংকড</span><br/>
        <span class="small bn-text">${esc(bank.desc)}</span>
      </div>

      <div id="bankListHost"></div>
    `;

    el.querySelector('#btnOpenExamArchiveShortcut')?.addEventListener('click', () => {
      document.querySelector('.nav-item[data-view="exam-archive"]')?.click();
    });

    el.querySelectorAll('.topic-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stopOmrTimer();
        clearTimeout(hub.bankSearchTimer);
        hub.activeBankId = btn.dataset.bankid;
        hub.bankMode = 'read';
        hub.bankPage = 1;
        hub.bankSearch = '';
        hub.bankOmrPool = [];
        hub.bankSelfAnswers = {};
        hub.omrAnswers = {};
        hub.omrSubmitted = false;
        saveNavState();
        renderJobSolution();
      });
    });

    el.querySelector('#btnBankReadMode').addEventListener('click', () => {
      stopOmrTimer();
      hub.bankMode = 'read';
      hub.bankOmrPool = [];
      renderJobSolution();
    });

    el.querySelector('#btnBankSelfMode')?.addEventListener('click', () => {
      stopOmrTimer();
      hub.bankMode = 'self';
      hub.bankOmrPool = [];
      hub.bankSelfAnswers = {};
      renderJobSolution();
    });

    el.querySelector('#bankOmrCountSel')?.addEventListener('change', (e) => {
      hub.bankOmrCount = Number(e.target.value) || 30;
    });

    el.querySelector('#btnBankOmrMode').addEventListener('click', () => {
      const startFn = () => {
        const filteredNow = getFilteredBankQs(bank);
        if (!filteredNow.length) return;
        const cnt = Number(hub.bankOmrCount || 30);
        let pool;
        if (cnt === 30) {
          const s = (Math.max(1, hub.bankPage || 1) - 1) * (hub.bankPageSize || 30);
          pool = filteredNow.slice(s, s + 30);
          if (!pool.length) pool = filteredNow.slice(0, 30);
        } else {
          pool = shuffleArr(filteredNow).slice(0, Math.min(cnt, filteredNow.length));
        }
        hub.bankMode = 'omr';
        hub.bankOmrPool = pool;
        hub.bankOmrReviewPage = 1;
        hub.omrAnswers = {};
        hub.omrSubmitted = false;
        hub.omrStartTs = Date.now();
        hub.omrTimerSec = Math.max(300, Math.min(7200, pool.length * 45));
        hub.omrConfidence = window.BCSCloud?.createConfidenceTracker ? window.BCSCloud.createConfidenceTracker() : null;
        startOmrTimer(bank, pool);
        renderJobSolution();
      };
      if (window.BCSCloud && !window.BCSCloud.requireAuth(startFn, 'লাইভ OMR পরীক্ষা দিতে, রেজাল্ট পাবলিশ করতে ও লিডারবোর্ডে যুক্ত হতে ফ্রি লগইন করুন!')) {
        return;
      }
      startFn();
    });

    const searchInp = el.querySelector('#bankSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        const val = e.target.value;
        clearTimeout(hub.bankSearchTimer);
        const clr = el.querySelector('#btnBankSearchClear');
        if (clr) clr.style.display = val ? '' : 'none';
        hub.bankSearchTimer = setTimeout(() => {
          hub.bankSearch = val;
          hub.bankPage = 1;
          hub.bankSelfAnswers = {};
          if (hub.bankMode === 'omr') return;
          renderBankListHost(el, bank);
        }, 180);
      });
    }

    el.querySelector('#btnBankSearchClear')?.addEventListener('click', () => {
      clearTimeout(hub.bankSearchTimer);
      hub.bankSearch = '';
      hub.bankPage = 1;
      hub.bankSelfAnswers = {};
      if (searchInp) { searchInp.value = ''; searchInp.focus(); }
      renderBankListHost(el, bank);
    });

    renderBankListHost(el, bank);
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function stopOmrTimer() {
    if (hub.omrInterval) {
      clearInterval(hub.omrInterval);
      hub.omrInterval = null;
    }
  }

  function startOmrTimer(bank, qs) {
    stopOmrTimer();
    hub.omrInterval = setInterval(() => {
      hub.omrTimerSec--;
      const disp = document.getElementById('omrTimerDisplay');
      if (disp) disp.textContent = '⏱ ' + formatTime(Math.max(0, hub.omrTimerSec));
      if (hub.omrTimerSec <= 0) {
        submitOmrExam(bank, qs);
      }
    }, 1000);
  }

  async function submitOmrExam(bank, qs) {
    window.BCSCloud?.closeExamSubmitConfirm?.();
    stopOmrTimer();
    hub.omrSubmitted = true;
    hub.bankOmrReviewPage = 1;
    qs.forEach((q, idx) => {
      const chosen = hub.omrAnswers[idx];
      if (chosen !== undefined && chosen !== q.ans) {
        addMistake(q, bank.name);
      }
    });
    if (window.BCSCloud?.isLoggedIn()) {
      const durationSec = Math.round((Date.now() - (hub.omrStartTs || Date.now())) / 1000);
      window.BCSCloud.saveExamAttempt({
        category: bank.id,
        title: bank.name,
        questions: qs.map(q => ({ ...q, subjectName: q.tag || bank.name })),
        answers: hub.omrAnswers,
        negMark: bank.negMark || 0.25,
        durationSec
      }).catch(() => {});
    }
    renderJobSolution();
  }

  // ==================== VIEW 10: MISTAKE BANK ====================
  function renderMistakeBank() {
    if (window.BCSCloud?.renderCloudMistakeBank) {
      window.BCSCloud.renderCloudMistakeBank();
      return;
    }
    const el = document.getElementById('mistakeBankContainer');
    const list = hub.progress.mistakes || [];
    const letters = ['A', 'B', 'C', 'D'];

    el.innerHTML = `
      <div class="page-header-row">
        <div>
          <h2>❌ Mistake Bank (ভুল প্রশ্ন ব্যাংক — Rapid Revision)</h2>
          <p class="muted bn-text">Subject Care বা Job Solution OMR পরীক্ষায় যে প্রশ্নগুলো ভুল করবেন, সেগুলো স্বয়ংক্রিয়ভাবে এখানে জমা হবে।</p>
        </div>
        ${list.length > 0 ? `<button class="btn btn-outline btn-sm" id="btnClearMistakes">🗑 Clear All Mistakes</button>` : ''}
      </div>

      ${list.length === 0 ? `<div class="empty-state">🎉 এখনো কোনো ভুল প্রশ্ন জমা হয়নি! <strong>Subject Care (Practice Mode)</strong> বা <strong>Job Solution (OMR Mode)</strong>-এ প্র্যাকটিস করলে ভুল প্রশ্নগুলো এখানে সেভ হবে।</div>` : list.map((m, i) => `
        <div class="mcq-card">
          <div class="card-meta-top">
            <span class="bcs-tag">${esc(m.sourceLabel || m.tag || 'Exam')}</span>
            <button class="close-btn btn-del-mistake" data-midx="${i}" title="Remove once mastered">✓ Mastered (Remove)</button>
          </div>
          <div class="mcq-question">${esc(m.q)}</div>
          <div class="mcq-options">
            ${(m.options || []).map((opt, oi) => `
              <div class="mcq-opt ${oi === m.ans ? 'is-correct' : ''}" style="cursor:default;">
                <strong>${letters[oi]}.</strong> ${esc(opt)} ${oi === m.ans ? ' ✓' : ''}
              </div>
            `).join('')}
          </div>
          <div class="mcq-exp"><strong>ব্যাখ্যা:</strong> ${window.MathRender ? window.MathRender.renderMathBlock(m.exp, { compact: true }) : esc(m.exp)}</div>
        </div>
      `).join('')}
    `;

    const clearBtn = el.querySelector('#btnClearMistakes');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        hub.progress.mistakes = [];
        saveProgress();
        renderMistakeBank();
      });
    }
    el.querySelectorAll('.btn-del-mistake').forEach(btn => {
      btn.addEventListener('click', () => {
        hub.progress.mistakes.splice(Number(btn.dataset.midx), 1);
        saveProgress();
        renderMistakeBank();
      });
    });
  }

  // ==================== SMART REFERENCE HIGHLIGHTER & RIGHT-SIDE DRAWER ====================
  const HL_STOPWORDS = new Set([
    'এবং','অথবা','কিন্তু','তবে','যদি','তাহলে','কারণ','কোনটি','কোন','কত','কী','কি','কে','কবে','কোথায়','কেন','হয়','হয়','নয়','নয়','করা','করে','হবে','ছিল','আছে','নেই','থেকে','জন্য','সাথে','দ্বারা','দিয়ে','দিয়ে','হিসেবে','এর','ও','বা','না','যে','এই','সেই','তার','তাদের','বলে','বলা','সঠিক','উত্তর','ব্যাখ্যা','নিচের','কোনো','একটি','হলো','হচ্ছে',
    'the','and','for','with','that','this','from','which','what','who','when','where','why','how','are','was','were','has','have','had','not','but','can','will','its','into','than','then','also','does','did','been','being','about','most','more','following','correct','answer','option','true','false','given','formula','value'
  ]);

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function extractHighlightTerms(refObj) {
    const cleanOpt = String(refObj?.correctOpt || '')
      .replace(/^[A-Dক-ঘ][.)\s]+/, '')
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .trim();
    const rawBlob = `${refObj?.qText || ''} ${refObj?.expText || ''}`;

    const exactPhrases = [];
    if (cleanOpt.length >= 2 && cleanOpt.length <= 80) exactPhrases.push(cleanOpt);
    const quotes = rawBlob.match(/['"‘’“”`]([^'"‘’“”`]{2,40})['"‘’“”`]/g) || [];
    quotes.forEach(q => {
      const inner = q.slice(1, -1).trim();
      if (inner.length >= 2 && !HL_STOPWORDS.has(inner.toLowerCase())) exactPhrases.push(inner);
    });
    const articles = rawBlob.match(/(?:অনুচ্ছেদ\s*[\d০-৯]+|Article\s*\d+|\b(?:1[89]\d\d|20\d\d)\b)/gi) || [];
    articles.forEach(a => exactPhrases.push(a.trim()));

    const tokenSet = new Set();
    const addTokens = (txt) => {
      String(txt || '')
        .split(/[\s,.;:!?()[\]{}"'‘’“”`/\\|+=×÷−—–•]+/)
        .map(t => t.trim())
        .filter(t => t.length >= 3 && !HL_STOPWORDS.has(t.toLowerCase()))
        .forEach(t => tokenSet.add(t));
    };
    addTokens(cleanOpt);
    addTokens(refObj?.qText || '');
    addTokens(String(refObj?.expText || '').slice(0, 220));

    return {
      exactPhrases: [...new Set(exactPhrases)].filter(Boolean).sort((a, b) => b.length - a.length).slice(0, 12),
      tokens: [...tokenSet].sort((a, b) => b.length - a.length).slice(0, 22),
      cleanOpt: cleanOpt.toLowerCase()
    };
  }

  function wrapMatchesInElement(el, patterns) {
    if (!el || !patterns.length) return 0;
    let wrapped = 0;
    const combined = new RegExp(`(${patterns.map(escapeRegExp).join('|')})`, 'gi');
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('mark.src-ref-hl, svg, script, style, .m-frac, .m-sub, .m-sup')) return NodeFilter.FILTER_REJECT;
        return node.nodeValue && node.nodeValue.trim().length >= 2 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    for (const node of textNodes) {
      const text = node.nodeValue;
      combined.lastIndex = 0;
      if (!combined.test(text)) continue;
      combined.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = combined.exec(text)) !== null) {
        if (match.index > lastIdx) frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        const mark = document.createElement('mark');
        mark.className = 'src-ref-hl';
        mark.textContent = match[0];
        frag.appendChild(mark);
        lastIdx = match.index + match[0].length;
        wrapped++;
        if (wrapped >= 18) break;
      }
      if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      node.parentNode?.replaceChild(frag, node);
      if (wrapped >= 18) break;
    }
    return wrapped;
  }

  function applySmartRefHighlight(container, refObj) {
    if (!container || !refObj) return 0;
    const { exactPhrases, tokens, cleanOpt } = extractHighlightTerms(refObj);
    const candidates = [...container.querySelectorAll('.tb-bullets li, .formula-table tbody tr, .tb-sec-body, .para-bn, .worked-example-card')];
    const scored = [];

    for (const el of candidates) {
      const txt = (el.textContent || '').toLowerCase();
      if (!txt) continue;
      let score = 0;
      if (cleanOpt && cleanOpt.length >= 2 && txt.includes(cleanOpt)) score += 20;
      for (const p of exactPhrases) {
        if (txt.includes(p.toLowerCase())) score += 8;
      }
      for (const tok of tokens) {
        if (txt.includes(tok.toLowerCase())) score += 2;
      }
      if (score >= 4) scored.push({ el, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const topBlocks = scored.slice(0, 2);
    const highlightPatterns = [...exactPhrases, ...tokens].slice(0, 14);
    let totalMarks = 0;
    topBlocks.forEach(({ el }) => {
      el.classList.add('src-ref-hit-block');
      totalMarks += wrapMatchesInElement(el, highlightPatterns);
    });

    if (topBlocks[0]?.el) {
      setTimeout(() => {
        topBlocks[0].el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
    return totalMarks;
  }

  function closeSourceRefDrawer() {
    document.getElementById('sourceRefDrawer')?.classList.add('hidden');
    document.getElementById('srcDrawerBackdrop')?.classList.add('hidden');
  }

  async function openSourceReferenceDrawer(refObj) {
    const drawer = document.getElementById('sourceRefDrawer');
    const backdrop = document.getElementById('srcDrawerBackdrop');
    const tagEl = document.getElementById('srcDrawerBookTag');
    const titleEl = document.getElementById('srcDrawerTitle');
    const ctxEl = document.getElementById('srcDrawerContext');
    const bodyEl = document.getElementById('srcDrawerBody');
    const fullBtn = document.getElementById('btnSrcDrawerFullBook');
    if (!drawer || !bodyEl) return;

    drawer.classList.remove('hidden');
    backdrop?.classList.remove('hidden');
    bodyEl.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>মূল বইয়ের প্রাসঙ্গিক অংশ প্রস্তুত হচ্ছে...</span></div>`;
    if (ctxEl) {
      ctxEl.innerHTML = refObj.correctOpt
        ? `<strong>✅ সঠিক উত্তর:</strong> ${esc(refObj.correctOpt)} <span class="small muted">• নিচে মিলানো লাইনটি হাইলাইট করা হয়েছে</span>`
        : `<span class="small muted">মূল বইয়ের প্রাসঙ্গিক অধ্যায় দেখানো হচ্ছে</span>`;
    }

    const cat = await ensureCatalogLoaded();
    const subjMeta = (cat.subjects || []).find(s => s.id === refObj.sid);
    if (!subjMeta) {
      bodyEl.innerHTML = `<div class="trap-card">বইটি খুঁজে পাওয়া যায়নি।</div>`;
      return;
    }

    if (tagEl) tagEl.textContent = `📖 ${subjMeta.icon || ''} ${subjMeta.name.split('(')[0].trim()}`;
    const subjData = await loadSubjectData(subjMeta);
    const tidx = Math.min(Math.max(0, Number(refObj.tidx || 0)), Math.max(0, (subjData.topics || []).length - 1));
    const topic = subjData.topics[tidx];
    if (titleEl) titleEl.textContent = topic?.title || subjData.name;

    const prevTab = hub.activeTopicTab;
    hub.activeTopicTab = 'guide';
    bodyEl.innerHTML = renderTopicTabBody(topic, subjData.name, subjMeta.id, tidx);
    hub.activeTopicTab = prevTab;

    const hitCount = applySmartRefHighlight(bodyEl, refObj);
    if (ctxEl && hitCount === 0 && refObj.correctOpt) {
      ctxEl.innerHTML = `<strong>✅ সঠিক উত্তর:</strong> ${esc(refObj.correctOpt)} <span class="small muted">• অধ্যায়টি নিচে সংযুক্ত আছে</span>`;
    }

    if (fullBtn) {
      const freshBtn = fullBtn.cloneNode(true);
      fullBtn.parentNode.replaceChild(freshBtn, fullBtn);
      freshBtn.addEventListener('click', () => {
        const currentView = window.BCSApp?.getState?.()?.activeView || '';
        closeSourceRefDrawer();
        document.getElementById('examReviewModal')?.classList.add('hidden');
        window.openStudySubjectTopic(subjMeta.id, tidx, {
          ...refObj,
          sid: subjMeta.id,
          tidx,
          returnView: currentView
        });
      });
    }
  }

  document.getElementById('btnCloseSrcDrawer')?.addEventListener('click', closeSourceRefDrawer);
  document.getElementById('srcDrawerBackdrop')?.addEventListener('click', closeSourceRefDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('sourceRefDrawer')?.classList.contains('hidden')) {
      closeSourceRefDrawer();
    }
  });

  // Hook into existing navigation clicks seamlessly
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if (v !== 'subject-care') hub.activeRefHighlight = null;
      if (v === 'exam-tracks') renderExamTracks();
      if (v === 'subject-care') renderSubjectCare();
      if (v === 'job-solution') renderJobSolution();
      if (v === 'mistake-bank') renderMistakeBank();
    });
  });

  window.StudyHub = {
    refreshProgressFromStorage: () => {
      hub.progress = loadProgress();
      updateBadges();
      const scView = document.getElementById('view-subject-care');
      if (scView && scView.classList.contains('active')) renderSubjectCare();
    },
    renderView: (v) => {
      if (v === 'exam-tracks') renderExamTracks();
      if (v === 'subject-care') renderSubjectCare();
      if (v === 'job-solution') renderJobSolution();
      if (v === 'mistake-bank') renderMistakeBank();
    },
    restoreFromHistory: (stObj = {}) => {
      if (stObj.sub === 'subject-book' && stObj.subjectId) {
        hub.activeSubjectId = stObj.subjectId;
        hub.activeTopicIdx = Number(stObj.topicIdx || 0);
      } else {
        hub.activeSubjectId = null;
        hub.activeRefHighlight = null;
      }
      saveNavState();
      renderSubjectCare();
    }
  };

  window.openSourceReferenceDrawer = openSourceReferenceDrawer;
  window.closeSourceRefDrawer = closeSourceRefDrawer;

  window.openStudySubjectTopic = (subjectId, topicIdx = 0, refHighlight = null) => {
    hub.activeSubjectId = subjectId;
    hub.activeTopicIdx = Number(topicIdx || 0);
    hub.activeTopicTab = 'guide';
    hub.activeRefHighlight = refHighlight ? { ...refHighlight, sid: subjectId, tidx: Number(topicIdx || 0) } : null;
    hub.topicPracticeAnswers = {};
    saveNavState();
    const btn = document.querySelector('.nav-item[data-view="subject-care"]');
    if (btn) btn.click();
    else renderSubjectCare();
  };

  // Preload badge counts and render default landing view (Subject Care) immediately
  updateBadges();
  ensureCatalogLoaded().then(() => {
    const scView = document.getElementById('view-subject-care');
    if (scView && scView.classList.contains('active')) {
      renderSubjectCare();
    }
  }).catch(() => {});
  ensureBanksIndexLoaded().catch(() => {});
})();
