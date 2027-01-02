/* Borda viva. Carrega por último.
   Uso: BORDA.comeca('chave') ... BORDA.pronto('chave') ou BORDA.erro('chave')
        BORDA.tarefa('Montando a planilha',1800,'Planilha pronta')   mostra também o aviso embaixo
        BORDA.pulso()                       uma volta de cor e o verde, para o que termina na hora
        BORDA.fala('#C4A5FB') / BORDA.voz(0..1) / BORDA.cala()   em ligação: a cor de quem fala
        BORDA.quieta(1)   em ligação, na vez da pessoa: quase some; BORDA.quieta(0) volta
   Ela também acende sozinha: observa o que já aparece na tela como trabalho (VE) e os avisos de "deu certo" e "não deu" (OK e NAO). */
(()=>{
if(window.BORDA)return;
const D=document;
/* o que na tela quer dizer "estou trabalhando". quieto: termina apagando, sem o verde (pensar não é concluir) */
const VE=[
 /* só na tela cheia e só enquanto a resposta não chega. O balão já diz "digitando…", e o painel "Agora" conta o trabalho do dia, que não é resposta */
 {k:'pensa',s:'.ix .cj-who.atende',quieto:1},
 {k:'conecta',f:()=>st.modal&&st.modal.busy},
 {k:'faz',s:'.nx-hero.busy,.mk-busy,.lendo,.cnx-bz,.cf-pa.up,[data-kb],.im-read li.run,.db-lendo,[id^="b1-qc-bar-"],[data-bda]'},
 {k:'testa',f:()=>[...D.querySelectorAll('[id^="qc-st-"]')].some(e=>/^\s*\d+ de \d+/.test(e.textContent))}];
/* trabalhos que a tela conta por dois avisos: um no começo, outro no fim */
const PAR=[[/avaliação começou/i,/avaliação pronta/i],[/disparo .* começou/i,/chegou para/i]];
/* nada fica aceso para sempre se uma tela esquecer de avisar que acabou */
const LIM=3e4;
/* depois disso o trabalho é longo: a luz fica mais fraca, no mesmo passo */
const ANDA=5200;
const OK=/está no ar|\bconectad[oa]s?\b|reconectad[oa]|publicad[oa]|foi ao ar|já está no ar|\bbaixad[oa]s?\b|” terminou|está pronta para usar/i,NAO=/^não (deu|consegui)|não deixou gerar|não conseguiu/i;
const H=D.documentElement,el=D.createElement('div'),av=D.createElement('div');
el.id='bda';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="bda-luz"><div class="bda-cor"></div></div><div class="bda-linha"><div class="bda-cor"></div></div><div class="bda-arco"><canvas></canvas><canvas></canvas><canvas></canvas><canvas></canvas></div>';
av.id='bda-av';av.hidden=true;av.setAttribute('role','status');av.setAttribute('data-a11y-skip','');
D.body.append(el,av);
const luz=el.querySelector('.bda-luz'),JOBS=new Map();
let st_='',t0=0,tt=[],chama=null,mk='',ro=null,quadro=0;
const calma=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||H.classList.contains('a11y-rm');
const depois=(f,ms)=>{const t=setTimeout(f,ms);tt.push(t);return t},limpa=()=>{tt.forEach(clearTimeout);tt=[]};
/* ---- o arco: um trecho aceso, com as cores ligadas, que some no escuro ----
   A posição é medida em pixels do contorno, não em ângulo: a velocidade é a mesma no lado comprido, no curto e nos cantos.
   São quatro tiras finas de desenho, uma por lado; o meio da tela não é tocado. As cores do meio saem em oklch, sem cinza nem marrom. */
/* Arco-íris do ícone oficial da HeadOffice: os matizes foram medidos no arquivo (magenta 356°, vermelho 20°, amarelo 104°, verde 139°, ciano 210°, azul 230°, violeta 300°).
   [lugar no trecho, cor]. e: tema escuro. c: tema claro. b: fio de 1 px por dentro, no claro, na mesma cor mais funda: é ele que dá 3:1 no fundo claro, e o amarelo segue amarelo. */
const CORES={
 e:[[0,'#F471A8'],[.15,'#FE7F78'],[.3,'#FCB953'],[.4,'#EADB64'],[.55,'#82D67A'],[.7,'#41D0E3'],[.83,'#4BAEED'],[1,'#B086EB']],
 c:[[0,'#F167A2'],[.15,'#FC7A73'],[.3,'#F9AC46'],[.4,'#F1D449'],[.55,'#6ECF65'],[.7,'#24C7DA'],[.83,'#39A4EA'],[1,'#A87AE6']],
 b:[[0,'#C0417B'],[.15,'#C74B47'],[.3,'#C16218'],[.4,'#BD7204'],[.55,'#33862C'],[.7,'#008394'],[.83,'#1174B4'],[1,'#7E4FB7']]};
const arco=(()=>{const cx=[...el.querySelectorAll('.bda-arco canvas')].map(c=>c.getContext('2d')),M=26,N=64,TRECHO=.52/* do contorno */,CABECA=.11,CHEIO=.5/* a cauda começa a sumir aqui */,NASCE=900,SOME=420,RESPIRO=5200;
 let W=0,Hh=0,P=1,partes=[],tiras=[],masc=null,mm=26,ms=.5,lut=null,fio=null,lk='',pos=-1,ult=0,raf=0,vida=0,alvo=0,fase=0,fimDe=null,e=2,bri=.3;
 const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,gam=v=>v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055;
 const lch=h=>{const [r,g,b]=[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)/255)),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return [L,Math.hypot(A,B),Math.atan2(B,A)]};
 const rgb=(L,C,h)=>{for(;;C-=.004){const A=C*Math.cos(h),B=C*Math.sin(h),l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3,v=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];if(C<=0||v.every(x=>x>-.002&&x<1.002))return v.map(x=>Math.round(255*gam(Math.min(1,Math.max(0,x))))).join(',')}};
 const suave=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(x*(6*x-15)+10)};
 /* quanto acende em cada ponto do trecho: 0 na ponta, sobe, fica e some comprido */
 const forca=t=>t<=0||t>=1?0:suave(t/CABECA)*(1-suave((t-CHEIO)/(1-CHEIO)));
 /* as cores passam por uma média larga em oklch: uma vira a outra sem degrau */
 const faz=Z=>{const K=Z.map(([t,h])=>[t,...lch(h)]);for(let i=1;i<K.length;i++){const d=K[i][3]-K[i-1][3];K[i][3]=K[i-1][3]+Math.atan2(Math.sin(d),Math.cos(d))}
  const em=x=>{x=Math.min(1,Math.max(0,x));let j=0;while(j<K.length-2&&x>K[j+1][0])j++;const a=K[j],b=K[j+1],f=(x-a[0])/(b[0]-a[0]);return [1,2,3].map(i=>a[i]+(b[i]-a[i])*f)};
  return Array.from({length:N+1},(_,i)=>{const x=(i/N-.05)/.74,v=[0,0,0];let p=0;for(let k=-12;k<=12;k++){const w=Math.exp(-k*k/50);p+=w;em(x+k*.0125).forEach((q,z)=>v[z]+=q*w)}return `rgba(${rgb(v[0]/p,v[1]/p,v[2]/p)},${forca(i/N).toFixed(4)})`})};
 const tinta=()=>{const claro=H.classList.contains('a11y-light'),k='x'+claro;if(k===lk)return;lk=k;lut=faz(CORES[claro?'c':'e']);fio=claro?faz(CORES.b):null};
 function monta(w,h,r,rb){const P0=P;W=w;Hh=h;const cs=getComputedStyle(el);e=parseFloat(cs.getPropertyValue('--bda-esp'))||1.5;bri=parseFloat(cs.getPropertyValue('--bda-brilho'))||.3;e=Math.max(e,2);const q=e/2,a=Math.PI/2*Math.max(0,r-q),b=Math.PI/2*Math.max(0,rb-q);let s=0;partes=[];
  const lado=(x,y,dx,dy,c)=>{partes.push({s0:s,s1:s+c,x,y,dx,dy});s+=c},canto=(x,y,R,an,c,sx,sy)=>{if(c>0){partes.push({s0:s,s1:s+c,cx:x,cy:y,R,an,sx,sy});s+=c}};
  lado(r,q,1,0,w-2*r);canto(w-r,r,r-q,-Math.PI/2,a,1,-1);lado(w-q,r,0,1,h-r-rb);canto(w-rb,h-rb,rb-q,0,b,1,1);lado(w-rb,h-q,-1,0,w-2*rb);canto(rb,h-rb,rb-q,Math.PI/2,b,-1,1);lado(q,h-rb,0,-1,h-r-rb);canto(r,r,r-q,Math.PI,a,-1,-1);P=s;pos=pos<0?W*.3:pos*P/P0;/* a janela mudou de tamanho: segue do mesmo ponto */
  const T=Math.max(r,M)+2,B=Math.max(rb,M)+2,d=Math.min(2,devicePixelRatio||1);tiras=[[-M,-M,w+2*M,M+T],[w-M,T,2*M,h-T-B],[-M,h-B,w+2*M,B+M],[-M,T,2*M,h-T-B]];
  tiras.forEach(([x,y,l,t],i)=>{const c=cx[i].canvas;c.width=Math.round(l*d);c.height=Math.round(t*d);c.style.cssText=`left:${x}px;top:${y}px;width:${l}px;height:${t}px`;tiras[i].push(d)});if(raf||st_==='on')pinta1()}
 function brilho(c,m,s){masc=c;mm=m;ms=s}
 /* a cor num ponto qualquer, entre dois degraus da tabela (pontas dos lados e dos cantos) */
 const entre=(t,u)=>{if(t<=0||t>=1)return null;const j=Math.min(N-1,Math.floor(t*N)),f=t*N-j,a=u[j].slice(5,-1).split(','),b=u[j+1].slice(5,-1).split(',');return `rgba(${[0,1,2].map(i=>Math.round(+a[i]+(b[i]-a[i])*f)).join(',')},${(+a[3]+(b[3]-a[3])*f).toFixed(4)})`};
 function graus(p,L,g,u){const S=[];for(const k of [-1,0,1]){const c=pos+k*P;if(c<p.s0||c-L>p.s1)continue;for(let j=0;j<=N;j++){const s=c-L*j/N;if(s>p.s0&&s<p.s1)S.push([s,u[j]])}}
  const b=s=>{let d=(pos-s)%P;if(d<0)d+=P;return entre(d/L,u)},c0=b(p.s0),c1=b(p.s1);if(!S.length&&!c0&&!c1)return null;
  S.push([p.s0,c0||u[0]],[p.s1,c1||u[0]]);S.sort((x,y)=>x[0]-y[0]);const n=p.s1-p.s0,z=p.dx===undefined?.25:1;S.forEach(([s,c])=>g.addColorStop(Math.min(1,Math.max(0,(s-p.s0)/n))*z,c));return g}
 function pinta1(){tinta();const viva=suave(vida),L=Math.max(1,P*TRECHO*(.34+.66*viva)*(1+.05*Math.sin(fase/RESPIRO*2*Math.PI))),luzes=suave(vida*2.6);/* a cor chega cheia em 0,35 s: resposta curta também aparece */
  tiras.forEach(([x,y,l,t,d],i)=>{const g=cx[i];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.setTransform(d,0,0,d,-x*d,-y*d);const V=[];
   for(const p of partes){const reto=p.dx!==undefined,bx=reto?[Math.min(p.x,p.x+p.dx*(p.s1-p.s0)),Math.min(p.y,p.y+p.dy*(p.s1-p.s0)),Math.max(p.x,p.x+p.dx*(p.s1-p.s0)),Math.max(p.y,p.y+p.dy*(p.s1-p.s0))]:[p.cx-p.R,p.cy-p.R,p.cx+p.R,p.cy+p.R];
    if(bx[2]+M<x||bx[0]-M>x+l||bx[3]<y||bx[1]>y+t)continue;const n=p.s1-p.s0,tela=()=>reto?g.createLinearGradient(p.x,p.y,p.x+p.dx*n,p.y+p.dy*n):g.createConicGradient(p.an,p.cx,p.cy),G=graus(p,L,tela(),lut);if(G)V.push([p,G,reto,n,fio&&graus(p,L,tela(),fio)])}
   if(!V.length)return;
   if(masc){for(const [p,G,reto,n] of V){g.fillStyle=G;if(reto)p.dx?g.fillRect(Math.min(p.x,p.x+p.dx*n),p.y-M,n,2*M):g.fillRect(p.x-M,Math.min(p.y,p.y+p.dy*n),2*M,n);else{const k=p.R+M;g.fillRect(p.sx>0?p.cx:p.cx-k,p.sy>0?p.cy:p.cy-k,k,k)}}
    g.globalCompositeOperation='destination-in';g.globalAlpha=bri*luzes;g.drawImage(masc,(x+mm)*ms,(y+mm)*ms,l*ms,t*ms,x,y,l,t);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
   g.globalAlpha=luzes;
   /* a linha (e) e, no claro, o fio de 1 px encostado por dentro */
   const risca=(p,G,reto,n,k,z)=>{if(reto){g.fillStyle=G;const u=k-z/2;p.dx?g.fillRect(Math.min(p.x,p.x+p.dx*n),p.dx>0?p.y+u:p.y-k-z/2,n,z):g.fillRect(p.dy>0?p.x-k-z/2:p.x+u,Math.min(p.y,p.y+p.dy*n),z,n)}else if(p.R>k){g.strokeStyle=G;g.lineWidth=z;g.beginPath();g.arc(p.cx,p.cy,p.R-k,p.an,p.an+Math.PI/2);g.stroke()}};
   for(const [p,G,reto,n,F] of V){risca(p,G,reto,n,0,e);if(F)risca(p,F,reto,n,e/2+.5,1)}g.globalAlpha=1})}
 /* o avanço é sempre o mesmo por quadro, na reta e no canto: uma volta em 5,2 s no computador e 4,2 s no celular */
 const volta=()=>Math.min(5400,Math.max(4200,P/.84));
 function anda(t){raf=0;if(!el.classList.contains('bda-vivo')||(st_!=='on'&&st_!=='')){vida=alvo=0;return}const q=ult?t-ult:16.7,dt=Math.min(50,q);ult=t;/* aparelho lento: a luz nasce e some no tempo certo; só o passo é limitado, para não pular */passa(dt,Math.min(260,q));
  if(alvo===0&&vida===0){const f=fimDe;fimDe=null;f&&f();return}raf=requestAnimationFrame(anda)}
 function passa(dt,dv=dt){fase+=dt;vida=alvo?Math.min(1,vida+dv/NASCE):Math.max(0,vida-dv/SOME);pos=(pos+P*dt/volta())%P;pinta1()}
 /* liga e some mudam só o destino: quem volta no meio do caminho segue dali, do mesmo ponto e do mesmo tamanho */
 function liga(){alvo=1;fimDe=null;const b=parseFloat(getComputedStyle(el).getPropertyValue('--bda-brilho'));if(b)bri=b;if(calma()){vida=1;fase=0;cancelAnimationFrame(raf);raf=0;pos=W*.78;pinta1();return}if(!raf){vida=0;ult=0;raf=requestAnimationFrame(anda)}}
 function some(f){alvo=0;fimDe=f;if(!raf){vida=0;fimDe=null;f&&f()}}
 function para(){cancelAnimationFrame(raf);raf=0;vida=alvo=0;fimDe=null}
 return {monta,brilho,liga,some,para,passa,get volta(){return volta()},get P(){return P},get vida(){return vida},set vida(v){vida=alvo=v},get pos(){return pos},set pos(v){pos=v;pinta1()}}})();
/* ---- medida: a moldura no computador; no celular, a janela entre a barra de cima e a de baixo ---- */
/* BORDA.alvo: outra tela cheia, como a ligação, pode pedir a linha para ela */
function mede(){const alvo=BORDA.alvo,f=alvo||D.querySelector('.frame');if(!f)return false;const r=f.getBoundingClientRect(),tp=D.querySelector('header.top'),bn=D.querySelector('.bnav');
 let T=r.top,B=r.bottom,L=r.left,R=r.right;if(alvo){/* sem contar a animação de entrada dela */L=alvo.offsetLeft;T=alvo.offsetTop;R=L+alvo.offsetWidth;B=T+alvo.offsetHeight}const mob=innerWidth<768&&!alvo;
 if(mob){const t=tp?tp.getBoundingClientRect().bottom:0,b=bn&&bn.offsetHeight?bn.getBoundingClientRect().top:innerHeight;T=Math.max(T,t);B=Math.min(Math.max(B,b),b);el.style.setProperty('--bda-pe',innerHeight-b+'px');av.style.setProperty('--bda-pe',innerHeight-b+'px')}
 else{T=Math.max(T,0);B=Math.min(B,innerHeight)}
 const w=Math.round(R-L),h=Math.round(B-T);if(w<40||h<40)return false;
 const cs=getComputedStyle(f),rm=parseFloat(cs.borderTopLeftRadius)?20:0/* conversa aberta no celular: a tela vai reta até a borda */,ra=mob?`${rm}px ${rm}px 0 0`:cs.borderRadius||'0px';
 el.style.transform=`translate(${Math.round(L*2)/2}px,${Math.round(T*2)/2}px)`;el.style.width=w+'px';el.style.height=h+'px';el.style.setProperty('--bda-raio',ra);
 const k=w+'x'+h+ra;if(k!==mk){mk=k;pinta(w,h,mob?rm:parseFloat(ra)||0,mob);arco.monta(w,h,mob?rm:parseFloat(ra)||0,mob?0:parseFloat(ra)||0)}return true}
/* o brilho em volta da linha, desenhado em meia resolução */
function pinta(w,h,r,mob){const m=26,s=.5,c=D.createElement('canvas');c.width=Math.round((w+m*2)*s);c.height=Math.round((h+m*2)*s);const g=c.getContext('2d');g.scale(s,s);
 const p=()=>{g.beginPath();const x=m+1,y=m+1,W=w-2,Hh=h-2,b=mob?0:r;g.moveTo(x+r,y);g.arcTo(x+W,y,x+W,y+Hh,r);g.arcTo(x+W,y+Hh,x,y+Hh,b);g.arcTo(x,y+Hh,x,y,b);g.arcTo(x,y,x+W,y,r);g.closePath()};
 /* a sombra é desenhada longe para sobrar só o borrão, sem a linha por cima */
 g.lineWidth=5;[[22,.5],[9,.75]].forEach(([b,a])=>{g.save();g.shadowColor=`rgba(0,0,0,${a})`;g.shadowBlur=b*s;g.shadowOffsetX=4000*s;g.translate(-4000,0);p();g.stroke();g.restore()});
 const u=`url(${c.toDataURL()})`;luz.style.webkitMaskImage=u;luz.style.maskImage=u;arco.brilho(c,m,s)}
/* ---- estados ---- */
function poe(s){el.classList.remove('bda-repousa');el.classList.toggle('bda-calma',calma());av.classList.toggle('bda-calma',calma());
 el.classList.toggle('bda-sobe',innerWidth>=768&&!!(D.querySelector('#root .modal,#root .drawer')));st_=s;el.dataset.st=s}
function acende(s){if(!mede())return false;limpa();saindo=0;el.classList.remove('bda-sai');poe(s);
 if(!el.classList.contains('bda-vivo')){el.classList.add('bda-vivo');void el.offsetWidth}el.classList.add('bda-acesa');return true}
let saindo=0;
function apaga(ja){limpa();if(calma())ja=1;
 /* o arco encolhe até a ponta e some andando; só então a camada sai da tela */
 if(!ja&&st_==='on'){saindo=1;arco.some(()=>{saindo=0;el.classList.remove('bda-acesa','bda-vivo','bda-sai');poe('')});return}el.classList.toggle('bda-sai',!ja);el.classList.remove('bda-acesa');
 depois(()=>{el.classList.remove('bda-vivo','bda-sai');poe('');arco.para()},ja?300:600)}
const volta=()=>{if(chama)fala(chama);else apaga()};
function comeca(k,o){o=o||{};JOBS.set(k||'x',o);if(st_!=='on'||saindo){t0=performance.now();
 if(acende('on')){arco.liga();if(!calma())depois(()=>{if(st_==='on')el.classList.add('bda-repousa')},ANDA)}}}
/* a luz dá pelo menos quase uma volta antes de virar verde: menos que isso parece defeito */
function fim(k,s,o){if(!JOBS.has(k||'x')&&!(o&&o.solto))return;const j=JOBS.get(k||'x')||{};JOBS.delete(k||'x');if(s!=='er'&&JOBS.size)return;
 const falta=j.quieto||s==='er'||calma()?0:Math.max(0,850-(performance.now()-t0));
 depois(()=>{if(s!=='er'&&JOBS.size)return;if(j.quieto&&s!=='er'){volta();return}if(!acende(s))return;depois(volta,s==='er'?(o&&o.fica?6e5:2200):700)},falta)}
const pronto=(k,o)=>fim(k,'ok',o),erro=(k,o)=>fim(k,'er',o);
function pulso(){const k='p'+performance.now();comeca(k);pronto(k)}
/* ---- aviso ---- */
let avT=0;
function avisa(s,t,bts){clearTimeout(avT);const nasce=av.hidden;av.hidden=false;av.dataset.st=s;av.setAttribute('role',s==='er'?'alert':'status');
 av.innerHTML=`<span class="bda-ico">${s==='on'?'':ic(s==='er'?'circle-alert':'circle-check')}</span><span class="bda-tx">${esc(t)}</span>${bts?`<span class="bda-bts">${bts.map(([l],i)=>`<button type="button" class="bda-bt" data-i="${i}">${esc(l)}</button>`).join('')}</span>`:''}`;
 av._b=bts;if(nasce){av.classList.add('bda-fora');void av.offsetWidth;av.classList.remove('bda-fora')}
 if(s==='ok')avT=setTimeout(some,2600)}
function some(){clearTimeout(avT);av.classList.add('bda-fora');avT=setTimeout(()=>{av.hidden=true},calma()?0:240)}
av.addEventListener('click',e=>{const b=e.target.closest('.bda-bt');if(b&&av._b)av._b[+b.dataset.i][1]()});
/* trabalho inteiro com aviso: BORDA.tarefa(texto,ms,textoPronto,{falha:'motivo',feito(){}}) */
function tarefa(t,ms,ok,o){o=o||{};const k='t'+performance.now();comeca(k);avisa('on',t);
 setTimeout(()=>{if(o.falha){const f=o.falha;erro(k,{fica:1});avisa('er',f,[['Tentar de novo',()=>{limpa();tarefa(t,ms,ok,{...o,falha:o.falhaDeNovo||''})}],['Fechar',()=>{some();volta()}]])}
  else{pronto(k);avisa('ok',ok);o.feito&&o.feito()}},calma()?Math.min(ms,700):ms)}
/* ---- ligação ---- */
function fala(cor){chama=cor;if(cor)el.style.setProperty('--bda-ag',cor);if(!JOBS.size&&(st_!=='ag'||!el.classList.contains('bda-acesa')))acende('ag')}
const voz=v=>{if(st_==='ag')el.style.setProperty('--bda-voz',v.toFixed(2))};
const quieta=v=>el.classList.toggle('bda-quieta',!!v);
const cala=()=>{chama=null;quieta(0);if(st_==='ag')apaga()};
/* ---- acende sozinha: olha a tela depois de cada redesenho ---- */
const raiz=D.getElementById('root'),vis=n=>n&&n.getClientRects().length>0;
function ve(){quadro=0;for(const v of VE){const tem=JOBS.get('ve-'+v.k),ha=(v.f&&v.f())||(v.s&&[...raiz.querySelectorAll(v.s)].find(vis));if(!ha)v.cansou=0;else if(tem&&performance.now()-tem.em>LIM)v.cansou=1; /* passou do limite: só volta a acender em outro trabalho */
 const n=ha&&!v.cansou;if(n&&!tem){comeca('ve-'+v.k,{quieto:v.quieto,em:performance.now()});setTimeout(ve,LIM+200)}else if(!n&&tem)fim('ve-'+v.k,v.nok?'er':'ok')}
 if(st_){mede();el.classList.toggle('bda-sobe',innerWidth>=768&&!!raiz.querySelector('.modal,.drawer'))}}
new MutationObserver(()=>{if(!quadro)quadro=requestAnimationFrame(ve)}).observe(raiz,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
{const re=()=>{if(st_)mede()};addEventListener('resize',re);addEventListener('scroll',re,{passive:true})}
{const t1=window.toast;window.toast=toast=function(t){const r=t1.apply(this,arguments);try{const x=String(t);if(NAO.test(x)){const k='n'+performance.now();JOBS.set(k,{});erro(k)}else if(/exportação começou/i.test(x))tarefa('Montando o arquivo',2400,'Arquivo pronto');
  else if(PAR.some(([a,b],i)=>{if(a.test(x)){comeca('par'+i,{em:performance.now()});setTimeout(()=>{if(JOBS.has('par'+i)){JOBS.get('par'+i).quieto=1;pronto('par'+i)}},LIM);return true}if(b.test(x)&&JOBS.has('par'+i)){pronto('par'+i);return true}}));
  else if(OK.test(x)&&![...JOBS.keys()].some(k=>k.startsWith('ve-')))pulso()}catch(e){}return r}}
const BORDA=window.BORDA={alvo:null,arco,comeca,pronto,erro,pulso,tarefa,fala,voz,quieta,cala,mede,VE,get estado(){return st_},get trabalhos(){return [...JOBS.keys()]}};
})();
