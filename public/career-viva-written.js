// অধ্যবসায় — Phase 2 UI Controller:
// 1) View 19: Complete Govt Job & BCS Career Guide (26 Cadres, 8 Agencies, Interactive Pay Scale 2015 & Pension Calculator)
// 2) View 20: Probable / Model Viva Experience Hub (6 Boards, Read Mode & 45s Interactive Mock Viva Drill +15 XP)
// 3) View 21: Segregated Written Exam Archive (BCS 34th–46th + Specialized Tracks + Live Sync to 896 Subject Care Written Problems)

(function () {
  const ASSET_VER = '20261229v69';

  const st = {
    // Lazy caches
    careerData: null,
    vivaData: null,
    writtenData: null,
    catalogData: null,
    subjectWrittenCache: {},

    // Career Guide UI state
    careerTab: 'intro', // 'intro' | 'cadres' | 'agencies' | 'calculator'
    cadreCat: 'all',
    cadreSearch: '',
    openCadreId: null,
    activeAgencyId: null, // null = Directory Grid view; string = Full Detail view
    agencySector: 'all',
    agencyEligibility: 'all',
    agencySearch: '',
    calc: {
      grade: 9,
      phase: 'full2026', // 'full2026' | 'phase1' | 'phase2' | 'phase3' | 'scale2015'
      location: 'dhaka', // 'dhaka' | 'metro' | 'other'
      increments: 0,
      serviceYears: 25,
      ageOver50: false
    },

    // Viva Hub UI state
    vivaCat: 'bcs-viva',
    vivaShowGuide: false,
    activeSessionId: null,
    vivaMode: 'read', // 'read' | 'mock'
    mockIdx: 0,
    mockRevealed: false,
    mockTimer: 45,
    mockInterval: null,
    mockGood: 0,
    mockRetry: 0,
    mockDone: false,

    // Written Archive UI state
    writtenMode: 'papers', // 'papers' | 'vault'
    writtenCat: 'bcs-written',
    activePaperId: 'bcs-45w',
    writtenSubjFilter: 'all',
    writtenSearch: '',
    openSolIds: {},
    vaultSubjectId: 'gk-bd-constitution',
    vaultSearch: ''
  };

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtInline(s) {
    return window.MathRender?.formatInlineMath ? window.MathRender.formatInlineMath(s) : esc(s);
  }

  function fmtBlock(s) {
    return window.MathRender?.renderMathBlock ? window.MathRender.renderMathBlock(s) : `<pre class="written-solution-pre">${esc(s)}</pre>`;
  }

  function fmtTk(n) {
    return '৳' + Math.round(Number(n || 0)).toLocaleString('en-IN');
  }

  function notify(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  async function ensureCareer() {
    if (st.careerData) return st.careerData;
    const res = await fetch(`/data/career-guide.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    st.careerData = await res.json();
    return st.careerData;
  }

  async function ensureViva() {
    if (st.vivaData) return st.vivaData;
    const res = await fetch(`/data/viva-hub.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    st.vivaData = await res.json();
    return st.vivaData;
  }

  async function ensureWritten() {
    if (st.writtenData) return st.writtenData;
    const res = await fetch(`/data/written-archive.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    st.writtenData = await res.json();
    if (st.writtenData.papers?.length && !st.writtenData.papers.some(p => p.id === st.activePaperId)) {
      st.activePaperId = st.writtenData.papers[0].id;
    }
    return st.writtenData;
  }

  async function ensureCatalog() {
    if (st.catalogData) return st.catalogData;
    const res = await fetch(`/data/study/catalog.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    st.catalogData = await res.json();
    return st.catalogData;
  }

  // ==================== VIEW 19: CAREER & JOB GUIDE ====================
  function computeSalaryAndPension(g2015, g2026, calc) {
    const grade = Number(g2015?.grade || g2026?.grade || 9);
    const phase = calc.phase || 'full2026';
    const location = calc.location || 'dhaka';
    const increments = Math.max(0, Number(calc.increments || 0));
    const serviceYears = Number(calc.serviceYears || 25);
    const ageOver50 = Boolean(calc.ageOver50);

    const calcStepBasic = (row) => {
      const bMin = Number(row?.basicMin || 22000);
      const bMax = Number(row?.basicMax || bMin);
      if (bMin === bMax) return bMin;
      return Math.min(bMax, Math.round(bMin * Math.pow(1.05, increments) / 100) * 100);
    };

    const basic2015 = calcStepBasic(g2015);
    const basic2026Full = calcStepBasic(g2026 || g2015);
    const diff = Math.max(0, basic2026Full - basic2015);

    let basic = basic2026Full;
    let phaseRatioLabel = '১০০% নতুন বেসিক';
    let useNewAllowances = false;
    if (phase === 'scale2015') {
      basic = basic2015;
      phaseRatioLabel = '২০১৫ স্কেল (তুলনামূলক)';
    } else if (phase === 'phase1') {
      const ratio = grade <= 9 ? 0.40 : 0.50;
      basic = Math.round(basic2015 + diff * ratio);
      phaseRatioLabel = `ধাপ ১: বৃদ্ধির ${Math.round(ratio * 100)}%`;
    } else if (phase === 'phase2') {
      const ratio = grade <= 9 ? 0.70 : 0.75;
      basic = Math.round(basic2015 + diff * ratio);
      phaseRatioLabel = `ধাপ ২: বৃদ্ধির ${Math.round(ratio * 100)}%`;
    } else if (phase === 'phase3') {
      basic = basic2026Full;
      phaseRatioLabel = 'ধাপ ৩: ১০০% নতুন বেসিক (২০২৭)';
    } else {
      basic = basic2026Full;
      phaseRatioLabel = 'পূর্ণাঙ্গ ৯ম পে-স্কেল ২০২৬ (২০২৮ ভাতাসহ)';
      useNewAllowances = true;
    }

    let hrPct = 0.40;
    let hrMin = 0;
    if (useNewAllowances) {
      // Official 9th Pay Scale 2026 House Rent percentages (effective 1 Jan 2028)
      if (location === 'dhaka') {
        hrPct = grade >= 16 ? 0.60 : grade >= 10 ? 0.50 : grade >= 5 ? 0.45 : 0.40;
      } else if (location === 'metro') {
        hrPct = grade >= 16 ? 0.50 : grade >= 10 ? 0.40 : grade >= 5 ? 0.35 : 0.30;
      } else {
        hrPct = grade >= 16 ? 0.45 : grade >= 10 ? 0.35 : grade >= 5 ? 0.30 : 0.25;
      }
    } else {
      // Pre-2028 / National Pay Scale 2015 House Rent tiering
      if (location === 'dhaka') {
        if (basic2015 <= 9700) { hrPct = 0.65; hrMin = 5600; }
        else if (basic2015 <= 16000) { hrPct = 0.60; hrMin = 6400; }
        else if (basic2015 <= 35500) { hrPct = 0.55; hrMin = 9600; }
        else { hrPct = 0.50; hrMin = 19500; }
      } else if (location === 'metro') {
        if (basic2015 <= 9700) { hrPct = 0.55; hrMin = 5000; }
        else if (basic2015 <= 16000) { hrPct = 0.50; hrMin = 5400; }
        else if (basic2015 <= 35500) { hrPct = 0.45; hrMin = 8000; }
        else { hrPct = 0.40; hrMin = 16000; }
      } else {
        if (basic2015 <= 9700) { hrPct = 0.50; hrMin = 4500; }
        else if (basic2015 <= 16000) { hrPct = 0.45; hrMin = 4800; }
        else if (basic2015 <= 35500) { hrPct = 0.40; hrMin = 7000; }
        else { hrPct = 0.35; hrMin = 14000; }
      }
    }

    const houseRent = useNewAllowances
      ? Math.round(basic * hrPct)
      : Math.max(hrMin, Math.round(basic2015 * hrPct));
    const medical = useNewAllowances ? (ageOver50 ? 4000 : 3000) : 1500;
    const tiffin = grade >= 11 ? 200 : 0;
    const grossMonthly = basic + houseRent + medical + tiffin;
    const festivalBonus = basic; // 100% basic x2 per year
    const noboborsho = Math.round(basic * (useNewAllowances ? 0.15 : 0.20));

    // Pension calculation (25y+ = 90% gross pension -> 50% surrendered x 230 lump sum + 50% lifelong monthly + medical)
    const yrs = Math.min(35, Math.max(5, serviceYears));
    let pensionRate = 0.90;
    if (yrs < 25) {
      pensionRate = Math.min(0.90, Math.max(0.21, Number((0.036 * yrs).toFixed(3))));
    }
    const grossPension = Math.round(basic * pensionRate);
    const surrenderedHalf = Math.round(grossPension * 0.5);
    const lumpSumFactor = yrs >= 20 ? 230 : (yrs >= 15 ? 245 : 260);
    const lumpSumGratuity = surrenderedHalf * lumpSumFactor;
    const monthlyPension = (grossPension - surrenderedHalf) + medical;

    return {
      basic, basic2015, basic2026Full, phaseRatioLabel, useNewAllowances,
      hrPct: Math.round(hrPct * 100), houseRent, medical, tiffin,
      grossMonthly, festivalBonus, noboborsho,
      pensionRate: Math.round(pensionRate * 100), lumpSumFactor, lumpSumGratuity, monthlyPension
    };
  }

  async function renderCareer() {
    const el = document.getElementById('careerGuideContainer');
    if (!el) return;
    if (!st.careerData) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>ক্যারিয়ার গাইড প্রস্তুত হচ্ছে...</span></div>`;
    }
    let data;
    try {
      data = await ensureCareer();
    } catch {
      el.innerHTML = `<div class="trap-card">ক্যারিয়ার গাইড লোড করতে সমস্যা হয়েছে। রিফ্রেশ করে আবার চেষ্টা করুন।</div>`;
      return;
    }

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:18px;">
        <h2>🏛️ বাংলাদেশ সরকারি, স্বায়ত্তশাসিত ও শীর্ষ চাকরির পূর্ণাঙ্গ ক্যারিয়ার গাইড</h2>
        <p>BCS ২৬টি ক্যাডার + Power (PGCB/BPDB/BREB/DESCO/NESCO/EGCB/NPCBL), পেট্রোবাংলা ও গ্যাস ফিল্ড, ব্যাংক, বীমা, বিচারক (BJS), দুদক, সশস্ত্র বাহিনী, প্রকৌশল, টেলিকম, বিমান, বন্দর ও আন্তর্জাতিক সংস্থা — Technical ও Non-Technical সব চাকরি এক জায়গায়!</p>
      </div>

      <div class="chip-group" style="margin-bottom:16px;">
        <button type="button" class="chip ${st.careerTab === 'intro' ? 'active' : ''}" data-ctab="intro">🏛️ BCS পরিচিতি (A–Z)</button>
        <button type="button" class="chip ${st.careerTab === 'cadres' ? 'active' : ''}" data-ctab="cadres">📋 ২৬টি BCS ক্যাডার (${(data.bcsCadres || []).length})</button>
        <button type="button" class="chip ${st.careerTab === 'agencies' ? 'active' : ''}" data-ctab="agencies">🏢 সব সরকারি ও স্বায়ত্তশাসিত চাকরি (${(data.otherAgencies || []).length})</button>
        <button type="button" class="chip ${st.careerTab === 'calculator' ? 'active' : ''}" data-ctab="calculator">💰 ৯ম পে-স্কেল ২০২৬ ক্যালকুলেটর</button>
      </div>

      <div id="careerTabBody"></div>
    `;

    el.querySelectorAll('[data-ctab]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.careerTab = btn.dataset.ctab;
        renderCareer();
      });
    });

    const body = el.querySelector('#careerTabBody');
    if (st.careerTab === 'intro') renderCareerIntro(body, data);
    else if (st.careerTab === 'cadres') renderCadresTab(body, data);
    else if (st.careerTab === 'agencies') renderAgenciesTab(body, data);
    else renderCalculatorTab(body, data);
  }

  function renderCareerIntro(body, data) {
    const info = data.bcsIntro || {};
    body.innerHTML = `
      <div class="card-panel bn-text" style="margin-bottom:16px;">
        <h3 style="margin:0 0 8px;color:var(--navy);">${esc(info.headline || 'BCS কী ও কেন দেবেন?')}</h3>
        <p style="line-height:1.75;">${esc(info.summary || '')}</p>
        <div class="career-kv-grid" style="margin-top:14px;">
          <div class="career-kv-box"><strong>⚖️ পরীক্ষা কে নেয়?</strong><p>${esc(info.whoConducts || '')}</p></div>
          <div class="career-kv-box"><strong>📜 সুপারিশ ও নিয়োগ</strong><p>${esc(info.whoRecommendsAndAppoints || '')}</p></div>
          <div class="career-kv-box"><strong>🎓 বয়স ও যোগ্যতা</strong><p>${esc(info.ageAndEligibility || '')}</p></div>
          <div class="career-kv-box"><strong>📋 নন-ক্যাডার মূল্যায়ন</strong><p>${esc(info.nonCadreRules || '')}</p></div>
        </div>
      </div>

      <div class="card-panel bn-text" style="margin-bottom:16px;">
        <h3 style="margin:0 0 12px;color:var(--navy);">🎯 BCS পরীক্ষার ধাপসমূহ (শুরু থেকে গেজেট পর্যন্ত)</h3>
        <div class="career-stages-grid">
          ${(info.howExamWorks || []).map((step, i) => `
            <div class="career-stage-card">
              <div class="row-gap" style="justify-content:space-between;">
                <span class="bcs-tag">ধাপ ${i + 1}</span>
                <span class="small muted"><strong>${esc(step.marks || '')}</strong></span>
              </div>
              <strong style="display:block;margin:6px 0 4px;color:var(--navy);font-size:15px;">${esc(step.stage || '')}</strong>
              <p class="small" style="margin:0;line-height:1.6;">${esc(step.details || '')}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card-panel bn-text" style="margin-bottom:16px;">
        <h3 style="margin:0 0 12px;color:var(--navy);">🚀 মাঠ প্রশাসনে প্রমোশন ও পোস্টিং টাইমলাইন (উদাহরণ: BCS Admin)</h3>
        <div class="promo-timeline">
          ${(info.promotionMilestones || []).map(m => `
            <div class="promo-step">
              <div class="promo-dot"></div>
              <div class="promo-content">
                <div class="row-gap" style="justify-content:space-between;">
                  <strong style="color:var(--navy);">${esc(m.post || '')}</strong>
                  <span class="bcs-tag">${esc(m.timeline || '')}</span>
                </div>
                <p class="small muted" style="margin:3px 0 0;">${esc(m.note || '')}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="career-kv-grid bn-text">
        <div class="card-panel">
          <h4 style="margin:0 0 6px;color:var(--primary);">💵 বেতন-ভাতা ও সুবিধাসমূহ</h4>
          <p class="small" style="line-height:1.7;margin:0;">${esc(info.salaryOverview || '')}</p>
        </div>
        <div class="card-panel">
          <h4 style="margin:0 0 6px;color:var(--navy);">🌅 অবসর বয়স ও পেনশন হিসাব</h4>
          <p class="small" style="line-height:1.7;margin:0;">${esc(info.retirementAndPension || '')}</p>
        </div>
      </div>
    `;
  }

  function renderCadresTab(body, data) {
    const all = data.bcsCadres || [];
    const cats = ['all', 'General', 'Technical/Professional', 'Both'];
    const q = st.cadreSearch.trim().toLowerCase();
    const filtered = all.filter(c => {
      if (st.cadreCat !== 'all' && c.category !== st.cadreCat) return false;
      if (!q) return true;
      return `${c.nameBn} ${c.nameEn} ${c.entryPost} ${c.topPost} ${c.powersAndRole} ${c.typicalPosting}`.toLowerCase().includes(q);
    });

    body.innerHTML = `
      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;">
        <div class="chip-group" style="margin:0;">
          ${cats.map(c => {
            const lbl = c === 'all' ? `All (${all.length})` : c;
            return `<button type="button" class="chip ${st.cadreCat === c ? 'active' : ''}" data-ccat="${esc(c)}">${esc(lbl)}</button>`;
          }).join('')}
        </div>
        <input type="text" id="cadreSearchInput" class="text-input" style="max-width:260px;" value="${esc(st.cadreSearch)}" placeholder="ক্যাডার খুঁজুন (Admin, Police, EEE...)" />
      </div>

      <div class="cadre-grid bn-text">
        ${filtered.map(c => {
          const isOpen = st.openCadreId === c.id;
          return `
            <div class="cadre-card ${isOpen ? 'is-open' : ''}">
              <div class="cadre-card-head" data-cid="${esc(c.id)}">
                <div>
                  <div class="row-gap" style="margin-bottom:4px;">
                    <span class="bcs-tag">${esc(c.category)}</span>
                    <span class="small muted">${esc(c.typicalPosting || '')}</span>
                  </div>
                  <strong style="font-size:15.5px;color:var(--navy);">${esc(c.nameBn)}</strong>
                  <div class="small muted">${esc(c.nameEn)}</div>
                </div>
                <span class="small" style="font-weight:800;color:var(--primary);">${isOpen ? '▲ বন্ধ' : '▼ বিস্তারিত'}</span>
              </div>
              <div class="cadre-mini-meta">
                <span><strong>প্রবেশ পদ:</strong> ${esc(c.entryPost)}</span>
                <span>→</span>
                <span><strong>সর্বোচ্চ পদ:</strong> ${esc(c.topPost)}</span>
              </div>
              ${isOpen ? `
                <div class="cadre-details">
                  <div class="promo-ladder-strip">
                    ${(c.promotionLadder || []).map((step, si) => `<span class="ladder-pill">${esc(step)}</span>${si < c.promotionLadder.length - 1 ? '<span class="ladder-arrow">→</span>' : ''}`).join('')}
                  </div>
                  <p class="small"><strong>⚖️ ক্ষমতা ও মূল কাজ:</strong> ${esc(c.powersAndRole)}</p>
                  <p class="small" style="color:var(--primary);"><strong>✅ সুবিধাসমূহ:</strong> ${esc(c.benefits)}</p>
                  <p class="small" style="color:#b45309;"><strong>⚠️ চ্যালেঞ্জ ও অসুবিধা:</strong> ${esc(c.challenges)}</p>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-ccat]').forEach(btn => {
      btn.addEventListener('click', () => { st.cadreCat = btn.dataset.ccat; renderCadresTab(body, data); });
    });
    body.querySelector('#cadreSearchInput')?.addEventListener('input', (e) => {
      st.cadreSearch = e.target.value;
      renderCadresTab(body, data);
    });
    body.querySelectorAll('.cadre-card-head').forEach(head => {
      head.addEventListener('click', () => {
        st.openCadreId = st.openCadreId === head.dataset.cid ? null : head.dataset.cid;
        renderCadresTab(body, data);
      });
    });
  }

  function renderAgenciesTab(body, data) {
    const agencies = data.otherAgencies || [];
    const sectors = [...new Set(agencies.map(a => a.sector || 'Other'))];
    const eligOpts = [
      { id: 'all', lbl: 'সব (Tech + Non-Tech)' },
      { id: 'Technical / Engineering', lbl: '⚙️ Technical / Engineering' },
      { id: 'Non-Technical / General', lbl: '📋 Non-Technical / General' },
      { id: 'Both (Tech & General)', lbl: '🔀 Both (Tech & General)' }
    ];

    const q = st.agencySearch.trim().toLowerCase();
    const filtered = agencies.filter(a => {
      if (st.agencySector !== 'all' && (a.sector || 'Other') !== st.agencySector) return false;
      if (st.agencyEligibility !== 'all' && (a.eligibilityType || 'Both (Tech & General)') !== st.agencyEligibility) return false;
      if (!q) return true;
      return `${a.nameBn} ${a.nameEn} ${a.sector} ${a.orgType} ${a.entryPosts} ${a.authority} ${a.postingLocations} ${a.examPattern}`.toLowerCase().includes(q);
    });

    // Detail View for a selected organization
    if (st.activeAgencyId) {
      const idx = agencies.findIndex(a => a.id === st.activeAgencyId);
      const active = idx >= 0 ? agencies[idx] : null;
      if (!active) {
        st.activeAgencyId = null;
      } else {
        const prev = idx > 0 ? agencies[idx - 1] : null;
        const next = idx < agencies.length - 1 ? agencies[idx + 1] : null;
        body.innerHTML = `
          <div class="agency-nav-row">
            <button type="button" class="btn btn-outline btn-sm" id="btnBackAgencyDir">← সব প্রতিষ্ঠান (${agencies.length})</button>
            <div class="row-gap">
              ${prev ? `<button type="button" class="btn btn-outline btn-sm" data-goto-aid="${esc(prev.id)}">← ${esc(prev.nameBn.split('(')[0].trim().slice(0, 22))}</button>` : ''}
              ${next ? `<button type="button" class="btn btn-outline btn-sm" data-goto-aid="${esc(next.id)}">${esc(next.nameBn.split('(')[0].trim().slice(0, 22))} →</button>` : ''}
            </div>
          </div>

          <div class="card-panel bn-text">
            <div class="row-gap" style="justify-content:space-between;align-items:flex-start;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
              <div>
                <div class="row-gap" style="margin-bottom:6px;flex-wrap:wrap;gap:6px;">
                  <span class="agency-sector-pill">${esc(active.sector || 'General')}</span>
                  <span class="agency-type-pill">${esc(active.orgType || 'সরকারি')}</span>
                  <span class="bcs-tag">${esc(active.eligibilityType || 'Both')}</span>
                </div>
                <h3 style="margin:0;color:var(--navy);">${esc(active.icon || '🏢')} ${esc(active.nameBn)}</h3>
                <div class="small muted">${esc(active.nameEn || '')} • নিয়ন্ত্রক কর্তৃপক্ষ: <strong>${esc(active.authority || '')}</strong></div>
              </div>
              <span class="bcs-tag" style="font-size:13px;padding:5px 11px;">${esc(active.startingSalary || '')}</span>
            </div>

            <div class="career-kv-grid" style="margin:12px 0;">
              <div class="career-kv-box"><strong>🚪 প্রবেশ পদসমূহ (Entry Posts)</strong><p>${esc(active.entryPosts || '')}</p></div>
              <div class="career-kv-box"><strong>📍 পোস্টিং লোকেশন</strong><p>${esc(active.postingLocations || '')}</p></div>
              <div class="career-kv-box" style="grid-column:1/-1;"><strong>📝 পরীক্ষার ধরন ও প্রস্তুতি</strong><p>${esc(active.examPattern || '')}</p></div>
            </div>

            <h4 style="margin:12px 0 6px;color:var(--navy);">🪜 পদসোপান (Promotion Ladder)</h4>
            <div class="promo-ladder-strip" style="margin-bottom:14px;">
              ${(active.promotionLadder || []).map((step, si) => `<span class="ladder-pill">${esc(step)}</span>${si < active.promotionLadder.length - 1 ? '<span class="ladder-arrow">→</span>' : ''}`).join('')}
            </div>

            <div class="power-limit-grid">
              <div class="power-box">
                <h4>✅ কী কী ক্ষমতা ও কাজ করতে পারবেন</h4>
                <ul>${(active.powersAndAuthority || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="limit-box">
                <h4>⛔ কী করতে পারবেন না / আইনি সীমাবদ্ধতা</h4>
                <ul>${(active.whatYouCannotDo || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
            </div>

            <div class="power-limit-grid" style="margin-top:12px;">
              <div class="pros-box">
                <h4>🌟 সুবিধা (Pros)</h4>
                <ul>${(active.pros || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="cons-box">
                <h4>⚠️ চ্যালেঞ্জ ও সীমাবদ্ধতা (Cons)</h4>
                <ul>${(active.cons || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
        `;
        body.querySelector('#btnBackAgencyDir')?.addEventListener('click', () => {
          st.activeAgencyId = null;
          renderAgenciesTab(body, data);
        });
        body.querySelectorAll('[data-goto-aid]').forEach(btn => {
          btn.addEventListener('click', () => {
            st.activeAgencyId = btn.dataset.gotoAid;
            renderAgenciesTab(body, data);
            body.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
        return;
      }
    }

    // Browse Directory Grid View (All 36 Organizations across 9 sectors!)
    body.innerHTML = `
      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div class="small muted">মোট <strong>${filtered.length}</strong> / ${agencies.length} টি প্রতিষ্ঠান দেখানো হচ্ছে — যেকোনো কার্ডে ক্লিক করলে পূর্ণাঙ্গ ক্ষমতা, বেতন, প্রমোশন ও পরীক্ষার ধরন খুলবে!</div>
          <input type="text" id="agencySearchInput" class="text-input" style="max-width:300px;" value="${esc(st.agencySearch)}" placeholder="খুঁজুন: PGCB, BREB, DESCO, NESCO, পেট্রোবাংলা, বীমা, Judge..." />
        </div>
        <div class="chip-group" style="margin-bottom:8px;">
          <button type="button" class="chip ${st.agencySector === 'all' ? 'active' : ''}" data-asec="all">All Sectors (${agencies.length})</button>
          ${sectors.map(sec => {
            const cnt = agencies.filter(a => (a.sector || 'Other') === sec).length;
            return `<button type="button" class="chip ${st.agencySector === sec ? 'active' : ''}" data-asec="${esc(sec)}">${esc(sec)} (${cnt})</button>`;
          }).join('')}
        </div>
        <div class="chip-group" style="margin:0;">
          ${eligOpts.map(e => `<button type="button" class="chip ${st.agencyEligibility === e.id ? 'active' : ''}" data-aelig="${esc(e.id)}">${esc(e.lbl)}</button>`).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `<div class="empty-state bn-text">এই ফিল্টারে কোনো প্রতিষ্ঠান পাওয়া যায়নি — সার্চ বা ফিল্টার পরিবর্তন করুন।</div>` : `
        <div class="agency-dir-grid bn-text">
          ${filtered.map(a => `
            <div class="agency-dir-card" data-aid="${esc(a.id)}" role="button" tabindex="0">
              <div class="row-gap" style="justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <span class="agency-sector-pill">${esc(a.sector || 'General')}</span>
                <span class="agency-type-pill">${esc(a.orgType || 'সরকারি')}</span>
              </div>
              <div class="agency-dir-title">${esc(a.icon || '🏢')} ${esc(a.nameBn)}</div>
              <div class="small muted">${esc(a.nameEn || '')}</div>
              <div class="agency-dir-meta small">
                <div><strong>🚪 পদ:</strong> ${esc(String(a.entryPosts || '').slice(0, 72))}${String(a.entryPosts || '').length > 72 ? '…' : ''}</div>
                <div><strong>💵 বেতন:</strong> ${esc(String(a.startingSalary || '').slice(0, 64))}${String(a.startingSalary || '').length > 64 ? '…' : ''}</div>
              </div>
              <div class="row-gap" style="justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px dashed var(--border);">
                <span class="bcs-tag" style="font-size:11px;">${esc(a.eligibilityType || 'Both')}</span>
                <span class="small" style="font-weight:700;color:var(--primary);">বিস্তারিত দেখুন →</span>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `;

    body.querySelector('#agencySearchInput')?.addEventListener('input', (e) => {
      st.agencySearch = e.target.value;
      renderAgenciesTab(body, data);
    });
    body.querySelectorAll('[data-asec]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.agencySector = btn.dataset.asec;
        renderAgenciesTab(body, data);
      });
    });
    body.querySelectorAll('[data-aelig]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.agencyEligibility = btn.dataset.aelig;
        renderAgenciesTab(body, data);
      });
    });
    body.querySelectorAll('.agency-dir-card').forEach(card => {
      const open = () => {
        st.activeAgencyId = card.dataset.aid;
        try {
          appHistory.pushState({ view: 'career-guide', sub: 'agency-detail', agencyId: st.activeAgencyId }, '', '/career-guide/');
        } catch {}
        renderAgenciesTab(body, data);
        body.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function renderCalculatorTab(body, data) {
    const scales2015 = data.payScale2015 || [];
    const scales2026 = data.payScale2026 || scales2015;
    const meta = data.payScale2026Meta || {};
    const g2015 = scales2015.find(g => g.grade === Number(st.calc.grade)) || scales2015[8] || scales2015[0];
    const g2026 = scales2026.find(g => g.grade === Number(st.calc.grade)) || g2015;
    const res = computeSalaryAndPension(g2015, g2026, st.calc);

    body.innerHTML = `
      <div class="viva-disclaimer-banner bn-text" style="margin-bottom:14px;">
        <strong>📢 আপডেট: ৯ম জাতীয় বেতন স্কেল ২০২৬</strong> — ${esc(meta.orderTitle || 'চাকরি (বেতন ও ভাতাদি) আদেশ, ২০২৬')} (${esc(meta.sroRef || 'S.R.O. No. 347-Ain/2026')}, কার্যকর: <strong>${esc(meta.effectiveDate || '১ জুলাই ২০২৬')}</strong>)।<br/>
        <span class="small">🌟 বিশেষ নির্ধারিত পদ: <strong>মন্ত্রিপরিষদ সচিব / মুখ্য সচিব: ৳১,৭২,০০০</strong> &nbsp;|&nbsp; <strong>সিনিয়র সচিব: ৳১,৬৪,০০০</strong> &nbsp;|&nbsp; গ্রেড-৯ প্রবেশ মূল বেতন ৳২২,০০০ থেকে বেড়ে <strong>৳৪৪,০০০</strong> হয়েছে!</span>
      </div>

      <div class="card-panel bn-text" style="margin-bottom:18px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:12px;">
          <h3 style="margin:0;color:var(--navy);">🧮 বেতন, বোনাস ও পেনশন ক্যালকুলেটর (৯ম পে-স্কেল ২০২৬ ও ২০১৫ তুলনা)</h3>
          <span class="bcs-tag">${esc(res.phaseRatioLabel)}</span>
        </div>

        <div class="form-grid-4">
          <div>
            <label class="form-label">গ্রেড (Grade 1–20)</label>
            <select id="calcGrade" class="select-input">
              ${scales2026.map(g => {
                const oldG = scales2015.find(o => o.grade === g.grade) || g;
                return `<option value="${g.grade}" ${Number(st.calc.grade) === g.grade ? 'selected' : ''}>Grade ${g.grade} (${fmtTk(g.basicMin)} • ছিল ${fmtTk(oldG.basicMin)})</option>`;
              }).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">বাস্তবায়ন ধাপ (Phase)</label>
            <select id="calcPhase" class="select-input">
              <option value="full2026" ${st.calc.phase === 'full2026' ? 'selected' : ''}>🚀 পূর্ণাঙ্গ ২০২৬ স্কেল (১০০% + ২০২৮ ভাতা)</option>
              <option value="phase1" ${st.calc.phase === 'phase1' ? 'selected' : ''}>📅 ধাপ ১ (জুলাই–ডিসেম্বর ২০২৬: ৪০%/৫০%)</option>
              <option value="phase2" ${st.calc.phase === 'phase2' ? 'selected' : ''}>📅 ধাপ ২ (জানুয়ারি–জুন ২০২৭: ৭০%/৭৫%)</option>
              <option value="phase3" ${st.calc.phase === 'phase3' ? 'selected' : ''}>📅 ধাপ ৩ (জুলাই–ডিসেম্বর ২০২৭: ১০০% বেসিক)</option>
              <option value="scale2015" ${st.calc.phase === 'scale2015' ? 'selected' : ''}>📜 তুলনা: ৮ম বেতন স্কেল ২০১৫</option>
            </select>
          </div>
          <div>
            <label class="form-label">কর্মস্থল (Location)</label>
            <select id="calcLoc" class="select-input">
              <option value="dhaka" ${st.calc.location === 'dhaka' ? 'selected' : ''}>ঢাকা সিটি কর্পোরেশন</option>
              <option value="metro" ${st.calc.location === 'metro' ? 'selected' : ''}>অন্যান্য সিটি / সাভার / নারায়ণগঞ্জ</option>
              <option value="other" ${st.calc.location === 'other' ? 'selected' : ''}>জেলা / উপজেলা / অন্যান্য</option>
            </select>
          </div>
          <div>
            <label class="form-label">ইনক্রিমেন্ট (0–15) ও মেয়াদ</label>
            <div class="row-gap" style="flex-wrap:nowrap;">
              <input type="number" id="calcInc" class="text-input" min="0" max="15" value="${st.calc.increments}" title="বার্ষিক ইনক্রিমেন্ট বছর" />
              <input type="number" id="calcYears" class="text-input" min="5" max="35" value="${st.calc.serviceYears}" title="চাকরির মেয়াদ (অবসর)" />
            </div>
          </div>
        </div>

        ${res.useNewAllowances ? `
          <label class="omr-lock-toggle" style="margin-top:10px;">
            <input type="checkbox" id="calcAge50" ${st.calc.ageOver50 ? 'checked' : ''} />
            <span>বয়স ৫০ বছরের বেশি (চিকিৎসা ভাতা ৳৩,০০০ → ৳৪,০০০/মাস)</span>
          </label>
        ` : ''}

        <div class="kpi-6-grid" style="margin-top:16px;">
          <div class="kpi-card"><div class="kpi-label">মূল বেতন (Basic)</div><div class="kpi-val">${fmtTk(res.basic)}</div><div class="small muted">২০১৫: ${fmtTk(res.basic2015)}</div></div>
          <div class="kpi-card kpi-blue"><div class="kpi-label">বাড়ি ভাড়া (${res.hrPct}%)</div><div class="kpi-val">${fmtTk(res.houseRent)}</div><div class="small muted">${res.useNewAllowances ? 'নতুন ২০২৮ হার' : 'পূর্বের হার'}</div></div>
          <div class="kpi-card"><div class="kpi-label">চিকিৎসা (+টিফিন)</div><div class="kpi-val">${fmtTk(res.medical + res.tiffin)}</div><div class="small muted">${res.useNewAllowances ? (st.calc.ageOver50 ? '৫০+ বছর স্ল্যাব' : '≤৫০ বছর স্ল্যাব') : 'পূর্বের হার'}</div></div>
          <div class="kpi-card kpi-green"><div class="kpi-label">মাসিক গ্রস বেতন</div><div class="kpi-val">${fmtTk(res.grossMonthly)}</div><div class="small muted">শিক্ষা/মোবাইল বাদে</div></div>
          <div class="kpi-card kpi-amber"><div class="kpi-label">এককালীন আনুতোষিক (${res.pensionRate}%)</div><div class="kpi-val">${fmtTk(res.lumpSumGratuity)}</div><div class="small muted">× ${res.lumpSumFactor} গুণক</div></div>
          <div class="kpi-card kpi-green"><div class="kpi-label">আজীবন মাসিক পেনশন</div><div class="kpi-val">${fmtTk(res.monthlyPension)}</div><div class="small muted">চিকিৎসা ভাতাসহ</div></div>
        </div>
        <p class="small muted" style="margin:10px 0 0;line-height:1.6;">
          💡 উৎসব ভাতা: বছরে ২টি × ${fmtTk(res.festivalBonus)} | বাংলা নববর্ষ ভাতা (${res.useNewAllowances ? '১৫%' : '২০%'}): ${fmtTk(res.noboborsho)} | উদাহরণ পদ: <strong>${esc(g2026.examplePosts || '')}</strong>। *(অতিরিক্ত শিক্ষা সহায়তা ভাতা সন্তানপ্রতি ৳৫০০, সর্বোচ্চ ৳১,০০০ এবং পদভিত্তিক মোবাইল/ইন্টারনেট ভাতা যুক্ত হলে ঢাকায় গ্রেড-৯ কর্মকর্তার মোট প্রাপ্য প্রায় <strong>৳৬৮,০০০–৳৭০,০০০+</strong>! চূড়ান্ত হিসাব আইবিএএস++ ও সংশ্লিষ্ট প্রজ্ঞাপন অনুযায়ী নির্ধারিত।)*
        </p>
      </div>

      ${Array.isArray(meta.phasedRollout) && meta.phasedRollout.length ? `
        <div class="card-panel bn-text" style="margin-bottom:18px;">
          <h4 style="margin:0 0 10px;color:var(--navy);">📅 ধাপে ধাপে বাস্তবায়নের সরকারি সময়সূচি (২০২৬–২০২৮)</h4>
          <div class="career-stages-grid">
            ${meta.phasedRollout.map(p => `
              <div class="career-stage-card">
                <strong style="display:block;color:var(--primary);font-size:13.5px;margin-bottom:4px;">${esc(p.phase)}</strong>
                <p class="small" style="margin:0;line-height:1.55;">${esc(p.detail)}</p>
              </div>
            `).join('')}
          </div>
          ${meta.exclusionsNote ? `<p class="small muted" style="margin:10px 0 0;">📌 নোট: ${esc(meta.exclusionsNote)}</p>` : ''}
        </div>
      ` : ''}

      <div class="card-panel bn-text">
        <h3 style="margin:0 0 10px;color:var(--navy);">📊 পূর্ণাঙ্গ ২০টি গ্রেডের তুলনা — ৮ম স্কেল (২০১৫) বনাম ৯ম স্কেল (২০২৬)</h3>
        <div class="table-scroll">
          <table class="blueprint-table" style="margin:0;">
            <thead>
              <tr><th>গ্রেড</th><th>২০১৫ মূল বেতন (৮ম)</th><th>২০২৬ নতুন মূল বেতন (৯ম)</th><th>শ্রেণি / ধরন</th><th>উল্লেখযোগ্য পদসমূহ</th></tr>
            </thead>
            <tbody>
              ${scales2026.map(g => {
                const oldG = scales2015.find(o => o.grade === g.grade) || g;
                return `
                  <tr class="${Number(st.calc.grade) === g.grade ? 'is-calc-active' : ''}">
                    <td><strong>Grade ${g.grade}</strong></td>
                    <td class="small muted">${oldG.basicMin === oldG.basicMax ? fmtTk(oldG.basicMin) + ' (নির্ধারিত)' : fmtTk(oldG.basicMin) + ' – ' + fmtTk(oldG.basicMax)}</td>
                    <td><strong style="color:var(--primary);">${g.basicMin === g.basicMax ? fmtTk(g.basicMin) + ' (নির্ধারিত)' : fmtTk(g.basicMin) + ' – ' + fmtTk(g.basicMax)}</strong></td>
                    <td><span class="bcs-tag">${esc(g.classLabel || '')}</span></td>
                    <td class="small">${esc(g.examplePosts || '')}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    body.querySelector('#calcGrade')?.addEventListener('change', (e) => { st.calc.grade = Number(e.target.value); renderCalculatorTab(body, data); });
    body.querySelector('#calcPhase')?.addEventListener('change', (e) => { st.calc.phase = e.target.value; renderCalculatorTab(body, data); });
    body.querySelector('#calcLoc')?.addEventListener('change', (e) => { st.calc.location = e.target.value; renderCalculatorTab(body, data); });
    body.querySelector('#calcAge50')?.addEventListener('change', (e) => { st.calc.ageOver50 = e.target.checked; renderCalculatorTab(body, data); });
    body.querySelector('#calcInc')?.addEventListener('input', (e) => { st.calc.increments = Math.max(0, Math.min(15, Number(e.target.value || 0))); renderCalculatorTab(body, data); });
    body.querySelector('#calcYears')?.addEventListener('input', (e) => { st.calc.serviceYears = Math.max(5, Math.min(35, Number(e.target.value || 25))); renderCalculatorTab(body, data); });
  }

  // ==================== VIEW 20: VIVA EXPERIENCE HUB ====================
  function stopMockTimer() {
    if (st.mockInterval) {
      clearInterval(st.mockInterval);
      st.mockInterval = null;
    }
  }

  function startMockTimer() {
    stopMockTimer();
    st.mockTimer = 45;
    st.mockInterval = setInterval(() => {
      st.mockTimer--;
      const tEl = document.getElementById('vivaMockTimer');
      if (tEl) tEl.textContent = `⏱ ${Math.max(0, st.mockTimer)}s`;
      if (st.mockTimer <= 0) {
        stopMockTimer();
        st.mockRevealed = true;
        renderViva();
      }
    }, 1000);
  }

  async function renderViva() {
    const el = document.getElementById('vivaHubContainer');
    if (!el) return;
    if (!st.vivaData) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>ভাইভা এক্সপেরিয়েন্স হাব প্রস্তুত হচ্ছে...</span></div>`;
    }
    let data;
    try {
      data = await ensureViva();
    } catch {
      el.innerHTML = `<div class="trap-card">ভাইভা হাব লোড করতে সমস্যা হয়েছে।</div>`;
      return;
    }

    // Active Board Session Viewer
    if (st.activeSessionId) {
      const sess = (data.sessions || []).find(s => s.id === st.activeSessionId);
      if (sess) {
        renderVivaSessionRoom(el, sess);
        return;
      }
      st.activeSessionId = null;
    }

    const cats = data.categories || [];
    const sessions = (data.sessions || []).filter(s => s.categoryId === st.vivaCat);
    const guide = data.etiquetteGuide || {};

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:14px;">
        <h2>🎤 Viva Experience Hub — সম্ভাব্য / মডেল ভাইভা বোর্ড</h2>
        <p>BCS, NSI, BJS (Judge), BPSC Non-Cadre, IBA (DU) ও Bank/Power Sector-এর পূর্ণাঙ্গ বোর্ড সিমুলেশন — Read Mode ও ৪৫ সেকেন্ডের লাইভ Mock Viva Drill!</p>
      </div>

      <div class="viva-disclaimer-banner bn-text">
        ${esc(data.disclaimer || '')}
      </div>

      <div class="row-gap" style="justify-content:space-between;margin:14px 0;flex-wrap:wrap;">
        <div class="chip-group" style="margin:0;">
          ${cats.map(c => `<button type="button" class="chip ${st.vivaCat === c.id ? 'active' : ''}" data-vcat="${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</button>`).join('')}
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="btnToggleVivaGuide">👔 Dress Code ও Golden Rules ${st.vivaShowGuide ? '▲' : '▼'}</button>
      </div>

      ${st.vivaShowGuide ? `
        <div class="card-panel bn-text" style="margin-bottom:16px;">
          <div class="power-limit-grid">
            <div class="career-kv-box">
              <strong>👔 ছেলেদের ড্রেস কোড</strong>
              <ul>${(guide.dressCodeMen || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="career-kv-box">
              <strong>👗 মেয়েদের ড্রেস কোড</strong>
              <ul>${(guide.dressCodeWomen || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="power-limit-grid" style="margin-top:12px;">
            <div class="power-box">
              <h4>🌟 ভাইভার ১০টি গোল্ডেন রুলস</h4>
              <ul>${(guide.tenGoldenRules || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="limit-box">
              <h4>⚠️ সাধারণ ট্র্যাপ ও বাঁচার কৌশল</h4>
              <ul>${(guide.commonTraps || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      ` : ''}

      <div class="viva-session-grid bn-text">
        ${sessions.map(s => `
          <div class="viva-session-card" data-sid="${esc(s.id)}">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:6px;">
              <span class="bcs-tag">${esc(s.badge || 'সম্ভাব্য / মডেল বোর্ড')}</span>
              <span class="small muted">${esc(s.difficulty || 'Moderate')} • ${s.durationMin || 15} min</span>
            </div>
            <h3 style="margin:4px 0;font-size:16.5px;color:var(--navy);">${esc(s.title)}</h3>
            <div class="small muted" style="margin-bottom:8px;">🎯 ${esc(s.targetPost)}</div>
            <div class="small" style="margin-bottom:10px;">
              <span>👥 ${esc(s.boardComposition)}</span><br/>
              <span>🗣 ${esc(s.language)} • 💬 ${(s.exchanges || []).length}টি প্রশ্নোত্তর</span>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-primary btn-sm btn-open-viva-read" data-sid="${esc(s.id)}">📖 পড়ুন</button>
              <button type="button" class="btn btn-outline btn-sm btn-open-viva-mock" data-sid="${esc(s.id)}">🎙️ Mock Drill (45s)</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-vcat]').forEach(btn => {
      btn.addEventListener('click', () => { st.vivaCat = btn.dataset.vcat; renderViva(); });
    });
    el.querySelector('#btnToggleVivaGuide')?.addEventListener('click', () => { st.vivaShowGuide = !st.vivaShowGuide; renderViva(); });
    el.querySelectorAll('.btn-open-viva-read').forEach(btn => {
      btn.addEventListener('click', () => {
        stopMockTimer();
        st.activeSessionId = btn.dataset.sid;
        st.vivaMode = 'read';
        try {
          appHistory.pushState({ view: 'viva-hub', sub: 'viva-session', sessionId: st.activeSessionId }, '', '/viva-hub/');
        } catch {}
        renderViva();
      });
    });
    el.querySelectorAll('.btn-open-viva-mock').forEach(btn => {
      btn.addEventListener('click', () => {
        st.activeSessionId = btn.dataset.sid;
        st.vivaMode = 'mock';
        st.mockIdx = 0;
        st.mockRevealed = false;
        st.mockGood = 0;
        st.mockRetry = 0;
        st.mockDone = false;
        try {
          appHistory.pushState({ view: 'viva-hub', sub: 'viva-session', sessionId: st.activeSessionId }, '', '/viva-hub/');
        } catch {}
        startMockTimer();
        renderViva();
      });
    });
  }

  function renderVivaSessionRoom(el, sess) {
    const exchanges = sess.exchanges || [];
    el.innerHTML = `
      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="btnBackVivaList">← All Viva Boards</button>
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${st.vivaMode === 'read' ? 'active' : ''}" id="btnVivaReadMode">📖 Read Full Board</button>
          <button type="button" class="chip ${st.vivaMode === 'mock' ? 'active' : ''}" id="btnVivaMockMode">🎙️ Mock Viva Drill (45s)</button>
        </div>
      </div>

      <div class="hero-banner bn-text" style="padding:18px 22px;margin-bottom:16px;">
        <span class="notice-badge" style="margin-bottom:6px;display:inline-block;">${esc(sess.badge || 'সম্ভাব্য / মডেল বোর্ড')}</span>
        <h2 style="font-size:20px;margin:2px 0;">${esc(sess.title)}</h2>
        <p style="font-size:13px;margin:4px 0 0;">🎯 ${esc(sess.targetPost)} &nbsp;|&nbsp; 👥 ${esc(sess.boardComposition)} &nbsp;|&nbsp; 🗣 ${esc(sess.language)}</p>
      </div>

      ${st.vivaMode === 'read' ? `
        <div class="viva-dialogue-list bn-text">
          ${exchanges.map((ex, i) => `
            <div class="viva-turn-card">
              <div class="viva-speaker-row">
                <span class="speaker-pill spk-${esc(String(ex.speaker || '').toLowerCase().replace(/[^a-z0-9]/g, ''))}">👤 ${esc(ex.speaker || 'Chairman')} • Q${i + 1}</span>
              </div>
              <div class="viva-q">“${esc(ex.q)}”</div>
              <div class="viva-ans"><strong>✅ আদর্শ উত্তর:</strong> ${esc(ex.idealAnswer)}</div>
              ${ex.boardTip ? `<div class="viva-tip"><strong>💡 বোর্ড টিপস:</strong> ${esc(ex.boardTip)}</div>` : ''}
            </div>
          `).join('')}
        </div>
        ${sess.verdictNote ? `<div class="framework-card bn-text" style="margin-top:14px;"><strong>🏁 বোর্ড পর্যবেক্ষণ:</strong> ${esc(sess.verdictNote)}</div>` : ''}
      ` : renderMockVivaStage(exchanges, sess)}
    `;

    el.querySelector('#btnBackVivaList')?.addEventListener('click', () => {
      stopMockTimer();
      st.activeSessionId = null;
      renderViva();
    });
    el.querySelector('#btnVivaReadMode')?.addEventListener('click', () => {
      stopMockTimer();
      st.vivaMode = 'read';
      renderViva();
    });
    el.querySelector('#btnVivaMockMode')?.addEventListener('click', () => {
      st.vivaMode = 'mock';
      st.mockIdx = 0;
      st.mockRevealed = false;
      st.mockGood = 0;
      st.mockRetry = 0;
      st.mockDone = false;
      startMockTimer();
      renderViva();
    });
    el.querySelector('#btnRevealMockAns')?.addEventListener('click', () => {
      stopMockTimer();
      st.mockRevealed = true;
      renderViva();
    });
    const advance = (good) => {
      stopMockTimer();
      if (good) st.mockGood++;
      else st.mockRetry++;
      if (st.mockIdx + 1 >= exchanges.length) {
        st.mockDone = true;
        if (window.BCSCloud?.isLoggedIn?.()) window.BCSCloud.awardXp?.(15, 'viva_mock');
        else notify('🎉 Mock Viva সেশন সম্পন্ন! দারুণ অনুশীলন!');
      } else {
        st.mockIdx++;
        st.mockRevealed = false;
        startMockTimer();
      }
      renderViva();
    };
    el.querySelector('#btnMockGood')?.addEventListener('click', () => advance(true));
    el.querySelector('#btnMockRetry')?.addEventListener('click', () => advance(false));
    el.querySelector('#btnMockRestart')?.addEventListener('click', () => {
      st.mockIdx = 0;
      st.mockRevealed = false;
      st.mockGood = 0;
      st.mockRetry = 0;
      st.mockDone = false;
      startMockTimer();
      renderViva();
    });
  }

  function renderMockVivaStage(exchanges, sess) {
    if (st.mockDone) {
      return `
        <div class="card-panel bn-text" style="text-align:center;padding:30px;">
          <div style="font-size:44px;">🎤</div>
          <h3 style="margin:6px 0;color:var(--navy);">Mock Viva সম্পন্ন!</h3>
          <p class="muted">ভালো হয়েছে: <strong>${st.mockGood}</strong>টি &nbsp;|&nbsp; আবার প্র্যাকটিস: <strong>${st.mockRetry}</strong>টি (মোট ${exchanges.length}টি প্রশ্ন)</p>
          ${sess.verdictNote ? `<div class="framework-card" style="text-align:left;max-width:600px;margin:12px auto;">${esc(sess.verdictNote)}</div>` : ''}
          <button type="button" class="btn btn-primary" id="btnMockRestart">↺ আবার Mock Drill দিন</button>
        </div>
      `;
    }
    const ex = exchanges[st.mockIdx];
    return `
      <div class="card-panel bn-text">
        <div class="omr-bar" style="position:static;margin-bottom:14px;">
          <div>👤 <strong>${esc(ex.speaker)}</strong> • প্রশ্ন <strong>${st.mockIdx + 1}/${exchanges.length}</strong></div>
          <div id="vivaMockTimer" style="font-weight:800;font-size:16px;">⏱ ${st.mockTimer}s</div>
        </div>
        <div class="viva-mock-q">“${esc(ex.q)}”</div>
        ${!st.mockRevealed ? `
          <div style="text-align:center;margin:18px 0;">
            <p class="small muted">আগে নিজে মনে মনে বা জোরে উত্তর দিন — তারপর আদর্শ উত্তর দেখুন!</p>
            <button type="button" class="btn btn-primary" id="btnRevealMockAns">👁 আদর্শ উত্তর দেখুন</button>
          </div>
        ` : `
          <div class="viva-ans" style="margin-top:12px;"><strong>✅ আদর্শ উত্তর:</strong> ${esc(ex.idealAnswer)}</div>
          ${ex.boardTip ? `<div class="viva-tip"><strong>💡 বোর্ড টিপস:</strong> ${esc(ex.boardTip)}</div>` : ''}
          <div class="row-gap" style="justify-content:center;margin-top:16px;">
            <button type="button" class="btn btn-danger-soft" id="btnMockRetry">↺ আবার প্র্যাকটিস</button>
            <button type="button" class="btn btn-primary" id="btnMockGood">✓ ভালো হয়েছে → পরের প্রশ্ন</button>
          </div>
        `}
      </div>
    `;
  }

  // ==================== VIEW 21: WRITTEN EXAM ARCHIVE ====================
  async function renderWritten() {
    const el = document.getElementById('writtenArchiveContainer');
    if (!el) return;
    if (!st.writtenData) {
      el.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>লিখিত পরীক্ষার আর্কাইভ প্রস্তুত হচ্ছে...</span></div>`;
    }
    let data, cat;
    try {
      [data, cat] = await Promise.all([ensureWritten(), ensureCatalog()]);
    } catch {
      el.innerHTML = `<div class="trap-card">লিখিত আর্কাইভ লোড করতে সমস্যা হয়েছে।</div>`;
      return;
    }

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:14px;">
        <h2>✍️ Written Exam Archive — BCS ৩৪তম–৪৬তম ও স্পেশাল ট্র্যাক</h2>
        <p>আলাদা আলাদা লিখিত প্রশ্নপত্র (Bangla, English, BD/Intl Affairs, Math, Science/ICT, EEE Power, Bank, IT/CSE, NSI/IBA) এবং আমাদের ২৫টি বইয়ের <strong>৮৯৬টি</strong> লিখিত সমাধান এক জায়গায়!</p>
      </div>

      <div class="row-gap" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;">
        <div class="chip-group" style="margin:0;">
          <button type="button" class="chip ${st.writtenMode === 'papers' ? 'active' : ''}" id="btnWModePapers">📜 বিগত ও মডেল প্রশ্নপত্র (${(data.papers || []).length})</button>
          <button type="button" class="chip ${st.writtenMode === 'vault' ? 'active' : ''}" id="btnWModeVault">📚 সাবজেক্টভিত্তিক লিখিত ভল্ট (৮৯৬+)</button>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="btnPrintWritten">🖨 Print Paper</button>
      </div>

      <div id="writtenModeBody"></div>
    `;

    el.querySelector('#btnWModePapers')?.addEventListener('click', () => { st.writtenMode = 'papers'; renderWritten(); });
    el.querySelector('#btnWModeVault')?.addEventListener('click', () => { st.writtenMode = 'vault'; renderWritten(); });
    el.querySelector('#btnPrintWritten')?.addEventListener('click', () => window.print());

    const body = el.querySelector('#writtenModeBody');
    if (st.writtenMode === 'papers') renderWrittenPapers(body, data);
    else await renderWrittenVault(body, cat);
  }

  function renderWrittenPapers(body, data) {
    const cats = data.categories || [];
    const papersInCat = (data.papers || []).filter(p => p.categoryId === st.writtenCat);
    const activePaper = papersInCat.find(p => p.id === st.activePaperId) || papersInCat[0];
    if (activePaper) st.activePaperId = activePaper.id;

    const subjects = activePaper ? [...new Set((activePaper.questions || []).map(q => q.subject))] : [];
    const qStr = st.writtenSearch.trim().toLowerCase();
    const visibleQs = (activePaper?.questions || []).filter(q => {
      if (st.writtenSubjFilter !== 'all' && q.subject !== st.writtenSubjFilter) return false;
      if (!qStr) return true;
      return `${q.subject} ${q.question} ${q.modelAnswer} ${q.framework}`.toLowerCase().includes(qStr);
    });

    body.innerHTML = `
      <div class="viva-disclaimer-banner bn-text" style="margin-bottom:12px;">${esc(data.disclaimer || '')}</div>

      <div class="chip-group" style="margin-bottom:10px;">
        ${cats.map(c => `<button type="button" class="chip ${st.writtenCat === c.id ? 'active' : ''}" data-wcat="${esc(c.id)}">${esc(c.name)}</button>`).join('')}
      </div>

      <div class="topic-pills-row" style="margin-bottom:12px;">
        ${papersInCat.map(p => `
          <button type="button" class="topic-pill-btn ${activePaper?.id === p.id ? 'active' : ''}" data-pid="${esc(p.id)}">
            ${esc(p.examLabel)} ${p.year ? `(${esc(p.year)})` : ''}
          </button>
        `).join('')}
      </div>

      ${activePaper ? `
        <div class="card-panel bn-text" style="margin-bottom:14px;">
          <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;color:var(--navy);">${esc(activePaper.examLabel)}</h3>
              <div class="small muted">পূর্ণমান: <strong>${activePaper.totalMarks}</strong> • সময়: <strong>${esc(activePaper.duration)}</strong> • মাধ্যম: <strong>${esc(activePaper.language)}</strong></div>
              ${activePaper.note ? `<div class="small" style="margin-top:4px;color:var(--primary);">${esc(activePaper.note)}</div>` : ''}
            </div>
            <div class="row-gap">
              <select id="writtenSubjSelect" class="select-input" style="width:auto;">
                <option value="all">All Subjects (${activePaper.questions.length})</option>
                ${subjects.map(s => `<option value="${esc(s)}" ${st.writtenSubjFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
              </select>
              <input type="text" id="writtenSearchInput" class="text-input" style="max-width:200px;" value="${esc(st.writtenSearch)}" placeholder="প্রশ্ন খুঁজুন..." />
            </div>
          </div>
        </div>

        ${visibleQs.map((q, i) => {
          const solKey = `${activePaper.id}_${q.id || i}`;
          const isOpen = Boolean(st.openSolIds[solKey]);
          return `
            <div class="written-card bn-text">
              <div class="row-gap" style="justify-content:space-between;margin-bottom:6px;">
                <span class="written-type">✍️ Q${i + 1} • ${esc(q.subject)}</span>
                <span class="bcs-tag">${esc(q.marks)} নম্বর</span>
              </div>
              <div class="written-prompt" style="margin-bottom:8px;">${fmtInline(q.question)}</div>
              ${q.framework ? `<div class="small muted" style="margin-bottom:8px;"><strong>📐 উত্তর কাঠামো:</strong> ${esc(q.framework)}</div>` : ''}
              <button type="button" class="btn btn-sm ${isOpen ? 'btn-outline' : 'btn-primary'} btn-toggle-warch" data-skey="${esc(solKey)}">
                ${isOpen ? '▲ মডেল উত্তর লুকান' : '👁 মডেল উত্তর ও সমাধান দেখুন'}
              </button>
              ${isOpen ? `
                <div class="written-solution-wrap">${fmtBlock(q.modelAnswer)}</div>
                ${q.examinerTip ? `<div class="viva-tip" style="margin-top:8px;"><strong>🎯 Examiner's Tip:</strong> ${esc(q.examinerTip)}</div>` : ''}
              ` : ''}
            </div>
          `;
        }).join('')}
      ` : `<div class="empty-state">এই ক্যাটাগরিতে কোনো প্রশ্নপত্র পাওয়া যায়নি।</div>`}
    `;

    body.querySelectorAll('[data-wcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.writtenCat = btn.dataset.wcat;
        st.writtenSubjFilter = 'all';
        const first = (data.papers || []).find(p => p.categoryId === st.writtenCat);
        st.activePaperId = first?.id || '';
        renderWrittenPapers(body, data);
      });
    });
    body.querySelectorAll('[data-pid]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.activePaperId = btn.dataset.pid;
        st.writtenSubjFilter = 'all';
        renderWrittenPapers(body, data);
      });
    });
    body.querySelector('#writtenSubjSelect')?.addEventListener('change', (e) => {
      st.writtenSubjFilter = e.target.value;
      renderWrittenPapers(body, data);
    });
    body.querySelector('#writtenSearchInput')?.addEventListener('input', (e) => {
      st.writtenSearch = e.target.value;
      renderWrittenPapers(body, data);
    });
    body.querySelectorAll('.btn-toggle-warch').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.skey;
        st.openSolIds[k] = !st.openSolIds[k];
        renderWrittenPapers(body, data);
      });
    });
  }

  async function renderWrittenVault(body, cat) {
    const subjects = (cat.subjects || []).filter(s => s.status === 'live');
    const activeMeta = subjects.find(s => s.id === st.vaultSubjectId) || subjects[0];
    if (!activeMeta) return;
    st.vaultSubjectId = activeMeta.id;

    if (!st.subjectWrittenCache[activeMeta.id]) {
      body.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>${esc(activeMeta.name)} লিখিত সমাধান প্রস্তুত হচ্ছে...</span></div>`;
      const mod = await fetch(`/data/study/${activeMeta.file}?v=${ASSET_VER}`, { cache: 'no-cache' }).then(r => r.json());
      const items = [];
      (mod.topics || []).forEach((t, ti) => {
        (t.written || []).forEach((w, wi) => {
          items.push({ ...w, topicTitle: t.title, topicIdx: ti, key: `v_${activeMeta.id}_${ti}_${wi}` });
        });
      });
      st.subjectWrittenCache[activeMeta.id] = items;
    }

    const q = st.vaultSearch.trim().toLowerCase();
    const list = st.subjectWrittenCache[activeMeta.id].filter(w => {
      if (!q) return true;
      return `${w.topicTitle} ${w.title || ''} ${w.question || w.q || ''} ${w.solution || w.modelAnswer || ''}`.toLowerCase().includes(q);
    });

    body.innerHTML = `
      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;">
          <select id="vaultSubjSelect" class="select-input" style="max-width:340px;">
            ${subjects.map(s => `<option value="${esc(s.id)}" ${s.id === activeMeta.id ? 'selected' : ''}>${esc(s.icon)} ${esc(s.name)}</option>`).join('')}
          </select>
          <input type="text" id="vaultSearchInput" class="text-input" style="max-width:240px;" value="${esc(st.vaultSearch)}" placeholder="লিখিত প্রশ্ন খুঁজুন..." />
        </div>
        <div class="small muted" style="margin-top:6px;">মোট <strong>${list.length}</strong>টি যাচাইকৃত লিখিত সমাধান (${esc(activeMeta.name)})</div>
      </div>

      ${list.map((w, i) => {
        const isOpen = Boolean(st.openSolIds[w.key]);
        const prompt = w.question || w.q || '';
        const sol = w.solution || w.modelAnswer || '';
        return `
          <div class="written-card bn-text">
            <div class="row-gap" style="justify-content:space-between;margin-bottom:6px;">
              <span class="written-type">✍️ #${i + 1} • ${esc(w.topicTitle)}</span>
              <button type="button" class="mcq-act-pill mcq-act-src btn-vault-jump" data-sid="${esc(activeMeta.id)}" data-tidx="${w.topicIdx}">📖 অধ্যায়ে যান →</button>
            </div>
            ${w.title ? `<div class="small" style="font-weight:700;color:var(--navy);margin-bottom:4px;">${esc(w.title)}</div>` : ''}
            <div class="written-prompt" style="margin-bottom:8px;">${fmtInline(prompt)}</div>
            <button type="button" class="btn btn-sm ${isOpen ? 'btn-outline' : 'btn-primary'} btn-toggle-warch" data-skey="${esc(w.key)}">
              ${isOpen ? '▲ সমাধান লুকান' : '👁 ধাপে ধাপে সমাধান দেখুন'}
            </button>
            ${isOpen ? `<div class="written-solution-wrap">${fmtBlock(sol)}</div>` : ''}
          </div>
        `;
      }).join('')}
    `;

    body.querySelector('#vaultSubjSelect')?.addEventListener('change', (e) => {
      st.vaultSubjectId = e.target.value;
      renderWrittenVault(body, cat);
    });
    body.querySelector('#vaultSearchInput')?.addEventListener('input', (e) => {
      st.vaultSearch = e.target.value;
      renderWrittenVault(body, cat);
    });
    body.querySelectorAll('.btn-vault-jump').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.openStudySubjectTopic) window.openStudySubjectTopic(btn.dataset.sid, Number(btn.dataset.tidx || 0));
      });
    });
    body.querySelectorAll('.btn-toggle-warch').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.skey;
        st.openSolIds[k] = !st.openSolIds[k];
        renderWrittenVault(body, cat);
      });
    });
  }

  // ==================== WIRE NAVIGATION ====================
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if (v === 'career-guide') renderCareer();
      if (v === 'viva-hub') renderViva();
      if (v === 'written-archive') renderWritten();
    });
  });

  window.CareerVivaWritten = {
    renderCareer,
    renderViva,
    renderWritten,
    restoreFromHistory: (stObj = {}) => {
      if (stObj.view === 'career-guide') {
        st.careerTab = stObj.sub === 'agency-detail' ? 'agencies' : st.careerTab;
        st.activeAgencyId = stObj.sub === 'agency-detail' ? (stObj.agencyId || null) : null;
        renderCareer();
      } else if (stObj.view === 'viva-hub') {
        stopMockTimer();
        st.activeSessionId = stObj.sub === 'viva-session' ? (stObj.sessionId || null) : null;
        renderViva();
      }
    }
  };
})();
