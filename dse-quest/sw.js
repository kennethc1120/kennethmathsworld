/* Service Worker for 《DSE 討伐戰 · Legend of DSE》
 * - HTML navigations: Network-First (always gets latest version & cache-busted JS/CSS)
 * - Game assets (.glb/.gltf/.bin/.webp/.png/.mp3/.js/.css): Cache-First (near-instant 2nd load)
 * - Automatic invalidation of old dse-quest-* caches on version bump
 */
"use strict";

const CACHE_NAME = "dse-quest-v20261229m50";
const ASSET_EXT_RE = /\.(glb|gltf|bin|webp|png|jpe?g|mp3|ogg|wav|js|css|json|svg)$/i;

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

    if (ASSET_EXT_RE.test(url.pathname)) {
        // Use pathname+search as cache key so version bumps (?v=...) always fetch fresh JS/CSS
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
