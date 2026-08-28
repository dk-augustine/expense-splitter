/* TripSplit service worker — offline caching.
   Bump CACHE when files change so users get the update. */
const CACHE = "tripsplit-v03";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon-180.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first for the HTML (so updates show up), cache-first for the rest.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Never cache cross-origin calls (e.g. live FX rates) — always go to network.
  if (new URL(req.url).origin !== self.location.origin) return;
  const isHTML = req.mode === "navigate" || req.destination === "document";
  if (isHTML) {
    e.respondWith(
      fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return r;
      }).catch(() => caches.match(req).then((m) => m || caches.match("./index.html")))
    );
  } else {
    e.respondWith(
      caches.match(req).then((m) => m || fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return r;
      }).catch(() => m))
    );
  }
});
