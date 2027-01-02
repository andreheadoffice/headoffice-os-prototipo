/* Acessibilidade (3.22): versão clara, mais contraste, tamanho do texto, movimento, Libras, leitura e toque.
   Vale só para a pessoa, neste aparelho. Guarda em localStorage quando o navegador deixa. */
(()=>{
const KEY='ho-a11y',DEF={tema:'escuro',hc:0,tam:100,mov:'seguir',libras:0,avatar:'icaro',sub:0,alvos:0,avisos:0};
let P=DEF;try{P=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){P=Object.assign({},DEF)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
window.A11Y=P;
const STOPS=[100,115,130,150,200];
const H=document.documentElement;

/* ---------- cores ---------- */
const NAMED={white:[255,255,255,1],black:[0,0,0,1],transparent:null};
const COL=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
function parse(s){if(s[0]==='#'){let h=s.slice(1);if(h.length===3||h.length===4)h=h.split('').map(c=>c+c).join('');const n=parseInt(h.slice(0,6),16);return [n>>16&255,n>>8&255,n&255,h.length===8?parseInt(h.slice(6),16)/255:1]}
 if(NAMED[s]!==undefined)return NAMED[s]&&NAMED[s].slice();const m=s.match(/[\d.]+%?/g);if(!m)return null;const v=m.map(x=>x.endsWith('%')?parseFloat(x)*2.55:parseFloat(x));return [v[0],v[1],v[2],v[3]==null?1:(m[3].endsWith('%')?parseFloat(m[3])/100:v[3])]}
const fmt=c=>c[3]>=1?'#'+[c[0],c[1],c[2]].map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0')).join(''):`rgba(${c.slice(0,3).map(x=>Math.round(x)).join(',')},${+c[3].toFixed(3)})`;
function hsl(c){const r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return [h,s,l]}
function rgb(h,s,l){if(!s)return [l*255,l*255,l*255];const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return [f(h+1/3)*255,f(h)*255,f(h-1/3)*255]}
const lum=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const lerp=(pts,x)=>{for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const [a,b]=[pts[i-1],pts[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return pts[pts.length-1][1]};
/* superfícies: escuro vira claro, cartão #1C1C1C vira branco */
const SURF=[[0,.9],[.067,.925],[.086,.953],[.11,1],[.137,.972],[.172,.94],[.22,.895],[.3,.82],[.43,.66],[.59,.5],[.69,.38],[.83,.24],[.96,.12],[1,.08]];
/* textos: claro vira escuro, sempre com contraste no branco */
const TEXT=[[0,1],[.08,.96],[.2,.8],[.3,.56],[.43,.42],[.59,.36],[.69,.3],[.83,.18],[.96,.08],[1,.08]];
const SAT=c=>{const mx=Math.max(c[0],c[1],c[2]),mn=Math.min(c[0],c[1],c[2]);return mx-mn>28};
const warm=v=>[v*255,v*255,v*255]; /* 3.24.4: cinza neutro de verdade, sem puxar para areia */
/* vidro no claro: regras de html.lg viram vidro branco fosco, não véu escuro */
let GL=false,GLP='',GLG=false,CB=null;
function mapG(c,kind){const [r,g,b,a]=c,L=hsl(c)[2],bd=/border|outline/.test(GLP);
 if(kind==='shadow')return L>.7?[255,255,255,Math.min(.95,a*6+.35)]:[28,28,28,Math.min(.14,a*.32)];
 if(L>.7)return bd?[20,20,20,Math.min(.1,a*.6+.03)]:GLG||a>=.2?[255,255,255,Math.min(.55,a*4.5)]:[20,20,20,Math.min(.06,a*1.1+.01)];
 if(L<.4)return bd?[20,20,20,Math.min(.1,a*.4)]:[255,255,255,Math.min(.78,Math.max(.52,a+.18))];
 return null}
function mapC(c,kind){if(!c)return c;const [r,g,b,a]=c;
 if(GL&&a<1&&kind!=='text'&&kind!=='ink'&&!SAT(c)){const m=mapG(c,kind);if(m)return m}
 if(!SAT(c)){const L=hsl(c)[2];
  /* texto quase preto no tema escuro só existe sobre fundo vivo (botão verde, arte, prioridade): continua escuro no claro */
  if(kind==='text'&&a>=.9&&L<.13&&!(CB&&!SAT(CB)))return c;
  if(a<1){ // véus brancos e pretos
   if(L>.7)return [20,20,20,Math.min(1,a*(kind==='text'?1:.95))];
   if(L<.2)return kind==='shadow'?[28,28,28,a*(a>=.4?.55:.35)]:[0,0,0,a>=.4?a*.7:a*.6];
   const v=kind==='text'?lerp(TEXT,L):lerp(SURF,L);return [...warm(v),a]}
  const v=kind==='text'?lerp(TEXT,L):lerp(SURF,L);return [...warm(v),1]}
 const [h,s,l]=hsl(c);
 if(kind==='text'||kind==='ink'){ // texto colorido: escurece até 4,5:1 no branco
  let L=l,o=rgb(h,s,L);let n=0;while(ratio(o,[255,255,255])<5.3&&L>.05&&n<60){L-=.02;o=rgb(h,s,L);n++}return [...o,a]}
 if(a<1)return [r,g,b,Math.min(1,a*1.25)];
 if(l<.24){const o=rgb(h,Math.min(s,.55),.95-l*.25);return [...o,1]}
 return c}
const mapStr=(v,kind)=>(GLG=/gradient/.test(v),v).replace(COL,m=>{const c=parse(m);if(!c)return m;return fmt(mapC(c,kind))});
const kindOf=p=>/^(color|caret-color|-webkit-text-fill-color|text-decoration-color|fill|stroke)$/.test(p)?'text':/shadow/.test(p)?'shadow':/^(outline|outline-color)$/.test(p)?'ink':'surf';
const kindVar=n=>/^--(t\d*|t15|ink|tx|txt|fg|text)$|-ink$|^--ok$|^--danger$|^--warn$/.test(n)?'text':/shadow/.test(n)?'shadow':'surf';

/* ---------- motor de folhas de estilo ---------- */
const ORIG=new Map();// rule -> {prop:[v,prio]}
const MEDIA=new Map();// mediaRule -> texto original
const sheets=()=>[...document.styleSheets].filter(s=>{try{return !!s.cssRules}catch(e){return false}});
const own=s=>s.ownerNode&&s.ownerNode.dataset&&s.ownerNode.dataset.a11y;
function walk(list,fn,media){for(const r of list){if(r.style&&r.selectorText!==undefined)fn(r,media);else if(r.cssRules)walk(r.cssRules,fn,r.media?r.media.mediaText:media)}}
function walkMedia(list,fn){for(const r of list){if(r.media&&r.cssRules)fn(r);if(r.cssRules)walkMedia(r.cssRules,fn)}}
const ROOTV={};// valores originais das variáveis do :root
function readRoot(){sheets().filter(x=>!own(x)).forEach(s=>walk(s.cssRules,r=>{if(/^:root$|^html$/.test(r.selectorText.trim()))for(const p of r.style)if(p.startsWith('--')&&!(p in ROOTV))ROOTV[p]=r.style.getPropertyValue(p).trim()}))}
const resolveVar=v=>v.replace(/var\((--[\w-]+)(?:,[^)]*)?\)/g,(m,n)=>ROOTV[n]||m);
const keptBg=v=>{const s=resolveVar(v||'');const ms=s.match(COL);if(!ms)return false;return ms.some(m=>{const c=parse(m);return c&&SAT(c)&&c[3]>=.9&&hsl(c)[2]>=.24})};
const PXP=/^(font-size|line-height)$/;
const KEEP=/\.cn-site|\.cn-shop|\.mk-tile \.art|\.strip\b|\.sp-|\.lg-tg|\.lg-sw|\.hb-v\b|\.hb-vid|\.hb-ib|\.hb-stage|\.hb-big|\.hb-cap|\.hb-prog|video|\.vp-ov|\.on-ph/;
const KEEPEL='.strip,.hb-vid,.mk-tile .art,.cn-site';
let cur={light:false,k:1};
function setP(r,p,v,pr){const o=ORIG.get(r)||{};if(!(p in o)){o[p]=[r.style.getPropertyValue(p),r.style.getPropertyPriority(p)];ORIG.set(r,o)}r.style.setProperty(p,v,pr)}
function restoreAll(){ORIG.forEach((o,r)=>{for(const p in o){const [v,pr]=o[p];if(v)r.style.setProperty(p,v,pr);else r.style.removeProperty(p)}});ORIG.clear()}
/* cor de área usada como texto ou ícone: no claro escurece para ler no fundo claro (4,5:1 texto, 3:1 ícone) */
const INKM=58;const INKV=/^--(brand|c|ac|ct|cs|sc|area-\d|risk|data|acci|cn-m|tc|vc|ok|warn|danger|pt\d|b)$/;
const inkVar=v=>{const m=v.match(/var\((--[\w-]+)/);if(!m)return false;const n=m[1];if(/-ink$|^--t\d|^--on-/.test(n))return false;if(INKV.test(n))return true;const rv=ROOTV[n];if(!rv)return false;const c=parse(rv.match(COL)?rv.match(COL)[0]:'');COL.lastIndex=0;return !!(c&&SAT(c)&&ratio(c,[255,255,255])<4.5)};
const scalePx=(v,k)=>v.replace(/(-?[\d.]+)px/g,(m,n)=>(Math.round(parseFloat(n)*k*10)/10)+'px');
function applySheets(){restoreAll();const {light,k}=cur;if(!light&&k===1)return;
 sheets().forEach(sh=>{const mine=own(sh);walk(sh.cssRules,(r,media)=>{const st=r.style,props=[...st];if(!props.length)return;
  const bg=st.getPropertyValue('background-color')||st.getPropertyValue('background');const keep=light&&keptBg(bg);CB=bg?parse((resolveVar(bg).match(COL)||[''])[0]):null;COL.lastIndex=0;/* tarja escura sobre foto (selo com texto claro): fica igual nos dois temas */const fgc=parse(((st.getPropertyValue('color')||'').match(COL)||[''])[0]);COL.lastIndex=0;const scrim=light&&CB&&!SAT(CB)&&hsl(CB)[2]<.2&&CB[3]>=.4&&CB[3]<1&&fgc&&hsl(fgc)[2]>.8;const keepAll=light&&(mine||scrim||KEEP.test(r.selectorText));const sel=r.selectorText;GL=light&&!!sel&&/html\.lg\b|\.lg\s|\.lg-(glass|need|ov)\b/.test(sel)&&!/:not\(\.lg\)/.test(sel);const kk=/\.strip|\.sp-|\.bnav|\.top\b|\.tnav|wordmark|\.mid\b|\.credits|\.avbtn|\.ini\b|\.cg-ia|\.av-more|\.faces|\.stack/.test(sel)?Math.min(k,1.2):/\.mk-tile|\.ap-card|\.ap-pv|\.lj-ph|\.av-st|\.faces|\.hb-/.test(sel)?Math.min(k,1.3):k;const isIc=/svg|\.i\b/.test(sel)&&st.getPropertyValue('width')&&st.getPropertyValue('width')===st.getPropertyValue('height')&&/^\d+(\.\d+)?px$/.test(st.getPropertyValue('width'))&&parseFloat(st.getPropertyValue('width'))<=32;const mobM=media&&/max-width:\s*([1-7]\d\d)(\.\d+)?px/.test(media);
  for(const p of props){const v=st.getPropertyValue(p),pr=st.getPropertyPriority(p);if(!v)continue;let nv=v;GLP=p;
   if(light&&!keepAll){if(p.startsWith('--')){if(COL.test(v)){COL.lastIndex=0;nv=mapStr(v,kindVar(p))}COL.lastIndex=0}
    else if(/color|background|border|shadow|outline|fill|stroke|^--/.test(p)&&!/image-rendering/.test(p)){
     if(keep&&kindOf(p)==='text'){const rv=resolveVar(v);if(rv!==v&&!/var\(/.test(rv))nv=rv;
      /* texto claro sobre fundo colorido claro (verde vivo, menta): vira texto escuro */
      const fc=parse((nv.match(COL)||[''])[0]);COL.lastIndex=0;const bc=parse((resolveVar(bg).match(COL)||[''])[0]);COL.lastIndex=0;if(fc&&bc&&lum(fc)>.6&&ratio(fc,bc)<3)nv='#141414'}
     else if(kindOf(p)==='text'&&/var\(/.test(v)&&(!COL.test(v)||(COL.lastIndex=0,/^\s*var\(/.test(v)))&&inkVar(v)){COL.lastIndex=0;nv=`color-mix(in oklab, ${v} ${INKM}%, #000)`}
     else if(COL.test(v)){COL.lastIndex=0;nv=mapStr(v,kindOf(p))}COL.lastIndex=0}}
   if(k!==1){if(PXP.test(p)&&/px/.test(nv))nv=scalePx(nv,kk);
    else if(isIc&&(p==='width'||p==='height'))nv=scalePx(nv,Math.min(kk,1.6));
    else if(k>=1.5&&mobM&&kk===k&&p==='grid-template-columns'&&(/repeat\(\s*[2-9]/.test(nv)||(nv.match(/fr|minmax/g)||[]).length>=2)&&!/^\s*(auto|\d+px)\s/.test(nv))nv='minmax(0,1fr)';
    else if(p==='--h'&&/px/.test(nv))nv=scalePx(nv,Math.min(k,1.6));
    else if(p==='height'&&/^\d+(\.\d+)?px$/.test(nv)){const h=parseFloat(nv),w=parseFloat(st.getPropertyValue('width'));if(h>=18&&h<=60&&!(w&&Math.abs(w-h)<1)&&/\.(btn|chip|inp|tabs?|seg|pill|badge|pi|li|cell|item|row|opt|tg|cnt)\b/.test(r.selectorText)&&!/img|svg|video|canvas|logo|wordmark|\.av|face|photo|switch|::/.test(r.selectorText)){setP(r,'min-height',scalePx(nv,Math.min(k,1.6)),pr);nv='auto'}}
    else if(p==='white-space'&&nv==='nowrap'&&k>=1.5&&/\.(btn|chip|pill|badge|tab|seg)/.test(r.selectorText))nv='normal'}
   if(nv!==v)setP(r,p,nv,pr)}
  /* atalhos com var(): o navegador não mostra as partes, então troca o atalho inteiro */
  if(light&&!keepAll)for(const sh of ['background','border','border-color','outline']){const v=st.getPropertyValue(sh);if(v&&/var\(/.test(v)&&COL.test(v)){COL.lastIndex=0;GLP=sh;const nv=mapStr(v,/^b(order|ackground)$/.test(sh)&&sh==='background'?'surf':'surf');if(nv!==v)setP(r,sh,nv,st.getPropertyPriority(sh))}COL.lastIndex=0}
 })});GL=false}
function applyMedia(){MEDIA.forEach((t,r)=>{try{r.media.mediaText=t}catch(e){}});MEDIA.clear();const k=cur.k;if(P.mov==='seguir'&&k===1)return;
 sheets().forEach(s=>walkMedia(s.cssRules,r=>{const t=r.media.mediaText;let n=t;
  if(k!==1&&/width\s*:\s*[\d.]+px/.test(n))n=scaleMQ(n,k);
  if(P.mov!=='seguir'&&/prefers-reduced-motion/.test(n)){const red=/reduce/.test(n);const on=P.mov==='reduzir'?red:!red;const rest=n.replace(/\(?\s*prefers-reduced-motion:\s*(reduce|no-preference)\s*\)?/,'').replace(/^\s*and\s*|\s*and\s*$/g,'').trim();n=on?(rest||'all'):'not all'}
  if(n!==t){MEDIA.set(r,t);try{r.media.mediaText=n}catch(e){}}}))}
/* breakpoints crescem junto com o texto, como o zoom do navegador: 200% num computador vira o layout de celular */
const scaleMQ=(q,k)=>q.replace(/((?:min|max)-width\s*:\s*)([\d.]+)px/g,(m,a,n)=>a+Math.round(parseFloat(n)*k)+'px');
/* matchMedia para o JS (motion.js, vídeo, rolagem suave) */
const mm0=window.matchMedia.bind(window);
window.matchMedia=q=>{if(/prefers-reduced-motion/.test(q)&&P.mov!=='seguir'){const want=P.mov==='reduzir'?/reduce/.test(q):/no-preference/.test(q);return {matches:want,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){},onchange:null}}
 if(/prefers-color-scheme/.test(q)&&P.tema!=='seguir'){const want=(P.tema==='claro')===/light/.test(q);return {matches:want,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){},onchange:null}}
 if(cur.k!==1&&/width\s*:\s*[\d.]+px/.test(q))return mm0(scaleMQ(q,cur.k));
 return mm0(q)};

/* ---------- estilos inline do conteúdo renderizado ---------- */
const INL=/(?:^|;)\s*(color|background(?:-color)?|border(?:-[a-z]+)?|box-shadow|fill|stroke|font-size|line-height)\s*:/i;
function fixInline(rootEl){const {light,k}=cur;GL=false;CB=null;(rootEl||document.body).querySelectorAll('[style]').forEach(e=>{if(e.closest('[data-a11y-skip]')||(light&&e.closest(KEEPEL)))return;let s0=e.getAttribute('data-st0');const s=e.getAttribute('style');
  if(s0==null){if(!INL.test(s))return;s0=s;if(!light&&k===1)return;e.setAttribute('data-st0',s0)}
  if(!light&&k===1){if(s!==s0)e.setAttribute('style',s0);return}
  const out=s0.split(';').map(d=>{const i=d.indexOf(':');if(i<0)return d;const p=d.slice(0,i).trim().toLowerCase();let v=d.slice(i+1);if(p.startsWith('--'))return d;
   if(light&&/color|background|border|shadow|fill|stroke/.test(p)){if(kindOf(p)==='text'&&/var\(/.test(v)&&(!COL.test(v)||(COL.lastIndex=0,/^\s*var\(/.test(v)))&&inkVar(v))v=` color-mix(in oklab, ${v.trim()} ${INKM}%, #000)`;else v=mapStr(v,kindOf(p));COL.lastIndex=0}
   if(k!==1&&PXP.test(p))v=scalePx(v,k);return p+':'+v}).join(';');
  if(out!==s)e.setAttribute('style',out)})}

/* ---------- aplicar ---------- */
const sysLight=()=>mm0('(prefers-color-scheme: light)').matches;
const isLight=()=>P.tema==='claro'||(P.tema==='seguir'&&sysLight());
let busy=false;
function apply(withRender){if(busy)return;busy=true;try{
 readRoot();const light=isLight(),k=P.tam/100;const changed=light!==cur.light||k!==cur.k;cur={light,k};
 H.classList.toggle('a11y-light',light);H.classList.toggle('a11y-hc',!!P.hc);H.classList.toggle('a11y-ul',!!P.sub);H.classList.toggle('a11y-tg',!!P.alvos);H.classList.toggle('a11y-rm',P.mov==='reduzir');H.classList.toggle('a11y-big',k>=1.5);H.classList.toggle('a11y-up',k>=1.15);
 H.style.colorScheme=light?'light':'dark';const mc=document.querySelector('meta[name=theme-color]');if(mc)mc.content=light?'#F4F4F4':'#111111';
 if(changed||withRender){applySheets();applyMedia()}else applyMedia();
 if(P.mov==='reduzir')H.classList.remove('lg');else H.classList.toggle('lg',!!st.glass);
 libras();
 if(withRender&&typeof render==='function')render();else fixInline()}finally{busy=false}}
window.a11yApply=apply;window.a11yP=()=>P;window.a11yLight=()=>isLight();
/* depois de cada render, ajusta os estilos inline novos */
window.a11yFix=e=>{if(cur.light||cur.k!==1)fixInline(e)};
{const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);if(P.mov==='reduzir')H.classList.remove('lg');if(cur.light||cur.k!==1)fixInline();librasPos();return o}}
/* folhas que entram depois (páginas que injetam <style> na primeira visita) */
/* vidro: com Reduzir ligado ele fica desligado, em qualquer tema */
{const g0=window.setGlass;window.setGlass=setGlass=function(on,t){if(on&&P.mov==='reduzir'){toast('Com Reduzir movimento ligado, o vidro fica desligado. Troque em Acessibilidade.');return}return g0.apply(this,arguments)}}
new MutationObserver(ms=>{if(!(cur.light||cur.k!==1||P.mov!=='seguir'))return;if(ms.some(m=>[...m.addedNodes].some(n=>n.tagName==='STYLE'||n.tagName==='LINK'))){setTimeout(()=>{readRoot();applySheets();applyMedia()},0)}}).observe(document.head,{childList:true});
mm0('(prefers-color-scheme: light)').addEventListener?.('change',()=>{if(P.tema==='seguir')apply(true)});


/* ---------- avisos que ficam até fechar ---------- */
{const t0=window.toast;window.toast=toast=function(t,undo){if(!P.avisos)return t0.apply(this,arguments);const id=Date.now();st.toasts=[{id,t,stay:1}];if(undo)UNDO.set(id,undo);softT()}}
const UNDO=new Map();
const softT=()=>{const el=document.querySelector('.toasts');const h=`<div class="toasts" aria-live="polite">${(st.toasts||[]).map(t=>`<div class="toast" role="status">${ic('circle-check','s')}${esc(t.t)}${UNDO.has(t.id)?`<button data-act="a11y-undo" data-id="${t.id}">Desfazer</button>`:''}${t.stay?`<button class="toast-x" data-act="a11y-tx" aria-label="Fechar aviso">${ic('x','s')}</button>`:''}</div>`).join('')}</div>`;if(el)el.outerHTML=h;else render()};
Object.assign(A,{'a11y-tx'(){st.toasts=[];const el=document.querySelector('.toasts');if(el)el.innerHTML=''},'a11y-undo'(el){const f=UNDO.get(+el.dataset.id);UNDO.clear();st.toasts=[];if(f)f();render()}});
{const th=window.toastsHtml;window.toastsHtml=toastsHtml=function(){if(!(st.toasts||[]).some(t=>t.stay))return th();return `<div class="toasts" aria-live="polite">${st.toasts.map(t=>`<div class="toast" role="status">${ic('circle-check','s')}${esc(t.t)}${UNDO.has(t.id)?`<button data-act="a11y-undo" data-id="${t.id}">Desfazer</button>`:''}<button class="toast-x" data-act="a11y-tx" aria-label="Fechar aviso">${ic('x','s')}</button></div>`).join('')}</div>`}}

/* ---------- Libras (VLibras, do governo federal) ---------- */
let vlState='off',vlInit=false,vlQuer=0;// off | loading | ok | fail
/* VLibras: o programa do governo não tem como ser descarregado. Ao desligar, tudo o que ele pôs na página some na hora
   (botão, janela do intérprete, iframes, estilos) e os ouvintes que ele registrou ficam mudos; ao religar, volta sem carregar de novo. */
const VLRX=/vlibras|jsdelivr\.net\/gh\/spbgovbr/i,VLCL=/(^|[\s_-])vp?w[-_]|vlibras/i;
const vlOwned=n=>{if(!n||n.nodeType!==1||n.id==='a11y-lb')return false;if(n.hasAttribute('vw'))return true;const t=n.tagName;
 if(t==='SCRIPT'||t==='LINK'||t==='IFRAME'||t==='IMG')return VLRX.test(n.src||n.href||'');
 if(t==='STYLE')return /\[vw|vw-|vpw-/.test(n.textContent.slice(0,4000));
 return VLCL.test((n.id||'')+' '+(typeof n.className==='string'?n.className:''))};
/* ouvintes postos pelo VLibras passam por aqui e só agem com a chave ligada */
(function(){const add=EventTarget.prototype.addEventListener,rem=EventTarget.prototype.removeEventListener,M=new WeakMap();
 EventTarget.prototype.addEventListener=function(t,f,o){if(f&&vlState!=='off'){let st='';try{st=new Error().stack||''}catch(e){}if(VLRX.test(st)){let g=M.get(f);if(!g){g=function(){if(!P.libras)return;return typeof f==='function'?f.apply(this,arguments):f.handleEvent&&f.handleEvent.apply(f,arguments)};M.set(f,g)}return add.call(this,t,g,o)}}return add.call(this,t,f,o)};
 EventTarget.prototype.removeEventListener=function(t,f,o){return rem.call(this,t,(f&&M.get(f))||f,o)}})();
function vlShow(on){document.querySelectorAll('body > *, head > style, head > link').forEach(n=>{if(!vlOwned(n))return;if(n.tagName==='STYLE'||n.tagName==='LINK'){n.disabled=!on;if(n.sheet)n.sheet.disabled=!on;return}
  if(on){if(n.dataset.vlHid){n.style.display=n.dataset.vlHid==='-'?'':n.dataset.vlHid;delete n.dataset.vlHid;n.removeAttribute('inert');n.removeAttribute('aria-hidden')}}
  else if(!n.dataset.vlHid){n.dataset.vlHid=n.style.display||'-';n.style.setProperty('display','none','important');n.setAttribute('inert','');n.setAttribute('aria-hidden','true')}});
 H.classList.toggle('vl-off',!on)}
/* o que o VLibras acrescentar depois de desligado também nasce escondido */
new MutationObserver(ms=>{if(P.libras||vlState==='off')return;for(const m of ms)for(const n of m.addedNodes)if(vlOwned(n)){vlShow(false);return}}).observe(document.documentElement,{childList:true,subtree:true});
function vlStart(){if(vlInit||!window.VLibras)return;vlInit=true;try{new window.VLibras.Widget('https://vlibras.gov.br/app');vlState='ok';setTimeout(()=>{try{window.dispatchEvent(new Event('load'))}catch(e){}},50);/* quem tocou no botão enquanto carregava não precisa tocar de novo */if(vlQuer){vlQuer=0;setTimeout(()=>{if(!P.libras||H.classList.contains('vl-ab'))return;if(st.modal&&st.modal.k==='a11y-lb'){st.modal=null;render()}A['a11y-lbgo']()},900)}}catch(e){vlState='fail'}}
function libras(){let w=document.getElementById('a11y-lb');
 if(!P.libras){H.classList.remove('vl-ab');if(w)w.remove();if(vlState!=='off')vlShow(false);return}
 if(!w){w=document.createElement('div');w.id='a11y-lb';w.setAttribute('data-a11y-skip','');w.innerHTML=`<button class="a11y-lbb" data-act="a11y-lbgo" aria-label="Traduzir para Libras" data-tip="Libras">${ic('hand')}</button>`;document.body.appendChild(w)}
 librasPos();
 if(vlState!=='off'){vlShow(true);if(vlState==='loading'&&window.VLibras)vlStart();return}
 vlState='loading';if(!document.querySelector('body > [vw]')){const host=document.createElement('div');host.setAttribute('vw','');host.className='enabled';host.innerHTML='<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';document.body.appendChild(host)}
 const sc=document.createElement('script');sc.src='https://vlibras.gov.br/app/vlibras-plugin.js';sc.onload=()=>{if(P.libras)vlStart()};sc.onerror=()=>{vlState='fail'};document.head.appendChild(sc);setTimeout(()=>{if(vlState==='loading'&&!vlInit&&!window.VLibras)vlState='fail'},8000)}
function librasPos(){const w=document.getElementById('a11y-lb');if(!w)return;const f=document.querySelector('.iara-fab,.cbub,.ib-fab,#iarafab,.fab');if(f){const r=f.getBoundingClientRect();if(r.width){w.style.right=Math.round(innerWidth-r.right+(r.width-48)/2)+'px';w.style.bottom=Math.round(innerHeight-r.top+12)+'px';return}}w.style.right='';w.style.bottom=''}
addEventListener('resize',librasPos);
/* ligar a chave só mostra o botão. A janela do intérprete fica recortada até a pessoa tocar nele,
   e fecha pelo mesmo botão (que vira um X), pelo Esc ou pelo X dela */
const vlAberta=()=>[...document.querySelectorAll('body > *')].filter(vlOwned).some(n=>[n,...n.querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width>=150&&r.height>=150&&getComputedStyle(e).visibility!=='hidden'}));
const vlVe=on=>{H.classList.toggle('vl-ab',on);const b=document.querySelector('#a11y-lb .a11y-lbb');if(!b)return;b.innerHTML=ic(on?'x':'hand');b.setAttribute('aria-label',on?'Fechar o intérprete de Libras':'Traduzir para Libras');b.dataset.tip=on?'Fechar Libras':'Libras'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('vl-ab')&&!st.modal&&!st.drawer&&!st.pop){e.preventDefault();e.stopPropagation();vlVe(false);document.querySelector('#a11y-lb .a11y-lbb')?.focus()}},true);
addEventListener('click',e=>{if(!H.classList.contains('vl-ab'))return;const r=[...document.querySelectorAll('body > *')].find(n=>vlOwned(n)&&n.contains(e.target));if(!r)return;const x=e.target.closest('[class*="close" i],[class*="fechar" i],[aria-label*="fechar" i],[title*="fechar" i],[alt*="fechar" i]');setTimeout(()=>{if(x||!vlAberta())vlVe(false)},120)},true);
A['a11y-lbgo']=()=>{const W=window.VLibrasWidget;if(H.classList.contains('vl-ab')){vlVe(false);return}if(vlState==='ok'){const ja=vlAberta();vlVe(true);if(ja)return}if(vlState==='ok'&&W&&typeof W.open==='function'){W.open();return}/* versão 7 do VLibras: abre pela função dele */
 const b=document.querySelector('[vw-access-button]');if(vlState==='ok'&&b){b.click();return}
 vlQuer=vlState==='loading'?1:0;openModal({k:'a11y-lb'})};
const GH='https://andreheadoffice.github.io/headoffice-os-prototipo/';const onGH=()=>/github\.io$/.test(location.hostname);
A['a11y-lbretry']=()=>{if(!window.VLibras){document.querySelectorAll('script[src*="vlibras.gov.br"]').forEach(e=>e.remove());vlState='off';vlInit=false}st.modal=null;libras();render();toast('Carregando o VLibras de novo.')};
MODALS['a11y-lb']=()=>{const av=({icaro:'Ícaro',hosana:'Hosana',guga:'Guga'})[P.avatar];
 if(vlState==='loading')return {t:'Libras',icon:'hand',b:`<p>O VLibras está carregando. Ele abre sozinho assim que ficar pronto.</p>`,f:`<button class="btn p" data-act="closemodal">Entendi</button>`};
 if(onGH()||location.protocol==='file:')return {t:'Libras',icon:'hand',b:`<p style="margin-bottom:12px">O VLibras, do governo federal, não respondeu agora.</p><p class="small">Confira a internet e tente de novo. Quando abrir, selecione um texto e o avatar ${av} traduz para Libras.</p>`,f:`<button class="btn g" data-act="closemodal">Fechar</button><button class="btn p" data-act="a11y-lbretry">Tentar de novo</button>`};
 return {t:'Libras',icon:'hand',b:`<p style="margin-bottom:12px">Neste link do Claude o VLibras não abre: o Claude não deixa a página carregar programas de outros sites.</p><p class="small">No endereço do GitHub ele abre de verdade. Lá você seleciona um texto e o avatar ${av} traduz para Libras.</p>`,f:`<button class="btn g" data-act="closemodal">Fechar</button><a class="btn p" href="${GH}${location.hash||''}" target="_blank" rel="noopener">Abrir no GitHub</a>`}};

/* ---------- atalhos ---------- */
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.altKey&&e.key.toLowerCase()==='a'){e.preventDefault();go('config-acessibilidade');return}
 if(e.key==='?'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();openModal({k:'a11y-keys'})}});
const KEYS=[['Ctrl K','Buscar em tudo'],['Ctrl Alt A','Abrir a acessibilidade'],['?','Ver esta lista'],['Tab','Ir para o próximo item'],['Shift Tab','Voltar um item'],['Enter','Abrir ou confirmar'],['Esc','Fechar janela, painel ou menu'],['Setas','Andar na busca e nos menus']];
MODALS['a11y-keys']=()=>({t:'Atalhos de teclado',icon:'keyboard',b:`<div class="a11y-kl">${KEYS.map(([k,l])=>`<div><span>${k.split(' ').map(x=>`<kbd>${x}</kbd>`).join('')}</span><span>${l}</span></div>`).join('')}</div><p class="small" style="margin-top:12px">No Mac, use Cmd no lugar de Ctrl.</p>`,f:`<button class="btn p" data-act="closemodal">Fechar</button>`});

/* ---------- painel em Configurações › Acessibilidade ---------- */
const seg=(k,opts,lab,cls)=>`<div class="a11y-seg ${cls||''}" role="radiogroup" aria-label="${lab}" style="--n:${opts.length}">${opts.map(([v,l])=>`<button role="radio" aria-checked="${P[k]===v}" data-act="a11y-set" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
const swt=(k,lab,sub)=>`<label class="a11y-row"><span class="a11y-rt"><b>${lab}</b>${sub?`<span>${sub}</span>`:''}</span><span class="switch"><input type="checkbox" data-act-change="a11y-tg" data-k="${k}" ${P[k]?'checked':''}><span></span></span></label>`;
const card=(icon,t,p,body)=>`<section class="cf-sec a11y-card"><div class="a11y-h"><span class="a11y-i">${ic(icon,'s')}</span><div><h2>${t}</h2><p>${p}</p></div></div>${body}</section>`;
window.a11yBody=()=>{const idx=Math.max(0,STOPS.indexOf(P.tam));
 const th=[['escuro','Escuro','dk'],['claro','Claro','lt'],['seguir','Seguir o aparelho','au']];
 return `<div class="a11y">
 ${card('sun-moon','Aparência','Escolha claro ou escuro, ou deixe seguir o que está no aparelho.',`<div class="a11y-th" role="radiogroup" aria-label="Tema">${th.map(([v,l,c])=>`<button class="a11y-tc" role="radio" aria-checked="${P.tema===v}" data-act="a11y-set" data-k="tema" data-v="${v}"><span class="a11y-pv ${c}" aria-hidden="true"><i></i><i></i></span><span class="a11y-tl"><span class="a11y-rd" aria-hidden="true"></span>${l}</span></button>`).join('')}</div>
  ${swt('hc','Mais contraste','Bordas e textos secundários mais fortes, nunca abaixo de 4,5:1')}`)}
 ${card('type','Tamanho do texto','Tudo cresce junto: textos, botões e espaços. Nada corta até 200%.',`<div class="a11y-sz"><button class="iconbtn" data-act="a11y-sz" data-d="-1" aria-label="Diminuir o texto" ${idx===0?'disabled':''}><span style="font-size:13px;font-weight:600">A</span></button>
   <div class="a11y-sl"><input type="range" min="0" max="4" step="1" value="${idx}" data-act-input="a11y-tam" aria-label="Tamanho do texto" aria-valuetext="${P.tam}%"><div class="a11y-tk" aria-hidden="true">${STOPS.map((s,i)=>`<span style="left:${i*25}%" class="${i===idx?'on':''}">${s}%</span>`).join('')}</div></div>
   <button class="iconbtn" data-act="a11y-sz" data-d="1" aria-label="Aumentar o texto" ${idx===4?'disabled':''}><span style="font-size:19px;font-weight:600">A</span></button></div>
   <p class="a11y-ex">Exemplo: a Luna respondeu 148 conversas esta semana.</p>`)}
 ${card('move','Movimento e vidro','Reduzir tira as animações de entrada, o fundo que se mexe e o vidro líquido. As telas ficam iguais, só param de se mexer.',`<div class="a11y-f"><span class="a11y-lb2">Movimento</span>${seg('mov',[['seguir','Seguir o aparelho'],['reduzir','Reduzir'],['sempre','Sempre animar']],'Movimento','long')}</div>`)}
 ${card('hand','Libras','Liga o VLibras, do governo federal, gratuito. Selecione um texto e o avatar traduz para Libras.',`${swt('libras','Mostrar o botão de Libras','Fica acima do balão da Iara, no canto de baixo')}
   <div class="a11y-f" ${P.libras?'':'aria-disabled="true"'}><span class="a11y-lb2">Avatar</span>${seg('avatar',[['icaro','Ícaro'],['hosana','Hosana'],['guga','Guga']],'Avatar do VLibras')}</div>`)}
 ${card('pointer','Leitura e toque','Pequenos ajustes que ajudam quem lê com lupa, leitor de tela ou dedo grande.',`${swt('sub','Sublinhar links','')}${swt('alvos','Botões maiores no toque','Mínimo de 44 por 44 pixels')}${swt('avisos','Avisos ficam até eu fechar','Em vez de sumirem em 4 segundos')}
   <div class="a11y-row a11y-keys"><span class="a11y-rt"><b>Atalhos de teclado</b><span>Ver a lista com a tecla ?</span></span><button class="btn s sm" data-act="a11y-keys">${ic('keyboard','s')}Ver atalhos</button></div>`)}
 <div class="a11y-end"><button class="btn s" data-act="a11y-reset">${ic('rotate-ccw','s')}Voltar ao padrão</button><span class="small">Vale só para você, neste aparelho. Nada muda para o resto da equipe.</span></div></div>`};
const keepY=fn=>{const p=document.querySelector('#cf-pane'),y=p?p.scrollTop:0,se=document.scrollingElement,y2=se?se.scrollTop:0,fr=document.querySelector('.frame'),y3=fr?fr.scrollTop:0;fn();requestAnimationFrame(()=>{const q=document.querySelector('#cf-pane');if(q)q.scrollTop=y;if(se)se.scrollTop=y2;const f2=document.querySelector('.frame');if(f2)f2.scrollTop=y3})};
/* mudar o tamanho do texto refaz a página inteira: o controle fica no mesmo ponto da tela, para continuar mexendo */
const keepC=fn=>{const a=document.querySelector('.a11y-sz'),y=a?a.getBoundingClientRect().top:0;fn();const vai=()=>{const b=document.querySelector('.a11y-sz');if(!b)return;const d=b.getBoundingClientRect().top-Math.min(y,innerHeight*.6);if(Math.abs(d)<2)return;for(let e=b.parentElement;e;e=e.parentElement){const s=getComputedStyle(e);if(!/(auto|scroll)/.test(s.overflowY)||e.scrollHeight<=e.clientHeight+1)continue;const h=e.style.scrollBehavior;e.style.scrollBehavior='auto';e.scrollTop+=d;e.style.scrollBehavior=h;return}scrollBy({top:d,behavior:'instant'})};vai();requestAnimationFrame(()=>requestAnimationFrame(vai));setTimeout(vai,260)};
const MSG={tema:{escuro:'Tema escuro ligado',claro:'Tema claro ligado',seguir:'O tema agora segue o aparelho'},mov:{seguir:'O movimento segue o aparelho',reduzir:'Animações reduzidas',sempre:'Animações sempre ligadas'}};
Object.assign(A,{
 'a11y-set'(el){const k=el.dataset.k,v=el.dataset.v;if(P[k]===v)return;P[k]=v;save();keepY(()=>apply(true));if(MSG[k])toast(MSG[k][v]);else if(k==='avatar')toast('Avatar do Libras: '+el.textContent)},
 'a11y-sz'(el){const i=Math.max(0,Math.min(4,STOPS.indexOf(P.tam)+(+el.dataset.d)));P.tam=STOPS[i];save();keepC(()=>apply(true));toast('Texto em '+P.tam+'%')},
 'a11y-keys'(){openModal({k:'a11y-keys'})},
 'a11y-reset'(){const old=Object.assign({},P);Object.assign(P,DEF);save();keepY(()=>apply(true));toast('Acessibilidade de volta ao padrão',()=>{Object.assign(P,old);save();apply(true)})}});
Object.assign(INPUTS,{'a11y-tam'(el){P.tam=STOPS[+el.value];save();keepC(()=>apply(true));setTimeout(()=>{const r=document.querySelector('.a11y-sl input');if(r)r.focus({preventScroll:true})},0)}});
Object.assign(CHANGES,{'a11y-tg'(el){const k=el.dataset.k;P[k]=el.checked?1:0;save();keepY(()=>apply(true));toast({hc:P.hc?'Mais contraste ligado':'Contraste padrão',libras:P.libras?'Botão de Libras ligado':'Botão de Libras desligado',sub:P.sub?'Links sublinhados':'Links sem sublinhado',alvos:P.alvos?'Botões maiores no toque':'Botões no tamanho padrão',avisos:P.avisos?'Avisos ficam até você fechar':'Avisos somem sozinhos'}[k])}});

/* estilos próprios (não passam pelo motor) */
const css=document.createElement('style');css.dataset.a11y='1';css.textContent=`
html.a11y-light .pm-sw i{background:#fff!important}/* 3.28.1.4 · chave desligada no claro: o contorno chega a 3:1 com o fundo (era 1,4:1) */html.a11y-light .pm-sw:not(.on){background:#EDEDED!important;box-shadow:inset 0 0 0 1.5px #878787!important}html.a11y-light .switch input:not(:checked):not(:disabled)+span{box-shadow:inset 0 0 0 1.5px #878787}
/* 3.24.3 claro: conferência do coordenador (28/12) */
html.a11y-light :is(.ax-g:hover,.ax-g:focus-visible,.cf-side .cf-nav a[aria-current=page] .cf-ni,.tcx-g:hover,.tcx-g:focus-visible){color:#141414!important}
/* ícone da seção ativa: claro sobre fundo escuro (Visão geral), escuro sobre cor viva (as outras) */
html.a11y-light .os-rail a[aria-current=page] .os-ni{color:#141414!important;color:oklch(from var(--c) clamp(0,(0.6 - l) * 1000,1) 0 0)!important}
html.a11y-light .os-rail a[aria-current=page][data-k=geral] .os-ni{color:#fff!important}
html.a11y-light .os-rail a.dz:not([aria-current=page]) .os-ni{color:#B42318!important}
html.a11y-light .os-agh .badge{background:rgba(255,255,255,.96)!important}
/* 3.24.4 r2: no claro, a luz da cor do banner não vaza para o fundo (verde sobre branco virava creme) */
html.a11y-light .frame .os-agh::before{opacity:0!important}
html.a11y-light.lg .os-agh .os-avbtn{background:#FFFFFF!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:1px solid rgba(20,20,20,.14)!important;box-shadow:0 1px 3px rgba(28,28,28,.14)!important;color:#1F1F1F!important}html.a11y-light.lg .os-agh .os-avbtn:hover{background:#fff!important}html.a11y-light.lg .os-agh .os-avbtn svg{color:#1F1F1F!important;opacity:1!important}
html.a11y-light.lg .os-agh .os-id .badge{-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border:1px solid rgba(0,0,0,.08)!important;background:rgba(255,255,255,.94)!important;box-shadow:0 1px 2px rgba(0,0,0,.06)!important}
html.a11y-light .fx-saving .inp{border-color:#2E7D1A!important}
html.a11y-light .nt-tag{color:color-mix(in oklab,var(--c) 58%,#000)!important}
html.a11y-light .lj-ag .lj-ph .lj-tag svg{color:var(--c)!important}
html.a11y-light .crm-av{color:hsl(var(--h) 55% 26%)!important;background:hsl(var(--h) 50% 88%)!important}
@media(max-width:767px){html.a11y-light:not(.lg) .frame .sbar{background:var(--bg)!important}html.a11y-light .sbar.stuck{border-bottom-color:rgba(20,20,20,.12)!important}}
html.a11y-light .frame .os-agh .os-agbg{box-shadow:inset 0 0 0 1px rgba(20,20,20,.06)!important;background:radial-gradient(70% 240% at 0% 0%,color-mix(in srgb,var(--bn) 30%,#fff) 0%,rgba(255,255,255,0) 62%),radial-gradient(50% 200% at 100% 100%,color-mix(in srgb,var(--bn) 16%,#fff) 0%,rgba(255,255,255,0) 70%),linear-gradient(100deg,color-mix(in srgb,var(--bn) 20%,#fff),color-mix(in srgb,var(--bn) 9%,#fff) 60%,color-mix(in srgb,var(--bn) 12%,#fff))!important}
html.a11y-light:not(.lg) section.hb{background:#FFFFFF!important}
html.a11y-light.lg :is(textarea.inp,input.inp:not([type=checkbox]):not([type=radio]),select.inp){background-color:rgba(255,255,255,.92)!important}
html.a11y-light.lg .top{background:rgba(251,251,251,.97)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-color:rgba(255,255,255,.75)!important;box-shadow:inset 0 1px 0 #fff,0 6px 20px rgba(28,28,28,.12)!important}/* 3.28.1.4 · claro com vidro: o painel Testar fica branco neutro e liso como o topo (não deixa passar o azul do fundo), e o brilho de dentro da moldura perde o lilás e o verde */html.a11y-light.lg .panel{background:rgba(251,251,251,.97)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.a11y-light.lg .lg-aura .l3,html.a11y-light.lg .lg-aura .l4{background:radial-gradient(closest-side,rgba(255,255,255,.28),transparent)!important}
html.a11y-light.lg .os-agh .ag-acts :is(.btn.s,.iconbtn){background:rgba(255,255,255,.86)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:1px solid rgba(20,20,20,.12)!important;box-shadow:0 1px 2px rgba(28,28,28,.08)!important}
html.a11y-light.lg :is(.card,.tblwrap,.list,.kpi,.tk-col,.crm-col,.db2-col,.db2-side,.os-over,.os-strip,.os-empty,.cf-sec,.cf-me,.hx-need,.mk-tile,.ap-card,.ap-new,.ng-sc,.os-hero,.risk,.ag-b,.os-pane .ag-sec,.pblocks>div,.change,.cb-card,.pn-b,section.tm,section.hb){background:linear-gradient(180deg,rgba(255,255,255,.8) 0%,rgba(255,255,255,.62) 100%)!important;border-color:rgba(255,255,255,.85)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(20,20,20,.05)!important}
/* cartão de vidro dentro de coluna que rola: o desfoque do fundo marcava um retângulo de cantos retos; ali o vidro fica sem desfoque (o brilho do fundo já é suave) */
html.a11y-light.lg :is(.cv-side,.os-pane,.cf-pane,.frame .content) :is(.card,.tblwrap,.list,.kpi,.os-over,.os-empty,.cf-sec,.hx-need,.mk-tile,.ap-card,.ng-sc,.risk,.ag-b,.ag-sec,.pblocks>div,.change,.pn-b,section.tm,section.hb){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.a11y-light .lg-aura .l2{background:none!important}
html.a11y-light .lg-aura .l3{background:radial-gradient(closest-side,rgba(196,165,251,.44),transparent)!important}
html.a11y-light .lg-ok{border-color:rgba(31,110,18,.55)!important}
html.a11y-light .hb-s:not(.done):not(.cur):not(.seen) .hb-c{border-color:rgba(20,20,20,.46)!important;color:#4A4A4A!important}
html.a11y-light .hb-seg{background:rgba(20,20,20,.2)!important}
html.a11y-light .tnav a[aria-current=page]{background:rgba(20,20,20,.07)!important;box-shadow:inset 0 0 0 1px rgba(20,20,20,.18)!important;color:#141414!important}
html.a11y-light .bnav [aria-current=page]{color:#141414!important;font-weight:600}
html.a11y-light :is(input.inp,textarea.inp,select.inp,select):not(:focus):not([type=checkbox]):not([type=radio]){border-color:rgba(20,20,20,.54)!important}
html.a11y-up .pop:has(>.pm-hd){width:min(340px,calc(100vw - 16px))}
html.a11y-big .pm-seg{grid-template-columns:minmax(0,1fr)}
html.a11y-big .pm-seg button{flex-direction:row;justify-content:flex-start;gap:10px;padding:8px 12px}
html.a11y-big .pop .pm-v{display:none}
html.a11y-big .pop .pm-g .pi,html.a11y-big .pop .pi-mob{align-items:center}

/* vidro no claro (3.25): fundo claro quente com luzes da paleta se movendo, nada azulado */
html.a11y-light.lg .frame{background:#F2F2F2!important}
html.a11y-light .lg-aura .l1{background:radial-gradient(closest-side,rgba(255,255,255,.7),transparent)}
html.a11y-light .lg-aura .l2{background:none}
html.a11y-light .lg-aura .l3{background:radial-gradient(closest-side,rgba(196,165,251,.34),transparent)}
html.a11y-light.lg .frame .os-agh .lg-ph{filter:blur(64px) saturate(0) brightness(1.55)!important;opacity:.38!important}
/* no vidro claro o fundo se move, então os textos secundários ficam um tom mais firmes */
html.a11y-light.lg{--t2:#3D3D3D!important;--t3:#4A4A4A!important;--t4:#575757!important;--warn:#8A5704!important}
html.a11y-light.lg .cv-why{color:#7A4D00!important}
html.a11y-light.lg :is(.cm2.ag .bub,.cv-b:not(.out):not(.me) .bb,.cbp .msg.ag .bub,.ix-m.ag .bub){background:rgba(240,240,240,.82)!important;border:1px solid rgba(20,20,20,.07)!important;box-shadow:0 1px 2px rgba(28,28,28,.06)!important}
html.a11y-light.lg :is(.cm2.me .bub,.cv-b.me .bb){background:#DDF7D3!important;border:1px solid rgba(30,120,0,.16)!important;box-shadow:0 1px 2px rgba(30,90,0,.08)!important}
@media(max-width:767px){html.a11y-light.lg .sbar{background:rgba(242,242,242,.9)!important}html.a11y-light.lg .sbar{-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4)}}
html.a11y-light .lg-aura .l4{background:radial-gradient(closest-side,rgba(79,209,174,.26),transparent)}

html.a11y-hc{--t2:#CFCFCF;--t3:#BDBDBD;--t4:#A3A3A3;--line:rgba(255,255,255,.16);--line2:rgba(255,255,255,.26)}
html.a11y-light.a11y-hc{--t2:#262626!important;--t3:#333!important;--t4:#4D4D4D!important;--line:rgba(0,0,0,.2)!important;--line2:rgba(0,0,0,.32)!important}
@media(max-width:767px){html.a11y-big .os-rail a,html.a11y-big .cf-nav a{max-width:min(78vw,320px);white-space:normal}html.a11y-big .os-rail a .tx,html.a11y-big .cf-nav a span{white-space:normal;line-height:1.2}}
html.a11y-big .ps-kb{flex-direction:column}
html.a11y-big .btn{white-space:normal!important;height:auto!important;min-height:2.4em;padding-top:.35em;padding-bottom:.35em;max-width:100%;line-height:1.25}html.a11y-big .iconbtn{width:auto!important;height:auto!important;min-width:36px;min-height:36px;padding:4px}html.a11y-big .chip,html.a11y-big .b1-pill,html.a11y-big .cf-bg{white-space:normal!important;height:auto!important;max-width:100%;overflow-wrap:anywhere}html.a11y-up .content button:not(.iconbtn):not(.tcx),html.a11y-up .btn{white-space:normal}html.a11y-up .b1-pill,html.a11y-big .content .b1-pill{overflow-wrap:anywhere}@media(max-width:767px){html.a11y-up .os-agh .ag-acts{flex-wrap:wrap!important}html.a11y-up .os-agh .ag-acts .btn.p{flex-basis:100%;order:5}}html.a11y-up .lg-need{flex-wrap:wrap}html.a11y-up .lg-ac{flex:1 1 100%;min-width:0;max-width:100%}html.a11y-up .seg{flex-wrap:wrap;max-width:100%}html.a11y-up .seg button{flex:none}html.a11y-up .b1-btn .em{font-size:24px!important;line-height:1;overflow:hidden}html.a11y-up .ta-add b{flex:0 1 auto!important;min-width:0}html.a11y-up .ta-add{flex-wrap:wrap}html.a11y-up .ta-add .ta-ex{flex:1 1 120px!important}html.a11y-up .hx-th{flex-wrap:wrap;gap:10px 12px}html.a11y-up .hx-th h2{flex:none;min-width:0}html.a11y-up .nx-sh{flex-wrap:wrap;gap:4px 12px}html.a11y-up .nx-sh h3{flex:none}html.a11y-up .crm-ch{flex-wrap:wrap;row-gap:4px}html.a11y-up .crm-ch b{white-space:normal;min-width:0}html.a11y-up .crm-ch .s{margin-left:0}html.a11y-up .cf-prev2 .pf{height:auto;min-height:120px;flex-wrap:wrap;gap:10px}html.a11y-up .cf-prev2 .pf .btn{white-space:normal}html.a11y-up .ps-sg{grid-template-columns:auto repeat(7,minmax(2.6em,1fr));overflow-x:auto;font-size:.8em}html.a11y-up .ps-sg>span{white-space:normal;line-height:1.1;height:auto;min-height:1.95em;padding:.15em .1em;text-align:center}html.a11y-up .ps-vl li>span:first-child{flex-wrap:wrap;row-gap:0}html.a11y-up .ps-vl li>span:first-child b{flex:none;max-width:100%;white-space:normal}html.a11y-up .ps-vl li>span:first-child span{flex:1 1 100%}html.a11y-up .pn-fn>div{min-width:fit-content;max-width:100%;gap:10px}html.a11y-up .pn-fn>div span{min-width:0;overflow-wrap:anywhere}html.a11y-up .pr-ft{flex-wrap:wrap;row-gap:6px}html.a11y-up .pr-ft .st{flex:1 1 100%;overflow-wrap:anywhere}html.a11y-big .nx-rc b{font-size:46px}html.a11y-big .nx-rc small{margin-top:2px}html.a11y-big .nx-band{margin-top:4px;padding:2px 8px}html.a11y-up .ps-or{flex-wrap:wrap;row-gap:0}html.a11y-up .ps-or>*{min-width:0}html.a11y-up .ix-hd,html.a11y-up .ix-ph{height:auto!important;min-height:60px;padding-top:10px;padding-bottom:10px}html.a11y-up .ix-ht b{white-space:normal}html.a11y-up .ix-src li{grid-template-columns:16px minmax(0,1fr)!important;row-gap:2px}html.a11y-up .ix-src li small{grid-column:2;text-align:left;white-space:normal}@media(max-width:767px){html.a11y-big .nx-row .nx-an{grid-column:1/-1}}html.a11y-big .nx-an{overflow-wrap:normal;word-break:normal}html.a11y-big .pn-kv b{font-size:17px!important;white-space:normal}html.a11y-up .ap-tt{flex-wrap:wrap;row-gap:6px}html.a11y-up .ap-tt h3{flex:1 1 0;min-width:60%}html.a11y-big .ap-tt .badge{order:3;flex:none}html.a11y-big .ap-tt h3{flex:1 1 calc(100% - 3em)}html.a11y-up .ap-so{flex-wrap:wrap;max-width:100%}html.a11y-up .ap-so button{flex:1 1 auto;min-width:max-content}html.a11y-big .tk-iah{flex-wrap:wrap}html.a11y-big .tk-iah>div{flex:1 1 calc(100% - 56px)!important;min-width:0!important}html.a11y-big .tk-iah>.btn{margin-left:44px}html.a11y-big .pr-steps li{flex-wrap:wrap}html.a11y-big .pr-steps li .tx{flex:1 1 100%;min-width:0}html.a11y-big .ap-pp li,html.a11y-big .ps-oc,html.a11y-big .ps-op{flex-wrap:wrap}html.a11y-big .cx-st{flex-wrap:wrap}html.a11y-big .cx-st button{height:auto!important;min-height:2.4em;white-space:normal;flex:1 1 auto}html.a11y-big .cell.on,html.a11y-big .cell{flex-wrap:wrap}@media(max-width:767px){html.a11y-big .cf-bgs{grid-template-columns:1fr 1fr!important}html.a11y-big .kpis{grid-template-columns:1fr!important}html.a11y-big .os-ovh{flex-wrap:wrap}html.a11y-big .os-ovh>*{min-width:fit-content;flex:1 1 auto}html.a11y-big .cx-it{grid-template-columns:40px minmax(0,1fr)!important}html.a11y-big .cx-it>:nth-child(3){grid-column:2}}html.a11y-up .pl-flag{height:auto!important;min-height:24px;padding-top:2px;padding-bottom:2px}html.a11y-big .b1-chf>span{height:auto!important;min-height:36px}@media(max-width:767px){html.a11y-big .ag-row{flex-wrap:wrap}html.a11y-big .ag-row>.tx{flex:1 1 calc(100% - 44px);min-width:0}html.a11y-big .b1-ring{flex-direction:column!important;align-items:flex-start!important}html.a11y-big .b1-per{grid-template-columns:1fr!important}html.a11y-big .cn-row{flex-wrap:wrap}html.a11y-big .cn-row>.tx{flex:1 1 100%;min-width:0}html.a11y-big .chn{flex-direction:column}html.a11y-big .chn-t{width:100%}html.a11y-big .un-ft{flex-wrap:wrap}html.a11y-big .un-ft .stk{flex:1 1 auto;min-width:fit-content}html.a11y-big .fl-sum,html.a11y-big .su-4{grid-template-columns:1fr!important}}html.a11y-big .ap-pp b,html.a11y-big .ap-pp li>span:nth-child(2) span{white-space:normal;overflow:visible;text-overflow:clip}html.a11y-big .ap-pp li{flex-wrap:wrap}html.a11y-big .ap-pp li>span:nth-child(2){flex:1 1 0;min-width:fit-content}html.a11y-big .ap-pp em{flex:1 1 100%;text-align:right}html.a11y-big .un-ft{flex-wrap:wrap}html.a11y-big .un-ft .stk{flex:1 1 auto;min-width:fit-content}html.a11y-up .b1-pill{height:auto!important;min-height:30px;padding-top:5px;padding-bottom:5px;white-space:normal}html.a11y-up .b1-tag{line-height:1.35;height:auto}html.a11y-up .b1-chf>span{height:auto!important;min-height:36px}html.a11y-up .nt-ev{width:auto!important;min-width:4.6em;padding-inline:.3em;height:auto!important}html.a11y-up .cn-url{flex-wrap:wrap;height:auto;padding-top:6px;padding-bottom:6px}html.a11y-up .cn-url .sl{flex:1 1 100%;min-width:0;overflow-wrap:anywhere;white-space:normal}html.a11y-up .b1-seg{flex-wrap:wrap}html.a11y-up .b1-seg button{height:auto!important;min-height:30px;padding-top:4px;padding-bottom:4px}html.a11y-up .os-chips>*{height:auto!important;min-height:32px;padding-top:4px;padding-bottom:4px;border-radius:16px;text-align:left}html.a11y-big .vp{width:min(100%,560px)}html.a11y-big .vp.sm{width:min(100%,440px)}html.a11y-big .vp-wave{min-width:60px;flex:1 1 60px}html.a11y-big .pj-ft{flex-wrap:wrap;row-gap:8px}html.a11y-big .pj-who{min-width:0;flex:1 1 100%;display:flex;align-items:center;gap:8px}html.a11y-big .pj-ft .num{margin-left:auto}html.a11y-big .content button{overflow-wrap:break-word}html.a11y-up .b1-btn .em .fe{width:30px!important;height:30px!important}html.a11y-big .b1-chat .em,html.a11y-big button.em{width:auto!important;min-width:42px}html.a11y-big .lg-need{flex-wrap:wrap}html.a11y-big .lg-ac{flex:1 1 100%;min-width:0;max-width:100%}html.a11y-big .nx-upd,html.a11y-big .ql-advbtn{flex-wrap:wrap}html.a11y-big .ql-advbtn>*{min-width:0}html.a11y-big .b1-btn .em{width:auto!important;min-width:44px;height:auto!important;min-height:44px}@media(max-width:767px){html.a11y-big .b1-btn{grid-template-columns:auto 1fr auto!important}html.a11y-big .b1-btn .gr{display:none}html.a11y-big .b1-btn .em{grid-row:1;grid-column:1;width:56px!important;height:56px!important;overflow:hidden}html.a11y-big .b1-btn .em>*{width:30px!important;height:30px!important;font-size:26px!important;line-height:1}html.a11y-big .b1-btn textarea{grid-row:2;grid-column:1/-1}html.a11y-big .b1-btn .b1-x{grid-row:1;grid-column:3}html.a11y-big .b1-btn .meta{grid-row:3;grid-column:1/-1}}@media(max-width:767px){html.a11y-big .tm-ags{grid-template-columns:1fr!important}}
html.a11y-big .nt-ev{width:auto!important;min-width:4.6em;padding-inline:.3em}
html.a11y-big .nt-tag{height:auto;min-height:24px;padding-block:.15em;width:auto!important;max-width:100%;flex:none}html.a11y-big .pl-save{white-space:normal;text-align:center;width:auto!important;display:inline-block;max-width:100%;flex:none}
html.a11y-big .ps-tb.c3,html.a11y-big .ps-tb.c4{grid-template-columns:1fr!important}html.a11y-big .ps-ct{white-space:normal;height:auto;width:auto!important;max-width:100%;flex:none}
html.a11y-light{--on-brand:#0A0A0A!important}html.a11y-light .credits{background:rgba(255,255,255,.78)!important;border-color:rgba(0,0,0,.14)!important;color:#3D3D3D!important}html.a11y-light .credits b,html.a11y-light .credits strong{color:#141414!important}
html.a11y-light .btn.p,html.a11y-light .btn.p svg{color:#0A0A0A!important}
html.a11y-light :focus-visible{outline-color:#15803D!important}
html.a11y-light .wordmark img,html.a11y-light .cf-pbl img{filter:invert(1) hue-rotate(180deg)}
html.a11y-light body{--wabg:#ECECEC!important;--wabub:#FFFFFF!important;--wat:#111111!important;--wat2:#5E665E!important;--wabtn:#007A55!important}html.a11y-light .wa-bub .whm{color:#1a1a1a!important}
html.a11y-light .tc-sh{background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,transparent 22%,transparent 34%,rgba(10,10,12,.8) 58%,rgba(10,10,12,.97) 100%)!important}html.a11y-light .tc-now{color:color-mix(in srgb,var(--sc) 62%,#fff)!important}html.a11y-light .tc-l{color:#7BEA5C!important}html.a11y-light .toast button{color:#86EFAC!important}html.a11y-light .toast button:hover{background:rgba(255,255,255,.1)!important}html.a11y-light .hd-i{color:#B42318!important;background:rgba(180,35,24,.1)!important}/* vidro no claro: cartão dentro de painel fica mais claro que o painel e com fio, nunca cinza cheio (parecia desligado) */html.a11y-light.lg :is(.crm-card,.os-tile,.pn-ti,.tk-card,.ta-w,.b1-ring,.cn-opt,.cn-way,.cn-models>button,.cx-it,.ix-new,.pj-new,.ap-so,.b1-card,.b1-gate,.b1-kpis>div,.b1-rule,.cf-msg,.crm-next,.cx-lock,.nx-cf,.ql-row,.tq-card,label.choice,.ta-r.sug,.su-4>div,.su-3>div,.cg-cp>.box,.cv-sys):not([aria-checked=true]):not([aria-current=true]):not([aria-pressed=true]):not(:has(input:checked)){background-color:rgba(255,255,255,.8)!important;box-shadow:inset 0 0 0 1px rgba(20,20,20,.08),0 1px 2px rgba(28,28,28,.05)!important}html.a11y-light.lg :is(.crm-card,.os-tile,.pn-ti,.tk-card,.ta-w,.b1-ring,.cn-opt,.cn-way,.cn-models>button,.cx-it,.ix-new,.pj-new,.ap-so,.b1-card,.b1-gate,.b1-kpis>div,.b1-rule,.cf-msg,.crm-next,.cx-lock,.nx-cf,.ql-row,.tq-card,label.choice,.ta-r.sug,.su-4>div,.su-3>div,.cg-cp>.box,.cv-sys):not([aria-checked=true]):not([aria-current=true]):not([aria-pressed=true]):not(:has(input:checked)):hover{background-color:#fff!important;box-shadow:inset 0 0 0 1px rgba(20,20,20,.12),0 6px 16px rgba(28,28,28,.08)!important}html.a11y-light.lg :is(.b1-ring,.cn-opt,.cn-models>button)[aria-pressed=true],html.a11y-light.lg :is(.b1-ring,.cn-opt,.cn-models>button)[aria-checked=true]{background-color:#fff!important}html.a11y-light .pl-save{color:#14532D!important}html.a11y-light .pn-pk rect{fill:#141414!important}html.a11y-light .pn-pk text{fill:#fff!important}html.a11y-light :is(select.inp,select){background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23525252' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")!important}html.a11y-light :is(select.inp,select):focus{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23141414' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m18 15-6-6-6 6'/%3E%3C/svg%3E")!important}html.a11y-light .nx-st.bad{color:#A8150F!important}html.a11y-light .nx-st.ok{color:#12602F!important}html.a11y-light .nx-st.warn{color:#6B4E00!important}html.a11y-light{--danger-ink:#AE1A12!important;--ok-ink:#12602F!important;--warn-ink:#6B4E00!important}html.a11y-light .inp:focus{border-color:#1E8400!important}html.a11y-light.lg :is(input.inp,textarea.inp,select.inp):not(:focus){border-color:rgba(20,20,20,.46)!important}html.a11y-light .tc-in,html.a11y-light .tc-in h4{color:#fff!important}html.a11y-light .tc-in p{color:rgba(255,255,255,.8)!important}html.a11y-light .tc-st,html.a11y-light .tc-susp,html.a11y-light .tc-susp b{color:#fff!important}html.a11y-light .tc-st{background:rgba(12,12,14,.5)!important}html.a11y-light .tc-susp{background:rgba(16,16,18,.66)!important}html.a11y-light .tc-susp span{color:rgba(255,255,255,.8)!important}html.a11y-light .tcx{color:#fff!important}
html.a11y-light .strip{color:#F5F5F5;--t1:#F5F5F5!important;--t15:#D4D4D4!important;--t2:#C8C8C8!important;--t3:#B0B0B0!important;--t4:#969696!important;--line:rgba(255,255,255,.1)!important;--line2:rgba(255,255,255,.18)!important;--s1:#1C1C1C!important;--s2:#232323!important;--s3:#2C2C2C!important;--s4:#383838!important}
html.a11y-light .switch span{background:#D4D4D4}html.a11y-light .switch span::after{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}html.a11y-light .switch input:checked+span{background:#15803D}html.a11y-light .switch input:checked+span::after{background:#fff}
html.a11y-ul .content a:not([class]),html.a11y-ul .content p a,html.a11y-ul .small a,html.a11y-ul .md a,html.a11y-ul .content li>a:not([class]){text-decoration:underline;text-underline-offset:3px}
html.a11y-tg .btn,html.a11y-tg .chip,html.a11y-tg .pi,html.a11y-tg .tabs a,html.a11y-tg nav a{min-height:44px}
html.a11y-tg .iconbtn{min-width:44px;min-height:44px}
html.a11y-rm *,html.a11y-rm *::before,html.a11y-rm *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
html.a11y-big .ap-mt{flex-wrap:wrap;row-gap:4px}html.a11y-big .cx-it .nm{flex-wrap:wrap;overflow:visible!important;white-space:normal!important}html.a11y-big .cf-seg{display:flex;flex-wrap:wrap;width:auto;max-width:100%}html.a11y-big .content .small{white-space:normal;overflow-wrap:anywhere}
html.a11y-big .btn,html.a11y-big .chip{height:auto;min-height:var(--h);padding-top:6px;padding-bottom:6px}
.toast .toast-x{margin-left:4px;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:none;border:0;color:inherit;opacity:.8;cursor:pointer}
#a11y-lb{position:fixed;right:24px;bottom:96px;z-index:89}
.a11y-lbb{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--s2);color:var(--t1);border:1px solid var(--line2);box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}
.a11y-lbb svg{width:22px;height:22px}
#vlibras-access-wrapper{display:none!important}
html:not(.vl-ab) body>:is([vw],[id*="vlibras"],[class*="vlibras"],[class*="vpw-"],[class*="vw-plugin"]){clip-path:inset(50%)!important;pointer-events:none!important}
[vw] [vw-access-button]{position:fixed!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;overflow:hidden!important}
.a11y{display:flex;flex-direction:column;gap:14px;max-width:780px}
.a11y .a11y-card{margin:0}
.a11y-h{display:flex;gap:12px;align-items:flex-start;margin-bottom:16px}.a11y-h h2{font-size:16px;font-weight:600;margin:2px 0 4px}.a11y-h p{color:var(--t2);font-size:14px;line-height:1.5;margin:0}
.a11y-i{flex:none;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:var(--s3);color:var(--t1)}
.a11y-th{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:6px}
.a11y-tc{display:flex;flex-direction:column;gap:10px;padding:10px;border-radius:var(--r3);border:1px solid var(--line2);background:var(--s1);color:var(--t1);font:inherit;text-align:left;cursor:pointer;min-width:0}
.a11y-tc[aria-checked=true]{border-color:var(--brand);box-shadow:0 0 0 1px var(--brand)}
.a11y-pv{width:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:6px;height:54px;border-radius:8px;padding:0 12px;border:1px solid var(--line)}
.a11y-pv i{display:block;height:6px;border-radius:4px;width:70%}.a11y-pv i+i{width:45%}
.a11y-pv.dk{background:#141414}.a11y-pv.dk i{background:#5A5A5A}
.a11y-pv.lt{background:#F4F4F4}.a11y-pv.lt i{background:#9A9A9A}
.a11y-pv.au{background:linear-gradient(90deg,#141414 50%,#F4F4F4 50%)}.a11y-pv.au i{background:#8A8A8A}
.a11y-tl{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.3;min-width:0}
.a11y-rd{flex:none;width:16px;height:16px;border-radius:50%;border:1.5px solid var(--t3);margin-top:1px}
.a11y-tc[aria-checked=true] .a11y-rd{border:5px solid var(--brand)}
.a11y-note{display:flex;gap:8px;align-items:flex-start;color:var(--t2);font-size:13.5px;margin:10px 0 0}.a11y-note svg{flex:none;margin-top:2px}
.a11y-row{display:flex;align-items:center;gap:16px;justify-content:space-between;padding:14px 0;border-top:1px solid var(--line);cursor:pointer}
.a11y-card>.a11y-row:first-of-type{border-top:0}.a11y-th+.a11y-row,.a11y-note+.a11y-row{margin-top:10px;border-top:1px solid var(--line)}
.a11y-rt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.a11y-rt b{font-weight:500;font-size:14.5px}.a11y-rt span{color:var(--t2);font-size:13px;line-height:1.4}
.a11y-row .switch{flex:none}
.a11y-sz{display:flex;align-items:center;gap:12px}
.a11y-sl{flex:1;position:relative;padding:0 0 30px;min-width:0}
.a11y-sl input{width:100%;-webkit-appearance:none;appearance:none;height:22px;background:transparent;margin:0;cursor:pointer;--p:calc(var(--i,0)*25%)}
.a11y-sl input::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:var(--s4)}
.a11y-sl input::-moz-range-track{height:4px;border-radius:4px;background:var(--s4)}
.a11y-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:1px solid rgba(0,0,0,.2);margin-top:-9px;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.a11y-sl input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:1px solid rgba(0,0,0,.2)}
.a11y-tk{position:absolute;left:11px;right:11px;top:30px;height:16px}
.a11y-tk span{position:absolute;transform:translateX(-50%);font-size:.75rem;color:var(--t3);white-space:nowrap;font-variant-numeric:tabular-nums}
.a11y-tk span.on{color:var(--t1);font-weight:600}
.a11y-ex{margin:12px 0 0;color:var(--t2);font-size:14px}
.a11y-f{display:flex;align-items:center;gap:16px;justify-content:space-between;padding-top:4px}.a11y-row+.a11y-f{border-top:1px solid var(--line);padding-top:14px}
.a11y-f[aria-disabled=true]{opacity:.5;pointer-events:none}
.a11y-lb2{font-size:14.5px;font-weight:500;flex:none}
.a11y-seg{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:4px;padding:4px;border-radius:var(--r3);background:var(--s2);border:1px solid var(--line);min-width:min(100%,360px)}
.a11y-seg button{border:0;background:none;color:var(--t2);font:inherit;font-size:13.5px;font-weight:500;padding:8px 8px;border-radius:var(--r2);cursor:pointer;line-height:1.25;min-height:36px}
.a11y-seg button[aria-checked=true]{background:var(--t1);color:var(--s0)}
.a11y-end{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:4px 0 8px}
.a11y-kl{display:flex;flex-direction:column}.a11y-kl>div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}.a11y-kl kbd{display:inline-block;min-width:24px;padding:2px 7px;margin-right:4px;border-radius:6px;border:1px solid var(--line2);background:var(--s2);font:inherit;font-size:12.5px;text-align:center}
@media(max-width:767px){.a11y-th{grid-template-columns:1fr;gap:8px}.a11y-tc{flex-direction:row;align-items:center;padding:8px 12px 8px 8px;gap:12px}.a11y-pv{width:64px;height:40px;flex:none;padding:0 8px;gap:5px}.a11y-tl{font-size:14.5px;flex-direction:row;align-items:center;gap:10px}.a11y-rd{margin-top:0}.a11y-seg.long{grid-template-columns:1fr}.a11y-seg.long button{text-align:left;padding:10px 12px}
 .a11y-f{flex-direction:column;align-items:stretch;gap:8px}.a11y-seg{min-width:0;width:100%}.a11y-keys{display:none}.a11y-h{gap:10px}}
@media(pointer:coarse){.a11y-keys{display:none}}
@media(max-width:767px){html.a11y-big .a11y-th{grid-template-columns:1fr}html.a11y-big .a11y-tc{flex-direction:row;align-items:center}html.a11y-big .a11y-pv{width:72px;flex:none}html.a11y-big .a11y-tl{flex-direction:row}html.a11y-big .a11y-seg{grid-template-columns:1fr}}
`;document.head.appendChild(css);
/* ícone do slider com valor atual */
apply(false);
})();
;(function(){const s=document.createElement('style');s.dataset.a11y='vl';s.textContent='html.vl-off [class*="vw-text"],html.vl-off [class*="vw-"]:not(#a11y-lb):not(#a11y-lb *){outline:none!important;box-shadow:none!important;background-image:none!important;cursor:auto!important}';document.head.appendChild(s)})();
