// Service worker of the Academy cabinet: makes the site installable on a phone ("Add to Home Screen").
// Pages, API answers and media always come from the network (the data must be fresh); only when the
// phone is offline does a page request get a short "no connection" screen.
const OFFLINE = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Академия успеха</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:-apple-system,Segoe UI,Arial,sans-serif;background:#f3f7f6;color:#123c3f;text-align:center;padding:24px}
.b{max-width:420px}.i{font-size:46px}h1{font-size:22px}p{color:#5d6f70;line-height:1.5}button{border:0;border-radius:10px;padding:12px 20px;background:#00585e;color:#fff;font-size:16px}</style></head>
<body><div class="b"><div class="i">📡</div><h1>Нет подключения к интернету</h1><p>İnternet bağlantısı yoxdur · No internet connection</p>
<button onclick="location.reload()">↻</button></div></body></html>`;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
