/* Tarefas: quadro, lista e linha do tempo; tarefa com endereço próprio; criar com 3 campos. Cobre D01, D02. */
{
const css=document.createElement('style');css.textContent=`
.tk-board{display:grid;grid-template-columns:repeat(5,minmax(160px,1fr));gap:14px;overflow-x:auto;padding-bottom:8px}
.tk-col{background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:10px;display:flex;flex-direction:column;gap:8px;min-height:200px;position:relative}
.tk-col::before{content:"";position:absolute;left:12px;right:12px;top:0;height:2px;border-radius:2px;background:var(--c,var(--line2))}
.tk-col h3{font-size:13px;font-weight:600;display:flex;justify-content:space-between;align-items:center;padding:4px 4px 2px}
.tk-card{display:block;background:var(--s2);border:1px solid var(--line);border-radius:var(--r2);padding:11px 12px;text-decoration:none;color:inherit;transition:border-color .12s}
.tk-card:hover{border-color:var(--line2)}
.tk-card .k{font-size:12px;color:var(--t3)}
.tk-card b{display:block;font-weight:500;font-size:14px;line-height:1.4;margin:3px 0 8px}
.tk-meta{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;color:var(--t2);flex-wrap:nowrap;min-width:0}
.tk-card{container-type:inline-size}
.tk-who{display:flex;align-items:center;gap:6px;min-width:0;flex:1}.tk-who>*:first-child{flex:none}
.tk-who .nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tk-due{flex:none;white-space:nowrap}
@container (max-width:150px){.tk-who .nm{display:none}}
@container (max-width:190px){.tk-due .lt{display:none}}
.tk-say{display:flex;gap:6px;align-items:flex-start;font-size:13px;color:var(--warn-ink);margin:-2px 0 8px;line-height:1.35}
.tk-late{color:#F87171}
.tk-tl{display:grid;grid-template-columns:200px repeat(14,minmax(28px,1fr));font-size:12px;border:1px solid var(--line);border-radius:var(--r3);overflow:hidden}
.tk-tl > div{padding:8px 6px;border-bottom:1px solid var(--line);border-right:1px solid var(--line)}
.tk-tl .hd{color:var(--t3);background:var(--s1);text-align:center}
.tk-tl .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}
.tk-bar{height:18px;border-radius:var(--r1);background:var(--brand-soft);box-shadow:inset 0 0 0 1px rgba(45,221,0,.35)}
.tk-bar.wait{background:rgba(245,165,36,.18);box-shadow:inset 0 0 0 1px rgba(245,165,36,.5)}
.tk-need{border:1px solid rgba(245,165,36,.5);background:rgba(245,165,36,.06);border-radius:var(--r3);padding:16px;margin-bottom:20px}
.tk-lay{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:28px;align-items:start}
.tk-hist{display:flex;flex-direction:column;gap:12px;position:relative}
.tk-hist .ev{display:flex;gap:10px;align-items:flex-start;font-size:14px}
.tk-hist .ev .dt{font-size:12px;color:var(--t3)}
@media(max-width:1023px){.tk-lay{grid-template-columns:1fr}.tk-tl{overflow-x:auto;grid-template-columns:150px repeat(14,30px)}}
`;document.head.appendChild(css);

const COLS=[['afazer','A fazer','#6E6E6E'],['fazendo','Fazendo','#B0B0B0'],['voce','Precisa de você','#F5A524'],['revisao','Em revisão','#8B5CF6'],['feita','Concluída','#2DDD00']];
const colN=k=>(COLS.find(c=>c[0]===k)||['','',''])[1];
function seedT(o){
 const ag=o.agents,m=o.members.filter(x=>x.n!=='Você');const A_=i=>ag.length?{t:'a',id:ag[i%ag.length].id}:{t:'p',id:'Você'};const nm=i=>ag.length?ag[i%ag.length].name:'A equipe';
 const base=[
  ['Escolher fornecedor de embalagens de janeiro','voce',2,0,nm(2)+' perguntou em '+fData(plusDays(-5))+' e espera sua resposta: Embalabem ou Caixa Forte?',['Compras']],
  ['Revisar texto da campanha de Natal no tom da marca','revisao',1,1,'',['Marketing']],
  ['Responder 3 avaliações do Google desta semana','fazendo',0,3,'',['Clientes']],
  ['Montar relatório de leads de dezembro','voce',1,-1,nm(1)+' parou: não tem acesso ao CRM. Dê o acesso para continuar.',['Vendas']],
  ['Atualizar cardápio de festas no site','afazer',3,6,'',['Site']],
  ['Ligar para clientes com pedido acima de R$ 1.000','afazer',2,4,'',['Vendas']],
  ['Conferir estoque de farinha para a semana','feita',4,-2,'',['Compras']],
  ['Preparar roteiro de boas-vindas para clientes novos','fazendo',0,2,'',['Clientes']],
  ['Organizar fotos dos produtos na Biblioteca','afazer','p',9,'',['Marketing']],
  ['Enviar resumo da semana para a equipe','feita',1,-1,'',['Equipe']]
 ];
 return {list:base.map(([t,c,who,due,need,tags],i)=>({id:String(12+i),t,c,who:who==='p'?{t:'p',id:(m[0]||{n:'Você'}).n}:A_(who),due:fData(plusDays(due)),need,tags,desc:'',client:i===5?'Restaurante Dona Lia':'',made:plusDays(-(8-i%5)),cm:[],hist:null})),view:'quadro',f:'todas',ag:'todos',q:'',done:true,more:false}
}
const S=()=>{const s=store('tasks',seedT);if(!s.v323){const PR=['alta','media','alta','media','baixa','alta','baixa','media','baixa','media'],OR=['whats','equipe','rotina','iara','site','equipe','rotina','whats','equipe','rotina'],CL=['','Café Aurora','','','','Restaurante Dona Lia','','Escola Pequeno Saber','',''];s.list.forEach((t,i)=>{t.pr=t.pr||PR[i%PR.length];t.orig=t.orig||OR[i%OR.length];if(!t.client)t.client=CL[i%CL.length]||''});s.fp=s.fp||[];s.fo=s.fo||[];s.fc=s.fc||[];s.v323=1}return s};
const PRI={alta:['Alta','var(--danger-ink)','arrow-up'],media:['Média','var(--warn-ink)','chevron-up'],baixa:['Baixa','var(--t3)','chevron-down']};
const ORI={whats:['WhatsApp','message-circle'],site:['Chat do site','globe'],rotina:['Rotina automática','repeat'],iara:['Pedido à Iara','sparkles'],equipe:['Criada pela equipe','users']};
const nF=s=>s.fp.length+s.fo.length+s.fc.length+(s.ag!=='todos'?1:0)+(s.done?0:1);
const T=id=>S().list.find(x=>x.id===id);
const whoName=w=>w.t==='a'?((AG(w.id)||{}).name||'IAgente'):w.id;
const whoFace=(w,s)=>w.t==='a'?face(AG(w.id)||IARA,s):face({name:w.id,nophoto:1},s);
const parseD=s=>{const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s||'');return m?new Date(+m[3],m[2]-1,+m[1]):null};
const late=t=>{const d=parseD(t.due);return d&&t.c!=='feita'&&d<new Date(new Date().toDateString())};
const needN=()=>S().list.filter(t=>t.c==='voce').length;
window.hoTaskNeed=needN;
function filtered(){const s=S(),q=s.q.toLowerCase();return s.list.filter(t=>(s.done||t.c!=='feita')&&(s.f==='todas'||(s.f==='voce'&&t.c==='voce')||(s.f==='minhas'&&t.who.t==='p')||(s.f==='ia'&&t.who.t==='a')||(s.f==='atrasadas'&&late(t)))&&(s.ag==='todos'||(t.who.t==='a'&&t.who.id===s.ag))&&(!s.fp.length||s.fp.includes(t.pr))&&(!s.fo.length||s.fo.includes(t.orig))&&(!s.fc.length||s.fc.includes(t.client||'—'))&&(t.t.toLowerCase().includes(q)||(t.client||'').toLowerCase().includes(q)))}
/* muitas tarefas: a partir de 40, cada cartão vira uma linha só (número, título, quem e prazo), e um aviso bem à vista diz isso */
const cardC=t=>`<a class="tk-card tk-cp" href="#tarefa-${t.id}"><span class="k num">T-${t.id}</span><b>${esc(t.t)}</b>${t.pr==="alta"?`<span class="tk-pri" aria-label="Prioridade alta" data-tip="Prioridade alta">${ic("arrow-up","s")}</span>`:""}<span class="tk-who" data-tip="${esc(whoName(t.who))}"><span class="tk-due num ${late(t)?'tk-late':''}" ${late(t)?'title="Atrasada"':''}>${t.due.slice(0,5)}</span>${whoFace(t.who,18)}</span></a>`;
const TK_MANY=40;
function tkDense(s,L){const many=L.length>TK_MANY,d=s.dens||'auto',cp=d==='compacto'||(d==='auto'&&many);
 const bar=many||d!=='auto'?`<div class="tk-dense${cp?' on':''}" role="status">${ic(cp?'rows-3':'kanban','s')}<span>${cp?`<b>Visão compacta${d==='auto'?' automática':''}</b> · ${L.length} tarefas, uma por linha`:`<b>Cartões completos</b> · ${L.length} tarefas`}</span><button class="btn s sm" data-act="tk-dens" data-v="${cp?'completo':(many?'auto':'compacto')}">${cp?'Ver cartões completos':(many?'Voltar à compacta':'Usar a compacta')}</button></div>`:'';
 return {cp,bar}}
const card=t=>`<a class="tk-card" href="#tarefa-${t.id}"><span class="k num">T-${t.id}${t.pr==="alta"?`<span class="tk-pri" style="color:var(--danger-ink);margin-left:6px;gap:3px" aria-label="Prioridade alta">${ic("arrow-up","s")}Alta</span>`:""}</span><b>${esc(t.t)}</b>${t.c==='voce'&&t.need?`<div class="tk-say">${ic('hand','s')}<span>${esc(t.need.split(':')[0])}</span></div>`:''}<div class="tk-meta"><span class="tk-who" title="${esc(whoName(t.who))}" data-tip="${esc(whoName(t.who))}">${whoFace(t.who,20)}<span class="nm">${esc(whoName(t.who))}</span></span><span class="tk-due num ${late(t)?'tk-late':''}" ${late(t)?'title="Atrasada"':''}>${late(t)?'<span class="lt">Atrasada · </span>':''}${t.due.slice(0,5)}</span></div></a>`;

PAGES.tarefas=()=>{const s=S(),o=O(),L=filtered(),n=needN();
 const mn=phMin('tarefas'),nl=s.list.filter(t=>late(t)).length;
 const top=phx({k:'tarefas',icon:'list-checks',title:'Tarefas',tabs:window.tkTabs?tkTabs('tarefas'):'',desc:'O que a equipe e os IAgentes estão fazendo, e o que espera por você.',acts:`<button class="btn s tk-iara" data-act="tk-iara" aria-label="Pedir à Iara">${ic('sparkles','s')}<span class="lb">Pedir à Iara</span></button><button class="btn p" data-act="tk-new">${ic('plus','s')}Nova tarefa</button>`})
 +`<div class="row phx-tools" style="gap:10px;margin-bottom:16px"><div class="seg" role="group" aria-label="Visualização">${[['quadro','Quadro','kanban'],['lista','Lista','list'],['tempo','Linha do tempo','chart-gantt']].map(([k,l,i])=>`<button aria-pressed="${s.view===k}" data-act="tk-view" data-v="${k}" aria-label="${l}">${ic(i,'s')}<span class="lb">${l}</span></button>`).join('')}</div>
 <div class="chips">${[['todas','Todas'],['voce',`Precisam de você · ${n}`],['minhas','Da equipe'],['ia','Dos IAgentes'],['atrasadas',nl?`Atrasadas · ${nl}`:'Atrasadas']].map(([k,l])=>`<button class="chip" aria-pressed="${s.f===k}" data-act="tk-f" data-v="${k}">${l}</button>`).join('')}</div>
 <div class="search tk-search" style="flex:1;min-width:160px">${ic('search','s')}<input class="inp" id="tk-q" placeholder="Buscar tarefa" value="${esc(s.q)}" data-act-input="tk-q" aria-label="Buscar tarefa"></div>
 <button class="btn s tk-fbtn" data-act="tk-fpanel" aria-expanded="${!!s.fopen}" aria-label="Filtros${nF(s)?', '+nF(s)+' ligados':''}">${ic('list-filter','s')}<span class="lb">Filtros</span>${nF(s)?`<span class="tk-fn num">${nF(s)}</span>`:''}</button></div>${tkFPanel(s,o)}`;
 if(!L.length)return top+emptyState('list-checks','Nenhuma tarefa com esses filtros','Tire um filtro ou crie uma tarefa nova.',`<button class="btn s" data-act="tk-clear">Limpar filtros</button>`);
 if(s.view==='lista')return top+`<div class="tblwrap"><table class="tbl stack"><thead><tr><th>Tarefa</th><th>Situação</th><th>Responsável</th><th>Prazo</th></tr></thead><tbody>${L.map(t=>`<tr class="click" data-act="tk-open" data-id="${t.id}" tabindex="0"><td><span class="small num">T-${t.id}</span> ${esc(t.t)}</td><td><span class="badge ${t.c==='voce'?'b-prec':t.c==='feita'?'b-noar':'b-neu'}">${colN(t.c)}</span></td><td><span class="row" style="gap:6px">${whoFace(t.who,22)}${esc(whoName(t.who))}</span></td><td class="num ${late(t)?'tk-late':''}">${t.due}</td></tr>`).join('')}</tbody></table></div>`;
 if(s.view==='tempo'){const d0=plusDays(-3);const days=[...Array(14)].map((_,i)=>plusDays(i-3));
  return top+`<div class="tk-tl" role="table" aria-label="Linha do tempo das tarefas"><div class="hd" style="text-align:left">Tarefa</div>${days.map(d=>`<div class="hd num">${fData(d).slice(0,5)}</div>`).join('')}
  ${L.map(t=>{const st_=Math.max(0,Math.round((t.made-d0)/864e5)),en=Math.min(13,Math.round(((parseD(t.due)||t.made)-d0)/864e5));return `<div class="nm"><a href="#tarefa-${t.id}" style="color:inherit">${esc(t.t)}</a></div>${days.map((_,i)=>`<div>${i>=st_&&i<=en?`<div class="tk-bar ${t.c==='voce'?'wait':''}" title="${esc(t.t)}"></div>`:''}</div>`).join('')}`}).join('')}</div><p class="small" style="margin-top:8px">Barra laranja: espera por você. Horário de Brasília.</p>`}
 const DN=tkDense(s,L),demo=s.list.some(t=>t.demo);
 return top+DN.bar+`<div class="tk-bwrap${DN.cp?' tk-compact':''}"><div class="tk-board" id="tk-board">${COLS.map(([k,l,c])=>{const it=L.filter(t=>t.c===k);return `<section class="tk-col" style="--c:${c}" aria-label="${l}"><h3>${l}<span class="small num">${it.length}</span></h3><div class="tk-cards">${it.map(DN.cp?cardC:card).join('')||`<p class="small" style="padding:4px">Nada aqui.</p>`}</div>${k==='afazer'?`<button class="btn g sm" data-act="tk-new">${ic('plus','s')}Nova tarefa</button>`:''}</section>`}).join('')}</div><button class="tk-more" data-act="tk-scrollr" aria-label="Ver as outras colunas">Mais colunas${ic('chevron-right','s')}</button></div>`};


/* v3.23 Filtros (prioridade, cliente, origem, responsável, concluídas) e o que o IAgente fez dentro da tarefa.
   Refs: filtros e opções de exibição do Linear, registro de ações do kit de IA da ServiceTitan (Anvil). */
function tkFPanel(s,o){const cls=[...new Set(s.list.map(t=>t.client||'—'))].sort((a,b)=>a==='—'?1:b==='—'?-1:a.localeCompare(b));
 const grp=(k,l,arr)=>`<div class="tk-fg"><span class="tk-fl">${l}</span><div class="tk-fc">${arr.map(([v,t,i,c])=>`<button class="chip" aria-pressed="${(s[k]||[]).includes(v)}" data-act="tk-fx" data-k="${k}" data-v="${esc(v)}">${i?`<span style="color:${c||'inherit'};display:inline-flex">${ic(i,'s')}</span>`:''}${esc(t)}</button>`).join('')}</div></div>`;
 const act=[...s.fp.map(v=>['fp',v,'Prioridade '+PRI[v][0].toLowerCase()]),...s.fo.map(v=>['fo',v,ORI[v][0]]),...s.fc.map(v=>['fc',v,v==='—'?'Sem cliente':v]),...(s.ag!=='todos'?[['ag',s.ag,(AG(s.ag)||{}).name||'IAgente']]:[]),...(s.done?[]:[['done','','Sem concluídas']])];
 const row=act.length?`<div class="tk-act" aria-label="Filtros ativos">${act.map(([k,v,l])=>`<button class="chip on" data-act="tk-fx" data-k="${k}" data-v="${esc(v)}" aria-label="Tirar o filtro ${esc(l)}">${esc(l)}${ic('x','s')}</button>`).join('')}<button class="btn g sm" data-act="tk-clear">Limpar tudo</button></div>`:'';
 if(!s.fopen)return row;
 return `<div class="tk-fp" role="region" aria-label="Filtros das tarefas">
  ${grp('fp','Prioridade',Object.entries(PRI).map(([k,[l,c,i]])=>[k,l,i,c]))}
  ${grp('fo','De onde veio',Object.entries(ORI).map(([k,[l,i]])=>[k,l,i]))}
  ${grp('fc','Cliente',cls.map(c=>[c,c==='—'?'Sem cliente':c]))}
  <div class="tk-fg"><span class="tk-fl">Responsável</span><div class="tk-fc"><button class="chip" aria-pressed="${s.ag==='todos'}" data-act="tk-agx" data-v="todos">Todos</button>${o.agents.map(a=>`<button class="chip" aria-pressed="${s.ag===a.id}" data-act="tk-agx" data-v="${a.id}">${face(a,18)}${esc(a.name)}</button>`).join('')}</div></div>
  <div class="tk-fg"><span class="tk-fl">Concluídas</span><div class="tk-fc"><label class="row small" style="gap:8px"><span class="switch"><input type="checkbox" data-act-change="tk-done" ${s.done?'checked':''}><span></span></span>Mostrar as concluídas</label></div></div>
  <div class="tk-ff"><span class="small">${filtered().length} de ${s.list.length} tarefas</span><button class="btn g sm" data-act="tk-demo">${s.list.some(t=>t.demo)?'Tirar as tarefas de exemplo':'Ver com 200 tarefas de exemplo'}</button><button class="btn g sm" data-act="tk-clear">Limpar tudo</button><button class="btn s sm" data-act="tk-fpanel">Pronto</button></div></div>${row}`}
window.tkFPanel=tkFPanel;
/* passos do IAgente: título, situação e detalhe que abre */
function tkSteps(t){if(t.steps)return t.steps;const w=whoName(t.who),tt=t.t.toLowerCase(),c=t.c;
 const kind=/avalia/.test(tt)?'rev':/relat/.test(tt)?'rel':/campanha|texto/.test(tt)?'txt':/fornecedor|embalag/.test(tt)?'forn':/ligar|clientes/.test(tt)?'lig':/estoque/.test(tt)?'est':/resumo/.test(tt)?'res':'gen';
 const P={rev:[['Leu as avaliações novas no Google','3 avaliações: duas de 5 estrelas e uma de 2.','Conector Google Meu Negócio · leitura'],['Escreveu uma resposta para cada uma','No tom da marca, citando o nome de quem avaliou.','Usou o Tom de voz e o histórico do cliente no CRM'],['Pediu sua aprovação para a resposta da avaliação de 2 estrelas','Por ser uma reclamação, a regra pede que uma pessoa aprove.','Regra: reclamação vai para aprovação'],['Publicar as respostas','','']],
  rel:[['Juntou os leads de dezembro','Buscou os contatos novos do mês.',''],['Tentou abrir o CRM','Sem permissão de leitura no CRM.','Erro: acesso negado à base CRM'],['Montar os números e o gráfico','',''],['Enviar o relatório para você','','']],
  txt:[['Leu o texto da campanha','Rascunho com 4 parágrafos.',''],['Comparou com o tom da marca','Trocou 6 palavras para deixar mais próximo.','DNA da marca e Tom de voz'],['Mandou para revisão','Fica com a equipe até alguém aprovar.','']],
  forn:[['Pediu orçamento a dois fornecedores','Embalabem e Caixa Forte responderam.','E-mail · 2 respostas'],['Comparou preço, prazo e quantidade mínima','Embalabem é 8% mais barata; Caixa Forte entrega 3 dias antes.',''],['Perguntou qual você prefere','A compra precisa da sua escolha.',''],['Fazer o pedido','','']],
  lig:[['Separou os clientes com pedido acima de R$ 1.000','12 clientes no último trimestre.','Base Pedidos · filtro por valor'],['Ligar para cada cliente','',''],['Anotar o que cada um disse no CRM','','']],
  est:[['Conferiu o estoque na planilha','Farinha para 6 dias.',''],['Avisou a equipe','Mensagem no grupo de Compras.',''],['Concluiu a tarefa','','']],
  res:[['Juntou o que aconteceu na semana','42 conversas, 9 encomendas, 2 reclamações.',''],['Escreveu o resumo','',''],['Enviou para a equipe','Por e-mail, para 4 pessoas.','']],
  gen:[['Entendeu o pedido','',''],['Separou o que precisa','',''],['Fazer a tarefa','',''],['Avisar quando terminar','','']]}[kind];
 const n=P.length,done=c==='feita'?n:c==='revisao'?n-0:c==='voce'?Math.max(1,n-2):c==='fazendo'?Math.max(1,n-2):0;
 t.steps=P.map(([a,b,d],i)=>({t:a,s:b,d,st:i<done?'ok':i===done?(c==='voce'?'wait':c==='afazer'?'todo':kind==='rel'&&i===1?'err':'run'):'todo'}));
 if(kind==='rel'&&c==='voce'){t.steps[1].st='err';t.steps.slice(2).forEach(x=>x.st='todo')}
 if(c==='revisao')t.steps[n-1].st='ok';
 return t.steps}
window.tkSteps=tkSteps;

function tkStepsHtml(t){const L=tkSteps(t),a=AG(t.who.id)||IARA,ok=L.filter(x=>x.st==='ok').length,open=(t.sopen=t.sopen||{});
 const IC={ok:['circle-check','var(--ok-ink)','Feito'],run:['loader-circle','var(--t1)','Fazendo agora'],wait:['hand','var(--warn-ink)','Esperando você'],err:['circle-x','var(--danger-ink)','Parou aqui'],todo:['circle','var(--t3)','Ainda não']};
 return `<section class="card pad tk-ia" style="margin-bottom:18px"><div class="tk-iah">${face(a,32)}<div style="flex:1;min-width:0"><h3 class="sec-title" style="margin:0">O que ${a.pron==="ela"?"a":"o"} ${esc(a.name)} fez</h3><span class="small">${ok} de ${L.length} passos</span></div><button class="btn g sm" data-act="tk-sall" data-id="${t.id}" aria-expanded="${!t.shide}">${t.shide?'Mostrar passos':'Esconder passos'}</button></div>
  <div class="progress" style="margin:10px 0 4px"><i style="width:${Math.round(ok/L.length*100)}%"></i></div>
  ${t.shide?'':`<ol class="tk-steps">${L.map((x,i)=>{const I=IC[x.st];return `<li class="st-${x.st}"><span class="dot" style="color:${I[1]}">${ic(I[0],'s')}</span><div class="bd"><div class="tt"><b>${esc(x.t)}</b><span class="tag" style="color:${I[1]}">${I[2]}</span></div>${x.s?`<p>${esc(x.s)}</p>`:''}${x.d?`<button class="lnk" data-act="tk-sdet" data-id="${t.id}" data-i="${i}" aria-expanded="${!!open[i]}">${ic(open[i]?'chevron-up':'chevron-down','s')}${open[i]?'Esconder detalhes':'Ver detalhes'}</button>${open[i]?`<div class="det">${esc(x.d)}</div>`:''}`:''}${x.st==='err'?`<div class="row" style="gap:8px;margin-top:8px"><a class="btn s sm" href="#dados">${ic('key-round','s')}Dar acesso ao CRM</a></div>`:''}</div></li>`}).join('')}</ol>`}</section>`}
function hist(t){if(t.hist)return t.hist;const w=whoName(t.who);t.hist=[[t.made,`${t.who.t==='a'?w:'Você'} criou a tarefa.`],[plusDays(-4),`${w} começou a trabalhar nela.`],...(t.c==='voce'?[[plusDays(-3),t.need]]:[]),...(t.c==='feita'?[[plusDays(-1),`${w} concluiu a tarefa.`]]:[])];return t.hist}
PAGES['tarefa-']=id=>{const t=T(id);if(!t)return notFound();const o=O(),s=S(),ed=can('responder');
 return `${pageHead('',esc(t.t),'',`<button class="btn s" data-act="tk-copy" data-id="${t.id}">${ic('link','s')}Copiar link</button><button class="iconbtn" data-act="pop" data-pop="tk-more" data-id="${t.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button>`,[['tarefas','Tarefas'],['tarefa-'+id,'T-'+id]])}
 <div class="tk-lay"><div>
 ${t.c==='voce'?`<section class="tk-need"><h3 class="row" style="gap:8px;font-size:15px;margin-bottom:6px">${ic('hand')}Precisa da sua resposta</h3><p style="margin-bottom:12px">${esc(t.need)}</p><form data-form="tk-answer" data-id="${t.id}"><label class="sr" for="tk-a">Sua resposta</label><textarea class="inp" id="tk-a" placeholder="Escreva sua resposta para ${esc(whoName(t.who))}"></textarea><div class="row" style="margin-top:10px"><button class="btn p" type="submit">${ic('send','s')}Responder e continuar</button><span class="small">${esc(whoName(t.who))} volta a trabalhar assim que você responder.</span></div></form></section>`:''}
 <section class="card pad" style="margin-bottom:18px"><h3 class="sec-title">Descrição</h3><p class="${t.desc?'':'muted'}">${esc(t.desc)||'Sem descrição ainda.'}</p></section>
 ${t.who.t==='a'?tkStepsHtml(t):''}<section class="card pad"><h3 class="sec-title">O que aconteceu</h3><div class="tk-hist">${hist(t).map(([d,x])=>`<div class="ev">${ic('circle-dot','s')}<div>${esc(x)}<div class="dt num">${fData(d)}</div></div></div>`).join('')}${t.cm.map(c=>`<div class="ev">${ic('message-square','s')}<div><b style="font-weight:500">Você:</b> ${esc(c.x)}<div class="dt num">${fData(new Date(c.d))} ${fHora(new Date(c.d))}</div></div></div>`).join('')}</div>
  <form class="row" data-form="tk-cm" data-id="${t.id}" style="margin-top:14px"><label class="sr" for="tk-c">Comentar</label><input class="inp" id="tk-c" style="flex:1" placeholder="Escreva um comentário"><button class="btn s" type="submit">Comentar</button></form>
  <details style="margin-top:14px"><summary class="small" style="cursor:pointer">Ver registro técnico</summary><pre class="small" style="white-space:pre-wrap;margin-top:8px;color:var(--t3)">${fData(t.made)} etapa: plano pronto\n${fData(plusDays(-4))} verificação de andamento (x3)\n${t.c==='voce'?fData(plusDays(-3))+' aguardando resposta humana':''}</pre></details></section></div>
 <aside class="card pad" style="position:sticky;top:125px"><dl class="kv">
  <dt>Situação</dt><dd><button class="tk-colbtn" style="--c:${(COLS.find(c=>c[0]===t.c)||COLS[0])[2]}" ${ed?`data-act="pop" data-pop="tk-col" data-id="${t.id}"`:'disabled'} aria-label="Situação: ${colN(t.c)}. Trocar"><i></i><span>${colN(t.c)}</span>${ic('chevron-down','s')}</button></dd>
  <dt>Responsável</dt><dd><span class="row" style="gap:8px">${whoFace(t.who,24)}${esc(whoName(t.who))}</span></dd>
  <dt>Prazo</dt><dd class="num ${late(t)?'tk-late':''}">${t.due}${late(t)?' · atrasada':''}</dd>
  <dt>Prioridade</dt><dd><span class="row" style="gap:6px;color:${PRI[t.pr||'media'][1]}">${ic(PRI[t.pr||'media'][2],'s')}<span style="color:var(--t1)">${PRI[t.pr||'media'][0]}</span></span></dd>
  <dt>De onde veio</dt><dd><span class="row" style="gap:6px">${ic(ORI[t.orig||'equipe'][1],'s')}${ORI[t.orig||'equipe'][0]}</span></dd>
  <dt>Cliente</dt><dd>${t.client?`<a href="#conversas-contatos">${esc(t.client)}</a>`:'<span class="muted">Nenhum</span>'}</dd>
  <dt>Etiquetas</dt><dd><div class="chips">${t.tags.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></dd>
  <dt>Código</dt><dd class="num">T-${t.id}</dd></dl></aside></div>`};
TITLES['tarefa-']=id=>'Tarefa T-'+id;

/* v3.24 outras telas criam tarefa por aqui (ex.: avaliação ruim em Marketing) */
window.tkAdd=o=>{const s=S(),id=String(30+s.list.length);s.list.push({id,t:o.t,c:'afazer',who:o.who||{t:'p',id:'Você'},due:o.due||fData(plusDays(1)),need:'',tags:o.tags||[],desc:o.desc||'',client:o.client||'',made:new Date(),cm:[],hist:null,pr:o.pr||'media',orig:o.orig||'equipe'});return id};
window.tkDel=id=>{const s=S();s.list=s.list.filter(x=>x.id!==id)};
DRAWERS['tk-new']=d=>{const o=O(),s=S();const opts=[...o.agents.map(a=>[`a:${a.id}`,a.name+' (IAgente)']),...o.members.map(m=>[`p:${m.n}`,m.n==='Você'?'Eu (Heitor)':m.n])];
 return {t:'Nova tarefa',icon:'list-checks',b:`<form id="tk-form" data-form="tk-create"><div class="field"><label for="tn-t">O que precisa ser feito</label><input class="inp ${d.err?'bad':''}" id="tn-t" value="${esc(d.t||'')}" placeholder="ex.: Revisar o cardápio de festas">${d.err?`<span class="err">${ic('circle-alert','s')}Escreva o que precisa ser feito.</span>`:''}</div>
 <div class="field"><label for="tn-w">Responsável</label><select class="inp" id="tn-w">${opts.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></div>
 <div class="field"><label for="tn-d">Prazo</label><input class="inp ${d.derr?'bad':''}" id="tn-d" value="${esc(d.d||fData(plusDays(3)))}" placeholder="dd/mm/aaaa" inputmode="numeric">${d.derr?`<span class="err">${ic('circle-alert','s')}Use o formato dd/mm/aaaa, por exemplo ${fData(plusDays(3))}.</span>`:'<span class="help">dd/mm/aaaa</span>'}</div>
 <details ${s.more?'open':''}><summary class="small" style="cursor:pointer;margin-bottom:10px">Mais detalhes (opcional)</summary>
  <div class="field"><label for="tn-desc">Descrição</label><textarea class="inp" id="tn-desc" placeholder="Contexto, links e como saber que está pronta"></textarea></div>
  <div class="field"><label for="tn-c">Cliente ligado</label><select class="inp" id="tn-c"><option value="">Nenhum</option>${o.clients.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
  <div class="field"><span class="lbl">Etiquetas</span><div class="chips">${['Vendas','Clientes','Compras','Marketing','Site','Equipe'].map(x=>`<label class="chip"><input type="checkbox" name="tn-tag" value="${x}" class="sr">${x}</label>`).join('')}</div></div>
  <div class="grid2"><div class="field"><label for="tn-p">Faz parte de</label><select class="inp" id="tn-p"><option value="">Nenhuma tarefa</option>${s.list.slice(0,5).map(t=>`<option>T-${t.id}</option>`).join('')}</select></div><div class="field"><label for="tn-e">Esforço</label><select class="inp" id="tn-e"><option>Pequeno</option><option>Médio</option><option>Grande</option></select></div></div></details></form>`,
 f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" type="submit" form="tk-form">Criar tarefa</button>`}};
POPS['tk-more']=p=>`<button class="pi" data-act="tk-dup" data-id="${p.id}">${ic('copy')}Duplicar</button><button class="pi" data-act="tk-copykey" data-id="${p.id}">${ic('hash')}Copiar código</button><hr><button class="pi danger" data-act="tk-del" data-id="${p.id}">${ic('trash-2')}Excluir tarefa</button>`;

const keepQ=(k,id)=>el=>{S()[k]=el.value;const p=el.selectionStart;render();const i=document.getElementById(id);if(i){i.focus();i.setSelectionRange(p,p)}};
Object.assign(A,{
 'tk-colset'(el){const t=T(el.dataset.id);st.pop=null;if(t.c===el.dataset.v){render();return}CHANGES['tk-col']({dataset:{id:el.dataset.id},value:el.dataset.v})},
 'tk-scrollr'(){const b=document.getElementById('tk-board');if(b)b.scrollBy({left:b.clientWidth*.8,behavior:'smooth'})},
 'tk-new'(){openDrawer({k:'tk-new'});focusSoon('#tn-t')},
 'tk-iara'(){openIara('Crie uma tarefa para ',{page:'Tarefas'})},
 'tk-view'(el){S().view=el.dataset.v;render()},
 'tk-dens'(el){S().dens=el.dataset.v;render()},
 'tk-demo'(){const s=S();if(s.list.some(t=>t.demo)){const n=s.list.filter(t=>t.demo).length;s.list=s.list.filter(t=>!t.demo);s.dens='auto';render();toast(`${n} tarefas de exemplo tiradas`);return}
  const base=s.list.filter(t=>!t.demo),V=['Responder','Conferir','Atualizar','Mandar','Revisar','Separar','Ligar para','Confirmar'],O_=['o pedido da Escola Aquarela','o cardápio de festas','as fotos da vitrine','a escala de sábado','o orçamento do Hotel Liberdade','a entrega da Clínica Bem Estar','o estoque de farinha','as avaliações do Google','a encomenda de 300 docinhos','o contrato do Coworking Savassi'];
  let id=Math.max(...s.list.map(t=>+t.id||0))+1;const ks=['afazer','afazer','fazendo','voce','revisao','feita'];
  for(let i=0;i<200;i++){const b=base[i%base.length];s.list.push({...clone(b),id:id++,t:`${V[i%V.length]} ${O_[(i*7)%O_.length]}`,c:ks[(i*5)%ks.length],pr:i%9===0?'alta':'media',need:null,due:fData(plusDays((i%21)-6)),demo:true})}
  s.dens='auto';render();toast('200 tarefas de exemplo no quadro',()=>{s.list=s.list.filter(t=>!t.demo);render();toast('Tarefas de exemplo tiradas')})},
 'tk-f'(el){S().f=el.dataset.v;render()},
 'tk-clear'(){Object.assign(S(),{f:'todas',ag:'todos',q:'',done:true,fp:[],fo:[],fc:[]});render();toast('Filtros limpos')},
 'tk-fpanel'(){const s=S();s.fopen=!s.fopen;render()},
 'tk-fx'(el){const s=S(),k=el.dataset.k,v=el.dataset.v;if(k==='ag'){s.ag='todos'}else if(k==='done'){s.done=true}else{const a=s[k];const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}render()},
 'tk-agx'(el){S().ag=el.dataset.v;render()},
 'tk-sdet'(el){const t=T(el.dataset.id);t.sopen=t.sopen||{};t.sopen[el.dataset.i]=!t.sopen[el.dataset.i];render()},
 'tk-sall'(el){const t=T(el.dataset.id);t.shide=!t.shide;render()},
 'tk-open'(el){go('tarefa-'+el.dataset.id)},
 'tk-copy'(el){navigator.clipboard?.writeText(location.href.split('#')[0]+'#tarefa-'+el.dataset.id).then(()=>toast('Link da tarefa copiado'),()=>toast('Não deu para copiar. Copie o endereço do navegador.'))},
 'tk-copykey'(el){st.pop=null;navigator.clipboard?.writeText('T-'+el.dataset.id).then(()=>toast('Código copiado'),()=>toast('Não deu para copiar'));render()},
 'tk-dup'(el){const s=S(),t=T(el.dataset.id),n=clone(t);n.id=String(12+s.list.length+Math.floor(Math.random()*90));n.t+=' (cópia)';n.made=new Date();n.hist=null;n.cm=[];s.list.push(n);st.pop=null;go('tarefa-'+n.id);toast('Tarefa duplicada')},
 'tk-del'(el){const s=S(),t=T(el.dataset.id);confirmBox({t:`Excluir a tarefa T-${t.id}?`,body:`"${esc(t.t)}" sai do quadro e do histórico do responsável.`,ok:'Excluir',danger:1},()=>{const i=s.list.indexOf(t);s.list.splice(i,1);go('tarefas');toast('Tarefa excluída',()=>{s.list.splice(i,0,t);render()})})}
});
POPS['tk-col']=p=>{const t=T(p.id);return `<div class="ph">Situação</div>${COLS.map(([k,l,c])=>`<button class="pi" data-act="tk-colset" data-id="${t.id}" data-v="${k}" aria-pressed="${t.c===k}"><span class="tk-cdot" style="background:${c}"></span>${l}${t.c===k?`<span style="margin-left:auto;display:inline-flex">${ic('check','s')}</span>`:''}</button>`).join('')}`};
Object.assign(INPUTS,{'tk-q':keepQ('q','tk-q')});
Object.assign(CHANGES,{
 'tk-ag'(el){S().ag=el.value;render()},
 'tk-done'(el){S().done=el.checked;render()},
 'tk-col'(el){const t=T(el.dataset.id),old=t.c;t.c=el.value;hist(t).push([new Date(),`Você mudou a situação para ${colN(t.c)}.`]);render();toast(`Agora em ${colN(t.c)}`,()=>{t.c=old;t.hist.pop();render()})}
});
Object.assign(FORMS,{
 'tk-create'(f){const t=document.getElementById('tn-t').value.trim(),d=document.getElementById('tn-d').value.trim();const dr=st.drawer;dr.t=t;dr.d=d;dr.err=!t;dr.derr=!parseD(d);if(dr.err||dr.derr){render();focusSoon(dr.err?'#tn-t':'#tn-d');return}
  const [wt,wid]=document.getElementById('tn-w').value.split(/:(.+)/);const s=S(),id=String(30+s.list.length);
  s.list.push({id,t,c:'afazer',who:{t:wt,id:wid},due:d,need:'',tags:[...document.querySelectorAll('input[name=tn-tag]:checked')].map(x=>x.value),desc:document.getElementById('tn-desc').value,client:document.getElementById('tn-c').value,made:new Date(),cm:[],hist:null});
  st.drawer=null;render();toast(`Tarefa T-${id} criada`,()=>{s.list=s.list.filter(x=>x.id!==id);render()})},
 'tk-answer'(f){const t=T(f.dataset.id),v=document.getElementById('tk-a').value.trim();if(!v){toast('Escreva sua resposta antes de enviar.');focusSoon('#tk-a');return}const old=t.c;t.c='fazendo';hist(t).push([new Date(),`Você respondeu: "${v}". ${whoName(t.who)} voltou a trabalhar.`]);render();toast(`${whoName(t.who)} recebeu sua resposta e continuou`,()=>{t.c=old;t.hist.pop();render()})},
 'tk-cm'(f){const t=T(f.dataset.id),v=document.getElementById('tk-c').value.trim();if(!v)return;t.cm.push({x:v,d:Date.now()});render()}
});
window.TKX={S,T,whoName,whoFace,late,colN,parseD};
SEARCH.push(()=>S().list.map(t=>['tarefa-'+t.id,`T-${t.id} ${t.t}`,'list-checks','Tarefas']));
}

/* v3.23 estilos dos filtros e dos passos do IAgente */
{const css=document.createElement('style');css.textContent=`
.tk-fbtn{position:relative}
.tk-fn{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--brand);color:var(--on-brand);font-size:11.5px;font-weight:700;display:inline-grid;place-items:center;margin-left:2px}
.tk-fp{border:1px solid var(--line2);background:var(--s1);border-radius:var(--r3);padding:6px 16px 12px;margin:-4px 0 14px;animation:tkFp .22s cubic-bezier(.2,.8,.2,1)}
@keyframes tkFp{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.tk-fg{display:grid;grid-template-columns:130px minmax(0,1fr);gap:12px;align-items:start;padding:10px 0;border-bottom:1px solid var(--line)}
.tk-fl{font-size:12.5px;color:var(--t3);font-weight:500;padding-top:6px}
.tk-fc{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.tk-fc .chip{gap:6px}
.tk-ff{display:flex;gap:8px;align-items:center;justify-content:flex-end;padding-top:12px}.tk-ff .small{margin-right:auto}
.tk-act{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:-4px 0 14px}
.tk-act .chip.on{gap:6px;border-color:color-mix(in srgb,var(--brand) 50%,transparent);background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--t1)}
.tk-ia .tk-iah{display:flex;gap:12px;align-items:center}
.tk-steps{list-style:none;margin:12px 0 0;padding:0;position:relative}
.tk-steps li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:8px 0;position:relative}
.tk-steps li:not(:last-child)::before{content:"";position:absolute;left:13px;top:34px;bottom:-6px;border-left:2px solid var(--line2)}
.tk-steps li.st-ok:not(:last-child)::before{border-left-color:color-mix(in srgb,var(--ok-ink) 45%,transparent)}
.tk-steps .dot{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--s2);border:1px solid var(--line2)}
.tk-steps .dot svg{width:15px;height:15px}
.tk-steps li.st-run .dot svg{animation:tkSpin 1.2s linear infinite}
@keyframes tkSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.tk-steps li.st-run .dot svg{animation:none}}
.tk-steps .tt{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;padding-top:4px}
.tk-steps .tt b{font-weight:500;font-size:14px;color:var(--t1)}
.tk-steps li.st-todo .tt b{color:var(--t3)}
.tk-steps .tag{font-size:12px;font-weight:600}
.tk-steps p{margin:2px 0 0;font-size:13px;color:var(--t2)}
.tk-steps .lnk{border:0;background:none;color:var(--t2);font-size:12.5px;display:inline-flex;gap:4px;align-items:center;padding:4px 0;cursor:pointer;margin-top:2px}
.tk-steps .lnk:hover{color:var(--t1)}
.tk-steps .det{margin-top:4px;padding:8px 10px;border-radius:var(--r2);background:var(--s0);border:1px solid var(--line);font-size:12.5px;color:var(--t2)}
.tk-pri{display:inline-flex;align-items:center}
.tk-lay .card>.sec-title:first-child{margin-top:0}
.tk-colbtn{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 10px 0 12px;border-radius:var(--r2);border:1px solid var(--line2);background:var(--s1);color:var(--t1);font:inherit;font-size:13.5px;cursor:pointer;max-width:100%;text-align:left}
.tk-colbtn i{width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}.tk-colbtn span{flex:1;min-width:0}.tk-colbtn svg{color:var(--t3);margin-left:4px;flex:none}
.tk-cdot{width:8px;height:8px;border-radius:50%;flex:none}
@media(max-width:767px){.tk-fg{grid-template-columns:minmax(0,1fr);gap:6px}.tk-fl{padding-top:0}.tk-fp{padding:4px 12px 12px}.tk-ff{flex-wrap:wrap}}
html.a11y-big .tk-fg{grid-template-columns:minmax(0,1fr)}`;document.head.appendChild(css)}
