/* অধ্যবসায় — Phase 5: Live Typing Lab (EN + বাংলা Avro/Bijoy + Juktakshar + Visual Keyboard + Shortcut Game)
 * & MS Office Practical Academy (Excel 30 + CSP-Safe Live Formula Sandbox + Word 15 + PowerPoint 10)
 * 100% Free (৳0), Zero External Deps, Zero eval()/new Function() — Strictly CSP-Safe!
 */
(function () {
  'use strict';

  const ASSET_VER = '20261229v69';
  const STATS_KEY = 'oddhoboshay_typing_stats_v1';
  const OFFICE_DONE_KEY = 'oddhoboshay_office_done_v1';

  // ==================== WEB AUDIO MECHANICAL KEYCLICK SYNTH ====================
  let audioCtx = null;
  function playKeySound(isError = false) {
    if (!tl.soundOn) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = isError ? 'triangle' : 'square';
      osc.frequency.setValueAtTime(isError ? 165 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(isError ? 95 : 260, now + (isError ? 0.065 : 0.018));
      gain.gain.setValueAtTime(isError ? 0.07 : 0.032, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isError ? 0.075 : 0.022));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (isError ? 0.08 : 0.025));
    } catch {}
  }

  // ==================== BUILT-IN AVRO PHONETIC ENGINE ====================
  const AVRO_PATTERNS = [
    ['ksh', 'ক্ষ'], ['kh', 'খ'], ['gh', 'ঘ'], ['Ng', 'ঙ'], ['ng', 'ং'],
    ['chh', 'ছ'], ['ch', 'চ'], ['jh', 'ঝ'], ['jG', 'জ্ঞ'], ['gg', 'জ্ঞ'],
    ['Th', 'ঠ'], ['Dh', 'ঢ'], ['th', 'থ'], ['dh', 'ধ'], ['ph', 'ফ'],
    ['bh', 'ভ'], ['sh', 'শ'], ['Sh', 'ষ'], ['Rh', 'ঢ়'], ['rr', 'র'],
    ['k', 'ক'], ['g', 'গ'], ['c', 'চ'], ['j', 'জ'], ['T', 'ট'], ['D', 'ড'],
    ['N', 'ণ'], ['t', 'ত'], ['d', 'দ'], ['n', 'ন'], ['p', 'প'], ['f', 'ফ'],
    ['b', 'ব'], ['v', 'ভ'], ['m', 'ম'], ['z', 'য'], ['r', 'র'], ['l', 'ল'],
    ['S', 'শ'], ['s', 'স'], ['h', 'হ'], ['R', 'ড়'], ['y', 'য়'], ['w', 'ও'],
    ['x', 'ক্ষ'], ['q', 'ক'], ['G', 'জ্ঞ'], ['Z', '্য']
  ];
  const AVRO_VOWELS = [
    ['rri', 'ঋ', 'ৃ'], ['OI', 'ঐ', 'ৈ'], ['OU', 'ঔ', 'ৌ'], ['oi', 'ঐ', 'ৈ'], ['ou', 'ঔ', 'ৌ'],
    ['o', 'অ', ''], ['a', 'আ', 'া'], ['A', 'আ', 'া'], ['i', 'ই', 'ি'], ['I', 'ঈ', 'ী'],
    ['u', 'উ', 'ু'], ['U', 'ঊ', 'ূ'], ['e', 'এ', 'ে'], ['E', 'এ', 'ে'], ['O', 'ও', 'ো']
  ];
  const AVRO_DIGITS = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };

  function avroConvertWord(word) {
    const s = String(word || '');
    let i = 0;
    let out = '';
    let prevIsCons = false;

    while (i < s.length) {
      const rest = s.slice(i);

      // Punctuation / digits / special Bangla symbols
      if (rest.startsWith('^^')) { out += 'ঁ'; i += 2; prevIsCons = false; continue; }
      if (rest[0] === '^') { out += 'ঁ'; i += 1; prevIsCons = false; continue; }
      if (rest[0] === ':') { out += 'ঃ'; i += 1; prevIsCons = false; continue; }
      if (rest[0] === '`') { out += '্'; i += 1; prevIsCons = false; continue; }
      if (rest[0] === '.') { out += '।'; i += 1; prevIsCons = false; continue; }
      if (AVRO_DIGITS[rest[0]]) { out += AVRO_DIGITS[rest[0]]; i += 1; prevIsCons = false; continue; }

      // Special case: vowel 'o' after consonant simply closes implicit 'অ' without adding hasanta
      // Check vowels first
      let matchedVowel = null;
      for (const [pat, indep, kar] of AVRO_VOWELS) {
        if (rest.startsWith(pat)) {
          matchedVowel = { pat, indep, kar };
          break;
        }
      }
      if (matchedVowel) {
        out += prevIsCons ? matchedVowel.kar : matchedVowel.indep;
        i += matchedVowel.pat.length;
        prevIsCons = false;
        continue;
      }

      // Check consonant patterns (longest first)
      let matchedCons = null;
      for (const [pat, bn] of AVRO_PATTERNS) {
        if (rest.startsWith(pat)) {
          matchedCons = { pat, bn };
          break;
        }
      }
      if (matchedCons) {
        const isFol = matchedCons.bn === '্য' || matchedCons.bn === 'ং';
        if (prevIsCons && !isFol && matchedCons.pat !== 'r' && matchedCons.pat !== 'y') {
          out += '্';
        } else if (prevIsCons && matchedCons.pat === 'r') {
          out += '্';
        }
        out += matchedCons.bn;
        i += matchedCons.pat.length;
        prevIsCons = !isFol;
        continue;
      }

      out += rest[0];
      i += 1;
      prevIsCons = false;
    }
    return out;
  }

  function avroConvertSentence(raw) {
    return String(raw || '').split(/(\s+)/).map(tok => /^\s+$/.test(tok) ? tok : avroConvertWord(tok)).join('');
  }

  // ==================== BUILT-IN BIJOY CLASSIC UNICODE ENGINE ====================
  const BIJOY_MAP = {
    j: 'ক', J: 'খ', o: 'গ', O: 'ঘ', q: 'ঙ',
    y: 'চ', Y: 'ছ', u: 'জ', U: 'ঝ', I: 'ঞ',
    t: 'ট', T: 'ঠ', e: 'ড', E: 'ঢ', B: 'ণ',
    k: 'ত', K: 'থ', l: 'দ', L: 'ধ', b: 'ন',
    r: 'প', R: 'ফ', h: 'ব', H: 'ভ', m: 'ম',
    w: 'য', v: 'র', V: 'ল', M: 'শ', N: 'ষ',
    n: 'স', i: 'হ', p: 'ড়', P: 'ঢ়', W: 'য়',
    f: 'া', d: 'ি', D: 'ী', s: 'ু', S: 'ূ',
    a: 'ৃ', c: 'ে', C: 'ৈ', x: 'ো', X: 'ৌ',
    g: '্', A: 'র্', z: '্র', Z: '্য',
    Q: 'ং', '\\': 'ঃ', '&': 'ঁ', F: 'অ', G: '।'
  };
  const BIJOY_PRE_KARS = new Set(['ি', 'ে', 'ৈ']);
  const BIJOY_INDEP_FROM_KAR = {
    'া': 'আ', 'ি': 'ই', 'ী': 'ঈ', 'ু': 'উ', 'ূ': 'ঊ',
    'ৃ': 'ঋ', 'ে': 'এ', 'ৈ': 'ঐ', 'ো': 'ও', 'ৌ': 'ঔ', 'অ': 'অ'
  };
  const BIJOY_REV_MAP = {};
  Object.entries(BIJOY_MAP).forEach(([k, v]) => {
    if (!BIJOY_REV_MAP[v]) BIJOY_REV_MAP[v] = k;
  });

  // Visual Keyboard Layout (4 rows with finger classes)
  const VK_ROWS = [
    [
      { code: '`', label: '`', shift: '~', f: 'lp' },
      { code: '1', label: '1', shift: '!', f: 'lp' },
      { code: '2', label: '2', shift: '@', f: 'lr' },
      { code: '3', label: '3', shift: '#', f: 'lm' },
      { code: '4', label: '4', shift: '$', f: 'li' },
      { code: '5', label: '5', shift: '%', f: 'li' },
      { code: '6', label: '6', shift: '^', f: 'ri' },
      { code: '7', label: '7', shift: '&', f: 'ri' },
      { code: '8', label: '8', shift: '*', f: 'rm' },
      { code: '9', label: '9', shift: '(', f: 'rr' },
      { code: '0', label: '0', shift: ')', f: 'rp' },
      { code: '-', label: '-', shift: '_', f: 'rp' },
      { code: '=', label: '=', shift: '+', f: 'rp' },
      { code: 'Backspace', label: '⌫', w: 'wide', f: 'rp' }
    ],
    [
      { code: 'Tab', label: 'Tab', w: 'med', f: 'lp' },
      { code: 'q', label: 'Q', f: 'lp' }, { code: 'w', label: 'W', f: 'lr' }, { code: 'e', label: 'E', f: 'lm' },
      { code: 'r', label: 'R', f: 'li' }, { code: 't', label: 'T', f: 'li' }, { code: 'y', label: 'Y', f: 'ri' },
      { code: 'u', label: 'U', f: 'ri' }, { code: 'i', label: 'I', f: 'rm' }, { code: 'o', label: 'O', f: 'rr' },
      { code: 'p', label: 'P', f: 'rp' }, { code: '[', label: '[', shift: '{', f: 'rp' }, { code: ']', label: ']', shift: '}', f: 'rp' },
      { code: '\\', label: '\\', shift: '|', f: 'rp' }
    ],
    [
      { code: 'Caps', label: 'Caps', w: 'med', f: 'lp' },
      { code: 'a', label: 'A', f: 'lp' }, { code: 's', label: 'S', f: 'lr' }, { code: 'd', label: 'D', f: 'lm' },
      { code: 'f', label: 'F', f: 'li', bump: true }, { code: 'g', label: 'G', f: 'li' }, { code: 'h', label: 'H', f: 'ri' },
      { code: 'j', label: 'J', f: 'ri', bump: true }, { code: 'k', label: 'K', f: 'rm' }, { code: 'l', label: 'L', f: 'rr' },
      { code: ';', label: ';', shift: ':', f: 'rp' }, { code: "'", label: "'", shift: '"', f: 'rp' },
      { code: 'Enter', label: 'Enter ↵', w: 'wide', f: 'rp' }
    ],
    [
      { code: 'Shift', label: 'Shift ⇧', w: 'xwide', f: 'lp' },
      { code: 'z', label: 'Z', f: 'lp' }, { code: 'x', label: 'X', f: 'lr' }, { code: 'c', label: 'C', f: 'lm' },
      { code: 'v', label: 'V', f: 'li' }, { code: 'b', label: 'B', f: 'li' }, { code: 'n', label: 'N', f: 'ri' },
      { code: 'm', label: 'M', f: 'ri' }, { code: ',', label: ',', shift: '<', f: 'rm' }, { code: '.', label: '.', shift: '>', f: 'rr' },
      { code: '/', label: '/', shift: '?', f: 'rp' },
      { code: 'Shift', label: 'Shift ⇧', w: 'xwide', f: 'rp' }
    ],
    [
      { code: ' ', label: 'SPACE', w: 'space', f: 'th' }
    ]
  ];

  // ==================== PRACTICE PASSAGE BANK ====================
  const PASSAGES = {
    en: [
      { id: 'en-home', title: 'Home Row Drill (ASDF JKL;)', text: 'asdf jkl; fjdk slaj ghal fall sad lad ask dad flask glass salad glad dash half flag hall' },
      { id: 'en-top', title: 'Full Alphabet & Speed Warmup', text: 'The quick brown fox jumps over the lazy dog while disciplined candidates practice daily typing speed and accuracy for government practical exams.' },
      { id: 'en-govt', title: 'Official Government Notice', text: 'Government of the People Republic of Bangladesh. Office of the Director General hereby notifies all selected candidates to appear before the practical examination board with their original certificates and admit cards at 10:00 AM sharp.' },
      { id: 'en-bcs', title: 'BCS & Economic Editorial', text: 'Sustainable economic growth requires strong institutions, transparent governance, digital literacy, and dedicated public servants who uphold accountability and integrity in every sphere of national administration.' },
      { id: 'en-num', title: 'Numbers, Symbols & Data Entry', text: 'Order #2026-45: Basic pay Tk. 22,000 + 50% House Rent (Tk. 11,000) + Medical Tk. 1,500 = Gross Tk. 34,500. Email: admin@office.gov.bd | Phone: 01700-000000.' }
    ],
    bn: [
      { id: 'bn-basic', title: 'মৌলিক বাংলা শব্দ ড্রিল', text: 'আমি বাংলায় লিখি। আমার দেশ বাংলাদেশ। প্রতিদিন নিয়মিত অনুশীলন করলে বাংলা টাইপিং গতি ও নির্ভুলতা দ্রুত বৃদ্ধি পায়।' },
      { id: 'bn-jukto', title: '🔤 যুক্তবর্ণ মাস্টার ড্রিল (২০টি)', text: 'শিক্ষা বিজ্ঞান ব্রাহ্মণ অঞ্চল বাঞ্ছিত উষ্ণ তথ্যে হৃদয় শ্রম ত্রাণ বস্তা সুন্দর কম্পন অঙ্ক অঙ্গ দ্বার বুদ্ধি উত্তর সূক্ষ্ম দণ্ড' },
      { id: 'bn-letter', title: '🏛️ সরকারি অফিস আদেশ / পরিপত্র', text: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। এতদ্বারা সংশ্লিষ্ট সকল কর্মকর্তা ও কর্মচারীর অবগতির জন্য জানানো যাচ্ছে যে আগামী রবিবার সকাল নয়টায় দাপ্তরিক সমন্বয় সভা অনুষ্ঠিত হবে। সকলকে যথাসময়ে উপস্থিত থাকার জন্য নির্দেশক্রমে অনুরোধ করা হলো।' },
      { id: 'bn-bcs', title: '📜 সংবিধান ও মুক্তিযুদ্ধ প্যাসেজ', text: 'বাংলাদেশের সংবিধান ১৯৭২ সালের ১৬ ডিসেম্বর কার্যকর হয়। সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী। অধ্যবসায় ও সততার মাধ্যমেই একজন দক্ষ প্রশাসক গড়ে ওঠে।' }
    ]
  };

  const JUKTAKSHAR_REF = [
    { ch: 'ক্ষ', avro: 'ksh / x', bijoy: 'j+g+N' },
    { ch: 'জ্ঞ', avro: 'jG / gg', bijoy: 'u+g+I' },
    { ch: 'হ্ম', avro: 'hm', bijoy: 'i+g+m' },
    { ch: 'ঞ্চ', avro: 'Nc', bijoy: 'I+g+y' },
    { ch: 'ঞ্ছ', avro: 'Nchh', bijoy: 'I+g+Y' },
    { ch: 'ষ্ণ', avro: 'ShN', bijoy: 'N+g+B' },
    { ch: 'ত্থ', avro: 'tth', bijoy: 'k+g+K' },
    { ch: 'হৃ', avro: 'hrri', bijoy: 'i+a' },
    { ch: 'শ্র', avro: 'shr', bijoy: 'M+z' },
    { ch: 'ত্র', avro: 'tr', bijoy: 'k+z' },
    { ch: 'স্ত', avro: 'st', bijoy: 'n+g+k' },
    { ch: 'ন্দ', avro: 'nd', bijoy: 'b+g+l' },
    { ch: 'ম্প', avro: 'mp', bijoy: 'm+g+r' },
    { ch: 'ঙ্ক', avro: 'Nk', bijoy: 'q+g+j' },
    { ch: 'ঙ্গ', avro: 'Ng', bijoy: 'q+g+o' },
    { ch: 'দ্ব', avro: 'dw', bijoy: 'l+g+h' },
    { ch: 'দ্ধ', avro: 'ddh', bijoy: 'l+g+L' },
    { ch: 'ত্ত', avro: 'tt', bijoy: 'k+g+k' },
    { ch: 'ক্ষ্ম', avro: 'kshm', bijoy: 'j+g+N+g+m' },
    { ch: 'ণ্ড', avro: 'ND', bijoy: 'B+g+e' }
  ];

  // ==================== 60s SHORTCUT REFLEX GAME BANK ====================
  const SHORTCUT_BANK = [
    { app: 'Excel', task: 'নির্বাচিত রেঞ্জের স্বয়ংক্রিয় যোগফল (AutoSum)', combo: 'Alt+=', display: 'Alt + =' },
    { app: 'Excel', task: 'সিলেক্টেড সেল এডিট মোডে খোলা', combo: 'F2', display: 'F2' },
    { app: 'Excel', task: 'Format Cells ডায়ালগ বক্স খোলা', combo: 'Ctrl+1', display: 'Ctrl + 1' },
    { app: 'Excel', task: 'ডেটা টেবিলে AutoFilter চালু/বন্ধ করা', combo: 'Ctrl+Shift+L', display: 'Ctrl + Shift + L' },
    { app: 'Excel', task: 'সেল রেফারেন্স Absolute ($) লক টগল', combo: 'F4', display: 'F4' },
    { app: 'Excel', task: 'আজকের স্থায়ী তারিখ বসানো', combo: 'Ctrl+;', display: 'Ctrl + ;' },
    { app: 'Excel', task: 'নতুন Worksheet (ট্যাব) যুক্ত করা', combo: 'Shift+F11', display: 'Shift + F11' },
    { app: 'Excel', task: 'Flash Fill (স্বয়ংক্রিয় প্যাটার্ন পূরণ)', combo: 'Ctrl+E', display: 'Ctrl + E' },
    { app: 'Excel', task: 'উপরের সেলের মান নিচে কপি (Fill Down)', combo: 'Ctrl+D', display: 'Ctrl + D' },
    { app: 'Excel', task: 'একই শিটে দ্রুত Chart তৈরি করা', combo: 'Alt+F1', display: 'Alt + F1' },
    { app: 'Word', task: 'Find & Replace ডায়ালগ খোলা', combo: 'Ctrl+H', display: 'Ctrl + H' },
    { app: 'Word', task: 'প্যারাগ্রাফ Justify (দুপাশ সমান) করা', combo: 'Ctrl+J', display: 'Ctrl + J' },
    { app: 'Word', task: 'টেক্সট Center Align করা', combo: 'Ctrl+E', display: 'Ctrl + E' },
    { app: 'Word', task: 'বানান ও ব্যাকরণ যাচাই (Spelling Check)', combo: 'F7', display: 'F7' },
    { app: 'Word', task: 'সমার্থক শব্দ (Thesaurus) দেখা', combo: 'Shift+F7', display: 'Shift + F7' },
    { app: 'Word', task: 'টেক্সট Bold (মোটা) করা', combo: 'Ctrl+B', display: 'Ctrl + B' },
    { app: 'Word', task: 'টেক্সট Italic (বাঁকা) করা', combo: 'Ctrl+I', display: 'Ctrl + I' },
    { app: 'Word', task: 'টেক্সট Underline করা', combo: 'Ctrl+U', display: 'Ctrl + U' },
    { app: 'Word', task: 'Hyperlink যুক্ত করা', combo: 'Ctrl+K', display: 'Ctrl + K' },
    { app: 'Word', task: '১.৫ লাইন স্পেসিং সেট করা', combo: 'Ctrl+5', display: 'Ctrl + 5' },
    { app: 'Word', task: 'Save As ডায়ালগ খোলা', combo: 'F12', display: 'F12' },
    { app: 'Word', task: 'Equation Editor চালু করা', combo: 'Alt+=', display: 'Alt + =' },
    { app: 'PowerPoint', task: 'নতুন Slide যুক্ত করা', combo: 'Ctrl+M', display: 'Ctrl + M' },
    { app: 'PowerPoint', task: 'প্রথম স্লাইড থেকে Slide Show শুরু', combo: 'F5', display: 'F5' },
    { app: 'PowerPoint', task: 'বর্তমান স্লাইড থেকে Slide Show শুরু', combo: 'Shift+F5', display: 'Shift + F5' },
    { app: 'PowerPoint', task: 'নির্বাচিত Slide ডুপ্লিকেট করা', combo: 'Ctrl+D', display: 'Ctrl + D' },
    { app: 'PowerPoint', task: 'একাধিক অবজেক্ট Group করা', combo: 'Ctrl+G', display: 'Ctrl + G' },
    { app: 'Universal', task: 'সব টেক্সট একসাথে সিলেক্ট করা', combo: 'Ctrl+A', display: 'Ctrl + A' },
    { app: 'Universal', task: 'শেষ কাজ বাতিল করা (Undo)', combo: 'Ctrl+Z', display: 'Ctrl + Z' },
    { app: 'Universal', task: 'বাতিল কাজ ফিরিয়ে আনা (Redo)', combo: 'Ctrl+Y', display: 'Ctrl + Y' },
    { app: 'Universal', task: 'ডকুমেন্ট প্রিন্ট প্রিভিউ / প্রিন্ট', combo: 'Ctrl+P', display: 'Ctrl + P' },
    { app: 'Universal', task: 'ফাইল সংরক্ষণ (Save)', combo: 'Ctrl+S', display: 'Ctrl + S' }
  ];

  // ==================== 100% CSP-SAFE EXCEL FORMULA EVALUATOR (ZERO EVAL!) ====================
  function colLettersToIdx(letters) {
    let n = 0;
    const s = String(letters || '').toUpperCase();
    for (let i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64);
    return n - 1;
  }

  function parseCellRef(ref) {
    const m = String(ref || '').match(/^\$?([A-Za-z]+)\$?(\d+)$/);
    if (!m) return null;
    return { col: colLettersToIdx(m[1]), row: parseInt(m[2], 10) - 1 };
  }

  function getCellVal(rows, ref) {
    const rc = parseCellRef(ref);
    if (!rc || rc.row < 0 || rc.row >= rows.length) return '';
    const v = rows[rc.row]?.[rc.col];
    return v === undefined || v === null ? '' : v;
  }

  function getRangeValues(rows, startRef, endRef) {
    const a = parseCellRef(startRef);
    const b = parseCellRef(endRef);
    if (!a || !b) return [];
    const r0 = Math.min(a.row, b.row), r1 = Math.max(a.row, b.row);
    const c0 = Math.min(a.col, b.col), c1 = Math.max(a.col, b.col);
    const vals = [];
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        vals.push(rows[r]?.[c] ?? '');
      }
    }
    return vals;
  }

  function getRangeMatrix(rows, startRef, endRef) {
    const a = parseCellRef(startRef);
    const b = parseCellRef(endRef);
    if (!a || !b) return [];
    const r0 = Math.min(a.row, b.row), r1 = Math.max(a.row, b.row);
    const c0 = Math.min(a.col, b.col), c1 = Math.max(a.col, b.col);
    const mat = [];
    for (let r = r0; r <= r1; r++) {
      const rowOut = [];
      for (let c = c0; c <= c1; c++) rowOut.push(rows[r]?.[c] ?? '');
      mat.push(rowOut);
    }
    return mat;
  }

  function toNum(v) {
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    const n = Number(String(v ?? '').trim());
    return Number.isFinite(n) && String(v ?? '').trim() !== '' ? n : 0;
  }

  function matchesCriteria(cellVal, crit) {
    const cs = String(crit ?? '').trim();
    const m = cs.match(/^(>=|<=|<>|>|<|=)(.+)$/);
    if (m) {
      const op = m[1], rhs = m[2].trim();
      const cn = Number(cellVal), rn = Number(rhs);
      if (Number.isFinite(cn) && Number.isFinite(rn) && rhs !== '') {
        if (op === '>=') return cn >= rn;
        if (op === '<=') return cn <= rn;
        if (op === '>') return cn > rn;
        if (op === '<') return cn < rn;
        if (op === '=') return cn === rn;
        if (op === '<>') return cn !== rn;
      }
      if (op === '=') return String(cellVal).toLowerCase() === rhs.toLowerCase();
      if (op === '<>') return String(cellVal).toLowerCase() !== rhs.toLowerCase();
    }
    return String(cellVal).toLowerCase() === cs.toLowerCase();
  }

  function evaluateExcelFormula(rawFormula, rows) {
    let expr = String(rawFormula || '').trim();
    if (!expr.startsWith('=')) return { ok: false, error: 'ফর্মুলা অবশ্যই = চিহ্ন দিয়ে শুরু করতে হবে!' };
    expr = expr.slice(1).trim();
    if (!expr) return { ok: false, error: 'খালি ফর্মুলা!' };

    // Tokenizer
    const tokens = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '"' || ch === "'") {
        const q = ch;
        let s = '';
        i++;
        while (i < expr.length && expr[i] !== q) { s += expr[i++]; }
        i++;
        tokens.push({ t: 'str', v: s });
        continue;
      }
      if (['>=', '<=', '<>'].includes(expr.slice(i, i + 2))) {
        tokens.push({ t: 'op', v: expr.slice(i, i + 2) });
        i += 2;
        continue;
      }
      if ('+-*/=<>^&,():'.includes(ch)) {
        tokens.push({ t: 'op', v: ch });
        i++;
        continue;
      }
      if (/\d/.test(ch) || (ch === '.' && /\d/.test(expr[i + 1] || ''))) {
        let s = '';
        while (i < expr.length && /[\d.]/.test(expr[i])) s += expr[i++];
        tokens.push({ t: 'num', v: Number(s) });
        continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        let s = '';
        while (i < expr.length && /[A-Za-z0-9_$]/.test(expr[i])) s += expr[i++];
        tokens.push({ t: 'id', v: s });
        continue;
      }
      return { ok: false, error: `অজানা চিহ্ন: ${ch}` };
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    function evalRangeOrValue() {
      const tok = peek();
      if (tok && tok.t === 'id' && tokens[pos + 1]?.v === ':' && tokens[pos + 2]?.t === 'id') {
        const a = consume().v;
        consume(); // :
        const b = consume().v;
        return { _isRange: true, a, b, vals: getRangeValues(rows, a, b), mat: getRangeMatrix(rows, a, b) };
      }
      return parseCompare();
    }

    function callFunc(name, args) {
      const fn = name.toUpperCase();
      const flat = [];
      args.forEach(a => {
        if (a && a._isRange) flat.push(...a.vals);
        else flat.push(a);
      });
      const nums = flat.filter(v => v !== '' && typeof v !== 'boolean' && Number.isFinite(Number(v))).map(Number);

      if (fn === 'SUM') return nums.reduce((s, x) => s + x, 0);
      if (fn === 'AVERAGE' || fn === 'AVG') return nums.length ? nums.reduce((s, x) => s + x, 0) / nums.length : 0;
      if (fn === 'MIN') return nums.length ? Math.min(...nums) : 0;
      if (fn === 'MAX') return nums.length ? Math.max(...nums) : 0;
      if (fn === 'COUNT') return nums.length;
      if (fn === 'COUNTA') return flat.filter(v => String(v ?? '').trim() !== '').length;
      if (fn === 'ROUND') {
        const n = toNum(args[0]), d = toNum(args[1] ?? 0);
        const f = Math.pow(10, d);
        return Math.round(n * f) / f;
      }
      if (fn === 'ROUNDUP') { const n = toNum(args[0]), d = toNum(args[1] ?? 0); const f = Math.pow(10, d); return Math.ceil(n * f) / f; }
      if (fn === 'ROUNDDOWN') { const n = toNum(args[0]), d = toNum(args[1] ?? 0); const f = Math.pow(10, d); return Math.floor(n * f) / f; }
      if (fn === 'INT') return Math.floor(toNum(args[0]));
      if (fn === 'ABS') return Math.abs(toNum(args[0]));
      if (fn === 'AND') return flat.every(v => Boolean(v));
      if (fn === 'OR') return flat.some(v => Boolean(v));
      if (fn === 'NOT') return !Boolean(args[0]);
      if (fn === 'IF') return Boolean(args[0]) ? args[1] : (args.length > 2 ? args[2] : false);
      if (fn === 'SUMIF') {
        const r = args[0]?._isRange ? args[0].vals : [args[0]];
        const crit = args[1];
        const sr = args[2]?._isRange ? args[2].vals : r;
        let sum = 0;
        for (let k = 0; k < r.length; k++) if (matchesCriteria(r[k], crit)) sum += toNum(sr[k]);
        return sum;
      }
      if (fn === 'COUNTIF') {
        const r = args[0]?._isRange ? args[0].vals : [args[0]];
        const crit = args[1];
        return r.filter(v => matchesCriteria(v, crit)).length;
      }
      if (fn === 'VLOOKUP') {
        const key = args[0];
        const mat = args[1]?._isRange ? args[1].mat : [];
        const colIdx = Math.max(1, Math.floor(toNum(args[2]))) - 1;
        for (const row of mat) {
          if (String(row[0] ?? '').toLowerCase() === String(key ?? '').toLowerCase()) {
            return row[colIdx] ?? '';
          }
        }
        return '#N/A';
      }
      if (fn === 'LEFT') return String(args[0] ?? '').slice(0, Math.max(0, Math.floor(toNum(args[1] ?? 1))));
      if (fn === 'RIGHT') { const s = String(args[0] ?? ''); const n = Math.max(0, Math.floor(toNum(args[1] ?? 1))); return n === 0 ? '' : s.slice(-n); }
      if (fn === 'MID') return String(args[0] ?? '').slice(Math.max(0, Math.floor(toNum(args[1])) - 1), Math.max(0, Math.floor(toNum(args[1])) - 1 + Math.floor(toNum(args[2]))));
      if (fn === 'LEN') return String(args[0] ?? '').length;
      if (fn === 'TRIM') return String(args[0] ?? '').replace(/\s+/g, ' ').trim();
      if (fn === 'UPPER') return String(args[0] ?? '').toUpperCase();
      if (fn === 'LOWER') return String(args[0] ?? '').toLowerCase();
      if (fn === 'PROPER') return String(args[0] ?? '').replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase());
      if (fn === 'CONCAT' || fn === 'CONCATENATE') return flat.map(v => String(v ?? '')).join('');
      throw new Error(`অসমর্থিত ফাংশন: ${fn}`);
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error('অসম্পূর্ণ ফর্মুলা');
      if (tok.t === 'num' || tok.t === 'str') { consume(); return tok.v; }
      if (tok.v === '(') {
        consume();
        const v = parseCompare();
        if (peek()?.v === ')') consume();
        return v;
      }
      if (tok.v === '-') { consume(); return -toNum(parsePrimary()); }
      if (tok.v === '+') { consume(); return toNum(parsePrimary()); }
      if (tok.t === 'id') {
        const id = consume().v;
        const up = id.toUpperCase();
        if (peek()?.v === '(') {
          consume(); // (
          const args = [];
          if (peek()?.v !== ')') {
            while (pos < tokens.length) {
              args.push(evalRangeOrValue());
              if (peek()?.v === ',') consume();
              else break;
            }
          }
          if (peek()?.v === ')') consume();
          return callFunc(up, args);
        }
        if (up === 'TRUE') return true;
        if (up === 'FALSE') return false;
        if (parseCellRef(id)) return getCellVal(rows, id);
        return id;
      }
      throw new Error(`সিনট্যাক্স ত্রুটি: ${tok.v}`);
    }

    function parsePow() {
      let left = parsePrimary();
      while (peek()?.v === '^') { consume(); left = Math.pow(toNum(left), toNum(parsePrimary())); }
      return left;
    }
    function parseMulDiv() {
      let left = parsePow();
      while (peek()?.v === '*' || peek()?.v === '/') {
        const op = consume().v;
        const r = toNum(parsePow());
        left = op === '*' ? toNum(left) * r : (r === 0 ? '#DIV/0!' : toNum(left) / r);
      }
      return left;
    }
    function parseAddSub() {
      let left = parseMulDiv();
      while (peek()?.v === '+' || peek()?.v === '-' || peek()?.v === '&') {
        const op = consume().v;
        const r = parseMulDiv();
        if (op === '&') left = String(left ?? '') + String(r ?? '');
        else left = op === '+' ? toNum(left) + toNum(r) : toNum(left) - toNum(r);
      }
      return left;
    }
    function parseCompare() {
      let left = parseAddSub();
      const ops = ['=', '<>', '>', '<', '>=', '<='];
      while (ops.includes(peek()?.v)) {
        const op = consume().v;
        const right = parseAddSub();
        const ln = Number(left), rn = Number(right);
        const bothNum = Number.isFinite(ln) && Number.isFinite(rn) && String(left) !== '' && String(right) !== '';
        const cmpL = bothNum ? ln : String(left ?? '').toLowerCase();
        const cmpR = bothNum ? rn : String(right ?? '').toLowerCase();
        if (op === '=') left = cmpL === cmpR;
        if (op === '<>') left = cmpL !== cmpR;
        if (op === '>') left = cmpL > cmpR;
        if (op === '<') left = cmpL < cmpR;
        if (op === '>=') left = cmpL >= cmpR;
        if (op === '<=') left = cmpL <= cmpR;
      }
      return left;
    }

    try {
      const value = parseCompare();
      return { ok: true, value };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  // ==================== PERSISTENT STATS & STATE ====================
  function loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      return {
        bestEn: Number(raw.bestEn || 0),
        bestAvro: Number(raw.bestAvro || 0),
        bestBijoy: Number(raw.bestBijoy || 0),
        bestShortcut: Number(raw.bestShortcut || 0),
        testsCount: Number(raw.testsCount || 0),
        history: Array.isArray(raw.history) ? raw.history.slice(0, 20) : []
      };
    } catch {
      return { bestEn: 0, bestAvro: 0, bestBijoy: 0, bestShortcut: 0, testsCount: 0, history: [] };
    }
  }

  function saveStats(st) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(st)); } catch {}
  }

  function loadOfficeDone() {
    try {
      const arr = JSON.parse(localStorage.getItem(OFFICE_DONE_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }

  function saveOfficeDone(set) {
    try { localStorage.setItem(OFFICE_DONE_KEY, JSON.stringify([...set])); } catch {}
  }

  function getTypingSummary() {
    const s = loadStats();
    return { bestWpm: Math.max(s.bestEn, s.bestAvro, s.bestBijoy), testsCount: s.testsCount, bestShortcut: s.bestShortcut };
  }

  const tl = {
    activeTab: 'typing', // 'typing' | 'shortcuts' | 'excel' | 'word-ppt'
    langMode: 'en', // 'en' | 'avro' | 'bijoy'
    passageId: 'en-top',
    customTarget: '',
    durationSec: 60, // 0 = free, 60, 120, 300 (5m Govt), 600 (10m Govt)
    soundOn: true,
    showKb: true,
    // Active typing session
    started: false,
    finished: false,
    startTs: 0,
    remainSec: 60,
    timerId: null,
    typedText: '',
    avroRawBuffer: '',
    bijoyPreKar: '',
    errorsMap: {}, // char -> miss count
    totalKeystrokes: 0,
    totalErrors: 0,
    lastResult: null,
    // Shortcut game
    scRunning: false,
    scScore: 0,
    scCombo: 0,
    scRemain: 60,
    scTimerId: null,
    scCurrent: null,
    scOptions: [],
    scKeyHandler: null,
    // MS Office courses
    courses: null,
    officeDone: loadOfficeDone(),
    activeOfficeTrack: 'word', // 'word' | 'powerpoint'
    openLessonId: null,
    sandboxResults: {}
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
    clearTimeout(el._tlT);
    el._tlT = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function cleanupTimersAndListeners() {
    if (tl.timerId) { clearInterval(tl.timerId); tl.timerId = null; }
    if (tl.scTimerId) { clearInterval(tl.scTimerId); tl.scTimerId = null; }
    if (tl.scKeyHandler) { window.removeEventListener('keydown', tl.scKeyHandler); tl.scKeyHandler = null; }
  }

  function getActiveTargetText() {
    if (tl.customTarget) return tl.customTarget;
    const pool = tl.langMode === 'en' ? PASSAGES.en : PASSAGES.bn;
    const found = pool.find(p => p.id === tl.passageId) || pool[0];
    return found.text;
  }

  function getTypingStatsLive() {
    const target = getActiveTargetText();
    const typed = tl.typedText;
    let correct = 0;
    let wrong = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) correct++;
      else wrong++;
    }
    const elapsedMin = Math.max(1 / 60, (Date.now() - (tl.startTs || Date.now())) / 60000);
    const grossWpm = tl.started ? Math.round((typed.length / 5) / elapsedMin) : 0;
    const netWpm = tl.started ? Math.max(0, Math.round(((correct / 5) - (wrong / 5)) / elapsedMin)) : 0;
    const acc = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    return { target, typed, correct, wrong, grossWpm, netWpm, acc };
  }

  // Determine next keycap to glow on visual keyboard
  function getNextKeyHint() {
    const target = getActiveTargetText();
    const nextCh = target[tl.typedText.length] || '';
    if (!nextCh) return { key: '', shift: false };
    if (tl.langMode === 'bijoy') {
      const mapped = BIJOY_REV_MAP[nextCh];
      if (mapped) {
        const isUpper = mapped !== mapped.toLowerCase();
        return { key: mapped.toLowerCase(), shift: isUpper, bijoyChar: nextCh };
      }
      return { key: nextCh === ' ' ? ' ' : '', shift: false, bijoyChar: nextCh };
    }
    if (tl.langMode === 'en') {
      const isUpper = nextCh >= 'A' && nextCh <= 'Z';
      return { key: nextCh === ' ' ? ' ' : nextCh.toLowerCase(), shift: isUpper };
    }
    return { key: nextCh === ' ' ? ' ' : '', shift: false };
  }

  function renderVisualKeyboardHtml() {
    if (!tl.showKb) return '';
    const isBijoy = tl.langMode === 'bijoy';
    const hint = getNextKeyHint();
    return `
      <div class="vk-wrap">
        <div class="vk-legend small muted">
          <span><i class="vk-dot kf-lp"></i>কনিষ্ঠা</span>
          <span><i class="vk-dot kf-lr"></i>অনামিকা</span>
          <span><i class="vk-dot kf-lm"></i>মধ্যমা</span>
          <span><i class="vk-dot kf-li"></i>তর্জনী</span>
          <span><i class="vk-dot kf-th"></i>বৃদ্ধাঙ্গুলি (Space)</span>
          ${isBijoy ? `<strong style="color:var(--primary);margin-left:auto;">⌨️ Bijoy Classic Keymap</strong>` : ''}
        </div>
        <div class="vk-board" id="vkBoard">
          ${VK_ROWS.map(row => `
            <div class="vk-row">
              ${row.map(k => {
                const isNext = (k.code.toLowerCase() === hint.key) || (k.code === 'Shift' && hint.shift);
                const bjN = isBijoy && k.code.length === 1 ? (BIJOY_MAP[k.code] || '') : '';
                const bjS = isBijoy && k.code.length === 1 ? (BIJOY_MAP[k.code.toUpperCase()] || '') : '';
                return `
                  <div class="vk-key kf-${k.f} ${k.w || ''} ${isNext ? 'vk-next' : ''} ${k.bump ? 'vk-bump' : ''}" data-vk="${esc(k.code.toLowerCase())}">
                    ${isBijoy && (bjN || bjS) ? `<span class="vk-sub-top">${esc(bjS)}</span><span class="vk-sub-bot">${esc(bjN)}</span>` : ''}
                    <span class="vk-main">${esc(k.label)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function flashKey(code, isOk) {
    const board = document.getElementById('vkBoard');
    if (!board || !code) return;
    const keyEl = board.querySelector(`[data-vk="${CSS.escape ? CSS.escape(code.toLowerCase()) : code.toLowerCase()}"]`);
    if (!keyEl) return;
    const cls = isOk ? 'vk-hit' : 'vk-miss';
    keyEl.classList.remove('vk-hit', 'vk-miss');
    void keyEl.offsetWidth;
    keyEl.classList.add(cls);
    setTimeout(() => keyEl.classList.remove(cls), 180);
  }

  function updateTypingDisplayInPlace(el) {
    const { target, typed, grossWpm, netWpm, acc, wrong } = getTypingStatsLive();
    const box = el.querySelector('#tyDisplayBox');
    if (box) {
      let html = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        const safe = ch === ' ' ? ' ' : esc(ch);
        if (i < typed.length) {
          html += typed[i] === ch ? `<span class="ty-ch ok">${safe}</span>` : `<span class="ty-ch err">${safe === ' ' ? '·' : safe}</span>`;
        } else if (i === typed.length) {
          html += `<span class="ty-ch cur">${safe}</span>`;
        } else {
          html += `<span class="ty-ch">${safe}</span>`;
        }
      }
      box.innerHTML = html;
      const curEl = box.querySelector('.ty-ch.cur');
      if (curEl) curEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const wEl = el.querySelector('#tyHudNetWpm'); if (wEl) wEl.textContent = String(netWpm);
    const gEl = el.querySelector('#tyHudGross'); if (gEl) gEl.textContent = `Gross ${grossWpm}`;
    const aEl = el.querySelector('#tyHudAcc'); if (aEl) aEl.textContent = `${acc}%`;
    const eEl = el.querySelector('#tyHudErr'); if (eEl) eEl.textContent = String(wrong);

    // Update glowing next key on visual keyboard without rebuilding whole DOM
    const board = el.querySelector('#vkBoard');
    if (board) {
      board.querySelectorAll('.vk-next').forEach(x => x.classList.remove('vk-next'));
      const hint = getNextKeyHint();
      if (hint.key) {
        const sel = `[data-vk="${CSS.escape ? CSS.escape(hint.key) : hint.key}"]`;
        board.querySelector(sel)?.classList.add('vk-next');
      }
      if (hint.shift) board.querySelectorAll('[data-vk="shift"]').forEach(x => x.classList.add('vk-next'));
    }
    const bufEl = el.querySelector('#tyAvroBuffer');
    if (bufEl) {
      if (tl.langMode === 'avro') bufEl.textContent = tl.avroRawBuffer ? `Avro: "${tl.avroRawBuffer}" → ${avroConvertWord(tl.avroRawBuffer)}` : 'বাংলা লিখতে ইংরেজি অক্ষরে টাইপ করুন (যেমন: ami banglay likhi)';
      else if (tl.langMode === 'bijoy') bufEl.textContent = tl.bijoyPreKar ? `Pending কার: "${tl.bijoyPreKar}" (পরের ব্যঞ্জন চাপুন)` : 'Bijoy Classic সক্রিয় — যেমন: j=ক, f=া, d=ি, g=্ (যুক্তবর্ণ)';
    }
  }

  function finishTypingTest(el) {
    if (tl.finished) return;
    if (tl.timerId) { clearInterval(tl.timerId); tl.timerId = null; }
    tl.finished = true;
    const { target, typed, correct, wrong, grossWpm, netWpm, acc } = getTypingStatsLive();
    const isGovtPass = tl.langMode === 'en' ? (netWpm >= 25 && acc >= 90) : (netWpm >= 20 && acc >= 90);
    const weakEntries = Object.entries(tl.errorsMap).sort((a, b) => b[1] - a[1]).slice(0, 8);

    const stats = loadStats();
    stats.testsCount++;
    if (tl.langMode === 'en') stats.bestEn = Math.max(stats.bestEn, netWpm);
    else if (tl.langMode === 'avro') stats.bestAvro = Math.max(stats.bestAvro, netWpm);
    else stats.bestBijoy = Math.max(stats.bestBijoy, netWpm);
    stats.history.unshift({
      mode: tl.langMode,
      wpm: netWpm,
      acc,
      errors: wrong,
      len: typed.length,
      passed: isGovtPass,
      at: new Date().toISOString()
    });
    stats.history = stats.history.slice(0, 20);
    saveStats(stats);
    window.BCSCloud?.awardXp?.(15, 'typing_practice');

    tl.lastResult = { netWpm, grossWpm, acc, correct, wrong, typedLen: typed.length, targetLen: target.length, isGovtPass, weakEntries };
    renderTypingTab(el);
  }

  function resetTypingSession() {
    if (tl.timerId) { clearInterval(tl.timerId); tl.timerId = null; }
    tl.started = false;
    tl.finished = false;
    tl.startTs = 0;
    tl.remainSec = tl.durationSec;
    tl.typedText = '';
    tl.avroRawBuffer = '';
    tl.bijoyPreKar = '';
    tl.errorsMap = {};
    tl.totalKeystrokes = 0;
    tl.totalErrors = 0;
    tl.lastResult = null;
  }

  function startTypingTimerIfNeeded(el) {
    if (tl.started) return;
    tl.started = true;
    tl.startTs = Date.now();
    if (tl.durationSec > 0) {
      tl.remainSec = tl.durationSec;
      tl.timerId = setInterval(() => {
        tl.remainSec--;
        const tEl = el.querySelector('#tyHudTime');
        if (tEl) tEl.textContent = `${Math.max(0, tl.remainSec)}s`;
        const { grossWpm, netWpm } = getTypingStatsLive();
        const wEl = el.querySelector('#tyHudNetWpm'); if (wEl) wEl.textContent = String(netWpm);
        const gEl = el.querySelector('#tyHudGross'); if (gEl) gEl.textContent = `Gross ${grossWpm}`;
        if (tl.remainSec <= 0) finishTypingTest(el);
      }, 1000);
    }
  }

  function recordCharError(expectedChar) {
    if (!expectedChar || expectedChar === ' ') return;
    tl.errorsMap[expectedChar] = (tl.errorsMap[expectedChar] || 0) + 1;
    tl.totalErrors++;
  }

  // ==================== TAB 1: LIVE TYPING STUDIO ====================
  function renderTypingTab(el) {
    const body = el.querySelector('#tlTabBody');
    if (!body) return;
    const pool = tl.langMode === 'en' ? PASSAGES.en : PASSAGES.bn;
    const stats = loadStats();
    const target = getActiveTargetText();
    const curBest = tl.langMode === 'en' ? stats.bestEn : (tl.langMode === 'avro' ? stats.bestAvro : stats.bestBijoy);

    body.innerHTML = `
      <div class="ty-studio-card bn-text">
        <!-- Mode & Controls Bar -->
        <div class="ty-top-bar">
          <div class="chip-group" style="margin:0;">
            <button type="button" class="chip ${tl.langMode === 'en' ? 'active' : ''}" data-tymode="en">🇬🇧 English</button>
            <button type="button" class="chip ${tl.langMode === 'avro' ? 'active' : ''}" data-tymode="avro">🇧🇩 বাংলা (Avro)</button>
            <button type="button" class="chip ${tl.langMode === 'bijoy' ? 'active' : ''}" data-tymode="bijoy">🇧🇩 বাংলা (Bijoy Classic)</button>
          </div>
          <div class="row-gap" style="gap:6px;flex-wrap:wrap;">
            <select id="tyDurationSel" class="pager-select" title="টেস্ট সময়">
              <option value="60" ${tl.durationSec === 60 ? 'selected' : ''}>⏱ ১ মিনিট</option>
              <option value="120" ${tl.durationSec === 120 ? 'selected' : ''}>⏱ ২ মিনিট</option>
              <option value="300" ${tl.durationSec === 300 ? 'selected' : ''}>🏛️ ৫ মি. (Govt Practical)</option>
              <option value="600" ${tl.durationSec === 600 ? 'selected' : ''}>🏛️ ১০ মি. (Full Exam)</option>
              <option value="0" ${tl.durationSec === 0 ? 'selected' : ''}>♾ Free Practice</option>
            </select>
            <button type="button" class="btn btn-sm btn-outline" id="btnTySound">${tl.soundOn ? '🔊 Sound' : '🔇 Muted'}</button>
            <button type="button" class="btn btn-sm btn-outline" id="btnTyKb">${tl.showKb ? '🎹 Hide KB' : '🎹 Show KB'}</button>
            <button type="button" class="btn btn-sm btn-primary" id="btnTyRestart">↻ Reset</button>
          </div>
        </div>

        <!-- Passage Selector -->
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin:10px 0;">
          <div class="row-gap" style="flex-wrap:wrap;gap:6px;">
            ${pool.map(p => `<button type="button" class="archive-preset-chip ${!tl.customTarget && tl.passageId === p.id ? 'active' : ''}" data-typass="${p.id}">${esc(p.title)}</button>`).join('')}
          </div>
          <span class="bcs-tag">🏆 Personal Best: <strong>${curBest} WPM</strong></span>
        </div>

        <!-- Live HUD KPIs -->
        <div class="ty-hud-grid">
          <div class="ty-hud-tile primary">
            <span class="ty-hud-lbl">Net WPM</span>
            <strong id="tyHudNetWpm">0</strong>
            <small id="tyHudGross">Gross 0</small>
          </div>
          <div class="ty-hud-tile">
            <span class="ty-hud-lbl">Accuracy</span>
            <strong id="tyHudAcc">100%</strong>
            <small>টার্গেট ≥ ৯০%</small>
          </div>
          <div class="ty-hud-tile">
            <span class="ty-hud-lbl">Time</span>
            <strong id="tyHudTime">${tl.durationSec > 0 ? `${tl.remainSec}s` : '∞'}</strong>
            <small>${tl.langMode === 'en' ? 'পাশ: ২৫ WPM' : 'পাশ: ২০ WPM'}</small>
          </div>
          <div class="ty-hud-tile">
            <span class="ty-hud-lbl">Errors</span>
            <strong id="tyHudErr">0</strong>
            <small>${tl.started ? 'লাইভ চলছে' : 'টাইপ করলেই শুরু'}</small>
          </div>
        </div>

        ${tl.langMode !== 'en' ? `<div class="ty-engine-hint" id="tyAvroBuffer">${tl.langMode === 'avro' ? '✨ বিল্ট-ইন Avro Phonetic চালু! ইংরেজি কিবোর্ডেই লিখুন (যেমন: ami banglay likhi → আমি বাংলায় লিখি)' : '✨ বিল্ট-ইন Bijoy Classic চালু! বিজয় ইনস্টল ছাড়াই লিখুন (যেমন: j=ক, f=া, d=ি, g=্)'}</div>` : ''}

        ${tl.finished && tl.lastResult ? `
          <div class="score-banner bn-text" style="margin:12px 0;">
            <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;">
              <div>
                <span class="growth-banner-pill">${tl.lastResult.isGovtPass ? '🏆 GOVT PRACTICAL READY!' : '📈 চমৎকার অনুশীলন — আরও একটু গতি!'}</span>
                <h3 style="margin:6px 0 2px;color:#fff;">Net Speed: ${tl.lastResult.netWpm} WPM • Accuracy: ${tl.lastResult.acc}%</h3>
                <p class="small" style="margin:0;opacity:0.94;">
                  ${tl.lastResult.isGovtPass
                    ? 'অভিনন্দন! আপনি ১১–১৬তম গ্রেডের প্র্যাকটিক্যাল মানদণ্ড (বাংলা ২০ / ইংরেজি ২৫ WPM + ৯০% নির্ভুলতা) অতিক্রম করেছেন! (+১৫ XP)'
                    : 'প্রতিদিন ১০ মিনিট প্র্যাকটিস ও নিচের Weak Keys ড্রিল করলেই খুব দ্রুত পাশের গতিতে পৌঁছে যাবেন! (+১৫ XP)'}
                </p>
              </div>
              <button type="button" class="btn btn-sm btn-light-ghost" id="btnTyRetryTop">↻ আবার টেস্ট দিন</button>
            </div>
          </div>

          ${tl.lastResult.weakEntries.length ? `
            <div class="card-panel" style="margin-bottom:12px;">
              <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <strong>🎯 Weak Keys Heatmap (যে অক্ষরগুলোতে ভুল বেশি হয়েছে)</strong>
                <button type="button" class="btn btn-sm btn-primary" id="btnTyWeakDrill">🎯 দুর্বল অক্ষর ড্রিল করুন →</button>
              </div>
              <div class="ty-heatmap-grid">
                ${tl.lastResult.weakEntries.map(([ch, cnt]) => `<span class="ty-heat-chip">${esc(ch)} <small>${cnt}×</small></span>`).join('')}
              </div>
            </div>
          ` : ''}
        ` : `
          <!-- Interactive Typing Display + Hidden/Focus Input -->
          <div class="ty-display-wrap" id="tyClickFocus">
            <div class="ty-display-box ${tl.langMode !== 'en' ? 'is-bn' : ''}" id="tyDisplayBox"></div>
            <textarea id="tyInputBox" class="ty-input-area ${tl.langMode !== 'en' ? 'is-bn' : ''}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${tl.langMode === 'en' ? 'এখানে ক্লিক করে কিবোর্ডে টাইপ শুরু করুন...' : (tl.langMode === 'avro' ? 'ইংরেজি অক্ষরে টাইপ করুন (Space চাপলে বাংলা কনভার্ট)...' : 'বিজয় কিবোর্ড লেআউটে সরাসরি টাইপ করুন...')}"></textarea>
          </div>

          ${renderVisualKeyboardHtml()}
        `}

        ${tl.langMode !== 'en' && (tl.passageId === 'bn-jukto' || tl.langMode === 'bijoy') ? `
          <details class="jukto-ref-box" open style="margin-top:14px;">
            <summary><strong>🔤 বাংলা যুক্তবর্ণ কুইক গাইড (২০টি অপরিহার্য যুক্তবর্ণ — Avro &amp; Bijoy)</strong></summary>
            <div class="jukto-grid">
              ${JUKTAKSHAR_REF.map(j => `
                <div class="jukto-pill">
                  <strong class="jukto-ch">${j.ch}</strong>
                  <span class="small muted">Avro: <code>${j.avro}</code> • Bijoy: <code>${j.bijoy}</code></span>
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
      </div>

      ${stats.history.length ? `
        <div class="card-panel bn-text" style="margin-top:14px;">
          <h4 style="margin:0 0 8px;color:var(--navy);">📈 সাম্প্রতিক টাইপিং রেকর্ড (মোট ${stats.testsCount}টি টেস্ট)</h4>
          <div class="table-scroll">
            <table class="blueprint-table" style="margin:0;">
              <thead><tr><th>মোড</th><th>Net WPM</th><th>Accuracy</th><th>ভুল</th><th>স্ট্যাটাস</th></tr></thead>
              <tbody>
                ${stats.history.slice(0, 6).map(h => `
                  <tr>
                    <td>${h.mode === 'en' ? '🇬🇧 English' : (h.mode === 'avro' ? '🇧🇩 Avro' : '🇧🇩 Bijoy')}</td>
                    <td><strong>${h.wpm} WPM</strong></td>
                    <td>${h.acc}%</td>
                    <td>${h.errors}</td>
                    <td>${h.passed ? '<span class="pdf-ok-pill">✅ Ready</span>' : '<span class="pdf-warn-pill">📈 Keep Going</span>'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}
    `;

    // Bind controls
    body.querySelectorAll('[data-tymode]').forEach(btn => {
      btn.addEventListener('click', () => {
        tl.langMode = btn.dataset.tymode;
        tl.customTarget = '';
        tl.passageId = tl.langMode === 'en' ? 'en-top' : 'bn-basic';
        resetTypingSession();
        renderTypingTab(el);
      });
    });
    body.querySelectorAll('[data-typass]').forEach(btn => {
      btn.addEventListener('click', () => {
        tl.customTarget = '';
        tl.passageId = btn.dataset.typass;
        resetTypingSession();
        renderTypingTab(el);
      });
    });
    body.querySelector('#tyDurationSel')?.addEventListener('change', (e) => {
      tl.durationSec = Number(e.target.value);
      resetTypingSession();
      renderTypingTab(el);
    });
    body.querySelector('#btnTySound')?.addEventListener('click', (e) => {
      tl.soundOn = !tl.soundOn;
      e.currentTarget.textContent = tl.soundOn ? '🔊 Sound' : '🔇 Muted';
    });
    body.querySelector('#btnTyKb')?.addEventListener('click', () => {
      tl.showKb = !tl.showKb;
      renderTypingTab(el);
    });
    const doReset = () => { resetTypingSession(); renderTypingTab(el); };
    body.querySelector('#btnTyRestart')?.addEventListener('click', doReset);
    body.querySelector('#btnTyRetryTop')?.addEventListener('click', doReset);
    body.querySelector('#btnTyWeakDrill')?.addEventListener('click', () => {
      const chars = (tl.lastResult?.weakEntries || []).map(x => x[0]);
      if (!chars.length) return;
      const drill = [];
      for (let i = 0; i < 6; i++) drill.push(chars.join(' '));
      tl.customTarget = drill.join(' ');
      resetTypingSession();
      renderTypingTab(el);
    });

    if (!tl.finished) {
      updateTypingDisplayInPlace(el);
      const inp = body.querySelector('#tyInputBox');
      body.querySelector('#tyClickFocus')?.addEventListener('click', () => inp?.focus());

      // Built-in Bijoy Classic key interceptor
      inp?.addEventListener('keydown', (e) => {
        if (tl.finished) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        if (tl.langMode === 'bijoy') {
          if (e.key === 'Backspace') {
            e.preventDefault();
            if (tl.bijoyPreKar) tl.bijoyPreKar = '';
            else if (tl.typedText.length > 0) tl.typedText = tl.typedText.slice(0, -1);
            inp.value = tl.typedText;
            flashKey('backspace', true);
            updateTypingDisplayInPlace(el);
            return;
          }
          if (e.key === ' ') {
            e.preventDefault();
            startTypingTimerIfNeeded(el);
            tl.bijoyPreKar = '';
            const expected = target[tl.typedText.length];
            const ok = expected === ' ';
            if (!ok) recordCharError(expected);
            tl.typedText += ' ';
            inp.value = tl.typedText;
            playKeySound(!ok);
            flashKey(' ', ok);
            updateTypingDisplayInPlace(el);
            if (tl.typedText.length >= target.length) finishTypingTest(el);
            return;
          }
          if (e.key.length === 1 && BIJOY_MAP[e.key]) {
            e.preventDefault();
            startTypingTimerIfNeeded(el);
            const ch = BIJOY_MAP[e.key];
            if (BIJOY_PRE_KARS.has(ch) && !tl.typedText.endsWith('্')) {
              // Authentic Bijoy pre-base kar reordering!
              tl.bijoyPreKar = ch;
              playKeySound(false);
              flashKey(e.key, true);
              updateTypingDisplayInPlace(el);
              return;
            }
            let emit = ch;
            if (tl.typedText.endsWith('্') && BIJOY_INDEP_FROM_KAR[ch]) {
              tl.typedText = tl.typedText.slice(0, -1);
              emit = BIJOY_INDEP_FROM_KAR[ch];
            } else if (tl.bijoyPreKar) {
              emit = ch + tl.bijoyPreKar;
              tl.bijoyPreKar = '';
            }
            const expectedSlice = target.slice(tl.typedText.length, tl.typedText.length + emit.length);
            const ok = emit === expectedSlice;
            if (!ok) recordCharError(target[tl.typedText.length]);
            tl.typedText += emit;
            inp.value = tl.typedText;
            playKeySound(!ok);
            flashKey(e.key, ok);
            updateTypingDisplayInPlace(el);
            if (tl.typedText.length >= target.length) finishTypingTest(el);
            return;
          }
        }
      });

      // English & Avro Phonetic real-time input handler
      inp?.addEventListener('input', (e) => {
        if (tl.finished || tl.langMode === 'bijoy') return;
        startTypingTimerIfNeeded(el);
        const val = inp.value;

        if (tl.langMode === 'en') {
          const prevLen = tl.typedText.length;
          tl.typedText = val;
          if (val.length > prevLen) {
            const idx = val.length - 1;
            const ok = val[idx] === target[idx];
            if (!ok) recordCharError(target[idx]);
            playKeySound(!ok);
            flashKey(val[idx], ok);
          }
        } else if (tl.langMode === 'avro') {
          // Accept either raw Latin phonetic (auto-convert) OR direct Unicode Bangla
          const converted = avroConvertSentence(val);
          const parts = val.split(/(\s+)/);
          const lastTok = parts[parts.length - 1] || '';
          tl.avroRawBuffer = /^[A-Za-z0-9:^`]+$/.test(lastTok) ? lastTok : '';
          const prevLen = tl.typedText.length;
          tl.typedText = converted;
          if (converted.length > prevLen) {
            const idx = converted.length - 1;
            const ok = converted[idx] === target[idx];
            if (!ok) recordCharError(target[idx]);
            playKeySound(!ok);
          }
        }
        updateTypingDisplayInPlace(el);
        if (tl.typedText.length >= target.length) finishTypingTest(el);
      });

      setTimeout(() => inp?.focus(), 60);
    }
  }

  // ==================== TAB 2: 60s KEYBOARD SHORTCUT REFLEX GAME ====================
  function eventToCombo(e) {
    const parts = [];
    if (e.ctrlKey || e.metaKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    let k = e.key;
    if (['Control', 'Shift', 'Alt', 'Meta'].includes(k)) return null;
    if (k.length === 1) k = k.toUpperCase();
    parts.push(k);
    return parts.join('+');
  }

  function pickNextShortcut() {
    const q = SHORTCUT_BANK[Math.floor(Math.random() * SHORTCUT_BANK.length)];
    const distractors = SHORTCUT_BANK
      .filter(x => x.combo !== q.combo)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    tl.scCurrent = q;
    tl.scOptions = [q, ...distractors].sort(() => Math.random() - 0.5);
  }

  function renderShortcutGameTab(el) {
    const body = el.querySelector('#tlTabBody');
    if (!body) return;
    const stats = loadStats();

    if (tl.scKeyHandler) { window.removeEventListener('keydown', tl.scKeyHandler); tl.scKeyHandler = null; }

    body.innerHTML = `
      <div class="sc-game-arena bn-text">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <span class="growth-banner-pill">🎮 60-Second Rapid Fire</span>
            <h3 style="margin:6px 0 2px;color:var(--navy);">Keyboard Shortcut Reflex Game</h3>
            <p class="small muted" style="margin:0;">পিসিতে সরাসরি কিবোর্ড কম্বো চাপুন অথবা মোবাইলে সঠিক বাটনে ট্যাপ করুন!</p>
          </div>
          <div class="row-gap" style="gap:8px;">
            <span class="bcs-tag">🏆 Best: <strong>${stats.bestShortcut}</strong></span>
            ${tl.scRunning ? `<span class="bcs-tag">⏱ <strong id="scTimer">${tl.scRemain}s</strong></span><span class="bcs-tag">⭐ <strong id="scScore">${tl.scScore}</strong></span><span class="bcs-tag">🔥 <strong id="scCombo">${tl.scCombo}×</strong></span>` : ''}
          </div>
        </div>

        ${!tl.scRunning ? `
          <div style="text-align:center;padding:28px 14px;">
            <div style="font-size:46px;margin-bottom:8px;">⌨️⚡</div>
            <p class="small muted" style="max-width:460px;margin:0 auto 16px;">Word, Excel ও PowerPoint-এর ৩২টি সবচেয়ে কমন শর্টকাটের ওপর ৬০ সেকেন্ডের লাইভ রিফ্লেক্স চ্যালেঞ্জ — লিখিত ও প্র্যাকটিক্যাল দুটোতেই দারুণ কাজে দেবে!</p>
            <button type="button" class="btn btn-primary" id="btnScStart" style="padding:12px 28px;font-size:15px;">🚀 Start 60s Shortcut Challenge →</button>
          </div>
        ` : `
          <div class="sc-prompt-card" id="scPromptCard">
            <span class="agency-sector-pill">${esc(tl.scCurrent.app)}</span>
            <div class="sc-task-title">${esc(tl.scCurrent.task)}</div>
            <div class="small muted" style="margin-top:6px;">সরাসরি কিবোর্ডে কম্বো চাপুন — অথবা নিচ থেকে ট্যাপ করুন:</div>
            <div class="sc-opt-grid">
              ${tl.scOptions.map(opt => `<button type="button" class="sc-opt-btn" data-sccombo="${esc(opt.combo)}"><kbd class="kbd-cap">${esc(opt.display)}</kbd></button>`).join('')}
            </div>
            <div id="scFeedback" class="small" style="min-height:22px;margin-top:10px;font-weight:700;"></div>
          </div>
        `}
      </div>

      <div class="card-panel bn-text" style="margin-top:14px;">
        <h4 style="margin:0 0 10px;color:var(--navy);">📋 সম্পূর্ণ শর্টকাট চিট শিট (${SHORTCUT_BANK.length}টি)</h4>
        <div class="sc-sheet-grid">
          ${SHORTCUT_BANK.map(s => `
            <div class="sc-sheet-item">
              <kbd class="kbd-cap">${esc(s.display)}</kbd>
              <div><strong>${esc(s.app)}</strong> — <span class="small muted">${esc(s.task)}</span></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    body.querySelector('#btnScStart')?.addEventListener('click', () => {
      tl.scRunning = true;
      tl.scScore = 0;
      tl.scCombo = 0;
      tl.scRemain = 60;
      pickNextShortcut();
      if (tl.scTimerId) clearInterval(tl.scTimerId);
      tl.scTimerId = setInterval(() => {
        tl.scRemain--;
        const t = el.querySelector('#scTimer');
        if (t) t.textContent = `${tl.scRemain}s`;
        if (tl.scRemain <= 0) {
          clearInterval(tl.scTimerId);
          tl.scTimerId = null;
          tl.scRunning = false;
          const st = loadStats();
          if (tl.scScore > st.bestShortcut) { st.bestShortcut = tl.scScore; saveStats(st); }
          window.BCSCloud?.awardXp?.(12, 'shortcut_game');
          toast(`🏆 সময় শেষ! আপনার স্কোর: ${tl.scScore} (Best: ${st.bestShortcut})`);
          renderShortcutGameTab(el);
        }
      }, 1000);
      renderShortcutGameTab(el);
    });

    if (tl.scRunning) {
      const handleAnswer = (combo) => {
        const ok = String(combo || '').toLowerCase() === String(tl.scCurrent.combo).toLowerCase();
        const fb = el.querySelector('#scFeedback');
        if (ok) {
          tl.scCombo++;
          tl.scScore += 10 + Math.min(20, tl.scCombo * 2);
          playKeySound(false);
          if (fb) fb.innerHTML = `<span style="color:#047857;">✅ দারুণ! +${10 + Math.min(20, tl.scCombo * 2)} pts</span>`;
        } else {
          tl.scCombo = 0;
          playKeySound(true);
          if (fb) fb.innerHTML = `<span style="color:#b91c1c;">❌ সঠিক: ${esc(tl.scCurrent.display)}</span>`;
        }
        setTimeout(() => {
          if (!tl.scRunning) return;
          pickNextShortcut();
          renderShortcutGameTab(el);
        }, 380);
      };

      body.querySelectorAll('[data-sccombo]').forEach(btn => {
        btn.addEventListener('click', () => handleAnswer(btn.dataset.sccombo));
      });

      tl.scKeyHandler = (e) => {
        const combo = eventToCombo(e);
        if (!combo) return;
        e.preventDefault();
        handleAnswer(combo);
      };
      window.addEventListener('keydown', tl.scKeyHandler);
    }
  }

  // ==================== TAB 3 & 4: MS OFFICE PRACTICAL ACADEMY ====================
  async function ensureCoursesLoaded() {
    if (tl.courses) return tl.courses;
    const res = await fetch(`./data/study/ms-office-courses.json?v=${ASSET_VER}`, { cache: 'no-cache' });
    tl.courses = await res.json();
    return tl.courses;
  }

  function renderOfficeCourse(el, trackKey) {
    const body = el.querySelector('#tlTabBody');
    if (!body || !tl.courses) return;
    const lessons = tl.courses[trackKey] || [];
    const doneCnt = lessons.filter(l => tl.officeDone.has(l.id)).length;
    const pct = lessons.length ? Math.round((doneCnt / lessons.length) * 100) : 0;
    const isExcel = trackKey === 'excel';

    body.innerHTML = `
      ${!isExcel ? `
        <div class="chip-group" style="margin-bottom:12px;">
          <button type="button" class="chip ${tl.activeOfficeTrack === 'word' ? 'active' : ''}" data-offtrack="word">📝 MS Word (15 লেসন)</button>
          <button type="button" class="chip ${tl.activeOfficeTrack === 'powerpoint' ? 'active' : ''}" data-offtrack="powerpoint">📽️ MS PowerPoint (10 লেসন)</button>
        </div>
      ` : ''}

      <div class="card-panel bn-text" style="margin-bottom:14px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <strong style="color:var(--navy);">${trackKey === 'excel' ? '📊 MS Excel Complete Course (৩০টি লেসন • ১৫টি লাইভ স্যান্ডবক্স)' : (trackKey === 'word' ? '📝 MS Word Complete Practical Course (১৫টি লেসন)' : '📽️ MS PowerPoint Practical Course (১০টি লেসন)')}</strong>
          <span class="pdf-ok-pill">✅ ${doneCnt} / ${lessons.length} সম্পন্ন (${pct}%)</span>
        </div>
        <div class="mistake-mastery-bar"><div class="mistake-mastery-fill" style="width:${Math.max(doneCnt > 0 ? 4 : 0, pct)}%;"></div></div>
      </div>

      <div class="office-lesson-list bn-text">
        ${lessons.map(ls => {
          const isDone = tl.officeDone.has(ls.id);
          const isOpen = tl.openLessonId === ls.id;
          const sb = ls.sandbox;
          const sbRes = tl.sandboxResults[ls.id];
          return `
            <article class="office-lesson-card ${isDone ? 'is-done' : ''} ${isOpen ? 'is-open' : ''}">
              <div class="office-lesson-head" data-ls-toggle="${ls.id}">
                <div class="row-gap" style="gap:10px;align-items:center;">
                  <span class="office-num-badge">${ls.num}</span>
                  <div>
                    <div class="office-lesson-title">${esc(ls.bnTitle || ls.title)}</div>
                    <div class="small muted">${esc(ls.module)} • ${esc(ls.title)}${sb ? ' • <strong style="color:var(--primary);">🧪 Live Sandbox</strong>' : ''}</div>
                  </div>
                </div>
                <div class="row-gap" style="gap:6px;">
                  <button type="button" class="btn btn-sm ${isDone ? 'btn-primary' : 'btn-outline'} btn-ls-done" data-lsdone="${ls.id}">${isDone ? '✓ সম্পন্ন' : '○ শেষ চিহ্নিত'}</button>
                  <span class="nav-group-chevron">${isOpen ? '▴' : '▾'}</span>
                </div>
              </div>

              ${isOpen ? `
                <div class="office-lesson-body">
                  <p style="margin:0 0 10px;">${esc(ls.summary)}</p>
                  ${ls.formula ? `<div class="office-formula-pill">📐 মূল ফর্মুলা: <code>${esc(ls.formula)}</code></div>` : ''}
                  <ul class="tb-bullets" style="margin:8px 0 10px;">
                    ${(ls.steps || []).map(st => `<li>${esc(st)}</li>`).join('')}
                  </ul>
                  ${(ls.shortcuts || []).length ? `
                    <div class="row-gap" style="flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                      ${ls.shortcuts.map(sc => `<span class="sc-mini-tag"><kbd class="kbd-cap">${esc(sc.key)}</kbd> ${esc(sc.desc)}</span>`).join('')}
                    </div>
                  ` : ''}
                  ${ls.examTip ? `<div class="info-callout small" style="margin-bottom:10px;">💡 <strong>পরীক্ষার টিপ:</strong> ${esc(ls.examTip)}</div>` : ''}

                  ${sb ? `
                    <div class="excel-sandbox-wrap" id="sb-${ls.id}">
                      <div class="excel-sb-head">
                        <strong>🧪 লাইভ Excel Formula Sandbox — নিজে লিখে পরীক্ষা করুন!</strong>
                        <span class="small muted">Target Cell: <strong>${esc(sb.targetCell)}</strong></span>
                      </div>
                      <p class="small" style="margin:4px 0 8px;">${esc(sb.prompt)}</p>
                      <div class="excel-fx-bar">
                        <span class="excel-fx-lbl">fx</span>
                        <input type="text" class="excel-fx-input" data-sbfx="${ls.id}" value="${esc(sbRes?.formula || '')}" placeholder="এখানে ফর্মুলা লিখুন (যেমন: ${esc(sb.sampleFormula)})" />
                        <button type="button" class="btn btn-primary btn-sm btn-sb-run" data-sbrun="${ls.id}">▶ Run</button>
                        <button type="button" class="btn btn-outline btn-sm btn-sb-hint" data-sbhint="${ls.id}">💡 Hint</button>
                      </div>
                      <div class="table-scroll">
                        <table class="excel-grid-table">
                          <thead>
                            <tr><th>#</th>${sb.cols.map(c => `<th>${c}</th>`).join('')}</tr>
                          </thead>
                          <tbody>
                            ${sb.rows.map((r, rIdx) => `
                              <tr>
                                <td class="xl-rownum">${rIdx + 1}</td>
                                ${r.map((cell, cIdx) => {
                                  const ref = `${sb.cols[cIdx]}${rIdx + 1}`;
                                  const isTgt = ref === sb.targetCell;
                                  const displayVal = isTgt && sbRes?.ok ? sbRes.value : cell;
                                  return `<td class="${isTgt ? 'xl-target-cell' : ''}">${esc(displayVal)}</td>`;
                                }).join('')}
                              </tr>
                            `).join('')}
                          </tbody>
                        </table>
                      </div>
                      ${sbRes ? `<div class="excel-sb-result ${sbRes.match ? 'is-pass' : 'is-err'}">${esc(sbRes.msg)}</div>` : ''}
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-offtrack]').forEach(b => {
      b.addEventListener('click', () => {
        tl.activeOfficeTrack = b.dataset.offtrack;
        tl.openLessonId = null;
        renderOfficeCourse(el, tl.activeOfficeTrack);
      });
    });
    body.querySelectorAll('[data-ls-toggle]').forEach(hdr => {
      hdr.addEventListener('click', (e) => {
        if (e.target.closest('.btn-ls-done')) return;
        const id = hdr.dataset.lsToggle;
        tl.openLessonId = tl.openLessonId === id ? null : id;
        renderOfficeCourse(el, trackKey);
      });
    });
    body.querySelectorAll('[data-lsdone]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.lsdone;
        if (tl.officeDone.has(id)) tl.officeDone.delete(id);
        else { tl.officeDone.add(id); window.BCSCloud?.awardXp?.(5, 'office_lesson'); }
        saveOfficeDone(tl.officeDone);
        renderOfficeCourse(el, trackKey);
      });
    });
    body.querySelectorAll('.btn-sb-hint').forEach(btn => {
      btn.addEventListener('click', () => {
        const ls = lessons.find(x => x.id === btn.dataset.sbhint);
        const inp = body.querySelector(`[data-sbfx="${btn.dataset.sbhint}"]`);
        if (ls?.sandbox && inp) {
          inp.value = ls.sandbox.sampleFormula;
          inp.focus();
          toast('💡 উদাহরণ ফর্মুলা বসিয়ে দেওয়া হলো — এবার ▶ Run চাপুন!');
        }
      });
    });
    const runSandbox = (id) => {
      const ls = lessons.find(x => x.id === id);
      if (!ls?.sandbox) return;
      const formula = body.querySelector(`[data-sbfx="${id}"]`)?.value.trim() || '';
      const res = evaluateExcelFormula(formula, ls.sandbox.rows);
      if (!res.ok) {
        tl.sandboxResults[id] = { formula, ok: false, match: false, msg: `⚠️ ${res.error}` };
      } else {
        const exp = ls.sandbox.expectedValue;
        const match = typeof exp === 'number'
          ? Math.abs(Number(res.value) - exp) < 0.01
          : String(res.value).trim().toLowerCase() === String(exp).trim().toLowerCase();
        if (match) {
          tl.officeDone.add(id);
          saveOfficeDone(tl.officeDone);
          window.BCSCloud?.awardXp?.(10, 'excel_sandbox');
          tl.sandboxResults[id] = { formula, ok: true, match: true, value: res.value, msg: `✅ একদম সঠিক! ফলাফল: ${res.value} (Expected: ${exp}) • +10 XP!` };
        } else {
          tl.sandboxResults[id] = { formula, ok: true, match: false, value: res.value, msg: `🔎 আপনার ফলাফল এসেছে: "${res.value}" (প্রত্যাশিত: "${exp}") — Hint দেখে আরেকবার চেষ্টা করুন!` };
        }
      }
      renderOfficeCourse(el, trackKey);
    };
    body.querySelectorAll('.btn-sb-run').forEach(btn => btn.addEventListener('click', () => runSandbox(btn.dataset.sbrun)));
    body.querySelectorAll('[data-sbfx]').forEach(inp => inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); runSandbox(inp.dataset.sbfx); }
    }));
  }

  // ==================== MAIN WORKSPACE RENDER ====================
  async function render() {
    const el = document.getElementById('typingOfficeContainer');
    if (!el) return;
    cleanupTimersAndListeners();
    const s = loadStats();

    el.innerHTML = `
      <div class="hero-banner bn-text" style="margin-bottom:16px;">
        <div class="row-gap" style="justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="growth-banner-pill">⌨️ Phase 5 • Keyboard-First Practical Academy</span>
            <h2 style="margin:6px 0 4px;">Live Typing Lab (EN / Avro / Bijoy) &amp; MS Office</h2>
            <p style="margin:0;">কোনো সফটওয়্যার ইনস্টল ছাড়াই সরাসরি কিবোর্ডে <strong>English, বাংলা অভ্র ও বিজয় ক্লাসিক</strong> টাইপিং + <strong>Visual Keyboard</strong> + <strong>৬০ সেকেন্ড Shortcut Game</strong> + <strong>Excel ৩০ লেসন (লাইভ ফর্মুলা স্যান্ডবক্স)</strong> + <strong>Word ও PowerPoint!</strong></p>
          </div>
          <div class="mistake-hero-stat">
            <span>সেরা গতি</span>
            <strong>${Math.max(s.bestEn, s.bestAvro, s.bestBijoy)} WPM</strong>
          </div>
        </div>
      </div>

      <div class="study-tabs" style="margin-bottom:14px;">
        <button type="button" class="study-tab ${tl.activeTab === 'typing' ? 'active' : ''}" data-tltab="typing">⌨️ Live Typing Lab</button>
        <button type="button" class="study-tab ${tl.activeTab === 'shortcuts' ? 'active' : ''}" data-tltab="shortcuts">🎮 Shortcut Game (60s)</button>
        <button type="button" class="study-tab ${tl.activeTab === 'excel' ? 'active' : ''}" data-tltab="excel">📊 MS Excel (30 লেসন)</button>
        <button type="button" class="study-tab ${tl.activeTab === 'word-ppt' ? 'active' : ''}" data-tltab="word-ppt">📝 Word &amp; PowerPoint (25)</button>
      </div>

      <div id="tlTabBody"></div>
    `;

    el.querySelectorAll('[data-tltab]').forEach(btn => {
      btn.addEventListener('click', () => {
        cleanupTimersAndListeners();
        tl.scRunning = false;
        tl.activeTab = btn.dataset.tltab;
        tl.openLessonId = null;
        render();
      });
    });

    if (tl.activeTab === 'typing') {
      renderTypingTab(el);
    } else if (tl.activeTab === 'shortcuts') {
      renderShortcutGameTab(el);
    } else {
      const body = el.querySelector('#tlTabBody');
      if (!tl.courses && body) {
        body.innerHTML = `<div class="pro-loader-box bn-text"><span class="pro-spinner"></span><span>📚 MS Office Practical Course লোড হচ্ছে...</span></div>`;
      }
      await ensureCoursesLoaded();
      renderOfficeCourse(el, tl.activeTab === 'excel' ? 'excel' : tl.activeOfficeTrack);
    }
  }

  function restoreFromHistory() {
    cleanupTimersAndListeners();
    tl.scRunning = false;
    render();
  }

  window.TypingOfficeLab = {
    render,
    restoreFromHistory,
    getTypingSummary,
    cleanup: cleanupTimersAndListeners,
    _test: { avroConvertWord, avroConvertSentence, evaluateExcelFormula }
  };
})();
