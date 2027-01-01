/* Movimento do protótipo: entrada de página, contadores, gráficos que se desenham.
   Só roda na troca de página (render() repinta tudo a cada clique) e respeita prefers-reduced-motion. */
{
const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
let last='';
const fmt=(n,dec)=>n.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});
function countUp(el){
 /* v3.9 conta só o texto do número: não apaga pedaços com estilo próprio, como o "/15" menor do anel */
 if(el.dataset.counted)return;const tn=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.nodeValue));if(!tn)return;const txt=tn.nodeValue;const m=txt.match(/(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?/);if(!m)return;
 const intPart=m[1].replace(/\./g,''),dec=m[2]?m[2].length-1:0,target=parseFloat(intPart+(m[2]?'.'+m[2].slice(1):''));if(!isFinite(target)||target===0)return;
 el.dataset.counted=1;const pre=txt.slice(0,m.index),post=txt.slice(m.index+m[0].length),t0=performance.now(),D=900;
 /* 3.28.1.4 · o número final fica escrito; a contagem só roda por cima se o primeiro quadro vier logo. Com a página ocupada, nada de ficar parado no zero */
 let a0=0;const fim=()=>{tn.nodeValue=txt};const sv=setTimeout(fim,D+300);
 const step=t=>{if(!a0){if(t-t0>140||!document.contains(el)){clearTimeout(sv);fim();return}a0=t}const p=Math.max(0,Math.min(1,(t-a0)/D)),e=1-Math.pow(1-p,3);tn.nodeValue=pre+fmt(target*e,dec)+post;if(p<1)requestAnimationFrame(step);else{clearTimeout(sv);fim()}};
 requestAnimationFrame(step)}
function enter(){
 const c=document.querySelector('.frame .content');if(!c)return;
 if(c.classList.contains('miolo'))return;/* trocar de aba na mesma área não é entrada: nada some para entrar de novo */
 c.classList.remove('enter');void c.offsetWidth;c.classList.add('enter');
 c.querySelectorAll('.pn-kv b.num,.kpi .v.num,.crm-kv,.os-strip b.num,.os-ring b,.hx-goal-n,.ng-score b,.ng-pv b').forEach(countUp);
 c.querySelectorAll('.pn-ln path[stroke]').forEach(p=>{try{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.1s cubic-bezier(.3,.7,.2,1)';p.style.strokeDashoffset=0}catch(e){}});
 setTimeout(()=>c.classList.remove('enter'),1400)}
/* A moldura rola por dentro no computador (como no OS): guarda e devolve a rolagem a cada repintura */
const FR=()=>{const f=document.querySelector('.frame');return f&&getComputedStyle(f).overflowY==='auto'?f:null};
const ws=window.scrollTo.bind(window);
window.scrollTo=function(x,y){const f=FR();if(f){if(typeof x==='object')f.scrollTo(x);else f.scrollTo(x||0,y||0)}else ws(x,y)};
const _render=render;
/* um item com id é o mesmo item mesmo quando o texto muda (renomear, editar no lugar): não entra de novo */
const NK=e=>e.id?'#'+e.id:e.textContent.replace(/\s+/g,' ').trim();
const NEWSEL='.ag-row,.crm-card,.li,.tbl tbody tr,.pn-b,.os-tile,section.tm,.ac,.hx-need,.cv-row,.kb-card,.tk-card,.lb-row,.cm,.os-tr>span';
render=function(){const f=FR(),k0=st.office+'|'+st.route,keep=f&&k0===last?f.scrollTop:0,se=document.scrollingElement,dkeep=!f&&se&&k0===last?se.scrollTop:0;const pn0=document.querySelector('#os-pane,#cf-pane'),pkeep=pn0&&k0===last?[pn0.id,pn0.dataset.k,pn0.scrollTop]:null;const KS='.os-rail,.cf-side .cf-nav,.cbp-row,.cb-col';const ks=k0===last?[...document.querySelectorAll(KS)].map(e=>[e.className,e.scrollTop,e.scrollLeft]):[];
 const PK=()=>{const e=document.querySelector('#os-pane,#cf-pane');return e?e.dataset.k:''},pk0=PK();let snap=null;const c0=document.querySelector('.frame .content');if(c0&&k0===last){snap=new Set();snap.n=0;c0.querySelectorAll(NEWSEL).forEach(e=>{snap.add(NK(e));snap.n++})}
 _render.apply(this,arguments);
 if(snap&&!RM()&&PK()===pk0){const c1=document.querySelector('.frame .content');if(c1){const all=[...c1.querySelectorAll(NEWSEL)],nw=all.filter(e=>!snap.has(NK(e)));/* só entra o que foi acrescentado; item editado no lugar não pisca */if(nw.length&&nw.length<=6&&all.length>snap.n)nw.forEach(e=>e.classList.add('fx-in'))}}
 const sp=document.getElementById('strip');if(sp)document.documentElement.style.setProperty('--strip',sp.offsetHeight+'px');
 const f2=FR();if(f2&&keep){f2.style.scrollBehavior='auto';f2.scrollTop=keep;f2.style.scrollBehavior=''}ks.forEach(([c,t,l])=>{const e=document.getElementsByClassName(String(c).split(' ')[0])[0];if(e){e.style.scrollBehavior='auto';e.scrollTop=t;e.scrollLeft=l;e.style.scrollBehavior=''}});if(typeof fitBig==='function')fitBig();if(typeof tabsIntoView==='function')tabsIntoView();
 if(dkeep&&se){const h=document.documentElement;h.style.scrollBehavior='auto';se.scrollTop=dkeep;h.style.scrollBehavior=''}
 if(pkeep){const pn=document.getElementById(pkeep[0]);if(pn&&pn.dataset.k===pkeep[1]&&pkeep[2]){pn.style.scrollBehavior='auto';pn.scrollTop=pkeep[2];pn.style.scrollBehavior=''}}
 if(st.loading)return;const k=st.office+'|'+st.route;if(k!==last){last=k;if(!RM())requestAnimationFrame(enter)}};
addEventListener('resize',()=>{const sp=document.getElementById('strip');if(sp)document.documentElement.style.setProperty('--strip',sp.offsetHeight+'px')});

/* "Salvo" junto do campo: toda troca e todo texto salvo sozinho mostram o resultado onde a pessoa mexeu */
function pill(el,txt,bad){if(txt==='Salvo'&&!bad&&window.hoVale)txt=hoVale.pilula();if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width)return;const p=document.createElement('div');p.className='fx-pill'+(bad?' bad':'');p.innerHTML=(bad?'':'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>')+txt;
 p.style.left=Math.min(innerWidth-110,r.right-8)+'px';p.style.top=Math.max(8,r.top-14)+'px';document.body.appendChild(p);setTimeout(()=>p.classList.add('out'),1100);setTimeout(()=>p.remove(),1500)}
window.fxPill=pill;
/* escolher filtro, marcar linha ou preencher antes de confirmar não salva nada: ali não aparece "Salvo". Campo recusado também não. */
const mudo=t=>!!t.closest('[data-semsalvo]')||t.getAttribute('aria-invalid')==='true';
document.addEventListener('change',e=>{const t=e.target.closest&&e.target.closest('[data-act-change]');if(!t)return;const box=t.closest('.ag-row,.choice,.os-sl,label,.field')||t;setTimeout(()=>{if(!mudo(t))pill(box,'Salvo')},30)},true);
let tmr=null;document.addEventListener('input',e=>{const t=e.target;if(!t.matches||!t.matches('textarea[data-act-input],input[data-act-input]:not([type=search]):not([id*="q"])'))return;if(/busca|buscar/i.test(t.placeholder||''))return;
 clearTimeout(tmr);t.closest('.field')?.classList.add('fx-saving');tmr=setTimeout(()=>{t.closest('.field')?.classList.remove('fx-saving');if(!mudo(t))pill(t,'Salvo')},700)},true);
}
;(function(){if(!window.matchMedia)return;const m=matchMedia('(hover:hover) and (pointer:fine) and (min-width:768px)');const f=()=>document.documentElement.classList.toggle('can-hover',m.matches);f();m.addEventListener&&m.addEventListener('change',f)})();

/* Nenhum clique muda a rolagem: foco sem rolar e a página do navegador sempre no topo quando a moldura é quem rola */
;(function(){const _f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){return _f.call(this,Object.assign({preventScroll:true},o||{}))};
const fix=()=>{const f=document.querySelector('.frame');if(f&&getComputedStyle(f).overflowY==='auto'){const se=document.scrollingElement;if(se&&se.scrollTop)se.scrollTop=0}};addEventListener('scroll',fix,{passive:true});document.addEventListener('focusin',()=>requestAnimationFrame(fix))})();
/* fade só onde tem conteúdo escondido */
(function(){const upd=e=>{if(!e||!e.classList)return;e.classList.toggle('is-sc',e.scrollTop>4);e.classList.toggle('at-end',e.scrollTop+e.clientHeight>=e.scrollHeight-4)};
 document.addEventListener('scroll',ev=>{const t=ev.target;if(t.classList&&(t.classList.contains('os-pane')||t.classList.contains('cf-pane')))upd(t)},true);
 const mo=new MutationObserver(()=>document.querySelectorAll('.os-pane,.cf-pane').forEach(upd));const r=document.getElementById('root');if(r&&window.MutationObserver)mo.observe(r,{childList:true});})();
(function(){const SEL='.tk-board,.db2-wrap,.crm-board';const upd=e=>e.classList.toggle('x-more',e.scrollLeft+e.clientWidth<e.scrollWidth-4);
 document.addEventListener('scroll',ev=>{const t=ev.target;if(t.matches&&t.matches(SEL))upd(t)},true);
 const all=()=>document.querySelectorAll(SEL).forEach(upd);addEventListener('resize',all);
 const r=document.getElementById('root');if(r&&window.MutationObserver)new MutationObserver(()=>requestAnimationFrame(all)).observe(r,{childList:true});})();
/* com a conversa solta aberta, a moldura vai até a conversa, com o mesmo respiro de 16 px das bordas */
(function(){const fit=()=>{const p=document.querySelector('.app.chat-float ~ .cbp.v2, .cbp.v2:not(.dock)');if(!p||!document.querySelector('.app.chat-float'))return;const l=p.offsetLeft;if(l>0)document.documentElement.style.setProperty('--cbp-room',Math.round(innerWidth-l+16)+'px');const f=document.querySelector('.frame');if(f){const r=f.getBoundingClientRect();document.documentElement.style.setProperty('--cbp-t',Math.round(Math.max(r.top,8))+'px');document.documentElement.style.setProperty('--cbp-b',Math.round(Math.max(16,innerHeight-Math.min(r.bottom,innerHeight-16)))+'px')}};
 addEventListener('resize',fit);const r=document.getElementById('root');if(r&&window.MutationObserver)new MutationObserver(fit).observe(r,{childList:true});})();
/* v3.8 Laterais que deslizam: o painel da Iara (encaixado ou solto), a conversa de teste e as gavetas entram e saem deslizando,
   e a moldura acompanha no mesmo tempo e na mesma curva. Abrir 300ms, fechar 240ms. Sem nada disso com movimento reduzido. */
;(function(){
 const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 const OPEN={duration:300,easing:'cubic-bezier(.32,.72,0,1)'},CLOSE={duration:240,easing:'cubic-bezier(.32,.72,0,1)'};
 const SIDES=['.cbp','.panel','.drawer','.modal','.backdrop'];
 const key=e=>e.classList.contains('cbp')?'cbp':e.classList.contains('panel')?'panel':e.classList.contains('drawer')?'drawer':e.classList.contains('modal')?'modal':'backdrop';
 const edge=e=>{if(matchMedia('(max-width:767px)').matches&&!e.classList.contains('drawer'))return 'bottom';if(e.classList.contains('modal'))return 'center';if(e.classList.contains('backdrop'))return 'fade';if(e.classList.contains('cbp')&&e.classList.contains('dock'))return 'left';return 'right'};
 /* 3.25.2: a posição de repouso do próprio elemento (no celular, um modal centrado tem translate(-50%,-50%)) entra na animação, para ele não deslizar torto e pular no fim */
 const base=e=>{if(e._b!==undefined)return e._b;const t=getComputedStyle(e).transform;return e._b=(t&&t!=='none')?t:''};
 const off=(e,r)=>{const g=edge(e),b=base(e);if(g==='left')return `${b} translateX(${-Math.round(r.right+8)}px)`;if(g==='right')return `${b} translateX(${Math.round(innerWidth-r.left+8)}px)`;if(g==='bottom')return `${b} translateY(${Math.round(innerHeight-r.top)}px)`;if(g==='center')return 'translate(-50%,-48%) scale(.97)';return 'none'};
 const onT=e=>edge(e)==='center'?'translate(-50%,-50%)':(base(e)||'none');
 const prev=render;
 render=function(){
  if(RM()||!Element.prototype.animate)return prev.apply(this,arguments);
  const old={};document.querySelectorAll(SIDES.map(s=>'#root '+s).join(',')).forEach(e=>{if(!e.classList.contains('fx-ghost'))old[key(e)+(e.classList.contains('dock')?':d':'')]={el:e,r:e.getBoundingClientRect()}});
  const f0=document.querySelector('.frame'),fr0=f0&&f0.getBoundingClientRect();
  prev.apply(this,arguments);
  const now={};document.querySelectorAll(SIDES.map(s=>'#root '+s).join(',')).forEach(e=>{now[key(e)+(e.classList.contains('dock')?':d':'')]=e});
  const leaving=Object.keys(old).filter(k=>!now[k]),coming=Object.keys(now).filter(k=>!old[k]);
  if(!leaving.length&&!coming.length)return;
  const T=coming.some(k=>k!=='backdrop')?OPEN:CLOSE;
  leaving.forEach(k=>{const {el,r}=old[k];if(!r.width)return;el.classList.add('fx-ghost');el.setAttribute('aria-hidden','true');el.removeAttribute('id');el.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
   const g=edge(el);const cs=el.style;if(g!=='center'){el._b='';cs.left=r.left+'px';cs.top=r.top+'px';cs.width=r.width+'px';cs.height=r.height+'px';cs.right='auto';cs.bottom='auto';cs.margin='0'}cs.pointerEvents='none';cs.animation='none';document.body.appendChild(el);
   const a=el.animate(g==='fade'?[{opacity:1},{opacity:0}]:[{transform:onT(el),opacity:1},{transform:off(el,r),opacity:g==='center'?0:.6}],{...CLOSE,fill:'forwards'});a.onfinish=()=>el.remove();setTimeout(()=>el.remove(),CLOSE.duration+120)});
  coming.forEach(k=>{const el=now[k];el.style.animation='none';delete el._b;base(el);const r=el.getBoundingClientRect();const g=edge(el);
   el.animate(g==='fade'?[{opacity:0},{opacity:1}]:[{transform:off(el,r),opacity:g==='center'?0:.6},{transform:onT(el),opacity:1}],T)});
  const f1=document.querySelector('.frame');/* 3.29.2.1 · quem vai para outra tela que ocupa a moldura toda (tela cheia, ligação) pede para a moldura não deslizar: ela já aparece inteira */const semM=!!window.__semMoldura;window.__semMoldura=0;if(semM&&f1&&f1.getAnimations)f1.getAnimations().forEach(x=>x.cancel());if(f0&&f1&&fr0&&!semM){Promise.resolve().then(()=>{const fr1=f1.getBoundingClientRect(),dl=fr0.left-fr1.left,dr=fr1.right-fr0.right;if(Math.abs(dl)<2&&Math.abs(dr)<2)return;const cs=getComputedStyle(f1),ml=parseFloat(cs.marginLeft)||0,mr=parseFloat(cs.marginRight)||0;
   const keep=[f1,...document.querySelectorAll('#os-pane,#cf-pane')].map(e=>[e,e.scrollTop]);
   const an=f1.animate([{marginLeft:(ml+dl)+'px',marginRight:(mr+dr)+'px'},{marginLeft:ml+'px',marginRight:mr+'px'}],coming.some(k=>k==='cbp'||k==='cbp:d'||k==='panel')?OPEN:CLOSE);
   /* enquanto a moldura muda de largura o navegador pode encurtar a rolagem; no fim, devolve a posição de antes */
   const back=()=>keep.forEach(([e,t])=>{if(document.contains(e)&&Math.abs(e.scrollTop-t)>1){e.style.scrollBehavior='auto';e.scrollTop=t;e.style.scrollBehavior=''}});an.onfinish=back;an.oncancel=back;setTimeout(back,420)})}
 };
})();
/* v3.8 Fileiras que rolam para o lado: avatares da Iara, abas, chips, quadros de Tarefas e CRM, visões da Base.
   Roda do mouse vira rolagem lateral nas fileiras baixas, arrastar com o mouse rola, toque e trackpad já rolam,
   esmaecido nas duas pontas quando há mais coisa e setas discretas ao passar o mouse. */
;(function(){
 const ROW='.cbp-row,.tabs,.db2-tabs,.lb-fold,.os-rail,.cf-nav,.os-catc,.tk-chips,.chips,.hx-row';
 const BOARD='.tk-board,.crm-board,.db2-wrap,.db2-board';
 const SEL=ROW+','+BOARD;
 const canX=e=>e.scrollWidth>e.clientWidth+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowX);
 const upd=e=>{if(!e||!e.classList)return;const c=canX(e);e.classList.toggle('x-l',c&&e.scrollLeft>4);e.classList.toggle('x-r',c&&e.scrollLeft+e.clientWidth<e.scrollWidth-4);e.classList.toggle('x-more',c&&e.scrollLeft+e.clientWidth<e.scrollWidth-4);if(e===cur)place()};
 const all=()=>document.querySelectorAll(SEL).forEach(upd);
 document.addEventListener('scroll',ev=>{const t=ev.target;if(t.matches&&t.matches(SEL))upd(t)},true);
 addEventListener('resize',all);
 const r=document.getElementById('root');if(r&&window.MutationObserver)new MutationObserver(()=>{if(cur&&!document.contains(cur)){/* a tela mudou: a seta sai junto com a fileira */cur=null;place()}requestAnimationFrame(all)}).observe(r,{childList:true,subtree:false});
 /* roda vertical vira lateral só nas fileiras baixas (num quadro alto, a roda continua rolando a página) */
 addEventListener('wheel',ev=>{if(ev.ctrlKey)return;const e=ev.target.closest&&ev.target.closest(ROW);if(!e||!canX(e))return;if(e.clientHeight>140)return;
  if(Math.abs(ev.deltaX)>Math.abs(ev.deltaY))return;const d=ev.deltaY*(ev.deltaMode===1?32:1);const max=e.scrollWidth-e.clientWidth;
  if((d<0&&e.scrollLeft<=0)||(d>0&&e.scrollLeft>=max-1))return;ev.preventDefault();e.scrollBy({left:d,behavior:Math.abs(d)>40?'smooth':'auto'})},{passive:false});
 /* arrastar com o mouse */
 let drag=null;
 document.addEventListener('pointerdown',ev=>{if(ev.pointerType!=='mouse'||ev.button!==0)return;const e=ev.target.closest&&ev.target.closest(SEL);if(!e||!canX(e))return;if(ev.target.closest('input,textarea,select,[contenteditable],.cell'))return;drag={e,x:ev.clientX,l:e.scrollLeft,moved:false}},true);
 document.addEventListener('pointermove',ev=>{if(!drag)return;const dx=ev.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<6)return;if(!drag.moved){drag.moved=true;drag.e.classList.add('x-drag')}drag.e.scrollLeft=drag.l-dx},true);
 const end=()=>{if(!drag)return;const d=drag;drag=null;d.e.classList.remove('x-drag');if(d.moved){const k=ev=>{ev.stopPropagation();ev.preventDefault();removeEventListener('click',k,true)};addEventListener('click',k,true);setTimeout(()=>removeEventListener('click',k,true),60)}};
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
 /* setas ao passar o mouse */
 const mk=(dir)=>{const b=document.createElement('button');b.type='button';b.className='x-arrow '+dir;b.setAttribute('aria-label',dir==='l'?'Ver anteriores':'Ver mais');b.tabIndex=-1;
  b.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${dir==='l'?'m15 18-6-6 6-6':'m9 18 6-6-6-6'}"/></svg>`;
  b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(cur)cur.scrollBy({left:(dir==='l'?-1:1)*Math.max(120,cur.clientWidth*.7),behavior:'smooth'})});document.body.appendChild(b);return b};
 let L=null,R=null,cur=null,hideT=0;
 const place=()=>{if(!L){L=mk('l');R=mk('r');[L,R].forEach(b=>{b.addEventListener('mouseenter',()=>clearTimeout(hideT));b.addEventListener('mouseleave',hide)})}
  if(!cur||!document.contains(cur)){L.classList.remove('on');R.classList.remove('on');return}const q=cur.getBoundingClientRect();const y=Math.round(q.top+q.height/2-14);
  L.style.top=R.style.top=Math.max(4,Math.min(innerHeight-32,cur.clientHeight>140?q.top+48:y))+'px';L.style.left=Math.round(q.left+4)+'px';R.style.left=Math.round(q.right-32)+'px';
  L.classList.toggle('on',cur.classList.contains('x-l'));R.classList.toggle('on',cur.classList.contains('x-r'))};
 const hide=()=>{hideT=setTimeout(()=>{cur=null;place()},120)};
 let ptr='mouse';addEventListener('pointermove',ev=>{ptr=ev.pointerType},true);addEventListener('pointerdown',ev=>{ptr=ev.pointerType},true);
 document.addEventListener('mouseover',ev=>{if(ptr!=='mouse')return;if(ev.target.closest&&ev.target.closest('.x-arrow'))return;const e=ev.target.closest&&ev.target.closest(SEL);if(e&&canX(e)){clearTimeout(hideT);if(cur!==e){cur=e;upd(e)}place()}else if(cur&&!(ev.target.closest&&ev.target.closest('.x-arrow')))hide()});
 document.addEventListener('scroll',()=>{if(cur)place()},true);
})();

/* v3.8 tabelas das Configurações viram linhas no celular: cada valor leva o nome da coluna */
;(function(){const lab=()=>document.querySelectorAll('.cf-pane table.tbl:not(.stack)').forEach(t=>{const h=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>{if(h[i]&&!td.dataset.l)td.dataset.l=h[i]}))});
 const r=document.getElementById('root');if(r&&window.MutationObserver)new MutationObserver(lab).observe(r,{childList:true,subtree:true});lab()})();
/* v3.8 O vídeo do banner não reinicia nem pisca quando a tela é redesenhada (abrir e fechar a Iara, qualquer clique):
   o mesmo elemento de vídeo, já carregado e tocando, volta para o lugar do novo */
;(function(){const prev=render;
 render=function(){const keep=[...document.querySelectorAll('#root video')].map(v=>({v,k:v.getAttribute('src')||(v.querySelector('source')||{}).src||'',play:!v.paused,t:v.currentTime,m:v.muted}));
  prev.apply(this,arguments);
  if(!keep.length)return;const used=new Set();
  document.querySelectorAll('#root video').forEach(nv=>{const k=nv.getAttribute('src')||(nv.querySelector('source')||{}).src||'';const o=keep.find(x=>x.k===k&&!used.has(x));if(!o||o.v===nv)return;used.add(o);
   o.v.className=nv.className;[...nv.attributes].forEach(a=>{if(a.name!=='src'&&a.name!=='autoplay')o.v.setAttribute(a.name,a.value)});nv.replaceWith(o.v);
   if(o.play&&o.v.paused){const p=o.v.play();p&&p.catch&&p.catch(()=>{})}})};
})();
;(function(){/* v3.9 a coluna de agentes só esmaece as pontas quando precisa rolar */
 const mark=()=>{const c=document.querySelector('.cb-col');if(c)c.classList.toggle('x-scroll',c.scrollHeight>c.clientHeight+2)};
 if(typeof render==='function'){const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);mark();return out}}
 addEventListener('resize',mark);
})();
;(function(){/* v3.9 quadros (Tarefas, CRM, Base de dados): a página fica parada e cada coluna rola por dentro */
 const B='.tk-board,.crm-board,.db2-board',C='.tk-cards,.crm-cards,.db2-cards';
 const edge=c=>{c.classList.toggle('y-t',c.scrollTop>2);c.classList.toggle('y-b',c.scrollTop+c.clientHeight<c.scrollHeight-2)};
 const fit=()=>{const b=document.querySelector(B);const de=document.documentElement;
  if(!b||matchMedia('(max-width:767px)').matches){de.classList.remove('bfit-on');if(b){b.classList.remove('bfit');b.style.removeProperty('--bh')}return}
  const fr=document.querySelector('.frame'),fs=fr?getComputedStyle(fr):null;let h;
  if(fr&&/(auto|scroll)/.test(fs.overflowY)){const off=b.getBoundingClientRect().top-fr.getBoundingClientRect().top+fr.scrollTop;h=Math.floor(fr.clientHeight-off-16)}
  else{const top=b.getBoundingClientRect().top+scrollY;h=Math.floor(innerHeight-top-(fs?parseFloat(fs.marginBottom)||16:16)-24)}
  /* 3.28.1 · em janelas onde o balão da Iara cai sobre o quadro (de 768 a uns 1280 px), o quadro termina acima dele, para nenhum cartão ficar por baixo */
  const fb=document.querySelector('.cb-fab'),ct=document.querySelector('.frame .content');let fbo=false;if(fb){const q=fb.getBoundingClientRect(),br=b.getBoundingClientRect();if(q.width&&q.left<br.right-4&&q.right>br.left+4){fbo=true;const need=br.top+h-(q.top-10);if(need>0)h-=need}}
  /* se a janela é baixa demais e o quadro fica no mínimo, a página rola: o fim ganha folga para o balão não ficar por cima */
  if(ct)ct.style.paddingBottom=fbo&&h<300?'88px':'';
  h=Math.max(300,h);b.style.setProperty('--bh',h+'px');b.classList.add('bfit');de.classList.add('bfit-on');
  if(fr&&/(auto|scroll)/.test(fs.overflowY)){const over=fr.scrollHeight-fr.clientHeight;if(over>0){h=Math.max(300,h-over);b.style.setProperty('--bh',h+'px')}}
  b.querySelectorAll(C).forEach(c=>{edge(c);if(!c.dataset.ye){c.dataset.ye=1;c.addEventListener('scroll',()=>edge(c),{passive:true})}})};window.hoFit=fit;
 if(typeof render==='function'){const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);fit();requestAnimationFrame(fit);return out}}
 addEventListener('resize',fit);
})();
;(function(){/* v3.10 "Mostrar nomes no menu": os nomes nunca passam por baixo do logo nem da direita; os que não cabem viram só ícone (com a dica no passar do mouse) */
 const GAP=24;/* espaço mínimo fixo entre o logo e o que vem dos lados */
 const fitNames=()=>{const nav=document.querySelector('.tnav');if(!nav)return;const top=nav.closest('.top');const names=nav.classList.contains('names');const items=[...nav.querySelectorAll('a')];items.forEach(a=>a.classList.remove('nl','ovf'));top.classList.remove('tight1','tight2','tight3','tight4','tight5');const more=document.querySelector('.tnav-more');if(more)more.hidden=true;
  const wm=()=>(document.querySelector('.top .mid .wordmark')||document.querySelector('.top .mid')).getBoundingClientRect();const right=document.querySelector('.top .iconbtn[data-act=palette]');
  /* nome comprido: o que cabe entre os ícones e a busca, sem tirar nada dos lados. Primeiro a letra diminui, depois entram as reticências */
  {const g=document.querySelector('.top .mid .wordmark img');if(g&&g.naturalWidth)g.classList.toggle('alta',g.naturalWidth/g.naturalHeight<1.6)}
  {const l=document.querySelector('.top .mid .logotext');if(l){l.style.fontSize=l.style.maxWidth='';const mob=getComputedStyle(nav).display==='none',m=l.closest('.mid').getBoundingClientRect(),T=top.getBoundingClientRect(),c=T.left+T.width/2,r=right?right.getBoundingClientRect():null;
   const de=mob?(document.querySelector('.top .applogo')||nav).getBoundingClientRect().right:nav.getBoundingClientRect().right,ate=r&&r.width?r.left:T.right,livre=Math.max(mob?90:150,2*Math.min(c-de,ate-c)-(mob?20:2*GAP)),q=l.scrollWidth;
   if(q>livre){const z=parseFloat(getComputedStyle(l).fontSize);l.style.fontSize=Math.max(z*.66,mob?14:17,z*livre/q).toFixed(1)+'px';l.style.maxWidth=Math.floor(livre)+'px'}}}
  /* 2) os ícones da esquerda param antes do logo; os que não cabem vão para o botão Mais */
  const over=()=>{const L=top.lastElementChild;return L?L.getBoundingClientRect().right>top.getBoundingClientRect().right-12:false};const pass=()=>{items.forEach(a=>a.classList.remove('nl','ovf'));if(more)more.hidden=true;
  const lim0=()=>{const w=wm();let l=w.width?w.left-GAP:Infinity;if(right){const r=right.getBoundingClientRect();if(r.width)l=Math.min(l,r.left-GAP)}return l};
  let lim=lim0();let i=items.length-1;while(names&&(nav.getBoundingClientRect().right>lim||over())&&i>=0){if(items[i].getAttribute('aria-current')!=='page')items[i].classList.add('nl');i--}
  if((nav.getBoundingClientRect().right>lim||over()))items.forEach(a=>a.classList.add('nl'));
  if((nav.getBoundingClientRect().right>lim||over())&&more&&getComputedStyle(nav).display!=='none'){more.hidden=false;lim=lim0();const mw=more.getBoundingClientRect().width+8;let j=items.length-1;while((more.getBoundingClientRect().right>lim||over())&&j>=0){if(items[j].getAttribute('aria-current')!=='page')items[j].classList.add('ovf');j--;lim=lim0()}}
  };pass();
  /* 1) o lado direito nunca encosta no logo: primeiro some o nome do plano, depois o nome do escritório, depois o logo sai do centro absoluto */
  if(right&&getComputedStyle(right).display!=='none'){for(const k of ['tight1','tight2','tight3','tight4','tight5']){const w=wm();if((!w.width||right.getBoundingClientRect().left-w.right>=GAP)&&!over())break;top.classList.add(k);if(k==='tight3')pass()}if(top.className.includes('tight'))pass()}
  top.classList.toggle('has-more',!!(more&&!more.hidden));const de=document.documentElement;de.classList.toggle('top-noofc',top.classList.contains('tight5')&&over());de.classList.toggle('top-nocred',top.classList.contains('tight5'))};
 /* 3.28.1.4 · a conta se refaz depois de cada redesenho: no mesmo quadro, no seguinte e um pouco depois (painel abrindo, vidro trocando, folha de estilo da acessibilidade chegando).
    Também se refaz quando muda o tamanho do topo, do menu, do logo ou do lado direito, quando o logo termina de carregar e quando uma fonte chega. */
 let roT=null,lateT=null;const again=()=>{cancelAnimationFrame(roT);roT=requestAnimationFrame(fitNames)};
 if(typeof render==='function'){const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);fitNames();again();clearTimeout(lateT);lateT=setTimeout(fitNames,320);return out}}
 addEventListener('resize',fitNames);
 const sz=new WeakMap();const ro=window.ResizeObserver?new ResizeObserver(es=>{let ch=false;for(const e of es){const w=Math.round(e.contentRect.width),h=Math.round(e.contentRect.height),k=w+'x'+h;if(sz.get(e.target)!==k){sz.set(e.target,k);ch=true}}if(ch)again()}):null;
 const watch=()=>{if(!ro)return;const t=document.querySelector('.top');if(!t||t===ro._t)return;ro.disconnect();ro._t=t;[t,t.querySelector('.tnav'),t.querySelector('.mid'),t.querySelector('.mid .wordmark'),t.querySelector('.iconbtn[data-act=palette]')&&t.querySelector('.iconbtn[data-act=palette]').parentElement].forEach(x=>{if(x)ro.observe(x)});
  const im=t.querySelector('.mid img');if(im&&!im.complete)im.addEventListener('load',again,{once:true})};
 if(typeof render==='function'){const r1=render;window.render=render=function(){const out=r1.apply(this,arguments);watch();return out}}
 if(document.fonts){if(document.fonts.ready)document.fonts.ready.then(fitNames);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',again)}
 document.addEventListener('transitionend',e=>{if(e.target&&e.target.matches&&e.target.matches('.frame,.top,.cbp,.tc,.wrap,main'))again()},true);
})();
;(function(){/* v3.10 ao abrir um IAgente ou trocar de parte, o menu começa limpo e mostra a parte aberta */
 let last='';const go=()=>{const p=document.getElementById('os-pane');const k=p?(st.route+':'+p.dataset.k):'';if(k&&k!==last&&typeof railNear==='function')requestAnimationFrame(railNear);last=k};
 if(typeof render==='function'){const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);go();return out}}
})();
;(function(){/* v3.10b a luz do cabeçalho sabe onde fica o canto da moldura */
 const pin=()=>{const h=document.querySelector('.os-agh'),fr=document.querySelector('.frame');if(!h||!fr)return;const a=h.getBoundingClientRect(),b=fr.getBoundingClientRect();h.style.setProperty('--gx',Math.max(0,Math.round(a.left-b.left))+'px');h.style.setProperty('--gy',Math.max(0,Math.round(a.top-b.top+fr.scrollTop))+'px')};
 if(typeof render==='function'){const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);pin();requestAnimationFrame(pin);return out}}
 addEventListener('resize',pin);
})();

/* 3.24.3 coluna que rola por dentro (lateral de Conversas): quando ainda tem conteúdo embaixo, a borda de baixo some
   em degradê, para mostrar que continua; no fim da rolagem, o cartão aparece inteiro com canto e respiro */
(function(){const SEL='.cv-side';const upd=e=>{const more=e.scrollHeight-e.clientHeight-e.scrollTop>2;e.classList.toggle('more',more)};
 const all=()=>document.querySelectorAll(SEL).forEach(e=>{if(!e.__mo){e.__mo=1;e.addEventListener('scroll',()=>upd(e),{passive:true})}upd(e)});
 const r=document.getElementById('root');if(r&&window.MutationObserver)new MutationObserver(()=>requestAnimationFrame(all)).observe(r,{childList:true,subtree:true});addEventListener('resize',all);all()})();
/* 3.24.3 r6: marca na moldura se há conteúdo acima ou abaixo da área visível (liga o esmaecido só desse lado) */
(()=>{let q=0;const upd=()=>{q=0;const f=document.querySelector('.frame');if(!f)return;const b=f.scrollTop+f.clientHeight<f.scrollHeight-2,t=f.scrollTop>2;if(f.classList.contains('fd-b')!==b)f.classList.toggle('fd-b',b);if(f.classList.contains('fd-t')!==t)f.classList.toggle('fd-t',t)};
 const ask=()=>{if(!q)q=requestAnimationFrame(upd)};
 document.addEventListener('scroll',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('frame'))ask()},true);
 addEventListener('resize',ask);new MutationObserver(ask).observe(document.documentElement,{childList:true,subtree:true});ask()})();

/* 3.25.2 fileira presa no celular (.sbar): ao prender no alto da moldura, passa a ocupar a moldura de borda a borda */
;(function(){const fit=()=>{const f=document.querySelector('.frame');if(!f)return;const fr=f.getBoundingClientRect(),top=fr.top+f.clientTop+(parseFloat(getComputedStyle(f).paddingTop)||0);
 document.querySelectorAll('.sbar').forEach(s=>{if(getComputedStyle(s).position!=='sticky'){s.classList.remove('stuck');return}
  const r=s.getBoundingClientRect(),on=f.scrollTop>0&&Math.abs(r.top-top)<1.5;
  if(!s.classList.contains('stuck')){const l=Math.round(r.left-fr.left-f.clientLeft),rr=Math.round(fr.right-f.clientLeft-r.right);s.style.setProperty('--sbl',l+'px');s.style.setProperty('--sbr',rr+'px')}
  if(on!==s.classList.contains('stuck'))s.classList.toggle('stuck',on)})};
 document.addEventListener('scroll',fit,true);addEventListener('resize',fit);document.addEventListener('animationend',()=>requestAnimationFrame(fit),true);new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.documentElement,{childList:true,subtree:true})})();
