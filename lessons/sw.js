// Lessons Learnt service worker: makes the app work offline, including the built-in slide template.
// On every release, change CACHE (e.g. "lessons-v1.0.1") so installed apps pick up the new files.
const CACHE = "lessons-v1.0.0";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "vendor/xlsx.full.min.js",
  "vendor/jszip.min.js",
  "vendor/manrope-latin-wght-normal.woff2",
  "template/lessons-learnt-template.pptx",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Only clear this app's own old caches: Reliability + may share the same site and keeps its own.
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("lessons-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// App files: serve from cache, refresh in the background (stale-while-revalidate).
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => cached || (req.mode === "navigate" ? cache.match("index.html") : undefined));
    return cached || network;
  }));
});
