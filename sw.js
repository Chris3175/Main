/* Service Worker — macht die App offline nutzbar.
   Beim Aendern der App die CACHE-Version erhoehen (v1 -> v2 ...),
   damit Geraete die neue Fassung laden. */
const CACHE = "usa-rechner-v2";
const ASSETS = [
  "./index.html",
  "./einheiten.html",
  "./reisekosten.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

// Beim Installieren alle App-Dateien in den Cache legen
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

// Alte Caches aufraeumen
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Cache zuerst, sonst Netz (und Antwort nachtraeglich cachen)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
