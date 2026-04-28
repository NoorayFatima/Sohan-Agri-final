// ═══════════════════════════════════════════
//  sw.js — Sohan-Agri Service Worker
//  PWA offline support for Mandi Live + app
//
//  INSTALL: Add to base.html <head>:
//    <script>
//      if ('serviceWorker' in navigator) {
//        navigator.serviceWorker.register('/sw.js');
//      }
//    </script>
// ═══════════════════════════════════════════

const CACHE_NAME    = "sohan-agri-v2";
const API_CACHE     = "sohan-agri-api-v2";

// Static assets to cache on install (app shell)
const STATIC_ASSETS = [
  "/",
  "/diagnose",
  "/calculator",
  "/mandi",
  "/intelligence",
  "/static/js/diagnose.js",
  "/static/js/knowledge_base.js",
  "/static/js/pesticide_calc.js",
  "/static/js/mandi_live.js",
  "/static/data/disease-data.json",
  "/static/icons/icon-192.png",
  "/static/icons/icon-192x192.png",
  "/static/icons/icon-512.png",
  "/static/icons/icon-512x512.png",
  "/manifest.json",
];

// ── INSTALL ──────────────────────────────────
// Cache the app shell on first load
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// ── ACTIVATE ─────────────────────────────────
// Remove old caches from previous versions
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== API_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH ─────────────────────────────────────
// Strategy depends on request type:
//   API calls   → Network first, fall back to cache
//   HTML pages  → Network first, fall back to cache
//   Static JS/CSS/images → Cache first (stale-while-revalidate)
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // Skip non-GET and chrome-extension requests
  if (event.request.method !== "GET") return;
  if (url.protocol === "chrome-extension:") return;

  // ── API: Network first → cache fallback ──
  if (url.pathname.startsWith("/api/mandi-prices")) {
    event.respondWith(networkFirstWithCache(event.request, API_CACHE, 6 * 60 * 60 * 1000));
    return;
  }
  if (url.pathname.startsWith("/api/disease-insights")) {
    event.respondWith(networkFirstWithCache(event.request, API_CACHE, 24 * 60 * 60 * 1000));
    return;
  }

  // ── Audio files: Cache first (they don't change) ──
  if (url.pathname.startsWith("/static/audio/")) {
    event.respondWith(cacheFirst(event.request, CACHE_NAME));
    return;
  }

  // ── TensorFlow / external CDNs: Network only ──
  if (!url.hostname.includes("sohan") && url.hostname !== location.hostname) {
    return; // let browser handle external requests normally
  }

  // ── App pages + static JS/CSS: Stale-while-revalidate ──
  event.respondWith(staleWhileRevalidate(event.request, CACHE_NAME));
});

// ── STRATEGIES ───────────────────────────────

/**
 * Network first: try live network, if it fails return the cached version.
 * Ideal for API data — always prefer fresh but work offline.
 */
async function networkFirstWithCache(request, cacheName, maxAgeMs) {
  const cache = await caches.open(cacheName);

  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Clone and store with a timestamp header
      const responseToCache = networkResponse.clone();
      const headers = new Headers(responseToCache.headers);
      headers.set("sw-cached-at", Date.now().toString());

      const body = await responseToCache.arrayBuffer();
      const cachedResponse = new Response(body, {
        status: networkResponse.status,
        statusText: networkResponse.statusText,
        headers,
      });

      cache.put(request, cachedResponse);
    }

    return networkResponse;

  } catch (fetchError) {
    // Network failed — try cache
    const cached = await cache.match(request);

    if (cached) {
      const cachedAt = cached.headers.get("sw-cached-at");
      const age = cachedAt ? Date.now() - parseInt(cachedAt, 10) : Infinity;
      if (age <= maxAgeMs) {
        console.log(`[SW] Serving cached API response (age: ${Math.round(age / 60000)}min)`);
        return cached;
      }
      console.log(`[SW] Cached API entry expired (${Math.round(age / 3600000)}h), deleting stale cache`);
      await cache.delete(request);
    }

    // Nothing fresh in cache — return an offline JSON response
    return new Response(
      JSON.stringify({
        error: "Offline — no cached data available"
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}

/**
 * Cache first: serve from cache, only go to network if not cached.
 * Ideal for audio files and other rarely-changed assets.
 */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(cacheName);
    cache.put(request, response.clone());
  }
  return response;
}

/**
 * Stale-while-revalidate: serve cache immediately (fast),
 * then update cache in background for next visit.
 * Ideal for app pages and JS files.
 */
async function staleWhileRevalidate(request, cacheName) {
  const cache  = await caches.open(cacheName);
  const cached = await cache.match(request);

  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
    if (cached) return cached;
    return networkResponse;
  } catch (err) {
    if (cached) return cached;

    if (request.headers.get("accept")?.includes("text/html")) {
      return new Response(
        `<html><body><h1>Offline</h1><p>No internet connection and no cached page available.</p></body></html>`,
        { status: 503, headers: { "Content-Type": "text/html" } }
      );
    }

    return new Response("Offline", { status: 503, statusText: "Offline" });
  }
}