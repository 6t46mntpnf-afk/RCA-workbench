// Reliability + service worker: makes the app work offline.
// On every release, change CACHE (e.g. "rca-v1.1.0") so installed apps pick up the new files.
const CACHE = "rca-v2.5.0";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "vendor/xlsx.full.min.js",
  "vendor/jszip.min.js",
  "vendor/manrope-latin-wght-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    // only this app's own old caches: the Lessons Learnt app (lessons/) shares this site and keeps its own
    .then(keys => Promise.all(keys.filter(k => k.startsWith("rca-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// App files: serve from cache, refresh in the background (stale-while-revalidate).
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  if (!sameOrigin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: sameOrigin });
    const network = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    }).catch(() => cached || (req.mode === "navigate" ? cache.match("index.html") : undefined));
    return cached || network;
  }));
});
