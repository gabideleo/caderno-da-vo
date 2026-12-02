// Guarda o livro no celular para abrir mesmo sem internet.
const VERSAO = 'livro-v22';
const ESSENCIAL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/livro.css',
  'js/app.js',
  'js/receitas.js',
  'js/desenhos.js',
  'fonts/norican.woff2',
  'fonts/ubuntu-mono-400.woff2',
  'fonts/ubuntu-mono-700.woff2',
  'fonts/atkinson-400.woff2',
  'fonts/atkinson-700.woff2',
  'img/icones/icone-192.png',
  'img/icones/icone-512.png',
  'img/icones/icone-mascara-512.png',
  'img/icones/apple-touch-icon.png',
  'img/pessoas/roseli.webp',
  'img/pessoas/rose.webp',
  'img/pessoas/vovo.webp',
  'img/pessoas/tati.webp',
  'img/pessoas/ju.webp',
  // As fotos são parte do livro: baixar todas na instalação permite abrir
  // qualquer página do caderno mesmo quando o celular estiver sem sinal.
  'img/originais/amendoim.webp',
  'img/originais/bananas-carameladas.webp',
  'img/originais/banana.webp',
  'img/originais/bavarouse.webp',
  'img/originais/biscoitos-aveia.webp',
  'img/originais/brigadeirao.webp',
  'img/originais/cenoura-gabi.webp',
  'img/originais/chocolate-gabi.webp',
  'img/originais/coca-cola.webp',
  'img/originais/cookies.webp',
  'img/originais/cuca.webp',
  'img/originais/danoninho.webp',
  'img/originais/dona-marynelle-gabi.webp',
  'img/originais/fuba.webp',
  'img/originais/gelatina-carnaval.webp',
  'img/originais/leite-fervendo.webp',
  'img/originais/mandioca.webp',
  'img/originais/manjar.webp',
  'img/originais/milho-verde.webp',
  'img/originais/panqueca.webp',
  'img/originais/pipoca-doce.webp',
  'img/originais/pipoca-microondas.webp',
  'img/originais/prestigio.webp',
  'img/originais/recheio-cobertura.webp',
  'img/originais/rocambole.webp',
  'img/originais/salame-2.webp',
  'img/originais/salame.webp',
  'img/originais/sequilhos.webp',
  'img/originais/torta-salgada.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ESSENCIAL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Arquivos do app: tenta a rede (para pegar correções) e cai no guardado.
// Fotos das páginas originais: usa o guardado e só baixa da primeira vez.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;

  if (url.pathname.includes('/img/originais/')) {
    e.respondWith(
      caches.match(e.request).then((guardado) => guardado || fetch(e.request).then((resp) => {
        if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(e.request, copia)); }
        return resp;
      }))
    );
    return;
  }

  e.respondWith(
    fetch(e.request).then((resp) => {
      if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(e.request, copia)); }
      return resp;
    }).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined)))
  );
});
