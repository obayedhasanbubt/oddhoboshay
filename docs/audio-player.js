/* অধ্যবসায় — Free Bilingual Audio Revision / Podcast Mode (Web Speech API)
 * Supports Bangla + English TTS, active-recall pauses, speed control & loop.
 * 100% free & client-side (zero API keys, zero server cost).
 */
(function () {
  'use strict';

  const SPEEDS = [0.85, 1.0, 1.2, 1.4];

  const arState = {
    open: false,
    playing: false,
    title: 'Audio Revision',
    items: [],
    idx: 0,
    segIdx: 0,
    speedIdx: 1, // 1.0x
    loop: false,
    caption: '',
    pauseTimer: null,
    barEl: null,
    voices: []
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

  function refreshVoices() {
    try {
      if ('speechSynthesis' in window) {
        arState.voices = window.speechSynthesis.getVoices() || [];
      }
    } catch {}
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.onvoiceschanged = refreshVoices; } catch {}
  }

  function cleanForSpeech(raw) {
    return String(raw || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[\[.*?\]\]/g, ' ')
      .replace(/[✓✗•►→←↑↓⭐🏆🎯🧠📖❌✅🔥🎧🔁⏭⏮⏸▶💡📌]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 460);
  }

  function pickVoice(langHint) {
    const list = arState.voices.length ? arState.voices : (window.speechSynthesis?.getVoices?.() || []);
    if (!list.length) return null;
    if (langHint === 'bn') {
      return list.find(v => /bn[-_]?bd/i.test(v.lang))
        || list.find(v => /bn[-_]?in/i.test(v.lang))
        || list.find(v => /^bn/i.test(v.lang))
        || null;
    }
    return list.find(v => /en[-_]?us/i.test(v.lang))
      || list.find(v => /en[-_]?gb/i.test(v.lang))
      || list.find(v => /^en/i.test(v.lang))
      || null;
  }

  function cancelSpeech() {
    clearTimeout(arState.pauseTimer);
    arState.pauseTimer = null;
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {}
  }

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
        <button type="button" class="ar-btn ar-pill" id="btnArSpeed" title="গতি পরিবর্তন">${speed}×</button>
        <button type="button" class="ar-btn ar-pill ${arState.loop ? 'is-on' : ''}" id="btnArLoop" title="লুপ চালু/বন্ধ">🔁</button>
      </div>
    `;

    el.querySelector('#btnArClose')?.addEventListener('click', closePlayer);
    el.querySelector('#btnArPrev')?.addEventListener('click', () => jumpTo(arState.idx - 1));
    el.querySelector('#btnArNext')?.addEventListener('click', () => jumpTo(arState.idx + 1));
    el.querySelector('#btnArPlayPause')?.addEventListener('click', togglePlayPause);
    el.querySelector('#btnArSpeed')?.addEventListener('click', () => {
      arState.speedIdx = (arState.speedIdx + 1) % SPEEDS.length;
      if (arState.playing) {
        cancelSpeech();
        speakCurrentSegment();
      } else {
        renderBar();
      }
    });
    el.querySelector('#btnArLoop')?.addEventListener('click', () => {
      arState.loop = !arState.loop;
      renderBar();
    });
  }

  function speakCurrentSegment() {
    if (!arState.open || !arState.playing) return;
    if (!('speechSynthesis' in window)) {
      toast('আপনার ব্রাউজারে অডিও স্পিচ সাপোর্ট করছে না।');
      closePlayer();
      return;
    }

    const item = arState.items[arState.idx];
    if (!item || !Array.isArray(item.segments) || !item.segments.length) {
      advanceItem();
      return;
    }
    if (arState.segIdx >= item.segments.length) {
      advanceItem();
      return;
    }

    const seg = item.segments[arState.segIdx];
    const text = cleanForSpeech(seg?.text);
    if (!text) {
      arState.segIdx++;
      speakCurrentSegment();
      return;
    }

    arState.caption = seg.display || text;
    renderBar();

    const isBn = seg.lang === 'bn' || (!seg.lang && /[\u0980-\u09FF]/.test(text));
    const u = new SpeechSynthesisUtterance(text);
    u.lang = isBn ? 'bn-BD' : 'en-US';
    u.rate = SPEEDS[arState.speedIdx];
    const voice = pickVoice(isBn ? 'bn' : 'en');
    if (voice) u.voice = voice;

    const myIdx = arState.idx;
    const mySeg = arState.segIdx;

    u.onend = () => {
      if (!arState.open || !arState.playing) return;
      if (arState.idx !== myIdx || arState.segIdx !== mySeg) return;
      const waitMs = Number(seg.pauseAfterMs || 350);
      arState.pauseTimer = setTimeout(() => {
        if (!arState.open || !arState.playing) return;
        arState.segIdx++;
        speakCurrentSegment();
      }, waitMs);
    };

    u.onerror = () => {
      if (!arState.open || !arState.playing) return;
      arState.pauseTimer = setTimeout(() => {
        if (!arState.open || !arState.playing) return;
        arState.segIdx++;
        speakCurrentSegment();
      }, 280);
    };

    try {
      window.speechSynthesis.speak(u);
    } catch {
      advanceItem();
    }
  }

  function advanceItem() {
    if (!arState.items.length) {
      closePlayer();
      return;
    }
    if (arState.idx + 1 < arState.items.length) {
      arState.idx++;
      arState.segIdx = 0;
      speakCurrentSegment();
    } else if (arState.loop) {
      arState.idx = 0;
      arState.segIdx = 0;
      speakCurrentSegment();
    } else {
      arState.playing = false;
      arState.caption = '✅ অডিও রিভিশন শেষ হয়েছে!';
      renderBar();
    }
  }

  function jumpTo(targetIdx) {
    if (!arState.items.length) return;
    cancelSpeech();
    const len = arState.items.length;
    arState.idx = ((targetIdx % len) + len) % len;
    arState.segIdx = 0;
    arState.playing = true;
    speakCurrentSegment();
  }

  function togglePlayPause() {
    if (!arState.items.length) return;
    if (arState.playing) {
      arState.playing = false;
      cancelSpeech();
      renderBar();
    } else {
      arState.playing = true;
      if (arState.segIdx >= (arState.items[arState.idx]?.segments?.length || 1)) {
        arState.segIdx = 0;
      }
      speakCurrentSegment();
    }
  }

  function startQueue({ title = 'Audio Revision', items = [], startIndex = 0 } = {}) {
    if (!('speechSynthesis' in window)) {
      toast('আপনার ব্রাউজারে অডিও রিভিশন (TTS) সাপোর্ট করছে না।');
      return;
    }
    const cleanItems = (items || []).filter(it => it && Array.isArray(it.segments) && it.segments.some(s => cleanForSpeech(s?.text)));
    if (!cleanItems.length) {
      toast('শোনার মতো কোনো আইটেম পাওয়া যায়নি!');
      return;
    }
    cancelSpeech();
    refreshVoices();
    arState.title = title;
    arState.items = cleanItems;
    arState.idx = Math.max(0, Math.min(cleanItems.length - 1, Number(startIndex || 0)));
    arState.segIdx = 0;
    arState.open = true;
    arState.playing = true;
    toast(`🎧 ${title} চালু হয়েছে (${cleanItems.length}টি আইটেম)`);
    speakCurrentSegment();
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
