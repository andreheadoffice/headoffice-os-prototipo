/* Achar um IAgente entre muitos, no Início (window.ACHA). Precisa de js/gente.js e vem antes de js/pages/inicio.js.
   Até 12 IAgentes o Início fica como sempre foi. Acima disso, a parte Time ganha:
   - uma linha com busca e time, que fica à vista enquanto a página rola;
   - os últimos abertos, um clique para voltar a eles;
   - cada time com a primeira fileira de cartões e "Ver os 44", que abre o time inteiro em páginas de doze;
   - a busca em linhas, dez por página, com conversar, ligar e configurar sempre no mesmo lugar.
   Refs: "Jump back in" da Hex (os últimos abertos vêm primeiro), Lovable (busca na página, ordem por último aberto), Nielsen Norman (páginas para quem procura algo). */
window.ACHA=(()=>{
const K='hm',PG=12,n0=()=>O().agents.length,on=()=>GT.cheio(n0()),s=()=>GT.S(K);

/* ---------- últimos abertos: a página do IAgente, a conversa ou a ligação contam ---------- */
const vistos=()=>{const o=O();if(!o.vistos){o.vistos=[];
  /* no endereço de teste (?iagentes=N) o escritório já tem uso, então a fila nasce preenchida */
  if(window.hoMuitos&&hoMuitos.n&&o.id==='sabor')o.vistos=['rita',...[17,42,8,61].map(i=>'t'+i)].filter(id=>AG(id))}return o.vistos};
const viu=id=>{if(!id||id==='iara'||!AG(id))return;const o=O();vistos();o.vistos=[id,...o.vistos.filter(x=>x!==id)].slice(0,12)};
addEventListener('hashchange',()=>{const m=/^#agente-([^/?]+)/.exec(location.hash);if(m)viu(m[1])});
{const c0=openChat;window.openChat=openChat=function(id){viu(id);return c0.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act="ag-call"][data-id],[data-act="hm-chat"][data-id]');if(b)viu(b.dataset.id)},true);

/* quem precisa de alguém vem primeiro, depois quem acabou de nascer, depois quem mais conversa hoje */
const conv=a=>HN.semana(a).hoje,novo=a=>a.saved&&Date.now()-a.saved<36e5;
const ordem=L=>{const R=new Map(L.map(a=>[a,/^(erro|precisa)$/.test(a.status)?3e6:novo(a)?2e6:a.status==='noar'?1e6+conv(a):0]));return L.slice().sort((a,b)=>R.get(b)-R.get(a))};

/* na busca, o nome que começa com o que foi escrito vem antes de quem só tem a palavra na função ou no time */
const perto=(L,q)=>{const x=GT.limpo(q),n=a=>{const m=GT.limpo(a.name);return m.startsWith(x)?0:m.includes(' '+x)?1:m.includes(x)?2:3},R=new Map(L.map(a=>[a,n(a)]));return L.sort((a,b)=>R.get(a)-R.get(b))};

/* ---------- peças ---------- */
function topo(){const o=O(),x=s(),ed=can('editar');
 return `<div class="ac-top"><div class="ac-h"><h2>Time</h2><span class="ac-n">${nfmt(n0())} IAgentes em ${nfmt(o.teams.length)} ${o.teams.length===1?'time':'times'}</span></div>
 <div class="ac-br">${GT.busca(K,'Buscar IAgente')}${x.t?GT.btTime(K):GT.btTime(K).replace('Todos os times','<i class="ac-lg">Todos os times</i><i class="ac-ct">Times</i>')}</div>
 ${ed?`<button class="btn p" data-act="hm-newteam">Criar novo time</button>`:lockBtn('Criar novo time',LOCK_EDIT,'s')}</div>`}
function ultimos(){const L=vistos().map(id=>AG(id)).filter(Boolean).slice(0,6);if(!L.length)return '';
 return `<section class="ac-ul" aria-label="Últimos abertos"><h3>Últimos abertos</h3><div class="ac-ulg">${L.map(a=>`<a href="#agente-${a.id}" class="ac-u">${GT.parado(a,44)}<span class="tx"><b>${esc(a.name)}</b><span>${esc(a.role)}</span></span></a>`).join('')}</div></section>`}
function linha(a){const [e,c,al]=HMX.estado(a),d=a.pron==='ela'?'a':'o';
 return `<div class="ac-r" data-ac="${a.id}">${GT.parado(a,40)}<a class="nm" href="#agente-${a.id}"><b>${esc(a.name)}</b><span>${esc(a.role)} · ${esc(GT.time(a.team))}</span></a>
  <span class="es${al?' al':''}"><i style="background:${c}"></i><span>${esc(e)}</span></span>
  <span class="ac-ax">${a.status==='pausado'||a.status==='rascunho'?'':`<button class="iconbtn" data-act="ag-call" data-id="${a.id}" aria-label="Ligar para ${d} ${esc(a.name)}" data-tip="Ligar">${ic('phone')}</button>`}<button class="iconbtn" data-act="hm-chat" data-id="${a.id}" aria-label="Conversar com ${d} ${esc(a.name)}" data-tip="Conversar">${ic('message-circle')}</button><a class="iconbtn cf" href="#agente-${a.id}" aria-label="Configurar ${d} ${esc(a.name)}" data-tip="Configurar">${ic('settings')}</a></span></div>`}
function achados(){const x=s(),q=x.q.trim(),B=GT.doTime(O().agents,x.t),L=perto(ordem(GT.acha(B,q)),q),p=GT.pagina(K,L),tm=x.t?` no time ${esc(GT.time(x.t))}`:'';
 if(!L.length)return `<div class="gt-vz"><p>Ninguém com “${esc(q)}”${tm}.</p>${x.t?`<button class="btn s" data-act="ac-todos">Procurar em todos os times</button>`:`<button class="btn s" data-act="gt-limpa" data-k="${K}">Limpar a busca</button>`}</div>`;
 return `<p class="ac-res" aria-live="polite"><b class="num">${nfmt(L.length)}</b> ${L.length===1?'IAgente':'IAgentes'} com “${esc(q)}”${tm}</p><div class="ac-ls" style="--v:${p.falta}">${p.L.map(linha).join('')}</div>${p.h}`}

/* ao trocar de página a altura fica: a rolagem não é puxada para cima quando a página nova é mais baixa */
let alt=0;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ac-c [data-act="gt-pg"]');if(b)alt=Math.round(b.closest('.ac-c').getBoundingClientRect().height)},true);

/* ---------- a parte Time inteira; bloco(t) desenha um time e vem do Início ---------- */
function html(bloco){const x=s(),o=O();if(x.t&&!o.teams.some(t=>t.id===x.t))x.t='';
 const t=x.t&&o.teams.find(z=>z.id===x.t);
 const c=x.q.trim()?achados():t?`<button class="btn g ac-vt" data-act="ac-volta">${ic('arrow-left','s')}Todos os times</button>${bloco(t)}`:ultimos()+o.teams.map(bloco).join('');
 const h=alt;alt=0;return `${topo()}<div class="ac-c"${h?` style="min-height:${h}px"`:''}>${c}</div>`}
/* só desenha os cartões que a janela pode mostrar numa fileira; o css esconde o que não couber */
const cabe=()=>innerWidth<1600?4:6;let cb=cabe();
addEventListener('resize',()=>{if(cb!==cabe()){cb=cabe();if(st.route==='inicio'&&on())render()}});
/* o que cada time mostra: [cartões, rodapé]. Com o time escolhido, todos em páginas; sem escolher, a primeira fileira */
function time(t,ags){const x=s(),ed=can('editar'),L=ordem(ags),nv=ed?`<button class="btn g sm" data-act="hm-newagent" data-team="${t.id}">${ic('plus','s')}Novo IAgente</button>`:'';
 if(x.t===t.id){const p=GT.pagina(K,L,PG);return [p.L,`<div class="ac-pe">${p.h}${nv}</div>`,'todos']}
 return [L.slice(0,cabe()),`<div class="ac-pe">${ags.length>3?`<button class="btn s sm ac-ver" data-act="ac-time" data-v="${t.id}">Ver os ${nfmt(ags.length)} IAgentes${ic('arrow-right','s')}</button>`:'<span></span>'}${nv}</div>`,'n'+Math.min(7,ags.length)]}
const zera=()=>{Object.assign(s(),{q:'',t:'',pg:0})};

/* ---------- ações ---------- */
const rol=()=>{const f=document.querySelector('.frame');return f&&/(auto|scroll)/.test(getComputedStyle(f).overflowY)?f:document.scrollingElement};
const poe=y=>{const r=rol(),b=r.style.scrollBehavior;r.style.scrollBehavior='auto';r.scrollTop=y;r.style.scrollBehavior=b};
const entra=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelector('.ac-c')?.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'cubic-bezier(.2,.8,.2,1)'})};
let volta=0;
/* onde a parte Time começa: é para lá que a tela vai quando um time abre, porque o conteúdo é outro */
const alto=()=>{const r=rol(),c=document.querySelector('.ac-c'),t=document.querySelector('.ac-top');if(!c)return;const tb=document.querySelector('.top'),base=r===document.scrollingElement?(tb?Math.max(0,tb.getBoundingClientRect().bottom):0):r.getBoundingClientRect().top,pr=getComputedStyle(t).position==='sticky';const y=r.scrollTop+c.getBoundingClientRect().top-base-(pr?t.offsetHeight+14:12);if(r.scrollTop>y)poe(y)};
Object.assign(A,{
 'ac-time'(el){volta=rol().scrollTop;Object.assign(s(),{t:el.dataset.v,q:'',pg:0});render();alto();entra();document.querySelector('.ac-vt')?.focus({preventScroll:true})},
 'ac-volta'(){const id=s().t;zera();render();poe(volta);entra();document.querySelector(`.ac-ver[data-v="${id}"]`)?.focus({preventScroll:true})},
 'ac-todos'(){GT.desenha(()=>{s().t='';s().pg=0})}
});
/* setas: da busca para a lista e entre as linhas; Esc limpa a busca */
document.addEventListener('keydown',e=>{const i=e.target;if(!i.matches)return;
 if(i.id==='gt-q-'+K){if(e.key==='ArrowDown'||e.key==='Enter'){const a=document.querySelector('.ac-r .nm');if(a&&e.key==='ArrowDown'){e.preventDefault();a.focus()}else if(a&&s().q.trim()){e.preventDefault();a.click()}}else if(e.key==='Escape'&&s().q){e.preventDefault();e.stopPropagation();GT.desenha(()=>{s().q='';s().pg=0})}return}
 if(i.matches('.ac-r .nm')&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const L=[...document.querySelectorAll('.ac-r .nm')],k=L.indexOf(i)+(e.key==='ArrowDown'?1:-1);(L[k]||(k<0?document.getElementById('gt-q-'+K):i)).focus()}},true);
/* a linha da busca ganha fundo só quando encosta no alto */
const gruda=()=>{const t=document.querySelector('.ac-top');if(!t)return;const r=rol(),b=r===document.scrollingElement?0:r.getBoundingClientRect().top;t.classList.toggle('ac-pr',t.getBoundingClientRect().top<=b+1&&r.scrollTop>4)};
document.addEventListener('scroll',gruda,{passive:true,capture:true});
{const r0=document.getElementById('root');if(r0)new MutationObserver(gruda).observe(r0,{childList:true})}
return {on,html,time,zera,vistos,viu}})();
