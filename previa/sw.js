/* Service worker: guarda a casca do protótipo para abrir rápido e sem internet.
   Cada versão publicada troca o nome abaixo. Quem já instalou recebe o aviso de versão nova e escolhe quando atualizar. */
/* a prévia (/previa/) guarda à parte e nunca apaga o cache da raiz, nem a raiz o dela */
const PRE=/\/previa\//.test(self.registration.scope),P=PRE?'ho-proto-previa-':'ho-proto-',V=P+'3.30-p1.2';
const mine=k=>k.startsWith(P)&&(PRE||!k.startsWith('ho-proto-previa-'));
self.addEventListener('install',e=>{if(!self.registration.active)self.skipWaiting()});
self.addEventListener('message',e=>{if(e.data==='atualizar')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&mine(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 /* 3.30-p1.2 · as pastas de teste (/teste-…/) ficam fora: nem guardadas nem servidas daqui */ if(/\/teste-[a-z-]+\//.test(new URL(r.url).pathname))return;
 /* as folhas de animação dos IAgentes (olhar, gestos, piscar) são grandes: vêm da rede e não ficam guardadas */
 if(/\/img\/iagentes\/\w+\/(olhar|gestos|piscar|mini-piscar|mini)\.webp$/.test(new URL(r.url).pathname))return;
 /* 3.29.2 · a página e os arquivos da casca (html, css, js) sempre revalidam com o servidor, para nunca misturar versão nova com antiga; a cópia guardada fica para quando não há internet */
 const u=new URL(r.url),casca=r.mode==='navigate'||/\.(?:html|css|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
 const nr=casca?new Request(r.url,{cache:'no-cache',credentials:'same-origin',headers:r.mode==='navigate'?undefined:r.headers}):r;
 e.respondWith(caches.open(V).then(c=>fetch(nr).then(res=>{if(res.ok&&res.status===200)c.put(r,res.clone());return res}).catch(()=>c.match(r,{ignoreSearch:false}).then(m=>m||(r.mode==='navigate'?c.match('index.html'):undefined)))))});
