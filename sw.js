/* Habeh service worker. The version and precache list are filled in by scripts/build-sw.mjs after `next build`. */
const VERSION = "39a402396ddb";
const PRECACHE = ["_next/static/ElHkxnl-5bF8L1bQW-c4i/_buildManifest.js","_next/static/ElHkxnl-5bF8L1bQW-c4i/_ssgManifest.js","_next/static/chunks/255-0e5ac6cd71b0e266.js","_next/static/chunks/4bd1b696-c023c6e3521b1417.js","_next/static/chunks/app/_not-found/page-47a8d190e0e99109.js","_next/static/chunks/app/layout-c84f981edc39c263.js","_next/static/chunks/app/page-915d2c0a75333125.js","_next/static/chunks/framework-28b60818f5cffd83.js","_next/static/chunks/main-app-75b6994611b8217f.js","_next/static/chunks/main-d91ebdeb61984fcd.js","_next/static/chunks/pages/_app-7d307437aca18ad4.js","_next/static/chunks/pages/_error-cb2a52f75f2162e2.js","_next/static/chunks/polyfills-42372ed130431b0a.js","_next/static/chunks/webpack-4a462cecab786e93.js","_next/static/css/901018a87e671260.css","_next/static/media/vazirmatn-arabic-wght-normal.365bfb12.woff2","_next/static/media/vazirmatn-latin-ext-wght-normal.8b225445.woff2","_next/static/media/vazirmatn-latin-wght-normal.82cf3693.woff2","assets/accessories/bandana.png","assets/accessories/beanie.png","assets/accessories/beret.png","assets/accessories/book.png","assets/accessories/boots_black.png","assets/accessories/boots_brown.png","assets/accessories/boots_rain.png","assets/accessories/bouquet.png","assets/accessories/bowtie.png","assets/accessories/bucket.png","assets/accessories/cape.png","assets/accessories/clay_ball.png","assets/accessories/clay_pot.png","assets/accessories/coffee.png","assets/accessories/loafers.png","assets/accessories/magnifier.png","assets/accessories/mittens.png","assets/accessories/palette.png","assets/accessories/pomegranate.png","assets/accessories/raincoat.png","assets/accessories/raincoat_coat.png","assets/accessories/sabzeh.png","assets/accessories/scarf_cream.png","assets/accessories/scarf_knit.png","assets/accessories/scarf_knit_back.png","assets/accessories/scarf_knit_front.png","assets/accessories/scarf_striped.png","assets/accessories/shears.png","assets/accessories/slippers.png","assets/accessories/sneakers.png","assets/accessories/tea.png","assets/accessories/tote_flowers.png","assets/accessories/tote_logo.png","assets/accessories/tote_plain.png","assets/accessories/tote_vespa.png","assets/accessories/umbrella.png","assets/accessories/vest.png","assets/accessories/whisk.png","assets/accessories/yoga_band.png","assets/accessories/yoga_band_back.png","assets/accessories/yoga_band_front.png","assets/accessories/yoga_mat.png","assets/bodies/anger.png","assets/bodies/calm.png","assets/bodies/calm_hat.png","assets/bodies/curious.png","assets/bodies/curious_hat.png","assets/bodies/fear.png","assets/bodies/fear_hat.png","assets/bodies/joy.png","assets/bodies/sad.png","assets/characters/anger.webp","assets/characters/anger_head.webp","assets/characters/anger_pose.webp","assets/characters/calm.webp","assets/characters/calm_head.webp","assets/characters/calm_pose.webp","assets/characters/curious.webp","assets/characters/curious_head.webp","assets/characters/curious_pose.webp","assets/characters/fear.webp","assets/characters/fear_head.webp","assets/characters/fear_pose.webp","assets/characters/group.webp","assets/characters/joy.webp","assets/characters/joy_head.webp","assets/characters/joy_pose.webp","assets/characters/sad.webp","assets/characters/sad_head.webp","assets/characters/sad_pose.webp","data/places.json","favicon.png","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","./","manifest.webmanifest"];
const CACHE = "habeh-" + VERSION;
const SCOPE = self.registration.scope; // ends with "/"

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((p) => new URL(p, SCOPE).href))).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("habeh-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // weather APIs etc. go straight to network

  // Pages: network first, fall back to cached shell (offline support)
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match(SCOPE))),
    );
    return;
  }

  // Static files: cache first
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
