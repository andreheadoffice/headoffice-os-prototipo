/* "Salvo e valendo": na página do IAgente, toda mudança diz na hora que foi salva e se já vale nas conversas.
   No computador o aviso mora no cabeçalho, que está sempre à vista. No celular, no título da parte em que a pessoa está.
   Nada tampa a tela. Depois de alguns segundos fica escrito "Salvo agora", e continua lá ao atualizar a página. */
(()=>{
const DUR=7000;let vis={};
const ag=()=>{const m=/^agente-(.+)$/.exec(st.route||'');return m&&AG(m[1])};
const quando=a=>Math.max(a.saved||0,a.vt||0);
/* no ar: já vale. Pausado ou rascunho: diz quando passa a valer */
const frase=a=>a.status==='rascunho'?'Salvo. Vale quando publicar':a.status==='pausado'?'Salvo. Vale quando retomar':'Salvo e valendo';
const dica=a=>a.status==='rascunho'?'A mudança está guardada. Os clientes veem depois que você publicar.':a.status==='pausado'?'A mudança está guardada e entra quando você retomar.':'As próximas respostas já usam esta mudança. Não precisa atualizar a página.';
const fresco=a=>a.vt&&Date.now()-a.vt<DUR;
const tx=a=>fresco(a)?frase(a):(t=>' Salvo '+rel(t)+(a.vt===t&&a.status!=='rascunho'&&a.status!=='pausado'?' e valendo':''))(quando(a));
let T=0;
function pinta(){const a=ag();if(!a)return;const s=document.getElementById('savedind');if(s){s.dataset.ts=quando(a);s.lastElementChild.textContent=tx(a);s.classList.toggle('vale',!!fresco(a));s.dataset.tip=dica(a);s.setAttribute('role','status')}
 /* celular: o cabeçalho rolou para fora; o aviso vai no título da parte */
 document.querySelectorAll('.sq-t .vale-p').forEach(e=>e.remove());if(fresco(a)&&innerWidth<768){const k=(st.agSec||{})[a.id],h=k&&k!=='geral'&&document.querySelector(`.sq-p[data-k="${k}"]>.sq-t`);if(h){const e=document.createElement('span');e.className='vale-p';e.innerHTML=ic('circle-check','s')+esc(a.status==='rascunho'||a.status==='pausado'?'Salvo':'Salvo e valendo');h.append(e);/* título comprido: o aviso encurta, o título não */const t=h.querySelector('h2');if(t&&t.scrollWidth>t.clientWidth+1)e.lastChild.nodeValue='Salvo'}}
 clearTimeout(T);if(fresco(a))T=setTimeout(pinta,Math.max(60,DUR-(Date.now()-a.vt)+30))}
function mudou(){const a=ag();if(!a)return;a.vt=vis[a.id]=Date.now();a.saved=a.status==='pausado'?a.saved:a.vt;setTimeout(pinta,0)}
/* o que grava sem avisar (a.saved mudou) também conta */
const olha=()=>{const a=ag();if(!a)return;const v=vis[a.id];if(v===undefined){vis[a.id]=quando(a);pinta();return}if((a.saved||0)>v){vis[a.id]=a.saved;a.vt=a.saved}pinta()};
{const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);olha();return o}}
setInterval(()=>{if(!document.hidden)pinta()},30000);
window.hoVale={tx,mudou,pilula(){const a=ag();if(!a)return 'Salvo';mudou();return a.status==='rascunho'||a.status==='pausado'?'Salvo':'Salvo e valendo'}};
})();
