/* Guarda onde a pessoa parou, nesta aba: recarregar a página volta com tudo o que ela fez, na mesma tela e no mesmo ponto.
   Só nesta aba (sessionStorage) e só para a mesma versão. Recomeçar limpa. Aba nova começa do zero.
   Grava ao sair ou esconder a página, então não pesa no uso. O que estava no meio (digitando, testando, lendo) volta parado, não travado. */
(()=>{
const K='ho-st:'+location.pathname.replace(/index\.html$/,'');
/* a data vira texto no JSON: marca para voltar como data */
const vai=o=>JSON.stringify(o,function(k,v){const x=this[k];return x instanceof Date?{$d:+x}:v});
const vem=(k,v)=>v&&typeof v==='object'&&'$d' in v&&Object.keys(v).length===1?new Date(v.$d):v;
const ONDE=['.frame','#main','#os-pane','.os-rail'];
const rolas=()=>[scrollY,...ONDE.map(q=>{const e=document.querySelector(q);return e?e.scrollTop:0})];
/* na página do IAgente as partes mudam de altura entre um desenho e outro: guarda a parte que está à vista e a distância dela ao topo */
/* altura na página sem contar o movimento de entrada, que mudaria a conta em alguns px */
const sc=()=>typeof sqSc==='function'?sqSc():null,alto=e=>{const S=sc();let y=0,x=e;while(x){y+=x.offsetTop;x=x.offsetParent}return Math.round(y-(S?S.scrollTop:0))};
const parte=()=>{const L=[...document.querySelectorAll('.sq-p[data-k]')].filter(e=>e.getClientRects().length);if(!L.length)return null;let p=L[0];L.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.45)p=e});return [p.dataset.k,alto(p)]};
function limpa(s){
 ['modal','drawer','pop','palette','loading','editing'].forEach(k=>{if(s[k])s[k]=null});s.toasts=[];
 const vis=new Set();(function f(o){if(!o||typeof o!=='object'||o instanceof Date||vis.has(o))return;vis.add(o);
  if(Array.isArray(o)){o.forEach(f);return}
  if(o.typing)o.typing=false;if(o.busy)o.busy=null;if(o.playing)o.playing=false;if(typeof o.rec==='number'&&'draft' in o)o.rec=null;if(o.fresh)o.fresh=false;
  if(o.who==='me'&&o.st==='sent')o.st='read';
  if(o.run&&typeof o.run==='object'&&(o.per||o.iss))o.run=null;
  if(typeof o.lendo==='number'){delete o.lendo;delete o.kid;o.f=o.f||'Lido agora'}
  if(o.running&&typeof o.running==='object'&&o.ags)o.running={};
  if(Array.isArray(o.queue)&&o.queue.length&&'busy' in o)o.queue=[];
  Object.values(o).forEach(f)})(s);return s}
function grava(){try{sessionStorage.setItem(K,vai({v:HO_V,t:Date.now(),r:st.route,y:rolas(),p:parte(),st}))}catch(e){try{sessionStorage.removeItem(K)}catch(_){}}}
addEventListener('pagehide',grava);document.addEventListener('visibilitychange',()=>{if(document.hidden)grava()});
let Y=null,P=null;
window.hoGuarda={grava,le(){let d=null;try{d=JSON.parse(sessionStorage.getItem(K)||'null',vem)}catch(e){}
  if(!d||d.v!==HO_V||!d.st||!d.st.offices||!d.st.offices.some(o=>o.id===d.st.office))return null;
  limpa(d.st);
  /* números das mensagens novas seguem de onde pararam */
  let m=0;Object.values(d.st.convos||{}).forEach(L=>L.forEach(x=>{const n=/^m(\d+)$/.exec(x.id||'');if(n)m=Math.max(m,+n[1])}));if(m>mid)mid=m;
  if((location.hash.slice(1)||'inicio')===d.r){Y=d.y;P=d.p}return {st:d.st}},
 /* a tela ainda cresce com fontes e fotos: confere de novo, se a pessoa não rolou */
 rola(){const y=Y,q=P;Y=P=null;if(!y||!y.some(Boolean))return;let mexeu=0;const fim=()=>{mexeu=1};['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,fim,{once:true,passive:true,capture:true}));
  const p=()=>{if(mexeu)return;[document.scrollingElement,...ONDE.map(q=>document.querySelector(q))].forEach((e,i)=>{if(!e||Math.abs(e.scrollTop-y[i])<2)return;const b=e.style.scrollBehavior;e.style.scrollBehavior='auto';e.scrollTop=y[i];e.style.scrollBehavior=b});
   const e=q&&document.querySelector(`.sq-p[data-k="${q[0]}"]`),s=e&&sc();if(s){const d=alto(e)-q[1];if(Math.abs(d)>1){const b=s.style.scrollBehavior;s.style.scrollBehavior='auto';s.scrollTop+=d;s.style.scrollBehavior=b;y[0]=scrollY;ONDE.forEach((z,i)=>{const n=document.querySelector(z);if(n)y[i+1]=n.scrollTop})}}};
  p();requestAnimationFrame(()=>requestAnimationFrame(p));setTimeout(p,180);setTimeout(p,600)}};
})();
