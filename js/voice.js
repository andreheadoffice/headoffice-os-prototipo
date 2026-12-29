/* Player de áudio único para todos os chats e para as amostras de voz (balão da Iara, Iara em tela cheia, Conversas,
   Atendimento, Portal, Bolha e Voz do IAgente).
   Desenho da 3.24.5: uma linha só, tudo centrado no botão de tocar, sem caixa dentro de caixa.
   [tocar] [onda que ocupa todo o espaço] [tempo] [velocidade]
   Referências: iMessage (tempo à direita da onda, na mesma linha), Telegram e WhatsApp (barras que se pintam,
   tocar ou arrastar na onda, velocidade 1x/1,5x/2x), Stream Chat (velocidade discreta, sem moldura).
   A onda tem tantas barras quanto cabem na largura, então não sobra vazio antes da velocidade.
   O áudio é simulado: o tempo anda com requestAnimationFrame e nada é redesenhado pelo render(). Só um toca por vez. */
(function(){
const VP=window.VP={s:{},cur:null,raf:0,last:0};
const RATES=[1,1.5,2];
const st0=id=>VP.s[id]||(VP.s[id]={t:0,on:false,rate:1,tr:false,heard:false});
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const rateTx=r=>String(r).replace('.',',')+'x';
function bars(id,n){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
 const out=[];for(let i=0;i<n;i++){const x=(i+.5)/n;const env=.55+.45*Math.sin(Math.PI*x);const syl=.5+.5*Math.abs(Math.sin(x*19+rnd()*1.3));const v=Math.max(.22,Math.min(1,env*syl*(.7+rnd()*.45)));out.push(Math.round(v*100)/100)}return out}
const barsHtml=(id,n)=>bars(id,n).map(v=>`<i style="--h:${v}"></i>`).join('');
const PLAY='<svg class="vp-i vp-pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z" fill="currentColor"/></svg>';
const PAUSE='<svg class="vp-i vp-pa" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.4" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.4" fill="currentColor"/></svg>';
const BW=3,GAP=2;/* barra de 3 px com 2 px de folga: o número de barras sai da largura da onda */
/* vpHtml(id, segundos, {tr:'transcrição', light:1, size:'s', who:'Iara'}) */
window.vpHtml=function(id,dur,o){o=o||{};const s=st0(id),sm=o.size==='s',n=sm?26:36,w=barsHtml(id,n),p=Math.min(1,s.t/dur),mid=s.t>0||s.on;
 return `<div class="vp ${o.light?'light':''} ${sm?'sm':''} ${s.on?'on':''} ${mid?'mid':''}" data-vp="${id}" data-dur="${dur}" style="--p:${p}">
 <button type="button" class="vp-btn" data-vp-act="toggle" aria-label="${s.on?'Pausar':'Ouvir'} áudio${o.who?' de '+o.who:''}">${PLAY}${PAUSE}</button>
 <div class="vp-wave" role="slider" tabindex="0" aria-label="Posição do áudio" aria-valuemin="0" aria-valuemax="${dur}" aria-valuenow="${Math.round(s.t)}" aria-valuetext="${fmt(s.t)} de ${fmt(dur)}" data-n="${n}"><span class="vp-b">${w}</span><span class="vp-b vp-f" aria-hidden="true">${w}</span><span class="vp-k" aria-hidden="true"></span></div>
 <span class="vp-t num" aria-hidden="true">${mid?fmt(s.t):fmt(dur)}</span>
 <button type="button" class="vp-rate num ${s.rate!==1?'x':''}" data-vp-act="rate" aria-label="Velocidade ${rateTx(s.rate).replace('x',' vezes')}">${rateTx(s.rate)}</button>
 </div>${o.tr?`<div class="vp-trw ${o.light?'light':''}"><button type="button" class="vp-trb" data-vp-act="tr" data-vp-id="${id}" aria-expanded="${s.tr?'true':'false'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>${s.tr?'Esconder transcrição':'Ver transcrição'}</button><p class="vp-tr" ${s.tr?'':'hidden'}>${o.tr}</p></div>`:''}`};
function paint(id){const s=VP.s[id];if(!s)return;document.querySelectorAll(`.vp[data-vp="${CSS.escape(id)}"]`).forEach(el=>{const d=+el.dataset.dur,p=Math.min(1,s.t/d),mid=s.t>0||s.on;el.style.setProperty('--p',p);el.classList.toggle('on',s.on);el.classList.toggle('mid',mid);
 const t=el.querySelector('.vp-t');if(t){const tx=mid?fmt(s.t):fmt(d);if(t.textContent!==tx)t.textContent=tx}
 const btn=el.querySelector('.vp-btn');if(btn){const l=(s.on?'Pausar':'Ouvir')+' áudio';if(!btn.getAttribute('aria-label').startsWith(l))btn.setAttribute('aria-label',l)}
 const w=el.querySelector('.vp-wave');if(w){w.setAttribute('aria-valuenow',Math.round(s.t));w.setAttribute('aria-valuetext',fmt(s.t)+' de '+fmt(d))}
 const rb=el.querySelector('.vp-rate');if(rb){const tx=rateTx(s.rate);if(rb.textContent!==tx){rb.textContent=tx;rb.setAttribute('aria-label','Velocidade '+tx.replace('x',' vezes'))}rb.classList.toggle('x',s.rate!==1)}})}
function tick(ts){const id=VP.cur;if(!id){VP.raf=0;return}const s=VP.s[id];const dt=VP.last?Math.min(.25,(ts-VP.last)/1000):0;VP.last=ts;const el=document.querySelector(`.vp[data-vp="${CSS.escape(id)}"]`);const d=el?+el.dataset.dur:(s.d||45);s.d=d;
 s.t=Math.min(d,s.t+dt*s.rate);if(s.t>=d){/* fim: volta ao começo, já ouvido */s.on=false;s.t=0;s.heard=true;VP.cur=null;paint(id);VP.raf=0;return}paint(id);VP.raf=requestAnimationFrame(tick)}
function play(id){if(VP.cur&&VP.cur!==id){const o=VP.s[VP.cur];o.on=false;paint(VP.cur)}const s=st0(id);s.on=true;s.heard=true;VP.cur=id;VP.last=0;paint(id);if(!VP.raf)VP.raf=requestAnimationFrame(tick)}
function pause(id){const s=st0(id);s.on=false;if(VP.cur===id)VP.cur=null;paint(id)}
window.vpStopAll=function(){if(VP.cur)pause(VP.cur)};
function seekAt(el,x){const w=el.querySelector('.vp-wave'),r=w.getBoundingClientRect(),d=+el.dataset.dur,s=st0(el.dataset.vp);s.t=Math.max(0,Math.min(1,(x-r.left)/r.width))*d;if(s.t>=d)s.t=d-.01;s.heard=true;paint(el.dataset.vp)}
/* a onda ganha as barras que cabem nela: sem vazio no fim e sem barra cortada */
function fit(w){const r=w.clientWidth;if(!r)return;const n=Math.max(8,Math.floor((r+GAP)/(BW+GAP)));if(+w.dataset.n===n)return;w.dataset.n=n;const el=w.closest('.vp');if(!el)return;const h=barsHtml(el.dataset.vp,n);w.querySelectorAll('.vp-b').forEach(b=>b.innerHTML=h)}
/* 3.28.1.2 · lê a largura de todas as ondas primeiro e só depois troca as barras: ler e escrever alternado refazia a página uma vez por onda */
function fitAll(ws){const L=ws.map(w=>[w,w.clientWidth]);L.forEach(([w,r])=>{if(!r)return;const n=Math.max(8,Math.floor((r+GAP)/(BW+GAP)));if(+w.dataset.n===n)return;w.dataset.n=n;const el=w.closest('.vp');if(!el)return;const h=barsHtml(el.dataset.vp,n);w.querySelectorAll('.vp-b').forEach(b=>b.innerHTML=h)})}
const RO=window.ResizeObserver?new ResizeObserver(es=>fitAll(es.map(e=>e.target))):null;
/* 3.28.1.2 · a primeira medida vem do próprio ResizeObserver, depois do desenho da tela, e não no meio dele */
function watch(root){if(!RO)return;(root.querySelectorAll?root:document).querySelectorAll('.vp-wave:not([data-ro])').forEach(w=>{w.dataset.ro='1';RO.observe(w)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.classList.contains('vp-wave')||n.querySelector('.vp-wave')))watch(n.parentNode||n)}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>watch(document));
document.addEventListener('click',e=>{const b=e.target.closest('[data-vp-act]');if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.vpAct;
 if(k==='tr'){const s=st0(b.dataset.vpId);s.tr=!s.tr;const p=b.parentElement.querySelector('.vp-tr');p.hidden=!s.tr;b.setAttribute('aria-expanded',s.tr);b.lastChild.textContent=s.tr?'Esconder transcrição':'Ver transcrição';if(s.tr&&!RM())p.animate([{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});return}
 const el=b.closest('.vp');if(!el)return;const id=el.dataset.vp,s=st0(id);
 if(k==='toggle'){s.on?pause(id):play(id)}
 if(k==='rate'){s.rate=RATES[(RATES.indexOf(s.rate)+1)%RATES.length];paint(id);if(!RM())b.animate([{transform:'scale(.88)'},{transform:'scale(1)'}],{duration:180,easing:'ease-out'})}},true);
const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
/* arrastar: com mouse pula na hora; no toque só depois de andar para o lado, para não atrapalhar a rolagem da tela */
let drag=null;
document.addEventListener('pointerdown',e=>{const w=e.target.closest('.vp-wave');if(!w)return;const el=w.closest('.vp');e.stopPropagation();
 drag={el,w,x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType!=='mouse',live:e.pointerType==='mouse'};
 if(drag.live){e.preventDefault();el.classList.add('drag');seekAt(el,e.clientX);try{w.setPointerCapture(e.pointerId)}catch(_){}}},true);
document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
 if(!drag.live){const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);if(dy>8&&dy>dx){drag=null;return}if(dx>6&&dx>dy){drag.live=true;drag.el.classList.add('drag');try{drag.w.setPointerCapture(e.pointerId)}catch(_){}}else return}
 seekAt(drag.el,e.clientX)},true);
const end=e=>{if(!drag)return;if(e&&e.type==='pointerup'&&!drag.live&&drag.touch)seekAt(drag.el,drag.x);drag.el.classList.remove('drag');drag=null};
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',()=>{if(drag){drag.el.classList.remove('drag');drag=null}},true);
document.addEventListener('keydown',e=>{const w=e.target.closest&&e.target.closest('.vp-wave');if(!w)return;const el=w.closest('.vp'),id=el.dataset.vp,s=st0(id),d=+el.dataset.dur;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();s.t=Math.max(0,Math.min(d-.01,s.t+(e.key==='ArrowRight'?5:-5)));s.heard=true;paint(id)}
 if(e.key==='Home'||e.key==='End'){e.preventDefault();s.t=e.key==='Home'?0:d-.01;paint(id)}
 if(e.key===' '||e.key==='Enter'){e.preventDefault();s.on?pause(id):play(id)}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.vpStopAll()});
/* estilo próprio: o motor do tema claro não remapeia esta folha (data-a11y), então o claro vem escrito aqui */
const css=`
.vp{--vp-c:#2DDD00;--vp-base:rgba(255,255,255,.44);--vp-tx:#BDBDBD;--vp-tx1:#F4F4F4;--vp-hov:rgba(255,255,255,.08);--vp-btn:#F4F4F4;--vp-btnx:#141414}
.vp,.bub.au .vp,.cv-b .bb.au .vp,.cnc-a .vp,.cnp-ab .vp,.b1-vc .vp,.cx-th .vp,.ix-ab .vp{
 display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;column-gap:10px;width:min(100%,340px);min-width:0;margin:8px 0 0;padding:0;border:0!important;background:none!important;box-shadow:none!important;border-radius:0;user-select:none;-webkit-user-select:none;touch-action:auto}
.vp.sm{column-gap:8px;width:min(100%,300px)}
.bub.au .vp,.cv-b .bb.au .vp,.b1-vc .vp,.cnc-a .vp{width:100%}
.cnp-ab .vp,.cnc-a .vp{margin:2px 0 6px}
.vp-btn{position:relative;flex:none;width:36px;height:36px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:var(--vp-btn);color:var(--vp-btnx);cursor:pointer;transition:transform .18s cubic-bezier(.2,.8,.2,1)}
.vp-btn::before{content:"";position:absolute;inset:-4px;border-radius:50%}
.vp.sm .vp-btn{width:32px;height:32px}.vp.sm .vp-btn::before{inset:-6px}
.vp-btn:hover{transform:scale(1.06)}.vp-btn:active{transform:scale(.94)}
.vp-btn:focus-visible,.vp-rate:focus-visible,.vp-wave:focus-visible,.vp-trb:focus-visible{outline:2px solid var(--vp-c);outline-offset:2px}
.vp-i{width:16px;height:16px;grid-area:1/1;transition:opacity .16s,transform .2s cubic-bezier(.2,.8,.2,1)}
.vp.sm .vp-i{width:14px;height:14px}
.vp-pl{transform:translateX(1px)}.vp-pa{opacity:0;transform:scale(.6)}
.vp.on .vp-pl{opacity:0;transform:scale(.6)}.vp.on .vp-pa{opacity:1;transform:none}
.vp-wave{position:relative;height:28px;margin:0!important;cursor:pointer;outline:none;border-radius:4px;touch-action:pan-y}
.vp.sm .vp-wave{height:24px}
.vp-b{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:${GAP}px!important;overflow:hidden;pointer-events:none}
.vp-b i{flex:0 0 ${BW}px;width:${BW}px;min-width:0!important;max-width:none!important;height:calc(var(--h) * 100%);border-radius:2px;background:var(--vp-base)}
.vp-f{clip-path:inset(0 calc((1 - var(--p)) * 100%) 0 0)}
.vp-f i{background:var(--vp-c)}
.vp-k{position:absolute;top:50%;left:calc(var(--p) * 100%);width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--vp-c);box-shadow:0 0 0 2px var(--vp-ring,rgba(20,20,20,.9));opacity:0;transform:scale(.4);transition:opacity .16s,transform .16s;pointer-events:none}
.vp.mid .vp-k,.vp.drag .vp-k,.vp-wave:focus-visible .vp-k{opacity:1;transform:none}
@media (hover:hover){.vp-wave:hover .vp-k{opacity:1;transform:none}}
.vp.drag .vp-k{transform:scale(1.25)}
.vp-t{min-width:30px;text-align:right;font-size:12px;line-height:1;font-weight:500;color:var(--vp-tx);font-variant-numeric:tabular-nums}
.vp.on .vp-t,.vp.mid .vp-t{color:var(--vp-tx1)}
.vp-rate{position:relative;flex:none;min-width:34px;height:24px;margin:0!important;padding:0 6px;border-radius:7px;border:0!important;background:transparent!important;color:var(--vp-tx);font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:background .18s,color .18s}
.vp-rate::before{content:"";position:absolute;inset:-10px 0}@media(pointer:coarse){.vp-rate{min-width:44px;padding:0 4px}}
@media (hover:hover){.vp-rate:hover{background:var(--vp-hov)!important;color:var(--vp-tx1)}.vp-trb:hover{background:var(--vp-hov);color:var(--vp-tx1)}}
.vp-rate.x{background:var(--vp-hov)!important;color:var(--vp-tx1)}
.vp-trw{margin-top:6px}
.vp-trb{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 4px 6px;border:0;border-radius:8px;background:transparent;color:var(--vp-tx);font:inherit;font-size:12.5px;cursor:pointer}
.vp-trb svg{width:14px;height:14px}
.vp-trb:hover{background:var(--vp-hov);color:var(--vp-tx1)}
.vp-tr{margin:4px 0 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);border-left:2px solid var(--vp-c);font-size:13.5px;line-height:1.5;color:var(--vp-tx1)}
.bub.au{white-space:normal;padding:10px 12px 8px;min-width:250px}
.bub.au .vp{margin-top:0}.bub.au .vp-trw{margin-top:4px}.bub.au .vp-tr{white-space:pre-wrap}
.cv-b .bb.au{padding:10px 12px;min-width:min(300px,72vw)}.cv-b .bb.au .vp{margin-top:0}
/* tema claro, e a variante clara do Portal e da Bolha (no site do cliente) */
html.a11y-light .vp.vp,.vp.light.light{--vp-c:#1E8400;--vp-base:rgba(0,0,0,.42);--vp-tx:#555;--vp-tx1:#141414;--vp-hov:rgba(0,0,0,.06);--vp-btn:#141414;--vp-btnx:#fff;--vp-ring:#fff}
html.a11y-light .vp-trb,.vp-trw.light .vp-trb{color:#555}
html.a11y-light .vp-trb:hover,.vp-trw.light .vp-trb:hover{background:rgba(0,0,0,.06);color:#141414}
html.a11y-light .vp-tr,.vp-trw.light .vp-tr{background:rgba(0,0,0,.035);color:#141414}
.vp.light{--vp-c:#141414}
/* celular: alvos de toque de 44 px */
@media (max-width:767px){.vp-btn::before{inset:-4px}.vp.sm .vp-btn::before{inset:-6px}.vp-wave{height:32px}.vp.sm .vp-wave{height:28px}}
@media (prefers-reduced-motion:reduce){.vp-btn,.vp-i,.vp-k,.vp-rate{transition:none}}
html.a11y-rm .vp-btn,html.a11y-rm .vp-i,html.a11y-rm .vp-k,html.a11y-rm .vp-rate{transition:none}`;
const sty=document.createElement('style');sty.dataset.a11y='voice';sty.textContent=css;document.head.appendChild(sty);
})();
