/* IAgente vivo: dá movimento às fotos dos IAgentes fictícios. Sem dependências.
   <iagente-vivo quem="rita"><img src="img/iagentes/rita/rosto.webp" alt=""></iagente-vivo>
   A foto aparece na hora. O movimento entra por cima quando está na tela, e só então os arquivos são baixados.
   Com "Reduzir movimento" ou economia de dados, fica só a foto. */
(()=>{
if(window.IAgenteVivo)return;
const CFG=window.IAGENTES_META||{},LISO=.62; // lado do recorte "rosto.webp" dentro da foto inteira
const EU=window.IAgenteVivo={base:window.IAGENTES_BASE||'img/iagentes/',parado:false,todos:()=>[...VIVOS]};
const VIVOS=new Set(),VISTOS=new Set(),ATLAS=new Map(),ESTADO=new Map(),FILA=[];let baixando=0,px=null,py=null,mexeu=-1e9,toque=false,rodando=0,ant=0;
const quieto=()=>EU.parado||matchMedia('(prefers-reduced-motion: reduce)').matches||!!(navigator.connection&&navigator.connection.saveData);
/* ---- arquivos: no máximo 2 downloads por vez, cada um uma vez só ---- */
function traz(quem,n){const k=quem+'/'+n;let a=ATLAS.get(k);if(a)return a;
 a={img:null,erro:false,espera:[]};ATLAS.set(k,a);FILA.push([k,a]);puxa();return a}
function puxa(){while(baixando<2&&FILA.length){const [k,a]=FILA.shift(),i=new Image();baixando++;i.decoding='async';
  const fim=ok=>{baixando--;if(ok)a.img=i;else a.erro=true;a.espera.splice(0).forEach(f=>f(ok));puxa();acorda()};
  i.onload=()=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>fim(true));i.onerror=()=>fim(false);i.src=EU.base+k+'.webp'}}
const pronto=a=>a.img?Promise.resolve(true):a.erro?Promise.resolve(false):new Promise(r=>a.espera.push(r));
/* doze segundos sem ninguém dela na tela e a folha é solta, para a memória voltar */
const limpa=()=>{const uso=new Set();VISTOS.forEach(e=>{uso.add(e.A);uso.add(e.P);uso.add(e.G)});ATLAS.forEach((a,k)=>{if(!a.img||uso.has(a)){a.fora=0;return}a.fora=(a.fora||0)+1;if(a.fora>10){a.img=null;ATLAS.delete(k)}})};
/* ---- máscara: as bordas do recorte somem na foto parada ---- */
const MASC=new Map();
function mascara(w,h,topo,k){const c=k+w+'x'+h;let m=MASC.get(c);if(m)return m;m=document.createElement('canvas');m.width=w;m.height=h;const g=m.getContext('2d');g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';
 const f=.11,H=g.createLinearGradient(0,0,w,0);[[0,0],[f,1],[1-f,1],[1,0]].forEach(([p,a])=>H.addColorStop(p,`rgba(0,0,0,${a})`));g.fillStyle=H;g.fillRect(0,0,w,h);
 const V=g.createLinearGradient(0,0,0,h);[[0,topo?1:0],[f,1],[1-f,1],[1,0]].forEach(([p,a])=>V.addColorStop(p,`rgba(0,0,0,${a})`));g.fillStyle=V;g.fillRect(0,0,w,h);MASC.set(c,m);return m}
const folha=document.createElement('canvas'),fg=folha.getContext('2d');
/* as pálpebras são montadas à parte e as bordas somem aos poucos, para não ficar linha na testa nem na bochecha */
const palp=document.createElement('canvas'),pg=palp.getContext('2d');
const VEU=new Map();
function veu(w,h){const c=w+'x'+h;let m=VEU.get(c);if(m)return m;m=document.createElement('canvas');m.width=w;m.height=h;const g=m.getContext('2d');g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';
 [[w,0,.1],[0,h,.2]].forEach(([x,y,f])=>{const G=g.createLinearGradient(0,0,x,y);for(let i=0;i<=10;i++){const t=i/10,a=t*t*(3-2*t);G.addColorStop(.03+t*(f-.03),`rgba(0,0,0,${a})`);G.addColorStop(1-.03-t*(f-.03),`rgba(0,0,0,${a})`)}G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,w,h)});VEU.set(c,m);return m}
const filaD=[];
const novo=()=>({x:.5,y:.5});
/* ---- o elemento ---- */
class Vivo extends HTMLElement{
 static get observedAttributes(){return['quem']}
 connectedCallback(){if(this._on)return;this._on=1;this.quem=this.getAttribute('quem')||'';this.f=this.querySelector('img');
  if(!this.f){this._on=0;if(!this._w){this._w=new MutationObserver(()=>{if(this.isConnected&&this.querySelector('img')){this._w.disconnect();this._w=null;this.connectedCallback()}});this._w.observe(this,{childList:true,subtree:true})}return} // escrito direto no HTML: a foto chega logo depois
  if(!CFG[this.quem])return;
  this.m=CFG[this.quem];const e=ESTADO.get(this.quem)||novo();this.x=e.x;this.y=e.y;this.ax=.5;this.ay=.5;this.b=0;this.pisca=-1;this.prox=performance.now()+900+Math.random()*3200;
  this.lento=70+Math.random()*50;this.espera=0;this.g=-1;this.q=0;this.aq=0;this.vago=performance.now()+1500+Math.random()*4000;this.suja=1;
  VIVOS.add(this);olho.observe(this);tam.observe(this.f);
  // se a tela foi redesenhada, volta já no mesmo olhar, sem piscar a foto parada
  if(ESTADO.has(this.quem)&&!quieto()&&this.mede()){const p=ATLAS.get(this.quem+'/'+(this.grande?'olhar':'mini'));if(p&&p.img){this.carrega();this.desenha()}}
  if(this.hasAttribute('sorri')){this._h=()=>{if(!quieto())this.gesto('sorriso',1300)};(this.closest('[data-vivo-area]')||this.closest('a,button')||this).addEventListener('pointerenter',this._h)}}
 disconnectedCallback(){this._on=0;VIVOS.delete(this);VISTOS.delete(this);olho.unobserve(this);if(this.f)tam.unobserve(this.f);this.para=0;clearTimeout(this._r);clearTimeout(this._t);this._f=(this._f||0)+1;if(this.c){this.c.remove();this.c=null}
  if(this._h){(this.closest('[data-vivo-area]')||this.closest('a,button')||this).removeEventListener('pointerenter',this._h);this._h=null}}
 attributeChangedCallback(n,a,b){if(this._on&&a!==null&&a!==b){this.disconnectedCallback();this.connectedCallback()}}
 mede(){const r=this.f.getBoundingClientRect();if(r.width<1)return false;const s=getComputedStyle(this.f),d=Math.min(2,devicePixelRatio||1);this.r=r;
  const w=Math.round(this.f.clientWidth*d),h=Math.round(this.f.clientHeight*d);
  if(!this.c){this.c=document.createElement('canvas');this.c.setAttribute('aria-hidden','true');this.append(this.c);this.k=this.c.getContext('2d')}
  if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h;this.suja=1}
  const st=this.c.style,bl=parseFloat(s.borderLeftWidth)||0,bt=parseFloat(s.borderTopWidth)||0;
  /* 3.28.1.2 · só escreve o que mudou: escrever o mesmo valor também obriga o navegador a refazer a página */
  const sv=(k,v)=>{if(st[k]!==v)st[k]=v};sv('width',this.f.clientWidth+'px');sv('height',this.f.clientHeight+'px');sv('left',this.f.offsetLeft+bl+'px');sv('top',this.f.offsetTop+bt+'px');
  sv('borderRadius',bl?`calc(${s.borderTopLeftRadius} - ${bl}px)`:s.borderTopLeftRadius);
  // mesma conta do object-fit: cover da foto
  const rosto=/rosto\.webp/.test(this.f.currentSrc||this.f.src),cx=rosto?this.m.rosto[0]-LISO/2:0,cy=rosto?Math.max(0,this.m.rosto[1]-LISO*.5):0,lado=rosto?LISO:1,L=Math.max(w,h),o=s.objectPosition.split(' '),p=v=>/%/.test(v)?parseFloat(v)/100:.5;
  this.e=L/lado;this.ox=(w-L)*p(o[0])-cx*this.e;this.oy=(h-L)*p(o[1]||'50%')-cy*this.e;
  this.grande=this.e>270;return true}
 carrega(){const g=this.grande;this.A=traz(this.quem,g?'olhar':'mini');this.P=traz(this.quem,g?'piscar':'mini-piscar');this.n=g?this.m.n:this.m.nm}
 alvo(t){if(this.g>=0){this.ax=this.ay=.5;return}
  const dura=toque?1500:3200;
  if(px!==null&&t-mexeu<dura){if(t<this.espera)return;const r=this.r,z=Math.max(90,r.width*.75),dx=px-(r.left+r.width/2),dy=py-(r.top+r.height*.4),v=u=>Math.max(-1,Math.min(1,u/z*(1.25-.25*Math.min(1,Math.abs(u/z))))),n=this.n-1;
   const X=Math.round((.5+v(dx)/2)*n)/n,Y=Math.round((.5+v(dy)/2)*n)/n;this.ax=X;this.ay=Y}
  else if(t>this.vago){const p=[[.5,.5],[.5,.5],[.5,.5],[0,.5],[1,.5],[1,0],[0,0],[.5,1]],k=p[Math.random()*p.length|0];this.ax=k[0];this.ay=k[1];this.vago=t+1400+Math.random()*3600}
  else if(px!==null&&t-mexeu<dura+60){this.ax=this.ay=.5}}
 passo(t,dt){this.alvo(t);const k=1-Math.exp(-dt/this.lento),x=this.x,y=this.y,b=this.b,q=this.q,d=Math.abs(this.ax-x)+Math.abs(this.ay-y);
  this.x+=(this.ax-x)*k;this.y+=(this.ay-y)*k;if(Math.abs(this.ax-this.x)<.006)this.x=this.ax;if(Math.abs(this.ay-this.y)<.006)this.y=this.ay;
  if(this.pisca<0&&this.g<0&&(t>this.prox||(d>.75&&t>this.prox-1600)))this.pisca=t;
  this.b=0;if(this.pisca>=0){const u=(t-this.pisca)/190;if(u>=1){this.pisca=-1;this.prox=t+2000+Math.random()*3800}else{this.b=Math.min(1,Math.sin(Math.PI*u)*2.6);if(dt>34)this.b=Math.round(this.b)}}
  const meio=Math.abs(this.x-.5)<.02&&Math.abs(this.y-.5)<.02;this.q+=((this.g>=0&&meio?this.aq:0)-q)*(1-Math.exp(-dt/55));if(this.q<.03&&this.aq===0)this.q=0;
  ESTADO.set(this.quem,{x:this.x,y:this.y});
  return this.suja||x!==this.x||y!==this.y||b!==this.b||Math.abs(q-this.q)>.004}
 desenha(){const A=this.A&&this.A.img;if(!A||!this.k)return;this.suja=0;const n=this.n,w=A.width/n,h=A.height/n,m=this.m,[a,b,c,d]=m.cab;
  if(folha.width<w||folha.height<h){folha.width=Math.max(folha.width,w);folha.height=Math.max(folha.height,h)}
  fg.globalCompositeOperation='source-over';fg.globalAlpha=1;fg.clearRect(0,0,folha.width,folha.height);
  const G=this.G&&this.G.img;
  const grade=(fg,im,ew,eh)=>{const gx=this.x*(n-1),gy=this.y*(n-1),x0=Math.floor(gx),y0=Math.floor(gy),u=gx-x0,v=gy-y0,x1=Math.min(n-1,x0+1),y1=Math.min(n-1,y0+1),p=(i,j,al)=>{fg.globalAlpha=al;fg.drawImage(im,i*ew,j*eh,ew,eh,0,0,ew,eh)};
   /* 3.25.2: um quadro só, o mais perto. Misturar quadros vizinhos com transparência deixava olhos e boca dobrados (rosto borrado no hover) */p(u<.5?x0:x1,v<.5?y0:y1,1);fg.globalAlpha=1};
  if(this.q>.02&&G){const gw=G.width/5,gh=G.height/6,i=Math.min(5,Math.round(this.q));
   /* 3.25.2: cada passo da expressão é um quadro inteiro, sem sobrepor dois quadros, para o rosto ficar sempre nítido */
   if(i===0){fg.globalAlpha=1;fg.drawImage(A,(n>>1)*w,(n>>1)*h,w,h,0,0,w,h)}else{fg.globalAlpha=1;fg.drawImage(G,(i-1)*gw,this.gu*gh,gw,gh,0,0,w,h)}}
  else{grade(fg,A,w,h);const P=this.P&&this.P.img;if(this.b>.02&&P){const [e,f]=m.olh,s=w/(c-a),ew=P.width/n,eh=P.height/n;
    if(palp.width!==ew||palp.height!==eh){palp.width=ew;palp.height=eh}pg.globalCompositeOperation='source-over';pg.clearRect(0,0,ew,eh);grade(pg,P,ew,eh);
    pg.globalCompositeOperation='destination-in';pg.drawImage(veu(ew,eh),0,0);fg.globalAlpha=this.b;fg.drawImage(palp,Math.round((e-a)*s),Math.round((f-b)*s))}}
  fg.globalAlpha=1;fg.globalCompositeOperation='destination-in';fg.drawImage(mascara(w,h,b<=0,this.quem),0,0);
  const k=this.k,E=this.e;k.clearRect(0,0,this.c.width,this.c.height);k.imageSmoothingQuality='high';k.drawImage(folha,0,0,w,h,this.ox+a*E,this.oy+b*E,(c-a)*E,(d-b)*E);
  if(!this._v){this._v=1;this.setAttribute('vivo','')}}
 /* ---- gestos e fala ---- */
 async gesto(nome,ms=1300){const i=['sorriso','riso','a','o','m','surpresa'].indexOf(nome);if(i<0||quieto()||!this.m)return;const f=this._f=(this._f||0)+1;this.G=traz(this.quem,'gestos');if(!await pronto(this.G)||f!==this._f)return;
  if(this.q>.4&&this.gu!==i){this.aq=0;await dorme(110);if(f!==this._f)return}
  this.g=this.gu=i;this.aq=5;acorda();if(ms){await dorme(ms);if(f===this._f)this.solta()}}
 async solta(){this.aq=0;acorda();const f=this._f;await dorme(240);if(f===this._f)this.g=-1}
 /* boca pelo som: nível de 0 a 1, chamado a cada quadro do áudio */
 nivel(v){if(quieto()||!this.m)return;this.G=traz(this.quem,'gestos');this._f=(this._f||0)+1;if(v<.04){this.aq=0;return}this.g=0;const o=v>.32&&(performance.now()/230|0)%3===1;if(this.q<.9)this.gu=o?3:2;this.aq=Math.min(4.6,1+v*5);acorda()}
 calar(){this._f=(this._f||0)+1;this.solta()}
 /* boca pelo texto; aoLer recebe o texto já dito */
 async falar(txt,aoLer){const f=this._f=(this._f||0)+1;const v=!quieto()&&this.m;if(v){this.G=traz(this.quem,'gestos');if(!await pronto(this.G))this.G=null;if(f!==this._f)return}
  if(v){this.g=0;this.gu=4;this.aq=0}
  for(let i=0;i<txt.length;i++){if(f!==this._f)return;const l=txt[i].toLowerCase().normalize('NFD')[0];aoLer&&aoLer(txt.slice(0,i+1));
   if(v){if('aei'.includes(l)){this.gu=2;this.aq=l==='a'?5:3.2}else if('ou'.includes(l)){this.gu=3;this.aq=4.4}else if('mbp'.includes(l)){this.gu=4;this.aq=5}else if('.,!?'.includes(l))this.aq=0;acorda()}
   await dorme('.,!?'.includes(l)?290:l===' '?34:52)}
  if(f===this._f&&v)await this.gesto('sorriso',1000)}
}
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
/* ---- um relógio só para todos, parado quando a aba ou o elemento não aparecem ---- */
function quadro(t){rodando=0;if(document.hidden)return;const dt=Math.min(50,t-ant||16);ant=t;const calmo=quieto();
 if(medir){medir=0;pos=0;VISTOS.forEach(e=>{if(!e.para)e.mede()})}
 /* 3.28.1.2 · rolar só muda onde o rosto está, não o tamanho: lê a posição de todos de uma vez, sem escrever nada */
 else if(pos){pos=0;VISTOS.forEach(e=>{if(e.f&&e.e)e.r=e.f.getBoundingClientRect()})}
 VISTOS.forEach(e=>{if(!e.m||e.para)return;if(calmo){if(e.k&&e._v){e.k.clearRect(0,0,e.c.width,e.c.height);e._v=0;e.removeAttribute('vivo')}return}
  if(!e.e&&!e.mede())return;if(!e.A)e.carrega();if(e.passo(t,dt)){e.suja=1;e.fila=e.fila||t;filaD.push(e)}});
 // aparelho lento: desenha o que couber em 12 ms e deixa o resto para o quadro seguinte, quem espera há mais tempo primeiro
 filaD.sort((a,b)=>a.fila-b.fila);const t0=performance.now();for(const e of filaD){e.desenha();e.fila=0;if(performance.now()-t0>12)break}filaD.length=0;
 if(VISTOS.size&&!calmo)rodando=requestAnimationFrame(quadro)}
let medir=1,pos=0;const acorda=()=>{if(!rodando&&!document.hidden)rodando=requestAnimationFrame(quadro)};EU.acorda=acorda;
const olho=new IntersectionObserver(L=>{L.forEach(({target:e,isIntersecting:s})=>{if(s&&e._on){VISTOS.add(e);e.e=0;e.A=null;e.suja=1}else{VISTOS.delete(e);e.A=e.P=e.G=null}});medir=1;acorda()},{rootMargin:'40px'});
const mexe=(e,tq)=>{const a=performance.now();if(a-mexeu>600)VISTOS.forEach(v=>v.espera=a+Math.random()*170);px=e.clientX;py=e.clientY;mexeu=a;toque=tq;acorda()};
addEventListener('pointermove',e=>mexe(e,e.pointerType==='touch'),{passive:true});addEventListener('pointerdown',e=>mexe(e,e.pointerType==='touch'),{passive:true});
addEventListener('touchmove',e=>e.touches[0]&&mexe(e.touches[0],true),{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mexeu=-1e9;VISTOS.forEach(v=>{v.ax=v.ay=.5})});
/* 3.29 · quando o cartão muda de tamanho (a Iara abre ou fecha), fica só a foto, que acompanha o cartão sozinha.
   O desenho por cima volta quando a largura para, já no lugar certo: assim nunca aparecem dois rostos. */
const tam=new ResizeObserver(L=>{const d=Math.min(2,devicePixelRatio||1);L.forEach(({target:f})=>{const e=f.closest('iagente-vivo');if(!e||!e.c||f.clientWidth<1)return;
 if(!e.para&&Math.abs(e.c.width-Math.round(f.clientWidth*d))<2&&Math.abs(e.c.height-Math.round(f.clientHeight*d))<2)return;
 e.para=1;if(e._v){e.k.clearRect(0,0,e.c.width,e.c.height);e._v=0;e.removeAttribute('vivo')}
 clearTimeout(e._r);e._r=setTimeout(()=>{e.para=0;e.e=0;e.A=null;e.suja=1;e.x=e.y=.5;medir=1;acorda()},140)})});
const re=()=>{medir=1;acorda()};addEventListener('resize',()=>{VISTOS.forEach(e=>{e.e=0;e.A=null;e.suja=1});re()});addEventListener('scroll',()=>{pos=1;acorda()},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{ant=0;acorda()});
setInterval(()=>{limpa();if(VISTOS.size){medir=1;acorda()}},1200); // pega troca de "Reduzir movimento" e mudança de layout
const css=document.createElement('style');css.textContent='iagente-vivo{position:relative;display:inline-grid;vertical-align:top;line-height:0;min-width:0;flex:none}iagente-vivo>img{grid-area:1/1;min-width:0;min-height:0}iagente-vivo>canvas{position:absolute;pointer-events:none}@media print{iagente-vivo>canvas{display:none}}';
(document.head||document.documentElement).prepend(css);customElements.define('iagente-vivo',Vivo);
})();
