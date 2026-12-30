/* Miolo que rola por dentro (CRM e Painel): título, visões e filtros ficam sempre à vista e só o conteúdo rola.
   Usa a classe .pnl-rola com data-k. Guarda a rolagem entre um clique e outro e volta ao alto quando a chave muda.
   No celular a página rola inteira, como nas outras telas. */
;(function(){
const Y=new Map(),H=document.documentElement;let hooked=false;
const edge=m=>{m.classList.toggle('m-t',m.scrollTop>2);m.classList.toggle('m-b',m.scrollTop+m.clientHeight<m.scrollHeight-2)};
const fit=()=>{const m=document.querySelector('.pnl-rola'),fr=document.querySelector('.frame');
 if(!m||!fr||matchMedia('(max-width:767px)').matches||!/(auto|scroll)/.test(getComputedStyle(fr).overflowY)){H.classList.remove('rola-on');if(m){m.style.height='';m.classList.remove('fit')}return}
 H.classList.add('rola-on');const o=m.getBoundingClientRect().top-fr.getBoundingClientRect().top+fr.scrollTop,h=Math.floor(fr.clientHeight-o);
 /* janela muito baixa: a página volta a rolar inteira, para o conteúdo não virar uma fresta */
 if(h<260){H.classList.remove('rola-on');m.style.height='';m.classList.remove('fit');return}
 m.style.height=h+'px';m.classList.add('fit');
 if(!m.__y){m.__y=1;const y=Y.get(m.dataset.k);if(y){m.scrollTop=y}m.addEventListener('scroll',()=>{Y.set(m.dataset.k,m.scrollTop);edge(m)},{passive:true})}edge(m)};
/* linha de visões: some aos poucos na ponta quando há mais para o lado, e a visão escolhida fica sempre à vista */
const lado=()=>document.querySelectorAll('.crm-vtabs,.cl-nav .tabs,.crm-vrow,.phx-k').forEach(e=>{const f=()=>{e.classList.toggle('m-l',e.scrollLeft>2);e.classList.toggle('m-r',e.scrollLeft+e.clientWidth<e.scrollWidth-2)};if(!e.__l){e.__l=1;e.addEventListener('scroll',f,{passive:true});const on=e.matches('.crm-vrow')&&e.querySelector('.crm-vact .btn')||e.querySelector('[aria-pressed=true],[aria-current=page]');if(on){const a=on.offsetLeft-e.offsetLeft,b=a+on.offsetWidth;if(b>e.scrollLeft+e.clientWidth-44)e.scrollLeft=b-e.clientWidth+48;else if(a<e.scrollLeft+44)e.scrollLeft=a-48}if(e.scrollLeft<24)e.scrollLeft=0}f()});
window.rolaFit=()=>{fit();lado()};window.rolaZera=k=>{for(const x of [...Y.keys()])if(!k||x.startsWith(k))Y.delete(x)};
const go=()=>{if(!hooked&&window.hoFit){hooked=true;const f0=window.hoFit;window.hoFit=function(){f0();fit();lado()}}fit();lado()};
const r=document.getElementById('root');if(r)new MutationObserver(go).observe(r,{childList:true});
addEventListener('resize',()=>{fit();lado()});addEventListener('hashchange',()=>Y.clear());
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)})();
