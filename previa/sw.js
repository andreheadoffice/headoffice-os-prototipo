/* Service worker: guarda a casca do protótipo para abrir rápido e sem internet.
   Cada versão publicada troca o nome abaixo. Quem já instalou recebe o aviso de versão nova e escolhe quando atualizar. */
/* a prévia (/previa/) guarda à parte e nunca apaga o cache da raiz, nem a raiz o dela */
const PRE=/\/previa\//.test(self.registration.scope),P=PRE?'ho-proto-previa-':'ho-proto-',V=P+'3.29-p5.1';
const mine=k=>k.startsWith(P)&&(PRE||!k.startsWith('ho-proto-previa-'));
self.addEventListener('install',e=>{if(!self.registration.active)self.skipWaiting()});
self.addEventListener('message',e=>{if(e.data==='atualizar')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&mine(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 /* as folhas de animação dos IAgentes (olhar, gestos, piscar) são grandes: vêm da rede e não ficam guardadas */
 if(/\/img\/iagentes\/\w+\/(olhar|gestos|piscar|mini-piscar|mini)\.webp$/.test(new URL(r.url).pathname))return;
 e.respondWith(caches.open(V).then(c=>fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>c.match(r))))});
