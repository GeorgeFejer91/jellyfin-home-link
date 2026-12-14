const cachePrefix = "jellyfin-home-link-shell-";
const cacheName = `${cachePrefix}v4`;
const appRoot = self.registration.scope;
const assets = ["./", "./install.html", "./style.css", "./unlock.mjs",
  "./crypto.mjs", "./install.mjs", "./measure-action.mjs"];
const assetUrls = assets.map((path) => new URL(path, appRoot).href);
const explicitIndex = new URL("./index.html", appRoot).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assetUrls.map((url) => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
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
  const key = url.href === explicitIndex ? appRoot : url.href;
  if (!assetUrls.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) ?? fetch(event.request);
  })());
});
