// Guarda os arquivos do app no aparelho para funcionar sem internet.
// Nenhum dado da participante passa por aqui: só os arquivos do próprio app.
const VERSAO = 'arvore-v1';
const ARQUIVOS = [
  './', './index.html', './manifest.webmanifest', './arvore-final.webp',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png',
  './fonts/cormorant-600.woff2', './fonts/cormorant-italic-500.woff2', './fonts/nunito-sans.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSAO).then(async c => {
    const guardado = await c.match(e.request, {ignoreSearch: true});
    const daRede = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => guardado);
    return guardado || daRede;
  }));
});
