/* Borda viva. Carrega por último.
   Uso: BORDA.comeca('chave') ... BORDA.pronto('chave') ou BORDA.erro('chave')
        BORDA.tarefa('Montando a planilha',1800,'Planilha pronta')   mostra também o aviso embaixo
        BORDA.pulso()                       uma volta de cor e o verde, para o que termina na hora
        BORDA.fala('#C4A5FB') / BORDA.voz(0..1) / BORDA.cala()   em ligação: a cor de quem fala
   Ela também acende sozinha: observa o que já aparece na tela como trabalho (VE) e os avisos de "deu certo" e "não deu" (OK e NAO). */
(()=>{
if(window.BORDA)return;
const D=document;
/* o que na tela quer dizer "estou trabalhando". quieto: termina apagando, sem o verde (pensar não é concluir) */
const VE=[
 /* só na tela cheia e só enquanto a resposta não chega. O balão já diz "digitando…", e o painel "Agora" conta o trabalho do dia, que não é resposta */
 {k:'pensa',s:'.ix .cj-who.busy',quieto:1,cor:()=>getComputedStyle(D.getElementById('ix')).getPropertyValue('--cj').trim()},
 {k:'conecta',f:()=>st.modal&&st.modal.busy},
 {k:'faz',s:'.nx-hero.busy,.mk-busy,.lendo,.cnx-bz,.cf-pa.up,[data-kb],.im-read li.run,.db-lendo,[id^="b1-qc-bar-"],[data-bda]'},
 {k:'testa',f:()=>[...D.querySelectorAll('[id^="qc-st-"]')].some(e=>/^\s*\d+ de \d+/.test(e.textContent))}];
/* trabalhos que a tela conta por dois avisos: um no começo, outro no fim */
const PAR=[[/avaliação começou/i,/avaliação pronta/i],[/disparo .* começou/i,/chegou para/i]];
/* nada fica aceso para sempre se uma tela esquecer de avisar que acabou */
const LIM=3e4;
/* quase duas voltas de luz; depois disso fica só um fio parado */
const ANDA=5200;
const OK=/está no ar|\bconectad[oa]s?\b|reconectad[oa]|publicad[oa]|foi ao ar|já está no ar|\bbaixad[oa]s?\b|” terminou|está pronta para usar/i,NAO=/^não (deu|consegui)|não deixou gerar|não conseguiu/i;
const H=D.documentElement,el=D.createElement('div'),av=D.createElement('div');
el.id='bda';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="bda-luz"><div class="bda-roda"></div><div class="bda-cor"></div></div><div class="bda-linha"><div class="bda-roda"></div><div class="bda-cor"></div></div>';
av.id='bda-av';av.hidden=true;av.setAttribute('role','status');av.setAttribute('data-a11y-skip','');
D.body.append(el,av);
const luz=el.querySelector('.bda-luz'),JOBS=new Map();
let st_='',t0=0,tt=[],chama=null,mk='',ro=null,quadro=0;
const calma=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||H.classList.contains('a11y-rm');
const depois=(f,ms)=>{const t=setTimeout(f,ms);tt.push(t);return t},limpa=()=>{tt.forEach(clearTimeout);tt=[]};
/* ---- medida: a moldura no computador; no celular, a janela entre a barra de cima e a de baixo ---- */
/* BORDA.alvo: outra tela cheia, como a ligação, pode pedir a linha para ela */
function mede(){const alvo=BORDA.alvo,f=alvo||D.querySelector('.frame');if(!f)return false;const r=f.getBoundingClientRect(),tp=D.querySelector('header.top'),bn=D.querySelector('.bnav');
 let T=r.top,B=r.bottom,L=r.left,R=r.right;if(alvo){/* sem contar a animação de entrada dela */L=alvo.offsetLeft;T=alvo.offsetTop;R=L+alvo.offsetWidth;B=T+alvo.offsetHeight}const mob=innerWidth<768&&!alvo;
 if(mob){const t=tp?tp.getBoundingClientRect().bottom:0,b=bn&&bn.offsetHeight?bn.getBoundingClientRect().top:innerHeight;T=Math.max(T,t);B=Math.min(Math.max(B,b),b);el.style.setProperty('--bda-pe',innerHeight-b+'px');av.style.setProperty('--bda-pe',innerHeight-b+'px')}
 else{T=Math.max(T,0);B=Math.min(B,innerHeight)}
 const w=Math.round(R-L),h=Math.round(B-T);if(w<40||h<40)return false;
 const cs=getComputedStyle(f),ra=mob?'20px 20px 0 0':cs.borderRadius||'0px';
 el.style.transform=`translate(${Math.round(L*2)/2}px,${Math.round(T*2)/2}px)`;el.style.width=w+'px';el.style.height=h+'px';el.style.setProperty('--bda-raio',ra);
 el.style.setProperty('--bda-lado',Math.ceil(Math.hypot(w+52,h+52))+'px');
 const k=w+'x'+h+ra;if(k!==mk){mk=k;pinta(w,h,mob?20:parseFloat(ra)||0,mob)}return true}
/* o brilho em volta da linha, desenhado em meia resolução */
function pinta(w,h,r,mob){const m=26,s=.5,c=D.createElement('canvas');c.width=Math.round((w+m*2)*s);c.height=Math.round((h+m*2)*s);const g=c.getContext('2d');g.scale(s,s);
 const p=()=>{g.beginPath();const x=m+1,y=m+1,W=w-2,Hh=h-2,b=mob?0:r;g.moveTo(x+r,y);g.arcTo(x+W,y,x+W,y+Hh,r);g.arcTo(x+W,y+Hh,x,y+Hh,b);g.arcTo(x,y+Hh,x,y,b);g.arcTo(x,y,x+W,y,r);g.closePath()};
 /* a sombra é desenhada longe para sobrar só o borrão, sem a linha por cima */
 g.lineWidth=5;[[22,.5],[9,.75]].forEach(([b,a])=>{g.save();g.shadowColor=`rgba(0,0,0,${a})`;g.shadowBlur=b*s;g.shadowOffsetX=4000*s;g.translate(-4000,0);p();g.stroke();g.restore()});
 const u=`url(${c.toDataURL()})`;luz.style.webkitMaskImage=u;luz.style.maskImage=u}
/* ---- estados ---- */
function poe(s){el.classList.remove('bda-repousa');el.classList.toggle('bda-calma',calma());av.classList.toggle('bda-calma',calma());
 el.classList.toggle('bda-sobe',innerWidth>=768&&!!(D.querySelector('#root .modal,#root .drawer')));st_=s;el.dataset.st=s}
function acende(s){if(!mede())return false;limpa();el.classList.remove('bda-sai');poe(s);
 if(!el.classList.contains('bda-vivo')){el.classList.add('bda-vivo');void el.offsetWidth}el.classList.add('bda-acesa');return true}
function apaga(ja){limpa();if(calma())ja=1;el.classList.toggle('bda-sai',!ja);el.classList.remove('bda-acesa');
 depois(()=>{el.classList.remove('bda-vivo','bda-sai');poe('')},ja?300:600)}
const volta=()=>{if(chama)fala(chama);else apaga()};
function comeca(k,o){o=o||{};JOBS.set(k||'x',o);if(st_!=='on'){t0=performance.now();let c='';try{c=typeof o.cor==='function'?o.cor():o.cor}catch(_){}c?el.style.setProperty('--bda-de',c):el.style.removeProperty('--bda-de');
 if(acende('on')&&!calma())depois(()=>{if(st_==='on')el.classList.add('bda-repousa')},ANDA)}}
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
const cala=()=>{chama=null;if(st_==='ag')apaga()};
/* ---- acende sozinha: olha a tela depois de cada redesenho ---- */
const raiz=D.getElementById('root'),vis=n=>n&&n.getClientRects().length>0;
function ve(){quadro=0;for(const v of VE){const tem=JOBS.get('ve-'+v.k),ha=(v.f&&v.f())||(v.s&&[...raiz.querySelectorAll(v.s)].find(vis));if(!ha)v.cansou=0;else if(tem&&performance.now()-tem.em>LIM)v.cansou=1; /* passou do limite: só volta a acender em outro trabalho */
 const n=ha&&!v.cansou;if(n&&!tem){comeca('ve-'+v.k,{quieto:v.quieto,cor:v.cor,em:performance.now()});setTimeout(ve,LIM+200)}else if(!n&&tem)fim('ve-'+v.k,v.nok?'er':'ok')}
 if(st_){mede();el.classList.toggle('bda-sobe',innerWidth>=768&&!!raiz.querySelector('.modal,.drawer'))}}
new MutationObserver(()=>{if(!quadro)quadro=requestAnimationFrame(ve)}).observe(raiz,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
{const re=()=>{if(st_)mede()};addEventListener('resize',re);addEventListener('scroll',re,{passive:true})}
{const t1=window.toast;window.toast=toast=function(t){const r=t1.apply(this,arguments);try{const x=String(t);if(NAO.test(x)){const k='n'+performance.now();JOBS.set(k,{});erro(k)}else if(/exportação começou/i.test(x))tarefa('Montando o arquivo',2400,'Arquivo pronto');
  else if(PAR.some(([a,b],i)=>{if(a.test(x)){comeca('par'+i,{em:performance.now()});setTimeout(()=>{if(JOBS.has('par'+i)){JOBS.get('par'+i).quieto=1;pronto('par'+i)}},LIM);return true}if(b.test(x)&&JOBS.has('par'+i)){pronto('par'+i);return true}}));
  else if(OK.test(x)&&![...JOBS.keys()].some(k=>k.startsWith('ve-')))pulso()}catch(e){}return r}}
const BORDA=window.BORDA={alvo:null,comeca,pronto,erro,pulso,tarefa,fala,voz,cala,mede,VE,get estado(){return st_},get trabalhos(){return [...JOBS.keys()]}};
})();
