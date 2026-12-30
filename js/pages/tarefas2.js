/* Tarefas: abas Projetos, Processos e Execuções (como no OS), com dados fictícios. Estilos em css/dia-a-dia.css. */
(()=>{
const {S:TS,T,whoName,whoFace,late,parseD,gl}=window.TKX;
const LEI='Leitores só veem. Peça a um admin para mudar seu papel.';
/* ---------- abas ---------- */
const TABS=[['tarefas','Tarefas'],['tarefas-projetos','Projetos'],['tarefas-processos','Processos'],['tarefas-execucoes','Execuções']];
const tabN=()=>X().ex.filter(e=>e.st==='need'||e.st==='err').length;
window.tkTabs=cur=>{const n=tabN();return `<nav class="tabs tk-tabs" aria-label="Seções de Tarefas">${TABS.map(([r,l])=>`<a href="#${r}" ${cur===r?'aria-current="page"':''}>${l}${r==='tarefas-execucoes'?`<span class="cnt num" id="tk-exn" ${n?'':'hidden'}>${n}</span>`:''}</a>`).join('')}</nav>`};
const DESC={'tarefas-projetos':'Tarefas de pessoas e IAgentes juntas num objetivo com prazo.','tarefas-processos':'O que se repete sempre do mesmo jeito. Ensine uma vez.','tarefas-execucoes':'Cada vez que um processo roda, o que ele fez fica aqui.'};
const ed=()=>can('responder');
const head=cur=>phx({k:'tarefas',tog:false,icon:'list-checks',title:'Tarefas',tabs:tkTabs(cur),desc:DESC[cur],acts:!ed()?'':cur==='tarefas-projetos'?`<button class="btn p" data-act="pj-new">${ic('plus','s')}Novo projeto</button>`:cur==='tarefas-processos'?`<button class="btn p" data-act="pr-new">${ic('plus','s')}Novo processo</button>`:''});

/* ---------- dados, um conjunto por escritório ---------- */
const COLORS=[['var(--area-1)','Coral'],['var(--area-2)','Violeta'],['var(--area-3)','Âmbar'],['var(--area-4)','Menta'],['var(--area-5)','Dourado']];
const ICONS_=['folder-kanban','store','sparkles','globe','package','users'];
const G=id=>({t:'a',id}),P=n=>({t:'p',id:n});
/* minutos desde as h horas de n dias atrás */
const ago=(n,h)=>{const d=plusDays(-n);d.setHours(h,0,0,0);return Math.round((Date.now()-d)/6e4)};
const SEED2={
 sabor:()=>({pj:[
   {id:'pj1',n:'Cardápio de festas 2027',d:'Fotos, preços e textos novos para encomendas de festa.',c:0,i:2,lead:P('Paula Nunes'),due:+plusDays(12),xd:5,xt:7,up:'Faltam as fotos dos doces finos. O resto está pronto para revisão.',tags:['Marketing','Site']},
   {id:'pj2',n:'Encomendas de janeiro',d:'Do pedido no WhatsApp até a retirada na loja.',c:3,i:4,lead:G('rita'),due:+plusDays(24),xd:11,xt:19,up:'As encomendas da primeira semana já têm data de retirada.',tags:['Vendas','Clientes']},
   {id:'pj3',n:'Compras de janeiro',d:'Fornecedores, estoque e embalagens do primeiro mês.',c:2,i:4,lead:G('gui'),due:+plusDays(9),xd:2,xt:6,up:'O estoque de farinha foi conferido e dá para 6 dias.',tags:['Compras']},
   {id:'pj4',n:'Loja nova no Centro',d:'Reforma, equipe e abertura da segunda loja.',c:1,i:1,lead:P('Carla Mendes'),due:+plusDays(48),xd:9,xt:24,up:'Reforma no prazo. A contratação de 2 atendentes começa em janeiro.',tags:['Equipe']}],
  pr:[
   {id:'pr1',n:'Fechar o caixa do dia',trg:['clock','Todo dia às 18h'],c:3,on:1,runs:212,steps:[['Somar as vendas do dia no caixa e no app',G('luna')],['Comparar com as maquininhas',G('luna')],['Conferir a gaveta',P('Tiago Reis')],['Mandar o resumo no grupo da equipe',G('luna')]]},
   {id:'pr2',n:'Encomenda grande',trg:['zap','Quando um pedido passa de R$ 1.000'],c:2,on:1,runs:37,steps:[['Conferir se a cozinha dá conta da data',G('rita')],['Pedir 50% de sinal ao cliente',G('rita')],['Aprovar o pedido',P('Você')],['Criar a tarefa para a cozinha',G('rita')],['Lembrar o cliente na véspera',G('rita')]]},
   {id:'pr3',n:'Boas-vindas a cliente novo',trg:['user-plus','Quando um contato vira cliente'],c:1,on:1,runs:94,steps:[['Mandar a mensagem de boas-vindas',G('rita')],['Oferecer o cupom da primeira compra',G('rita')],['Perguntar como conheceu a loja',G('rita')]]},
   {id:'pr4',n:'Pedido de embalagens',trg:['hand','Quando alguém pede'],c:0,on:0,runs:8,steps:[['Comparar preços de 3 fornecedores',G('gui')],['Aprovar se passar de R$ 2.000',P('Você')],['Fazer o pedido e avisar a data de entrega',G('gui')]]}],
  ex:[['pr2',14,'need',2,'auto','','',{sb:'Hotel Serra Azul, R$ 2.200',q:'Aprovar a encomenda do Hotel Serra Azul?',x:'400 salgados para daqui a 4 dias, R$ 2.200. O sinal de 50% (R$ 1.100) já foi pago.'}],['pr3',35,'ok',3,'auto','1 min'],['pr4',180,'err',0,'p','2 min','O site do fornecedor Caixa Forte não respondeu. Nada foi pedido.'],['pr3',300,'ok',3,'auto','1 min'],['pr1',ago(1,18),'ok',4,'auto','6 min'],['pr2',60*26,'ok',5,'auto','1 dia'],['pr3',60*30,'ok',3,'auto','2 min'],['pr1',ago(2,18),'ok',4,'auto','5 min']]}),
 viva:()=>({pj:[{id:'pj1',n:'Agenda de janeiro',d:'Médicos, salas e horários do primeiro mês do ano.',c:3,i:4,lead:P('Marta Alves'),due:+plusDays(6),xd:8,xt:12,up:'Falta fechar a agenda da Dra. Lúcia.',tags:['Agenda']},{id:'pj2',n:'Ficha nova do paciente',d:'Trocar a ficha de papel pela digital.',c:1,i:0,lead:P('Rosa Lima'),due:+plusDays(20),xd:3,xt:9,up:'A equipe da recepção começa o treino na semana que vem.',tags:['Equipe','Recepção']}],
  pr:[{id:'pr1',n:'Confirmar consultas da véspera',trg:['clock','Todo dia às 14h'],c:3,on:1,runs:168,steps:[['Separar as consultas do dia seguinte',G('clara')],['Pedir a confirmação por WhatsApp',G('clara')],['Oferecer outro horário a quem não vem',G('davi')],['Mandar a lista para a recepção',G('clara')]]},{id:'pr2',n:'Preparo de exame',trg:['zap','Quando um exame é marcado'],c:2,on:1,runs:61,steps:[['Mandar as orientações do preparo',G('clara')],['Lembrar na véspera',G('clara')]]}],
  ex:[['pr2',40,'ok',2,'auto','1 min'],['pr1',ago(1,14),'ok',4,'auto','41 min']]}),
 norte:()=>({pj:[{id:'pj1',n:'Marca Café Aurora',d:'Do briefing à entrega dos arquivos finais.',c:4,i:2,lead:P('Lívia Ramos'),due:+plusDays(18),xd:2,xt:8,up:'A embalagem já foi para o cliente. Falta fechar o briefing da fachada.',tags:['Marca']}],
  pr:[{id:'pr1',n:'Aprovar arte com o cliente',trg:['hand','Quando alguém pede'],c:1,on:1,runs:5,steps:[['Juntar os arquivos da entrega',P('Lívia Ramos')],['Revisar antes de enviar',P('Você')],['Mandar para o cliente aprovar',P('Lívia Ramos')]]}],ex:[]})
};
/* do que trata cada rodada: quem aprova lê o quê, de quem e quanto. Uma rodada nova pega o próximo caso da lista */
const CASES={
 sabor:{pr2:[
   {sb:'Escola Pequeno Saber, R$ 1.680',q:'Aprovar a encomenda da Escola Pequeno Saber?',x:'300 salgados e 2 bolos para daqui a 9 dias, R$ 1.680. O sinal de 50% (R$ 840) já foi pago.'},
   {sb:'Restaurante Dona Lia, R$ 1.350',q:'Aprovar a encomenda do Restaurante Dona Lia?',x:'250 salgados para daqui a 6 dias, R$ 1.350. O sinal de 50% (R$ 675) já foi pago.'}],
  pr4:[{sb:'Caixas para bolo, R$ 2.340',q:'Comprar 500 caixas para bolo da Caixa Forte por R$ 2.340?',x:'É a mais barata de 3: a Embalabem pediu R$ 2.545 e a PackNorte, R$ 2.610. Entrega em 10 dias. Passa de R$ 2.000, por isso precisa de você.'}]},
 norte:{pr1:[{sb:'Embalagem do Café Aurora',q:'Revisar a embalagem do Café Aurora: já fez?',x:'A Lívia juntou 4 arquivos: caixa, rótulo, sacola e adesivo. O próximo passo manda para o cliente.'}]}};
const nextCase=pid=>{const L=(CASES[O().id]||{})[pid];if(!L)return null;const x=X(),n=(x.cs=x.cs||{})[pid]||0;x.cs[pid]=n+1;return L[n%L.length]};
function seed(o){const d=SEED2[o.id]?SEED2[o.id]():{pj:[],pr:[],ex:[]},ts=TS();let k=1040;
 ts.list.forEach(t=>{if(t.pj===undefined){const p=d.pj.find(p=>t.tags.some(g=>p.tags.includes(g)));t.pj=p?p.id:''}});
 d.ex=d.ex.map(([pid,ago,st,at,by,dur,note,m])=>({sp:structuredClone(d.pr.find(z=>z.id===pid).steps),id:'E'+(k++),pid,t:Date.now()-ago*6e4,st,at,by,dur,note:note||'',...(m||{})}));return {...d,ef:'todas',k}}
const X=()=>store('tk2',seed);
/* a rodada guarda os passos que tinha: mudar o processo depois não reescreve o que já aconteceu */
const SP=e=>e.sp||(PR(e.pid)||{steps:[]}).steps;
const PJ=id=>X().pj.find(p=>p.id===id),PR=id=>X().pr.find(p=>p.id===id),EX=id=>X().ex.find(z=>z.id===id);
const tasksOf=p=>TS().list.filter(t=>t.pj===p.id&&!t.demo);
const prog=p=>{const L=tasksOf(p),d=L.filter(t=>t.c==='feita').length;return {d:d+p.xd,t:L.length+p.xt}};
const HL={ok:['No prazo','circle-check'],risk:['Espera você','hand'],late:['Tem tarefa atrasada','clock']};
/* o resumo do projeto muda com as tarefas dele: o que espera a pessoa, depois o que ela acabou de responder */
const upTx=p=>{const L=tasksOf(p),q=L.find(t=>t.c==='voce'),r=L.find(TKX.needMe),k=L.find(t=>t.pick);if(q)return `“${q.t}” espera a sua resposta.`;if(r)return `“${r.t}” está pronta para você aprovar.`;
 if(k){const a=k.who.t==='a'?AG(k.who.id):null;return `Você escolheu ${k.pick}. ${k.c==='feita'?`“${k.t}” foi concluída.`:`${a?(a.pron==='ela'?'A ':'O '):''}${whoName(k.who)} já segue com a tarefa.`}`}return p.up};
const health=p=>{const L=tasksOf(p);return L.some(TKX.needMe)?'risk':L.some(late)?'late':'ok'};
const col=p=>COLORS[p.c][0];
const d0=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x},dd=(a,b)=>Math.round((d0(a)-d0(b))/864e5);
const days=d=>{const n=dd(d,Date.now());return n===0?'hoje':n===1?'amanhã':n<0?`há ${-n} dias`:`em ${n} dias`};
const NUM=['Nenhum','Um','Dois','Três','Quatro','Cinco','Seis','Sete','Oito','Nove','Dez'],nw=n=>NUM[n]||String(n);

/* ---------- Projetos: uma lista só, cada um com a trilha do que falta ---------- */
const pjTrack=(p,g)=>{const pct=g.t?g.d/g.t*100:0;return `<span class="pj-tr" role="img" aria-label="${g.d} de ${g.t} tarefas concluídas"><i style="width:${pct}%"></i></span>`};
PAGES['tarefas-projetos']=()=>{const x=X(),L=x.pj;
 if(!L.length)return head('tarefas-projetos')+`<div class="tk-0"><h2>Nenhum projeto ainda</h2><p>Junte tarefas de pessoas e IAgentes num objetivo com prazo, como abrir uma loja ou lançar um cardápio.</p>${ed()?`<div><button class="btn p" data-act="pj-new">${ic('plus','s')}Criar o primeiro projeto</button></div>`:''}</div>`;
 const w=L.filter(p=>health(p)==='risk').length,l=L.filter(p=>health(p)==='late').length;
 return head('tarefas-projetos')+`<p class="tk-line">${w?`<b>${w===1?'Um projeto espera você':nw(w)+' projetos esperam você'}</b>${l?`, e ${l===1?'um tem':nw(l).toLowerCase()+' têm'} tarefa atrasada.`:'. Os outros seguem no prazo.'}`:l?`<b>${l===1?'Um projeto tem':nw(l)+' projetos têm'} tarefa atrasada.</b>`:`<b>${L.length===1?'O projeto está':'Os '+L.length+' projetos estão'} no prazo.</b>`}</p>
 <ul class="pj-l">${L.map(p=>{const g=prog(p),h=health(p),T_=tasksOf(p),op=T_.filter(t=>t.c!=='feita');const ppl=[p.lead,...op.map(t=>t.who)].filter((v,i,a)=>a.findIndex(z=>z.t===v.t&&z.id===v.id)===i),pr=op.find(TKX.needMe)||op.find(late);
  return `<li><button class="pj-r" data-act="pj-open" data-id="${p.id}" style="--c:${col(p)}"><span class="pj-ic" aria-hidden="true">${ic(ICONS_[p.i])}</span><span class="pj-n"><b>${esc(p.n)}</b><span>${pr?esc(pr.t):esc(upTx(p))}</span></span><span class="pj-p"><span class="num"><b>${g.d}</b> de ${g.t}</span>${pjTrack(p,g)}</span><span class="pj-hl h-${h}">${ic(HL[h][1],'s')}${HL[h][0]}</span><span class="pj-w" aria-label="${esc(ppl.map(whoName).join(', '))}">${ppl.slice(0,3).map(w=>whoFace(w,26)).join('')}${ppl.length>3?`<em class="num">+${ppl.length-3}</em>`:''}</span><span class="pj-d num">${fData(new Date(p.due)).slice(0,5)}<span>${days(p.due)}</span></span></button></li>`}).join('')}</ul>`};
DRAWERS['pj']=d=>{const p=PJ(d.id);if(!p)return null;const g=prog(p),h=health(p),L=tasksOf(p);
 return {t:p.n,icon:ICONS_[p.i],b:`<div class="pj-dr" style="--c:${col(p)}"><p class="pj-dd">${esc(p.d)}</p><div class="pj-dp"><p><b class="num">${g.d} de ${g.t}</b> tarefas concluídas</p>${pjTrack(p,g)}<p class="pj-dm"><span class="pj-hl h-${h}">${ic(HL[h][1],'s')}${HL[h][0]}</span><span class="num">Prazo ${fData(new Date(p.due)).slice(0,5)}, ${days(p.due)}</span></p></div>
 <div class="pj-up">${face(IARA,28)}<p><b>Iara</b>${esc(upTx(p))}</p></div>
 <h3>Tarefas</h3>${L.length?`<ul class="pj-tl">${L.sort((a,b)=>(a.c==='feita')-(b.c==='feita')).map(t=>`<li><a href="#tarefa-${t.id}" data-act="closedrawer">${gl(t.c,1)}<span><b>${esc(t.t)}</b><span class="${late(t)?'tk-late':''}">${esc(whoName(t.who))} · ${TKX.dueW(t)}</span></span>${whoFace(t.who,24)}</a></li>`).join('')}</ul>`:'<p class="small">Nenhuma tarefa aberta. Crie a primeira.</p>'}
 ${p.xd?`<p class="small" style="margin-top:10px">E mais ${p.xd} concluídas antes.</p>`:''}<p class="pj-ld">${whoFace(p.lead,22)}<span>${esc(whoName(p.lead))} cuida deste projeto</span></p></div>`,
 f:ed()?`<button class="btn g" data-act="pj-del" data-id="${p.id}">${ic('archive','s')}Arquivar</button><span style="flex:1"></span><button class="btn p" data-act="pj-task" data-id="${p.id}">${ic('plus','s')}Nova tarefa aqui</button>`:''}};
MODALS['pj-new']=m=>{const o=O(),opts=[...o.members.map(x=>[`p:${x.n}`,x.n]),...o.agents.map(a=>[`a:${a.id}`,a.name+' (IAgente)'])];
 return {t:'Novo projeto',b:`<div class="field"><label for="pj-n">Nome do projeto</label><input class="inp ${m.err?'bad':''}" id="pj-n" placeholder="ex.: Páscoa 2027" value="${esc(m.n||'')}" autocomplete="off" maxlength="60" ${m.err?'aria-invalid="true"':''}>${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao projeto.</span>`:''}</div>
 <div class="field"><label for="pj-d">Para que serve (opcional)</label><input class="inp" id="pj-d" value="${esc(m.d||'')}" placeholder="ex.: Ovos, kits e encomendas da Páscoa"></div>
 <div class="grid2"><div class="field"><label for="pj-l">Responsável</label><select class="inp" id="pj-l">${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===(m.l||'p:Você')?'selected':''}>${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="pj-p">Prazo</label><input class="inp ${m.derr?'bad':''}" id="pj-p" inputmode="numeric" value="${esc(m.p||fData(plusDays(30)))}" ${m.derr?'aria-invalid="true"':''}>${m.derr?`<span class="err">${ic('circle-alert','s')}Essa data não existe. Use dia, mês e ano.</span>`:''}</div></div>
 <div class="field"><span class="lbl">Cor</span><div class="cl-dots" role="radiogroup" aria-label="Cor do projeto">${COLORS.map(([c,l],i)=>`<label style="--c:${c}" data-tip="${l}"><input type="radio" name="pj-c" value="${i}" ${i===(m.c??3)?'checked':''} aria-label="${l}"></label>`).join('')}</div></div>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pj-make">Criar projeto</button>`}};

/* ---------- Processos ---------- */
PAGES['tarefas-processos']=()=>{const x=X();
 return head('tarefas-processos')+`${ed()?`<button class="pr-teach" data-act="pr-iara">${face(IARA,44)}<span><b>Conte para a Iara como é feito</b><span>Ela monta os passos e diz quem faz cada um. Você só confere.</span></span>${ic('arrow-right')}</button>`:''}
 ${x.pr.length?`<div class="pr-grid">${x.pr.map(p=>{const c=COLORS[p.c][0],sh=p.steps.slice(0,p.steps.length===4?4:3);
  return `<article class="pr-card ${p.on?'':'off'}" style="--c:${c}" aria-label="${esc(p.n)}"><div class="pr-h"><div><h2>${esc(p.n)}</h2><span class="pr-trg">${ic(p.trg[0],'s')}${esc(p.trg[1])}</span></div><label class="pr-sw" data-tip="${p.on?'Ligado':'Desligado'}"><span class="switch"><input type="checkbox" data-act-change="pr-on" data-id="${p.id}" ${p.on?'checked':''} ${ed()?'':'disabled'} aria-label="Ligar o processo ${esc(p.n)}"><span></span></span></label></div>
  <ol class="pr-steps">${sh.map((s,i)=>`<li><span class="n num">${i+1}</span><span class="tx">${esc(s[0])}</span><span class="wh" data-tip="${esc(whoName(s[1]))}">${whoFace(s[1],22)}<span class="sr">${esc(whoName(s[1]))}</span></span></li>`).join('')}</ol>${p.steps.length>sh.length?`<span class="pr-more">e mais ${p.steps.length-sh.length} ${p.steps.length-sh.length===1?'passo':'passos'}</span>`:''}
  <div class="pr-ft"><span class="num">${p.runs?`Rodou ${p.runs} ${p.runs===1?'vez':'vezes'}`:'Ainda não rodou'}</span><button class="btn g sm" data-act="pr-open" data-id="${p.id}">Ver passos</button><button class="btn s sm" data-act="${p.on?'pr-run':'pr-off'}" data-id="${p.id}" ${p.on&&ed()?'':'aria-disabled="true"'}>${ic('play','s')}Rodar</button></div></article>`}).join('')}</div>`:`<div class="tk-0"><h2>Nenhum processo ainda</h2><p>Abrir a loja, fechar o caixa, dar boas-vindas: o que se repete todo dia pode rodar sozinho.</p>${ed()?`<div><button class="btn p" data-act="pr-new">${ic('plus','s')}Criar o primeiro processo</button></div>`:''}</div>`}`};
DRAWERS['pr']=d=>{const p=PR(d.id);if(!p)return null;const o=O(),opt=s=>[...o.members.map(m=>[`p:${m.n}`,m.n]),['a:iara','Iara'],...o.agents.map(a=>[`a:${a.id}`,a.name])].map(([v,l])=>`<option value="${esc(v)}" ${v===s[1].t+':'+s[1].id?'selected':''}>${esc(l)}</option>`).join('');return {t:p.n,icon:'workflow',b:`<div style="--c:${COLORS[p.c][0]}"><span class="pr-trg">${ic(p.trg[0],'s')}${esc(p.trg[1])}</span>
 <ol class="pr-ed">${p.steps.map((s,i)=>`<li><span class="n num">${i+1}</span><div><b>${esc(s[0])}</b>${ed()?`<label>${whoFace(s[1],20)}<span class="sr">Quem faz o passo ${i+1}</span><select data-act-change="pr-who" data-id="${p.id}" data-i="${i}">${opt(s)}</select>${ic('chevron-down','s')}</label>`:`<span class="small">${esc(whoName(s[1]))}</span>`}</div>${ed()&&p.steps.length>1?`<button class="iconbtn" data-act="pr-rm" data-id="${p.id}" data-i="${i}" aria-label="Tirar o passo ${i+1}" data-tip="Tirar">${ic('x','s')}</button>`:''}</li>`).join('')}</ol>
 ${ed()?`<form class="tk-cf" data-form="pr-step" data-id="${p.id}"><label class="sr" for="pr-s">Novo passo</label><input class="inp" id="pr-s" placeholder="Adicionar um passo" autocomplete="off"><button class="btn s" type="submit">Adicionar</button></form>`:''}
 <p class="small" style="margin-top:14px">No passo de uma pessoa, o processo espera ela terminar. No passo de um IAgente, segue sozinho.</p></div>`,
 f:`<a class="btn g" href="#tarefas-execucoes" data-act="closedrawer">Ver execuções</a><span style="flex:1"></span><button class="btn p" data-act="${p.on?'pr-run':'pr-off'}" data-id="${p.id}" ${p.on&&ed()?'':'aria-disabled="true"'}>${ic('play','s')}Rodar agora</button>`}};
MODALS['pr-new']=m=>({t:'Novo processo',b:`<div class="field"><label for="prn-n">Nome</label><input class="inp ${m.err?'bad':''}" id="prn-n" value="${esc(m.n||'')}" placeholder="ex.: Abrir a loja de manhã" autocomplete="off" maxlength="60">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome e pelo menos um passo.</span>`:''}</div>
 <div class="field"><label for="prn-t">Quando começa</label><select class="inp" id="prn-t"><option value="hand">Quando alguém pede</option><option value="clock" ${m.k==='clock'?'selected':''}>Todo dia num horário</option><option value="zap" ${m.k==='zap'?'selected':''}>Quando acontece algo (pedido, novo cliente)</option></select></div>
 <div class="field"><label for="prn-s">Passos, um por linha</label><textarea class="inp" id="prn-s" rows="4" placeholder="Ligar as luzes e o forno&#10;Conferir a vitrine&#10;Abrir o caixa">${esc(m.s||'')}</textarea></div>
 <p class="small">Depois de criar, escolha quem faz cada passo. Começa com a Iara em todos.</p>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pr-make">Criar processo</button>`});

/* ---------- Execuções: primeiro o que precisa de alguém, depois o diário ---------- */
const EST={ok:['circle-check','Concluída'],run:['loader-circle','Rodando'],need:['hand','Espera você'],wait:['clock','Espera'],err:['circle-x','Parou']};
const exTx=e=>{const p=PR(e.pid);if(e.st==='wait')return `Espera ${esc(whoName(SP(e)[e.at][1]).split(' ')[0])}`;return EST[e.st][1]};
const exSg=e=>{const n=SP(e).length;return `<span class="tk-sg" role="img" aria-label="${e.at} de ${n} passos">${[...Array(n)].map((_,i)=>`<i class="${i<e.at?'ok':i===e.at&&e.st!=='ok'?e.st:'todo'}"></i>`).join('')}</span>`};
const exRow=e=>{const p=PR(e.pid);return `<button class="ex-r s-${e.st}" data-act="ex-open" data-id="${e.id}" data-ex="${e.id}"><span class="ex-i" aria-hidden="true">${ic(EST[e.st][0],'s')}</span><span class="ex-n"><b>${esc(p.n)}</b><span>${e.by==='auto'?'Começou sozinho':'Você rodou'} às ${fHora(new Date(e.t))}${e.dur?`, levou ${e.dur}`:''}</span>${e.sb?`<span class="ex-sb">${esc(e.sb)}</span>`:''}</span><span class="ex-s">${exTx(e)}</span>${exSg(e)}</button>`};
const errRow=e=>{const p=PR(e.pid);return `<article class="pv-i ex-er" data-er="${e.id}" aria-label="${esc(p.n)}: parou"><span class="pv-f ex-ei" aria-hidden="true">${ic('circle-x')}</span><div class="pv-b"><p class="pv-m"><b>${esc(p.n)}</b><span>Passo ${e.at+1} de ${SP(e).length}</span><span class="pv-ag num">${rel(e.t)}</span></p><h3 class="pv-q">Parou em “${esc((SP(e)[e.at]||SP(e)[SP(e).length-1])[0])}”</h3><p class="pv-x">${esc(e.note||'O processo parou neste passo.')}${p.on?'':' Este processo está desligado.'}</p>${ed()?`<div class="pv-a"><button class="pv-bt p" data-act="ex-retry" data-id="${e.id}">${ic(p.on?'rotate-ccw':'play','s')}<span>${p.on?'Tentar de novo':'Ligar e tentar de novo'}</span></button><button class="pv-bt" data-act="ex-hide" data-id="${e.id}"><span>Deixar parado</span></button></div>`:''}</div></article>`};
const FL=[['todas','Todas'],['run','Rodando'],['ok','Concluídas'],['err','Pararam']];
const attHtml=()=>{const x=X(),it=window.PV?PV.items().filter(i=>i.src==='run'):[],er=x.ex.filter(e=>e.st==='err'&&!e.hid);return it.map(i=>PV.row(i)).join('')+er.map(errRow).join('')};
const lineHtml=()=>{const x=X(),n=x.ex.filter(e=>e.st==='need').length,r=x.ex.filter(e=>e.st==='run').length,er=x.ex.filter(e=>e.st==='err'&&!e.hid).length;return n||er?`<b>${n?`${n===1?'Um processo espera':nw(n)+' processos esperam'} você`:''}${n&&er?' e ':''}${er?`${n?(er===1?'um':nw(er).toLowerCase()):nw(er)} ${er===1?'parou':'pararam'} no caminho`:''}.</b> Os outros terminaram sozinhos.`:r?`<b>${r===1?'Um processo está':nw(r)+' processos estão'} rodando.</b>`:'<b>Tudo rodou sozinho.</b> Nada precisa de você.'};
function feed(){const x=X(),f=x.ef,L=x.ex.filter(e=>f==='todas'||e.st===f||(f==='run'&&e.st==='wait')).sort((a,b)=>b.t-a.t);if(!L.length)return `<p class="ex-0">${f==='run'?'Nada rodando agora.':f==='err'?'Nenhum processo parou.':'Nenhuma execução ainda. Rode um processo e ele aparece aqui.'}</p>`;
 const g=new Map();L.forEach(e=>{const n=dd(e.t,Date.now()),k=n===0?'Hoje':n===-1?'Ontem':fData(new Date(e.t)).slice(0,5);if(!g.has(k))g.set(k,[]);g.get(k).push(e)});
 return [...g].map(([k,l])=>`<section aria-label="${k}"><h3>${k}</h3>${l.map(exRow).join('')}</section>`).join('')}
PAGES['tarefas-execucoes']=()=>{const x=X();wake();
 return head('tarefas-execucoes')+(x.pr.length?`<p class="tk-line" id="ex-ln">${lineHtml()}</p><div class="pv-l ex-at" id="ex-at">${attHtml()}</div>
 <div class="ex-hd"><h2>Diário</h2><div class="chips" role="group" aria-label="Filtrar o diário">${FL.map(([k,l])=>`<button class="chip" data-act="ex-f" data-k="${k}" aria-pressed="${x.ef===k}">${l}</button>`).join('')}</div></div><div class="ex-l" id="ex-l">${feed()}</div>`:`<div class="tk-0"><h2>Nenhuma execução ainda</h2><p>Quando um processo rodar, cada passo dele aparece aqui.</p><div><a class="btn s" href="#tarefas-processos">Ver processos</a></div></div>`)};
DRAWERS['ex']=d=>{const e=EX(d.id);if(!e)return null;const p=PR(e.pid),sOf=i=>i<e.at||e.st==='ok'?'ok':i===e.at?e.st:'todo',IK={ok:'check',run:'loader-circle',need:'hand',wait:'clock',err:'circle-x',todo:''};
 return {t:p.n,icon:'activity',b:`<p class="ex-dh s-${e.st}"><span class="ex-i">${ic(EST[e.st][0],'s')}</span><b>${exTx(e)}</b><span class="num">${fData(new Date(e.t)).slice(0,5)} às ${fHora(new Date(e.t))}</span></p>${e.sb?`<p class="ex-dsb">${esc(e.sb)}</p>`:''}
 <div class="tk-ia ex-st"><ol>${SP(e).map((s,i)=>{const k=sOf(i);return `<li class="${k}"><span class="d" aria-hidden="true">${IK[k]?ic(IK[k],'s'):''}</span><div><b>${esc(s[0])}</b><p>${esc(whoName(s[1]))}${k==='ok'?', feito':k==='run'?', fazendo agora':k==='todo'?'':k==='wait'?', ainda não fez':''}</p>${k==='err'&&e.note?`<p class="say">${esc(e.note)}</p>`:''}${k==='need'?`<p class="say"><b>${esc(e.q||s[0])}</b>${esc(e.x||e.note||'Este passo espera você.')}</p>`:''}${!ed()?'':k==='need'?`<div class="pv-a"><button class="pv-bt p" data-act="ex-ok" data-id="${e.id}">${ic('check','s')}<span>${/aprovar/i.test(s[0])?'Aprovar':'Já fiz, seguir'}</span></button><button class="pv-bt" data-act="ex-stop" data-id="${e.id}"><span>${/aprovar/i.test(s[0])?'Recusar':'Parar aqui'}</span></button></div>`:k==='wait'?`<div class="pv-a"><button class="pv-bt" data-act="ex-ok" data-id="${e.id}"><span>Já foi feito, seguir</span></button></div>`:k==='err'?`${p.on?'':'<p class="say">Este processo está desligado.</p>'}<div class="pv-a"><button class="pv-bt p" data-act="ex-retry" data-id="${e.id}">${ic(p.on?'rotate-ccw':'play','s')}<span>${p.on?'Tentar de novo':'Ligar e tentar de novo'}</span></button></div>`:''}</div></li>`}).join('')}</ol></div><p class="small num" style="margin-top:14px">Código ${e.id}</p>`}};

/* rodar: anda passo a passo e muda só o que mudou na tela */
const TM=new Map(),key=e=>O().id+':'+e.id;
const halt=e=>{clearTimeout(TM.get(key(e)));TM.delete(key(e))};
function live(e){const n=tabN(),b=document.getElementById('tk-exn');if(b){b.textContent=n;b.hidden=!n}
 if(st.route==='tarefas-execucoes'){const l=document.getElementById('ex-ln');if(l)l.innerHTML=lineHtml();const r=document.querySelector(`#ex-l [data-ex="${e.id}"]`),f=X().ef;if(r&&f==='todas'){const t=document.createElement('div');t.innerHTML=exRow(e);const nn=t.firstElementChild;if(nn.innerHTML!==r.innerHTML){r.className=nn.className;r.innerHTML=nn.innerHTML;if(window.a11yFix)a11yFix(r)}}else{const w=document.getElementById('ex-l');if(w){w.innerHTML=feed();if(window.a11yFix)a11yFix(w)}}att()}
 if(st.drawer&&st.drawer.k==='ex'&&st.drawer.id===e.id){const b=document.querySelector('.drawer-b'),t=DRAWERS.ex(st.drawer);if(b){b.innerHTML=t.b;if(window.a11yFix)a11yFix(b)}}
 if(window.PV)PV.badge()}
/* em cima: entra o que passou a precisar de alguém, sai o que se resolveu; a linha com Desfazer fica */
const att=()=>setTimeout(attNow,0);
function attNow(){const w=document.getElementById('ex-at');if(!w)return;const t=document.createElement('div');t.innerHTML=attHtml();const K=e=>e.dataset.pv||e.dataset.er,nw_=new Map([...t.children].map(e=>[K(e),e]));[...w.children].forEach(e=>{const k=e.dataset.pvd||K(e);if(e.dataset.pvd)return;if(!nw_.has(k))e.remove();else nw_.delete(k)});nw_.forEach(e=>{const d=w.querySelector(`[data-pvd="${CSS.escape(e.dataset.pv||'')}"]`);d?d.replaceWith(e):w.appendChild(e);if(window.a11yFix)a11yFix(e)})}
/* a pergunta do passo: com o caso da rodada, ou com o que veio antes quando o processo é novo */
function ask(e,p,s){const ap=/^aprovar/i.test(s[0]),pv=SP(e)[e.at-1],me=s[1].id==='Você';if(!e.case&&me){const c=nextCase(p.id);if(c){e.case=c;e.sb=c.sb}}
 if(e.case&&me){e.q=e.case.q;e.x=e.case.x;return}
 const w=pv?(pv[1].id==='Você'?'Você fez':`${whoName(pv[1])} fez`)+` “${pv[0]}”.`:'';
 e.q=ap?(pv?`Aprovar o que ${pv[1].id==='Você'?'você':whoName(pv[1])} fez em “${pv[0]}”?`:`${s[0]} em “${p.n}”?`):`${s[0]}: já fez?`;e.x=`${ap&&pv?'':w+' '}Processo “${p.n}”, que ${e.by==='auto'?'começou sozinho':'você rodou'} às ${fHora(new Date(e.t))}.`.trim()}
function step(e,first){halt(e);const of=O().id,k=key(e),t0=e.t0||Date.now(),p=PR(e.pid);e.t0=t0;if(!e.sp)e.sp=structuredClone(p.steps);
 const wait=()=>{const s=SP(e)[e.at];if(s&&s[1].t==='p'){e.st=s[1].id==='Você'?'need':'wait';ask(e,p,s);e.dur='';return 1}if(!s){e.st='ok';e.dur=Math.max(1,Math.round((Date.now()-t0)/1000))+' s';p.runs++;return 1}return 0};
 const tick=()=>{TM.delete(k);e.at++;const s=wait();if(!s){e.st='run';TM.set(k,setTimeout(tick,1300))}if(st.office===of){live(e);if(s)toast(e.st==='ok'?`“${p.n}” terminou`:e.st==='need'?`“${p.n}” espera você`:`“${p.n}” espera ${whoName(SP(e)[e.at][1])}`)}};
 e.st='run';if(wait()){live(e);return}TM.set(k,setTimeout(tick,first||1300));live(e)}
/* a pessoa fez a parte dela: o processo segue */
const goOn=e=>{e.note='';e.q=e.x='';e.t0=Date.now();const p=PR(e.pid);e.at++;if(e.at>=SP(e).length){e.st='ok';e.dur='agora';p.runs++;live(e)}else step(e)};
const wake=()=>X().ex.forEach(e=>{if(e.st==='run'&&!TM.has(key(e)))step(e)});
const clone_=x=>structuredClone(x),back=(o,s)=>{Object.keys(o).forEach(k=>{if(!(k in s))delete o[k]});Object.assign(o,s)},soft=f=>(f.soft=1,f);
window.TKX2={X,PR,PJ,SP,up:upTx,go:goOn,halt,live,step};

const V=id=>document.getElementById(id);
Object.assign(A,{
 'pj-open'(el){openDrawer({k:'pj',id:el.dataset.id})},
 'pj-new'(){openModal({k:'pj-new'});focusSoon('#pj-n')},
 'pj-make'(){const m=st.modal;Object.assign(m,{n:V('pj-n').value.trim(),d:V('pj-d').value.trim(),l:V('pj-l').value,p:V('pj-p').value,c:+(document.querySelector('input[name=pj-c]:checked')||{value:3}).value});const due=parseD(m.p);m.err=!m.n;m.derr=!due;if(m.err||m.derr){render();focusSoon(m.err?'#pj-n':'#pj-p');return}
  const x=X(),[k,i]=m.l.split(/:(.+)/),p={id:'pj'+Date.now().toString(36),n:m.n,d:m.d||'Projeto novo.',c:m.c,i:0,lead:{t:k,id:i},due:+due,xd:0,xt:0,up:'Projeto criado agora. Adicione as primeiras tarefas.',tags:[]};
  x.pj.push(p);st.modal=null;openDrawer({k:'pj',id:p.id});toast(`Projeto “${p.n}” criado`,()=>{x.pj=x.pj.filter(z=>z!==p);st.drawer=null;render()})},
 'pj-del'(el){const x=X(),p=PJ(el.dataset.id),i=x.pj.indexOf(p);x.pj.splice(i,1);st.drawer=null;render();toast(`“${p.n}” foi para os arquivados`,()=>{x.pj.splice(i,0,p);render()})},
 'pj-task'(el){const p=PJ(el.dataset.id);st.drawer=null;openDrawer({k:'tk-new',pj:p.id});focusSoon('#tn-t')},
 'pr-open'(el){openDrawer({k:'pr',id:el.dataset.id})},
 'pr-iara'(){openIara('Quero montar um processo para ',{page:'Processos'})},
 'pr-off'(el){toast(ed()?`Ligue “${PR(el.dataset.id).n}” para poder rodar.`:LEI)},
 'pr-new'(){openModal({k:'pr-new'});focusSoon('#prn-n')},
 'pr-make'(){const m=st.modal;Object.assign(m,{n:V('prn-n').value.trim(),k:V('prn-t').value,s:V('prn-s').value});const S_=m.s.split('\n').map(z=>z.trim()).filter(Boolean);m.err=!m.n||!S_.length;if(m.err){render();focusSoon(m.n?'#prn-s':'#prn-n');return}
  const x=X(),p={id:'pr'+Date.now().toString(36),n:m.n,trg:[m.k,{hand:'Quando alguém pede',clock:'Todo dia às 8h',zap:'Quando chega um pedido novo'}[m.k]],c:x.pr.length%5,on:1,runs:0,steps:S_.map(z=>[z,G('iara')])};
  x.pr.unshift(p);st.modal=null;openDrawer({k:'pr',id:p.id});toast(`Processo “${p.n}” criado`,()=>{x.pr=x.pr.filter(z=>z!==p);st.drawer=null;render()})},
 'pr-rm'(el){const p=PR(el.dataset.id),i=+el.dataset.i,[s]=p.steps.splice(i,1);render();toast('Passo tirado',()=>{p.steps.splice(i,0,s);render()})},
 'pr-run'(el){const x=X(),p=PR(el.dataset.id);if(!p.on)return;if(!ed()){toast(LEI);return}const e={id:'E'+(x.k=(x.k||1100)+1),pid:p.id,t:Date.now(),st:'run',at:0,by:'p',dur:'',note:''};x.ex.unshift(e);x.ef='todas';st.drawer=null;step(e);if(st.route==='tarefas-execucoes')render();else go('tarefas-execucoes')},
 'ex-f'(el){X().ef=el.dataset.k;el.parentNode.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c===el)));const w=V('ex-l');w.innerHTML=feed();if(window.a11yFix)a11yFix(w)},
 'ex-open'(el){openDrawer({k:'ex',id:el.dataset.id})},
 'ex-ok'(el){const e=EX(el.dataset.id);if(e.st==='need'&&window.PV&&PV.resolve('e:'+e.id,'ok'))return;const s=clone_(e);goOn(e);toast('O processo seguiu',soft(()=>{halt(e);back(e,s);live(e)}))},
 'ex-stop'(el){const e=EX(el.dataset.id);if(window.PV&&/^aprovar/i.test((SP(e)[e.at]||[''])[0])&&PV.resolve('e:'+e.id,'nao'))return;const s=clone_(e);halt(e);e.st='err';e.hid=1;e.note='Você parou o processo aqui.';live(e);toast('Processo parado',soft(()=>{back(e,s);live(e)}))},
 'ex-hide'(el){const e=EX(el.dataset.id);e.hid=1;live(e);toast('Fica parado no diário',soft(()=>{e.hid=0;live(e)}))},
 'ex-retry'(el){const e=EX(el.dataset.id),p=PR(e.pid),s=clone_(e),on=p.on,go_=()=>{e.note='';e.hid=0;e.t=Date.now();e.t0=0;e.dur='';step(e,1600);const w=V('ex-l');if(w){/* rodada de agora vai para o alto do dia */w.innerHTML=feed();if(window.a11yFix)a11yFix(w)}};if(on){go_();return}
  p.on=1;go_();toast(`“${p.n}” ligado e rodando`,soft(()=>{halt(e);back(e,s);p.on=0;live(e)}))}
});
Object.assign(CHANGES,{
 'pr-on'(el){const p=PR(el.dataset.id);p.on=el.checked?1:0;render();toast(p.on?`“${p.n}” ligado`:`“${p.n}” desligado. Não roda mais sozinho.`,()=>{p.on=p.on?0:1;render()})},
 'pr-who'(el){const p=PR(el.dataset.id),s=p.steps[+el.dataset.i],o=s[1],[k,i]=el.value.split(/:(.+)/);s[1]={t:k,id:i};render();toast(`Passo ${+el.dataset.i+1} agora é com ${whoName(s[1])}`,()=>{s[1]=o;render()})}
});
Object.assign(FORMS,{'pr-step'(f){const p=PR(f.dataset.id),v=V('pr-s').value.trim();if(!v){focusSoon('#pr-s');return}p.steps.push([v,G('iara')]);render();focusSoon('#pr-s');toast('Passo adicionado',()=>{p.steps.pop();render()})}});
/* tarefa criada a partir do projeto entra nele */
const FC=FORMS['tk-create'];FORMS['tk-create']=f=>{const pj=st.drawer&&st.drawer.pj,n=FC(f);if(n)n.pj=pj||'';if(n&&pj&&st.route==='tarefas-projetos')render()};
/* a tela de Projetos fica em js/pages/projetos.js e usa estas peças */
window.PJX={X,PJ};
Object.assign(TITLES,{'tarefas-projetos':'Projetos','tarefas-processos':'Processos','tarefas-execucoes':'Execuções'});
SEARCH.push(()=>[...X().pj.map(p=>['tarefas-projetos',p.n,'folder-kanban','Projetos']),...X().pr.map(p=>['tarefas-processos',p.n,'workflow','Processos'])]);
})();
