// অধ্যবসায় Service Worker — Network-First with Offline Cache Fallback (100% Free PWA)
const CACHE_NAME = 'oddhoboshay-cache-20261229v70';

const CORE_SHELL = [
  './',
  './index.html',
  './styles.css?v=20261229v69',
  './ui-pro.css?v=20261229v70',
  './app.js?v=20261229v69',
  './sections.js?v=20261229v70',
  './eee-diagrams.js?v=20261229v69',
  './math-render.js?v=20261229v69',
  './cloud-platform.js?v=20261229v70',
  './study-hub.js?v=20261229v69',
  './smart-search.js?v=20261229v69',
  './study-tools.js?v=20261229v69',
  './study-highlighter.js?v=20261229v69',
  './audio-player.js?v=20261229v69',
  './flashcards.js?v=20261229v69',
  './career-viva-written.js?v=20261229v69',
  './higher-study.js?v=20261229v69',
  './exam-archive.js?v=20261229v69',
  './pdf-vault.js?v=20261229v69',
  './typing-office-lab.js?v=20261229v69',
  './ielts-hub.js?v=20261229v69',
  './icons.js?v=20261229v69',
  './manifest.webmanifest',
  './icons/icon.svg?v=2',
  './icons/icon-192.png?v=2',
  './data/manifest.json?v=20261229v69',
  './data/blueprint.json?v=20261229v69',
  './data/dictionary.json?v=20261229v69',
  './data/spelling.json?v=20261229v69',
  './data/current-affairs.json?v=20261229v69',
  './data/study/catalog.json?v=20261229v69',
  './data/study/banks-index.json?v=20261229v69',
  './data/higher-study/index.json?v=20261229v69'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_SHELL.map((url) => cache.add(url).catch(() => null))
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('oddhoboshay-cache-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  // Pass through Supabase & live third-party APIs (never cache auth/user data!)
  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('dictionaryapi.dev') ||
    url.hostname.includes('datamuse.com') ||
    url.hostname.includes('translate.googleapis.com') ||
    url.hostname.includes('generativelanguage.googleapis.com')
  ) {
    return;
  }

  // Stale-while-revalidate for Google Fonts
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        const netPromise = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || netPromise;
      })
    );
    return;
  }

  // Study datasets & icons only change with a release (?v= bump): Cache-First.
  // News and other daily data change under the same ?v=, so they stay Network-First below.
  if (
    url.origin === self.location.origin &&
    ((/\/data\/(study|higher-study)\//.test(url.pathname) && url.searchParams.has('v')) || url.pathname.includes('/icons/'))
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const netRes = await fetch(req);
        if (netRes && netRes.ok) cache.put(req, netRes.clone()).catch(() => {});
        return netRes;
      })
    );
    return;
  }

  // Same-origin HTML/JS/CSS & unversioned assets: Network-First with Offline Cache Fallback
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, clone).catch(() => {});
          });
        }
        return res;
      }).catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: req.mode === 'navigate' });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          return (await caches.match('./index.html')) || caches.match('./');
        }
        // Fallback ignoring query string (?v=...) if offline
        return caches.match(req.url.split('?')[0]);
      })
    );
  }
});
