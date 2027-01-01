/* Trocar de aba dentro da mesma área muda só o miolo: o cabeçalho, as abas, o menu e o cartão do perfil ficam onde estão.
   Vale para Configurações, Conversas e Base de dados. Precisa vir antes de js/pages/conversas.js. */
{
const FAM=r=>/^config-/.test(r)?'config':/^conversas?(-|$)/.test(r)?'conv':/^(dados(-|$)|base-)/.test(r)?'dados':'';
const KEEP={conv:'.phx,.at-sub',dados:'.phx,.db2-side'};
let last={r:'',o:''};
const r0=render;
/* troca de lugar só o que mudou; o que fica igual nem é refeito */
function syncNav(a,b){const A=[...a.querySelectorAll('a,button')],B=[...b.querySelectorAll('a,button')];if(A.length!==B.length||A.some((x,i)=>x.getAttribute('href')!==B[i].getAttribute('href')))return false;
 A.forEach((x,i)=>{const y=B[i];if(y.hasAttribute('aria-current'))x.setAttribute('aria-current',y.getAttribute('aria-current'));else x.removeAttribute('aria-current');if(x.innerHTML!==y.innerHTML)x.innerHTML=y.innerHTML});return true}
function patch(fam){
 const c=document.querySelector('.frame .content'),f=pageFor(st.route);if(!c||!f)return false;
 const t=document.createElement('div');t.innerHTML=f();
 if(fam==='config'){const p0=c.querySelector('#cf-pane'),p1=t.querySelector('#cf-pane'),n0=c.querySelector('.cf-side .cf-nav'),n1=t.querySelector('.cf-side .cf-nav');if(!p0||!p1||!n0||!n1||!syncNav(n0,n1))return false;
  const m0=c.querySelector('.cf-me'),m1=t.querySelector('.cf-me');if(m0&&m1&&m0.outerHTML!==m1.outerHTML)m0.replaceWith(m1);p0.replaceWith(p1)}
 else{const keep=KEEP[fam],a=[...c.children],b=[...t.children];const h0=a.find(e=>e.matches('.phx')),h1=b.find(e=>e.matches('.phx'));if(!h0||!h1)return false;
  if(h0.innerHTML!==h1.innerHTML){const n0=h0.querySelector('.phx-tabs'),n1=h1.querySelector('.phx-tabs'),s0=n0?h0.outerHTML.replace(n0.outerHTML,''):h0.outerHTML,s1=n1?h1.outerHTML.replace(n1.outerHTML,''):h1.outerHTML;if(s0!==s1||!n0||!n1||!syncNav(n0,n1))h0.replaceWith(h1)}
  if(fam==='dados'){const g0=c.querySelector('.db2'),g1=t.querySelector('.db2');if(!g0||!g1)return false;const s0=g0.querySelector('.db2-side'),s1=g1.querySelector('.db2-side'),m0=g0.querySelector('.db2-main'),m1=g1.querySelector('.db2-main'),b0=g0.querySelector('.db2-mtog'),b1=g1.querySelector('.db2-mtog');if(!s0||!s1||!m0||!m1)return false;
   if(b0&&b1&&b0.outerHTML!==b1.outerHTML)b0.replaceWith(b1);if(s0.outerHTML!==s1.outerHTML){const y=s0.scrollTop;s0.replaceWith(s1);s1.style.scrollBehavior='auto';s1.scrollTop=y;s1.style.scrollBehavior=''}m0.replaceWith(m1)}
  else{const u0=a.find(e=>e.matches('.at-sub,.cl-nav')),u1=b.find(e=>e.matches('.at-sub,.cl-nav'));let sub=null;if(u0&&u1&&syncNav(u0,u1))sub=u0;
   a.forEach(e=>{if(!e.matches('.phx')&&e!==sub)e.remove()});const head=c.querySelector('.phx');let at=head;b.forEach(e=>{if(e.matches('.phx'))return;if(e===u1&&sub){at=sub;return}at.after(e);at=e})}}
 return true}
/* os números do menu de cima e do celular acompanham, sem refazer o menu */
function avisos(){const t=document.createElement('div');t.innerHTML=topbar()+bottomnav();['.tnav','.bnav'].forEach(q=>{const a=document.querySelector(q),b=t.querySelector(q);if(!a||!b)return;b.querySelectorAll('a[href]').forEach(y=>{const x=a.querySelector(`a[href="${y.getAttribute('href')}"]`);if(!x)return;const m=x.querySelector('.bn'),n=y.querySelector('.bn');if((m?m.textContent:'')===(n?n.textContent:''))return;if(m)m.remove();if(n)x.append(n);['aria-label','data-tip'].forEach(k=>{if(y.hasAttribute(k))x.setAttribute(k,y.getAttribute(k))})})})}
/* o foco do teclado fica onde a pessoa está: na aba escolhida ou, ao abrir uma conversa, na linha dela (no celular, no Voltar). Se outra coisa já pegou o foco, não mexe */
const volta=(foi,de)=>{const abriu=/^conversa-/.test(st.route)&&de.r!==st.route;if(!de.r||!foi&&!abriu)return;/* ao carregar a página, o começo é o começo */setTimeout(()=>{const a=document.activeElement;if(st.modal||st.drawer||a&&a!==document.body&&a.id!=='main'&&document.contains(a))return;
 for(const q of abriu?['.cx-it[aria-current="true"]','.cx-back']:[`.frame .content a[href="${foi}"]`,'.cl-nav a[aria-current=page],.cf-nav a[aria-current=page],.db2-side [aria-current=page]']){const e=document.querySelector(q);if(e&&e.getClientRects().length){e.focus({preventScroll:true});const l=e.closest('.cx-list');if(l){const x=e.getBoundingClientRect(),y=l.getBoundingClientRect();if(x.top<y.top||x.bottom>y.bottom)l.scrollTop+=x.top-y.top-(y.height-x.height)/2}return}}},50)}
window.render=render=function(){
 const de={...last},at=document.activeElement,foi=at&&at.matches&&at.matches('.cl-nav a,.cf-nav a,.db2-side a')?at.getAttribute('href'):'';
 const c=document.querySelector('.frame .content'),fam=FAM(st.route),same=fam&&fam===FAM(last.r)&&last.o===st.office&&last.r!==st.route;
 const layer=st.modal||st.drawer||st.pop||st.palette||st.loading||document.querySelector('#root .pop,#root .modal,#root .drawer,#root .palette');
 last={r:st.route,o:st.office};
 if(c)c.classList.remove('miolo');
 if(same&&!layer&&c){let ok=false;try{ok=patch(fam)}catch(e){ok=false}
  if(ok){const n=document.querySelector('.frame .content');n.classList.add('miolo');n.dataset.fam=fam;avisos();softToasts();
   /* quem observa a página (quadros, fileiras) sabe que algo mudou */
   const k=document.createComment('');root.append(k);k.remove();
   if(typeof fitBig==='function')fitBig();if(typeof tabsIntoView==='function')tabsIntoView();if(typeof snap==='function')snap();
   if(st.chat.open&&typeof chatPatch==='function')chatPatch();volta(foi,de);return}}
 const out=r0.apply(this,arguments);if(fam&&de.r!==st.route)volta(foi,de);return out};
/* busca sem acento e sem maiúscula, igual em toda a área */
window.hoNorm=window.hoNorm||(s=>String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim());
}
