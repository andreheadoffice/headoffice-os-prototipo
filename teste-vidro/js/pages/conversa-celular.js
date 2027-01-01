/* Conversa aberta no celular: a altura acompanha o teclado, para o campo e a última mensagem ficarem à vista. Precisa vir depois de atendimento.js. */
{
const H=document.documentElement,V=window.visualViewport,cel=()=>matchMedia('(max-width:767px)').matches;let alto=0,larg=0,antes=0;
const cresce=()=>{const t=document.getElementById('cx-t');if(!t||!cel()||CSS.supports('field-sizing','content'))return;t.style.height='44px';t.style.height=Math.min(148,t.scrollHeight+2)+'px'};
const mede=()=>{const cx=document.querySelector('.cx.open');if(!cx||!cel()){if(H.style.getPropertyValue('--cel')){H.style.removeProperty('--cel');H.style.removeProperty('--cp');H.classList.remove('cel-tecla')}return}
 const h=Math.round(V?V.height:innerHeight);if(larg!==innerWidth){larg=innerWidth;alto=0}alto=Math.max(alto,h);const tecla=alto-h>150&&!!cx.querySelector('#cx-t');
 H.style.setProperty('--cel',h+'px');H.classList.toggle('cel-tecla',tecla);const cp=cx.querySelector('.cx-cp');if(cp)H.style.setProperty('--cp',Math.round(cp.offsetHeight)+'px');if(tecla&&(scrollY||V&&V.offsetTop))scrollTo(0,0);
 if(antes!==h){antes=h;const th=document.getElementById('cxth');if(th)th.scrollTop=th.scrollHeight}};
if(V){V.addEventListener('resize',mede);V.addEventListener('scroll',mede)}addEventListener('resize',mede);
document.addEventListener('input',e=>{if(e.target.id==='cx-t'){const th=document.getElementById('cxth'),f=th&&th.scrollHeight-th.scrollTop-th.clientHeight<80;cresce();mede();if(f)requestAnimationFrame(()=>{th.scrollTop=th.scrollHeight})}},true);
const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);mede();cresce();return out};mede();
}
