/* অধ্যবসায় — Real-Textbook Interactive Reading Highlighter & Pencil Marker System
 * Supports 4 highlighter colors + graphite pencil underline, drag-select popover,
 * mobile Tap-to-Mark mode, margin notes, chapter summary drawer & Supabase sync.
 * 100% client-side & free (zero schema migration via profiles.quick_notes JSONB).
 */
(function () {
  'use strict';

  const FALLBACK_KEY = 'oddhoboshay_reading_highlights_v1';
  const PREF_PEN_KEY = 'oddhoboshay_active_pen_v1';
  const MAX_HIGHLIGHTS_PER_CTX = 80;
  const MAX_TEXT_LEN = 800;

  const MARKER_STYLES = [
    { id: 'yellow', icon: '🟡', label: 'হলুদ', title: 'মূল পয়েন্ট (Yellow)' },
    { id: 'green',  icon: '🟢', label: 'সবুজ', title: 'সূত্র / তথ্য (Green)' },
    { id: 'pink',   icon: '🩷', label: 'গোলাপি', title: 'খুব গুরুত্বপূর্ণ (Pink)' },
    { id: 'blue',   icon: '🔵', label: 'নীল',   title: 'সংজ্ঞা / তারিখ (Blue)' },
    { id: 'pencil', icon: '✏️', label: 'পেন্সিল', title: 'পেন্সিল আন্ডারলাইন (Pencil)' }
  ];

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'PATH', 'CODE', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION']);
  const SKIP_CLOSEST_SEL = '.math-frac, .hl-chapter-bar, .hl-summary-drawer, .chapter-note-box, .mcq-card, .user-hl, .src-ref-hl, .hl-floating-popover, .ref-highlight-banner';

  const hlState = {
    activePen: localStorage.getItem(PREF_PEN_KEY) || 'yellow',
    tapMode: false,
    drawerOpen: false,
    registry: new Map(), // contextKey -> { containerEl, meta }
    popoverMode: null,   // 'new' | 'edit'
    pendingSelection: null,
    editingHl: null,
    pendingScrollId: null,
    selTimer: null,
    popEl: null
  };

  if (!MARKER_STYLES.some(m => m.id === hlState.activePen)) {
    hlState.activePen = 'yellow';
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
    clearTimeout(el._hlToastT);
    el._hlToastT = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function loadStore() {
    if (window.StudyTools?.getHighlightsStore) {
      const s = window.StudyTools.getHighlightsStore();
      return (s && typeof s === 'object') ? s : {};
    }
    try {
      const parsed = JSON.parse(localStorage.getItem(FALLBACK_KEY) || '{}');
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveStore(map) {
    const clean = (map && typeof map === 'object') ? map : {};
    if (window.StudyTools?.setHighlightsStore) {
      window.StudyTools.setHighlightsStore(clean);
    } else {
      try { localStorage.setItem(FALLBACK_KEY, JSON.stringify(clean)); } catch {}
    }
  }

  function getContextHighlights(ctxKey) {
    const store = loadStore();
    return Array.isArray(store[ctxKey]) ? store[ctxKey] : [];
  }

  function setContextHighlights(ctxKey, arr) {
    const store = loadStore();
    if (!arr || arr.length === 0) {
      delete store[ctxKey];
    } else {
      store[ctxKey] = arr.slice(0, MAX_HIGHLIGHTS_PER_CTX);
    }
    saveStore(store);
  }

  function styleMeta(styleId) {
    return MARKER_STYLES.find(m => m.id === styleId) || MARKER_STYLES[0];
  }

  function genId() {
    return 'hl_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function isTouchLike() {
    return window.matchMedia?.('(pointer: coarse)').matches || ('ontouchstart' in window && window.innerWidth <= 900);
  }

  function normalizeText(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  // ==================== SAFE TEXT-NODE WALKER & WRAPPING ====================
  function shouldSkipNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest && el.closest(SKIP_CLOSEST_SEL)) return true;
    return false;
  }

  function buildTextMap(containerEl) {
    const segments = [];
    let fullText = '';
    const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.length) return NodeFilter.FILTER_REJECT;
        if (shouldSkipNode(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      const start = fullText.length;
      const val = node.nodeValue;
      fullText += val;
      segments.push({ node, start, end: fullText.length });
    }
    return { fullText, segments };
  }

  function unwrapHighlightsInContainer(containerEl) {
    if (!containerEl) return;
    const marks = [...containerEl.querySelectorAll('mark.user-hl')];
    const parents = new Set();
    marks.forEach(mk => {
      const parent = mk.parentNode;
      if (!parent) return;
      parents.add(parent);
      while (mk.firstChild) parent.insertBefore(mk.firstChild, mk);
      parent.removeChild(mk);
    });
    parents.forEach(p => { try { p.normalize(); } catch {} });
  }

  function findBestMatch(fullText, h, usedRanges) {
    const needle = String(h.text || '');
    if (!needle || needle.length < 2) return null;

    const overlaps = (s, e) => usedRanges.some(([us, ue]) => s < ue && e > us);

    const candidates = [];
    const pref = String(h.prefix || '');
    const suff = String(h.suffix || '');
    if (pref && suff) candidates.push({ str: pref + needle + suff, off: pref.length });
    if (suff) candidates.push({ str: needle + suff, off: 0 });
    if (pref) candidates.push({ str: pref + needle, off: pref.length });
    candidates.push({ str: needle, off: 0 });

    for (const c of candidates) {
      let from = 0;
      while (from <= fullText.length - c.str.length) {
        const idx = fullText.indexOf(c.str, from);
        if (idx === -1) break;
        const start = idx + c.off;
        const end = start + needle.length;
        if (!overlaps(start, end)) return [start, end];
        from = idx + 1;
      }
    }

    // Fallback: match normalized whitespace for shorter lines/phrases
    const normNeedle = normalizeText(needle);
    if (normNeedle.length >= 4 && normNeedle.length <= 260) {
      const escRegex = normNeedle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      try {
        const re = new RegExp(escRegex, 'g');
        let m;
        while ((m = re.exec(fullText))) {
          const s = m.index;
          const e = s + m[0].length;
          if (!overlaps(s, e)) return [s, e];
          if (re.lastIndex === m.index) re.lastIndex++;
        }
      } catch {}
    }
    return null;
  }

  function createMarkEl(h, ctxKey) {
    const mk = document.createElement('mark');
    const st = styleMeta(h.style).id;
    mk.className = `user-hl hl-${st}${h.note ? ' has-hl-note' : ''}`;
    mk.dataset.hlId = h.id;
    mk.dataset.hlCtx = ctxKey;
    mk.title = h.note
      ? `📝 ${h.note} — ক্লিক করে এডিট বা মুছুন`
      : 'ক্লিক করে রঙ বদলান, নোট দিন বা মুছুন';
    return mk;
  }

  function wrapSliceRange(segments, absStart, absEnd, h, ctxKey) {
    const touches = [];
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.end <= absStart) continue;
      if (seg.start >= absEnd) break;
      const localStart = Math.max(0, absStart - seg.start);
      const localEnd = Math.min(seg.node.nodeValue.length, absEnd - seg.start);
      if (localEnd > localStart) {
        touches.push({ node: seg.node, localStart, localEnd });
      }
    }
    // Wrap in reverse order so node offsets never shift
    for (let i = touches.length - 1; i >= 0; i--) {
      const t = touches[i];
      const textNode = t.node;
      if (!textNode.parentNode) continue;
      let target = textNode;
      if (t.localEnd < target.nodeValue.length) {
        target.splitText(t.localEnd);
      }
      if (t.localStart > 0) {
        target = target.splitText(t.localStart);
      }
      const mk = createMarkEl(h, ctxKey);
      target.parentNode.insertBefore(mk, target);
      mk.appendChild(target);
    }
  }

  function applyHighlightsToContainer(containerEl, ctxKey) {
    if (!containerEl) return 0;
    unwrapHighlightsInContainer(containerEl);
    const list = getContextHighlights(ctxKey);
    if (!list.length) return 0;

    const { fullText, segments } = buildTextMap(containerEl);
    if (!fullText) return 0;

    const planned = [];
    const usedRanges = [];
    list.forEach(h => {
      const match = findBestMatch(fullText, h, usedRanges);
      if (match) {
        usedRanges.push(match);
        planned.push({ start: match[0], end: match[1], h });
      }
    });

    // Apply from end of document backwards so earlier offsets stay exact
    planned.sort((a, b) => b.start - a.start);
    planned.forEach(p => {
      wrapSliceRange(segments, p.start, p.end, p.h, ctxKey);
    });
    return planned.length;
  }

  function extractPrefixSuffix(containerEl, needleText, approxStartHint = null) {
    const { fullText } = buildTextMap(containerEl);
    if (!fullText) return { prefix: '', suffix: '' };
    let idx = -1;
    if (approxStartHint !== null && approxStartHint >= 0) {
      idx = approxStartHint;
    } else {
      idx = fullText.indexOf(needleText);
    }
    if (idx === -1) return { prefix: '', suffix: '' };
    return {
      prefix: fullText.slice(Math.max(0, idx - 28), idx),
      suffix: fullText.slice(idx + needleText.length, idx + needleText.length + 28)
    };
  }

  function getSelectionCharOffsetInContainer(containerEl, range) {
    try {
      const pre = document.createRange();
      pre.selectNodeContents(containerEl);
      pre.setEnd(range.startContainer, range.startOffset);
      // Skip ignored UI text nodes when estimating offset
      const { segments } = buildTextMap(containerEl);
      let off = 0;
      for (const seg of segments) {
        if (seg.node === range.startContainer) {
          return off + range.startOffset;
        }
        const cmp = pre.comparePoint(seg.node, 0);
        if (cmp <= 0) off += seg.node.nodeValue.length;
      }
      return null;
    } catch {
      return null;
    }
  }

  // ==================== CHAPTER TOOLBAR & SUMMARY DRAWER ====================
  function renderChapterBar(containerEl, ctxKey) {
    const slot = containerEl.querySelector('#chapterHlBarSlot') || containerEl.querySelector('.hl-chapter-bar-host');
    let bar = containerEl.querySelector('.hl-chapter-bar');
    let drawer = containerEl.querySelector('.hl-summary-drawer');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'hl-chapter-bar bn-text';
      if (slot) slot.appendChild(bar);
      else containerEl.prepend(bar);
    }
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.className = `hl-summary-drawer bn-text${hlState.drawerOpen ? '' : ' hidden'}`;
      bar.insertAdjacentElement('afterend', drawer);
    }

    const list = getContextHighlights(ctxKey);
    bar.innerHTML = `
      <div class="hl-bar-left">
        <span class="hl-bar-label" title="যেকোনো লাইন সিলেক্ট করুন অথবা ট্যাপ মোড অন করুন">🖍️ দাগিয়ে পড়ুন:</span>
        <div class="hl-pen-group" role="group" aria-label="Highlighter Colors">
          ${MARKER_STYLES.map(m => `
            <button type="button" class="hl-pen-btn pen-${m.id} ${hlState.activePen === m.id ? 'is-active' : ''}"
              data-pen="${m.id}" title="${esc(m.title)}" aria-label="${esc(m.title)}">
              <span class="hl-pen-dot"></span>
              <span class="hl-pen-lbl">${m.id === 'pencil' ? 'পেন্সিল' : ''}</span>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="hl-bar-right">
        <button type="button" class="hl-tool-pill ${hlState.tapMode ? 'is-on' : ''}" id="btnHlTapMode_${esc(ctxKey)}" data-hl-tap="1" title="মোবাইল বা দ্রুত পড়ার জন্য: অন করলে যেকোনো লাইনে ১ ট্যাপেই দাগ বসবে">
          👆 ${hlState.tapMode ? 'ট্যাপে দাগান: ON' : 'ট্যাপে দাগান'}
        </button>
        <button type="button" class="hl-tool-pill ${hlState.drawerOpen ? 'is-on' : ''}" data-hl-drawer="1" title="এই অধ্যায়ের সব দাগানো লাইন দেখুন">
          📌 দাগানো (${list.length})
        </button>
      </div>
    `;

    // Bind bar actions
    bar.querySelectorAll('.hl-pen-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        hlState.activePen = btn.dataset.pen;
        try { localStorage.setItem(PREF_PEN_KEY, hlState.activePen); } catch {}
        renderChapterBar(containerEl, ctxKey);
        const st = styleMeta(hlState.activePen);
        toast(`${st.icon} ${st.label} মার্কার সিলেক্ট করা হয়েছে — লেখা সিলেক্ট করুন বা ট্যাপ মোড অন করুন!`);
      });
    });

    bar.querySelector('[data-hl-tap]')?.addEventListener('click', () => {
      hlState.tapMode = !hlState.tapMode;
      containerEl.classList.toggle('hl-tap-active', hlState.tapMode);
      renderChapterBar(containerEl, ctxKey);
      toast(hlState.tapMode
        ? '👆 ট্যাপ-টু-মার্ক চালু! যেকোনো লাইনে ট্যাপ করলেই দাগ বসে যাবে।'
        : 'ট্যাপ-টু-মার্ক বন্ধ — এখন লেখা সিলেক্ট করে হাইলাইট করতে পারবেন।');
    });

    bar.querySelector('[data-hl-drawer]')?.addEventListener('click', () => {
      hlState.drawerOpen = !hlState.drawerOpen;
      drawer.classList.toggle('hidden', !hlState.drawerOpen);
      renderChapterBar(containerEl, ctxKey);
    });

    drawer.classList.toggle('hidden', !hlState.drawerOpen);
    if (!list.length) {
      drawer.innerHTML = `
        <div class="hl-drawer-empty">
          ✨ এখনো এই অংশে কোনো লাইন দাগানো হয়নি। বইয়ের মতো গুরুত্বপূর্ণ যেকোনো <strong>শব্দ বা লাইন সিলেক্ট করুন</strong> (অথবা <strong>👆 ট্যাপে দাগান</strong> অন করে ট্যাপ করুন) — সবগুলো এখানে ও <strong>Quick Revision Notes</strong>-এ সেভ থাকবে!
        </div>
      `;
    } else {
      drawer.innerHTML = `
        <div class="hl-drawer-head">
          <strong>📌 এই অধ্যায়ের দাগানো গুরুত্বপূর্ণ অংশ (${list.length}টি)</strong>
          <button type="button" class="hl-mini-btn" data-hl-clear-all="1">সব মুছুন</button>
        </div>
        <div class="hl-drawer-list">
          ${list.map(h => {
            const st = styleMeta(h.style);
            return `
              <div class="hl-drawer-item hl-item-${st.id}">
                <div class="hl-drawer-item-body">
                  <div class="hl-drawer-quote">${st.icon} “${esc(h.text.slice(0, 180))}${h.text.length > 180 ? '…' : ''}”</div>
                  ${h.note ? `<div class="hl-drawer-note">📝 ${esc(h.note)}</div>` : ''}
                </div>
                <div class="hl-drawer-item-btns">
                  <button type="button" class="hl-mini-btn" data-hl-jump="${esc(h.id)}" title="লাইনে যান">জাম্প ↑</button>
                  <button type="button" class="hl-mini-btn hl-mini-del" data-hl-del="${esc(h.id)}" title="মুছুন">✕</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      drawer.querySelector('[data-hl-clear-all]')?.addEventListener('click', () => {
        if (!confirm('এই অধ্যায়ের সব দাগানো হাইলাইট মুছে ফেলতে চান?')) return;
        setContextHighlights(ctxKey, []);
        applyHighlightsToContainer(containerEl, ctxKey);
        renderChapterBar(containerEl, ctxKey);
        toast('এই অধ্যায়ের সব হাইলাইট মুছে ফেলা হয়েছে।');
      });

      drawer.querySelectorAll('[data-hl-jump]').forEach(btn => {
        btn.addEventListener('click', () => scrollToHighlight(btn.dataset.hlJump));
      });

      drawer.querySelectorAll('[data-hl-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          removeHighlight(ctxKey, btn.dataset.hlDel);
        });
      });
    }
  }

  // ==================== FLOATING SELECTION / EDIT POPOVER ====================
  function ensurePopover() {
    if (hlState.popEl) return hlState.popEl;
    const pop = document.createElement('div');
    pop.id = 'hlFloatingPopover';
    pop.className = 'hl-floating-popover hidden';
    pop.setAttribute('role', 'toolbar');
    pop.setAttribute('aria-label', 'Reading Highlighter Toolbar');
    document.body.appendChild(pop);
    hlState.popEl = pop;
    return pop;
  }

  function hidePopover() {
    if (hlState.popEl) hlState.popEl.classList.add('hidden');
    hlState.popoverMode = null;
    hlState.pendingSelection = null;
    hlState.editingHl = null;
  }

  function clampPopoverPosition(pop, rect) {
    pop.style.left = '0px';
    pop.style.top = '0px';
    pop.classList.remove('hidden');
    const pw = pop.offsetWidth || 280;
    const ph = pop.offsetHeight || 48;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = rect.left + (rect.width / 2) - (pw / 2);
    left = Math.max(10, Math.min(vw - pw - 10, left));

    const preferBelow = isTouchLike() || rect.top < ph + 64;
    let top = preferBelow ? (rect.bottom + 10) : (rect.top - ph - 10);
    if (top + ph > vh - 12) top = Math.max(12, rect.top - ph - 10);
    if (top < 12) top = Math.min(vh - ph - 12, rect.bottom + 10);

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function showNewSelectionPopover(data) {
    const pop = ensurePopover();
    hlState.popoverMode = 'new';
    hlState.pendingSelection = data;
    hlState.editingHl = null;

    const wordCount = data.text.split(/\s+/).filter(Boolean).length;
    const showDict = wordCount >= 1 && wordCount <= 3 && data.text.length <= 42;

    pop.innerHTML = `
      <div class="hl-pop-row">
        ${MARKER_STYLES.map(m => `
          <button type="button" class="hl-pop-pen pen-${m.id} ${hlState.activePen === m.id ? 'is-active' : ''}"
            data-pop-style="${m.id}" title="${esc(m.title)}">
            <span class="hl-pen-dot"></span>${m.id === 'pencil' ? '<span class="hl-pop-ico">✏️</span>' : ''}
          </button>
        `).join('')}
        ${showDict ? `<button type="button" class="hl-pop-action" data-pop-dict="1" title="অর্থ দেখুন">🔍 অর্থ</button>` : ''}
        <button type="button" class="hl-pop-action" data-pop-copy="1" title="কপি করুন">📋</button>
      </div>
    `;

    clampPopoverPosition(pop, data.rect);

    pop.querySelectorAll('[data-pop-style]').forEach(btn => {
      btn.addEventListener('pointerdown', e => e.preventDefault());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const styleId = btn.dataset.popStyle;
        hlState.activePen = styleId;
        try { localStorage.setItem(PREF_PEN_KEY, styleId); } catch {}
        commitNewHighlight(data, styleId);
        hidePopover();
        try { window.getSelection()?.removeAllRanges(); } catch {}
      });
    });

    pop.querySelector('[data-pop-dict]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const w = data.text.replace(/[.,;:!?()"'“”‘’]/g, '').trim();
      hidePopover();
      if (window.BCSApp?.openWordPopover && w) {
        window.BCSApp.openWordPopover(w, Math.max(12, Math.min(window.innerWidth - 320, data.rect.left)), Math.min(window.innerHeight - 240, data.rect.bottom + 12));
      } else {
        const gs = document.getElementById('globalSearch');
        if (gs) {
          gs.removeAttribute('readonly');
          gs.value = w;
          gs.focus();
          gs.dispatchEvent(new Event('input'));
        }
      }
    });

    pop.querySelector('[data-pop-copy]')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(data.text);
        toast('📋 কপি হয়েছে!');
      } catch {}
      hidePopover();
    });
  }

  function showEditPopover(markEl) {
    const ctxKey = markEl.dataset.hlCtx;
    const hlId = markEl.dataset.hlId;
    const list = getContextHighlights(ctxKey);
    const hl = list.find(x => x.id === hlId);
    if (!hl) return;

    const pop = ensurePopover();
    hlState.popoverMode = 'edit';
    hlState.editingHl = { ctxKey, hlId };
    hlState.pendingSelection = null;

    pop.innerHTML = `
      <div class="hl-pop-row">
        ${MARKER_STYLES.map(m => `
          <button type="button" class="hl-pop-pen pen-${m.id} ${hl.style === m.id ? 'is-active' : ''}"
            data-edit-style="${m.id}" title="${esc(m.title)}">
            <span class="hl-pen-dot"></span>${m.id === 'pencil' ? '<span class="hl-pop-ico">✏️</span>' : ''}
          </button>
        `).join('')}
        <button type="button" class="hl-pop-action" data-edit-note-toggle="1" title="মার্জিন নোট লিখুন">📝</button>
        <button type="button" class="hl-pop-action hl-pop-del" data-edit-del="1" title="হাইলাইট মুছুন">🗑️</button>
      </div>
      <div class="hl-pop-note-box ${hl.note ? '' : 'hidden'}" id="hlPopNoteBox">
        <input type="text" class="hl-pop-note-input" id="hlPopNoteInput" maxlength="220" value="${esc(hl.note || '')}" placeholder="ছোট মনে রাখার নোট লিখুন..." />
        <button type="button" class="hl-pop-save-note" id="btnHlSaveNote">Save</button>
      </div>
    `;

    clampPopoverPosition(pop, markEl.getBoundingClientRect());

    pop.querySelectorAll('[data-edit-style]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const newStyle = btn.dataset.editStyle;
        const fresh = getContextHighlights(ctxKey);
        const item = fresh.find(x => x.id === hlId);
        if (!item) return;
        item.style = newStyle;
        setContextHighlights(ctxKey, fresh);
        const entry = hlState.registry.get(ctxKey);
        if (entry?.containerEl) {
          applyHighlightsToContainer(entry.containerEl, ctxKey);
          renderChapterBar(entry.containerEl, ctxKey);
        }
        hidePopover();
        toast(`${styleMeta(newStyle).icon} রঙ আপডেট হয়েছে!`);
      });
    });

    pop.querySelector('[data-edit-note-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const box = pop.querySelector('#hlPopNoteBox');
      box?.classList.toggle('hidden');
      if (box && !box.classList.contains('hidden')) {
        pop.querySelector('#hlPopNoteInput')?.focus();
      }
    });

    const saveNote = () => {
      const val = (pop.querySelector('#hlPopNoteInput')?.value || '').trim().slice(0, 220);
      const fresh = getContextHighlights(ctxKey);
      const item = fresh.find(x => x.id === hlId);
      if (!item) return;
      item.note = val;
      setContextHighlights(ctxKey, fresh);
      const entry = hlState.registry.get(ctxKey);
      if (entry?.containerEl) {
        applyHighlightsToContainer(entry.containerEl, ctxKey);
        renderChapterBar(entry.containerEl, ctxKey);
      }
      hidePopover();
      toast(val ? '📝 মার্জিন নোট সেভ হয়েছে!' : 'নোট সরানো হয়েছে।');
    };

    pop.querySelector('#btnHlSaveNote')?.addEventListener('click', (e) => {
      e.stopPropagation();
      saveNote();
    });
    pop.querySelector('#hlPopNoteInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); saveNote(); }
    });

    pop.querySelector('[data-edit-del]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      removeHighlight(ctxKey, hlId);
      hidePopover();
    });
  }

  function commitNewHighlight(data, styleId) {
    const { ctxKey, text, prefix, suffix, meta, containerEl } = data;
    const cleanText = String(text || '').trim();
    if (cleanText.length < 2) return;

    const list = getContextHighlights(ctxKey);
    // Avoid exact duplicate highlight in same context
    const existing = list.find(x => x.text === cleanText && x.prefix === prefix);
    if (existing) {
      existing.style = styleId;
      setContextHighlights(ctxKey, list);
    } else {
      list.unshift({
        id: genId(),
        text: cleanText.slice(0, MAX_TEXT_LEN),
        prefix: String(prefix || '').slice(-28),
        suffix: String(suffix || '').slice(0, 28),
        style: styleId,
        note: '',
        contextKey: ctxKey,
        subjectId: meta?.subjectId || '',
        subjectName: meta?.subjectName || '',
        topicIdx: Number(meta?.topicIdx || 0),
        topicTitle: meta?.topicTitle || '',
        createdAt: new Date().toISOString()
      });
      setContextHighlights(ctxKey, list);
    }

    applyHighlightsToContainer(containerEl, ctxKey);
    renderChapterBar(containerEl, ctxKey);
    const st = styleMeta(styleId);
    toast(`${st.icon} গুরুত্বপূর্ণ অংশ দাগানো হয়েছে!`);
  }

  function handleSelectionCheck() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      if (hlState.popoverMode === 'new') hidePopover();
      return;
    }
    const rawText = sel.toString();
    const clean = rawText.trim();
    if (clean.length < 2 || clean.length > MAX_TEXT_LEN) {
      if (hlState.popoverMode === 'new') hidePopover();
      return;
    }

    const range = sel.getRangeAt(0);
    const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
    if (!startEl || !endEl) return;

    if (startEl.closest(SKIP_CLOSEST_SEL) || endEl.closest(SKIP_CLOSEST_SEL)) return;
    if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(startEl.tagName)) return;

    const ctxStart = startEl.closest('[data-hl-context]');
    const ctxEnd = endEl.closest('[data-hl-context]');
    if (!ctxStart || !ctxEnd || ctxStart !== ctxEnd) return;

    const ctxKey = ctxStart.dataset.hlContext;
    const entry = hlState.registry.get(ctxKey);
    if (!entry) return;

    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    const charHint = getSelectionCharOffsetInContainer(ctxStart, range);
    const { prefix, suffix } = extractPrefixSuffix(ctxStart, clean, charHint);

    showNewSelectionPopover({
      ctxKey,
      containerEl: ctxStart,
      meta: entry.meta,
      text: clean,
      prefix,
      suffix,
      rect
    });
  }

  // ==================== PUBLIC ACTIONS ====================
  function removeHighlight(ctxKey, hlId) {
    const list = getContextHighlights(ctxKey).filter(x => x.id !== hlId);
    setContextHighlights(ctxKey, list);
    const entry = hlState.registry.get(ctxKey);
    if (entry?.containerEl && document.body.contains(entry.containerEl)) {
      applyHighlightsToContainer(entry.containerEl, ctxKey);
      renderChapterBar(entry.containerEl, ctxKey);
    }
    toast('হাইলাইট সরানো হয়েছে।');
  }

  function scrollToHighlight(hlId) {
    if (!hlId) return;
    const target = document.querySelector(`mark.user-hl[data-hl-id="${CSS.escape ? CSS.escape(hlId) : hlId}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.remove('hl-pulse');
      void target.offsetWidth;
      target.classList.add('hl-pulse');
      setTimeout(() => target.classList.remove('hl-pulse'), 2100);
    } else {
      hlState.pendingScrollId = hlId;
    }
  }

  function getAllHighlightsFlat() {
    const store = loadStore();
    const out = [];
    Object.entries(store).forEach(([ctxKey, arr]) => {
      if (!Array.isArray(arr)) return;
      arr.forEach(h => {
        if (h && h.text) out.push({ ...h, contextKey: h.contextKey || ctxKey });
      });
    });
    return out.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }

  function mountChapterHighlighter(containerEl, meta) {
    if (!containerEl || !meta || !meta.contextKey) return;
    const ctxKey = meta.contextKey;
    containerEl.dataset.hlContext = ctxKey;
    containerEl.classList.toggle('hl-tap-active', hlState.tapMode);
    hlState.registry.set(ctxKey, { containerEl, meta });

    applyHighlightsToContainer(containerEl, ctxKey);
    renderChapterBar(containerEl, ctxKey);

    if (hlState.pendingScrollId) {
      const pid = hlState.pendingScrollId;
      setTimeout(() => {
        if (document.querySelector(`mark.user-hl[data-hl-id="${CSS.escape ? CSS.escape(pid) : pid}"]`)) {
          hlState.pendingScrollId = null;
          scrollToHighlight(pid);
        }
      }, 120);
    }
  }

  function refreshActiveContainer() {
    hlState.registry.forEach(({ containerEl }, ctxKey) => {
      if (containerEl && document.body.contains(containerEl)) {
        applyHighlightsToContainer(containerEl, ctxKey);
        renderChapterBar(containerEl, ctxKey);
      }
    });
  }

  // ==================== GLOBAL EVENT LISTENERS ====================
  document.addEventListener('mouseup', () => {
    clearTimeout(hlState.selTimer);
    hlState.selTimer = setTimeout(handleSelectionCheck, 40);
  });

  document.addEventListener('selectionchange', () => {
    if (!isTouchLike()) return;
    clearTimeout(hlState.selTimer);
    hlState.selTimer = setTimeout(handleSelectionCheck, 220);
  });

  document.addEventListener('click', (e) => {
    const pop = hlState.popEl;
    if (pop && !pop.classList.contains('hidden') && pop.contains(e.target)) return;

    const markEl = e.target.closest?.('mark.user-hl');
    if (markEl) {
      e.preventDefault();
      e.stopPropagation();
      showEditPopover(markEl);
      return;
    }

    // Mobile / Fast Tap-to-Mark Mode
    if (hlState.tapMode) {
      const ctxEl = e.target.closest?.('[data-hl-context]');
      if (ctxEl && !e.target.closest(SKIP_CLOSEST_SEL) && !e.target.closest('button, a, input, textarea, select')) {
        const block = e.target.closest('p, li, .para-bn, td');
        if (block && ctxEl.contains(block)) {
          const text = normalizeText(block.innerText || block.textContent || '').slice(0, 260);
          const ctxKey = ctxEl.dataset.hlContext;
          const entry = hlState.registry.get(ctxKey);
          if (text.length >= 6 && entry) {
            const { prefix, suffix } = extractPrefixSuffix(ctxEl, text, null);
            commitNewHighlight({
              ctxKey,
              containerEl: ctxEl,
              meta: entry.meta,
              text,
              prefix,
              suffix
            }, hlState.activePen);
            return;
          }
        }
      }
    }

    if (pop && !pop.classList.contains('hidden')) {
      hidePopover();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePopover();
  });

  window.addEventListener('scroll', () => {
    if (hlState.popoverMode === 'edit') hidePopover();
  }, { passive: true });

  window.StudyHighlighter = {
    MARKER_STYLES,
    mountChapterHighlighter,
    applyHighlightsToContainer,
    scrollToHighlight,
    getAllHighlightsFlat,
    removeHighlight,
    refreshActiveContainer
  };
})();
