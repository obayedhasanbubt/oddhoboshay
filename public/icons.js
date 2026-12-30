// Shows emoji as SVG line icons, including those rendered later by other scripts
// or coming from study data. The emoji characters stay in the DOM (hidden), so
// textContent, search, audio and highlighting behave as before.
(function () {
  // 24x24 stroke paths
  const PATHS = {
    check: 'M5 12l5 5 9-10',
    checkCircle: 'M12 3a9 9 0 1 0 .01 0zM8 12l3 3 5-6',
    x: 'M6 6l12 12M18 6L6 18',
    xCircle: 'M12 3a9 9 0 1 0 .01 0zM9 9l6 6M15 9l-6 6',
    dot: 'M12 7a5 5 0 1 0 .01 0z',
    bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
    book: 'M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5zM12 6v14',
    columns: 'M3 9l9-5 9 5zM5 12v6M10 12v6M14 12v6M19 12v6M3 21h18',
    clock: 'M12 5a8 8 0 1 0 .01 0zM12 9v4l3 2M9 2h6',
    target: 'M12 3a9 9 0 1 0 .01 0zM12 7a5 5 0 1 0 .01 0zM12 11a1 1 0 1 0 .01 0z',
    trophy: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 4 5M17 6h3c0 3-1 5-4 5M12 14v4M8 21h8',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c.7.6 1 1.2 1 2h4c0-.8.3-1.4 1-2a6 6 0 0 0-3-11z',
    spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
    pen: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
    lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
    chart: 'M4 20h16M7 17v-5M12 17V5M17 17V9',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    flame: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 2 3 2 3 2-2 2-5 2-8z',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
    calendar: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',
    flag: 'M5 21V4M5 4h13l-2.5 4L18 12H5',
    monitor: 'M3 4h18v12H3zM9 21h6M12 16v5',
    scale: 'M12 3v18M7 21h10M4 7h16M4 7l-2 6h5zM20 7l-3 6h5z',
    rocket: 'M12 15l-3-3c2-6 6-9 11-9 0 5-3 9-9 11zM9 12H5l3-4h4M12 15v4l4-3v-4M5 16c-2 1-2 5-2 5s4 0 5-2',
    globe: 'M12 3a9 9 0 1 0 .01 0zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    volume: 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
    mute: 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6',
    ruler: 'M4 20V4l16 16zM8 16v-4l4 4z',
    headphones: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z',
    skip: 'M5 5l10 7-10 7zM19 5v14',
    prev: 'M19 5L9 12l10 7zM5 5v14',
    play: 'M7 5l11 7-11 7z',
    pause: 'M8 5v14M16 5v14',
    stop: 'M6 6h12v12H6z',
    cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6',
    eye: 'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 .01 0z',
    eyeOff: 'M4 4l16 16M10 6c6-1 10 3 12 6l-3 3.5M6 7.5C4 9 3 10.5 2 12c3 5 7 8 12 6.5',
    shield: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.500-8-9V6z',
    gear: 'M12 9a3 3 0 1 0 .01 0zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
    calc: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
    bank: 'M3 10l9-6 9 6M5 10v9M19 10v9M9 13v6M15 13v6M3 21h18',
    flask: 'M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.400-2L14 9V3M7.5 15h9',
    map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
    leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l8-8',
    pin: 'M9 3h6l-1 6 4 4H6l4-4zM12 13v8',
    alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
    search: 'M11 4a7 7 0 1 0 .01 0zM16 16l5 5',
    trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
    mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
    refresh: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
    shuffle: 'M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3',
    dice: 'M4 4h16v16H4zM8 8h.01M16 16h.01M12 12h.01M16 8h.01M8 16h.01',
    help: 'M12 3a9 9 0 1 0 .01 0zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.8.4-1 1-1 1.700M12 17h.01',
    save: 'M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7',
    user: 'M12 4a4 4 0 1 0 .01 0zM4 21a8 8 0 0 1 16 0',
    users: 'M9 4a4 4 0 1 0 .01 0zM2 21a7 7 0 0 1 14 0M16 5a4 4 0 0 1 0 7M22 21a7 7 0 0 0-5-6.500',
    printer: 'M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z',
    megaphone: 'M3 10v4h4l9 5V5l-9 5zM19 9a4 4 0 0 1 0 6',
    crown: 'M4 18h16M4 18L3 7l5 4 4-6 4 6 5-4-1 11z',
    keyboard: 'M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10',
    archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
    bookmark: 'M6 3h12v18l-6-4-6 4z',
    medal: 'M12 9a6 6 0 1 0 .01 0zM8 3l3 6M16 3l-3 6M12 13v4',
    cards: 'M3 7h14v13H3zM7 4h14v12',
    briefcase: 'M3 7h18v13H3zM9 7V4h6v3M3 13h18',
    gem: 'M6 4h12l4 6-10 11L2 10zM2 10h20',
    download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
    upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
    key: 'M8 11a4 4 0 1 0 .01 0zM11 13l9-8M17 8l3 3M14 10l2 2',
    cloud: 'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11.500 2A4 4 0 0 1 18 18z',
    ban: 'M12 3a9 9 0 1 0 .01 0zM6 6l12 12',
    info: 'M12 3a9 9 0 1 0 .01 0zM12 11v6M12 7.500h.01',
    news: 'M3 4h18v16H3zM7 8h10M7 12h4M7 16h4M14 12h3v4h-3z',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    building: 'M5 21V3h10v18M15 9h4v12M3 21h18M8 7h.01M12 7h.01M8 11h.01M12 11h.01M8 15h.01M12 15h.01',
    exit: 'M9 4H5v16h4M15 8l4 4-4 4M19 12H9',
    chat: 'M4 4h16v12H9l-5 4z',
    pointer: 'M12 4v16M6 10l6-6 6 6',
    phone: 'M7 2h10v20H7zM11 18h2',
    install: 'M7 2h10v20H7zM12 7v7M9 11l3 3 3-3',
    palette: 'M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.500-2.200-.6-1.500.200-2.800 1.800-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 12h.01M9.500 7.500h.01M14.500 7.500h.01',
    moon: 'M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z',
    sun: 'M12 8a4 4 0 1 0 .01 0zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',
    wave: 'M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0',
    wrench: 'M14.500 6a4 4 0 0 1 5-2l-3 3 .500 2.500 2.500.500 3-3a4 4 0 0 1-6 5L8 20.500a2 2 0 0 1-3-3L13.500 9z',
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    money: 'M3 6h18v12H3zM12 9a3 3 0 1 0 .01 0z',
    cup: 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 2v3M12 2v3',
    mail: 'M3 5h18v14H3zM3 7l9 7 9-7',
    plus: 'M12 5v14M5 12h14',
    puzzle: 'M5 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H5v-4a2 2 0 1 0 0-4z',
    plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    antenna: 'M12 10a2 2 0 1 0 .01 0zM12 14v7M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10'
  };

  const MAP = {
    check: '✔☑', checkCircle: '✅', x: '✕✖', xCircle: '❌', bolt: '⚡', book: '📖📘📚📕📗📙', columns: '🏛', clock: '⏱⏰🕒⏳', target: '🎯',
    trophy: '🏆', bulb: '💡🧠', spark: '✨🎉💯🌟🌅', pen: '📝✍✏', lock: '🔒🔐', chart: '📊', trend: '📈', flame: '🔥', file: '📄📜📋🧾📭',
    calendar: '📅', monitor: '💻🖥📽', scale: '⚖', rocket: '🚀', globe: '🌍🌐🗼', volume: '🔊', mute: '🔇🔕', ruler: '📐', headphones: '🎧',
    skip: '⏭', prev: '⏮', play: '▶', pause: '⏸', stop: '⏹', cap: '🎓🏫', eye: '👁', eyeOff: '🙈', shield: '🛡⛔', gear: '⚙🎛', calc: '🧮',
    bank: '🏦🏢', flask: '🔬🧪⚗', map: '🗺📍🧭', leaf: '🌱🌿🌾', pin: '📌', alert: '⚠', search: '🕵🔍🔎', trash: '🗑', star: '⭐★',
    mic: '🎤🎙🗣', flag: '🚩🏁', refresh: '🔁🔄↻', shuffle: '🔀', dice: '🎲', help: '🤔❓😅', save: '💾', user: '👤👋😎', users: '👥🤝👔👗',
    printer: '🖨', megaphone: '📢', crown: '👑', keyboard: '⌨🎹🔤', archive: '🗂🗄🗒', bookmark: '🔖🏷', medal: '🎖🏅🥇🥈🥉',
    cards: '🃏🎮🎭', briefcase: '💼', gem: '💎', download: '⬇', upload: '⬆📤', key: '🔑', cloud: '☁🧊', ban: '🚫', info: 'ℹ', news: '📰🗞',
    bell: '🔔', exit: '🚪', chat: '💬', pointer: '👆', phone: '📱', install: '📲', palette: '🎨🖍', moon: '🌙', sun: '☀', wave: '🌊',
    wrench: '🛠🏗', home: '🏠', money: '💰💵💳', cup: '☕🍅', mail: '📧', plus: '➕', puzzle: '🧩', plug: '🔌', antenna: '📡♾',
    dot: '🟢🟡🔴🔵🩷🧘🪜🦅🏙🏭🛢⛽🚓🚆✈⚓☐'
  };
  const TONE = { '✅': 'ok', '❌': 'bad', '⚠': 'warn', '🟢': 'ok', '🟡': 'warn', '🔴': 'bad', '🔵': 'info', '🩷': 'pink' };
  const FILLED = new Set(['🟢', '🟡', '🔴', '🔵', '🩷']);

  const NAME = new Map();
  Object.entries(MAP).forEach(([name, chars]) => Array.from(chars).forEach(c => NAME.set(c, name)));

  const EMOJI = /\p{RI}{2}|(?:\p{Extended_Pictographic}|[✕✖↻★☐])[️\p{Emoji_Modifier}]*(?:‍\p{Extended_Pictographic}️?)*/gu;
  // Elements that cannot hold markup, or already draw their own icon with CSS
  const SKIP = 'script,style,textarea,select,option,input,svg,x-i,[contenteditable="true"],.nav-item > span:first-child,.nav-group-title > span:first-child,.mbn-icon,#btnThemeToggle,#btnZenMode';
  const SVG = 'http://www.w3.org/2000/svg';

  function iconFor(emoji) {
    const base = Array.from(emoji)[0];
    const flag = /\p{RI}{2}/u.test(emoji);
    const name = flag ? 'flag' : NAME.get(base);
    if (!name) return null;

    const el = document.createElement('x-i');
    if (TONE[base]) el.dataset.tone = TONE[base];
    const text = document.createElement('x-t');
    text.textContent = emoji;
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    if (FILLED.has(base)) svg.setAttribute('data-filled', '');
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', PATHS[name]);
    svg.appendChild(path);
    el.append(text, svg);
    return el;
  }

  function convert(node) {
    const parent = node.parentElement;
    const value = node.nodeValue;
    if (!parent || !value || parent.closest(SKIP)) return;

    const frag = document.createDocumentFragment();
    let last = 0;
    for (const match of value.matchAll(EMOJI)) {
      const icon = iconFor(match[0]);
      if (!icon) continue;
      if (match.index > last) frag.append(value.slice(last, match.index));
      frag.append(icon);
      last = match.index + match[0].length;
    }
    if (!last) return;
    if (last < value.length) frag.append(value.slice(last));

    // Keep icon + words together as one item inside flex / grid containers
    if (/flex|grid/.test(getComputedStyle(parent).display)) {
      const wrap = document.createElement('x-w');
      wrap.append(frag);
      node.replaceWith(wrap);
    } else {
      node.replaceWith(frag);
    }
  }

  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) return convert(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(convert);
  }

  scan(document.body);
  new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'characterData') convert(r.target);
      else r.addedNodes.forEach(scan);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
