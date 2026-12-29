/* v3.14 Tarefas: abas Projetos, Processos e Execuções (como no OS), com dados fictícios. */
{
const {S:TS,T,whoName,whoFace,late,colN,parseD}=window.TKX;
const css=document.createElement('style');css.textContent=`
.tk-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.tk-sum>button{all:unset;cursor:pointer;background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:14px 16px;display:flex;flex-direction:column;gap:4px;transition:border-color .15s,transform .15s}
.tk-sum>button:hover{border-color:var(--line2)}
.tk-sum>button:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.tk-sum>button[aria-pressed="true"]{border-color:var(--c,var(--brand));box-shadow:inset 0 0 0 1px var(--c,var(--brand))}
.tk-sum .k{font-size:13px;color:var(--t2);display:flex;gap:7px;align-items:center}
.tk-sum .k svg{color:var(--c,var(--t2))}
.tk-sum b{font-size:24px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.pj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.pj-card{all:unset;box-sizing:border-box;cursor:pointer;background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:20px;display:flex;flex-direction:column;gap:14px;position:relative;overflow:hidden;transition:border-color .15s,transform .2s cubic-bezier(.2,.8,.2,1)}
.pj-card:hover{border-color:var(--line2);transform:translateY(-2px)}
.pj-card:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.pj-card::before{content:"";position:absolute;inset:0 0 auto 0;height:3px;background:var(--c)}
.pj-top{display:flex;align-items:flex-start;gap:12px}
.pj-ic{width:40px;height:40px;border-radius:var(--r2);display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c)}
.pj-top b{display:block;font-size:16px;font-weight:600;line-height:1.3}
.pj-top p{font-size:13.5px;color:var(--t2);margin-top:3px;line-height:1.45}
.pj-prog{display:flex;flex-direction:column;gap:7px}
.pj-prog .row{justify-content:space-between;font-size:13px;color:var(--t2)}
.pj-prog .progress{height:8px;flex:none}
.pj-prog .progress i{background:var(--c)}
.pj-ft{display:flex;align-items:center;gap:10px;justify-content:space-between;font-size:13px;color:var(--t2);border-top:1px solid var(--line);padding-top:12px;margin-top:auto}
.pj-who{display:flex;align-items:center;gap:8px;min-width:0}
.pj-who span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pj-stack{display:flex}.pj-stack>*{margin-left:-6px;box-shadow:0 0 0 2px var(--s1);border-radius:50%}.pj-stack>*:first-child{margin-left:0}
.pj-hl{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:500;white-space:nowrap}
.pj-hl::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.pj-hl.h-ok{color:var(--area-4)}.pj-hl.h-risk{color:var(--area-3)}.pj-hl.h-late{color:var(--risk,#F66D67)}
.pj-new{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px dashed var(--line2);border-radius:var(--r4);padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--t2);min-height:220px;text-align:center;transition:border-color .15s,color .15s}
.pj-new:hover,.pj-new:focus-visible{border-color:var(--brand);color:var(--t1)}
.pj-new .pj-ic{--c:var(--brand)}
.pr-teach{display:flex;gap:16px;align-items:center;background:linear-gradient(120deg,color-mix(in srgb,var(--area-2) 14%,transparent),transparent 70%),var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:18px 20px;margin-bottom:18px}
.pr-teach b{display:block;font-size:15px}.pr-teach p{font-size:13.5px;color:var(--t2);margin-top:2px}
.pr-teach>div{flex:1;min-width:0}
.pr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:14px}
.pr-card{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:20px;display:flex;flex-direction:column;gap:14px}
.pr-card.off{opacity:.84}
.pr-h{display:flex;gap:12px;align-items:flex-start}
.pr-h b{display:block;font-size:16px;font-weight:600}
.pr-trg{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;color:var(--t2);background:var(--s2);border-radius:999px;padding:3px 10px 3px 8px;margin-top:6px}
.pr-trg svg{width:14px;height:14px;color:var(--c)}
.pr-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0;position:relative}
.pr-steps li{display:flex;gap:10px;align-items:center;font-size:13.5px;padding:6px 0;position:relative}
.pr-steps li .n{width:22px;height:22px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:11.5px;font-weight:600;background:var(--s2);color:var(--t2);position:relative;z-index:1}
.pr-steps li:not(:last-child)::after{content:"";position:absolute;left:10.5px;top:28px;bottom:-6px;width:1px;background:var(--line2)}
.pr-steps li .tx{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pr-steps li .wh{display:flex;align-items:center;gap:6px;color:var(--t3);font-size:12.5px;flex:none;max-width:42%}
.pr-steps li .wh span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pr-more{font-size:12.5px;color:var(--t3);padding-left:32px}
.pr-ft{display:flex;align-items:center;gap:8px;border-top:1px solid var(--line);padding-top:12px;margin-top:auto;font-size:13px;color:var(--t2)}
.pr-ft .st{flex:1;min-width:0}
.ex-st{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:500;padding:0 8px;height:24px;border-radius:var(--r1);white-space:nowrap}
.ex-st svg{width:14px;height:14px}
.ex-st.ok{background:var(--brand-soft);color:var(--brand-ink)}
.ex-st.run{background:color-mix(in srgb,var(--area-2) 16%,transparent);color:var(--area-2)}
.ex-st.need{background:var(--warn-soft);color:var(--warn-ink)}
.ex-st.err{background:var(--danger-soft);color:var(--danger-ink)}
.ex-st.run svg{animation:exSpin 1.4s linear infinite}
@keyframes exSpin{to{transform:rotate(360deg)}}
.ex-pg{display:flex;align-items:center;gap:10px;min-width:140px}
.ex-pg .progress{height:6px;flex:1}
.ex-pg .progress i{transition:width .5s cubic-bezier(.2,.8,.2,1)}
.ex-pg .progress.run i{background:var(--area-2)}.ex-pg .progress.need i{background:var(--warn)}.ex-pg .progress.err i{background:var(--danger,#F66D67)}
.ex-row.fresh{animation:exIn .6s cubic-bezier(.2,.8,.2,1)}
@keyframes exIn{from{background:color-mix(in srgb,var(--area-2) 14%,transparent)}}
.ex-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.ex-tl li{display:flex;gap:12px;padding:0 0 18px;position:relative}
.ex-tl li:not(:last-child)::after{content:"";position:absolute;left:13px;top:30px;bottom:2px;width:1.5px;background:var(--line2)}
.ex-tl .dot{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--s2);color:var(--t3)}
.ex-tl .dot svg{width:15px;height:15px}
.ex-tl .ok .dot{background:var(--brand-soft);color:var(--brand-ink)}
.ex-tl .run .dot{background:color-mix(in srgb,var(--area-2) 18%,transparent);color:var(--area-2)}
.ex-tl .run .dot svg{animation:exSpin 1.4s linear infinite}
.ex-tl .need .dot{background:var(--warn-soft);color:var(--warn-ink)}
.ex-tl .err .dot{background:var(--danger-soft);color:var(--danger-ink)}
.ex-tl b{font-size:14px;font-weight:500;display:block}
.ex-tl .m{font-size:12.5px;color:var(--t3);margin-top:2px;display:flex;align-items:center;gap:6px}
.ex-tl .say{margin-top:8px;font-size:13.5px;background:var(--s2);border-radius:var(--r2);padding:10px 12px;line-height:1.45}
.pj-list{display:flex;flex-direction:column;gap:8px}
.pj-list a{display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r2);text-decoration:none;color:inherit;background:var(--s2)}
.pj-list a:hover{border-color:var(--line2)}
.pj-list a .tx{flex:1;min-width:0}
.pj-list a .tx b{display:block;font-weight:500;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pj-up{display:flex;gap:10px;align-items:flex-start;background:var(--s2);border-radius:var(--r3);padding:12px 14px;font-size:13.5px;line-height:1.5;margin-bottom:18px}
.cl-dots{display:flex;gap:8px;flex-wrap:wrap}
.cl-dots label{width:30px;height:30px;border-radius:50%;background:var(--c);cursor:pointer;display:grid;place-items:center;position:relative}
.cl-dots input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.cl-dots label:has(input:checked){box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--c)}
.cl-dots label:has(input:focus-visible){outline:2px solid var(--t1);outline-offset:4px}
@media(max-height:820px) and (min-width:768px){.content:has(.tk-tabs) .pagehead>div>p{display:none}.content:has(.tk-tabs) .pagehead{margin-bottom:10px}}
@media(max-width:1023px){.tk-sum{grid-template-columns:1fr 1fr}}
@media(max-width:767px){.tbl.stack td.ex-d[data-d="—"]{display:none}.pj-grid,.pr-grid{grid-template-columns:1fr}.pr-teach{flex-direction:column;align-items:flex-start}.pr-steps li .wh{max-width:46%}.ex-pg{min-width:0}}
html.lg :is(.tk-sum>button,.pj-card,.pr-card,.pr-teach){background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%),rgba(24,24,26,.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
html.lg .pj-new{background:rgba(255,255,255,.02)}
html.lg :is(.pr-trg,.pj-list a,.pj-up,.ex-tl .say,.pr-steps li .n){background:rgba(255,255,255,.055)!important}
html.lg .pj-stack>*{box-shadow:0 0 0 2px rgba(30,30,32,.9)}
`;document.head.appendChild(css);

/* ---------- abas ---------- */
const TABS=[['tarefas','Tarefas','list-checks'],['tarefas-projetos','Projetos','folder-kanban'],['tarefas-processos','Processos','workflow'],['tarefas-execucoes','Execuções','activity']];
window.tkTabs=cur=>{const x=X(),need=x.ex.filter(e=>e.st==='need').length;return `<nav class="tabs tk-tabs" aria-label="Seções de Tarefas">${TABS.map(([r,l])=>`<a href="#${r}" ${cur===r?'aria-current="page"':''}>${l}${r==='tarefas-execucoes'&&need?`<span class="cnt num">${need}</span>`:''}</a>`).join('')}</nav>`};
const head=cur=>phx({k:'tarefas',tog:false,icon:'list-checks',title:'Tarefas',tabs:tkTabs(cur),desc:'O que a equipe e os IAgentes estão fazendo, e o que espera por você.',acts:cur==='tarefas-projetos'?`<button class="btn p" data-act="pj-new">${ic('plus','s')}Novo projeto</button>`:cur==='tarefas-processos'?`<button class="btn s" data-act="pr-iara">${ic('sparkles','s')}Montar com a Iara</button><button class="btn p" data-act="pr-new">${ic('plus','s')}Novo processo</button>`:''});

/* ---------- dados ---------- */
const COLORS=[['var(--area-1)','Coral'],['var(--area-2)','Violeta'],['var(--area-3)','Âmbar'],['var(--area-4)','Menta'],['var(--area-5)','Dourado']];
const ICONS_=['folder-kanban','store','sparkles','globe','package','users'];
const who=(i)=>{const o=O(),ag=o.agents;return ag.length?{t:'a',id:ag[i%ag.length].id}:{t:'p',id:'Você'}};
const pers=i=>{const m=O().members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n));return m.length?{t:'p',id:m[i%m.length].n}:{t:'p',id:'Você'}};
function seed(){const ts=TS();
 const pj=[
  {id:'pj1',n:'Cardápio de festas 2027',d:'Fotos, preços e textos novos para encomendas de festa.',c:0,i:2,lead:pers(0),due:plusDays(12),xd:5,xt:7,up:'Faltam as fotos dos doces finos. O resto do cardápio está pronto para revisão.',tags:['Marketing','Site']},
  {id:'pj2',n:'Encomendas de Natal',d:'Do pedido no WhatsApp até a retirada na loja.',c:3,i:4,lead:who(0),due:plusDays(2),xd:31,xt:36,up:'86 encomendas confirmadas. 3 esperam alguém aprovar desconto.',tags:['Vendas','Clientes']},
  {id:'pj3',n:'Compras de janeiro',d:'Fornecedores, estoque e embalagens do primeiro mês.',c:2,i:4,lead:who(2),due:plusDays(9),xd:2,xt:6,up:'A escolha do fornecedor de embalagens está parada esperando você.',tags:['Compras']},
  {id:'pj4',n:'Loja nova no Centro',d:'Reforma, equipe e abertura da segunda loja.',c:1,i:1,lead:pers(1),due:plusDays(48),xd:9,xt:24,up:'Reforma no prazo. Contratação de 2 atendentes começa em janeiro.',tags:['Equipe']}
 ];
 ts.list.forEach(t=>{if(t.pj===undefined){const p=pj.find(p=>t.tags.some(g=>p.tags.includes(g)));t.pj=p?p.id:''}});
 const pr=[
  {id:'pr1',n:'Fechar o caixa do dia',trg:['clock','Todo dia às 18h'],c:3,on:1,runs:212,steps:[['Somar as vendas do dia no caixa e no app',who(1)],['Comparar com as maquininhas',who(1)],['Conferir a gaveta',pers(1)],['Mandar o resumo no grupo da equipe',who(1)]]},
  {id:'pr2',n:'Encomenda grande',trg:['zap','Quando um pedido passa de R$ 1.000'],c:2,on:1,runs:37,steps:[['Conferir se a cozinha dá conta da data',who(0)],['Pedir 50% de sinal ao cliente',who(0)],['Aprovar o pedido',pers(0)],['Criar a tarefa para a cozinha',who(0)],['Lembrar o cliente na véspera',who(0)]]},
  {id:'pr3',n:'Boas-vindas a cliente novo',trg:['user-plus','Quando um contato vira cliente'],c:1,on:1,runs:94,steps:[['Mandar a mensagem de boas-vindas',who(0)],['Oferecer o cupom da primeira compra',who(0)],['Perguntar como conheceu a loja',who(0)]]},
  {id:'pr4',n:'Pedido de embalagens',trg:['hand','Quando alguém pede'],c:0,on:0,runs:8,steps:[['Comparar preços de 3 fornecedores',who(2)],['Aprovar se passar de R$ 2.000',pers(0)],['Fazer o pedido e avisar a data de entrega',who(2)]]}
 ];
 const m=(pid,minAgo,st,at,by,dur,note)=>({id:'E'+(1000+Math.floor(Math.random()*8999)),pid,t:Date.now()-minAgo*60000,st,at,by,dur,note,fresh:0});
 const ex=[
  m('pr2',14,'need',2,'auto','—','Pedido de Hotel Serra Azul: 400 salgados para 30/12. A Iara pediu o sinal e espera sua aprovação.'),
  m('pr1',60*20,'ok',4,'auto','6 min'),
  m('pr3',35,'ok',3,'auto','1 min'),
  m('pr4',60*3,'err',0,'p','2 min','O site do fornecedor Caixa Forte não respondeu. Nada foi pedido.'),
  m('pr3',60*5,'ok',3,'auto','1 min'),
  m('pr2',60*26,'ok',5,'auto','1 dia'),
  m('pr1',60*44,'ok',4,'auto','5 min'),
  m('pr3',60*30,'ok',3,'auto','2 min')
 ];
 return {pj,pr,ex,ef:'todas'}}
const X=()=>store('tk2',seed);
const PJ=id=>X().pj.find(p=>p.id===id),PR=id=>X().pr.find(p=>p.id===id);
const tasksOf=p=>TS().list.filter(t=>t.pj===p.id);
const prog=p=>{const L=tasksOf(p),d=L.filter(t=>t.c==='feita').length;return {d:d+p.xd,t:L.length+p.xt}};
const health=p=>{const L=tasksOf(p);if(L.some(late))return ['late','Atrasado'];if(L.some(t=>t.c==='voce'))return ['risk','Em risco'];return ['ok','No prazo']};
const col=p=>COLORS[p.c][0];
const isToday=d=>fData(d)===fData(new Date());
const days=d=>{const n=Math.round((new Date(d.toDateString())-new Date(new Date().toDateString()))/864e5);return n===0?'hoje':n===1?'amanhã':n<0?`há ${-n} dias`:`em ${n} dias`};

/* ---------- Projetos ---------- */
PAGES['tarefas-projetos']=()=>{const x=X(),c={ok:0,risk:0,late:0};x.pj.forEach(p=>c[health(p)[0]]++);
 const sum=`<div class="tk-sum" role="group" aria-label="Resumo dos projetos">${[['todos','Projetos ativos',x.pj.length,'folder-kanban','var(--t2)'],['ok','No prazo',c.ok,'circle-check','var(--area-4)'],['risk','Em risco',c.risk,'hand','var(--area-3)'],['late','Atrasados',c.late,'clock','var(--risk,#F66D67)']].map(([k,l,n,i,cc])=>`<button data-act="pj-f" data-k="${k}" aria-pressed="${(x.pf||'todos')===k}" style="--c:${cc}"><span class="k">${ic(i,'s')}${l}</span><b>${n}</b></button>`).join('')}</div>`;
 const L=x.pj.filter(p=>!x.pf||x.pf==='todos'||health(p)[0]===x.pf);
 return head('tarefas-projetos')+sum+`<div class="pj-grid">${L.map(p=>{const g=prog(p),h=health(p),pct=g.t?Math.round(g.d/g.t*100):0,T_=tasksOf(p);const ppl=[p.lead,...T_.map(t=>t.who)].filter((v,i,a)=>a.findIndex(z=>z.t===v.t&&z.id===v.id)===i).slice(0,4);
  return `<button class="pj-card" data-act="pj-open" data-id="${p.id}" style="--c:${col(p)}" aria-label="Abrir o projeto ${esc(p.n)}"><div class="pj-top"><span class="pj-ic">${ic(ICONS_[p.i])}</span><div style="flex:1;min-width:0"><b>${esc(p.n)}</b><p>${esc(p.d)}</p></div></div>
  <div class="pj-prog"><div class="row"><span class="num">${g.d} de ${g.t} tarefas · ${pct}%</span><span class="pj-hl h-${h[0]}">${h[1]}</span></div><div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso"><i style="width:${pct}%"></i></div></div>
  <div class="pj-ft"><span class="pj-who">${whoFace(p.lead,22)}<span>${esc(whoName(p.lead))}</span></span><span class="pj-stack" aria-hidden="true">${ppl.slice(1).map(w=>whoFace(w,22)).join('')}</span><span class="num" style="white-space:nowrap">${ic('calendar','s')} ${fData(p.due).slice(0,5)}</span></div></button>`}).join('')}
  <button class="pj-new" data-act="pj-new"><span class="pj-ic">${ic('plus')}</span><b style="color:var(--t1)">Novo projeto</b><span class="small">Junte tarefas de pessoas e IAgentes num objetivo só.</span></button></div>`};
DRAWERS['pj']=d=>{const p=PJ(d.id);if(!p)return null;const g=prog(p),h=health(p),pct=g.t?Math.round(g.d/g.t*100):0,L=tasksOf(p);
 return {t:p.n,icon:ICONS_[p.i],b:`<div style="--c:${col(p)}"><div class="row" style="gap:12px;margin-bottom:14px"><span class="pj-hl h-${h[0]}">${h[1]}</span><span class="small">Prazo ${fData(p.due)} · ${days(p.due)}</span></div>
 <div class="pj-prog" style="margin-bottom:18px"><div class="row"><span class="num">${g.d} de ${g.t} tarefas concluídas</span><span class="num">${pct}%</span></div><div class="progress"><i style="width:${pct}%"></i></div></div>
 <div class="pj-up">${face(IARA,24)}<div><b style="font-size:13px">Resumo da Iara</b><div>${esc(p.up)}</div></div></div>
 <dl class="kv" style="margin-bottom:18px"><dt>Responsável</dt><dd><span class="row" style="gap:8px">${whoFace(p.lead,22)}${esc(whoName(p.lead))}</span></dd><dt>Áreas</dt><dd><div class="chips">${p.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></dd></dl>
 <h3 class="sec-title" style="margin-bottom:10px">Tarefas abertas e recentes</h3><div class="pj-list">${L.map(t=>`<a href="#tarefa-${t.id}" data-act="closedrawer">${whoFace(t.who,26)}<span class="tx"><b>${esc(t.t)}</b><span class="small">${colN(t.c)} · ${esc(whoName(t.who))}</span></span><span class="small num ${late(t)?'tk-late':''}">${t.due.slice(0,5)}</span></a>`).join('')||'<p class="small">Nenhuma tarefa aberta. Crie a primeira.</p>'}</div>
 ${p.xd?`<p class="small" style="margin-top:10px">E mais ${p.xd} tarefas concluídas antes.</p>`:''}</div>`,
 f:`<button class="btn g" data-act="pj-del" data-id="${p.id}">${ic('archive','s')}Arquivar</button><span style="flex:1"></span><button class="btn p" data-act="pj-task" data-id="${p.id}">${ic('plus','s')}Nova tarefa aqui</button>`}};
MODALS['pj-new']=m=>{const o=O(),opts=[...o.members.filter(x=>!/^Você/.test(x.n)).map(x=>[`p:${x.n}`,x.n]),...o.agents.map(a=>[`a:${a.id}`,a.name+' (IAgente)'])];
 return {t:'Novo projeto',b:`<div class="field"><label for="pj-n">Nome do projeto</label><input class="inp ${m.err?'bad':''}" id="pj-n" placeholder="ex.: Páscoa 2027" value="${esc(m.n||'')}">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao projeto.</span>`:''}</div>
 <div class="field"><label for="pj-d">Para que serve (opcional)</label><input class="inp" id="pj-d" placeholder="ex.: Ovos, kits e encomendas da Páscoa"></div>
 <div class="grid2"><div class="field"><label for="pj-l">Responsável</label><select class="inp" id="pj-l">${opts.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="pj-p">Prazo</label><input class="inp" id="pj-p" inputmode="numeric" value="${fData(plusDays(30))}"></div></div>
 <div class="field"><span class="lbl">Cor</span><div class="cl-dots" role="radiogroup" aria-label="Cor do projeto">${COLORS.map(([c,l],i)=>`<label style="--c:${c}" data-tip="${l}"><input type="radio" name="pj-c" value="${i}" ${i===4?'checked':''} aria-label="${l}"></label>`).join('')}</div></div>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pj-make">Criar projeto</button>`}};

/* ---------- Processos ---------- */
PAGES['tarefas-processos']=()=>{const x=X();
 return head('tarefas-processos')+`<div class="pr-teach">${face(IARA,44)}<div><b>Ensine um processo uma vez, a equipe e os IAgentes repetem sempre igual</b><p>Conte em palavras como é feito. A Iara monta os passos e diz quem faz cada um.</p></div><button class="btn s" data-act="pr-iara">${ic('sparkles','s')}Montar com a Iara</button></div>
 <div class="pr-grid">${x.pr.map(p=>{const c=COLORS[p.c][0],sh=p.steps.slice(0,3);const last=x.ex.filter(e=>e.pid===p.id).sort((a,b)=>b.t-a.t)[0];
  return `<article class="pr-card ${p.on?'':'off'}" style="--c:${c}" aria-label="${esc(p.n)}"><div class="pr-h"><span class="pj-ic">${ic('workflow')}</span><div style="flex:1;min-width:0"><b>${esc(p.n)}</b><span class="pr-trg">${ic(p.trg[0])}${esc(p.trg[1])}</span></div><label class="row small" style="gap:8px" data-tip="${p.on?'Ligado':'Desligado'}"><span class="switch"><input type="checkbox" data-act-change="pr-on" data-id="${p.id}" ${p.on?'checked':''} aria-label="Processo ligado"><span></span></span></label></div>
  <ol class="pr-steps">${sh.map((s,i)=>`<li><span class="n">${i+1}</span><span class="tx">${esc(s[0])}</span><span class="wh">${whoFace(s[1],18)}<span>${esc(whoName(s[1]))}</span></span></li>`).join('')}</ol>${p.steps.length>3?`<span class="pr-more">e mais ${p.steps.length-3} ${p.steps.length-3===1?'passo':'passos'}</span>`:''}
  <div class="pr-ft"><span class="st num">Rodou ${p.runs} vezes${last?` · última ${isToday(new Date(last.t))?'hoje às '+fHora(new Date(last.t)):'em '+fData(new Date(last.t)).slice(0,5)}`:''}</span><button class="btn g sm" data-act="pr-open" data-id="${p.id}">Ver passos</button><button class="btn s sm" data-act="pr-run" data-id="${p.id}" ${p.on?'':'disabled'}>${ic('play','s')}Rodar agora</button></div></article>`}).join('')}</div>`};
DRAWERS['pr']=d=>{const p=PR(d.id);if(!p)return null;return {t:p.n,icon:'workflow',b:`<div style="--c:${COLORS[p.c][0]}"><span class="pr-trg" style="margin:0 0 18px">${ic(p.trg[0])}Começa: ${esc(p.trg[1])}</span>
 <ol class="pr-steps" style="margin-top:14px">${p.steps.map((s,i)=>`<li><span class="n">${i+1}</span><span class="tx" style="white-space:normal">${esc(s[0])}</span><span class="wh">${whoFace(s[1],20)}<span>${esc(whoName(s[1]))}</span></span></li>`).join('')}</ol>
 <form class="row" data-form="pr-step" data-id="${p.id}" style="margin-top:16px;gap:8px"><label class="sr" for="pr-s">Novo passo</label><input class="inp" id="pr-s" style="flex:1" placeholder="Adicionar um passo"><button class="btn s" type="submit">${ic('plus','s')}Adicionar</button></form>
 <p class="small" style="margin-top:14px">Passos com uma pessoa param e esperam ela. Passos com IAgente seguem sozinhos e ficam registrados em Execuções.</p></div>`,
 f:`<a class="btn g" href="#tarefas-execucoes" data-act="closedrawer">${ic('activity','s')}Ver execuções</a><span style="flex:1"></span><button class="btn p" data-act="pr-run" data-id="${p.id}" ${p.on?'':'disabled'}>${ic('play','s')}Rodar agora</button>`}};
MODALS['pr-new']=m=>({t:'Novo processo',b:`<div class="field"><label for="prn-n">Nome</label><input class="inp ${m.err?'bad':''}" id="prn-n" placeholder="ex.: Abrir a loja de manhã">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome e pelo menos um passo.</span>`:''}</div>
 <div class="field"><label for="prn-t">Quando começa</label><select class="inp" id="prn-t"><option value="hand">Quando alguém pede</option><option value="clock">Todo dia num horário</option><option value="zap">Quando acontece algo (pedido, novo cliente)</option></select></div>
 <div class="field"><label for="prn-s">Passos, um por linha</label><textarea class="inp" id="prn-s" rows="4" placeholder="Ligar as luzes e o forno&#10;Conferir a vitrine&#10;Abrir o caixa"></textarea></div>
 <p class="small">Depois de criar, você escolhe quem faz cada passo. Começa com a Iara em todos.</p>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pr-make">Criar processo</button>`});

/* ---------- Execuções ---------- */
const EST={ok:['ok','circle-check','Concluída'],run:['run','loader-circle','Rodando'],need:['need','hand','Precisa de você'],err:['err','circle-x','Parou com erro']};
const exBadge=e=>{const s=EST[e.st];return `<span class="ex-st ${s[0]}">${ic(s[1])}${s[2]}</span>`};
const exPg=e=>{const p=PR(e.pid),n=p.steps.length,pct=Math.round(e.at/n*100);return `<span class="ex-pg"><span class="progress ${e.st}"><i style="width:${pct}%"></i></span><span class="small num">${e.at}/${n}</span></span>`};
const exBy=e=>e.by==='auto'?`<span class="row small" style="gap:6px">${ic('zap','s')}Automático</span>`:`<span class="row small" style="gap:6px"><span class="ini" style="width:20px;height:20px;font-size:9px">HS</span>Você</span>`;
const exWhen=e=>{const d=new Date(e.t);return (isToday(d)?'Hoje ':fData(d).slice(0,5)+' ')+fHora(d)};
PAGES['tarefas-execucoes']=()=>{const x=X(),f=x.ef,cnt=k=>k==='todas'?x.ex.length:x.ex.filter(e=>e.st===k).length;
 const L=x.ex.filter(e=>f==='todas'||e.st===f).sort((a,b)=>b.t-a.t);
 return head('tarefas-execucoes')+`<div class="tk-sum" role="group" aria-label="Filtrar execuções">${[['todas','Todas','activity','var(--t2)'],['run','Rodando','loader-circle','var(--area-2)'],['need','Precisam de você','hand','var(--area-3)'],['err','Pararam com erro','circle-x','var(--risk,#F66D67)']].map(([k,l,i,c])=>`<button data-act="ex-f" data-k="${k}" aria-pressed="${f===k}" style="--c:${c}"><span class="k">${ic(i,'s')}${l}</span><b id="exc-${k}">${cnt(k)}</b></button>`).join('')}</div>
 ${L.length?`<div class="tblwrap"><table class="tbl stack"><thead><tr><th>Processo</th><th>Começou</th><th>Quem começou</th><th>Situação</th><th>Passos</th><th>Duração</th></tr></thead><tbody>${L.map(e=>{const p=PR(e.pid);return `<tr class="click ex-row ${e.fresh?'fresh':''}" id="ex-${e.id}" data-act="ex-open" data-id="${e.id}" tabindex="0"><td><b style="font-weight:500">${esc(p.n)}</b><div class="small num">${e.id}</div></td><td class="num" data-l="Começou">${exWhen(e)}</td><td data-l="Quem começou">${exBy(e)}</td><td class="ex-b">${exBadge(e)}</td><td class="ex-p">${exPg(e)}</td><td class="num ex-d" data-d="${e.dur}" data-l="Duração">${e.dur}</td></tr>`}).join('')}</tbody></table></div>`:emptyState('activity','Nada com esse filtro','Escolha outro filtro ou rode um processo agora.',`<a class="btn s" href="#tarefas-processos">Ver processos</a>`)}
 <p class="small" style="margin-top:10px">${ic('info','s')} Toda vez que um processo roda, fica aqui o que cada passo fez. Horário de Brasília.</p>`};
DRAWERS['ex']=d=>{const x=X(),e=x.ex.find(z=>z.id===d.id);if(!e)return null;const p=PR(e.pid);
 const sOf=i=>i<e.at?'ok':i===e.at?(e.st==='ok'?'ok':e.st):'wait';
 return {t:p.n,icon:'activity',b:`<div class="row" style="gap:10px;margin-bottom:18px">${exBadge(e)}<span class="small num">${e.id} · ${exWhen(e)}</span></div>
 <ol class="ex-tl">${p.steps.map((s,i)=>{const k=sOf(i),ico={ok:'check',run:'loader-circle',need:'hand',err:'circle-x',wait:'circle-dashed'}[k];return `<li class="${k}"><span class="dot">${ic(ico)}</span><div style="flex:1;min-width:0"><b>${esc(s[0])}</b><span class="m">${whoFace(s[1],16)}${esc(whoName(s[1]))}${k==='ok'?' · feito':k==='wait'?' · ainda não começou':k==='run'?' · fazendo agora':''}</span>${(k==='need'||k==='err')&&e.note?`<div class="say">${esc(e.note)}</div>`:''}${k==='need'?`<div class="row" style="gap:8px;margin-top:10px"><button class="btn p sm" data-act="ex-ok" data-id="${e.id}">${ic('check','s')}Aprovar e seguir</button><button class="btn g sm" data-act="ex-stop" data-id="${e.id}">Parar aqui</button></div>`:''}${k==='err'?`<div class="row" style="margin-top:10px"><button class="btn s sm" data-act="ex-retry" data-id="${e.id}">${ic('rotate-ccw','s')}Tentar de novo</button></div>`:''}</div></li>`}).join('')}</ol>`}};

/* rodar: avança passo a passo e atualiza só a linha, sem redesenhar a página */
const live=e=>{const r=document.getElementById('ex-'+e.id);if(r){r.querySelector('.ex-b').innerHTML=exBadge(e);r.querySelector('.ex-p').innerHTML=exPg(e);r.querySelector('.ex-d').textContent=e.dur;r.querySelector('.ex-d').dataset.d=e.dur}
 const x=X();['todas','run','need','err'].forEach(k=>{const b=document.getElementById('exc-'+k);if(b)b.textContent=k==='todas'?x.ex.length:x.ex.filter(z=>z.st===k).length});
 if(st.drawer&&st.drawer.k==='ex'&&st.drawer.id===e.id)render()};
function step(e){const p=PR(e.pid),t0=Date.now();e.st='run';const tick=()=>{if(e.st!=='run')return;const s=p.steps[e.at];
  if(s&&s[1].t==='p'){e.st='need';e.note=`${whoName(s[1])} precisa fazer este passo. O processo espera aqui.`;e.dur='—';live(e);toast(`"${p.n}" parou no passo ${e.at+1} e espera ${whoName(s[1])}`);return}
  e.at++;if(e.at>=p.steps.length){e.st='ok';e.dur=Math.max(1,Math.round((Date.now()-t0)/1000))+' s';p.runs++;live(e);toast(`"${p.n}" terminou`);return}
  live(e);setTimeout(tick,1100)};
 setTimeout(tick,900)}

Object.assign(A,{
 'pj-f'(el){X().pf=el.dataset.k;render()},
 'pj-open'(el){openDrawer({k:'pj',id:el.dataset.id})},
 'pj-new'(){openModal({k:'pj-new'});focusSoon('#pj-n')},
 'pj-make'(){const n=(document.getElementById('pj-n').value||'').trim();if(!n){st.modal.err=1;render();focusSoon('#pj-n');return}
  const x=X(),[lt,lid]=document.getElementById('pj-l').value.split(/:(.+)/),due=parseD(document.getElementById('pj-p').value)||plusDays(30),c=+(document.querySelector('input[name=pj-c]:checked')||{value:4}).value;
  const p={id:'pj'+Date.now().toString(36),n,d:document.getElementById('pj-d').value.trim()||'Projeto novo.',c,i:0,lead:{t:lt,id:lid},due,xd:0,xt:0,up:'Projeto criado agora. Adicione as primeiras tarefas e eu acompanho o andamento.',tags:[]};
  x.pj.push(p);st.modal=null;render();toast(`Projeto "${n}" criado`,()=>{x.pj=x.pj.filter(z=>z!==p);render()})},
 'pj-del'(el){const x=X(),p=PJ(el.dataset.id),i=x.pj.indexOf(p);x.pj.splice(i,1);st.drawer=null;render();toast(`"${p.n}" foi para os arquivados`,()=>{x.pj.splice(i,0,p);render()})},
 'pj-task'(el){const p=PJ(el.dataset.id);st.drawer=null;window.__pjNew=p.id;openDrawer({k:'tk-new',t:''});focusSoon('#tn-t');toast(`A tarefa nova entra em "${p.n}"`)},
 'pr-open'(el){openDrawer({k:'pr',id:el.dataset.id})},
 'pr-iara'(){openIara('Quero montar um processo para ',{page:'Processos'})},
 'pr-new'(){openModal({k:'pr-new'});focusSoon('#prn-n')},
 'pr-make'(){const n=document.getElementById('prn-n').value.trim(),S_=document.getElementById('prn-s').value.split('\n').map(z=>z.trim()).filter(Boolean);if(!n||!S_.length){st.modal.err=1;render();return}
  const k=document.getElementById('prn-t').value,x=X(),p={id:'pr'+Date.now().toString(36),n,trg:[k,{hand:'Quando alguém pede',clock:'Todo dia às 8h',zap:'Quando chega um pedido novo'}[k]],c:4,on:1,runs:0,steps:S_.map(z=>[z,{t:'a',id:'iara'}])};
  x.pr.unshift(p);st.modal=null;render();toast(`Processo "${n}" criado com ${S_.length} ${S_.length===1?'passo':'passos'}`,()=>{x.pr=x.pr.filter(z=>z!==p);render()})},
 'pr-run'(el){const x=X(),p=PR(el.dataset.id);if(!p.on)return;const e={id:'E'+(1000+Math.floor(Math.random()*8999)),pid:p.id,t:Date.now(),st:'run',at:0,by:'p',dur:'—',note:'',fresh:1};x.ex.unshift(e);x.ef='todas';st.drawer=null;go('tarefas-execucoes');toast(`"${p.n}" começou a rodar`);step(e)},
 'ex-f'(el){X().ef=el.dataset.k;render()},
 'ex-open'(el){openDrawer({k:'ex',id:el.dataset.id})},
 'ex-ok'(el){const x=X(),e=x.ex.find(z=>z.id===el.dataset.id);e.at++;e.note='';const p=PR(e.pid);if(e.at>=p.steps.length){e.st='ok';e.dur='agora';render();toast('Aprovado. Processo concluído.');return}render();toast('Aprovado. O processo seguiu.');step(e)},
 'ex-stop'(el){const x=X(),e=x.ex.find(z=>z.id===el.dataset.id),old=[e.st,e.note];e.st='err';e.note='Você parou o processo aqui.';render();toast('Processo parado',()=>{[e.st,e.note]=old;render()})},
 'ex-retry'(el){const x=X(),e=x.ex.find(z=>z.id===el.dataset.id);e.note='';e.at=0;e.t=Date.now();render();toast('Rodando de novo');step(e)}
});
Object.assign(CHANGES,{'pr-on'(el){const p=PR(el.dataset.id);p.on=el.checked?1:0;render();toast(p.on?`"${p.n}" ligado`:`"${p.n}" desligado. Não roda mais sozinho.`,()=>{p.on=p.on?0:1;render()})}});
Object.assign(FORMS,{'pr-step'(f){const p=PR(f.dataset.id),v=document.getElementById('pr-s').value.trim();if(!v){focusSoon('#pr-s');return}p.steps.push([v,{t:'a',id:'iara'}]);render();focusSoon('#pr-s');toast('Passo adicionado',()=>{p.steps.pop();render()})}});
/* tarefa criada a partir do projeto entra nele */
const FC=FORMS['tk-create'];FORMS['tk-create']=f=>{const ts=TS(),n=ts.list.length;FC(f);if(window.__pjNew&&ts.list.length>n){ts.list[ts.list.length-1].pj=window.__pjNew;window.__pjNew=null}};
Object.assign(TITLES,{'tarefas-projetos':'Projetos','tarefas-processos':'Processos','tarefas-execucoes':'Execuções'});
SEARCH.push(()=>[...X().pj.map(p=>['tarefas-projetos',p.n,'folder-kanban','Projetos']),...X().pr.map(p=>['tarefas-processos',p.n,'workflow','Processos'])]);
}
