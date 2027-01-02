/* Tarefas: quadro com arrastar, lista e linha do tempo por pessoa; tarefa com endereço próprio, editada no lugar,
   em que responder faz o trabalho andar de verdade. Estilos em css/dia-a-dia.css. Cobre D01, D02.
   Refs e decisões em ui-ux/pacotes/celular-inicio-tarefas/LEIA.md */
(()=>{
const COLS=[['afazer','A fazer'],['fazendo','Fazendo'],['voce','Precisa de você'],['revisao','Em revisão'],['feita','Concluída']];
const colN=k=>(COLS.find(c=>c[0]===k)||['',''])[1];
/* situação: cada uma tem um desenho próprio, para não depender só da cor */
const GL={afazer:'<circle cx="8" cy="8" r="6.2"/>',fazendo:'<circle cx="8" cy="8" r="6.2"/><path class="f" d="M8 4.4a3.6 3.6 0 0 1 0 7.2z"/>',voce:'<path class="f" d="M8 1.2a6.8 6.8 0 1 1 0 13.6A6.8 6.8 0 0 1 8 1.2z"/><path class="n" d="M8 4.6v4.2M8 11.4v.1"/>',revisao:'<circle cx="8" cy="8" r="6.2"/><path class="f" d="M8 4.4a3.6 3.6 0 1 1-3.6 3.6H8z"/>',feita:'<path class="f" d="M8 1.2a6.8 6.8 0 1 1 0 13.6A6.8 6.8 0 0 1 8 1.2z"/><path class="n" d="M5 8.3l2.1 2.1L11.2 6"/>'};
const gl=(k,l)=>`<svg class="tg tg-${k}" viewBox="0 0 16 16" ${l?`role="img" aria-label="${colN(k)}"`:'aria-hidden="true"'}>${GL[k]||GL.afazer}</svg>`;
const DAY=864e5,mid=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x},today=()=>mid(Date.now()),dDiff=(a,b)=>Math.round((mid(a)-mid(b))/DAY),pd=n=>fData(plusDays(n)),ms=n=>+plusDays(n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),art=a=>a&&a.pron==='ela'?'a':'o';

/* ---------- dados por escritório ---------- */
const P=n=>({t:'p',id:n}),G=id=>({t:'a',id});
const SEEDS={
 sabor:()=>[
  {id:'12',t:'Escolher fornecedor de embalagens de janeiro',c:'voce',who:G('gui'),d0:-6,d1:0,ask:-5,need:'Embalabem ou Caixa Forte? A Caixa Forte sai 8% mais barata, mas entrega em 10 dias.',needId:'n1',tags:['Compras'],pr:'alta',orig:'whats',desc:'Caixas e sacolas para o mês inteiro. O estoque atual dura até a segunda semana de janeiro.',
   steps:[['Pediu orçamento a dois fornecedores','Embalabem e Caixa Forte responderam por e-mail.','ok'],['Comparou preço e prazo','A Caixa Forte sai 8% mais barata e entrega em 10 dias. A Embalabem entrega em 4.','ok'],['Perguntou qual você prefere','A compra só anda com a sua escolha.','wait'],['Fazer o pedido','{pick:Pedido feito na|Pedido feito como você respondeu.}','todo'],['Avisar a data de entrega','A data foi para o grupo de Compras.','todo']]},
  {id:'13',t:'Revisar o texto da campanha de verão para empresas',c:'revisao',who:G('rita'),d0:-3,d1:1,ask:0,tags:['Marketing'],pr:'media',orig:'equipe',client:'',end:'revisao',desc:'Mensagem de WhatsApp para empresas que já compraram para eventos.',
   rvq:'O texto da campanha de verão pode sair?',rvx:'A Rita trocou 3 trechos para ficar no tom da marca.',
   rv:['Oi! Aqui é a Rita, da HeadOffice. O verão chegou e [[vossa empresa já pode efetuar pedidos de|a sua empresa já pode pedir]] salgados e doces gelados para eventos.','[[Solicite um orçamento sem compromisso.|Me diga a data e quantas pessoas vão, que eu monto o orçamento.]]','Pedidos com 5 dias de antecedência entram na agenda da cozinha. [[Aguardamos seu contato.|Quer que eu reserve um dia para vocês?]]'],
   rv2:['Oi! Aqui é a Rita, da HeadOffice. Já dá para pedir salgados e doces gelados para os eventos de verão da sua empresa.','Me diga a data e quantas pessoas vão. Eu monto o orçamento e reservo o dia na cozinha.'],
   steps:[['Leu o rascunho da campanha','Três parágrafos, escritos pela equipe.','ok'],['Comparou com o tom da marca','Trocou 3 trechos formais demais.','ok'],['Mandou para você aprovar','','ok']]},
  {id:'14',t:'Responder 3 orçamentos pedidos pelo site',c:'fazendo',who:G('rita'),d0:-1,d1:2,tags:['Vendas'],pr:'alta',orig:'site',client:'Café Aurora',
   steps:[['Leu os 3 pedidos','Dois para empresas e um para festa de escola.','ok'],['Respondeu ao Café Aurora','Orçamento enviado por e-mail.','ok'],['Montar os outros dois orçamentos','Enviados com validade de 7 dias.','run'],['Avisar quem respondeu','O retorno fica registrado no CRM.','todo']]},
  {id:'15',t:'Montar o relatório de leads de dezembro',c:'voce',who:G('luna'),d0:-4,d1:-1,ask:-1,need:'Sem acesso ao CRM. Dê o acesso de leitura para o relatório sair.',needId:'n2',pj:'',tags:['Vendas'],pr:'media',orig:'rotina',end:'revisao',desc:'De onde vieram os contatos do mês e quantos viraram cliente.',
   rvq:'O relatório de leads de dezembro está pronto. Envio para a equipe?',rvx:'A Luna usou só o CRM. Vai para Carla Mendes e Rafael Souza.',
   rvb:[['WhatsApp',31],['Site',16],['Indicação',9]],
   rv:['Em dezembro chegaram 56 contatos, e 14 viraram clientes.','A semana do dia 14 teve mais pedidos de orçamento para empresas.','Sugestão da Luna: responder os orçamentos no mesmo dia. Os contatos que esperaram mais de um dia quase não voltaram.'],
   steps:[['Separou o período do relatório','De 1 a 28 de dezembro.','ok'],['Tentou abrir o CRM','Parou aqui: falta o acesso de leitura.','err','Abriu o CRM, só leitura'],['Montar os números e o gráfico','Contatos por origem e por semana.','todo'],['Mandar para você aprovar','','todo']]},
  {id:'22',t:'Conferir as encomendas de sábado',c:'afazer',who:P('Você'),d0:-1,d1:1,tags:['Clientes'],pr:'media',orig:'equipe'},
  {id:'16',t:'Atualizar o cardápio de festas no site',c:'afazer',who:P('Paula Nunes'),d0:1,d1:6,tags:['Site'],pr:'baixa',orig:'site'},
  {id:'17',t:'Ligar para clientes com pedido acima de R$ 1.000',c:'afazer',who:P('Rafael Souza'),d0:2,d1:4,tags:['Vendas'],pr:'alta',orig:'equipe',client:'Restaurante Dona Lia'},
  {id:'20',t:'Organizar as fotos dos produtos na Biblioteca',c:'afazer',who:P('Paula Nunes'),d0:4,d1:9,tags:['Marketing'],pr:'baixa',orig:'equipe'},
  {id:'19',t:'Escrever o roteiro de boas-vindas para clientes novos',c:'fazendo',who:P('Marina Costa'),d0:-3,d1:2,tags:['Clientes'],pr:'media',orig:'whats',client:'Escola Pequeno Saber'},
  {id:'18',t:'Conferir o estoque de farinha para a semana',c:'feita',who:G('gui'),d0:-3,d1:-2,tags:['Compras'],pr:'baixa',orig:'rotina',steps:[['Conferiu o estoque na planilha','Farinha para 6 dias.','ok'],['Avisou a equipe','Mensagem no grupo de Compras.','ok']]},
  {id:'21',t:'Enviar o resumo da semana para a equipe',c:'feita',who:G('luna'),d0:-2,d1:-1,tags:['Equipe'],pr:'media',orig:'rotina',steps:[['Juntou o que aconteceu na semana','Conversas, encomendas e reclamações.','ok'],['Escreveu e enviou o resumo','Por e-mail, para 4 pessoas.','ok']]}],
 viva:()=>[
  {id:'12',t:'Remarcar as consultas de sábado',c:'voce',who:G('davi'),d0:-1,d1:0,ask:0,need:'A Dra. Lúcia não atende neste sábado. São 6 pacientes para avisar.',needId:'v1',tags:['Agenda'],pr:'alta',orig:'whats',
   steps:[['Viu que a agenda de sábado fechou','6 pacientes marcados.','ok'],['Perguntou se pode remarcar','Espera a sua resposta.','wait'],['Oferecer dois horários a cada paciente','Mensagem enviada aos 6.','todo'],['Atualizar a agenda','Horários confirmados na agenda da semana.','todo']]},
  {id:'13',t:'Confirmar as consultas de amanhã',c:'fazendo',who:G('clara'),d0:0,d1:0,tags:['Agenda'],pr:'alta',orig:'rotina',steps:[['Separou as consultas de amanhã','11 pacientes.','ok'],['Pedir a confirmação por WhatsApp','9 confirmaram, 2 ainda não responderam.','run'],['Avisar a recepção','A lista final foi para a Rosa.','todo']]},
  {id:'14',t:'Conferir a agenda da Dra. Lúcia para janeiro',c:'fazendo',who:P('Você'),d0:-1,d1:2,tags:['Agenda'],pr:'media',orig:'equipe'},
  {id:'15',t:'Atualizar a tabela de convênios',c:'afazer',who:P('Rosa Lima'),d0:1,d1:5,tags:['Recepção'],pr:'media',orig:'equipe'},
  {id:'16',t:'Treinar a equipe na ficha nova',c:'afazer',who:P('Marta Alves'),d0:3,d1:8,tags:['Equipe'],pr:'baixa',orig:'equipe'},
  {id:'17',t:'Avisar quem faltou ontem',c:'feita',who:G('davi'),d0:-1,d1:-1,tags:['Pacientes'],pr:'media',orig:'rotina',steps:[['Viu quem faltou','2 pacientes.','ok'],['Ofereceu um novo horário','1 já remarcou.','ok']]}],
 norte:()=>[
  {id:'12',t:'Fechar o briefing da marca Café Aurora',c:'fazendo',who:P('Lívia Ramos'),d0:-3,d1:1,tags:['Marca'],pr:'alta',orig:'equipe'},
  {id:'13',t:'Revisar a proposta da Livraria Norte',c:'afazer',who:P('Você'),d0:0,d1:2,tags:['Vendas'],pr:'media',orig:'equipe'},
  {id:'14',t:'Separar as fotos do portfólio novo',c:'afazer',who:P('Lívia Ramos'),d0:3,d1:9,tags:['Site'],pr:'baixa',orig:'equipe'},
  {id:'15',t:'Enviar a primeira versão da embalagem',c:'feita',who:P('Lívia Ramos'),d0:-5,d1:-2,tags:['Marca'],pr:'media',orig:'equipe'}]};
const stepOf=([t,s,st,ok])=>({t,s,st,...(ok?{ok}:{})});
const seedT=o=>({list:(SEEDS[o.id]?SEEDS[o.id]():[]).map(x=>{const {d0,d1,ask,steps,...r}=x;return {need:'',desc:'',client:'',cm:[],hist:null,...r,made:+mid(ms(Math.min(d0,-1)))+(8+(+x.id%7)*.13)*36e5,...(ask!==undefined?{asked:ask?+mid(plusDays(ask))+385e5:Date.now()-26e5}:{}),ini:pd(d0),due:pd(d1),...(steps?{steps:steps.map(stepOf)}:{})}}),
 view:'quadro',f:'todas',ag:'todos',q:'',done:true,more:false,fp:[],fo:[],fc:[],seq:40});
/* o Painel pode abrir antes e deixar só a lista vazia: completa o que falta */
const S=()=>{const s=store('tasks',seedT);if(!s.view)Object.assign(s,seedT(O()));return s};
const PRI={alta:['Alta','var(--danger-ink)','arrow-up'],media:['Média','var(--warn-ink)','chevron-up'],baixa:['Baixa','var(--t3)','chevron-down']};
const ORI=window.TK_ORI={ligacao:['Ligação','phone'],whats:['WhatsApp','message-circle'],site:['Chat do site','globe'],rotina:['Rotina automática','repeat'],iara:['Pedido à Iara','sparkles'],equipe:['Criada pela equipe','users']};
const nF=s=>s.fp.length+s.fo.length+s.fc.length+(s.ag!=='todos'?1:0)+(s.done?0:1);
const T=id=>S().list.find(x=>x.id===id);
const isA=t=>t.who.t==='a';
const whoName=w=>w.t==='a'?((AG(w.id)||{}).name||'IAgente'):w.id;
const whoFace=(w,s)=>w.t==='a'?face(AG(w.id)||IARA,s):w.id==='Você'?euAv(s,`font-size:${Math.max(9,Math.round(s*.4))}px`).replace('class="ini"','class="ini tk-me"'):face({name:w.id},s);
/* data só vale se existe no calendário: 45/13/2026 não passa */
const parseD=s=>{const m=/^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(s||'');if(!m)return null;const d=new Date(+m[3],m[2]-1,+m[1],12);return d.getDate()===+m[1]&&d.getMonth()===m[2]-1&&+m[3]>=2020&&+m[3]<=2099?d:null};
const late=t=>{const d=parseD(t.due);return !!d&&t.c!=='feita'&&d<today()};
/* espera a pessoa: a pergunta aberta e o que um IAgente terminou e mandou aprovar */
const needMe=t=>t.c==='voce'||(t.c==='revisao'&&isA(t));
const needN=()=>S().list.filter(needMe).length;
window.hoTaskNeed=needN;
/* prazo em palavras: quem lê entende sem fazer conta */
const WD=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const dueW=t=>{const d=parseD(t.due);if(!d)return 'Sem prazo';const n=dDiff(d,today());if(t.c==='feita')return t.due.slice(0,5);return n===0?'Hoje':n===1?'Amanhã':n<0?`Atrasada ${-n} ${n===-1?'dia':'dias'}`:n<6?cap(WD[d.getDay()]):t.due.slice(0,5)};
const dueH=(t,c)=>`<span class="tk-due num ${late(t)?'tk-late':''}">${late(t)?ic('clock','s'):''}${c?dueW(t).replace('Atrasada ',''):dueW(t)}</span>`;
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filtered(){const s=S(),q=norm(s.q.trim());return s.list.filter(t=>(s.done||t.c!=='feita')&&(s.f==='todas'||(s.f==='voce'&&needMe(t))||(s.f==='minhas'&&!isA(t))||(s.f==='ia'&&isA(t))||(s.f==='atrasadas'&&late(t)))&&(s.ag==='todos'||(isA(t)?'a:':'p:')+t.who.id===s.ag)&&(!s.fp.length||s.fp.includes(t.pr))&&(!s.fo.length||s.fo.includes(t.orig))&&(!s.fc.length||s.fc.includes(t.client||'—'))&&(norm(t.t).includes(q)||norm(t.client).includes(q)||norm(whoName(t.who)).includes(q)||('t-'+t.id)===q))}

/* ---------- passos do IAgente: andam sozinhos quando a pessoa responde ---------- */
function steps(t){if(!t.steps){const n={feita:4,revisao:4,fazendo:1}[t.c]||0;t.steps=[['Entender o pedido','','todo','Entendeu o pedido'],['Separar o que precisa','','todo','Separou o que precisa'],['Fazer a tarefa','','todo','Fez a tarefa'],['Avisar quando terminar','','todo','Avisou que terminou']].map(stepOf);t.steps.forEach((x,i)=>{if(i<n){x.st='ok';x.t=x.ok}});if(t.c==='fazendo')t.steps[1].st='run'}return t.steps}
window.tkSteps=steps;
const nOk=t=>steps(t).filter(x=>x.st==='ok').length;
const txS=(s,t)=>(s||'').replace(/\{pick:([^|]*)\|([^}]*)\}/,(_,a,b)=>t.pick?`${a} ${t.pick}.`:b);
/* quando começou de verdade: no dia do começo, de manhã; nunca antes de a tarefa existir nem depois de parar ou terminar */
const H=(d,h)=>+mid(d)+h*36e5;
function comeco(t){const i=parseD(t.ini)||new Date(t.made);return Math.max(t.made+6e4,Math.min(Math.max(H(i,isA(t)?8.2:9.1),t.made+(isA(t)?24e4:57e5)),t.asked?t.asked-36e5:Infinity,Date.now()-36e5))}
function hist(t){if(t.hist)return t.hist;const w=whoName(t.who);if(t.c!=='afazer')t.beg=t.beg||comeco(t);if(t.c==='feita')t.fim=t.fim||Math.max(+(parseD(t.due)||Date.now()),t.beg+36e5);t.hist=[[t.made,isA(t)?`${w} recebeu a tarefa.`:t.who.id==='Você'?'Você criou a tarefa.':`Tarefa criada para ${w}.`],...(['fazendo','voce','revisao','feita'].includes(t.c)?[[t.beg,`${w} começou.`]]:[]),...(t.c==='voce'?[[t.asked||Date.now()-26e5,`${w} parou e perguntou para você.`]]:[]),...(t.c==='revisao'?[[t.asked||Date.now()-26e5,`${w} terminou e mandou para você aprovar.`]]:[]),...(t.c==='feita'?[[t.fim,`${w} concluiu.`]]:[])];return t.hist}
/* mudou de situação: guarda quando começou e quando terminou */
const marcaC=(t,c,old)=>{if(c==='afazer'){delete t.beg;delete t.fim}else{if(!t.beg||old==='afazer')t.beg=Date.now();if(c==='feita')t.fim=Date.now();else delete t.fim}};
/* como está, em uma frase que qualquer pessoa entende: quando começou, quem está com ela e o que falta */
const haD=d=>{const n=dDiff(today(),mid(d));return n<=0?'hoje':n===1?'ontem':`há ${n} dias`},emD=d=>fData(new Date(d)).slice(0,5);
const quemA=t=>{const a=isA(t)&&(AG(t.who.id)||IARA);return a?`${a.pron==='ela'?'a':'o'} ${a.name}`:t.who.id==='Você'?'você':t.who.id};
const prazoF=t=>{const d=parseD(t.due);if(!d)return '';const n=dDiff(d,today());return n<0?`Está atrasada há ${-n} ${n===-1?'dia':'dias'}.`:`O prazo é ${n===0?'hoje':n===1?'amanhã':n<6?`${WD[d.getDay()]}, ${t.due.slice(0,5)}`:t.due.slice(0,5)}.`};
function agora(t){hist(t);const q=quemA(t),b=t.beg,vc=t.who.t==='p'&&t.who.id==='Você',n=b?dDiff(today(),mid(b)):0,co=n<2?`Começou ${haD(b)}`:`Começou em ${emD(b)}, ${haD(b)}`;
 if(t.c==='afazer')return `${vc?'Você ainda não começou':`${cap(q)} ainda não começou`}. ${prazoF(t)}`;
 if(t.c==='feita'){const f=t.fim||+new Date(t.hist[t.hist.length-1][0]),x=dDiff(mid(f),mid(b));return x===0?`Começou e terminou ${n<2?haD(b):`em ${emD(b)}`}.`:`Começou em ${emD(b)} e terminou ${dDiff(today(),mid(f))<2?haD(f):`em ${emD(f)}`}.`}
 if(t.c==='voce'){const w=t.asked?haD(t.asked):'hoje';return `${co}. Parou ${w} e espera a sua resposta.`}
 if(t.c==='revisao')return `${co}. ${isA(t)?`Ficou pronta ${haD(t.asked||Date.now())} e espera o seu ok.`:'Está pronta e espera aprovação.'}`;
 if(t.pz)return `${co}. Está parada até você decidir.`;
 if(isA(t)){const L=steps(t),i=L.findIndex(x=>x.st==='run');return `${co}. ${cap(q)} está no passo ${(i<0?nOk(t):i)+1>L.length?L.length:(i<0?nOk(t):i)+1} de ${L.length}.`}
 return vc?`Você começou ${n<2?haD(b):`em ${emD(b)}, ${haD(b)}`}.`:`${co}, com ${esc(q)}.`}
window.tkAgora=agora;
const log=(t,x)=>{hist(t).push([Date.now(),x])};
const TM=new Map(),kOf=t=>O().id+':'+t.id;
const stop=t=>{const k=kOf(t);clearTimeout(TM.get(k));TM.delete(k);t.live=0};
/* um passo por vez, com tempo para a pessoa ver acontecer; muda só as partes da tela que mudaram */
function run(t,first){stop(t);if(t.pz)return;/* parada na resposta escrita: só anda com um sim */const of=O().id,k=kOf(t);t.live=1;const L=()=>steps(t);
 const next=()=>{const n=L().find(x=>x.st==='todo');if(n){n.st='run';n.at=Date.now();sched(1900);return}
  t.live=0;TM.delete(k);t.c=t.end||'feita';marcaC(t,t.c);if(t.c==='revisao'){t.asked=Date.now();log(t,`${whoName(t.who)} terminou e mandou para você aprovar.`)}else log(t,`${whoName(t.who)} concluiu a tarefa.`);
  if(st.office===of){const v=st.route;if(v!=='tarefa-'+t.id)toast(t.c==='revisao'?`${whoName(t.who)} terminou. Falta você aprovar.`:`${whoName(t.who)} concluiu: ${t.t}`)}};
 const tick=()=>{const c=L().find(x=>x.st==='run');if(c){c.st='ok';c.s=txS(c.s,t);if(c.ok)c.t=c.ok}next();if(st.office===of)paint(1)};
 const sched=d=>TM.set(k,setTimeout(tick,d));
 if(!L().some(x=>x.st==='run'))next();else sched(first||1900)}
/* a pessoa respondeu: o passo parado fecha com a resposta dela e o próximo começa */
function advance(t,tx,o={}){const p=steps(t).find(x=>x.st==='wait'||x.st==='err');log(t,tx);t.need='';t.pick=o.pick||'';t.c='fazendo';if(p){p.st='ok';p.t=p.ok||p.t;p.s=tx}run(t)}
/* resposta escrita: quem perguntou entendeu e volta com isso. O trabalho fica em Fazendo, parado neste passo, até um sim num botão */
function pensa(t,v,nada,nd){stop(t);const L=steps(t),i=L.findIndex(x=>x.st==='wait'||x.st==='err'),p=L[i];log(t,`Você respondeu: “${v}”`);log(t,`${whoName(t.who)} entendeu e vai voltar com isso. ${nada}`);
 t.pz={need:t.need,s:p?p.s:'',st:p?p.st:'',nd:nd||null};t.need='';t.pick='';t.c='fazendo';if(p&&p.st==='wait'){p.st='ok';p.s=`Você respondeu: “${v}”`}
 L.splice(i<0?L.length:i+1,0,{t:'Voltar com o que você pediu',s:nada,st:'run',pz:1})}
/* a pessoa prefere decidir já: a pergunta volta como estava */
function despensa(t){const z=t.pz,o=O(),L=steps(t),i=L.findIndex(x=>x.pz),p=L[i-1];if(!z)return;L.splice(i,1);if(p&&z.st){p.st=z.st;p.s=z.s}t.need=z.need;t.c='voce';delete t.pz;if(z.nd&&!o.needs.some(n=>n.id===z.nd.id))o.needs.unshift(z.nd);log(t,'Você quis decidir agora. A pergunta voltou.')}
/* ---------- pedir mudança: o texto muda de verdade, com o que mudou marcado ---------- */
const limpo=s=>s.replace(/\[\[(.*?)\|(.*?)\]\]/g,(_,o,n)=>n).replace(/ {2,}/g,' ').trim();
/* compara frase por frase; a que mudou pouco é marcada por palavra, a que mudou muito aparece inteira: antes e depois */
function marca(a,b){const F=x=>(x.match(/[^.!?]+[.!?]*\s*/g)||(x?[x]:[])).map(z=>z.trim()).filter(Boolean),X=F(a),Y=F(b),o=[];let x=[],y=[];const n=X.length,m=Y.length,D=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=X[i]===Y[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
 const f=()=>{const p=x.join(' '),q=y.join(' ');if(p||q){const w=marcaP(p,q),c=w.replace(/\[\[.*?\]\]/g,' ').split(/\s+/).filter(Boolean).length;o.push(p&&q&&c>=.6*Math.max(p.split(' ').length,q.split(' ').length)?w:`[[${p}|${q}]]`)}x=[];y=[]};let i=0,j=0;
 while(i<n||j<m){if(i<n&&j<m&&X[i]===Y[j]){f();o.push(X[i]);i++;j++}else if(j<m&&(i>=n||D[i][j+1]>D[i+1][j]))y.push(Y[j++]);else x.push(X[i++])}f();return o.join(' ')}
/* palavra por palavra, marcado como [[antes|depois]] */
function marcaP(a,b){const A_=a?a.split(' '):[],B_=b?b.split(' '):[],n=A_.length,m=B_.length,D=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=A_[i]===B_[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
 const o=[];let i=0,j=0,x=[],y=[];const f=()=>{if(x.length||y.length)o.push(`[[${x.join(' ')}|${y.join(' ')}]]`);x=[];y=[]};while(i<n||j<m){if(i<n&&j<m&&A_[i]===B_[j]){f();o.push(A_[i]);i++;j++}else if(j<m&&(i>=n||D[i][j+1]>D[i+1][j])){y.push(B_[j++])}else x.push(A_[i++])}f();return o.join(' ')}
/* o que a pessoa escreve em Pedir mudança é um recado para o IAgente, nunca texto do cliente. Daqui só sai uma mudança
   com frase nossa, ou uma resposta curta. Nenhuma palavra do recado entra na mensagem. */
const JEITO=[['o orçamento',/orcament/,['Mande a data e o número de pessoas. O orçamento volta no mesmo dia.','Quer um orçamento? É só dizer a data e quantas pessoas vão.']],['o prazo',/antecedenc|cozinh|agenda/,['Peça com 5 dias de antecedência para garantir o seu dia.','Com 5 dias de antecedência, o seu dia está garantido.']],['a reserva',/reserv/,['Posso guardar um dia para vocês?','Qual dia eu guardo para vocês?']],['os produtos',/salgad|doces|gelad|verao|event/,['Os salgados e doces gelados já podem entrar no próximo evento da sua empresa.','Vai ter evento neste verão? A gente leva salgados e doces gelados.']]];
const VERBO='tira tire tirar remove remova remover retira retire corta corte cortar apaga apague exclui troca troque trocar muda mude mudar mudanca refaz refaca reescreve reescreva substitui corrige corrija arruma arrume ajusta ajuste encurta encurte resume resuma simplifica coloca coloque colocar inclui inclua acrescenta adiciona separe separa segura segure espera espere aguarda manda mande deixa deixe curto claro simples direto formal preco prazo'.split(' ');
/* um erro de dedo (letra trocada, faltando ou sobrando) não pode mudar o sentido do pedido */
const dedo=(a,b,sub)=>{if(a===b)return true;const n=a.length,m=b.length;if(Math.abs(n-m)>1)return false;let i=0;while(i<n&&i<m&&a[i]===b[i])i++;const r=(x,y)=>a.slice(i+x)===b.slice(i+y);return r(1,0)||r(0,1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&r(2,2))||(!!sub&&r(1,1))};
const FORA=/^(mud|troc|trech|part|fras|text|favor|deix|coloc|sobre|paragraf|quer|ficar|precis|fique|melhor|clar|simpl|diret|curt|menor|menos|resum|enxut|formal|tire|tira|retir|remov|cort|apag|pouco|muito|assim|agora|comec|final|dizer|diga|falar|fale|escrev|reescrev|separ|mensag|inform|profiss|pedido|empres|cliente|mais|gost|ainda|depois|primeir|manda|segur|esper)/;
const SEGURA=/\b(segur[ae]\w*|esper[ae]\w*|aguard\w+|paus[ae]\w*|pera|calma|depois (eu )?(vejo|te|falo|digo|olho|decido)|vou (falar|ver|pensar|confirmar|checar|perguntar|conversar|olhar)|deixa (quieto|para depois|pra depois|parado)|(nao|nunca) (\w+ )?(manda|mande|mandar|envia|envie|enviar|publica|publique|solta|solte|dispara|dispare|aprovo)|ainda nao|nao ainda)\b/;
const TIRA=/\b(tir[aeo]\w*|remov\w+|retir\w+|cort[ae]\w*|apag\w+|exclu\w+)\b/,MUDA=/\b(troc\w+|troqu\w+|mud\w+|refaz\w*|refac\w+|reescrev\w+|substitu\w+|corrig\w+|corrij\w+|arrum\w+|ajust\w+|encurt\w+|resum\w+|simplific\w+)\b/;
const QUAL=/\b(mais|menos|muito|bem) (curt|long|clar|simpl|diret|formal|inform|lev|alegr|anima|energi|profission|seri|objetiv|enxut|resumi)|\b(curto|enxuto|objetivo)\b/,POE=/\b(coloc\w+|coloqu\w+|inclu\w+|acrescent\w+|adicion\w+|bota|bote|poe|ponha|fala|fale|diz|diga|falta|faltou|separ[ae])\b/;
const RUIM=/\b(nao (gostei|curti|ficou bom|ta bom|esta bom)|ruim|horrivel|feio|pessimo|fraco|estranho|droga|merda|porcaria|bosta|lixo|odiei|detestei|credo|porra|caralho|idiota|burr[oa]|inutil)\b/,BOM=/\b(gostei|amei|adorei|lindo|otimo|perfeito|legal|top|show|excelente|maravilhoso|boa|bom|parabens|mandou bem)\b/;
/* acha a frase de que o recado fala */
function acheTrecho(L,W){const P=L.map(x=>x.match(/[^.!?]+[.!?]*\s*/g)||[x]);let b=null;W.forEach(w=>P.forEach((S,i)=>S.forEach((s,j)=>norm(s).split(/[^a-z0-9]+/).forEach(z=>{if(z.length<5)return;const k=w.length>5?Math.min(7,w.length-1):w.length;if((z.startsWith(w.slice(0,k))||dedo(w,z,w.length>7))&&(!b||w.length>b.n))b={i,j,n:w.length,z}}))));return b?{...b,P}:null}
/* entende o recado: {L,B,k} quando dá para mudar de verdade; {r} quando é para segurar, conversar ou perguntar de volta */
function entende(t,v){let f=' '+norm(v).replace(/[^a-z0-9]+/g,' ').trim()+' ';f=f.split(' ').map(w=>w.length>3&&!VERBO.includes(w)&&!/^(certa|corte|cortes|perto|muita|medo)$/.test(w)?VERBO.find(z=>z.length>3&&z.length>=w.length-(w.length>4)&&(w.length>4||z.length===4)&&dedo(w,z,0)&&z[0]===w[0])||w:w).join(' ');
 const old=(t.rv||[]).map(limpo).filter(Boolean),seg=SEGURA.test(f),sem=/\bsem (a|o|as|os|falar|essa|esse|parte)\b/.test(f),tira=TIRA.test(f)||sem,mexe=/\bnao (\w+ )?(tir|remov|cort|mud|troc|mex)\w*/.test(f),pede=!mexe&&(tira||MUDA.test(f)||QUAL.test(f)||POE.test(f)),ruim=RUIM.test(f);
 const W=f.split(' ').filter(w=>w.length>4&&!FORA.test(w)&&!VERBO.includes(w)),fim=seg?' Não mando nada antes do seu ok.':'';let L=old.slice(),B=t.rvb?t.rvb.map(x=>x.slice(0,2)):null,k='',vi=null;
 if(pede||(ruim&&!seg&&W.length)){if(!t.rv)return pede?{k:'',L:null,B:null}:{r:'Entendi que não ficou bom. O que eu mudo primeiro?'};
  if(B&&/\b(instagram|insta|redes?)\b/.test(f)&&!tira&&!B.some(x=>x[0]==='Instagram')){const s=B.find(x=>x[0]==='Site'),n=s?Math.max(1,Math.round(s[1]*.3)):3;if(s)s[1]-=n;B.push(['Instagram',n,1]);L.push(`Do Instagram vieram ${n} contatos. Antes, eles estavam somados com os do site.`);k='Os contatos do Instagram agora aparecem separados.'}
  if(B&&!k&&!tira&&/\b(anterior|novembro|compar\w+|mes passado)\b/.test(f)){const n=B.reduce((s,x)=>s+x[1],0);L.push(`No mês anterior foram ${n-8} contatos. Este mês teve 8 a mais.`);k='Entrou a comparação com o mês anterior.'}
  if(!k&&(vi=acheTrecho(L,W))){const S=vi.P[vi.i],s=S[vi.j].trim(),J=JEITO.find(x=>x[1].test(norm(s))&&x[1].test(vi.z)),nm=J?J[0]:'esse assunto';let n=null;
   if(tira)n='';else if(J){const o=J[2].filter(x=>norm(x)!==norm(s));n=/\bcurt|encurt|resum|enxut/.test(f)?o.sort((x,y)=>x.length-y.length)[0]:o[0]}
   if(n!==null){S[vi.j]=n?n+' ':'';L[vi.i]=S.join('').replace(/\s+/g,' ').trim();k=n?`Mudou o trecho sobre ${nm}.`:`Saiu o trecho sobre ${nm}.`}}
  if(!k&&!vi&&/\b(curt|encurt|resum|menor|enxut|objetiv)/.test(f)){if(t.rv2)L=t.rv2.map(limpo);else if(L.filter(Boolean).length>1){/* sai o parágrafo mais longo, nunca a abertura */const i=L.reduce((m,x,q)=>q&&x.length>(m?L[m].length:0)?q:m,0);L[i]=''}k='Ficou mais curto.'}
  if(!k&&!tira&&!B&&(POE.test(f)||/\b(com|quero|falta) (o )?(preco|prazo)/.test(f))){if(/\b(preco|valor|quanto custa|custa)\b/.test(f)&&!old.some(x=>/R\$/.test(x))){L.push('No atacado, o cento da coxinha sai por R$ 98.');k='Entrou o preço.'}else if(/\b(prazo|entrega)\b/.test(f)&&!old.some(x=>/A gente precisa/.test(x))){L.push('A gente precisa de 5 dias para preparar.');k='Entrou o prazo.'}}
  if(!k&&/\b(formal|serio|seria|profissional)\b/.test(f)&&!/menos formal/.test(f)){L=L.map(x=>x.replace(/^Oi!/,'Olá!').replace(/\bpra\b/g,'para').replace('Me diga','Informe').replace(/\bvocês\b/g,'a sua equipe'));k='Ficou mais formal.'}
  if(k&&(L.join('|')!==old.join('|')||(B&&B.some(x=>x[2]))))return {k:k+fim,L,B,old}}
 if(seg)return {r:'Combinado, não mando nada. O texto fica como está até você voltar.'};
 if(mexe)return {r:'Certo, não mexo em nada. O texto espera o seu ok.'};
 if(/^ (nao|nops|nem pensar|negativo|nunca)( nao)* $/.test(f))return {r:'Certo, não mando. Qual trecho você quer mudar?'};
 if(ruim)return {r:'Entendi que não ficou bom. Qual trecho eu mudo primeiro?'};
 if(vi)return {r:'Achei esse trecho. Você quer mais curto, mais direto ou sem ele?'};
 if(pede)return {r:POE.test(f)&&!tira&&!MUDA.test(f)?'Não achei onde colocar. Em qual frase isso entra?':'Não achei isso no texto. Qual frase eu mudo?'};
 if(BOM.test(f)&&!/\bnao\b/.test(f))return {r:'Que bom! Quando quiser, é só aprovar.'};
 return {r:'Não entendi o que mudar. Me diga qual trecho e como você quer.'}}
function reescreve(t,R){const N=Math.max(R.old.length,R.L.length);t.rv=[...Array(N)].map((_,i)=>marca(R.old[i]||'',R.L[i]||''));if(R.B)t.rvb=R.B;t.rv2=null;t.dif=1;return R.k}
function redo(t,v,R){R=R||entende(t,v);if(R.r)return;delete t.resp;t.end='revisao';t.steps=steps(t).filter(x=>!x.rd);t.steps.forEach(x=>x.st='ok');t.steps.push({t:'Mudar o que você pediu',s:`“${v}”`,st:'run',rd:1},{t:'Mandar de novo para você aprovar',s:'',st:'todo',rd:1});t.v=(t.v||1)+1;t.ask=v;const k=t.rv?reescreve(t,R):'';t.rvx=t.rv?`Versão ${t.v}. ${k} O que mudou está marcado.`:`Versão ${t.v}, com a mudança que você pediu.`;run(t,2600)}
/* conversa que ficou no meio (recarregou a página): continua de onde parou */
const wake=()=>S().list.forEach(t=>{if(t.live&&!TM.has(kOf(t)))run(t)});

/* ---------- pintar só o que mudou ---------- */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-rm');
const LAST=new WeakMap();
function reg(el,html){if(!el||LAST.get(el)===html)return false;const f=el.contains(document.activeElement)&&document.activeElement.dataset?.fk;el.innerHTML=html;LAST.set(el,html);if(window.a11yFix)a11yFix(el);if(f)el.querySelector(`[data-fk="${CSS.escape(f)}"]`)?.focus({preventScroll:true});return true}
const popOff=()=>{if(st.pop){st.pop=null;document.getElementById('pop')?.remove()}};
function rects(){const m=new Map();document.querySelectorAll('#tk-body [data-tk]').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)m.set(e.dataset.tk,r)});return m}
function flip(m){if(RM())return;document.querySelectorAll('#tk-body [data-tk]').forEach(e=>{const a=m.get(e.dataset.tk);if(!a)return;const b=e.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;if((Math.abs(x)>2||Math.abs(y)>2)&&b.top<innerHeight&&b.bottom>0)e.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:300,easing:'cubic-bezier(.32,.72,0,1)'})})}
function paint(mv){const r=st.route;
 if(r==='tarefas'){const b=document.getElementById('tk-body');if(!b){return}const s=S(),L=filtered();reg(document.getElementById('tk-chips'),chips(s));
  const m=mv?rects():null,bd=document.getElementById('tk-board');
  if(s.view==='quadro'&&bd&&L.length){const D=tkDense(s,L);COLS.forEach(([k])=>{const c=bd.querySelector(`[data-col="${k}"]`),box=c.querySelector('.tk-cards'),y=box.scrollTop,it=L.filter(t=>t.c===k);c.querySelector('h3 .num').textContent=it.length;if(reg(box,colBody(it,D.cp)))box.scrollTop=y})}
  else{const w=document.getElementById('tl-w'),x=w?[w.scrollLeft,w.scrollTop]:null;reg(b,body());const w2=document.getElementById('tl-w');if(x&&w2){w2.scrollLeft=x[0];w2.scrollTop=x[1]}if(window.hoFit)hoFit();fitT()}
  if(m)flip(m)}
 else if(r.startsWith('tarefa-')&&document.getElementById('tk-pg')){const t=T(r.slice(7));if(!t){render();return}const g=id=>document.getElementById(id);
  reg(g('tk-hd'),hdHtml(t));askPaint(t);reg(g('tk-tx'),txHtml(t));reg(g('tk-ia'),iaHtml(t));reg(g('tk-hi'),hiHtml(t));reg(g('tk-pp'),ppHtml(t));reg(g('tk-ds'),dsHtml(t))}
 else if(r==='tarefas-projetos'||r==='tarefas-processos')return}
/* a pergunta respondida ali vira uma linha com Desfazer: se ela já está na tela, fica como está */
function askPaint(t){const e=document.getElementById('tk-ask');if(!e||!window.PV)return;const h=askHtml(t),op=/data-pv="([^"]+)"/.exec(h),dn=/data-pvd="([^"]+)"/.exec(h),sel=op?`[data-pv="${CSS.escape(op[1])}"]`:dn?`[data-pvd="${CSS.escape(dn[1])}"]`:null;if(sel?e.querySelector(sel):!h&&!e.children.length)return;LAST.delete(e);reg(e,h)}
const askHtml=t=>window.PV&&PV.forTask?PV.forTask(t):'';

/* ---------- quadro ---------- */
const segs=t=>{const L=steps(t);return `<span class="tk-sg" role="img" aria-label="${nOk(t)} de ${L.length} passos">${L.map(x=>`<i class="${x.st}"></i>`).join('')}</span>`};
const mvB=t=>`<button type="button" class="iconbtn tk-mb" data-act="pop" data-pop="tk-mv" data-id="${t.id}" data-fk="m${t.id}" aria-label="Mover ou editar: ${esc(t.t)}" aria-haspopup="menu">${ic('ellipsis','s')}</button>`;
/* a primeira frase inteira: o ponto de Dra., Sr. ou 1.200 não termina a frase */
const frase1=x=>(/^(?:\b(?:Dra?|Sra?|Profa?|Av|Ex)\.|[^?.!]|\.(?=\d))+[?.!]?/.exec(String(x))||[x])[0];
const sayTx=t=>t.c==='voce'&&t.need?`<p class="tk-say">${esc(frase1(t.need))}</p>`:t.c==='revisao'&&isA(t)?`<p class="tk-say rv">Pronta para você aprovar</p>`:'';
const card=t=>`<article class="tk-card" data-tk="${t.id}" draggable="${can('responder')}"><a class="tk-go" draggable="false" href="#tarefa-${t.id}" data-fk="c${t.id}" aria-label="${esc(t.t)}. ${esc(whoName(t.who))}. ${dueW(t)}${t.pr==='alta'?'. Prioridade alta':''}" aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight"><b>${esc(t.t)}</b></a>${sayTx(t)}${isA(t)&&t.c==='fazendo'?segs(t):''}<div class="tk-meta"><span class="tk-who">${whoFace(t.who,22)}<span class="nm">${esc(whoName(t.who))}</span></span>${t.pr==='alta'&&t.c!=='feita'?`<span class="tk-pri" data-tip="Prioridade alta">${ic('arrow-up','s')}</span>`:''}${dueH(t)}</div>${mvB(t)}</article>`;
/* muitas tarefas: a partir de 40, cada cartão vira uma linha só */
const cardC=t=>`<article class="tk-card tk-cp" data-tk="${t.id}" draggable="${can('responder')}"><a class="tk-go" draggable="false" href="#tarefa-${t.id}" data-fk="c${t.id}" aria-label="${esc(t.t)}. ${esc(whoName(t.who))}. ${dueW(t)}"><b>${esc(t.t)}</b></a><span class="tk-meta"><span class="tk-who">${whoFace(t.who,18)}</span>${t.pr==='alta'?`<span class="tk-pri" data-tip="Prioridade alta">${ic('arrow-up','s')}</span>`:''}${dueH(t,1)}</span>${mvB(t)}</article>`;
const TK_MANY=40,EMP={afazer:'Nada na fila.',fazendo:'Ninguém trabalhando agora.',voce:'Nenhuma pergunta aberta.',revisao:'Nada para aprovar.',feita:'Nenhuma ainda.'};
const colBody=(it,cp)=>it.map(cp?cardC:card).join('');
function tkDense(s,L){const many=L.length>TK_MANY,d=s.dens||'auto',cp=d==='compacto'||(d==='auto'&&many),dm=s.list.some(t=>t.demo);
 const bar=many||d!=='auto'||dm?`<div class="tk-dn" role="status"><span><b class="num">${L.length} tarefas</b> ${cp?'uma por linha, para caber mais':'em cartões completos'}</span><button class="tk-lk" data-act="tk-dens" data-v="${cp?'completo':(many?'auto':'compacto')}">${cp?'Ver cartões completos':'Uma por linha'}</button>${dm?`<button class="tk-lk" data-act="tk-demo">Tirar as de exemplo</button>`:''}</div>`:'';
 return {cp,bar}}
const boardHtml=(s,L)=>{const D=tkDense(s,L);return D.bar+`<div class="tk-bwrap${D.cp?' tk-compact':''}"><div class="tk-board${L.length<s.list.length?' fl':''}" id="tk-board">${COLS.map(([k,l])=>{const it=L.filter(t=>t.c===k);return `<section class="tk-col" data-col="${k}" aria-label="${l}"><h3>${gl(k)}<span>${l}</span><span class="num">${it.length}</span></h3><div class="tk-cards" data-e="${EMP[k]}">${colBody(it,D.cp)}</div>${k==='afazer'?`<button class="tk-add" data-act="tk-new">${ic('plus','s')}Nova tarefa</button>`:''}</section>`}).join('')}</div></div>`};

/* ---------- lista: por situação, com o que espera a pessoa em cima ---------- */
const LO=['voce','revisao','fazendo','afazer','feita'];
const listHtml=L=>`<div class="tk-ls">${LO.map(k=>{const it=L.filter(t=>t.c===k).sort((a,b)=>(parseD(a.due)||0)-(parseD(b.due)||0));return it.length?`<section aria-label="${colN(k)}"><h3>${gl(k)}<span>${colN(k)}</span><span class="num">${it.length}</span></h3><ul>${it.map(t=>`<li class="tk-lr" data-tk="${t.id}"><a href="#tarefa-${t.id}" data-fk="c${t.id}"><span class="t"><b>${esc(t.t)}</b>${t.client?`<span>${esc(t.client)}</span>`:''}${sayTx(t).replace(/^<p/,'<em').replace(/p>$/,'em>')}</span><span class="w">${whoFace(t.who,22)}<span>${esc(whoName(t.who))}</span></span><span class="p">${t.pr==='alta'&&k!=='feita'?`${ic('arrow-up','s')}Alta`:''}</span>${dueH(t)}</a>${mvB(t)}</li>`).join('')}</ul></section>`:''}).join('')}</div>`;

/* ---------- linha do tempo: uma faixa por pessoa, uma barra por tarefa; puxar a ponta muda o prazo ---------- */
const D0=-5,ND=22;/* de 5 dias atrás até 16 à frente */
const mob=()=>matchMedia('(max-width:767px)').matches;
function lanes(L){const m=new Map();L.forEach(t=>{const k=t.who.t+':'+t.who.id;if(!m.has(k))m.set(k,{w:t.who,l:[]});m.get(k).l.push(t)});return [...m.values()].sort((a,b)=>(a.w.id==='Você'?-1:b.w.id==='Você'?1:0)||(a.w.t===b.w.t?0:a.w.t==='a'?-1:1)||b.l.filter(late).length-a.l.filter(late).length)}
const span=t=>{const e=dDiff(parseD(t.due)||today(),today()),s=Math.min(e,dDiff(parseD(t.ini)||new Date(t.made),today()));return [s,e]};
function tlHtml(L){if(mob())return agHtml(L);const cw=st.tlW||56,x=d=>(d-D0)*cw,tx=x(0),s=S();
 const hd=[...Array(ND)].map((_,i)=>{const d=plusDays(i+D0),w=d.getDay(),n=i+D0;return `<span class="${n===0?'td':''} ${w===0||w===6?'we':''}" style="left:${i*cw}px;width:${cw}px"><i>${WD[w].slice(0,3)}</i><b class="num">${d.getDate()}</b></span>`}).join('');
 const wk=[...Array(ND)].map((_,i)=>{const w=plusDays(i+D0).getDay();return w===6?`<i class="we" style="left:${i*cw}px;width:${cw*(i===ND-1?1:2)}px"></i>`:i===0&&w===0?`<i class="we" style="left:0;width:${cw}px"></i>`:''}).join('');
 const ln=lanes(L).map((g,gi)=>{const rows=[];const it=g.l.map(t=>{const [a,b]=span(t);return {t,a,b}}).filter(z=>(late(z.t)||z.b>=D0)&&z.a<D0+ND).sort((p,q)=>p.a-q.a||p.b-q.b);
  it.forEach(z=>{const a=Math.max(z.a,D0),b=Math.min(z.b,D0+ND-1),w=(b-a+1)*cw-6,tw=z.t.t.length*6.5+42,L_=late(z.t),end=L_?tx+cw*.5:x(b+1);z.x=x(a)+3;z.w=Math.max(w,cw-6);z.out=tw>z.w;const lab=z.out?(L_?Math.max(end,z.x+z.w):z.x+z.w)+tw-28+(L_?112:0):L_?end+104:z.x+z.w;z.tail=L_?[z.x+z.w,end-(z.x+z.w)]:null;let r=rows.findIndex(q=>q<=z.x);if(r<0){r=rows.length;rows.push(0)}rows[r]=lab+8;z.r=r});
  const max=6,op=(s.tlo||{})[g.w.t+g.w.id],n=op?rows.length:Math.min(rows.length,max),hid=it.filter(z=>z.r>=n).length;
  return `<div class="tl-r" style="height:${n*42+18+(hid||op&&rows.length>max?30:0)}px"><div class="tl-n">${whoFace(g.w,28)}<span><b>${esc(whoName(g.w))}</b><span>${g.l.filter(t=>t.c!=='feita').length||'nada'} em aberto</span></span></div><div class="tl-g">${it.filter(z=>z.r<n).map(z=>{const t=z.t,p=dueW(t);return `<div class="tl-b c-${t.c} ${late(t)?'lt':''} ${z.out?'out':''} ${z.b>D0+ND-1?'cut':''}" data-tk="${t.id}" style="left:${z.x}px;width:${z.w}px;top:${z.r*42+9}px"><a href="#tarefa-${t.id}" data-fk="c${t.id}" data-tl="${t.id}" aria-label="${esc(t.t)}. ${colN(t.c)}. Prazo ${t.due}. Setas para os lados mudam o prazo." style="${z.out?'':'width:100%'}">${gl(t.c)}<span ${z.out?`style="margin-left:${z.w-34+(z.tail?Math.max(0,z.tail[1]):0)+8}px"`:''}>${esc(t.t)}${z.out&&late(t)?`<em>${p}</em>`:''}</span></a>${z.tail&&z.tail[1]>0?`<i class="tail" style="left:${z.w}px;width:${z.tail[1]}px"></i>`:''}${late(t)&&!z.out?`<em style="left:${z.w+(z.tail?Math.max(0,z.tail[1]):0)+8}px">${p}</em>`:''}${can('responder')&&t.c!=='feita'&&z.b<=D0+ND-1?`<span class="tl-h" data-h="${t.id}" aria-hidden="true"></span>`:''}</div>`}).join('')}${hid||op&&rows.length>max?`<button class="tk-lk tl-m" data-act="tl-more" data-k="${esc(g.w.t+g.w.id)}" style="left:${tx}px">${op?'Mostrar menos':`Mais ${hid} ${hid===1?'tarefa':'tarefas'}`}</button>`:''}</div></div>`}).join('');
 return `<div class="tl-w" id="tl-w" tabindex="-1"><div class="tl" style="--cw:${cw}px;width:${ND*cw+190}px"><div class="tl-hd"><span class="tl-c"></span><div class="tl-g">${hd}</div></div><div class="tl-bg" aria-hidden="true">${wk}<i class="now" style="left:${tx+cw/2}px"></i></div>${ln}</div></div><p class="tl-ft">${ic('grip-vertical','s')}Puxe a ponta da barra para mudar o prazo.</p>`}
/* no celular, a linha do tempo vira uma agenda: o que atrasou, hoje, amanhã e adiante */
function agHtml(L){const B=[['Atrasadas',t=>late(t)],['Hoje',(t,n)=>n===0],['Amanhã',(t,n)=>n===1],['Nos próximos 7 dias',(t,n)=>n>1&&n<=7],['Depois',(t,n)=>n>7],['Concluídas',t=>t.c==='feita']],put=B.map(()=>[]);
 L.forEach(t=>{const n=dDiff(parseD(t.due)||today(),today());if(t.c==='feita'){put[5].push(t);return}const i=B.findIndex(b=>b[1](t,n));put[i<0?4:i].push(t)});
 return `<div class="tk-ag">${B.map(([l],i)=>put[i].length?`<section aria-label="${l}"><h3 class="${i===0?'lt':''}">${i===0?ic('clock','s'):''}<span>${l}</span><span class="num">${put[i].length}</span></h3><ul>${put[i].sort((a,b)=>(parseD(a.due)||0)-(parseD(b.due)||0)).map(t=>`<li data-tk="${t.id}"><a href="#tarefa-${t.id}" data-fk="c${t.id}">${gl(t.c,1)}<span class="t"><b>${esc(t.t)}</b><span>${esc(whoName(t.who))}${i===0||i===3||i===4?` · <span class="num">${i===3?dueW(t):t.due.slice(0,5)}</span>`:''}</span></span>${whoFace(t.who,26)}</a>${mvB(t)}</li>`).join('')}</ul></section>`:'').join('')}</div>`}
function fitT(){const w=document.getElementById('tl-w');if(!w)return;const r=w.getBoundingClientRect(),f=w.closest('.frame'),pb=f?parseFloat(getComputedStyle(w.closest('.content')).paddingBottom)||0:0;w.style.maxHeight=Math.max(280,(f?f.getBoundingClientRect().bottom+(f.scrollTop||0):innerHeight)-r.top-40-pb)+'px';const nw=Math.max(48,Math.floor((w.clientWidth-190)/ND));if(nw!==(st.tlW||56)){st.tlW=nw;const b=document.getElementById('tk-body');LAST.delete(b);reg(b,body());fitT();return}}
addEventListener('resize',()=>{if(st.route==='tarefas'&&S().view==='tempo'){const b=document.getElementById('tk-body');if(!b)return;if(!!document.getElementById('tl-w')===mob())reg(b,body());fitT()}});

/* ---------- página ---------- */
const chips=s=>{const n=needN(),nl=s.list.filter(late).length;return [['todas','Todas'],['voce','Precisam de você',n],['minhas','Da equipe'],['ia','Dos IAgentes'],['atrasadas','Atrasadas',nl]].map(([k,l,c])=>`<button class="chip" aria-pressed="${s.f===k}" data-act="tk-f" data-v="${k}" data-fk="f${k}">${l}${c?`<span class="num">${c}</span>`:''}</button>`).join('')};
function body(){const s=S(),L=filtered();
 if(!s.list.length)return `<div class="tk-0">${whoFace(G('iara'),56)}<h2>Nenhuma tarefa ainda</h2><p>Escreva a primeira ou conte para a Iara o que precisa ser feito. Ela monta e passa para a pessoa certa.</p><div><button class="btn p" data-act="tk-new">${ic('plus','s')}Criar a primeira</button><button class="btn s" data-act="tk-iara">Pedir à Iara</button></div></div>`;
 if(!L.length)return `<div class="tk-0"><h2>${s.q.trim()?`Nada com “${esc(s.q.trim())}”`:s.f==='voce'?'Nada espera você':s.f==='atrasadas'?'Nenhuma tarefa atrasada':'Nada com esses filtros'}</h2><p>${s.f==='voce'||s.f==='atrasadas'?'Está tudo em dia por aqui.':'Tire um filtro ou procure com outra palavra.'}</p><div><button class="btn s" data-act="tk-clear">Ver todas as tarefas</button></div></div>`;
 return s.view==='lista'?listHtml(L):s.view==='tempo'?tlHtml(L):boardHtml(s,L)}
PAGES.tarefas=()=>{const s=S(),o=O();wake();queueMicrotask(fitT);requestAnimationFrame(()=>{fitT()});
 return phx({k:'tarefas',icon:'list-checks',title:'Tarefas',tabs:window.tkTabs?tkTabs('tarefas'):'',desc:'O que a equipe e os IAgentes estão fazendo, e o que espera por você.',acts:`<button class="btn s tk-iara" data-act="tk-iara" aria-label="Pedir à Iara">${ic('sparkles','s')}<span class="lb">Pedir à Iara</span></button><button class="btn p" data-act="tk-new">${ic('plus','s')}Nova tarefa</button>`})
 +`<div class="row phx-tools" style="gap:10px;margin-bottom:16px"><div class="seg" role="group" aria-label="Forma de ver">${[['quadro','Quadro','kanban'],['lista','Lista','list'],['tempo',mob()?'Agenda':'Linha do tempo','chart-gantt']].map(([k,l,i])=>`<button aria-pressed="${s.view===k}" data-act="tk-view" data-v="${k}" aria-label="${l}">${ic(i,'s')}<span class="lb">${l}</span></button>`).join('')}</div>
 <div class="chips" id="tk-chips">${chips(s)}</div>
 <div class="search tk-search" style="flex:1;min-width:160px">${ic('search','s')}<input class="inp" id="tk-q" placeholder="Buscar tarefa" value="${esc(s.q)}" data-act-input="tk-q" aria-label="Buscar tarefa" autocomplete="off"></div>
 <button class="btn s tk-fbtn" id="tk-fb" data-act="tk-fpanel" aria-expanded="${!!s.fopen}" aria-label="Filtros${nF(s)?', '+nF(s)+' ligados':''}">${fbTx(s)}</button></div><div id="tk-fw">${tkFPanel(s,o)}</div><div id="tk-body">${body()}</div><p class="sr" id="tk-live" aria-live="polite"></p>`};

/* quem pode ser responsável: a pessoa, a equipe, os IAgentes e quem já tem tarefa aqui */
const donos=s=>{const L=[...O().members.filter(m=>m.r!=='leitor'||m.n==='Você').sort((a,b)=>(b.n==='Você')-(a.n==='Você')).map(m=>({t:'p',id:m.n})),...O().agents.map(a=>({t:'a',id:a.id}))];s.list.forEach(t=>{if(!L.some(w=>w.t===t.who.t&&w.id===t.who.id))L.push(t.who)});return L.map(w=>[w.t+':'+w.id,whoName(w),whoFace(w,18)])};
/* filtros: prioridade, origem, cliente, responsável e concluídas */
function tkFPanel(s,o,nv){const cls=[...new Set(s.list.map(t=>t.client||'—'))].sort((a,b)=>a==='—'?1:b==='—'?-1:a.localeCompare(b));
 const grp=(k,l,arr)=>`<div class="tk-fg"><span class="tk-fl">${l}</span><div class="tk-fc">${arr.map(([v,t,i,c])=>`<button class="chip" aria-pressed="${(s[k]||[]).includes(v)}" data-act="tk-fx" data-k="${k}" data-v="${esc(v)}" data-fk="x${k}${esc(v)}">${i?`<span style="color:${c||'inherit'};display:inline-flex">${ic(i,'s')}</span>`:''}${esc(t)}</button>`).join('')}</div></div>`;
 const act=[...s.fp.map(v=>['fp',v,'Prioridade '+PRI[v][0].toLowerCase()]),...s.fo.map(v=>['fo',v,ORI[v][0]]),...s.fc.map(v=>['fc',v,v==='—'?'Sem cliente':v]),...(s.ag!=='todos'?[['ag',s.ag,s.ag.startsWith('a:')?(AG(s.ag.slice(2))||{}).name||'IAgente':s.ag.slice(2)]]:[]),...(s.done?[]:[['done','','Sem concluídas']])];
 const row=act.length&&!s.fopen?`<div class="tk-act" aria-label="Filtros ativos">${act.map(([k,v,l])=>`<button class="chip on" data-act="tk-fx" data-k="${k}" data-v="${esc(v)}" data-fk="r${k}${esc(v)}" aria-label="Tirar o filtro ${esc(l)}">${esc(l)}${ic('x','s')}</button>`).join('')}<button class="btn g sm" data-act="tk-clear">Limpar tudo</button></div>`:'';
 if(!s.fopen)return row;
 return `<div class="tk-fp${nv?' nv':''}" role="region" aria-label="Filtros das tarefas">
  ${grp('fp','Prioridade',Object.entries(PRI).map(([k,[l,c,i]])=>[k,l,i,c]))}
  ${grp('fo','De onde veio',Object.entries(ORI).map(([k,[l,i]])=>[k,l,i]))}
  ${grp('fc','Cliente',cls.map(c=>[c,c==='—'?'Sem cliente':c]))}
  <div class="tk-fg"><span class="tk-fl">Responsável</span><div class="tk-fc"><button class="chip" aria-pressed="${s.ag==='todos'}" data-act="tk-agx" data-v="todos" data-fk="agtodos">Todos</button>${donos(s).map(([v,n,f])=>`<button class="chip tk-fo" aria-pressed="${s.ag===v}" data-act="tk-agx" data-v="${esc(v)}" data-fk="ag${esc(v)}">${f}${esc(n)}</button>`).join('')}</div></div>
  <div class="tk-fg"><span class="tk-fl">Concluídas</span><div class="tk-fc"><label class="row small" style="gap:8px"><span class="switch"><input type="checkbox" data-act-change="tk-done" data-fk="done" ${s.done?'checked':''}><span></span></span>Mostrar as concluídas</label></div></div>
  <div class="tk-ff"><span class="small num" id="tk-fq">${fqTx(s)}</span><button class="btn g" data-act="tk-clear" data-fk="clr" ${temF(s)?'':'disabled'}>Limpar tudo</button><button class="btn s" data-act="tk-fpanel">Pronto</button></div></div>`}
const temF=s=>!!(nF(s)||s.q.trim()||s.f!=='todas');
const fqTx=s=>`${filtered().length} de ${s.list.length} tarefas`;
/* escolher um filtro muda só os filtros e o miolo: nada pisca, a página não rola e o foco fica onde estava */
const fbTx=s=>`${ic('list-filter','s')}<span class="lb">Filtros</span>${nF(s)?`<span class="tk-fn num">${nF(s)}</span>`:''}`;
function fPaint(nv){const w=V('tk-fw');if(!w){render();return}const s=S(),k=document.activeElement?.dataset?.fk||'',inR=w.contains(document.activeElement),b=V('tk-fb'),q=V('tk-q');
 LAST.delete(w);reg(w,tkFPanel(s,O(),nv));b.innerHTML=fbTx(s);b.setAttribute('aria-expanded',!!s.fopen);b.setAttribute('aria-label','Filtros'+(nF(s)?', '+nF(s)+' ligados':''));if(q&&q.value!==s.q)q.value=s.q;refilter();
 V('tk-live').textContent=fqTx(s);window.avisoLugar?.();if(inR&&!w.contains(document.activeElement)&&document.activeElement!==b)(k[0]==='r'&&w.querySelector('.tk-act .chip')||b).focus({preventScroll:true})}
window.tkFPanel=tkFPanel;

/* ---------- a tarefa ---------- */
/* um próximo passo só, conforme a situação */
function nextB(t){if(!can('responder'))return '';const b=(k,l,i,p)=>`<button class="btn ${p?'p':'s'}" data-act="tk-next" data-id="${t.id}" data-k="${k}" data-fk="nx">${ic(i,'s')}${l}</button>`;
 if(isA(t)){const a=AG(t.who.id)||IARA;return t.c==='afazer'&&['noar','precisa','erro',undefined].includes(a.status)?b('fazendo','Começar agora','play',1):t.c==='feita'?b('afazer','Reabrir','rotate-ccw'):''}
 return t.c==='afazer'?b('fazendo','Começar','play',1):t.c==='feita'?b('afazer','Reabrir','rotate-ccw'):b('feita','Concluir','check',1)}
const hdHtml=t=>{const ed=can('responder');return `<div class="tk-hl"><h1 ${ed?`class="tk-ed"`:''}>${st.tkEd==='t'?`<form data-form="tk-ttl" data-id="${t.id}"><label class="sr" for="tk-ti">Título da tarefa</label><textarea class="tk-ti" id="tk-ti" rows="1" maxlength="120">${esc(t.t)}</textarea></form>`:ed?`<button type="button" data-act="tk-ed" data-k="t" data-fk="tt" aria-label="Editar o título: ${esc(t.t)}">${esc(t.t)}<span aria-hidden="true">${ic('pencil','s')}</span></button>`:esc(t.t)}</h1><p class="tk-now">${agora(t)}</p></div><div class="tk-ha">${nextB(t)}<button class="iconbtn" data-act="tk-copy" data-id="${t.id}" aria-label="Copiar link" data-tip="Copiar link">${ic('link','s')}</button><button class="iconbtn" data-act="pop" data-pop="tk-more" data-id="${t.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis','s')}</button></div>`};
/* o texto que espera aprovação, com o que mudou marcado */
const txHtml=t=>{if(!t.rv||!['revisao','feita'].includes(t.c))return '';const mk=t.rv.some(p=>p.includes('[[')),on=mk&&t.dif!==0&&t.c==='revisao',a=AG(t.who.id)||IARA;
 const p=s=>esc(s).replace(/\[\[(.*?)\|(.*?)\]\]/g,(_,o,n)=>on?`${o?`<del>${o}</del>`:''}${o&&n?' ':''}${n?`<ins>${n}</ins>`:''}`:n);
 return `<section class="tk-doc" aria-label="Texto para aprovar"><header>${face(a,24)}<b>${t.v>1?`Versão ${t.v}`:`O que ${art(a)} ${esc(a.name)} escreveu`}</b>${mk&&t.c==='revisao'?`<button class="tk-lk" data-act="tk-dif" data-id="${t.id}" aria-pressed="${on}" data-fk="df">${on?'Ver como vai ficar':'Ver o que mudou'}</button>`:''}</header>${t.rvb?`<ul class="tk-br" aria-label="Contatos por origem">${t.rvb.map(([l,n,nv])=>`<li${nv&&on?' class="nv"':''}><span>${esc(l)}</span><i style="--n:${n/Math.max(...t.rvb.map(z=>z[1]))*100}%"></i><b class="num">${n}</b></li>`).join('')}</ul>`:''}${t.rv.map(p).filter(x=>x.trim()).map(x=>`<p>${x}</p>`).join('')}</section>`};
const SI={ok:'check',run:'loader-circle',wait:'hand',err:'circle-x',todo:''};
const iaHtml=t=>{if(!isA(t))return '';const a=AG(t.who.id)||IARA,L=steps(t),n=nOk(t);const off=['rascunho','pausado'].includes(a.status)&&t.c!=='feita';
 return `<section class="tk-ia" aria-label="Passos ${a.pron==='ela'?'da':'do'} ${esc(a.name)}"><header>${face(a,36)}<div><h2>${t.c==='afazer'?`O que ${art(a)} ${esc(a.name)} vai fazer`:t.live?`${cap(art(a))} ${esc(a.name)} está trabalhando`:`O que ${art(a)} ${esc(a.name)} fez`}</h2><p class="num">${n} de ${L.length} passos</p></div></header>${off?`<p class="tk-off">${ic('pause','s')}${a.status==='rascunho'?`${cap(art(a))} ${esc(a.name)} ainda é rascunho.`:`${cap(art(a))} ${esc(a.name)} está fora do ar.`} <a href="#agente-${a.id}">Colocar no ar</a></p>`:''}
 <ol>${L.map(x=>`<li class="${x.st}"><span class="d" aria-hidden="true">${SI[x.st]?ic(SI[x.st],'s'):''}</span><div><b>${esc(x.t)}</b>${x.st==='todo'?'':x.pz?`<p>${esc(x.s)}${can('responder')?` <button type="button" class="tk-lk" data-act="tk-pz" data-id="${t.id}" data-fk="pz">Decidir agora</button>`:''}</p>`:x.st==='run'?`<p>Fazendo agora</p>`:x.s?`<p>${esc(txS(x.s,t))}</p>`:''}</div></li>`).join('')}</ol></section>`};
const wh=d=>{const x=new Date(d);return dDiff(x,today())===0?`Hoje, ${fHora(x)}`:dDiff(x,today())===-1?`Ontem, ${fHora(x)}`:`${fData(x).slice(0,x.getFullYear()===new Date().getFullYear()?5:10)}, ${fHora(x)}`};
const hiHtml=t=>{const L=[...hist(t).map(([d,x])=>({d:+new Date(d),x})),...t.cm.map((c,i)=>({d:c.d,x:c.x,me:1,i}))].sort((a,b)=>a.d-b.d);return `<ol class="tk-hist">${L.map(e=>`<li class="${e.me?'me':''}">${e.me?`<b>Você</b> <q>${esc(e.x)}</q>`:esc(e.x)}<span class="num">${wh(e.d)}</span></li>`).join('')}</ol>`};
const dsHtml=t=>st.tkEd==='d'?`<form data-form="tk-dsc" data-id="${t.id}"><label class="sr" for="tk-di">Descrição</label><textarea class="inp" id="tk-di" rows="3" placeholder="Contexto, links e como saber que está pronta">${esc(t.desc)}</textarea><div class="tk-fa"><button type="button" class="btn g sm" data-act="tk-edx">Cancelar</button><button class="btn p sm" type="submit">Salvar</button></div></form>`:!t.desc&&t.c==='feita'?'':can('responder')?`<button type="button" class="tk-dsb ${t.desc?'':'no'}" data-act="tk-ed" data-k="d" data-fk="ds" aria-label="${t.desc?'Editar a descrição':'Escrever uma descrição'}">${esc(t.desc)||'Escrever uma descrição'}</button>`:`<p class="tk-dsb">${esc(t.desc)||'Sem descrição.'}</p>`;
const ppHtml=t=>{const ed=can('responder'),row=(l,pop,v,al)=>`<div><dt>${l}</dt><dd>${ed&&pop?`<button type="button" class="tk-pb" data-act="pop" data-pop="${pop}" data-id="${t.id}" data-fk="${pop}" aria-haspopup="menu" aria-label="${l}: ${esc(al)}. Trocar">${v}${ic('chevron-down','s')}</button>`:`<span class="tk-pv">${v}</span>`}</dd></div>`;const p=PRI[t.pr||'media'],or=ORI[t.orig||'equipe'],pj=window.TKX2&&t.pj&&TKX2.X().pj.find(x=>x.id===t.pj);
 return `<dl>${row('Situação','tk-col',`${gl(t.c)}<span>${colN(t.c)}</span>`,colN(t.c))}${row('Responsável','tk-who',`${whoFace(t.who,20)}<span>${esc(whoName(t.who))}</span>`,whoName(t.who))}${row('Começou','',`${ic('clock','s')}<span class="num ${t.beg?'':'muted'}">${t.beg?wh(t.beg):'Ainda não'}</span>`,'')}${row('Prazo','tk-due',`${ic(late(t)?'clock':'calendar','s')}<span class="num ${late(t)?'tk-late':''}">${dueW(t)}${/\d/.test(dueW(t).slice(-2))?'':`, ${t.due.slice(0,5)}`}</span>`,t.due+(late(t)?', atrasada':''))}${row('Prioridade','tk-pri',`<span style="color:${p[1]};display:inline-flex">${ic(p[2],'s')}</span><span>${p[0]}</span>`,p[0])}${row('Cliente','tk-cli',t.client?`${ic('user-round','s')}<span>${esc(t.client)}</span>`:`${ic('user-round','s')}<span class="muted">Nenhum</span>`,t.client||'nenhum')}${window.TKX2?row('Projeto','tk-pj',`${ic('folder-kanban','s')}<span class="${pj?'':'muted'}">${pj?esc(pj.n):'Nenhum'}</span>`,pj?pj.n:'nenhum'):''}${row('Veio de','',`${ic(or[1],'s')}<span>${or[0]}</span>`,'')}</dl>${t.tags.length?`<p class="tk-cod">${t.tags.map(esc).join(', ')}</p>`:''}`};
let edK='';
PAGES['tarefa-']=id=>{const t=T(id);if(!t)return notFound();if(edK!==id){edK=id;st.tkEd=null}wake();
 return `<nav class="crumbs" aria-label="Você está em"><a href="#tarefas" class="tk-vt">${ic('arrow-left','s')}Tarefas</a></nav><div class="tk-pg" id="tk-pg"><header class="tk-hd" id="tk-hd">${hdHtml(t)}</header>
 <div class="tk-main"><div id="tk-ask" class="tk-ask pv-l">${askHtml(t)}</div><div id="tk-tx">${txHtml(t)}</div><div id="tk-ds" class="tk-ds">${dsHtml(t)}</div><div id="tk-ia">${iaHtml(t)}</div>
 <section class="tk-hc" aria-label="O que aconteceu"><h2>O que aconteceu</h2><div id="tk-hi">${hiHtml(t)}</div>${can('responder')?`<form class="tk-cf" data-form="tk-cm" data-id="${t.id}"><label class="sr" for="tk-c">Comentar</label><input class="inp" id="tk-c" placeholder="Escreva um comentário" autocomplete="off"><button class="btn s" type="submit">Comentar</button></form>`:''}</section></div>
 <aside class="tk-pp" id="tk-pp" aria-label="Detalhes da tarefa">${ppHtml(t)}</aside></div><p class="sr" id="tk-live" aria-live="polite"></p>`};
TITLES['tarefa-']=id=>{const t=T(id);return t?t.t:'Tarefa'};

/* ---------- mudar um campo: na hora, com Desfazer, sem refazer a tela ---------- */
const clone_=x=>structuredClone(x),back=(o,s)=>{Object.keys(o).forEach(k=>{if(!(k in s))delete o[k]});Object.assign(o,s)};
const soft=f=>(f.soft=1,f);
const say=x=>{const l=document.getElementById('tk-live');if(l)l.textContent=x};
function edit(t,fn,msg,lg){const s=clone_(t);fn(t);if(lg)log(t,lg);popOff();paint(1);if(window.PV)PV.badge();say(msg);toast(msg,soft(()=>{stop(t);back(t,s);paint(1);if(window.PV)PV.badge();say('Desfeito')}))}
function move(id,c,bef){const t=T(id),s=S();if(!t)return;if(!can('responder')){toast('Leitores só veem. Peça a um admin para mudar seu papel.');return}if(t.c===c&&bef===undefined)return;
 const old=t.c,o=O();if(old==='voce'&&c!=='voce'&&t.needId&&o.needs.some(n=>n.id===t.needId)){const a=AG(t.who.id);toast(`${cap(art(a))} ${a.name} espera a sua resposta. É ela que faz esta tarefa andar.`);paint(1);return}
 if(old==='feita'&&t.vt&&c!=='revisao'&&window.PV&&PV.reabre){const r=PV.reabre(t);popOff();paint(1);PV.badge();say(r.m);toast(r.m,soft(()=>{r.u();paint(1);PV.badge()}));return}
 const ord=s.list.slice();hist(t);const sn=clone_(t);s.list.splice(s.list.indexOf(t),1);t.c=c;if(old!==c)marcaC(t,c,old);if(old==='feita'&&c!=='revisao'&&isA(t))t.steps=null;/* recomeça sem passo marcado */let j=bef?s.list.findIndex(x=>x.id===bef):-1;if(j<0){j=s.list.length;for(let i=s.list.length-1;i>=0;i--)if(s.list[i].c===c){j=i+1;break}}s.list.splice(j,0,t);
 if(old!==c){log(t,`Você moveu para ${colN(c)}.`);if(isA(t)&&c==='fazendo'&&old==='afazer'&&!['rascunho','pausado'].includes((AG(t.who.id)||{}).status))run(t);else stop(t)}
 popOff();paint(1);if(window.PV)PV.badge();if(old!==c){say(`${t.t}: agora em ${colN(c)}`);toast(`Agora em ${colN(c)}`,soft(()=>{stop(t);back(t,sn);s.list.splice(0,s.list.length,...ord);paint(1);if(window.PV)PV.badge()}))}}
const setDue=(t,d)=>{const v=fData(d);if(v===t.due){popOff();paint();return}edit(t,x=>{x.due=v;const i=parseD(x.ini);if(i&&i>d)x.ini=v},`Prazo: ${dueW({...t,due:v}).toLowerCase()}${/\d/.test(dueW({...t,due:v}))?'':`, ${v.slice(0,5)}`}`,`Você mudou o prazo para ${v.slice(0,5)}.`)};

/* menus */
const pick=(act,id,arr,cur)=>arr.map(([v,l,i])=>`<button class="pi" role="menuitemradio" aria-checked="${v===cur}" data-act="${act}" data-id="${id}" data-v="${esc(v)}">${i||''}<span class="pm-l">${esc(l)}</span>${v===cur?`<span class="ck">${ic('check','s')}</span>`:''}</button>`).join('');
POPS['tk-col']=p=>{const t=T(p.id);return t?pick('tk-colset',t.id,COLS.map(([k,l])=>[k,l,gl(k)]),t.c):''};
POPS['tk-mv']=p=>{const t=T(p.id);if(!t)return '';const ed=can('responder');return `<div class="ph">Mover para</div>${ed?pick('tk-colset',t.id,COLS.map(([k,l])=>[k,l,gl(k)]),t.c):''}<hr><button class="pi" data-act="pop" data-pop="tk-due" data-id="${t.id}">${ic('calendar')}<span class="pm-l">Mudar o prazo</span><span class="pm-v num">${t.due.slice(0,5)}</span></button><button class="pi" data-act="pop" data-pop="tk-who" data-id="${t.id}">${ic('user-round')}<span class="pm-l">Trocar responsável</span></button><a class="pi" href="#tarefa-${t.id}" data-act="closepop">${ic('arrow-right')}Abrir a tarefa</a>`};
const people=()=>{const o=O();return [...o.members.filter(m=>m.r!=='leitor').sort((a,b)=>(b.n==='Você')-(a.n==='Você')).map(m=>['p:'+m.n,m.n==='Você'?'Você':m.n,whoFace(P(m.n),24)]),...o.agents.map(a=>['a:'+a.id,a.name,face(a,24)])]};
POPS['tk-who']=p=>{const t=T(p.id),L=people(),n=L.filter(x=>x[0][0]==='p').length;return `<div class="ph">Pessoas</div>${pick('tk-setwho',t.id,L.slice(0,n),t.who.t+':'+t.who.id)}${L.length>n?`<div class="ph">IAgentes</div>${pick('tk-setwho',t.id,L.slice(n),t.who.t+':'+t.who.id)}`:''}`};
POPS['tk-pri']=p=>{const t=T(p.id);return pick('tk-setpri',t.id,Object.entries(PRI).map(([k,[l,c,i]])=>[k,l,`<span style="color:${c};display:inline-flex">${ic(i)}</span>`]),t.pr)};
POPS['tk-cli']=p=>{const t=T(p.id),o=O(),L=[...new Set([...(t.client?[t.client]:[]),...o.clients])];return pick('tk-setcli',t.id,[['','Nenhum',ic('x')],...L.map(c=>[c,c,ic('user-round')])],t.client||'')};
POPS['tk-pj']=p=>{const t=T(p.id);return pick('tk-setpj',t.id,[['','Nenhum',ic('x')],...TKX2.X().pj.map(x=>[x.id,x.n,ic('folder-kanban')])],t.pj||'')};
/* calendário pequeno: atalhos em cima, mês embaixo, setas no teclado */
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function calHtml(cur,m,act,id){const b=today(),f=new Date(b.getFullYear(),b.getMonth()+m,1),off=f.getDay(),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),k=cur?fData(cur):'';
 const fr=(5-b.getDay()+7)%7||7,mo=(1-b.getDay()+7)%7||7,Q=[['Hoje',0],['Amanhã',1],['Sexta',fr],['Segunda',mo]];
 return `<div class="cal"><div class="cal-q">${Q.map(([l,d])=>`<button type="button" class="chip" aria-pressed="${k===pd(d)}" data-act="${act}" data-id="${id}" data-v="${pd(d)}">${l}</button>`).join('')}</div><div class="cal-h"><button type="button" class="iconbtn" data-act="cal-m" data-d="-1" aria-label="Mês anterior">${ic('chevron-left','s')}</button><b aria-live="polite">${cap(MES[f.getMonth()])} de ${f.getFullYear()}</b><button type="button" class="iconbtn" data-act="cal-m" data-d="1" aria-label="Próximo mês">${ic('chevron-right','s')}</button></div><div class="cal-g"><i>D</i><i>S</i><i>T</i><i>Q</i><i>Q</i><i>S</i><i>S</i>${'<span></span>'.repeat(off)}${[...Array(n)].map((_,i)=>{const d=new Date(f.getFullYear(),f.getMonth(),i+1,12),v=fData(d),q=dDiff(d,b);return `<button type="button" class="num ${q===0?'td':''} ${q<0?'ps':''}" aria-pressed="${v===k}" data-act="${act}" data-id="${id}" data-v="${v}" aria-label="${WD[d.getDay()]}, ${i+1} de ${MES[d.getMonth()]}">${i+1}</button>`}).join('')}</div></div>`}
POPS['tk-due']=p=>{const t=T(p.id),d=parseD(t.due)||today(),b=today();if(p.m===undefined)p.m=(d.getFullYear()-b.getFullYear())*12+d.getMonth()-b.getMonth();return calHtml(d,p.m,'tk-setdue',t.id)};
POPS['tk-more']=p=>`<button class="pi" data-act="tk-dup" data-id="${p.id}">${ic('copy')}Duplicar</button><button class="pi" data-act="tk-copy" data-id="${p.id}">${ic('link')}Copiar link</button><hr><button class="pi danger" data-act="tk-del" data-id="${p.id}">${ic('trash-2')}Excluir tarefa</button>`;

/* ---------- outras telas criam tarefa por aqui (ex.: avaliação ruim em Marketing) ---------- */
const newId=()=>{const s=S();s.seq=(s.seq||40)+1;while(s.list.some(t=>t.id===String(s.seq)))s.seq++;return String(s.seq)};
const mk=o=>({id:newId(),t:o.t,c:o.c||'afazer',who:o.who||P('Você'),ini:fData(new Date()),due:o.due||pd(1),need:'',tags:o.tags||[],desc:o.desc||'',client:o.client||'',made:Date.now(),cm:[],hist:null,pr:o.pr||'media',orig:o.orig||'equipe'});
window.tkAdd=o=>{const t=mk(o);S().list.push(t);return t.id};
window.tkDel=id=>{const s=S();s.list=s.list.filter(x=>x.id!==id)};
DRAWERS['tk-new']=d=>{const o=O(),s=S(),cur=parseD(d.d)||plusDays(3);
 return {t:'Nova tarefa',icon:'list-checks',b:`<form id="tk-form" data-form="tk-create" novalidate><div class="field"><label for="tn-t">O que precisa ser feito</label><input class="inp ${d.err?'bad':''}" id="tn-t" value="${esc(d.t||'')}" placeholder="ex.: Revisar o cardápio de festas" autocomplete="off" maxlength="120" ${d.err?'aria-invalid="true" aria-describedby="tn-te"':''}>${d.err?`<span class="err" id="tn-te">${ic('circle-alert','s')}Escreva o que precisa ser feito.</span>`:''}</div>
 <div class="field"><label for="tn-w">Responsável</label><select class="inp" id="tn-w">${people().map(([v,l])=>`<option value="${esc(v)}" ${v===d.w?'selected':''}>${esc(l)}${v[0]==='a'?' (IAgente)':''}</option>`).join('')}</select></div>
 <div class="field"><label for="tn-d">Prazo</label><div class="tn-dq">${[['Hoje',0],['Amanhã',1],['Em 3 dias',3],['Em 1 semana',7]].map(([l,n])=>`<button type="button" class="chip" data-act="tn-dq" data-v="${pd(n)}" aria-pressed="${fData(cur)===pd(n)&&!d.derr}">${l}</button>`).join('')}</div><input class="inp ${d.derr?'bad':''}" id="tn-d" value="${esc(d.d||fData(cur))}" placeholder="dd/mm/aaaa" inputmode="numeric" autocomplete="off" ${d.derr?'aria-invalid="true" aria-describedby="tn-de"':''}>${d.derr?`<span class="err" id="tn-de">${ic('circle-alert','s')}${d.derr==='ps'?'Esse dia já passou. Escolha hoje ou depois.':`Essa data não existe. Escreva dia, mês e ano, como ${pd(3)}.`}</span>`:''}</div>
 <details ${s.more||d.desc?'open':''}><summary class="small" style="cursor:pointer;margin-bottom:10px">Mais detalhes (opcional)</summary>
  <div class="field"><label for="tn-desc">Descrição</label><textarea class="inp" id="tn-desc" placeholder="Contexto, links e como saber que está pronta">${esc(d.desc||'')}</textarea></div>
  <div class="field"><label for="tn-c">Cliente</label><select class="inp" id="tn-c"><option value="">Nenhum</option>${o.clients.map(c=>`<option ${c===d.c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
  <div class="field"><label for="tn-pr">Prioridade</label><select class="inp" id="tn-pr">${Object.entries(PRI).map(([k,[l]])=>`<option value="${k}" ${k===(d.pr||'media')?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="field"><span class="lbl">Etiquetas</span><div class="chips">${['Vendas','Clientes','Compras','Marketing','Site','Equipe'].map(x=>`<label class="chip"><input type="checkbox" name="tn-tag" value="${x}" class="sr" ${(d.tags||[]).includes(x)?'checked':''}>${x}</label>`).join('')}</div></div></details></form>`,
 f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" type="submit" form="tk-form">Criar tarefa</button>`}};

const V=id=>document.getElementById(id);
Object.assign(A,{
 'tk-colset'(el){move(el.dataset.id,el.dataset.v);popOff()},
 'tk-setwho'(el){const t=T(el.dataset.id),[k,i]=el.dataset.v.split(/:(.+)/);if(t.who.t===k&&t.who.id===i){popOff();return}const w={t:k,id:i};edit(t,x=>{stop(x);x.who=w;if(x.needId){x.needId=null;if(x.c==='voce'){x.c='afazer';x.need=''}}x.steps=null;x.vt=null;x.rv=null;x.rvb=null},`Agora com ${whoName(w)}`,`Você passou a tarefa para ${whoName(w)}.`)},
 'tk-setpri'(el){const t=T(el.dataset.id),v=el.dataset.v;if(t.pr===v){popOff();return}edit(t,x=>{x.pr=v},`Prioridade ${PRI[v][0].toLowerCase()}`)},
 'tk-setcli'(el){const v=el.dataset.v;edit(T(el.dataset.id),x=>{x.client=v},v?`Cliente: ${v}`:'Sem cliente')},
 'tk-setpj'(el){const v=el.dataset.v,p=TKX2.X().pj.find(x=>x.id===v);edit(T(el.dataset.id),x=>{x.pj=v},p?`Entrou em ${p.n}`:'Saiu do projeto')},
 'tk-setdue'(el){setDue(T(el.dataset.id),parseD(el.dataset.v))},
 'cal-m'(el){const p=st.pop;if(!p)return;p.m=(p.m||0)+ +el.dataset.d;const e=V('pop');if(!e)return;const d=el.dataset.d;e.innerHTML=POPS[p.k](p);if(window.a11yFix)a11yFix(e);e.querySelector(`[data-act=cal-m][data-d="${d}"]`)?.focus({preventScroll:true})},
 'tk-next'(el){move(el.dataset.id,el.dataset.k)},
 'tk-ed'(el){st.tkEd=el.dataset.k;paint();const i=V(st.tkEd==='t'?'tk-ti':'tk-di');if(i){i.focus();grow(i);const n=i.value.length;i.setSelectionRange(n,n)}},
 'tk-edx'(){const k=st.tkEd;st.tkEd=null;paint();document.querySelector(`[data-fk="${k==='t'?'tt':'ds'}"]`)?.focus()},
 'tk-pz'(el){const t=T(el.dataset.id);if(!t||!t.pz)return;const nid=t.needId;despensa(t);if(window.PV){PV.esquece(['n:'+nid,'t:'+t.id]);PV.badge()}paint(1);/* o foco vai para a pergunta, nunca para uma opção: um Enter a mais não pode comprar */window.PV&&PV.focaQ(document.querySelector('#tk-ask [data-pv]'))},
 'tk-dif'(el){const t=T(el.dataset.id);t.dif=t.dif===0?1:0;paint()},
 'tk-new'(){openDrawer({k:'tk-new'});focusSoon('#tn-t')},
 'tn-dq'(el){const i=V('tn-d');i.value=el.dataset.v;i.classList.remove('bad');i.removeAttribute('aria-invalid');V('tn-de')?.remove();el.parentNode.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c===el)))},
 'tk-iara'(){openIara('Crie uma tarefa para ',{page:'Tarefas'})},
 'tk-view'(el){S().view=el.dataset.v;const b=V('tk-body');if(!b){render();return}el.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===el)));LAST.delete(b);reg(b,body());if(window.hoFit)hoFit();fitT();if(!RM())b.animate([{opacity:.4},{opacity:1}],{duration:160,easing:'ease-out'})},
 'tk-dens'(el){S().dens=el.dataset.v;const b=V('tk-body');LAST.delete(b);reg(b,body());if(window.hoFit)hoFit()},
 'tl-more'(el){const s=S(),k=el.dataset.k;s.tlo=s.tlo||{};s.tlo[k]=!s.tlo[k];paint()},
 'tk-demo'(){const s=S();if(s.list.some(t=>t.demo)){const n=s.list.filter(t=>t.demo).length;s.list=s.list.filter(t=>!t.demo);s.dens='auto';render();toast(`${n} tarefas de exemplo tiradas`);return}
  const base=s.list.filter(t=>!t.demo),Vb=['Responder','Conferir','Atualizar','Mandar','Revisar','Separar','Ligar para','Confirmar'],O_=['o pedido da Escola Aquarela','o cardápio de festas','as fotos da vitrine','a escala de sábado','o orçamento do Hotel Liberdade','a entrega da Clínica Bem Estar','o estoque de farinha','as avaliações do Google','a encomenda de 300 docinhos','o contrato do Coworking Savassi'],W=people().map(([v])=>{const [k,i]=v.split(/:(.+)/);return {t:k,id:i}}),ks=['afazer','afazer','fazendo','voce','revisao','feita'];
  let id=Math.max(100,...s.list.map(t=>+t.id||0))+1;
  for(let i=0;i<200;i++){const w=W[(i*3)%W.length],d=(i%21)-6;s.list.push({id:String(id++),t:`${Vb[i%Vb.length]} ${O_[(i*7)%O_.length]}`,c:ks[(i*5)%ks.length],who:w,ini:pd(d-1-i%4),due:pd(d),need:'',tags:[],desc:'',client:'',made:ms(-7),cm:[],hist:null,pr:i%9===0?'alta':'media',orig:'equipe',demo:true})}
  s.dens='auto';s.view='quadro';render();toast('200 tarefas de exemplo no quadro',()=>{s.list=s.list.filter(t=>!t.demo);render()})},
 'tk-f'(el){S().f=el.dataset.v;refilter()},
 'tk-clear'(){Object.assign(S(),{f:'todas',ag:'todos',q:'',done:true,fp:[],fo:[],fc:[]});const vz=document.activeElement?.closest?.('#tk-body');fPaint();if(vz)V('tk-q')?.focus({preventScroll:true})},
 'tk-fpanel'(){const s=S();s.fopen=!s.fopen;fPaint(1)},
 'tk-fx'(el){const s=S(),k=el.dataset.k,v=el.dataset.v;if(k==='ag'){s.ag='todos'}else if(k==='done'){s.done=true}else{const a=s[k];const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}fPaint()},
 'tk-agx'(el){S().ag=el.dataset.v;fPaint()},
 'tk-open'(el){go('tarefa-'+el.dataset.id)},
 'tk-copy'(el){navigator.clipboard?.writeText(location.href.split('#')[0]+'#tarefa-'+el.dataset.id).then(()=>toast('Link da tarefa copiado'),()=>toast('Não deu para copiar. Copie o endereço do navegador.'))},
 'tk-copykey'(el){popOff();navigator.clipboard?.writeText('T-'+el.dataset.id).then(()=>toast('Código copiado'),()=>toast('Não deu para copiar'))},
 'tk-dup'(el){const s=S(),t=T(el.dataset.id),n=clone_(t);Object.assign(n,{id:newId(),t:t.t+' (cópia)',c:'afazer',made:Date.now(),hist:null,cm:[],need:'',needId:null,live:0,demo:false});if(n.steps)n.steps.forEach(x=>x.st='todo');s.list.push(n);st.pop=null;go('tarefa-'+n.id);toast('Tarefa duplicada',()=>{s.list=s.list.filter(x=>x!==n);go('tarefa-'+t.id)})},
 'tk-del'(el){const s=S(),t=T(el.dataset.id),i=s.list.indexOf(t);stop(t);s.list.splice(i,1);st.pop=null;go('tarefas');toast('Tarefa excluída',()=>{s.list.splice(i,0,t);render()})}
});
/* filtro rápido e busca: só o miolo muda, o campo não perde o cursor */
function refilter(){const b=V('tk-body');if(!b){render();return}reg(V('tk-chips'),chips(S()));LAST.delete(b);reg(b,body());const fq=V('tk-fq');if(fq){fq.textContent=fqTx(S());fq.nextElementSibling.disabled=!temF(S())}if(window.hoFit)hoFit();fitT()}
const grow=i=>{i.style.height='auto';i.style.height=i.scrollHeight+'px'};
Object.assign(INPUTS,{'tk-q'(el){S().q=el.value;refilter()}});
Object.assign(CHANGES,{'tk-done'(el){S().done=el.checked;fPaint()}});
const saveT=(t,v)=>{st.tkEd=null;v=v.replace(/\s+/g,' ').trim();if(!v||v===t.t){paint();return}edit(t,x=>{x.t=v},'Título salvo')};
Object.assign(FORMS,{
 'tk-create'(){const t=V('tn-t').value.trim(),d=V('tn-d').value.trim(),dr=st.drawer,tags=[...document.querySelectorAll('input[name=tn-tag]:checked')].map(x=>x.value);Object.assign(dr,{t,d,w:V('tn-w').value,desc:V('tn-desc').value,c:V('tn-c').value,pr:V('tn-pr').value,tags});dr.err=!t;{const q=parseD(d);dr.derr=!q?1:mid(q)<today()?'ps':''}if(dr.err||dr.derr){render();focusSoon(dr.err?'#tn-t':'#tn-d');return}
  const [k,i]=dr.w.split(/:(.+)/),s=S(),n=mk({t,who:{t:k,id:i},due:fData(parseD(d)),tags,desc:dr.desc,client:dr.c,pr:dr.pr});s.list.push(n);Object.assign(s,{f:'todas',q:''});st.drawer=null;render();toast('Tarefa criada',()=>{s.list=s.list.filter(x=>x!==n);render()});const c=document.querySelector(`#tk-body [data-tk="${n.id}"]`);if(c){c.scrollIntoView({block:'nearest',inline:'nearest'});c.classList.add('hl')}return n},
 'tk-ttl'(f){saveT(T(f.dataset.id),V('tk-ti').value)},
 'tk-dsc'(f){const t=T(f.dataset.id),v=V('tk-di').value.trim();st.tkEd=null;if(v===t.desc){paint();return}edit(t,x=>{x.desc=v},'Descrição salva')},
 'tk-cm'(f){const t=T(f.dataset.id),i=V('tk-c'),v=i.value.trim();if(!v){i.focus();return}const c={x:v,d:Date.now()};t.cm.push(c);i.value='';paint();toast('Comentário publicado',soft(()=>{t.cm=t.cm.filter(z=>z.d!==c.d);paint()}))}
});
document.addEventListener('input',e=>{if(e.target.id==='tk-ti'){e.target.value=e.target.value.replace(/\n/g,' ');grow(e.target)}});
document.addEventListener('focusout',e=>{if(e.target.id==='tk-ti'&&st.tkEd==='t'){const t=T(st.route.slice(7));if(t)saveT(t,e.target.value)}});
document.addEventListener('keydown',e=>{const x=e.target;
 if(x.id==='tk-ti'){if(e.key==='Enter'){e.preventDefault();saveT(T(st.route.slice(7)),x.value);document.querySelector('[data-fk=tt]')?.focus()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();st.tkEd=null;paint();document.querySelector('[data-fk=tt]')?.focus()}return}
 if(x.id==='tk-di'&&e.key==='Escape'){e.preventDefault();e.stopPropagation();A['tk-edx']();return}
 const a=x.closest&&x.closest('.cal-g button');if(a&&e.key.startsWith('Arrow')){e.preventDefault();const B=[...a.parentNode.querySelectorAll('button')],i=B.indexOf(a)+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7})[e.key];if(B[i])B[i].focus();return}
 const c=x.closest&&x.closest('.tk-card .tk-go');if(c&&e.shiftKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();const id=c.closest('[data-tk]').dataset.tk,i=COLS.findIndex(k=>k[0]===T(id).c)+(e.key==='ArrowRight'?1:-1);if(COLS[i]){move(id,COLS[i][0]);document.querySelector(`#tk-body [data-fk="c${id}"]`)?.focus()}return}
 const b=x.dataset&&x.dataset.tl;if(b&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&can('responder')){e.preventDefault();const t=T(b),d=parseD(t.due)||today();d.setDate(d.getDate()+(e.key==='ArrowRight'?1:-1));setDue(t,d);document.querySelector(`#tk-body [data-fk="c${b}"]`)?.focus({preventScroll:true})}
},true);

/* ---------- arrastar no quadro, como no CRM: o lugar abre onde vai cair ---------- */
let ph=null,phH=0,drg=null;
const clr=()=>{if(ph){ph.remove();ph=null}drg=null;document.querySelectorAll('.tk-col.over').forEach(x=>x.classList.remove('over'));document.querySelectorAll('.tk-card.drag').forEach(x=>x.classList.remove('drag'))};
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('#tk-board .tk-card');if(!c)return;if(!can('responder')){e.preventDefault();return}drg=c.dataset.tk;e.dataTransfer.setData('text/plain',drg);e.dataTransfer.effectAllowed='move';phH=c.offsetHeight;
 const g=c.cloneNode(true),r=c.getBoundingClientRect();g.classList.add('tk-ghost');g.style.width=c.offsetWidth+'px';document.body.appendChild(g);try{e.dataTransfer.setDragImage(g,e.clientX-r.left,e.clientY-r.top)}catch(_){}setTimeout(()=>g.remove(),0);requestAnimationFrame(()=>c.classList.add('drag'))});
document.addEventListener('dragover',e=>{if(!drg)return;const col=e.target.closest&&e.target.closest('#tk-board .tk-col');if(!col)return;e.preventDefault();e.dataTransfer.dropEffect='move';document.querySelectorAll('.tk-col.over').forEach(x=>x!==col&&x.classList.remove('over'));col.classList.add('over');
 const box=col.querySelector('.tk-cards');if(!ph){ph=document.createElement('div');ph.className='tk-ph'}ph.style.height=phH+'px';const af=[...box.querySelectorAll('.tk-card:not(.drag)')].find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});if(af){if(ph.nextSibling!==af)box.insertBefore(ph,af)}else if(box.lastChild!==ph)box.appendChild(ph)});
document.addEventListener('dragend',clr);
document.addEventListener('drop',e=>{if(!drg)return;const col=e.target.closest&&e.target.closest('#tk-board .tk-col');if(!col){clr();return}e.preventDefault();const id=drg;let n=ph&&ph.nextElementSibling;while(n&&!n.dataset.tk)n=n.nextElementSibling;const bef=n?n.dataset.tk:null;clr();if(bef!==id)move(id,col.dataset.col,bef)});

/* ---------- puxar a ponta da barra muda o prazo ---------- */
let pl=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.tl-h');if(!h||e.button)return;e.preventDefault();const b=h.parentNode,t=T(h.dataset.h);pl={t,b,x:e.clientX,w:b.offsetWidth,cw:st.tlW||56,n:0,d:parseD(t.due)};b.classList.add('pull');const tp=document.createElement('span');tp.className='tl-tip num';tp.textContent=t.due.slice(0,5);b.appendChild(tp);pl.tp=tp;try{h.setPointerCapture(e.pointerId)}catch(_){}});
document.addEventListener('pointermove',e=>{if(!pl)return;if(!pl.b.isConnected){/* a tela se redesenhou no meio do gesto: continua na barra nova */const nb=document.querySelector(`.tl-b[data-tk="${pl.t.id}"]`);if(!nb)return;pl.b=nb;nb.classList.add('pull');nb.appendChild(pl.tp)}const mn=1-Math.round((pl.w+6)/pl.cw);pl.n=Math.max(mn,Math.round((e.clientX-pl.x)/pl.cw));pl.b.style.width=pl.w+pl.n*pl.cw+'px';const d=new Date(pl.d);d.setDate(d.getDate()+pl.n);pl.to=d;pl.tp.textContent=`${WD[d.getDay()].slice(0,3)}, ${fData(d).slice(0,5)}`});
const plEnd=ok=>{if(!pl)return;const p=pl;pl=null;p.tp.remove();p.b.classList.remove('pull');if(ok&&p.n)setDue(p.t,p.to);else p.b.style.width=p.w+'px'};
document.addEventListener('pointerup',()=>plEnd(1));document.addEventListener('pointercancel',()=>plEnd(0));

window.TKX={entende,pensa,despensa,S,T,needMe,whoName,whoFace,late,colN,parseD,advance,log,stop,redo,run,paint,steps,gl,dueW,move,calHtml,SEEDS};
/* ---------- Pedir à Iara: a frase da pessoa vira tarefa de verdade, com responsável e prazo ---------- */
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();/* mesmo tamanho da frase, para cortar pelos índices */
const FD=s=>[...s].map(c=>fold(c)[0]||c).join('');
/* prazo escrito em palavras: devolve a data e o pedaço da frase */
function dateIn(s){const f=FD(s),b=today(),D=n=>plusDays(n),R=[
  [/(ate |para |pra |no |na |em |ate o |ate a )?(\d{1,2})\/(\d{1,2})(\/(\d{4}))?/,m=>{let y=+(m[5]||b.getFullYear()),d=parseD(`${m[2]}/${m[3]}/${y}`);if(d&&!m[5]&&d<b)d=parseD(`${m[2]}/${m[3]}/${y+1}`);return d}],
  [/(ate |para |pra )?depois de amanha/,()=>D(2)],[/(ate |para |pra )?amanha( cedo| de manha| a tarde)?/,()=>D(1)],[/(ate |para |pra |ainda )?hoje( ainda)?/,()=>D(0)],
  [/(daqui a |em |dentro de )(\d{1,2}) dias?/,m=>D(+m[2])],[/(ate |para |pra |na )?(a )?(semana que vem|proxima semana)/,()=>D((8-b.getDay())%7||7)],
  [/(ate |para |pra |na |no )?(o |a )?(proxim[ao] )?(domingo|segunda|terca|quarta|quinta|sexta|sabado)(-feira)?( que vem)?/,m=>{const i=['domingo','segunda','terca','quarta','quinta','sexta','sabado'].indexOf(m[4]);return D((i-b.getDay()+7)%7||7)}],
  [/(ate |para |pra |no )?(o )?dia (\d{1,2})(?![\/\d])/,m=>{const n=+m[3];for(let k=0;k<3;k++){const d=new Date(b.getFullYear(),b.getMonth()+k,n,12);if(d.getDate()===n&&d>=b)return d}return null}]];
 for(const [re,fn] of R){const m=new RegExp('(^|[\\s,])'+re.source+'(?=$|[\\s,.!])').exec(f);if(!m)continue;const d=fn([m[0],...m.slice(2)]);if(d&&mid(d)>=b)return {d,rest:(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).replace(/\s+/g,' ').trim()}}return null}
const team=()=>{const o=O();return [...o.members.filter(m=>m.r!=='leitor'&&m.n!=='Você').map(m=>[m.n,P(m.n)]),...o.agents.map(a=>[a.name,G(a.id)])]};
/* "para a Paula trocar as fotos", "peça ao Rafael para ligar": o nome logo no começo é quem faz */
function whoIn(s){const f=FD(s);for(const [n,w] of team())for(const k of [n,n.split(' ')[0]]){const m=new RegExp('^((a|o|ao)\\s+)?'+FD(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(\\s+(para|pra|que))?(?=\\s|$)').exec(f);if(m)return {w,rest:s.slice(m[0].length).trim()}}
 const m=/^(eu|mim)([:,]|\s+(para|pra))?(?=\s|$)/.exec(f);return m?{w:P('Você'),rest:s.slice(m[0].length).trim()}:null}
/* sem nome na frase: sugere pelo assunto, só entre quem está no escritório e no ar */
function whoFor(s){const f=FD(s),o=O(),by=re=>o.agents.find(a=>!['rascunho','pausado'].includes(a.status)&&re.test(FD(a.role+' '+a.name))),pe=n=>o.members.find(m=>m.n===n)&&P(n);
 const R=[[/compra|fornecedor|estoque|embalag|farinha|insumo/,()=>by(/compra|estoque/),'cuida de Compras'],[/relatorio|numeros|resumo|planilha/,()=>by(/relat|dados/),'faz os relatórios'],[/orcamento|proposta|empresa/,()=>by(/venda|empresa/),'cuida das vendas para empresas'],[/foto|cardapio|site|post|instagram/,()=>pe('Paula Nunes'),'cuida do site e das fotos'],[/ligar|cliente|pedido|cobrar/,()=>pe('Rafael Souza'),'fala com os clientes'],[/consulta|paciente|agenda/,()=>by(/agenda|recep|consulta/),'cuida da agenda']];
 for(const [re,fn,y] of R)if(re.test(f)){const a=fn();if(a){const w=a.t?a:G(a.id);if(!new RegExp('\\b'+FD(whoName(w).split(' ')[0])+'\\b').test(f))return {w,y}/* quem é citado na frase é o assunto, não quem faz */}}return {w:P('Você'),y:''}}
let ask_=0,lastI=null;
const whenTx=d=>{const w=dueW({due:fData(d),c:'afazer'});return /\d/.test(w)?w:`${w}, ${fData(d).slice(0,5)}`};
const cardI=(t,h)=>({h,i:'list-checks',go:'tarefa-'+t.id,goL:'Abrir a tarefa',ln:[['Tarefa',t.t],['Com',whoName(t.who)],['Prazo',whenTx(parseD(t.due))]]});
IARA_RULES.unshift((text,ctx,base)=>{const raw=text.trim().replace(/\s+/g,' '),f=FD(raw),pg=ctx&&ctx.page==='Tarefas';
 /* ajuste do que ela acabou de criar */
 if(lastI&&lastI.of===O().id&&T(lastI.id)&&/^(muda|mude|troca|troque|passa|passe|coloca|coloque|poe|deixa|deixe|melhor)\b/.test(f)&&!/tarefa (nova|para)/.test(f)){const t=T(lastI.id),sn=clone_(t),dt=dateIn(raw),nm=team().find(([n])=>new RegExp('\\b'+FD(n.split(' ')[0])+'\\b').test(f));
  if(dt||nm){if(dt)t.due=fData(dt.d);if(nm)t.who=nm[1];log(t,'A Iara mudou a pedido seu.');changeRestore.set(base.id,()=>{back(t,sn)});return {...base,t:'Mudei. Ficou assim:',change:cardI(t,'Mudei a tarefa')}}}
 const m=/^(por favor,? |iara,? |oi,? iara,? )*(me )?(crie|cria|criar|abra|abre|anota|anote|adicione|adiciona|coloque|coloca|faca|faz|quero|preciso de|registra|registre)( ai)?( para mim| pra mim)? (uma |a |nova |outra )*(tarefa)( nova)?( chamada| com o nome)?\s*(de |para |pra |pro |:|,)?\s*/.exec(f+' ');
 const p=!m&&/^(peca|pede|pedir)\s+(para|pra|pro|ao|a)\s+/.exec(f);
 if(!m&&!p&&!ask_)return null;
 if(!can('responder')){ask_=0;return {...base,t:'Seu papel aqui é de leitura. Peça a um admin para criar tarefas.'}}
 let r=ask_&&!m&&!p?raw:raw.slice((m||p)[0].length).trim();const was=ask_;ask_=0;if(was&&/^(nao|deixa|esquece|cancela)/.test(f))return {...base,t:'Tudo bem, não criei nada.'};
 const pr=/\burgente\b|com urgencia/.exec(FD(r));if(pr)r=(r.slice(0,pr.index)+r.slice(pr.index+pr[0].length)).trim();
 const dt=dateIn(r);if(dt)r=dt.rest;const wh=whoIn(r);if(wh)r=wh.rest;if(p&&!wh)return null;
 r=r.replace(/^(para|pra|que|de)\s+/i,'').replace(/[\s,.;:!]+$/,'').replace(/\s+(até|ate|para|pra|em|no|na)$/i,'').trim();
 if(r.length<3){ask_=1;return {...base,t:'Claro. O que precisa ser feito? Pode dizer também com quem e até quando.'}}
 const sg=wh?{w:wh.w}:whoFor(r),cl=O().clients.find(c=>FD(r).includes(FD(c)))||'',due=dt?dt.d:plusDays(pr?1:3),t=mk({t:(cap(r)).slice(0,120),who:sg.w,due:fData(due),client:cl,pr:pr?'alta':'media',orig:'iara'}),s=S();
 s.list.unshift(t);/* no alto de A fazer, para a pessoa ver chegar */log(t,'Você pediu e a Iara criou.');lastI={id:t.id,of:O().id};Object.assign(s,{q:'',f:'todas'});changeRestore.set(base.id,()=>{stop(t);s.list=s.list.filter(x=>x.id!==t.id)});
 const w=whoName(t.who),me=t.who.id==='Você',a=t.who.t==='a'?AG(t.who.id):null,el=a?(a.pron==='ela'?'a ':'o '):'';
 const why=[wh?'':me?'Deixei com você.':`Sugeri ${el}${w}, que ${sg.y}.`,dt?'':`O prazo ficou para ${whenTx(due).toLowerCase()}.`].filter(Boolean).join(' ');
 return {...base,t:`Pronto, criei a tarefa. ${why}${why?' Se quiser outro, é só me dizer.':''}`.trim(),change:cardI(t,'Criei a tarefa')}});
SEARCH.push(()=>S().list.filter(t=>!t.demo).map(t=>['tarefa-'+t.id,t.t,'list-checks','Tarefas']));
})();
