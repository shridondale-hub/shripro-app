/* SHRIPRO TRADERS Service Worker — fast app shell & offline caching */
const CACHE = "shripro-app-v21";
const CORE = [
  "./",
  "./index.html",
  "./products.html",
  "./why.html",
  "./contact.html",
  "./manifest.json",
  "./assets/style.css?v=21",
  "./assets/site.js?v=21",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./uploads/84214e8730df4377.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Never cache admin panel
  if (url.pathname.includes("/admin/")) return;

  // Network-first for API & HTML so updates appear immediately
  if (url.pathname.endsWith("api.php") || req.headers.get("accept")?.includes("text/html")) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first for static assets & images
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
