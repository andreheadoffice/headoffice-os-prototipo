/* 3.28.1 · prévias presas: altura que cabe na janela no computador; no celular, botão "Ver prévia" com folha */
(function(){
const MOB=()=>matchMedia('(max-width:767px)').matches;
function size(){const p=document.getElementById('os-pane');if(p)p.style.setProperty('--pvh',Math.max(320,p.clientHeight-24)+'px')}
let pill=null,io=null;
/* prévias que ganham o botão no celular: a do chat (Mensagens iniciais), a do Portal e a da Bolha no site */
const PV=[['.b1-chat','.b1-2c','Prévia do chat'],['.cn-ptp','.cn-pt','Prévia da página'],['.cn-ed .cn-stage','.cn-ed','Prévia do site']];
function all(){const out=[];for(const [q,r,l] of PV)document.querySelectorAll('#os-pane '+q+',.frame '+q).forEach(c=>{if(c.offsetParent&&!out.some(x=>x.c===c))out.push({c,r:c.closest(r),l,chat:false,ed:false})});return out}
let L=[];const vis=e=>{const q=e.getBoundingClientRect();return Math.max(0,Math.min(q.bottom,innerHeight)-Math.max(q.top,0))};
/* a prévia da vez é a da seção que mais ocupa a tela agora */
function find(){let best=null,bv=0;for(const x of L){if(!x.r)continue;const v=vis(x.r);if(v>bv){bv=v;best=x}}return best}
function wire(){size();if(io){io.disconnect();io=null}L=all();
 if(!MOB()||!L.length){if(pill)pill.classList.remove('on');return}
 if(!pill){pill=document.createElement('button');pill.className='pv-pill';pill.type='button';pill.innerHTML=(window.ic?ic('eye','s'):'')+'<span>Ver prévia</span>';pill.addEventListener('click',open);document.body.appendChild(pill)}
 const upd=()=>{const f=find();const sc=[document.getElementById('os-pane'),document.querySelector('.frame')].find(e=>e&&e.scrollHeight>e.clientHeight+4);const end=sc&&sc.scrollTop+sc.clientHeight>sc.scrollHeight-140;/* no fim da página o botão sai, para não cobrir o último conteúdo */
 pill.classList.toggle('on',!!(f&&f.ed&&!f.chat&&!end))};window.__pvUpd=upd;
 io=new IntersectionObserver(es=>{es.forEach(e=>{for(const x of L){if(e.target===x.c)x.chat=e.intersectionRatio>.25;else if(e.target===x.r)x.ed=e.isIntersecting}});upd()},{threshold:[0,.25,.5]});
 for(const x of L){io.observe(x.c);if(x.r)io.observe(x.r)}}
function open(){const f=find();if(!f)return;const c=f.c;const dim=document.createElement('div');dim.className='pv-dim';const sh=document.createElement('div');sh.className='pv-sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-label',f.l);
 sh.innerHTML=`<div class="pv-h"><span>${f.l}</span><button class="iconbtn" type="button" aria-label="Fechar a prévia">${window.ic?ic('x','s'):'×'}</button></div>`;const cl=c.cloneNode(true);cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));cl.querySelectorAll('button').forEach(b=>b.disabled=true);sh.appendChild(cl);
 const close=()=>{dim.remove();sh.remove();pill&&pill.focus({preventScroll:true})};dim.addEventListener('click',close);sh.querySelector('.pv-h button').addEventListener('click',close);
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});document.body.append(dim,sh);sh.querySelector('.pv-h button').focus({preventScroll:true})}
if(typeof render==='function'){const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);requestAnimationFrame(wire);return o}}
addEventListener('resize',()=>requestAnimationFrame(wire));let pvT=0;addEventListener('scroll',()=>{if(pvT)return;pvT=requestAnimationFrame(()=>{pvT=0;window.__pvUpd&&window.__pvUpd()})},true);addEventListener('hashchange',()=>{if(pill)pill.classList.remove('on')});
})();
