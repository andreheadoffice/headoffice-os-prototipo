/* Muita gente: as peças para telas que listam IAgentes e precisam continuar legíveis com centenas (window.GT).
   Uma forma só para Qualidade, Conexões, Painel e Plano e créditos: time, busca, ordem, páginas de dez, escolher um IAgente e a régua de pontos.
   Até 8 IAgentes nenhuma tela muda. De 9 a 12 a forma muda, sem controles. Acima de 12 entram busca, time e páginas. */
window.GT=(()=>{
const FORMA=8,CHEIO=12,POR=10;
const muda=n=>n>FORMA,cheio=n=>n>CHEIO;
const S=k=>{const s=store('gente',()=>({}));return s[k]=s[k]||{q:'',t:'',pg:0,o:''}};
const limpo=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const parado=(a,z)=>face(a,z).replace(/<\/?iagente-vivo[^>]*>/g,'');/* rosto parado: em lista longa o vivo pesa */
const time=id=>(O().teams.find(t=>t.id===id)||{}).name||'Sem time';
/* todas as palavras digitadas precisam aparecer no nome, na função ou no time */
const acha=(L,q)=>{const P=limpo(q).split(/\s+/).filter(Boolean);return P.length?L.filter(a=>{const x=limpo(a.name+' '+a.role+' '+time(a.team));return P.every(p=>x.includes(p))}):L.slice()};/* sempre uma cópia: quem ordena não mexe na ordem do escritório */
const doTime=(L,t)=>t?L.filter(a=>a.team===t):L.slice();
/* poucos nomes por extenso, o resto em número */
const nomes=L=>{const N=L.map(a=>a.name);return N.length>4?`${N.slice(0,3).join(', ')} e mais ${nfmt(N.length-3)}`:N.length<2?N[0]||'':N.slice(0,-1).join(', ')+' e '+N[N.length-1]};

/* redesenha sem mexer na rolagem e sem perder o cursor de quem está digitando */
const ROLA=['.frame','#main','.drawer-b','.modal-b','.modal','.gt-rl','.pnl-rola'];
function desenha(f){const y=ROLA.map(q=>{const e=document.querySelector(q);return e?e.scrollTop:0}),wy=scrollY,at=document.activeElement,k=at&&at.dataset&&at.dataset.gtf,p=k&&at.selectionStart;f&&f();render();
 ROLA.forEach((q,i)=>{const e=document.querySelector(q);if(e&&e.scrollTop!==y[i]){const b=e.style.scrollBehavior;e.style.scrollBehavior='auto';e.scrollTop=y[i];e.style.scrollBehavior=b}});if(scrollY!==wy)scrollTo(0,wy);
 if(st.modal||st.drawer)document.querySelectorAll('.modal,.drawer,.backdrop').forEach(e=>{e.style.animation='none'});
 if(k){const e=document.querySelector(`[data-gtf="${CSS.escape(k)}"]`);if(e){e.focus({preventScroll:true});if(p!=null&&e.setSelectionRange)try{e.setSelectionRange(p,p)}catch(_){}}}}

const busca=(k,rot)=>`<div class="search gt-q"><label class="sr" for="gt-q-${k}">${rot}</label>${ic('search','s')}<input class="inp" id="gt-q-${k}" data-gtf="q-${k}" type="search" placeholder="${rot}" value="${esc(S(k).q)}" data-act-input="gt-q" data-k="${k}" autocomplete="off"></div>`;
const btTime=(k,cls)=>{const t=S(k).t;return `<button type="button" class="btn s gt-tm ${cls||''}" data-gtf="t-${k}" data-act="pop" data-pop="gt-time" data-id="${k}" aria-haspopup="menu" aria-expanded="${st.pop?.k==='gt-time'&&st.pop?.id===k}">${ic('users','s')}<span>${t?esc(time(t)):'Todos os times'}</span>${ic('chevron-down','s')}</button>`};
/* a ordem em uso: a escolhida ou a natural do filtro (abaixo do mínimo abre pela menor nota) */
const PADRAO={ql:s=>({baixo:'baixa',caiu:'caiu'})[s.f]||''},ordem=k=>S(k).o||(PADRAO[k]?PADRAO[k](S(k)):'');
const btOrdem=(k,O_)=>`<button type="button" class="btn g gt-od" data-gtf="o-${k}" data-act="pop" data-pop="gt-ordem" data-id="${k}" aria-haspopup="menu" aria-expanded="${st.pop?.k==='gt-ordem'}" aria-label="Ordem: ${(O_.find(x=>x[0]===ordem(k))||O_[0])[1]}">${ic('arrow-up-down','s')}<span>${(O_.find(x=>x[0]===ordem(k))||O_[0])[1]}</span></button>`;
const ORD={};/* chave da lista: [[id, nome]], a primeira é a de sempre */

/* corta a página e devolve o rodapé. A última página guarda a altura das outras, então os botões não saem do lugar */
function pagina(k,L,por){por=por||POR;const s=S(k),n=L.length,P=Math.max(1,Math.ceil(n/por));if(s.pg>=P)s.pg=P-1;if(s.pg<0)s.pg=0;const i=s.pg*por,X=L.slice(i,i+por);
 if(P===1)return {L:X,falta:0,h:''};
 const v=new Set([0,P-1,s.pg-1,s.pg,s.pg+1].filter(x=>x>=0&&x<P));if(s.pg<3)[1,2,3].forEach(x=>x<P&&v.add(x));if(s.pg>P-4)[P-2,P-3,P-4].forEach(x=>x>=0&&v.add(x));const N=[...v].sort((a,b)=>a-b);
 const b=(p,t,rot,dis)=>`<button type="button" class="iconbtn" data-gtf="p-${k}-${t}" data-act="gt-pg" data-k="${k}" data-p="${p}" aria-label="${rot}" ${dis?'disabled':''}>${ic(t==='a'?'chevron-left':'chevron-right','s')}</button>`;
 return {L:X,falta:por-X.length,h:`<nav class="gt-pg" aria-label="Páginas"><span class="num" aria-live="polite">${nfmt(i+1)} a ${nfmt(i+X.length)} de ${nfmt(n)}</span><span class="gt-pn">${b(s.pg-1,'a','Página anterior',!s.pg)}${N.map((p,j)=>`${j&&p-N[j-1]>1?'<i aria-hidden="true">…</i>':''}<button type="button" class="gt-p num" data-gtf="p-${k}-${p}" data-act="gt-pg" data-k="${k}" data-p="${p}" ${p===s.pg?'aria-current="page"':''} aria-label="Página ${p+1}">${p+1}</button>`).join('')}${b(s.pg+1,'d','Próxima página',s.pg>=P-1)}</span></nav>`}}

/* grade de escolha (Telefone, Conectar, Levar): quem já está escolhido vem primeiro, o resto entra pela busca ou por "Mostrar mais".
   A ordem é tirada quando a busca muda, para ninguém pular de lugar ao ser clicado */
function grade(k,L,sel,item,o){o=o||{};const lim=o.lim||12;if(!cheio(L.length))return {topo:'',itens:L.map(item).join(''),pe:''};
 const s=S('g:'+k),ch=s.q+'|'+O().id+'|'+L.length+'|'+(o.ch||'');if(s.ch!==ch){s.ch=ch;s.n=lim;s.or=acha(L,s.q).map(a=>[a.id,sel(a)?0:1]).sort((x,y)=>x[1]-y[1]).map(x=>x[0])}
 const m=new Map(L.map(a=>[a.id,a])),T=s.or.map(i=>m.get(i)).filter(Boolean),fora=L.filter(a=>sel(a)&&!s.or.slice(0,s.n).includes(a.id)).length,X=T.slice(0,s.n),r=T.length-X.length;
 return {topo:busca('g:'+k,o.rot||'Buscar por nome, função ou time'),itens:X.map(item).join(''),
  pe:!T.length?`<p class="gt-nd">Ninguém com “${esc(s.q)}”.</p>`:r||fora?`<div class="gt-mais">${r?`<button type="button" class="btn s sm" data-gtf="m-${k}" data-act="gt-mais" data-k="g:${k}" data-n="${lim}">Mostrar mais ${Math.min(lim,r)}</button><span>${nfmt(X.length)} de ${nfmt(T.length)}</span>`:''}${fora?`<span>${nfmt(fora)} ${fora===1?'escolhido não está':'escolhidos não estão'} à vista</span>`:''}</div>`:''}}

/* escolher um IAgente entre centenas: busca no topo, os trinta primeiros embaixo.
   f(id) diz a ação de cada linha: {act, at, on, antes:[[valor, nome, ícone]]} */
const QUEM={};
function quem(p){const f=QUEM[p.id];if(!f)return '';const c=f(),A=c.L||O().agents,T=acha(A,p.q),X=T.slice(0,30),li=(id,ims,nm,sub)=>`<button type="button" class="pi" role="menuitemradio" aria-checked="${c.on===id}" data-act="${c.act}" data-id="${id}" data-v="${id}" data-ag="${id}" ${c.at||''}>${ims}<span class="tx"><b>${esc(nm)}</b>${sub?`<span class="sub">${esc(sub)}</span>`:''}</span>${c.on===id?`<span class="ck">${ic('check','s')}</span>`:''}</button>`;
 return `<div class="gt-ps"><div class="search">${ic('search','s')}<input class="inp gt-pq" id="gt-pq" type="search" value="${esc(p.q||'')}" placeholder="Buscar IAgente" aria-label="Buscar IAgente" data-act-input="gt-pq" autocomplete="off"></div></div>${p.q?'':(c.antes||[]).map(([id,n,i])=>li(id,`<span class="gt-ti">${ic(i,'s')}</span>`,n)).join('')}${X.map(a=>li(a.id,parado(a,28),a.name,a.role)).join('')||`<p class="txt">Ninguém com “${esc(p.q)}”.</p>`}${T.length>X.length?`<p class="txt">E mais ${nfmt(T.length-X.length)}. Escreva o nome para achar.</p>`:''}`}
POPS['gt-quem']=quem;
POPS['gt-time']=p=>{const c=S(p.id),L=(QUEM['t:'+p.id]||(()=>O().agents))(),C={};L.forEach(a=>{C[a.team]=(C[a.team]||0)+1});
 return [['','Todos os times',L.length],...O().teams.filter(t=>C[t.id]).map(t=>[t.id,t.name,C[t.id]])].map(([id,n,q])=>`<button type="button" class="pi" role="menuitemradio" aria-checked="${c.t===id}" data-act="gt-time" data-k="${p.id}" data-v="${id}"><span class="tx">${esc(n)}</span><span class="gt-c num">${nfmt(q)}</span><span class="ck">${c.t===id?ic('check','s'):''}</span></button>`).join('')};
POPS['gt-ordem']=p=>{const c=ordem(p.id),L=ORD[p.id]||[];return L.map(([id,n],i)=>{const on=c===id||(!c&&!i);return `<button type="button" class="pi" role="menuitemradio" aria-checked="${on}" data-act="gt-ordem" data-k="${p.id}" data-v="${id}"><span class="tx">${n}</span><span class="ck">${on?ic('check','s'):''}</span></button>`}).join('')};

/* régua de pontos: cada IAgente é um ponto na própria nota. Quem tem a mesma nota sobe um por cima do outro, então 200 formam um desenho e não um borrão.
   T: [{a, v, fora}] · lo e hi: pontas · passo: de quanto em quanto junta · corte: abaixo dele o ponto muda de cor */
function pontos(T,{lo,hi,passo,corte,W,fmt,alto,act,pior}){const n=Math.round((hi-lo)/passo),cw=W/n,C={};T.forEach(z=>{const b=Math.round((z.v-lo)/passo);(C[b]=C[b]||[]).push(z)});
 const m=Math.max(1,...Object.values(C).map(c=>c.length)),d=Math.max(4,Math.min(10,Math.floor(cw-1.5),Math.floor((alto||150)/m-1.2))),dy=Math.min(d+2,((alto||150)-d)/Math.max(1,m-1)),H=Math.round(Math.max(56,(m-1)*dy+d));
 return `<div class="gt-pt" style="height:${H}px;--d:${d}px">${Object.entries(C).map(([b,c])=>c.sort((x,y)=>(x.fora||0)-(y.fora||0)).map((z,i)=>`<i class="${(pior==='alto'?z.v>corte:z.v<corte)?'gtb':''}${z.fora?' fo':''}${z.t?' te':''}" style="left:${(b*passo/(hi-lo)*100).toFixed(2)}%;bottom:${(i*dy).toFixed(1)}px" data-g="${z.a.id}" data-act="${act}" data-id="${z.a.id}" data-tip="${esc(z.a.name)}, ${fmt(z.v)}"></i>`).join('')).join('')}</div>`}
/* passar o mouse numa linha acende o ponto da mesma pessoa */
document.addEventListener('mouseover',e=>{const r=e.target.closest&&e.target.closest('[data-gp]');document.querySelectorAll('.gt-pt i.ac').forEach(x=>x.classList.remove('ac'));if(r){const x=document.querySelector(`.gt-pt i[data-g="${r.dataset.gp}"]`);if(x)x.classList.add('ac')}});

Object.assign(A,{
 'gt-pg'(el){const k=el.dataset.k,p=+el.dataset.p;desenha(()=>{S(k).pg=p});const n=document.querySelector(`[data-gtf="p-${CSS.escape(k)}-${p}"]`);if(n&&document.activeElement===document.body)n.focus({preventScroll:true})},
 'gt-time'(el){desenha(()=>{const k=el.dataset.k;st.pop=null;S(k).t=el.dataset.v;S(k).pg=0;(ZERA[k]||[]).forEach(x=>{S(x).pg=0})})},
 'gt-ordem'(el){desenha(()=>{st.pop=null;S(el.dataset.k).o=el.dataset.v;S(el.dataset.k).pg=0})},
 'gt-mais'(el){desenha(()=>{S(el.dataset.k).n+=+el.dataset.n})},
 'gt-limpa'(el){desenha(()=>{const s=S(el.dataset.k);s.q='';s.f='';s.pg=0})},
 'gt-f'(el){desenha(()=>{const s=S(el.dataset.k);s.f=el.dataset.v;s.pg=0})}
});
const ZERA={};
INPUTS['gt-q']=el=>{const v=el.value;desenha(()=>{const s=S(el.dataset.k);s.q=v;s.pg=0})};
INPUTS['gt-pq']=el=>{st.pop.q=el.value;const p=document.getElementById('pop');if(!p)return;const at=el.selectionStart,h=p.getBoundingClientRect().height;p.style.minHeight=h+'px';p.innerHTML=POPS[st.pop.k](st.pop);const i=document.getElementById('gt-pq');i.focus({preventScroll:true});try{i.setSelectionRange(at,at)}catch(_){}};
return {FORMA,CHEIO,POR,muda,cheio,S,acha,doTime,nomes,time,desenha,busca,btTime,btOrdem,ordem,ORD,ZERA,pagina,grade,QUEM,pontos,parado,limpo}})();
