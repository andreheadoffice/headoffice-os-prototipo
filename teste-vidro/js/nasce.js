/* Nascimento do IAgente: a mesma cena na criação e em "Gerar ou trocar foto".
   A pessoa é um retrato no escuro. A luz da cor dela acende atrás, chega ao rosto, ela abre os olhos e olha para você.
   Duas fases, porque a foto de verdade demora um tempo que ninguém sabe:
   1. espera(): só um vulto de olhos fechados, fora de foco, com a luz da cor dele. É a média de vários retratos (img/nasce), um para ela, um para ele e um neutro. Não usa a foto, então serve enquanto ela é gerada. Fica o tempo que precisar.
   2. revela(foto): a foto chegou. Leva 4 segundos e termina no rosto vivo.
   Com "Reduzir movimento": a espera fica parada e a foto aparece de uma vez. Sem bibliotecas. Estilo em css/criar.css. */
{
const COR={mel:'#E0981F',clara:'#D08C9B',davi:'#D3A021',teo:'#D8561F',iris:'#D01F86',bento:'#2BAFB4',luna:'#8B4FC4',otto:'#CFCFCF',rita:'#B3203A',gui:'#8C9A5E'};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-still')}catch(e){return false}};
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
const quem=f=>(/iagentes\/(\w+)\//.exec(f||'')||[])[1]||'';
function monta(el,{cor='#8A8A8A',luz=1}={}){
 el.classList.add('ns');el.style.setProperty('--nc',cor);el.style.setProperty('--nl',luz);
 el.innerHTML=`<i class="ns-luz"></i><div class="ns-q"><i class="ns-v"></i><i class="ns-v b"></i><div class="ns-r"></div></div><i class="ns-ch"></i>`;
 let vez=0;const q=el.querySelector('.ns-r'),S=(...a)=>el.style.setProperty(...a);
 const eu={
  luz(v){S('--nl',v)},cor(c){S('--nc',c)},vulto(p){el.classList.remove('ela','ele');if(p==='ela'||p==='ele')el.classList.add(p)},
  espera(){vez++;el.classList.remove('viva','abre','chega');el.classList.add('espera');q.innerHTML='';S('--nl',1);el.offsetWidth},
  /* a foto aparece pronta, sem cena: usada ao voltar para uma etapa já feita */
  pronta(foto){vez++;const k=quem(foto);el.classList.toggle('quadro',!k);S('--nc',COR[k]||cor);el.classList.remove('espera','abre');el.classList.add('chega','viva');q.innerHTML=rosto(foto,k);return this.eu()},
  eu(){return el.querySelector('iagente-vivo')},
  async revela(foto,{aoOlhar}={}){const n=++vez,k=quem(foto),ok=()=>n===vez&&el.isConnected;
   const im=new Image();im.src=foto;try{await im.decode()}catch(e){}if(!ok())return false;
   if(RM()){this.pronta(foto);aoOlhar&&aoOlhar();return true}
   S('--nc',COR[k]||cor);el.classList.toggle('quadro',!k);
   q.innerHTML=`<img src="${foto}" alt="" width="800" height="800">${k?palpebra(k):''}<i class="ns-s"></i>`;
   el.classList.remove('viva','espera');el.offsetWidth;el.classList.add('chega');
   await dorme(2900);if(!ok())return false;
   const p=el.querySelector('.ns-p');
   if(p){p.classList.add('a1');await dorme(420);if(!ok())return false;p.classList.remove('a1');await dorme(130);p.classList.add('a2');await dorme(300);if(!ok())return false}
   const v=document.createElement('div');v.innerHTML=rosto(foto,k);const novo=v.firstElementChild;q.prepend(novo);await dorme(60);
   el.classList.add('viva');aoOlhar&&aoOlhar();const e=this.eu();
   setTimeout(()=>{if(ok()){q.querySelectorAll(':scope>img,.ns-p,.ns-s').forEach(x=>x!==novo&&x.remove());e&&e.gesto&&e.gesto('sorriso',1500)}},500);
   return true},
  sai(){vez++}
 };return eu}
const rosto=(f,k)=>k&&(window.IAGENTES_META||{})[k]?`<iagente-vivo quem="${k}"><img src="${f}" alt="" width="800" height="800"></iagente-vivo>`:`<img src="${f}" alt="" width="800" height="800">`;
/* os olhos fechados são o quadro do meio da folha de piscar, posto no lugar exato */
function palpebra(k){const m=(window.IAGENTES_META||{})[k];if(!m)return '';const [a,b,c,d]=m.olh,P=x=>(x*100).toFixed(2)+'%';return `<i class="ns-p" style="left:${P(a)};top:${P(b)};width:${P(c-a)};height:${P(d-b)};background-image:url(img/iagentes/${k}/piscar.webp)"></i>`}
window.NASCE={monta,COR,quem,RM,dorme,corDe:f=>COR[quem(f)]||''};
}
