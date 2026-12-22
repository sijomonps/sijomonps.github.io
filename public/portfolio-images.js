// Only content-versioned portfolio artwork is immutable. Leave HTML, project
// sites on this origin, private routes and all other requests to the browser.
const cacheName = 'sijo-portfolio-images-v1'
const asset = /^\/optimized\/images\/[a-z0-9-]+-[a-f0-9]{16}-\d+\.(avif|webp)$/

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || request.destination !== 'image') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin || url.search || !asset.test(url.pathname)) return

  event.respondWith(serveImage(request, event))
})

async function serveImage(request, event) {
  const cache = await caches.open(cacheName).catch(() => null)
  const cached = await cache?.match(request).catch(() => null)
  if (cached) return cached

  const response = await fetch(request, { cache: 'force-cache' })
  if (cache && response.status === 200 && response.headers.get('content-type')?.startsWith('image/')) {
    // Storage may be full or unavailable. A write must never block image display.
    event.waitUntil(store(cache, request, response.clone()).catch(() => {}))
  }
  return response
}

async function store(cache, request, response) {
  await cache.put(request, response)
  const keys = await cache.keys()
  for (const oldest of keys.slice(0, Math.max(0, keys.length - 120))) {
    await cache.delete(oldest)
  }
}
