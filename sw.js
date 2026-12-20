// guarda a página no iPad para abrir sem internet; os livros ficam na cache "bib-livros", tratada pela página
const C = 'bib-v1', F = ['./', 'estante.jpg', 'icone.png', 'icone-512.png', 'supabase.min.js', 'pdf.min.js', 'pdf.worker.min.js', 'manifest.webmanifest'];
self.oninstall = e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting()));
self.onactivate = e => e.waitUntil(self.clients.claim());
self.onfetch = e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {   // primeiro a rede, para receber versões novas
    if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
};
