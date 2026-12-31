/* Vidro líquido, versão 2: refração na beirada (Chrome e Edge), luz que segue o ponteiro e gota que escorre no menu do celular.
   Só age com html.lg. Sem este arquivo o vidro continua inteiro, só perde o movimento. */
(()=>{
const H=document.documentElement,root=document.getElementById('root');if(!root)return;
const lig=()=>H.classList.contains('lg');
const T=window.LQ_TESTE||'';
/* a lente por filtro SVG (url) no backdrop-filter às vezes não desenha nada no Chrome, nem o desfoque, e o navegador não avisa. Fica só para teste (LQ_TESTE='cheio'); o vidro usa o desfoque do CSS em todo navegador */
const chromium=T==='cheio'&&/Chrome\/\d/.test(navigator.userAgent);
const menos=q=>{try{return matchMedia(q).matches}catch(e){return false}};
const parado=()=>menos('(prefers-reduced-motion: reduce)')||H.classList.contains('a11y-rm');
const opaco=()=>menos('(prefers-reduced-transparency: reduce)');

/* ---------- refração: um filtro por tamanho, no máximo 3 superfícies de cada vez ---------- */
const NS='http://www.w3.org/2000/svg';let svg=null;const cache=new Map();
function mapa(w,h,r,bz){ // r e g: para onde a luz dobra; b: onde é beirada
 const k=Math.max(w,h)>560?.34:.5,W=Math.max(8,Math.round(w*k)),Hh=Math.max(8,Math.round(h*k)),c=document.createElement('canvas');c.width=W;c.height=Hh;
 const x=c.getContext('2d'),im=x.createImageData(W,Hh),D=im.data,hw=w/2,hh=h/2,R=Math.min(r,hw,hh);
 for(let i=3;i<D.length;i+=4)D[i]=255;
 const px=(X,Y,a,b,m)=>{const o=(Y*W+X)*4;D[o]=a;D[o+1]=b;D[o+2]=m};
 for(let Y=0;Y<Math.ceil(Hh/2);Y++)for(let X=0;X<Math.ceil(W/2);X++){
  const ax=hw-(X+.5)/k,ay=hh-(Y+.5)/k,qx=ax-(hw-R),qy=ay-(hh-R);let d,nx,ny;
  if(qx>0&&qy>0){const l=Math.hypot(qx,qy)||1;d=R-l;nx=qx/l;ny=qy/l}else if(qx>qy){d=R-qx;nx=1;ny=0}else{d=R-qy;nx=0;ny=1}
  const t=Math.min(1,Math.max(0,d/bz)),u=1-t,m=1-Math.sqrt(1-u*u*.999),A=m*127,mk=Math.min(255,Math.round(255*Math.min(1,u*1.7)));
  const vx=A*nx,vy=A*ny,X2=W-1-X,Y2=Hh-1-Y; // no canto de cima à esquerda a normal aponta para (-,-): lê de dentro, (+,+)
  px(X,Y,128+vx,128+vy,mk);px(X2,Y,128-vx,128+vy,mk);px(X,Y2,128+vx,128-vy,mk);px(X2,Y2,128-vx,128-vy,mk)}
 x.putImageData(im,0,0);return c.toDataURL()}
function filtro(w,h,r,o){
 if(o.cor&&H.classList.contains('a11y-light'))o={...o,cor:0,n:o.n+'c'}; // no claro a franja de cor pareceria sujeira
 const id=`lq-${w}-${h}-${r}-${o.n}`;if(cache.has(id)){const v=cache.get(id);cache.delete(id);cache.set(id,v);return id}
 if(!svg){svg=document.createElementNS(NS,'svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.appendChild(svg)}
 const m=mapa(w,h,r,o.bz),cor=(k,s,a)=>`<feDisplacementMap in="s" in2="m" scale="${s}" xChannelSelector="R" yChannelSelector="G" result="d${k}"/><feColorMatrix in="d${k}" type="matrix" values="${a}" result="c${k}"/>`;
 const dobra=o.cor?cor(1,o.s,'1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0')+cor(2,o.s*.93,'0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0')+cor(3,o.s*.86,'0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0')+'<feBlend in="c1" in2="c2" mode="screen" result="c12"/><feBlend in="c12" in2="c3" mode="screen" result="d"/>'
  :`<feDisplacementMap in="s" in2="m" scale="${o.s}" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
 const g=document.createElementNS(NS,'g');g.innerHTML=`<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${m}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${o.bb}" result="s"/>${dobra}<feGaussianBlur in="SourceGraphic" stdDeviation="${o.b}" result="b"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0" result="k"/><feComposite in="d" in2="k" operator="in" result="e"/><feMerge><feMergeNode in="b"/><feMergeNode in="e"/></feMerge></filter>`;
 svg.appendChild(g);cache.set(id,g);
 if(cache.size>14){const v=cache.keys().next().value;cache.get(v).remove();cache.delete(v)}
 return id}
const SUP=[['.bnav',{n:'n',bz:16,s:52,b:9,bb:.6,cor:1},'nav'],['.pop',{n:'p',cr:.5,bz:26,s:74,b:13,bb:.7}],['.palette',{n:'l',bz:32,s:96,b:14,bb:.8}],['.modal',{n:'m',bz:32,s:96,b:14,bb:.8}],['.drawer',{n:'g',bz:32,s:96,b:15,bb:.8}]];
/* aparelho que não aguenta: se os quadros passam de 26 ms com a lente ligada, ela sai e fica o vidro com desfoque simples até fechar a aba */
let nivel=1;try{if(T!=='cheio'&&sessionStorage.getItem('lq-simples')==='1')nivel=0}catch(e){}
let vendo=0;
function vigia(espera){if(vendo||T==='cheio'||!nivel)return;vendo=1;setTimeout(()=>{const Q=[];let a=0;const f=t=>{if(document.hidden){vendo=0;return}if(a)Q.push(t-a);a=t;if(Q.length<14){requestAnimationFrame(f);return}
  vendo=0;Q.sort((x,y)=>x-y);if(Q[7]>26){nivel=0;try{sessionStorage.setItem('lq-simples','1')}catch(e){}refrata()}};requestAnimationFrame(f)},espera)}
/* com um painel de lente aberto o fundo descansa, para a lente não ser refeita 10 vezes por segundo; ao fechar, a luz segue de onde parou */
let desc=0;const luzes=()=>[document.getElementById('ho-aura'),document.querySelector('.lg-aura')].flatMap(e=>e?e.getAnimations({subtree:true}):[]);
function descansa(v){if(v&&!desc){desc=performance.now();H.classList.add('aura-off')}else if(!v&&desc){const d=performance.now()-desc;desc=0;for(const x of luzes())if(x.__b!==undefined)x.__b+=d;H.classList.remove('aura-off')}}
/* o painel abre com desfoque simples; a lente acende quando a abertura terminou e a página está parada */
function acende(e){if(e.__esp)return;e.__esp=1;setTimeout(()=>{const f=()=>{e.__ok=1;e.__esp=0;if(e.isConnected)refrata()};window.requestIdleCallback?requestIdleCallback(f,{timeout:500}):f()},T==='cheio'?0:300)}
function refrata(){
 if(!chromium){descansa(lig()&&!!root.querySelector('.cbp,.drawer,.modal,.palette,.pop'));return}const on=lig()&&!opaco()&&!!nivel;let n=0,painel=false;
 for(const [q,o,tipo] of SUP){const e=root.querySelector(q);if(!e)continue;
  const w=e.offsetWidth,h=e.offsetHeight;if(!on||(tipo==='nav'&&root.querySelector('.cbp,.drawer,.modal,.palette'))||!w||!h||n>=3||(tipo!=='nav'&&w>=innerWidth-2)){if(e.dataset.lq){delete e.dataset.lq;['backdrop-filter','--lq-f'].forEach(p=>e.style.removeProperty(p))}continue}
  n++;if(tipo!=='nav'){painel=true;if(!e.dataset.lq&&!e.__ok){acende(e);continue}}const r=Math.round(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0),id=filtro(w,h,r,o);if(e.dataset.lq===id)continue;e.dataset.lq=id;if(tipo!=='nav')vigia(350);
  if(tipo==='nav')e.style.setProperty('--lq-f',`url(#${id})`);else e.style.setProperty('backdrop-filter',`url(#${id}) saturate(${o.cr||1.6})`,'important')}
 descansa(painel||(lig()&&!!root.querySelector('.cbp,.drawer,.modal,.palette,.pop')))}

/* ---------- gota do menu do celular: escorre de um item para o outro ---------- */
let gX=null;
function gota(){const n=root.querySelector('.bnav'),a=n&&n.offsetWidth&&n.querySelector('[aria-current=page]');if(!lig()||!a){gX=null;return}
 const x=a.offsetLeft;if(gX!=null&&gX!==x&&!parado()&&a.animate){const d=gX-x,f=Math.min(1.5,1+Math.abs(d)/260);
  try{a.animate([{transform:`translateX(${d}px)`},{transform:`translateX(${d*.42}px) scale(${f},.84)`,offset:.42},{transform:`translateX(${-Math.sign(d)*5}px) scale(.96,1.03)`,offset:.78},{transform:'none'}],{duration:440,easing:'cubic-bezier(.3,.7,.3,1)',pseudoElement:'::before'})}catch(e){}}
 gX=x}

/* ---------- luz que segue o ponteiro ---------- */
const ALTO='.pop,.palette,.modal,.drawer,.cbp,.cb-col,.toast',VIDRO=ALTO+',.top,.bnav,.card,.tblwrap,.list,.tk-card,.crm-col,.db2-side,.tc2 .tc-fr,.tc-new,.pv-l,.pr-card,.cx:not(.open),.chn,.chm-wrap,.cvp-hero,.pm-map,.k-caminho,.ap-new,.ap-tc,.ap-card,.cf-me,.cf-nav,.cf-card:not(.cf-see),.cf-sec,.lj-ft,.lj-top,.lj-c,.lg-vit,.lg-need,.nt-card,.cn-card,.ta-w,.btn.s,.phx-k';
const L=document.createElement('div');L.id='lq-luz';L.setAttribute('aria-hidden','true');L.innerHTML='<i></i><b><i></i></b>';document.body.appendChild(L);const [g1,bb]=L.children,g2=bb.firstChild;
let alvo=null,ex=0,ey=0,raf=0,ret=null,solta=0;
/* a moldura de luz acompanha o tamanho da peça: se o cartão cresce ou encolhe com o ponteiro parado, mede de novo na hora */
const ro=window.ResizeObserver?new ResizeObserver(()=>{if(alvo&&ret){ret=null;mede();if(ret)pede()}}):null,olha=()=>{if(!ro)return;ro.disconnect();if(alvo){ro.observe(alvo);const c=root.querySelector('.content');if(c&&c!==alvo)ro.observe(c)}};
let ronda=0;const confere=()=>{if(!alvo){clearInterval(ronda);ronda=0;return}if(!alvo.isConnected){apaga();return}const r=alvo.getBoundingClientRect();if(ret&&(Math.abs(r.width-ret.width)>1||Math.abs(r.height-ret.height)>1||Math.abs(r.left-ret.left)>1||Math.abs(r.top-ret.top)>1)){ret=null;pede()}};addEventListener('hashchange',()=>{if(alvo)apaga()});
function apaga(){alvo=null;ret=null;olha();L.classList.remove('on')}
function mede(){const r=alvo.getBoundingClientRect();if(r.width<4||r.height<4){apaga();return}
 let t=0,b=innerHeight,l=0,d=innerWidth,p=alvo.parentElement;while(p&&p!==root){const c=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(c.overflowY+c.overflowX)){const q=p.getBoundingClientRect();t=Math.max(t,q.top);b=Math.min(b,q.bottom);l=Math.max(l,q.left);d=Math.min(d,q.right)}p=p.parentElement}
 if(!alvo.matches(ALTO+',.top,.bnav')){const f=document.querySelector('.top');if(f)t=Math.max(t,f.getBoundingClientRect().bottom);const n=document.querySelector('.bnav');if(n&&n.offsetWidth)b=Math.min(b,n.getBoundingClientRect().top)}
 if(!ronda)ronda=setInterval(confere,250);ret=r;L.style.width=r.width+'px';L.style.height=r.height+'px';L.style.transform=`translate(${r.left}px,${r.top}px)`;L.style.borderRadius=getComputedStyle(alvo).borderRadius;
 const c=[t-r.top,r.right-d,r.bottom-b,l-r.left].map(v=>Math.max(0,v));L.style.clipPath=c.some(v=>v>0)?`inset(${c.map(v=>v+'px').join(' ')})`:'none'}
function passo(){raf=0;if(!alvo||!alvo.isConnected||!lig()){apaga();return}if(!ret)mede();if(!ret)return;const t=`translate(${ex-ret.left}px,${ey-ret.top}px)`;g1.style.transform=g2.style.transform=t;L.classList.add('on')}
const pede=()=>{if(!raf)raf=requestAnimationFrame(passo)};
function acha(e){const x=e.target&&e.target.closest?e.target.closest(VIDRO):null;return x&&!x.closest('.strip')?x:null}
addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!lig())return;ex=e.clientX;ey=e.clientY;const a=acha(e);if(a!==alvo){if(!a){apaga();return}alvo=a;ret=null;olha();L.classList.toggle('alto',a.matches(ALTO))}if(alvo)pede()},{passive:true});
addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||!lig())return;const a=acha(e);if(!a)return;clearTimeout(solta);alvo=a;ret=null;olha();ex=e.clientX;ey=e.clientY;L.classList.toggle('alto',a.matches(ALTO));L.classList.remove('toque');void L.offsetWidth;L.classList.add('toque');pede();solta=setTimeout(apaga,620)},{passive:true});
document.addEventListener('mouseleave',apaga);
let rol=0;addEventListener('scroll',()=>{if(alvo)apaga();if(chromium&&rol<3&&nivel&&!vendo&&root.querySelector('.bnav[data-lq]')){rol++;vigia(60)}},{passive:true,capture:true});

/* ---------- liga em tudo ---------- */
/* altura real da barra solta, para os avisos ficarem acima dela */
let bA=0;function barra(){const n=root.querySelector('.bnav');if(!lig()||!n||!n.offsetHeight)return;const v=Math.round(innerHeight-n.getBoundingClientRect().top);if(v>30&&v!==bA){bA=v;H.style.setProperty('--lq-barra',v+'px')}}
let fila=0;const tudo=()=>{fila=0;barra();refrata();gota();if(alvo&&!alvo.isConnected)apaga()};
const chama=()=>{if(!fila){fila=1;queueMicrotask(tudo)}};
new MutationObserver(chama).observe(root,{childList:true});
new MutationObserver(chama).observe(H,{attributes:true,attributeFilter:['class']});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(chama,120)});addEventListener('hashchange',()=>setTimeout(chama,30));
chama();window.LQ={refrata,filtro,chromium,cache};
})();
