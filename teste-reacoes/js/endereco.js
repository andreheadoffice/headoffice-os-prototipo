/* O endereço diz em que parte a pessoa está: #agente-rita/canais/whatsapp, #base-produtos/produtos/grade, #crm/quadro/funil-rita.
   - Atualizar, voltar, avançar e colar o link em outra aba abrem na mesma parte.
   - Trocar de parte num clique entra no histórico; rolar só troca o endereço, sem encher o histórico.
   - Endereço antigo (#agente-rita) continua valendo e ganha a parte sozinho.
   - Fora do primeiro escritório, o endereço leva ?em=escritorio.
   Tela nova entra na lista R: le() diz a parte aberta, poe() abre a parte pedida. */
(()=>{
const slug=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'x';
/* dois nomes iguais na mesma lista: o segundo leva -2 */
const nomes=L=>{const c={};return L.map(x=>{const s=slug(x.n);c[s]=(c[s]||0)+1;return c[s]>1?s+'-'+c[s]:s})};
const acha=(L,s)=>{const i=nomes(L).indexOf(s);return i<0?L.find(x=>x.id===s):L[i]};
const vira=o=>Object.fromEntries(Object.entries(o).map(([a,b])=>[b,a]));
const proprio=p=>/^(iara(\/|$)|chat-)/.test(p);/* conversa em tela cheia já cuida do próprio endereço */
const ler=h=>{const [p,q='']=String(h||'').replace(/^#/,'').split('?'),S=p.split('/').map(x=>{try{return decodeURIComponent(x)}catch(e){return x}});return {r:proprio(p)?p:S[0],s:proprio(p)?[]:S.slice(1).filter(Boolean),em:(/(?:^|&)em=([^&]+)/.exec(q)||[])[1]}};

/* ---------- partes de cada tela ---------- */
const AS={geral:'visao-geral',quem:'identidade',sabe:'conhecimento',faz:'instrucoes',sozinho:'rotinas',onde:'canais',mensagens:'mensagens-iniciais',risco:'zona-de-risco'},AR=vira(AS);
const CS={portal:'portal',bolha:'chat-do-site',wa:'whatsapp',mail:'email',tel:'telefone',tg:'telegram',slack:'slack',meet:'reunioes',apps:'apps'},CR=vira(CS);
const ST={atendendo:'em-atendimento',aguardando:'aguardando',encerrada:'encerradas'},SR=vira(ST);
const FS={aguardando:'esperando',andamento:'em-atendimento',resolvido:'encerradas'},FR=vira(FS);
const VS={quadro:'quadro',lista:'lista',tempo:'linha-do-tempo'},VR=vira(VS);
const gaveta=k=>({le:()=>st.drawer&&st.drawer.k===k&&st.drawer.id?[st.drawer.id]:[],gav:([id])=>{if(id)st.drawer={k,id}}});
const R=[
 [/^agente-(.+)$/,{le(id){if(!AG(id))return [];const k=(st.agSec||{})[id]||'geral',t=k==='onde'&&CN(AG(id)).tab;return [AS[k]||k,CS[t]]},
  poe([p,c],id){const a=AG(id),k=AR[p]||p;if(!a||!p||!AG_PARTES().includes(k))return;st.agSec=st.agSec||{};st.agSec[id]=k;st.sqGo=k==='geral'?'topo':k;if(k==='onde')CN(a).tab=CR[c]||'home'}}],
 [/^crm$/,{le:()=>CRMV.le(),poe:s=>s.length&&CRMV.poe(s)}],
 [/^tarefas$/,{le:()=>[VS[TKX.S().view]],poe([v]){if(VR[v])TKX.S().view=VR[v]}}],
 [/^tarefas-projetos$/,gaveta('pj')],[/^tarefas-processos$/,gaveta('pr')],[/^tarefas-execucoes$/,gaveta('ex')],
 [/^base-(.+)$/,{le(id){const b=DBX.BS(id);if(!b)return [];const t=DBX.TB(b),v=DBX.VW(t);return [nomes(b.tables)[b.tables.indexOf(t)],nomes(t.views)[t.views.indexOf(v)]]},
  poe([t,v,l],id){const b=DBX.BS(id),x=b&&t&&acha(b.tables,t);if(!x)return;const s=DBX.S();s.tbl[id]=x.id;s.mside=false;const w=v&&acha(x.views,v);if(w)x.view=w.id;const n=/^linha-(\d+)$/.exec(l||'');if(n)linha=+n[1]-1}}],
 [/^conversas-clientes$/,{le(){const a=ATX.at();return [ST[a.st],a.open&&a.sel]},poe([s,c]){const a=ATX.at();if(SR[s])a.st=SR[s];if(s){a.q='';a.open=0;a.sel=null}if(c&&CVX.byId(c)){a.sel=c;a.open=1}}}],
 [/^conversas-fila$/,{le:()=>[FS[ATX.at().ff.tab]],poe([s]){if(FR[s])ATX.at().ff.tab=FR[s]}}],
 [/^qualidade-tecnico$/,{le:()=>[QTV.X().tab],poe([t]){if(t&&QTV.tem(t))QTV.X().tab=t}}],
 /* com o pacote creditos-fatura, Planos, Extrato e Faturas são abas; sem ele, valem as seções da página */
 [/^config-faturamento$/,{le:()=>{const t=document.querySelector('.pl-tabs [role=tab][aria-selected=true]');return t?[t.dataset.k]:sec?[sec]:[]},poe([s]){if(window.CRX&&['planos','extrato','faturas'].includes(s)){CRX.S().aba=s;sec=ate=''}else{sec=s||'';ate=s||'topo'}}}],
 [/^config-/,{le:()=>sec?[sec]:[],poe([s]){sec=s||'';ate=s||'topo'}}]
];
let linha=null,sec='',ate='';
const de=r=>{for(const [x,p] of R){const m=x.exec(r||'');if(m)return [p,m[1]]}return null};
const AG_PARTES=()=>window.agPartes||[];

/* ---------- da tela para o endereço ---------- */
let clique=-1e9,chegando=0;
const alvo=()=>{const r=st.route,d=de(r);let s=[];if(d)try{s=d[0].le(d[1]).filter(Boolean)}catch(e){return null}return '#'+[r,...s.map(encodeURIComponent)].join('/')+(st.office!==st.offices[0].id?'?em='+encodeURIComponent(st.office):'')};
/* novo: a troca veio de um clique da pessoa e vira um passo do Voltar. O resto só corrige o endereço no lugar */
function sinc(novo){if(chegando||proprio(st.route)||document.documentElement.classList.contains('ent-open'))return;
 const a=ler(location.hash);if((a.r||'inicio')!==st.route)return;
 const t=alvo();if(!t)return;const can=history.state&&history.state.e;
 if(t===location.hash&&can===st.office)return;
 if(!location.hash&&t==='#inicio')return;
 /* um clique vale um passo só; o prazo é folgado porque um aparelho lento demora a desenhar */
 const passo=novo&&can&&t!==location.hash&&performance.now()-clique<5000;if(passo)clique=-1e9;
 try{history[passo?'pushState':'replaceState']({e:st.office},'',t)}catch(e){}
 /* os recentes da busca guardam a última parte vista de cada tela */
 const h=t.slice(1).split('?')[0],r=(st.recent||[]).find(x=>ler(x[0]).r===a.r&&(!x[2]||x[2]===st.office));if(r){r[0]=h;r[1]=nome(h)}}
['click','change'].forEach(t=>addEventListener(t,()=>{clique=performance.now()},true));
document.addEventListener('click',e=>{const l=e.target.closest&&e.target.closest('a[href^="#"]');
 /* link para a tela em que a pessoa já está não vira um passo repetido no histórico */
 if(l&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){const h=l.getAttribute('href').slice(1);if(h&&h===ler(location.hash).r&&h===st.route){e.preventDefault();go(h)}}
 setTimeout(()=>sinc(1),0)});

/* ---------- do endereço para a tela ---------- */
function chega(soGaveta){const a=ler(location.hash),can=history.state&&history.state.e;
 /* escritório: o do passo do histórico, o do endereço, ou o único que tem esse IAgente */
 const g=/^(?:agente|chat)-([^/]+)/.exec(a.r),tem=o=>o&&o.agents.some(x=>x.id===g[1]);
 const of=can||a.em||(g&&!tem(O())?(st.offices.find(tem)||{}).id:'');
 if(of&&of!==st.office&&st.offices.some(o=>o.id===of)){st.office=of;st.draft=null;st.dirty=false;st.panel=null;if(st.chat)st.chat.agent='iara'}
 const d=de(a.r);if(!d)return;
 /* entrar de novo no IAgente (Início, cartão do time, um botão) abre a Visão geral do começo; só atualizar, voltar ou um link com a parte devolvem a parte. Quem já pediu uma parte (st.sqGo) é atendido */
 if(!soGaveta&&d[0]===R[0][1]&&!a.s.length&&!can&&!st.sqGo&&AG(d[1])){d[0].poe(['visao-geral'],d[1]);CN(AG(d[1])).tab='home';return}
 try{if(d[0].gav)d[0].gav(a.s);else if(!soGaveta&&(a.s.length||can))d[0].poe(a.s,d[1])}catch(e){console.error(e)}}

/* ---------- depois do desenho: a linha pedida e a seção pedida ---------- */
const rolo=e=>{let x=e.parentElement;while(x&&x!==document.body){if(/(auto|scroll)/.test(getComputedStyle(x).overflowY)&&x.scrollHeight>x.clientHeight+2)return x;x=x.parentElement}return document.scrollingElement};
const vaiA=(e,cima)=>{const s=rolo(e),t=s===document.scrollingElement?0:s.getBoundingClientRect().top,b=s.style.scrollBehavior;s.style.scrollBehavior='auto';s.scrollTop+=e.getBoundingClientRect().top-t-cima;s.style.scrollBehavior=b};
const SECS=()=>[...document.querySelectorAll('#cf-pane .cf-sec>h2:first-child,#cf-pane .risk>h3')].filter(e=>e.getClientRects().length);
const nomeSec=(L,i)=>nomes(L.map(e=>({n:e.textContent})))[i];
/* no celular a fileira de Configurações fica presa no alto e cobriria o título */
const preso=()=>{const b=document.querySelector('.cf-b .sbar');return b&&getComputedStyle(b).position==='sticky'?b.getBoundingClientRect().height+(parseFloat(getComputedStyle(b).top)||0):0};
let trava=0;
function depois(){
 if(linha!=null){const i=linha;linha=null;const e=document.querySelector(`.db2-tbl [data-r="${i}"]`),tr=e&&e.closest('tr');if(tr){const w=tr.closest('.db2-wrap');vaiA(tr,w?w.clientHeight/2-20:200);if(innerWidth<768)tr.scrollIntoView({block:'center'});tr.classList.add('end-lin');setTimeout(()=>tr.classList.remove('end-lin'),2600)}}
 if(ate){const q=ate;ate='';const f=()=>{const L=SECS(),i=q==='topo'?0:L.findIndex((x,j)=>nomeSec(L,j)===q);if(!L[i]||q==='topo'){sec='';return}trava=Date.now()+900;vaiA(L[i],preso()+18)};f();requestAnimationFrame(f)}}
let sT=0;document.addEventListener('scroll',()=>{if(!/^config-/.test(st.route)||sT)return;sT=setTimeout(()=>{sT=0;if(Date.now()<trava||!/^config-/.test(st.route))return;const L=SECS();if(!L.length)return;const s=rolo(L[0]),fim=s.scrollTop+(s===document.scrollingElement?innerHeight:s.clientHeight)>=s.scrollHeight-4,raiz=s===document.scrollingElement,t=raiz?0:s.getBoundingClientRect().top,lim=t+preso()+(raiz?innerHeight:s.clientHeight)*(fim?.98:.3);let i=0;L.forEach((e,j)=>{if(e.getBoundingClientRect().top<=lim)i=j});if(s.scrollTop<8)i=0;sec=i?nomeSec(L,i):'';sinc(0)},160)},true);
{const css=document.createElement('style');css.textContent='.db2-tbl tr.end-lin>td{background:color-mix(in srgb,var(--brand) 16%,transparent)!important;transition:background .5s}';document.head.appendChild(css)}
{const r0=render;let rt='';window.render=render=function(){if(rt!==st.route){rt=st.route;if(!ate)sec=''}const o=r0.apply(this,arguments);depois();sinc(1);return o}}

/* nome de um endereço para os recentes da busca: "Rita › Canais" */
const nome=h=>{const a=ler(h),g=/^agente-(.+)$/.exec(a.r),x=g&&AG(g[1]);if(x){const k=AR[a.s[0]]||a.s[0],l=k&&k!=='geral'&&(window.agNome||{})[k];return x.name+(l?' › '+l:'')}return routeName(a.r)};
window.END={rota:h=>ler(h).r,chega,sinc,nome,slug,nomes,canal:k=>CS[k],parte:k=>AS[k]||k};
})();
