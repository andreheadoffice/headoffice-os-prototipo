/* só para conferência: relógio controlado, para fotografar cada instante do movimento. Não vai ao ar. */
(()=>{if(!/[?&]relogio/.test(location.search))return;
const claro=/[?&]tema=claro/.test(location.search);
/* nada fica guardado no navegador de conferência: a memória vale só para esta página, e a escolha de tema e de vidro vem do endereço */
const M=new Map([['ho-a11y',JSON.stringify({tema:claro?'claro':'escuro',libras:0})],['ho-glass',/[?&]vidro=1/.test(location.search)?'1':'0']]),SP=Storage.prototype;
SP.getItem=function(k){return M.has(k)?M.get(k):null};SP.setItem=function(k,v){M.set(k,String(v))};SP.removeItem=function(k){M.delete(k)};
/* celular de verdade: o navegador de conferência tem mouse, então as regras de toque são ligadas à força */
if(/[?&]toque/.test(location.search)){const mm=window.matchMedia.bind(window),T=q=>q.replace(/\(hover:\s*none\)|\(pointer:\s*coarse\)/g,'(min-width:1px)').replace(/\(hover:\s*hover\)|\(pointer:\s*fine\)/g,'(max-width:1px)');window.matchMedia=q=>mm(T(q));
 /* no celular a barra de rolagem não ocupa lugar */
 window.LABTOQUE=()=>{const y=document.createElement('style');y.textContent='*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}';document.head.append(y);const f=r=>{for(const x of r.cssRules||[]){if(x.media&&/hover|pointer/.test(x.media.mediaText))x.media.mediaText=T(x.media.mediaText);if(x.cssRules)f(x)}};for(const s of document.styleSheets)try{f(s)}catch(_){}}}
const RD=Date.now.bind(Date),RP=performance.now.bind(performance),st0=window.setTimeout.bind(window),raf0=window.requestAnimationFrame.bind(window);let V=0,on=false,base=0,q=[],id=1e6,rq=[];
const T0=RD();const agora=()=>on?base+V:RD();
const D0=Date;window.Date=class extends D0{constructor(...a){a.length?super(...a):super(agora())}static now(){return agora()}};
const p0=()=>RP();performance.now=()=>on?p1+V:p0();let p1=0;
const si=window.setInterval.bind(window),ci=window.clearInterval.bind(window),ct=window.clearTimeout.bind(window);
window.setTimeout=(f,ms,...a)=>{if(!on)return st0(f,ms,...a);const k=++id;q.push({k,at:V+Math.max(0,ms||0),f:()=>f(...a)});return k};
window.setInterval=(f,ms,...a)=>{if(!on)return si(f,ms,...a);const k=++id,go=()=>{f(...a);if(!mortos.has(k))q.push({k,at:V+Math.max(16,ms||0),f:go})};q.push({k,at:V+(ms||16),f:go});return k};const mortos=new Set();
window.clearTimeout=k=>{if(k>1e6){mortos.add(k);q=q.filter(x=>x.k!==k)}else ct(k)};window.clearInterval=k=>{if(k>1e6){mortos.add(k);q=q.filter(x=>x.k!==k)}else ci(k)};
window.requestAnimationFrame=f=>{if(!on)return raf0(f);rq.push(f);return rq.length};
const an0=Element.prototype.animate;Element.prototype.animate=function(k,o){const a=an0.call(this,k,o);if(on){a.pause();a.__v=V}return a};
/* rolagem suave também anda no relógio */
const sd=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');const rol=new Map();
Object.defineProperty(Element.prototype,'scrollTop',{get(){return sd.get.call(this)},set(v){if(on&&this.style&&this.style.scrollBehavior==='smooth'){this.style.scrollBehavior='auto';const de=sd.get.call(this),max=this.scrollHeight-this.clientHeight;rol.set(this,{de,ate:Math.min(v,max),t:V});return}if(on)rol.delete(this);sd.set.call(this,v)},configurable:true});
const anima=()=>{document.getAnimations().forEach(a=>{if(a.__v==null){a.__v=V;a.pause()}try{a.currentTime=V-a.__v}catch(_){}if(!(a instanceof CSSAnimation)&&a.effect&&V-a.__v>=a.effect.getComputedTiming().endTime)a.finish()});rol.forEach((r,e)=>{const x=Math.min(1,(V-r.t)/340),y=1-Math.pow(1-x,3);sd.set.call(e,r.de+(r.ate-r.de)*y);if(x>=1)rol.delete(e)})};
window.LAB={para(){on=true;base=RD();p1=RP();V=0;document.querySelectorAll('iagente-vivo').forEach(e=>e.setAttribute('data-fixo',''));anima()},
 /* entre uma foto e outra o relógio de verdade volta, para o navegador conseguir fotografar */
 liga(x){on=!!x},
 vai(ms){while(V<ms){V=Math.min(ms,V+10);const l=q.filter(x=>x.at<=V).sort((a,b)=>a.at-b.at);q=q.filter(x=>x.at>V);l.forEach(x=>x.f());const r=rq;rq=[];r.forEach(f=>f(p1+V));anima()}return V},get V(){return V}};
})();
