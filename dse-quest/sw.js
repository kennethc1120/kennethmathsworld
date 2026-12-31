/* Service Worker for ?ŠDSE è¨ä???Â· Legend of DSE?? * - HTML/JS/CSS: Network-First (always gets latest version & cache-busted JS/CSS, offline fallback)
 * - Heavy assets (.glb/.gltf/.bin/.webp/.png/.mp3/.svg/.json): Cache-First (near-instant 2nd load)
 * - Automatic invalidation of old dse-quest-* caches on version bump
 */
"use strict";

const CACHE_NAME = "dse-quest-v20261231m69";
const CODE_EXT_RE = /\.(js|css)$/i;
const ASSET_EXT_RE = /\.(glb|gltf|bin|webp|png|jpe?g|mp3|ogg|wav|json|svg)$/i;

self.addEventListener("install", (event) => {
    event.waitUntil(Promise.resolve().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((k) => k.startsWith("dse-quest-") && k !== CACHE_NAME)
                    .map((k) => caches.delete(k))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (!req || req.method !== "GET") return;
    let url;
    try { url = new URL(req.url); } catch (_) { return; }

    // Skip cross-origin APIs / auth / CDN dynamic endpoints
    if (url.origin !== self.location.origin) return;
    if (url.pathname.indexOf("/dse-quest/") === -1 && url.pathname.indexOf("/royale/models/") === -1) return;
    if (url.pathname.endsWith("/sw.js")) return;

    const isNav = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/dse-quest/");
    if (isNav) {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    if (res && res.status === 200) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
                    }
                    return res;
                })
                .catch(() => caches.match(req))
        );
        return;
    }

    if (CODE_EXT_RE.test(url.pathname)) {
        // Network-First for JS/CSS so deploys never serve stale game logic
        event.respondWith(
            fetch(req)
                .then((res) => {
                    if (res && res.status === 200) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
                    }
                    return res;
                })
                .catch(() => caches.match(req))
        );
        return;
    }

    if (ASSET_EXT_RE.test(url.pathname)) {
        // Cache-First for heavy 3D/audio/image assets
        event.respondWith(
            caches.match(req).then((cached) => {
                if (cached) return cached;
                return fetch(req).then((res) => {
                    if (res && res.status === 200) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
                    }
                    return res;
                });
            })
        );
    }
});
