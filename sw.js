const CACHE_NAME = 'stack-base-hub-v27';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './css/styles.css',
  './js/app.js',
  './js/pwa.js',
  './js/tools-data.js',
  './js/i18n.js',
  './js/locales/zh-cn.js',
  './js/locales/ja.js',
  './js/locales/ko.js',
  './js/locales/vi.js',
  './js/locales/th.js',
  './js/locales/id.js',
  './js/storage.js',
  './js/search.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './assets/tools/accounting_hr_forms.png',
  './assets/tools/blankflow.png',
  './assets/tools/bookmark-audit-studio.svg',
  './assets/tools/clean_url_extension.png',
  './assets/tools/CookieManager.png',
  './assets/tools/image_palette_studio.png',
  './assets/tools/image-merger.png',
  './assets/tools/landlord-billing-manager.png',
  './assets/tools/parchment.png',
  './assets/tools/pdf-batch-unlocker.png',
  './assets/tools/qrforge.png',
  './assets/tools/stm-cycle-calculator.png',
  './assets/tools/switch-image.png',
  './assets/tools/Tarot.png',
  './assets/tools/TextView.svg',
  './assets/tools/TWD-RatePulse.png',
  './assets/tools/what-to-eat.png',
  './assets/tools/wifi_qr_code_generator.svg',
  './assets/tools/english_case_converter.ico',
  './assets/tools/paperscale.svg',
  './assets/tools/line-msg-width-sim.svg',
  './assets/tools/date-calculator.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML navigations so catalog updates appear right away when online
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./offline.html')))
    );
    return;
  }

  // Stale-while-revalidate for static assets
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
