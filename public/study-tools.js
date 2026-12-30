// Study Tools Suite for অধ্যবসায়:
// 1) Collapsible Accordion Sidebar + Standalone Profile + Auto-Expand Active Group
// 2) Clickable Brand Logo Refresh
// 3) 4 Eye-Care Study Themes (Mint Sage / Warm Paper / Calm Sky / Midnight Slate)
// 4) Zen / Focus Reading Mode (Hide Sidebar + Centered Book Layout)
// 5) Syllabus Progress Tracker (Synced with Subject Care masteredTopics & Supabase)
// 6) Built-in Pomodoro Study Timer + Daily Goal + 7-Day Activity Chart + Live Topbar Pill
// 7) Quick Revision Notes & Scratchpad + Per-Chapter Personal Notes

(function () {
  const THEME_KEY = 'oddhoboshay_theme_v1';
  const SIDEBAR_GROUPS_KEY = 'oddhoboshay_sidebar_groups_v1';
  const NOTES_KEY = 'oddhoboshay_quick_notes_v1';
  const POMO_KEY = 'oddhoboshay_pomodoro_v1';
  const PROGRESS_KEY = 'bcs_hub_study_progress_v1';
  const ASSET_VER = '20261229v69';

  const VALID_THEMES = ['mint', 'paper', 'sky', 'dark'];
  const THEME_LABELS = {
    mint: '📘 Study Light',
    paper: '📜 Warm Paper',
    sky: '🌊 Calm Sky',
    dark: '🌙 Study Night'
  };

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function notify(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  // ==================== 1. CLICKABLE LOGO REFRESH ====================
  function initLogoRefresh() {
    const brand = document.getElementById('brandLogoRefresh');
    if (!brand) return;
    const doRefresh = () => {
      brand.style.opacity = '0.75';
      try {
        sessionStorage.setItem('bcs_hub_active_view', 'home');
      } catch {}
      notify('অধ্যবসায় রিফ্রেশ হচ্ছে — হোম পেজ খোলা হচ্ছে...');
      setTimeout(() => window.location.assign('/'), 120);
    };
    brand.addEventListener('click', doRefresh);
    brand.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        doRefresh();
      }
    });
  }

  // ==================== 2. 4-THEME EYE-CARE PICKER ====================
  function applyTheme(themeId, silent = false) {
    const chosen = VALID_THEMES.includes(themeId) ? themeId : 'mint';
    document.documentElement.setAttribute('data-theme', chosen);
    try { localStorage.setItem(THEME_KEY, chosen); } catch {}
    document.querySelectorAll('.theme-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themeChoice === chosen);
    });
    const toggleBtn = document.getElementById('btnThemeToggle');
    if (toggleBtn) {
      const iconMap = { mint: '🌿', paper: '📜', sky: '🌊', dark: '🌙' };
      toggleBtn.textContent = iconMap[chosen] || '🎨';
      toggleBtn.title = `বর্তমান থিম: ${THEME_LABELS[chosen]} (ক্লিক করে পরিবর্তন করুন)`;
    }
    if (!silent) notify(`থিম পরিবর্তন হয়েছে: ${THEME_LABELS[chosen]}`);
  }

  function initThemePicker() {
    let saved = 'mint';
    try {
      const raw = localStorage.getItem(THEME_KEY);
      if (raw && VALID_THEMES.includes(raw)) saved = raw;
    } catch {}
    applyTheme(saved, true);

    const wrap = document.getElementById('themePickerWrap');
    const btn = document.getElementById('btnThemeToggle');
    const menu = document.getElementById('themePickerMenu');
    if (!wrap || !btn || !menu) return;

    // Replace any old click listener cleanly by cloning the button
    const freshBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(freshBtn, btn);
    applyTheme(saved, true);

    freshBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !willOpen);
      freshBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    menu.querySelectorAll('.theme-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        applyTheme(opt.dataset.themeChoice);
        menu.classList.add('hidden');
        freshBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target) && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        freshBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ==================== 3. COLLAPSIBLE ACCORDION SIDEBAR ====================
  function saveOpenGroups() {
    const openIds = [...document.querySelectorAll('.nav-group.open')].map(g => g.dataset.group);
    try { localStorage.setItem(SIDEBAR_GROUPS_KEY, JSON.stringify(openIds)); } catch {}
  }

  // Slide between the real heights, so opening and closing look the same
  function slideGroup(groupEl, isOpen) {
    const items = groupEl.querySelector('.nav-group-items');
    if (!items || !items.animate || groupEl.classList.contains('open') === isOpen) return;
    if (document.readyState !== 'complete' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const read = () => {
      const css = getComputedStyle(items);
      return { height: `${items.getBoundingClientRect().height}px`, paddingTop: css.paddingTop, paddingBottom: css.paddingBottom, opacity: css.opacity };
    };
    const from = read(); // mid-animation values too, so a fast second click does not jump
    items.getAnimations().forEach(a => a.cancel());
    groupEl.classList.toggle('open', isOpen);
    const to = read();
    items.animate(
      [{ ...from, maxHeight: 'none', transform: 'none' }, { ...to, maxHeight: 'none', transform: 'none' }],
      { duration: 260, easing: 'ease' }
    );
  }

  function setGroupOpen(groupEl, isOpen) {
    if (!groupEl) return;
    if (isOpen) {
      document.querySelectorAll('.nav-group.open').forEach(g => {
        if (g !== groupEl) setGroupOpen(g, false);
      });
    }
    slideGroup(groupEl, isOpen);
    groupEl.classList.toggle('open', isOpen);
    const toggle = groupEl.querySelector('.nav-group-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function collapseAllGroups(save = true) {
    document.querySelectorAll('.nav-group').forEach(g => setGroupOpen(g, false));
    if (save) saveOpenGroups();
  }

  function expandGroupForView(viewName) {
    if (!viewName || viewName === 'profile' || viewName === 'admin') return;
    const item = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (!item) return;
    const grp = item.closest('.nav-group');
    if (grp) {
      setGroupOpen(grp, true);
      saveOpenGroups();
    }
  }

  function isReloadLanding() {
    try {
      if (sessionStorage.getItem('oddhoboshay_force_profile') === '1') return true;
      const navEntry = performance.getEntriesByType?.('navigation')?.[0];
      return navEntry?.type === 'reload' || Boolean(performance.navigation && performance.navigation.type === 1);
    } catch { return false; }
  }

  function initAccordionSidebar() {
    const reloadToProfile = isReloadLanding();
    if (reloadToProfile) {
      collapseAllGroups(true);
    } else {
      // Restore saved open groups (default: only 'study-hub' open when browsing Study Hub)
      try {
        const saved = JSON.parse(localStorage.getItem(SIDEBAR_GROUPS_KEY) || 'null');
        if (Array.isArray(saved)) {
          const groups = [...document.querySelectorAll('.nav-group')];
          const openGroup = groups.find(g => saved.includes(g.dataset.group));
          groups.forEach(g => setGroupOpen(g, g === openGroup));
        } else {
          const activeNav = document.querySelector('.nav-item.active');
          if (activeNav?.dataset.view) expandGroupForView(activeNav.dataset.view);
        }
      } catch {}
    }

    document.querySelectorAll('.nav-group-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const grp = btn.closest('.nav-group');
        const currentlyOpen = grp.classList.contains('open');
        // Accordion feel: toggle clicked group smoothly
        setGroupOpen(grp, !currentlyOpen);
        saveOpenGroups();
      });
    });

    // Daily 10-MCQ Challenge shortcut inside Live Exams dropdown
    const dailyNav = document.getElementById('navDailyChallengeBtn');
    if (dailyNav) {
      dailyNav.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (window.BCSApp?.switchView) window.BCSApp.switchView('custom-exam');
        expandGroupForView('custom-exam');
        setTimeout(() => {
          const trigger = document.getElementById('btnStartDailyChallenge');
          if (trigger) trigger.click();
          else if (window.BCSCloud && !window.BCSCloud.isLoggedIn()) {
            window.BCSCloud.requireAuth(() => {
              const t2 = document.getElementById('btnStartDailyChallenge');
              if (t2) t2.click();
            }, '⚡ Daily 10-MCQ Challenge দিতে অনুগ্রহ করে ফ্রি লগইন করুন!');
          }
        }, 120);
      }, true);
    }

    // Hook all nav-item clicks to ensure parent group stays open and render Study Tools views
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const v = item.dataset.view;
        if (!v || v === 'daily-challenge') return;
        expandGroupForView(v);
        if (v === 'syllabus-tracker') renderSyllabusTracker();
        if (v === 'study-timer') renderStudyTimer();
        if (v === 'quick-notes') renderQuickNotes();
        if (v === 'flashcards' && window.FlashcardsHub?.render) window.FlashcardsHub.render();
      });
    });

    // Only auto-expand active view's group when NOT reloading onto Profile
    if (!reloadToProfile) {
      const activeNav = document.querySelector('.nav-item.active');
      if (activeNav?.dataset.view && activeNav.dataset.view !== 'profile' && activeNav.dataset.view !== 'admin') {
        expandGroupForView(activeNav.dataset.view);
      }
    }
  }

  // ==================== 4. ZEN MODE (DESKTOP) + OFF-CANVAS DRAWER (MOBILE) ====================
  function isMobileViewport() {
    return window.innerWidth <= 1040;
  }

  function openMobileDrawer() {
    document.body.classList.add('mobile-drawer-open');
    document.getElementById('mobileDrawerBackdrop')?.classList.remove('hidden');
  }

  function closeMobileDrawer() {
    document.body.classList.remove('mobile-drawer-open');
    document.getElementById('mobileDrawerBackdrop')?.classList.add('hidden');
  }

  function setZenMode(enabled, silent = false) {
    if (isMobileViewport()) {
      if (enabled) openMobileDrawer();
      else closeMobileDrawer();
      return;
    }
    document.body.classList.toggle('zen-mode', enabled);
    const chip = document.getElementById('btnExitZenChip');
    if (chip) chip.classList.toggle('hidden', !enabled);
    const topBtn = document.getElementById('btnZenMode');
    if (topBtn) {
      topBtn.classList.toggle('active', enabled);
      topBtn.textContent = enabled ? '🧘' : '☰';
      topBtn.title = enabled ? 'Zen Mode চালু আছে — সাইডবার ফেরত আনতে ক্লিক করুন' : 'Zen / Focus Reading Mode (সাইডবার লুকান)';
    }
    if (!silent) notify(enabled ? '🧘 Zen Reading Mode চালু হয়েছে (Esc চাপলে ফিরে আসবে)' : 'সাইডবার পুনরায় চালু হয়েছে');
  }

  function initZenMode() {
    const topBtn = document.getElementById('btnZenMode');
    const exitChip = document.getElementById('btnExitZenChip');
    const backdrop = document.getElementById('mobileDrawerBackdrop');
    const closeDrawerBtn = document.getElementById('btnCloseMobileDrawer');
    const sidebar = document.getElementById('appSidebar');

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        if (isMobileViewport()) {
          if (document.body.classList.contains('mobile-drawer-open')) closeMobileDrawer();
          else openMobileDrawer();
        } else if (document.getElementById('view-editorials')?.classList.contains('active')) {
          const isOpen = document.body.classList.toggle('ed-sidebar-open');
          topBtn.classList.toggle('active', isOpen);
          topBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          const edBtn = document.getElementById('btnToggleEditorialSidebar');
          if (edBtn) {
            edBtn.classList.toggle('active', isOpen);
            edBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            const icon = edBtn.querySelector('.est-icon');
            const label = edBtn.querySelector('.est-label');
            if (icon) icon.textContent = isOpen ? '✕' : '☰';
            if (label) label.textContent = isOpen ? 'লুকান' : 'ফিল্টার ও মেনু';
          }
        } else {
          setZenMode(!document.body.classList.contains('zen-mode'));
        }
      });
    }
    if (exitChip) exitChip.addEventListener('click', () => setZenMode(false));
    if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('#sidebarNavMenu .nav-item').forEach(item => {
      item.addEventListener('click', () => {
        if (isMobileViewport()) closeMobileDrawer();
      });
    });

    if (sidebar) {
      let startX = 0;
      sidebar.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
      sidebar.addEventListener('touchend', (e) => {
        if (!isMobileViewport() || !document.body.classList.contains('mobile-drawer-open')) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (dx < -55) closeMobileDrawer();
      }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.body.classList.contains('mobile-drawer-open')) closeMobileDrawer();
        else if (document.body.classList.contains('zen-mode')) setZenMode(false);
      }
    });

    window.addEventListener('resize', () => {
      if (!isMobileViewport() && document.body.classList.contains('mobile-drawer-open')) {
        closeMobileDrawer();
      }
    });
  }

  // ==================== 4B. MOBILE BOTTOM NAV & INSTANT PHONE LOGIN UX ====================
  function syncMobileAuthUI(isLoggedIn) {
    const strip = document.getElementById('mobileGuestLoginStrip');
    if (strip) strip.classList.toggle('hidden', Boolean(isLoggedIn));

    const accIcon = document.getElementById('mbnAccountIcon');
    const accLabel = document.getElementById('mbnAccountLabel');
    if (accIcon && accLabel) {
      if (isLoggedIn) {
        accIcon.textContent = '👤';
        accLabel.textContent = 'Profile';
      } else {
        accIcon.textContent = '🔐';
        accLabel.textContent = 'Login';
      }
    }
  }

  function syncMobileBottomActive(viewName) {
    const mapToTab = {
      'home': 'home',
      'about': 'home',
      'subject-care': 'subject-care',
      'job-solution': 'subject-care',
      'exam-tracks': 'subject-care',
      'bookmarks': 'subject-care',
      'career-guide': 'subject-care',
      'viva-hub': 'subject-care',
      'written-archive': 'subject-care',
      'higher-study': 'subject-care',
      'ielts-hub': 'subject-care',
      'exam-archive': 'subject-care',
      'custom-exam': 'custom-exam',
      'mistake-bank': 'custom-exam',
      'leaderboard': 'custom-exam',
      'editorials': 'editorials',
      'current-affairs': 'editorials',
      'vocab': 'editorials',
      'spelling': 'editorials',
      'blueprint': 'editorials',
      'syllabus-tracker': 'syllabus-tracker',
      'study-timer': 'syllabus-tracker',
      'quick-notes': 'syllabus-tracker',
      'flashcards': 'syllabus-tracker',
      'pdf-vault': 'syllabus-tracker',
      'typing-office': 'syllabus-tracker',
      'profile': 'account',
      'admin': 'account'
    };
    const activeKey = mapToTab[viewName] || 'subject-care';
    document.querySelectorAll('#mobileBottomNav .mbn-item').forEach(btn => {
      const k = btn.dataset.mbnView || btn.dataset.mbnAction;
      btn.classList.toggle('active', k === activeKey);
    });
  }

  function initMobileExperience() {
    document.getElementById('btnMobileQuickLogin')?.addEventListener('click', () => {
      if (window.BCSCloud?.openAuthModal) window.BCSCloud.openAuthModal('login');
    });
    document.getElementById('btnMobileQuickSignup')?.addEventListener('click', () => {
      if (window.BCSCloud?.openAuthModal) window.BCSCloud.openAuthModal('signup');
    });

    document.querySelectorAll('#mobileBottomNav .mbn-item').forEach(btn => {
      btn.addEventListener('click', () => {
        closeMobileDrawer();
        const action = btn.dataset.mbnAction;
        if (action === 'account') {
          if (window.BCSCloud?.isLoggedIn && window.BCSCloud.isLoggedIn()) {
            const nav = document.querySelector('.nav-item[data-view="profile"]');
            if (nav) nav.click();
          } else if (window.BCSCloud?.openAuthModal) {
            window.BCSCloud.openAuthModal('login');
          }
          return;
        }
        const targetView = btn.dataset.mbnView;
        if (targetView) {
          const nav = document.querySelector(`.nav-item[data-view="${targetView}"]`);
          if (nav) nav.click();
          else if (window.BCSApp?.switchView) window.BCSApp.switchView(targetView);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        if (item.dataset.view) syncMobileBottomActive(item.dataset.view);
      });
    });

    setTimeout(() => {
      const logged = Boolean(window.BCSCloud?.isLoggedIn && window.BCSCloud.isLoggedIn());
      syncMobileAuthUI(logged);
    }, 120);
  }

  // ==================== 5. SYLLABUS PROGRESS TRACKER ====================
  let trackerCache = { catalog: null, subjectsData: {}, filterGroup: 'all', expandedSubjectId: null };

  function loadMasteredList() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      return Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : [];
    } catch { return []; }
  }

  function toggleMasteredTopic(topicKey) {
    let parsed = { masteredTopics: [], mistakes: [] };
    try { parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch {}
    const set = new Set(Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : []);
    if (set.has(topicKey)) set.delete(topicKey);
    else set.add(topicKey);
    parsed.masteredTopics = [...set];
    if (!Array.isArray(parsed.mistakes)) parsed.mistakes = [];
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(parsed)); } catch {}
    if (window.BCSCloud?.isLoggedIn()) window.BCSCloud.syncMasteredTopics(parsed.masteredTopics);
    if (window.StudyHub?.refreshProgressFromStorage) window.StudyHub.refreshProgressFromStorage();
    updateSidebarProgressBadge();
  }

  async function ensureAllSubjectsForTracker() {
    if (!trackerCache.catalog) {
      const res = await fetch(`/data/study/catalog.json?v=${ASSET_VER}`, { cache: 'no-cache' });
      trackerCache.catalog = await res.json();
    }
    const missing = trackerCache.catalog.subjects.filter(s => s.status === 'live' && !trackerCache.subjectsData[s.id]);
    if (missing.length > 0) {
      await Promise.all(missing.map(async s => {
        try {
          const r = await fetch(`/data/study/${s.file}?v=${ASSET_VER}`, { cache: 'no-cache' });
          trackerCache.subjectsData[s.id] = await r.json();
        } catch {}
      }));
    }
    return trackerCache.catalog;
  }

  async function updateSidebarProgressBadge() {
    const badge = document.getElementById('navProgressPct');
    if (!badge) return;
    const mastered = loadMasteredList();
    // Fast calculation using BCS 12 subjects once loaded, or approximate until loaded
    const bcsSubjs = (trackerCache.catalog?.subjects || []).filter(s => s.group === 'BCS Subjects');
    if (bcsSubjs.length > 0) {
      let total = 0, done = 0;
      bcsSubjs.forEach(s => {
        const d = trackerCache.subjectsData[s.id];
        if (!d) return;
        (d.topics || []).forEach(t => {
          total++;
          if (mastered.includes(`${s.id}:${t.id}`)) done++;
        });
      });
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      badge.textContent = `${pct}%`;
    } else {
      const pct = Math.min(100, Math.round((mastered.length / 122) * 100));
      badge.textContent = `${pct}%`;
    }
  }

  async function renderSyllabusTracker() {
    const el = document.getElementById('syllabusTrackerContainer');
    if (!el) return;
    el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>সিলেবাস প্রগ্রেস প্রস্তুত হচ্ছে...</span></div>`;
    const catalog = await ensureAllSubjectsForTracker();
    const mastered = new Set(loadMasteredList());

    let bcsTotal = 0, bcsDone = 0, allTotal = 0, allDone = 0;
    const rows = catalog.subjects.map(s => {
      const data = trackerCache.subjectsData[s.id];
      const topics = data?.topics || [];
      const done = topics.filter(t => mastered.has(`${s.id}:${t.id}`)).length;
      const pct = topics.length > 0 ? Math.round((done / topics.length) * 100) : 0;
      allTotal += topics.length;
      allDone += done;
      if (s.group === 'BCS Subjects') {
        bcsTotal += topics.length;
        bcsDone += done;
      }
      return { meta: s, topics, done, total: topics.length, pct };
    });

    const bcsPct = bcsTotal > 0 ? Math.round((bcsDone / bcsTotal) * 100) : 0;
    const allPct = allTotal > 0 ? Math.round((allDone / allTotal) * 100) : 0;
    const groups = ['all', 'BCS Subjects', 'EEE Technical', 'IT & CSE', 'Bank & IBA'];
    const filtered = trackerCache.filterGroup === 'all' ? rows : rows.filter(r => r.meta.group === trackerCache.filterGroup);
    updateSidebarProgressBadge();

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <h2>📊 Syllabus Progress Tracker — বিসিএস ও জব প্রস্তুতি ট্র্যাকার</h2>
        <p>প্রতিটি অধ্যায় পড়া শেষ হলে টিক দিন — আপনার সম্পূর্ণ প্রস্তুতির অগ্রগতি লাইভ প্রগ্রেস বারে দেখুন এবং যেকোনো অধ্যায়ে ১ ক্লিকে জাম্প করুন।</p>
      </div>

      <div class="tracker-summary-grid">
        <div class="tracker-kpi-card">
          <div class="tracker-kpi-label">🏛️ BCS ২০০ নম্বর প্রস্তুতি</div>
          <div class="tracker-kpi-value">${bcsPct}%</div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${bcsPct}%"></div></div>
          <div class="small muted" style="margin-top:6px;">${bcsDone} / ${bcsTotal} অধ্যায় সম্পন্ন</div>
        </div>
        <div class="tracker-kpi-card">
          <div class="tracker-kpi-label">📚 মোট সব সাবজেক্ট (২৪ বই)</div>
          <div class="tracker-kpi-value">${allPct}%</div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${allPct}%"></div></div>
          <div class="small muted" style="margin-top:6px;">${allDone} / ${allTotal} অধ্যায় সম্পন্ন</div>
        </div>
        <div class="tracker-kpi-card">
          <div class="tracker-kpi-label">✅ সম্পূর্ণ শেষ সাবজেক্ট</div>
          <div class="tracker-kpi-value">${rows.filter(r => r.total > 0 && r.done === r.total).length} / ${rows.length}</div>
          <div class="small muted">প্রতিটি টিক ক্লাউড/ব্রাউজারে সেভ থাকে</div>
        </div>
      </div>

      <div class="chip-group" style="margin-bottom:16px;">
        ${groups.map(g => `<button class="chip ${trackerCache.filterGroup === g ? 'active' : ''}" data-tgroup="${esc(g)}">${g === 'all' ? 'All Tracks (24)' : esc(g)}</button>`).join('')}
      </div>

      <div class="tracker-subject-list">
        ${filtered.map(r => {
          const isOpen = trackerCache.expandedSubjectId === r.meta.id;
          return `
            <div class="tracker-subject-card">
              <div class="tracker-subject-head" data-tsubj="${esc(r.meta.id)}">
                <div style="flex:1;min-width:220px;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="font-size:15.5px;color:var(--navy);">${esc(r.meta.icon)} ${esc(r.meta.name)}</strong>
                    <span class="bcs-tag">${r.done}/${r.total} অধ্যায় (${r.pct}%)</span>
                    ${getSubjectMastery(r.meta.id, r.done, r.total, r.meta.name).html}
                  </div>
                  <div class="progress-bar-track" style="margin-top:8px;max-width:460px;">
                    <div class="progress-bar-fill" style="width:${r.pct}%"></div>
                  </div>
                </div>
                <div class="row-gap">
                  <button class="btn btn-sm btn-outline btn-open-subj-direct" data-osubj="${esc(r.meta.id)}">📖 পড়ুন</button>
                  <span class="small muted" style="font-weight:700;">${isOpen ? '▲ বন্ধ করুন' : '▼ অধ্যায় দেখুন'}</span>
                </div>
              </div>

              ${isOpen ? `
                <div class="tracker-chapter-list">
                  ${r.topics.map((t, ti) => {
                    const key = `${r.meta.id}:${t.id}`;
                    const checked = mastered.has(key);
                    return `
                      <div class="tracker-chapter-row ${checked ? 'is-done' : ''}">
                        <label class="tracker-check-label">
                          <input type="checkbox" class="tracker-cb" data-tkey="${esc(key)}" ${checked ? 'checked' : ''} />
                          <span>${esc(t.title)}</span>
                        </label>
                        <button class="btn btn-sm btn-outline btn-jump-chapter" data-jsubj="${esc(r.meta.id)}" data-jidx="${ti}">পড়ুন →</button>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    el.querySelectorAll('[data-tgroup]').forEach(btn => {
      btn.addEventListener('click', () => {
        trackerCache.filterGroup = btn.dataset.tgroup;
        renderSyllabusTracker();
      });
    });

    el.querySelectorAll('.tracker-subject-head').forEach(head => {
      head.addEventListener('click', (e) => {
        if (e.target.closest('.btn-open-subj-direct')) return;
        const sid = head.dataset.tsubj;
        trackerCache.expandedSubjectId = trackerCache.expandedSubjectId === sid ? null : sid;
        renderSyllabusTracker();
      });
    });

    el.querySelectorAll('.btn-open-subj-direct').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(btn.dataset.osubj, 0);
      });
    });

    el.querySelectorAll('.btn-jump-chapter').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(btn.dataset.jsubj, Number(btn.dataset.jidx));
      });
    });

    el.querySelectorAll('.tracker-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        toggleMasteredTopic(cb.dataset.tkey);
        renderSyllabusTracker();
      });
    });
  }

  function getSubjectMastery(subjId, doneChapters, totalChapters, subjName = '') {
    const tot = Math.max(1, Number(totalChapters || 10));
    const done = Math.max(0, Number(doneChapters || 0));
    const chPct = Math.min(100, (done / tot) * 100);
    const examInfo = window.BCSCloud?.getSubjectAccuracyFor?.(subjName || subjId, subjId) || null;
    let score = Math.round(chPct);
    if (examInfo && examInfo.attempted > 0) {
      score = Math.min(100, Math.round(chPct * 0.55 + Number(examInfo.acc || 0) * 0.45));
      if (score < 12) score = 12;
    }

    let tier;
    if (score >= 85) {
      tier = { key: 'ready', steps: 4, icon: '🏆', label: 'Exam Ready' };
    } else if (score >= 60) {
      tier = { key: 'mastered', steps: 3, icon: '🏅', label: 'Mastered' };
    } else if (score >= 30) {
      tier = { key: 'proficient', steps: 2, icon: '⚡', label: 'Proficient' };
    } else if (score > 0 || done > 0) {
      tier = { key: 'familiar', steps: 1, icon: '📘', label: 'Familiar' };
    } else {
      tier = { key: 'new', steps: 0, icon: '🌱', label: 'শুরু করুন' };
    }

    const segs = [1, 2, 3, 4].map(n => `<i class="ml-seg ${n <= tier.steps ? `is-on tier-${tier.key}` : ''}"></i>`).join('');
    const html = `
      <span class="mastery-ladder-wrap" title="Skill Mastery Score: ${score}%${examInfo ? ` (Exam Accuracy: ${examInfo.acc}%)` : ''}">
        <span class="ml-steps">${segs}</span>
        <span class="ml-pill tier-${tier.key}">${tier.icon} ${tier.label}</span>
      </span>
    `;
    return { ...tier, score, html };
  }

  // ==================== 6. POMODORO STUDY TIMER & DAILY GOAL ====================
  function loadPomoData() {
    try {
      const parsed = JSON.parse(localStorage.getItem(POMO_KEY) || '{}');
      return {
        dailyGoalMin: Number(parsed.dailyGoalMin) || 120,
        studyMin: Number(parsed.studyMin) || 25,
        breakMin: Number(parsed.breakMin) || 5,
        subject: parsed.subject || 'BCS সাধারণ প্রস্তুতি',
        soundOn: parsed.soundOn !== false,
        history: parsed.history && typeof parsed.history === 'object' ? parsed.history : {}
      };
    } catch {
      return { dailyGoalMin: 120, studyMin: 25, breakMin: 5, subject: 'BCS সাধারণ প্রস্তুতি', soundOn: true, history: {} };
    }
  }

  const pomoData = loadPomoData();
  const pomoState = {
    phase: 'study', // 'study' | 'break'
    totalSec: pomoData.studyMin * 60,
    remainSec: pomoData.studyMin * 60,
    running: false,
    interval: null
  };

  function savePomoData() {
    try { localStorage.setItem(POMO_KEY, JSON.stringify(pomoData)); } catch {}
    if (window.BCSCloud?.isLoggedIn?.()) {
      window.BCSCloud.syncStudyState?.({ pomodoro_data: pomoData });
    }
  }

  function playGentleChime() {
    if (!pomoData.soundOn) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.14 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.38);
      });
    } catch {}
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function syncTimerDisplays() {
    const mmss = formatMMSS(pomoState.remainSec);
    const pill = document.getElementById('topbarTimerPill');
    const pillText = document.getElementById('topbarTimerText');
    const navBadge = document.getElementById('navTimerBadge');
    if (pill && pillText) {
      pillText.textContent = mmss;
      pill.classList.toggle('hidden', !pomoState.running && pomoState.remainSec === pomoState.totalSec);
      pill.classList.toggle('is-running', pomoState.running);
    }
    if (navBadge) {
      navBadge.textContent = pomoState.running ? mmss : `${pomoData.studyMin}m`;
    }
    const disp = document.getElementById('pomoTimeDisplay');
    const fg = document.getElementById('pomoRingFg');
    if (disp) disp.textContent = mmss;
    if (fg) {
      const C = 2 * Math.PI * 100;
      const frac = pomoState.totalSec > 0 ? pomoState.remainSec / pomoState.totalSec : 0;
      fg.style.strokeDashoffset = String(C * (1 - frac));
    }
  }

  function completePomoPhase() {
    clearInterval(pomoState.interval);
    pomoState.running = false;
    playGentleChime();
    if (pomoState.phase === 'study') {
      const tk = todayKey();
      if (!pomoData.history[tk]) pomoData.history[tk] = { minutes: 0, sessions: 0 };
      pomoData.history[tk].minutes += pomoData.studyMin;
      pomoData.history[tk].sessions += 1;
      savePomoData();
      if (window.BCSCloud?.isLoggedIn?.()) window.BCSCloud.awardXp?.(15, 'pomodoro');
      notify(`🎉 দারুণ! ${pomoData.studyMin} মিনিটের স্টাডি সেশন সম্পন্ন (+15 XP) — এবার ${pomoData.breakMin} মিনিট বিশ্রাম নিন!`);
      pomoState.phase = 'break';
      pomoState.totalSec = pomoData.breakMin * 60;
      pomoState.remainSec = pomoState.totalSec;
    } else {
      notify('⚡ বিশ্রাম শেষ! নতুন স্টাডি সেশন শুরু করতে প্রস্তুত।');
      pomoState.phase = 'study';
      pomoState.totalSec = pomoData.studyMin * 60;
      pomoState.remainSec = pomoState.totalSec;
    }
    syncTimerDisplays();
    if (document.getElementById('view-study-timer')?.classList.contains('active')) renderStudyTimer();
  }

  function startPausePomo() {
    if (pomoState.running) {
      clearInterval(pomoState.interval);
      pomoState.running = false;
    } else {
      pomoState.running = true;
      pomoState.interval = setInterval(() => {
        pomoState.remainSec--;
        syncTimerDisplays();
        if (pomoState.remainSec <= 0) completePomoPhase();
      }, 1000);
    }
    syncTimerDisplays();
    if (document.getElementById('view-study-timer')?.classList.contains('active')) renderStudyTimer();
  }

  function resetPomo(studyMin = pomoData.studyMin, breakMin = pomoData.breakMin, phase = 'study') {
    clearInterval(pomoState.interval);
    pomoState.running = false;
    pomoData.studyMin = studyMin;
    pomoData.breakMin = breakMin;
    savePomoData();
    pomoState.phase = phase;
    pomoState.totalSec = (phase === 'study' ? studyMin : breakMin) * 60;
    pomoState.remainSec = pomoState.totalSec;
    syncTimerDisplays();
    if (document.getElementById('view-study-timer')?.classList.contains('active')) renderStudyTimer();
  }

  function getLast7DaysStats() {
    const days = [];
    const shortNames = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const rec = pomoData.history[key] || { minutes: 0, sessions: 0 };
      days.push({ key, label: shortNames[d.getDay()], minutes: rec.minutes, sessions: rec.sessions, isToday: i === 0 });
    }
    return days;
  }

  function renderStudyTimer() {
    const el = document.getElementById('studyTimerContainer');
    if (!el) return;
    const tk = todayKey();
    const todayRec = pomoData.history[tk] || { minutes: 0, sessions: 0 };
    const goalPct = Math.min(100, Math.round((todayRec.minutes / Math.max(1, pomoData.dailyGoalMin)) * 100));
    const week = getLast7DaysStats();
    const maxMin = Math.max(pomoData.dailyGoalMin, ...week.map(w => w.minutes), 30);
    const totalWeekMin = week.reduce((s, w) => s + w.minutes, 0);
    const C = 2 * Math.PI * 100;
    const frac = pomoState.totalSec > 0 ? pomoState.remainSec / pomoState.totalSec : 0;
    const dashOffset = C * (1 - frac);

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;">
          <h2>🍅 Pomodoro Study Timer &amp; Daily Goal</h2>
          <span class="sync-status-pill">${window.BCSCloud?.isLoggedIn?.() ? '☁️ Cloud Synced' : '💾 Local Only'}</span>
        </div>
        <p>মনোযোগ ধরে রেখে পড়ার বৈজ্ঞানিক পদ্ধতি — টাইমার চালু রেখে Subject Care বা Editorials পড়তে পারবেন, টপবারে লাইভ সময় দেখাবে!${window.BCSCloud?.isLoggedIn?.() ? '' : ' (লগইন করলে পিসি ও ফোনে একসাথে সিঙ্ক থাকবে)'}</p>
      </div>

      <div class="pomo-grid">
        <div class="pomo-card">
          <div class="chip-group" style="justify-content:center;">
            <button class="chip ${pomoData.studyMin === 25 && pomoData.breakMin === 5 ? 'active' : ''}" data-preset="25-5">🍅 Classic 25/5</button>
            <button class="chip ${pomoData.studyMin === 50 && pomoData.breakMin === 10 ? 'active' : ''}" data-preset="50-10">🔥 Deep BCS 50/10</button>
            <button class="chip ${pomoData.studyMin === 15 && pomoData.breakMin === 3 ? 'active' : ''}" data-preset="15-3">⚡ Quick Drill 15/3</button>
          </div>

          <div class="pomo-ring-wrap ${pomoState.phase === 'break' ? 'is-break' : ''}">
            <svg class="pomo-ring-svg" viewBox="0 0 230 230">
              <circle class="pomo-ring-bg" cx="115" cy="115" r="100"></circle>
              <circle class="pomo-ring-fg" id="pomoRingFg" cx="115" cy="115" r="100"
                stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"></circle>
            </svg>
            <div class="pomo-ring-center">
              <span class="pomo-phase-pill">${pomoState.phase === 'study' ? '📚 Focus Study' : '☕ Short Break'}</span>
              <div class="pomo-time-display" id="pomoTimeDisplay">${formatMMSS(pomoState.remainSec)}</div>
              <div class="pomo-sub-tag">${esc(pomoData.subject)}</div>
            </div>
          </div>

          <div class="row-gap" style="justify-content:center;">
            <button class="btn btn-primary" id="btnPomoStartPause" style="min-width:130px;justify-content:center;">
              ${pomoState.running ? '⏸ Pause' : '▶ Start Focus'}
            </button>
            <button class="btn btn-outline" id="btnPomoReset">↺ Reset</button>
            <button class="btn btn-outline btn-sm" id="btnPomoSwitchPhase">⇄ ${pomoState.phase === 'study' ? 'Break' : 'Study'}</button>
          </div>

          <div class="row-gap" style="width:100%;justify-content:center;padding-top:8px;border-top:1px solid var(--border);">
            <select id="pomoSubjectSelect" class="select-input" style="max-width:230px;">
              ${['BCS সাধারণ প্রস্তুতি', 'বাংলা সাহিত্য ও ব্যাকরণ', 'English Literature & Grammar', 'বাংলাদেশ ও আন্তর্জাতিক', 'গাণিতিক যুক্তি ও মানসিক দক্ষতা', 'সাধারণ বিজ্ঞান ও ICT', 'EEE Technical / Power', 'Bank & IT Preparation']
                .map(s => `<option value="${esc(s)}" ${pomoData.subject === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
            <button class="btn btn-outline btn-sm" id="btnPomoSound">${pomoData.soundOn ? '🔔 Sound On' : '🔕 Muted'}</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="tracker-kpi-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="tracker-kpi-label">🎯 আজকের স্টাডি লক্ষ্য (Daily Goal)</span>
              <span class="bcs-tag">${goalPct}%</span>
            </div>
            <div class="tracker-kpi-value">${todayRec.minutes} <span style="font-size:15px;font-weight:600;color:var(--ink-muted);">/ ${pomoData.dailyGoalMin} মিনিট</span></div>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${goalPct}%"></div></div>
            <div class="row-gap" style="justify-content:space-between;margin-top:10px;">
              <span class="small muted">আজকের সম্পন্ন সেশন: <strong>${todayRec.sessions}টি</strong></span>
              <div class="row-gap">
                <button class="btn btn-outline btn-sm" id="btnLogManual15">+১৫ মি. যোগ</button>
                <select id="pomoGoalSelect" class="select-input" style="width:auto;padding:4px 8px;font-size:12px;">
                  ${[60, 90, 120, 180, 240, 300, 360].map(g => `<option value="${g}" ${pomoData.dailyGoalMin === g ? 'selected' : ''}>লক্ষ্য: ${g} মি.</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="tracker-kpi-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="tracker-kpi-label">📈 গত ৭ দিনের স্টাডি চার্ট</span>
              <span class="small muted">মোট <strong>${totalWeekMin} মিনিট</strong></span>
            </div>
            <div class="pomo-week-bars">
              ${week.map(w => {
                const h = Math.max(6, Math.round((w.minutes / maxMin) * 84));
                return `
                  <div class="pomo-bar-col ${w.isToday ? 'is-today' : ''}" title="${w.key}: ${w.minutes} মিনিট (${w.sessions} সেশন)">
                    <span class="small muted" style="font-size:10px;">${w.minutes > 0 ? w.minutes + 'm' : ''}</span>
                    <div class="pomo-bar-fill" style="height:${h}px;"></div>
                    <span class="pomo-bar-label">${w.label}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [s, b] = btn.dataset.preset.split('-').map(Number);
        resetPomo(s, b, 'study');
      });
    });
    el.querySelector('#btnPomoStartPause')?.addEventListener('click', startPausePomo);
    el.querySelector('#btnPomoReset')?.addEventListener('click', () => resetPomo(pomoData.studyMin, pomoData.breakMin, pomoState.phase));
    el.querySelector('#btnPomoSwitchPhase')?.addEventListener('click', () => resetPomo(pomoData.studyMin, pomoData.breakMin, pomoState.phase === 'study' ? 'break' : 'study'));
    el.querySelector('#pomoSubjectSelect')?.addEventListener('change', (e) => {
      pomoData.subject = e.target.value;
      savePomoData();
      renderStudyTimer();
    });
    el.querySelector('#btnPomoSound')?.addEventListener('click', () => {
      pomoData.soundOn = !pomoData.soundOn;
      savePomoData();
      if (pomoData.soundOn) playGentleChime();
      renderStudyTimer();
    });
    el.querySelector('#pomoGoalSelect')?.addEventListener('change', (e) => {
      pomoData.dailyGoalMin = Number(e.target.value) || 120;
      savePomoData();
      renderStudyTimer();
    });
    el.querySelector('#btnLogManual15')?.addEventListener('click', () => {
      const key = todayKey();
      if (!pomoData.history[key]) pomoData.history[key] = { minutes: 0, sessions: 0 };
      pomoData.history[key].minutes += 15;
      savePomoData();
      notify('+১৫ মিনিট আজকের স্টাডি লগে যুক্ত হয়েছে!');
      renderStudyTimer();
    });
  }

  // ==================== 7. QUICK REVISION NOTES & PER-CHAPTER NOTES ====================
  function loadNotesStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}');
      return {
        quickNotes: Array.isArray(parsed.quickNotes) ? parsed.quickNotes : [],
        chapterNotes: parsed.chapterNotes && typeof parsed.chapterNotes === 'object' ? parsed.chapterNotes : {},
        highlights: parsed.highlights && typeof parsed.highlights === 'object' ? parsed.highlights : {},
        mistakeMeta: parsed.mistakeMeta && typeof parsed.mistakeMeta === 'object' ? parsed.mistakeMeta : {},
        streakFreeze: parsed.streakFreeze && typeof parsed.streakFreeze === 'object' ? parsed.streakFreeze : null
      };
    } catch {
      return { quickNotes: [], chapterNotes: {}, highlights: {}, mistakeMeta: {}, streakFreeze: null };
    }
  }

  let notesStore = loadNotesStore();
  let notesSearchQuery = '';
  let hlFilterStyle = 'all';

  function getStreakFreezeStore() {
    return (notesStore.streakFreeze && typeof notesStore.streakFreeze === 'object') ? notesStore.streakFreeze : null;
  }

  function setStreakFreezeStore(obj) {
    notesStore.streakFreeze = (obj && typeof obj === 'object') ? obj : null;
    saveNotesStore();
  }

  function getMistakeMetaStore() {
    if (!notesStore.mistakeMeta || typeof notesStore.mistakeMeta !== 'object') {
      notesStore.mistakeMeta = {};
    }
    return notesStore.mistakeMeta;
  }

  function setMistakeMetaStore(map) {
    notesStore.mistakeMeta = (map && typeof map === 'object') ? map : {};
    saveNotesStore();
  }

  function getHighlightsStore() {
    if (!notesStore.highlights || typeof notesStore.highlights !== 'object') {
      notesStore.highlights = {};
    }
    return notesStore.highlights;
  }

  function setHighlightsStore(hlMap) {
    notesStore.highlights = (hlMap && typeof hlMap === 'object') ? hlMap : {};
    saveNotesStore();
  }

  function countAllHighlights(map) {
    const src = map || notesStore.highlights || {};
    return Object.values(src).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  }

  function saveNotesStore() {
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(notesStore)); } catch {}
    updateNotesBadge();
    if (window.BCSCloud?.isLoggedIn?.()) {
      window.BCSCloud.syncStudyState?.({ quick_notes: notesStore });
    }
  }

  function updateNotesBadge() {
    const b = document.getElementById('navNotesCount');
    if (!b) return;
    const chCount = Object.values(notesStore.chapterNotes || {}).filter(n => n && n.text && n.text.trim()).length;
    b.textContent = (notesStore.quickNotes || []).length + chCount + countAllHighlights();
  }

  function getChapterNote(key) {
    return notesStore.chapterNotes[key]?.text || '';
  }

  function setChapterNote(key, text, meta = {}) {
    const trimmed = String(text || '').trim();
    if (!trimmed) {
      delete notesStore.chapterNotes[key];
    } else {
      notesStore.chapterNotes[key] = {
        key,
        text: trimmed.slice(0, 6000),
        subjectId: meta.subjectId || '',
        subjectName: meta.subjectName || '',
        topicIdx: Number(meta.topicIdx || 0),
        topicTitle: meta.topicTitle || key,
        updatedAt: new Date().toISOString()
      };
    }
    saveNotesStore();
  }

  function renderQuickNotes() {
    const el = document.getElementById('quickNotesContainer');
    if (!el) return;
    notesStore = loadNotesStore();
    const q = notesSearchQuery.toLowerCase();

    const quickList = [...(notesStore.quickNotes || [])]
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.updatedAt || '').localeCompare(a.updatedAt || ''))
      .filter(n => !q || `${n.title} ${n.tag} ${n.text}`.toLowerCase().includes(q));

    const chapterList = Object.values(notesStore.chapterNotes || {})
      .filter(n => n && n.text && n.text.trim())
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
      .filter(n => !q || `${n.subjectName} ${n.topicTitle} ${n.text}`.toLowerCase().includes(q));

    const hlMetaMap = {
      yellow: { icon: '🟡', label: 'হলুদ' },
      green:  { icon: '🟢', label: 'সবুজ' },
      pink:   { icon: '🩷', label: 'গোলাপি' },
      blue:   { icon: '🔵', label: 'নীল' },
      pencil: { icon: '✏️', label: 'পেন্সিল' }
    };
    const allHighlights = [];
    Object.entries(getHighlightsStore()).forEach(([ctxKey, arr]) => {
      if (!Array.isArray(arr)) return;
      arr.forEach(h => {
        if (h && h.text) allHighlights.push({ ...h, contextKey: h.contextKey || ctxKey });
      });
    });
    allHighlights.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    const filteredHighlights = allHighlights.filter(h => {
      if (hlFilterStyle !== 'all' && h.style !== hlFilterStyle) return false;
      if (q && !`${h.subjectName} ${h.topicTitle} ${h.text} ${h.note || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;">
          <h2>📝 Quick Revision Notes &amp; Scratchpad</h2>
          <span class="sync-status-pill">${window.BCSCloud?.isLoggedIn?.() ? '☁️ Cloud Synced' : '💾 Local Only'}</span>
        </div>
        <p>যেকোনো সূত্র, শর্টকাট, সংবিধান অনুচ্ছেদ বা দুর্বল পয়েন্ট এখানে এবং প্রতিটি অধ্যায়ের নিচে লিখে রাখুন — পরীক্ষার আগে এক নজরে রিভিশন দিন!${window.BCSCloud?.isLoggedIn?.() ? '' : ' (লগইন করলে পিসি ও ফোনে একসাথে সিঙ্ক থাকবে)'}</p>
      </div>

      <div class="card-panel" style="margin-bottom:18px;">
        <h3 style="margin-bottom:10px;">✨ নতুন শর্ট নোট লিখুন</h3>
        <div class="form-grid-2" style="margin-bottom:10px;">
          <input type="text" id="qnTitle" class="text-input" placeholder="নোটের শিরোনাম (যেমন: সংবিধানের জরুরি অনুচ্ছেদ / ঘড়ির সূত্র)..." />
          <select id="qnTag" class="select-input">
            ${['General', 'বাংলা', 'English', 'বাংলাদেশ ও সংবিধান', 'আন্তর্জাতিক', 'গণিত ও মানসিক', 'বিজ্ঞান ও ICT', 'ভূগোল ও নৈতিকতা', 'EEE / IT / Bank']
              .map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
          </select>
        </div>
        <textarea id="qnBody" class="chapter-note-textarea" placeholder="আপনার শর্ট নোট, শর্টকাট বা মনে রাখার ট্রিক এখানে লিখুন..."></textarea>
        <div class="row-gap" style="justify-content:space-between;margin-top:10px;">
          <button class="btn btn-primary" id="btnAddQuickNote">💾 Save Note</button>
          <div class="row-gap">
            <input type="text" id="qnSearch" class="text-input" style="max-width:220px;" value="${esc(notesSearchQuery)}" placeholder="নোট খুঁজুন..." />
            <button class="btn btn-outline btn-sm" id="btnExportAllNotes">⬇ Export (.txt)</button>
          </div>
        </div>
      </div>

      ${allHighlights.length > 0 ? `
        <div class="row-gap" style="justify-content:space-between;margin:0 0 10px;flex-wrap:wrap;">
          <h3 style="margin:0;">🖍️ বইয়ে দাগানো গুরুত্বপূর্ণ লাইনসমূহ (${filteredHighlights.length})</h3>
          <div class="chip-group" style="margin:0;">
            ${[
              ['all', 'সব'],
              ['yellow', '🟡 হলুদ'],
              ['green', '🟢 সবুজ'],
              ['pink', '🩷 গোলাপি'],
              ['blue', '🔵 নীল'],
              ['pencil', '✏️ পেন্সিল']
            ].map(([id, lbl]) => `<button type="button" class="chip ${hlFilterStyle === id ? 'active' : ''}" data-hl-filter="${id}">${lbl}</button>`).join('')}
          </div>
        </div>
        ${filteredHighlights.length === 0 ? `<div class="empty-state" style="margin-bottom:20px;">এই রঙে কোনো দাগানো লাইন নেই।</div>` : `
          <div class="notes-grid" style="margin-bottom:22px;">
            ${filteredHighlights.slice(0, 60).map(h => {
              const st = hlMetaMap[h.style] || hlMetaMap.yellow;
              return `
                <div class="note-card-item hl-rev-card hl-rev-${esc(h.style || 'yellow')}">
                  <div class="row-gap" style="justify-content:space-between;">
                    <span class="bcs-tag">${st.icon} ${esc(h.subjectName ? h.subjectName.split('(')[0].trim() : 'Editorial')}</span>
                    ${h.subjectId ? `<button type="button" class="btn btn-outline btn-sm btn-open-hl-ch" data-sid="${esc(h.subjectId)}" data-tidx="${Number(h.topicIdx || 0)}" data-hlid="${esc(h.id)}">অধ্যায়ে খুলুন →</button>` : ''}
                  </div>
                  ${h.topicTitle ? `<strong style="font-size:13.5px;color:var(--navy);">${esc(h.topicTitle)}</strong>` : ''}
                  <div class="hl-rev-quote bn-text">“${esc(h.text)}”</div>
                  ${h.note ? `<div class="hl-rev-note bn-text">📝 ${esc(h.note)}</div>` : ''}
                  <div class="row-gap" style="justify-content:space-between;margin-top:auto;padding-top:6px;border-top:1px solid var(--border);">
                    <span class="small muted">${esc((h.createdAt || '').slice(0, 10))}</span>
                    <button type="button" class="btn btn-outline btn-sm btn-del-hl-item" data-hctx="${esc(h.contextKey)}" data-hlid="${esc(h.id)}">🗑 মুছুন</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      ` : ''}

      ${chapterList.length > 0 ? `
        <h3 style="margin:0 0 10px;">📖 অধ্যায়ভিত্তিক সংরক্ষিত নোট (${chapterList.length})</h3>
        <div class="notes-grid" style="margin-bottom:22px;">
          ${chapterList.map(n => `
            <div class="note-card-item">
              <div class="row-gap" style="justify-content:space-between;">
                <span class="bcs-tag">${esc(n.subjectName || 'Subject Care')}</span>
                <button class="btn btn-outline btn-sm btn-open-note-ch" data-sid="${esc(n.subjectId)}" data-tidx="${n.topicIdx}">অধ্যায় খুলুন →</button>
              </div>
              <strong style="font-size:14.5px;color:var(--navy);">${esc(n.topicTitle)}</strong>
              <div class="note-card-body bn-text">${esc(n.text)}</div>
              <div class="row-gap" style="justify-content:space-between;margin-top:auto;padding-top:6px;border-top:1px solid var(--border);">
                <span class="small muted">${esc((n.updatedAt || '').slice(0, 10))}</span>
                <button class="btn btn-outline btn-sm btn-del-ch-note" data-ckey="${esc(n.key)}">🗑 মুছুন</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <h3 style="margin:0 0 10px;">🗒️ কুইক স্ক্র্যাচপ্যাড নোট (${quickList.length})</h3>
      ${quickList.length === 0 ? `
        <div class="empty-state">এখনো কোনো কুইক নোট নেই — উপরে একটি শর্ট নোট লিখে Save করুন, অথবা Subject Care-এ যেকোনো অধ্যায়ের নিচে নোট লিখুন!</div>
      ` : `
        <div class="notes-grid">
          ${quickList.map(n => `
            <div class="note-card-item ${n.pinned ? 'is-pinned' : ''}">
              <div class="row-gap" style="justify-content:space-between;">
                <span class="bcs-tag">${esc(n.tag || 'General')}</span>
                <div class="row-gap">
                  <button class="btn btn-outline btn-sm btn-pin-qn" data-qid="${esc(n.id)}" title="Pin/Unpin">${n.pinned ? '📌 Pinned' : '📌 Pin'}</button>
                  <button class="btn btn-outline btn-sm btn-del-qn" data-qid="${esc(n.id)}" title="Delete">🗑</button>
                </div>
              </div>
              <strong style="font-size:15px;color:var(--navy);">${esc(n.title)}</strong>
              <div class="note-card-body bn-text">${esc(n.text)}</div>
              <div class="small muted" style="margin-top:auto;padding-top:6px;border-top:1px solid var(--border);">${esc((n.updatedAt || '').slice(0, 10))}</div>
            </div>
          `).join('')}
        </div>
      `}
    `;

    el.querySelector('#btnAddQuickNote')?.addEventListener('click', () => {
      const title = (el.querySelector('#qnTitle')?.value || '').trim() || 'শর্ট রিভিশন নোট';
      const tag = el.querySelector('#qnTag')?.value || 'General';
      const text = (el.querySelector('#qnBody')?.value || '').trim();
      if (!text) { notify('নোটের বক্সে কিছু লিখুন!'); return; }
      notesStore.quickNotes.unshift({
        id: 'qn_' + Date.now(),
        title: title.slice(0, 120),
        tag,
        text: text.slice(0, 6000),
        pinned: false,
        updatedAt: new Date().toISOString()
      });
      saveNotesStore();
      notify('✅ শর্ট নোট সেভ হয়েছে!');
      renderQuickNotes();
    });

    el.querySelector('#qnSearch')?.addEventListener('input', (e) => {
      notesSearchQuery = e.target.value;
      renderQuickNotes();
    });

    el.querySelector('#btnExportAllNotes')?.addEventListener('click', () => {
      const lines = ['=== অধ্যবসায় — ব্যক্তিগত রিভিশন নোট ===', `Exported: ${new Date().toLocaleString()}`, ''];
      Object.values(notesStore.chapterNotes || {}).forEach(n => {
        if (n?.text?.trim()) {
          lines.push(`[অধ্যায় নোট] ${n.subjectName} — ${n.topicTitle}`, n.text, '----------------------------------------', '');
        }
      });
      allHighlights.forEach(h => {
        lines.push(`[দাগানো হাইলাইট - ${h.style}] ${h.subjectName || 'Editorial'} — ${h.topicTitle || ''}`, `“${h.text}”`, ...(h.note ? [`মার্জিন নোট: ${h.note}`] : []), '----------------------------------------', '');
      });
      (notesStore.quickNotes || []).forEach(n => {
        lines.push(`[${n.tag}] ${n.title}`, n.text, '----------------------------------------', '');
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `oddhoboshay-notes-${todayKey()}.txt`;
      a.click();
      notify('⬇ সব নোট .txt ফাইল হিসেবে ডাউনলোড হয়েছে!');
    });

    el.querySelectorAll('.btn-pin-qn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = notesStore.quickNotes.find(x => x.id === btn.dataset.qid);
        if (item) { item.pinned = !item.pinned; saveNotesStore(); renderQuickNotes(); }
      });
    });

    el.querySelectorAll('.btn-del-qn').forEach(btn => {
      btn.addEventListener('click', () => {
        notesStore.quickNotes = notesStore.quickNotes.filter(x => x.id !== btn.dataset.qid);
        saveNotesStore();
        notify('নোট মুছে ফেলা হয়েছে।');
        renderQuickNotes();
      });
    });

    el.querySelectorAll('.btn-del-ch-note').forEach(btn => {
      btn.addEventListener('click', () => {
        delete notesStore.chapterNotes[btn.dataset.ckey];
        saveNotesStore();
        notify('অধ্যায় নোট মুছে ফেলা হয়েছে।');
        renderQuickNotes();
      });
    });

    el.querySelectorAll('.btn-open-note-ch').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(btn.dataset.sid, Number(btn.dataset.tidx));
      });
    });

    el.querySelectorAll('[data-hl-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        hlFilterStyle = btn.dataset.hlFilter;
        renderQuickNotes();
      });
    });

    el.querySelectorAll('.btn-open-hl-ch').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.StudyHighlighter?.scrollToHighlight) window.StudyHighlighter.scrollToHighlight(btn.dataset.hlid);
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(btn.dataset.sid, Number(btn.dataset.tidx));
      });
    });

    el.querySelectorAll('.btn-del-hl-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const ctxKey = btn.dataset.hctx;
        const hlId = btn.dataset.hlid;
        const map = getHighlightsStore();
        if (Array.isArray(map[ctxKey])) {
          map[ctxKey] = map[ctxKey].filter(x => x.id !== hlId);
          if (!map[ctxKey].length) delete map[ctxKey];
          setHighlightsStore(map);
          window.StudyHighlighter?.refreshActiveContainer?.();
          notify('হাইলাইট মুছে ফেলা হয়েছে।');
          renderQuickNotes();
        }
      });
    });
  }

  function hydrateFromCloud({ quick_notes, pomodoro_data } = {}) {
    if (quick_notes && typeof quick_notes === 'object') {
      const localN = loadNotesStore();
      const mergedQuickMap = new Map();
      [...(quick_notes.quickNotes || []), ...(localN.quickNotes || [])].forEach(item => {
        if (!item || !item.id) return;
        const prev = mergedQuickMap.get(item.id);
        if (!prev || String(item.updatedAt || '') >= String(prev.updatedAt || '')) {
          mergedQuickMap.set(item.id, item);
        }
      });
      const mergedCh = { ...(quick_notes.chapterNotes || {}) };
      Object.entries(localN.chapterNotes || {}).forEach(([k, v]) => {
        if (!mergedCh[k] || String(v?.updatedAt || '') >= String(mergedCh[k]?.updatedAt || '')) {
          mergedCh[k] = v;
        }
      });
      const mergedHl = {};
      const allCtxKeys = new Set([
        ...Object.keys(quick_notes.highlights || {}),
        ...Object.keys(localN.highlights || {})
      ]);
      allCtxKeys.forEach(ctxKey => {
        const byId = new Map();
        const remoteArr = Array.isArray(quick_notes.highlights?.[ctxKey]) ? quick_notes.highlights[ctxKey] : [];
        const localArr = Array.isArray(localN.highlights?.[ctxKey]) ? localN.highlights[ctxKey] : [];
        [...remoteArr, ...localArr].forEach(h => {
          if (!h || !h.id) return;
          const prev = byId.get(h.id);
          if (!prev || String(h.createdAt || '') >= String(prev.createdAt || '')) {
            byId.set(h.id, h);
          }
        });
        if (byId.size) mergedHl[ctxKey] = [...byId.values()].slice(0, 80);
      });
      const mergedMeta = { ...(quick_notes.mistakeMeta || {}) };
      Object.entries(localN.mistakeMeta || {}).forEach(([k, v]) => {
        if (!v || typeof v !== 'object') return;
        const prev = mergedMeta[k];
        if (!prev) {
          mergedMeta[k] = v;
        } else {
          const newer = String(v.updatedAt || '') >= String(prev.updatedAt || '') ? v : prev;
          mergedMeta[k] = {
            ...newer,
            missCount: Math.max(Number(prev.missCount || 0), Number(v.missCount || 0))
          };
        }
      });
      let mergedFreeze = localN.streakFreeze || quick_notes.streakFreeze || null;
      if (localN.streakFreeze && quick_notes.streakFreeze) {
        const unionDays = [...new Set([...(quick_notes.streakFreeze.frozenDays || []), ...(localN.streakFreeze.frozenDays || [])])].sort().slice(-60);
        const latestMonth = String(localN.streakFreeze.month || '') >= String(quick_notes.streakFreeze.month || '')
          ? localN.streakFreeze.month
          : quick_notes.streakFreeze.month;
        let rem = 2;
        if (localN.streakFreeze.month === latestMonth && quick_notes.streakFreeze.month === latestMonth) {
          rem = Math.min(Number(localN.streakFreeze.remaining ?? 2), Number(quick_notes.streakFreeze.remaining ?? 2));
        } else if (localN.streakFreeze.month === latestMonth) {
          rem = Number(localN.streakFreeze.remaining ?? 2);
        } else {
          rem = Number(quick_notes.streakFreeze.remaining ?? 2);
        }
        mergedFreeze = { month: latestMonth, remaining: Math.max(0, rem), frozenDays: unionDays };
      }
      notesStore = { quickNotes: [...mergedQuickMap.values()], chapterNotes: mergedCh, highlights: mergedHl, mistakeMeta: mergedMeta, streakFreeze: mergedFreeze };
      try { localStorage.setItem(NOTES_KEY, JSON.stringify(notesStore)); } catch {}
      updateNotesBadge();
      window.StudyHighlighter?.refreshActiveContainer?.();
      if (document.getElementById('view-quick-notes')?.classList.contains('active')) renderQuickNotes();
    }
    if (pomodoro_data && typeof pomodoro_data === 'object') {
      const mergedHist = { ...(pomoData.history || {}) };
      Object.entries(pomodoro_data.history || {}).forEach(([day, rec]) => {
        if (!rec) return;
        const cur = mergedHist[day] || { minutes: 0, sessions: 0 };
        mergedHist[day] = {
          minutes: Math.max(Number(cur.minutes || 0), Number(rec.minutes || 0)),
          sessions: Math.max(Number(cur.sessions || 0), Number(rec.sessions || 0))
        };
      });
      pomoData.history = mergedHist;
      if (pomodoro_data.dailyGoalMin && !localStorage.getItem(POMO_KEY)) {
        pomoData.dailyGoalMin = Number(pomodoro_data.dailyGoalMin) || 120;
      }
      try { localStorage.setItem(POMO_KEY, JSON.stringify(pomoData)); } catch {}
      if (document.getElementById('view-study-timer')?.classList.contains('active')) renderStudyTimer();
    }
  }

  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const installBtn = document.getElementById('btnPwaInstall');
    if (!installBtn) return;

    const isStandalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) return;

    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.classList.remove('hidden');
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      installBtn.classList.add('hidden');
      notify('🎉 অধ্যবসায় অ্যাপ সফলভাবে ইনস্টল হয়েছে!');
    });

    // Show iOS Safari hint button when running on iOS non-standalone browser
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos && !isStandalone) {
      installBtn.classList.remove('hidden');
    }

    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          deferredPrompt = null;
          installBtn.classList.add('hidden');
        }
      } else if (isIos) {
        notify('📲 iPhone/iPad-এ অ্যাপ ইনস্টল: Safari-র Share (↑) বাটনে ট্যাপ করে "Add to Home Screen" দিন!');
      } else {
        notify('📲 ব্রাউজার মেনু (⋮) থেকে "Install App" বা "Add to Home Screen" নির্বাচন করুন!');
      }
    });
  }

  // ==================== INIT & PUBLIC API ====================
  window.StudyTools = {
    applyTheme,
    setZenMode,
    openMobileDrawer,
    closeMobileDrawer,
    syncMobileAuthUI,
    syncMobileBottomActive,
    collapseAllGroups,
    expandGroupForView,
    getChapterNote,
    setChapterNote,
    getHighlightsStore,
    setHighlightsStore,
    getMistakeMetaStore,
    setMistakeMetaStore,
    getStreakFreezeStore,
    setStreakFreezeStore,
    getSubjectMastery,
    hydrateFromCloud,
    updateSidebarProgressBadge,
    updateNotesBadge,
    renderSyllabusTracker,
    renderStudyTimer,
    renderQuickNotes
  };

  function initReadingProgressBar() {
    let track = document.getElementById('readingProgressTrack');
    if (!track) {
      track = document.createElement('div');
      track.id = 'readingProgressTrack';
      track.className = 'reading-progress-track';
      track.innerHTML = '<div class="reading-progress-bar" id="readingProgressBar"></div>';
      document.body.appendChild(track);
    }
    const bar = document.getElementById('readingProgressBar');
    if (!bar) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
      if (maxScroll < 180 || scrollTop < 12) {
        bar.style.width = '0%';
        bar.classList.remove('is-visible');
        return;
      }
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      bar.style.width = `${pct.toFixed(1)}%`;
      bar.classList.add('is-visible');
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }

  function initScrollFabs() {
    const topBtn = document.getElementById('btnScrollTop');
    const botBtn = document.getElementById('btnScrollBottom');
    if (!topBtn || !botBtn) return;

    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    botBtn.addEventListener('click', () => {
      const h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      window.scrollTo({ top: h, behavior: 'smooth' });
    });

    const syncState = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      topBtn.classList.toggle('is-dim', y < 120);
      botBtn.classList.toggle('is-dim', maxY < 160 || y >= maxY - 120);
    };
    window.addEventListener('scroll', syncState, { passive: true });
    window.addEventListener('resize', syncState, { passive: true });
    syncState();
  }

  function boot() {
    initLogoRefresh();
    initThemePicker();
    initAccordionSidebar();
    initZenMode();
    initMobileExperience();
    initReadingProgressBar();
    initScrollFabs();
    updateNotesBadge();
    updateSidebarProgressBadge();
    syncTimerDisplays();
    initPWA();

    const pill = document.getElementById('topbarTimerPill');
    if (pill) {
      pill.addEventListener('click', () => {
        if (window.BCSApp?.switchView) window.BCSApp.switchView('study-timer');
        expandGroupForView('study-timer');
        renderStudyTimer();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
