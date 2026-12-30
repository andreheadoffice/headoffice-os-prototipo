/* pasta de teste: não guarda nada e não serve nada do cache; existe só para tirar a pasta do service worker da raiz */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ho-teste-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
