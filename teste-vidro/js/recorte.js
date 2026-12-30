/* 3.28.2 · fotos empilhadas sem anel: em vez de uma borda da cor do fundo (que aparece em outro tema, no vidro ou sobre outra cor),
   a foto de baixo ganha um recorte redondo onde a de cima encosta. O vão mostra o que está atrás, em qualquer modo.
   Vale para toda pilha de rostos e para o número e o ponto de estado sobre os rostos do balão da Iara e da coluna de IAgentes.
   As medidas são de layout (offset), então o aumento no hover não desloca o recorte. */
(function(){
const PILHAS='.fc,.ap-avs,.ta-avs,.mk-faces,.stk,.pj-stack,.avs,.cg-mem,.hd-faces,.im-mini';
const SAT='.cb-fab,.cb-ag';
const VAO=2;
const furo=(x,y,r)=>`radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px,transparent ${(r-.5).toFixed(1)}px,#000 ${r.toFixed(1)}px)`;
/* raio que aparece: a borda transparente só esconde a foto (img) ou um elemento sem fundo; com fundo, a cor vai até a borda */
const raio=(e,w)=>{const c=getComputedStyle(e),bw=parseFloat(c.borderTopWidth)||0;const semFundo=e.tagName==='IMG'||e.tagName==='CANVAS'||(c.backgroundColor==='rgba(0, 0, 0, 0)'&&c.backgroundImage==='none');return w/2-(semFundo?bw:0)};
const redondo=e=>{const w=e.offsetWidth;return parseFloat(getComputedStyle(e).borderTopLeftRadius)>=w*.4};
/* caixa de um elemento em relação a outro, sem transformações */
function cx(e,ref){let x=0,y=0,n=e;while(n&&n!==ref){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}if(n!==ref){const a=e.getBoundingClientRect(),b=ref.getBoundingClientRect();return {x:a.left-b.left,y:a.top-b.top,w:e.offsetWidth,h:e.offsetHeight}}return {x,y,w:e.offsetWidth,h:e.offsetHeight}}
/* furos para cobrir uma forma redonda ou em pílula, deslocada (dx,dy) em relação à foto */
function forma(q,r0){const r=r0,cy=q.y+q.h/2;const l=q.x+Math.min(q.w,q.h)/2,rt=q.x+q.w-Math.min(q.w,q.h)/2;const out=[];
 for(let x=l;x<rt;x+=2)out.push(furo(x,cy,r));out.push(furo(rt,cy,r));return out}
function pinta(el,ms){const v=ms.join(',');if(el.__ct===v)return;el.__ct=v;el.style.webkitMaskImage=v;el.style.maskImage=v;
 const c=v?ms.map(()=>'source-in').join(','):'',c2=v?ms.map(()=>'intersect').join(','):'';el.style.webkitMaskComposite=c;el.style.maskComposite=c2}
function passa(){fila=0;const trab=[];
 document.querySelectorAll(PILHAS).forEach(p=>{const ks=[...p.children].filter(k=>k.offsetWidth>0&&getComputedStyle(k).position!=='absolute');if(ks.length<2)return;
  const q=ks.map(k=>cx(k,p));const enc=i=>q[i+1].x<q[i].x+q[i].w-1&&q[i+1].x>q[i].x&&Math.abs(q[i].y-q[i+1].y)<5&&redondo(ks[i])&&redondo(ks[i+1]);
  let pilha=false;for(let i=0;i<ks.length-1;i++)if(enc(i)){pilha=true;break}if(!pilha)return;
  trab.push(()=>p.classList.add('stk-cut'));
  ks.forEach((k,i)=>{const ms=[];if(i<ks.length-1&&enc(i)){const n=ks[i+1],b=q[i+1],a=q[i];
    ms.push(furo(b.x-a.x+b.w/2,b.y-a.y+b.h/2,raio(n,b.w)+VAO))}trab.push(()=>pinta(k,ms))})});
 document.querySelectorAll(SAT).forEach(f=>{const ph=[...f.children].find(c=>!c.matches('.cb-badge,.sd,.x')&&c.offsetWidth>20);if(!ph)return;
  const qp=cx(ph,f);const ms=[];
  f.querySelectorAll(':scope>.cb-badge,:scope>.sd').forEach(s=>{if(!s.offsetWidth)return;const qs=cx(s,f);forma({x:qs.x-qp.x,y:qs.y-qp.y,w:qs.w,h:qs.h},raio(s,Math.min(qs.w,qs.h))+VAO).forEach(m=>ms.push(m))});
  /* o anel verde de quem está aberto (desenhado em ::after, 4 px para fora) também abre o vão em volta do ponto de estado */
  let rg='';if(f.classList.contains('cb-ag')){const d=f.querySelector(':scope>.sd');if(d&&d.offsetWidth){const qd=cx(d,f);rg=forma({x:qd.x+4,y:qd.y+4,w:qd.w,h:qd.h},raio(d,Math.min(qd.w,qd.h))+VAO).join(',')}}
  trab.push(()=>{f.classList.toggle('stk-cut-b',!!ms.length);pinta(ph,ms);if(f.__rg!==rg){f.__rg=rg;if(rg)f.style.setProperty('--cutr',rg);else f.style.removeProperty('--cutr')}})});
 trab.forEach(t=>t())}
/* uma passada no próximo quadro e outra depois da animação de entrada da página, quando o tamanho final já existe */
let fila=0,tarde=0;const pede=()=>{if(!fila)fila=requestAnimationFrame(passa);clearTimeout(tarde);tarde=setTimeout(()=>{if(!fila)fila=requestAnimationFrame(passa)},420)};
new MutationObserver(pede).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('resize',pede);
window.recortePilhas=pede;pede();
})();
