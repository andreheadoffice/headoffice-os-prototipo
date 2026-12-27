/* Player de áudio único para todos os chats (balão da Iara, Iara em tela cheia, Conversas, Portal e Bolha).
   Referências: áudio do WhatsApp (onda que se pinta, velocidade 1x/1,5x/2x, ponto de não ouvido),
   iMessage e Telegram (tocar ou arrastar na onda para pular, transcrição embaixo), voz do ChatGPT (estado vivo enquanto toca).
   O áudio é simulado: o tempo anda com requestAnimationFrame e nada é redesenhado pelo render(). Só um toca por vez. */
(function(){
const VP=window.VP={s:{},cur:null,raf:0,last:0};
const RATES=[1,1.5,2];
const st0=id=>VP.s[id]||(VP.s[id]={t:0,on:false,rate:1,tr:false,heard:false});
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function bars(id,n){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
 const out=[];for(let i=0;i<n;i++){const x=i/n;const env=Math.sin(Math.PI*Math.min(1,x*1.15))*.75+.25;const syl=.55+.45*Math.abs(Math.sin(x*23+rnd()*1.4));const v=Math.max(.14,Math.min(1,env*syl*(.65+rnd()*.5)));out.push(Math.round(v*100)/100)}return out}
const PLAY='<svg class="vp-i vp-pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z" fill="currentColor"/></svg>';
const PAUSE='<svg class="vp-i vp-pa" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.4" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.4" fill="currentColor"/></svg>';
/* vpHtml(id, segundos, {tr:'transcrição', light:1, size:'s', who:'Iara'}) */
window.vpHtml=function(id,dur,o){o=o||{};const s=st0(id),n=o.size==='s'?24:34,b=bars(id,n),p=Math.min(1,s.t/dur);
 const w=b.map(v=>`<i style="--h:${v}"></i>`).join('');
 return `<div class="vp ${o.light?'light':''} ${o.size==='s'?'sm':''} ${s.on?'on':''} ${s.heard||s.t>0?'heard':''}" data-vp="${id}" data-dur="${dur}" style="--p:${p}">
 <button type="button" class="vp-btn" data-vp-act="toggle" aria-label="${s.on?'Pausar':'Ouvir'} áudio${o.who?' de '+o.who:''}">${PLAY}${PAUSE}</button>
 <div class="vp-mid"><div class="vp-wave" role="slider" tabindex="0" aria-label="Posição do áudio" aria-valuemin="0" aria-valuemax="${dur}" aria-valuenow="${Math.round(s.t)}" aria-valuetext="${fmt(s.t)} de ${fmt(dur)}"><span class="vp-b">${w}</span><span class="vp-b vp-f" aria-hidden="true">${w}</span><span class="vp-k" aria-hidden="true"></span></div>
 <div class="vp-meta"><span class="vp-t num">${s.t>0||s.on?fmt(s.t):fmt(dur)}</span><span class="vp-r num">${s.t>0||s.on?'-'+fmt(dur-s.t):''}</span><span class="vp-new" aria-hidden="true"></span></div></div>
 <button type="button" class="vp-rate num" data-vp-act="rate" aria-label="Velocidade ${String(s.rate).replace('.',',')} vezes">${String(s.rate).replace('.',',')}x</button>
 </div>${o.tr?`<div class="vp-trw ${o.light?'light':''}"><button type="button" class="vp-trb" data-vp-act="tr" data-vp-id="${id}" aria-expanded="${s.tr?'true':'false'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>${s.tr?'Esconder transcrição':'Ver transcrição'}</button><p class="vp-tr" ${s.tr?'':'hidden'}>${o.tr}</p></div>`:''}`};
function paint(id){const s=VP.s[id];if(!s)return;document.querySelectorAll(`.vp[data-vp="${CSS.escape(id)}"]`).forEach(el=>{const d=+el.dataset.dur,p=Math.min(1,s.t/d);el.style.setProperty('--p',p);el.classList.toggle('on',s.on);el.classList.toggle('heard',s.heard||s.t>0);
 const t=el.querySelector('.vp-t'),r=el.querySelector('.vp-r');if(t)t.textContent=(s.t>0||s.on)?fmt(s.t):fmt(d);if(r)r.textContent=(s.t>0||s.on)?'-'+fmt(d-s.t):'';
 const btn=el.querySelector('.vp-btn');if(btn)btn.setAttribute('aria-label',(s.on?'Pausar':'Ouvir')+' áudio');const w=el.querySelector('.vp-wave');if(w){w.setAttribute('aria-valuenow',Math.round(s.t));w.setAttribute('aria-valuetext',fmt(s.t)+' de '+fmt(d))}
 const rb=el.querySelector('.vp-rate');if(rb){rb.textContent=String(s.rate).replace('.',',')+'x'}})}
function tick(ts){const id=VP.cur;if(!id){VP.raf=0;return}const s=VP.s[id];const dt=VP.last?(ts-VP.last)/1000:0;VP.last=ts;const el=document.querySelector(`.vp[data-vp="${CSS.escape(id)}"]`);const d=el?+el.dataset.dur:(s.d||45);s.d=d;
 s.t=Math.min(d,s.t+dt*s.rate);if(s.t>=d){s.on=false;s.t=0;s.heard=true;VP.cur=null;paint(id);VP.raf=0;return}paint(id);VP.raf=requestAnimationFrame(tick)}
function play(id){if(VP.cur&&VP.cur!==id){const o=VP.s[VP.cur];o.on=false;paint(VP.cur)}const s=st0(id);s.on=true;s.heard=true;VP.cur=id;VP.last=0;paint(id);if(!VP.raf)VP.raf=requestAnimationFrame(tick)}
function pause(id){const s=st0(id);s.on=false;if(VP.cur===id)VP.cur=null;paint(id)}
window.vpStopAll=function(){if(VP.cur)pause(VP.cur)};
function seekAt(el,x){const w=el.querySelector('.vp-wave'),r=w.getBoundingClientRect(),d=+el.dataset.dur,s=st0(el.dataset.vp);s.t=Math.max(0,Math.min(1,(x-r.left)/r.width))*d;paint(el.dataset.vp)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vp-act]');if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.vpAct;
 if(k==='tr'){const s=st0(b.dataset.vpId);s.tr=!s.tr;const p=b.parentElement.querySelector('.vp-tr');p.hidden=!s.tr;b.setAttribute('aria-expanded',s.tr);b.lastChild.textContent=s.tr?'Esconder transcrição':'Ver transcrição';if(s.tr)p.animate([{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});return}
 const el=b.closest('.vp');if(!el)return;const id=el.dataset.vp,s=st0(id);
 if(k==='toggle'){s.on?pause(id):play(id)}
 if(k==='rate'){s.rate=RATES[(RATES.indexOf(s.rate)+1)%RATES.length];paint(id);b.animate([{transform:'scale(.86)'},{transform:'scale(1)'}],{duration:180,easing:'ease-out'})}},true);
let drag=null;
document.addEventListener('pointerdown',e=>{const w=e.target.closest('.vp-wave');if(!w)return;const el=w.closest('.vp');e.preventDefault();e.stopPropagation();drag=el;el.classList.add('drag');seekAt(el,e.clientX);try{w.setPointerCapture(e.pointerId)}catch(_){}},true);
document.addEventListener('pointermove',e=>{if(drag)seekAt(drag,e.clientX)},true);
const end=()=>{if(drag){drag.classList.remove('drag');drag=null}};document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
document.addEventListener('keydown',e=>{const w=e.target.closest&&e.target.closest('.vp-wave');if(!w)return;const el=w.closest('.vp'),id=el.dataset.vp,s=st0(id),d=+el.dataset.dur;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();s.t=Math.max(0,Math.min(d,s.t+(e.key==='ArrowRight'?5:-5)));paint(id)}
 if(e.key===' '||e.key==='Enter'){e.preventDefault();s.on?pause(id):play(id)}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.vpStopAll()});
})();
