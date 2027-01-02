/* Guarda onde a pessoa parou, nesta aba: recarregar a página volta com tudo o que ela fez, na mesma tela e no mesmo ponto.
   Só nesta aba (sessionStorage) e só para a mesma versão. Recomeçar limpa. Aba nova começa do zero.
   Grava ao sair ou esconder a página, então não pesa no uso. O que estava no meio (digitando, testando, lendo) volta parado, não travado. */
(()=>{
const K='ho-st:'+location.pathname.replace(/index\.html$/,'')+(window.hoMuitos?'?'+hoMuitos.n:'');
/* a data vira texto no JSON: marca para voltar como data */
const vai=o=>JSON.stringify(o,function(k,v){const x=this[k];return x instanceof Date?{$d:+x}:v});
const vem=(k,v)=>v&&typeof v==='object'&&'$d' in v&&Object.keys(v).length===1?new Date(v.$d):v;
const ONDE=['.frame','#main','#os-pane','.os-rail','#cf-pane','.db2-wrap','.pnl-rola','.cx-list'];
const rolas=()=>[scrollY,...ONDE.map(q=>{const e=document.querySelector(q);return e?e.scrollTop:0})];
/* tabela larga: também volta na mesma coluna */
const lado=()=>{const e=document.querySelector('.db2-wrap');return e?e.scrollLeft:0};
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
/* 3.30 · o que a pessoa escreveu e ainda não enviou (resposta numa tarefa, comentário, célula de uma base) volta no mesmo campo; senha nunca */
const campos=()=>{const o={};document.querySelectorAll('#root textarea[id],#root input[id]').forEach(x=>{const t=(x.type||'text').toLowerCase();if(!/^(text|search|email|tel|url|number|)$/.test(t)&&x.tagName!=='TEXTAREA')return;if(x.closest('.modal,.drawer,.pop,.palette'))return;if(x.value&&x.value!==x.defaultValue)o[x.id]=x.value.slice(0,4000)});return o};
let CMP=null;const repoe=()=>{const c=CMP;if(!c)return;Object.entries(c).forEach(([id,v])=>{const x=document.getElementById(id);if(x&&x.value===x.defaultValue&&x.value!==v){x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))}})};
function grava(){/* o campo em edição salva antes, como ao sair dele */try{const a=document.activeElement;if(a&&a.matches&&a.matches('input[data-act-change],textarea[data-act-change]')&&a.value!==a.defaultValue)a.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}try{sessionStorage.setItem(K,vai({v:HO_V,t:Date.now(),r:st.route,h:location.hash,l:lado(),y:rolas(),p:parte(),c:campos(),st}))}catch(e){try{sessionStorage.removeItem(K)}catch(_){}}}
addEventListener('pagehide',grava);document.addEventListener('visibilitychange',()=>{if(document.hidden)grava()});
let Y=null,P=null,X=0;
window.hoGuarda={grava,le(){let d=null;try{d=JSON.parse(sessionStorage.getItem(K)||'null',vem)}catch(e){}
  if(!d||d.v!==HO_V||!d.st||!d.st.offices||!d.st.offices.some(o=>o.id===d.st.office))return null;
  limpa(d.st);
  /* números das mensagens novas seguem de onde pararam */
  let m=0;Object.values(d.st.convos||{}).forEach(L=>L.forEach(x=>{const n=/^m(\d+)$/.exec(x.id||'');if(n)m=Math.max(m,+n[1])}));if(m>mid)mid=m;
  /* mesmo endereço: volta ao ponto exato. Endereço trocado à mão: vale o que ele pede */
  if(location.hash===d.h){Y=d.y;P=d.p;X=d.l||0;hoGuarda.mesmo=1;CMP=d.c||null}return {st:d.st}},
 /* a tela ainda cresce com fontes e fotos: confere de novo, se a pessoa não rolou */
 rola(){const y=Y,q=P;Y=P=null;if(!y||!y.some(Boolean)&&!X)return;let mexeu=0;const fim=()=>{mexeu=1};['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,fim,{once:true,passive:true,capture:true}));
  const p=()=>{if(mexeu)return;[document.scrollingElement,...ONDE.map(q=>document.querySelector(q))].forEach((e,i)=>{if(!e||Math.abs(e.scrollTop-y[i])<2)return;const b=e.style.scrollBehavior;e.style.scrollBehavior='auto';e.scrollTop=y[i];e.style.scrollBehavior=b});
   const e=q&&document.querySelector(`.sq-p[data-k="${q[0]}"]`),s=e&&sc();if(s){const d=alto(e)-q[1];if(Math.abs(d)>1){const b=s.style.scrollBehavior;s.style.scrollBehavior='auto';s.scrollTop+=d;s.style.scrollBehavior=b;y[0]=scrollY;ONDE.forEach((z,i)=>{const n=document.querySelector(z);if(n)y[i+1]=n.scrollTop})}}};
  if(X){const f=()=>{const e=document.querySelector('.db2-wrap');if(e&&!mexeu)e.scrollLeft=X};f();setTimeout(f,180)}
  p();requestAnimationFrame(()=>requestAnimationFrame(p));setTimeout(p,180);setTimeout(p,600)},
 repoe(){repoe();setTimeout(repoe,200);setTimeout(()=>{repoe();CMP=null},900)}};
})();
