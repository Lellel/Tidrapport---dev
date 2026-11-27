// SERVICE WORKER DEV v4.7.1
// Appens filer visas direkt från telefonen (snabb start, fungerar utan täckning).
// Ny version: höj CACHE_NAME → telefonen hämtar allt nytt i bakgrunden och appen
// visar "Ny version – tryck för att uppdatera". Deploy-workflowen höjer den automatiskt i prod.
const CACHE_NAME = 'lpv-dev-v4.7.1-b142';
const RUNTIME_CACHE = 'lpv-runtime';   // CDN-bibliotek och Drive-bilder
const TILE_CACHE = 'lpv-tiles';        // kartbitar för Snöjour
const MAX_TILES = 1500;
const MAX_RUNTIME = 200;

// Bibliotek från andra sajter som behövs utan täckning (kartan i Snöjour, QR i admin)
const RUNTIME_PRECACHE = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './startspalt.js',
  './snolage.js',
  './driftstopp.js',
  './driftstopp.css',
  './config.js',
  './knappar.js',
  './inloggning.js',
  './sasong.js',
  './avatar_onboarding.js',
  './install.js',
  './stalltvatt.js',
  './egenkontroll.js',
  './manifest.json',
  './icon.png',
  './sms.html',
  './sno.js',
  './snopriser.js',
  './snojour.html',
  './snozoner.html',
  './snohinder.html',
  './vader.html',
  './vader.js',
  './theme.css',
  './theme.js',
  './appikoner.js',
  './ikoner.html',
  './widget.html',
  './widget-scriptable.js',
  './planering.html',
  './guide.html',
  './moduler.html',
  './moduler.js',
  './nyheter.js',
  './snoregister.html',
  './offerter.html',
  './ekonomi.html',
  './minapass.html',
  './personal.html',
  './ue.html',
  './kravkoll.js',
  './ue-uppslag.js',
  './linjer.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(Promise.all([
    caches.open(CACHE_NAME).then((cache) =>
      // cache: 'reload' = förbi webbläsarens HTTP-cache så att vi verkligen får nya filer
      Promise.all(APP_SHELL.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null)))
    ),
    caches.open(RUNTIME_CACHE).then((cache) =>
      Promise.all(RUNTIME_PRECACHE.map((url) => cache.match(url).then((hit) => hit || cache.add(url)).catch(() => null)))
    )
  ]));
});

self.addEventListener('activate', (event) => {
  const keep = [CACHE_NAME, RUNTIME_CACHE, TILE_CACHE];
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Appen ber om att byta till den nya versionen när användaren tryckt på uppdatera-rutan
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

async function trimCache(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

async function cacheFirst(request, cacheName, max) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    const cache = await caches.open(cacheName);
    cache.put(request, response.clone()).then(() => trimCache(cacheName, max));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Backend (Apps Script) och allt som inte är GET går alltid direkt till nätet
  if (request.method !== 'GET' || url.hostname.includes('script.google.com') || url.hostname.includes('script.googleusercontent.com')) return;

  // Sidor: nätet först (så att en ny version syns direkt), sparad version om nätet saknas eller är för långsamt (4 s)
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const key = new Request(url.origin + url.pathname); // utan ?user=&key=
      try {
        const res = await Promise.race([fetch(request), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 4000))]);
        if (res && res.ok) cache.put(key, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        return (await caches.match(key, { ignoreSearch: true })) || (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // Appens egna filer: nätet först (samma som sidorna), sparad version utan nät (3 s).
  // Förut kom filerna ur cachen medan sidan kom från nätet – en ny sida med ett gammalt skript kunde krascha (2026-11-05).
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const key = new Request(url.origin + url.pathname);
      try {
        const res = await Promise.race([fetch(request), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 3000))]);
        if (res && res.ok) cache.put(key, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        return (await caches.match(key, { ignoreSearch: true })) || (await caches.match(request, { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }

  // Kartbitar: sparas så att kartan fungerar utan täckning
  if (url.hostname === 'server.arcgisonline.com' || url.hostname === 'tile.openstreetmap.org') {
    event.respondWith(cacheFirst(request, TILE_CACHE, MAX_TILES).catch(() => new Response('', { status: 504 })));
    return;
  }

  // Versionslåsta bibliotek (Leaflet, QR) och Drive-bilder
  if (['unpkg.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'drive.google.com'].includes(url.hostname)) {
    event.respondWith(cacheFirst(request, RUNTIME_CACHE, MAX_RUNTIME).catch(() => fetch(request)));
  }
});
