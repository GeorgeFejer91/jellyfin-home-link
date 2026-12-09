const cachePrefix = "jellyfin-home-link-shell-";
const cacheName = `${cachePrefix}v1`;
const appRoot = self.registration.scope;
const assets = ["./", "./style.css", "./unlock.mjs", "./crypto.mjs"];
const assetUrls = assets.map((path) => new URL(path, appRoot).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll(assetUrls.map((url) => new Request(url, { cache: "reload" }))),
  ));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  if (!assetUrls.includes(url.href)) return;
  event.respondWith(fetch(event.request).catch(async (error) => {
    const cache = await caches.open(cacheName);
    const fallback = await cache.match(url.href);
    if (!fallback) throw error;
    return fallback;
  }));
});
