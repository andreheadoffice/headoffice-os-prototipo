/* Teclado nas janelas e gavetas: ao abrir, o foco entra; Tab roda por dentro; ao fechar, volta para quem abriu.
   E, para quem usa teclado, o foco fica no mesmo botão quando a tela se refaz. Vem depois de js/motion.js. */
if(!window.hoFoco){window.hoFoco=1;
(()=>{
const Q='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
const layer=()=>document.querySelector('#root .palette')||document.querySelector('#root .modal')||document.querySelector('#root .drawer');
const kind=()=>st.palette?'pal':st.modal?'m:'+st.modal.k:st.drawer?'d:'+st.drawer.k+':'+(st.drawer.id||''):'';
const vis=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[inert],[aria-hidden=true]');
/* um jeito de achar o mesmo elemento depois que a tela se refaz */
const keyOf=e=>{if(!e||e===document.body||!e.closest||!e.closest('#root,#strip'))return null;if(e.id)return {q:'#'+CSS.escape(e.id),i:0};
 const t=e.tagName.toLowerCase(),A=['data-act','data-act-change','data-id','data-k','data-v','data-r','data-c','data-t','data-b','data-pop','data-i','name','value','href'].filter(a=>e.hasAttribute(a)&&!(a==='value'&&t==='input'&&!/radio|checkbox/.test(e.type)));if(!A.length)return null;
 const q=t+A.map(a=>`[${a}="${CSS.escape(e.getAttribute(a))}"]`).join('');return {q,i:[...document.querySelectorAll(q)].indexOf(e)}};
const find=k=>{if(!k)return null;try{const L=document.querySelectorAll(k.q);return L[k.i]||L[0]||null}catch(e){return null}};
const stack=[];let was='',lastPress=null;
/* a conversa da Iara e dos IAgentes: ao fechar, o foco volta para quem abriu, ou para a bolha */
const emC=()=>!!(st.chat&&st.chat.open)||!!(window.CHATV&&CHATV.isIx(st.route));let cw=false,cb=null;
const volta=k=>setTimeout(()=>{if(layer())return;const x=document.activeElement;if(x&&x!==document.body&&x.id!=='main')return;const e=find(k),f=e&&vis(e)?e:document.querySelector('.cb-fab');if(f&&vis(f))f.focus({preventScroll:true})},80);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,tr[data-act],[data-act]');lastPress=keyOf(b)},true);
const enter=()=>{const L=layer();if(!L||L.contains(document.activeElement))return;
 const safe=L.classList.contains('modal')&&[...L.querySelectorAll('[autofocus]'),...L.querySelectorAll('.modal-f .btn.g,.modal-f .btn.s')].find(e=>vis(e)&&!e.disabled&&!e.matches('.d,.ds'));
 if(safe){safe.focus();return}L.setAttribute('tabindex','-1');L.style.outline='none';L.focus()};
const r0=render;
window.render=render=function(){
 const had=was,a=document.activeElement,key=keyOf(a),inL=layer()&&layer().contains(a);
 const out=r0.apply(this,arguments);const now=kind(),c=emC();if(c!==cw){cw=c;if(c)cb=key||lastPress;else{volta(cb);cb=null}}
 if(now!==had){was=now;
  if(now){if(!had)stack.push(key||lastPress);setTimeout(enter,60)}
  else if(had){const back=stack.pop();stack.length=0;setTimeout(()=>{if(layer())return;const x=document.activeElement;if(x&&x!==document.body)return;const e=find(back);if(e&&vis(e))e.focus()},60)}}
 else if((window.__kbd||inL)&&key&&(document.activeElement===document.body||!document.activeElement)){const e=find(key);if(e&&vis(e))e.focus();else if(now)enter()}
 return out};
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const L=layer();if(!L)return;const F=[...L.querySelectorAll(Q)].filter(vis);if(!F.length){e.preventDefault();return}
 const a=document.activeElement,i=F.indexOf(a);if(!L.contains(a)){e.preventDefault();(e.shiftKey?F[F.length-1]:F[0]).focus();return}
 if(e.shiftKey&&(i<=0)){e.preventDefault();F[F.length-1].focus()}else if(!e.shiftKey&&i===F.length-1){e.preventDefault();F[0].focus()}},true);
})()}
