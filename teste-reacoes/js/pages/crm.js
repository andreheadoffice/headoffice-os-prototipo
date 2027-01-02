/* tons dos avatares de iniciais: sem azul (verde, roxo do selo, terracota, oliva, musgo) */
const AVH=[140,265,22,78,112];
/* CRM: um funil por IAgente. Três jeitos de ver o mesmo funil:
   Quadro (cartões), Panorama (cada cliente é um ponto, com a lista por próxima ação) e Lista (tabela).
   Até 60 clientes abre em Quadro; acima disso, em Panorama, sozinho. A pessoa pode trocar a qualquer hora e a escolha fica guardada em cada funil. */
{
const D=864e5;
const STAGES=[['novo','Novo','#B0B0B0'],['conversa','Em conversa','#B0B0B0'],['proposta','Proposta','#F5A524'],['fechado','Fechado','#2DDD00'],['perdido','Perdido','#EF4444']];
const SN=k=>(STAGES.find(s=>s[0]===k)||STAGES[0])[1];
const SC=k=>(STAGES.find(s=>s[0]===k)||STAGES[0])[2];
const srcIc=(k,z)=>k==='wa'?brand('whatsapp',z||18):k==='site'?brand('site',z||18):k==='ig'?brand('instagram',z||18):ic(SRC[k][0],'s');
const SRC={wa:['message-circle','WhatsApp'],site:['globe','Site'],ig:['instagram','Instagram'],ind:['handshake','Indicação']};
/* por que não fechou: cinco motivos prontos, com texto livre para o detalhe */
const MOT={preco:'Achou caro',prazo:'Não dava para a data',outro:'Escolheu outro fornecedor',sumiu:'Parou de responder',mudou:'Desistiu da compra'};
const LOST=l=>l.lost||MOT[l.lk]||'';
const VALS=[['ate1','Até R$ 1.000',v=>v<=1000],['1a5','R$ 1.000 a R$ 5.000',v=>v>1000&&v<=5000],['2mais','Acima de R$ 2.000',v=>v>2000],['5mais','Acima de R$ 5.000',v=>v>5000]];
const rs=v=>'R$ '+Math.round(Number(v)||0).toLocaleString('pt-BR');
const sod=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);return d.getTime()};
const dayDiff=ts=>Math.round((sod(ts)-sod(Date.now()))/D);
function due(ts){if(!ts)return {t:'Sem data',late:false};const n=dayDiff(ts);
 if(n===0)return {t:'hoje',late:false,today:true};if(n===1)return {t:'amanhã',late:false};if(n===-1)return {t:'ontem',late:true};
 if(n<0)return {t:`há ${-n} dias`,late:true};if(n<7)return {t:`em ${n} dias`,late:false};return {t:fDia(new Date(ts)),late:false}}
const sdot=k=>`<span class="crm-sd" style="background:${SC(k)}" aria-hidden="true"></span>`;
const art=a=>a?(a.pron==='ela'?'a':'o'):'';
const EU=s=>euAv(s,`flex:none;background:var(--s4);font-size:${Math.max(8,Math.round(s*.4))}px`);
const volB=(l,a)=>`<button class="btn s sm" data-act="crm-volta" data-id="${l.id}">${ic('bot','s')}Devolver para ${esc(a.name)}</button>`;

/* ---------- dados fictícios por escritório ---------- */
function seedCrm(o){
 const t=Date.now();let i=0;
 const L=(n,emp,want,v,src,ag,stage,next,nd,x)=>{i++;const created=t-(3+i*2)*D-i*3600e3;
  const l={id:'L'+(100+i),n,emp,want,v,src,ag,stage,next,nd:nd===null?null:sod(t)+nd*D+11*3600e3,tel:`(${o.id==='norte'?'81':'31'}) 90000-${String(i).padStart(4,'0')}`,/* 3.28.1.2 · números reservados para exemplo: nenhum telefone de verdade */mail:n.split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'@'+emp.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,'').slice(0,14)+'.exemplo',created,notes:[],lost:'',ind:'',...(x||{})};
  l.tl=tlSeed(l,o);l.mv=l.tl[0].ts;if(stage==='fechado')l.fx=l.mv;return l};
 let leads=[];
 if(o.id==='sabor')leads=[
  L('Mariana Couto','Escritório Contábil Pires','Coffee break mensal para 25 pessoas',1800,'wa','rita','novo','Responder sobre o cardápio de coffee break',0),
  L('Eduardo Ramos','Construtora Horizonte','Café da manhã para 60 pessoas na obra',4200,'site','rita','conversa','Mandar proposta do café da manhã',1),
  L('Fernanda Lage','Casamento de Fernanda e Caio','Doces e salgados para 180 convidados',6500,'ind','rita','proposta','Confirmar a degustação de sábado',3,{ind:'Juliana Prado'}),
  L('Sérgio Antunes','Colégio Monte Verde','Lanche dos professores no semestre',9600,'site','rita','proposta','Ligar para fechar o lanche do semestre',-2),
  L('Patrícia Gomes','Clínica Bem Estar','Bolos para o aniversário da equipe',950,'wa','bento','novo','Mandar o cardápio de bolos',1),
  L('Rogério Faria','Hotel Liberdade','Pão de queijo congelado para o café do hotel',12400,'ind','rita','conversa','Agendar visita do Rafael ao hotel',5,{ind:'Rafael Souza'}),
  L('Aline Moreira','Festa de 15 anos','Bolo de três andares e 400 docinhos',2300,'wa','bento','conversa','Enviar as opções de bolo',0),
  L('Gustavo Pena','Agência Pampulha','Café da tarde toda sexta',1500,'site','rita','fechado','Entregar o primeiro pedido na sexta',4),
  L('Luciana Brandão','Coworking Savassi','Pães e café para a copa, toda semana',3200,'wa','otto','fechado','Pedir avaliação depois da entrega',9),
  L('Renato Siqueira','Associação Feira da Praça','Lanches para os expositores',2800,'ind','rita','perdido','',null,{ind:'Paula Nunes',lk:'outro',lost:'Escolheu um fornecedor mais perto da praça'}),
  L('Tânia Correia','Academia Corpo Ativo','Lanches leves para a recepção',700,'site','bento','novo','Responder o pedido de orçamento',-1),
  L('Bruno Vasconcelos','Startup Trilha','Café da manhã no evento de lançamento',2100,'wa','rita','conversa','Mandar amostras para degustação',2),
  L('Vera Lúcia Campos','Particular','Comprou a cesta de café da manhã',260,'wa','otto','novo','Perguntar como foi a cesta',0),
  L('Igor Matos','Escritório Matos e Filhos','Recebeu o primeiro coffee break',1800,'site','otto','conversa','Lembrar do pedido de avaliação',-3),
  L('Denise Prado','Particular','Bolo de aniversário da filha',320,'wa','otto','perdido','',null,{lk:'sumiu',lost:'Não respondeu ao pedido de avaliação'}),
  L('Cecília Rangel','Particular','Encomenda de 100 pães de queijo',180,'wa','bento','proposta','Separar a encomenda para sábado',2)];
 else if(o.id==='viva')leads=[
  L('Helena Rocha','Construtora Alfa','Exames admissionais para 40 pessoas',7800,'site','clara','proposta','Mandar a proposta revisada',1),
  L('Márcio Teles','Escola Aquarela','Check-up dos professores',5400,'ind','clara','conversa','Marcar conversa com a coordenação',2,{ind:'Marta Alves'}),
  L('Jéssica Amaral','Particular','Pacote de check-up completo',890,'wa','clara','novo','Responder sobre o preço do pacote',0),
  L('Lúcio Barros','Transportadora Via Sul','Convênio de exames para motoristas',12000,'site','clara','conversa','Enviar lista de exames do convênio',-1),
  L('Paulo Mendes','Família Mendes','Plano de consultas para a família',1200,'wa','davi','fechado','Confirmar a primeira consulta',3),
  L('Irene Costa','Restaurante Sabor da Serra','Exames periódicos da cozinha',2600,'ind','clara','perdido','',null,{ind:'Rosa Lima',lk:'outro',lost:'Fechou com uma clínica do bairro'}),
  L('Diego Prates','Academia Força Total','Avaliação médica dos alunos novos',3100,'wa','clara','novo','Mandar horários disponíveis',2)];
 else if(o.id==='norte')leads=[
  L('Larissa Neves','Café Aroma','Nova identidade visual',14000,'ind','iris','proposta','Apresentar a proposta por vídeo',2,{ind:'Lívia Ramos'}),
  L('Hugo Martins','Pousada Recanto','Site e cardápio digital',8500,'site','iris','conversa','Pedir fotos da pousada',1),
  L('Bianca Freitas','Loja Trama','Embalagens da nova coleção',6200,'site','iris','novo','Responder o briefing do site',0),
  L('Otávio Reis','Cervejaria Vale Alto','Rótulos da linha de inverno',18000,'ind','iris','fechado','Marcar reunião de início',5),
  L('Clarice Mota','Editora Pássaro','Capas de três livros',4800,'wa','iris','perdido','',null,{lk:'prazo',lost:'Achou o prazo longo demais'})];
 if(o.id==='sabor')leads=leads.concat(seedVol(t));
 return {ui:{pipe:'all',vw:'tudo',...SNAP0()},mem:{},leads,seq:900,views:o.id==='sabor'?[{id:'V1',n:'Empresas acima de R$ 2.000',pipe:'rita',base:'tudo',snap:{...SNAP0(),f:{src:[],ag:[],val:'2mais'}}}]:[]};
}
/* O funil da Rita com o volume de uma campanha no ar. Os números conversam com o Marketing: a "Festa em família" (c1) mandou 318 mensagens,
   48 pessoas responderam no WhatsApp e 38 pedidos de R$ 349 fecharam (22 pelo Instagram e 16 pelo WhatsApp); 86 orçamentos estão sem resposta há mais de 7 dias.
   Pessoas, telefones e e-mails inventados. */
function seedVol(t){
 const P1='Adriana Alexandre Alice Amélia Antônia Augusto Beatriz Benício Caetano Carolina Célia César Clarissa Cristiano Dalila Daniela Danilo Débora Edson Elisa Emília Estela Fabiana Fábio Flávia Francisco Gilberto Giovana Heitor Heloísa Iara Isaac Isadora Ivone Joana Joaquim Júlio Karina Laís Leandro'.split(' ').filter(n=>n!=='Iara');
 const P2='Abreu Aguiar Amorim Andrade Aragão Assis Bastos Bernardes Bittencourt Brito Cabral Calixto Camargo Caldeira Cardoso Carneiro Coelho Cordeiro Dantas Drummond Esteves Falcão Fontes Franco Furtado Galvão Goulart Guedes Junqueira Lacerda Leal Macedo Maia Medeiros Moraes Noronha Novaes Pacheco Paixão Peixoto Quintela'.split(' ');
 let sd=7919;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(R()*a.length)],h0=sod(t),agora=new Date(t).getHours();
 const FESTA=['Aniversário de 1 ano','Aniversário de 8 anos','Festa de 15 anos','Chá de bebê','Bodas de prata','Batizado','Formatura','Aniversário de 60 anos','Festa da turma','Noivado'];
 const EMP=['Contabilidade Alto da Serra','Escola Girassol','Clínica Horizonte Azul','Imobiliária Casa Nova','Academia Passo Firme','Gráfica Boa Folha','Auto Peças Trevo','Livraria Página Um','Oficina Roda Viva','Pet Shop Amigo Fiel','Construtora Pedra Clara','Laboratório Vida Plena','Agência Ponto e Vírgula','Transportes Rota Certa','Hotel Mirante','Ótica Bela Vista'];
 const PEDE=[['Coffee break para 30 pessoas',690],['Café da manhã para a equipe',480],['Kit reunião toda segunda',1240],['Lanche para treinamento',860],['Salgados para confraternização',1580],['Mesa de café para inauguração',2350],['Almoço de fim de ano para 80',4200],['Café para evento de dois dias',5900]];
 const NX={novo:['Responder a primeira mensagem','Perguntar a data e quantas pessoas','Mandar o cardápio de festas','Confirmar o bairro da entrega'],
  conversa:['Mandar a proposta','Confirmar a data com a cozinha','Tirar a dúvida sobre entrega','Mandar fotos dos kits','Confirmar o número de convidados'],
  proposta:['Perguntar se a proposta serviu','Retomar a conversa','Oferecer outra data','Ligar para fechar'],
  fechado:['Confirmar a entrega','Mandar o lembrete de retirada','Pedir a foto da festa']};
 const LK=['preco','sumiu','sumiu','outro','preco','prazo','mudou','sumiu','preco','outro'];
 const out=[];let i=0;
 /* um grupo: quantos em cada etapa, de onde vêm e em que dias entraram */
 const grupo=(etapas,o)=>{const L=Object.entries(etapas).flatMap(([k,n])=>Array(n).fill(k));
  L.forEach((k,j)=>{const nome=P1[(i*7)%P1.length]+' '+P2[(i*11+Math.floor(i/P1.length))%P2.length],src=Array.isArray(o.src)?o.src[j%o.src.length]:o.src;
   const dentro=ts=>Math.min(ts,t-(6+R()*50)*60e3);
   let d=o.d0+Math.floor(R()*(o.d1-o.d0+1));if(o.velhas&&k==='proposta')d=11+Math.floor(R()*19);if(k==='novo')d=Math.min(d,Math.floor(R()*4));if(k==='fechado'||k==='perdido')d=Math.max(d,o.d1>1?2:0);
   const created=dentro(h0-d*D+(8+R()*(d?12:Math.max(1,agora-8)))*36e5);let mv=created;
   if(k==='conversa')mv=dentro(created+(d?R()*Math.min(d,5):.02)*D);if(k==='proposta')mv=o.velhas?dentro(h0-(8+Math.floor(R()*Math.max(1,d-9)))*D+13*36e5):Math.max(dentro(created+R()*Math.min(d,3)*D),t-6.4*D);if(k==='fechado'||k==='perdido')mv=dentro(created+(d?(.2+R()*.75)*d:.03)*D);
   /* os pedidos do dia a dia se espalham pelo mês; os da campanha se juntam nos últimos dias */
   let ent=created;if(k==='fechado'&&!o.camp){const dd=1+Math.round((j-47)*27/23);mv=dentro(h0-dd*D+(9+R()*9)*36e5);ent=mv-(.6+R()*3)*D}
   const emp=o.camp?pick(FESTA):R()<.62?pick(EMP):pick(FESTA),p=o.camp?['Kit festa para 50 pessoas',349]:PEDE[Math.min(7,Math.floor(Math.pow(R(),1.5)*8))];
   const x=R();let nd=null,next='';
   if(k!=='perdido'){next=pick(NX[k]);const n=k==='novo'?(x<.55?0:x<.7?-1:1):k==='conversa'?(x<.13?0:x<.27?-1-Math.floor(R()*3):x<.9?1+Math.floor(R()*6):99):k==='proposta'?(x<.05?0:x<.1?-1-Math.floor(R()*2):1+Math.floor(R()*9)):1+Math.floor(R()*18);if(n===99)next='';else{nd=h0+n*D+(9+Math.floor(R()*8))*36e5;/* ninguém tem ação atrasada de antes de chegar: quem entrou depois fica para hoje */if(nd<created)nd+=Math.ceil((h0-sod(nd))/D)*D}}
   const lk=k==='perdido'?LK[(i*3)%LK.length]:'';
   out.push({id:'L'+(301+i),vol:1,n:nome,emp,want:p[0],v:o.camp?349:Math.round(p[1]*(.85+R()*.5)/10)*10,src,ag:'rita',stage:k,next,nd,tel:`(31) 90000-${String(100+i).padStart(4,'0')}`,mail:semAc(nome).replace(/ /g,'.')+'@correio.exemplo',created:ent,mv,fx:k==='fechado'?mv:null,camp:o.camp||'',lk,lost:'',notes:[],ind:src==='ind'?pick(['Fernanda Lage','Gustavo Pena','Luciana Brandão']):''});i++})};
 grupo({fechado:16,conversa:17,novo:9,proposta:3,perdido:3},{src:'wa',d0:0,d1:1,camp:'c1'});
 grupo({fechado:22,conversa:18,novo:8,proposta:12,perdido:14},{src:'ig',d0:0,d1:10,camp:'c1'});
 grupo({proposta:83},{src:['wa','site','wa','ind','site','wa'],d0:11,d1:29,velhas:1});
 grupo({novo:20,conversa:27,fechado:24,perdido:29},{src:['wa','site','ind','wa','site','ig'],d0:0,d1:29});
 return out}
/* linha do tempo de um lead do volume, montada só quando alguém abre o lead: tudo entre a entrada e a última mudança */
function tlVol(l,o){const a=o.agents.find(x=>x.id===l.ag),an=a?a.name:'A equipe',f=l.n.split(' ')[0],t0=l.created,t1=Math.max(l.mv,t0+6e4),em=k=>t0+Math.round((t1-t0)*k),ped=l.want.toLowerCase(),out=[];
 out.push({ts:t0,who:'lead',t:l.camp?`${f} respondeu à campanha Festa em família pelo ${SRC[l.src][1]}`:l.src==='site'?`${f} preencheu o formulário do site: ${ped}`:l.src==='ind'?`${f} chegou por indicação de ${l.ind}`:`${f} mandou mensagem no ${SRC[l.src][1]} pedindo ${ped}`});
 if(l.stage==='novo')return out;
 const sg=19+l.id.length*3;out.push({ts:Math.min(t0+sg*1e3,em(.3)),who:'ag',ag:l.ag,t:`${an} respondeu em ${sg} segundos e se apresentou`});
 if(l.stage==='conversa'){out.push({ts:t1,who:'ag',ag:l.ag,t:`${an} entendeu o pedido e passou o lead para Em conversa`});return out.reverse()}
 out.push({ts:em(.35),who:'ag',ag:l.ag,t:`${an} entendeu o pedido e passou o lead para Em conversa`},{ts:l.stage==='proposta'?t1:em(.6),who:'ag',ag:l.ag,t:`${an} mandou a proposta de ${rs(l.v)}`});
 if(l.stage==='fechado')out.push({ts:t1,who:'lead',t:`${f} aceitou. Pedido fechado em ${rs(l.v)}`});
 if(l.stage==='perdido')out.push({ts:t1,who:'lead',t:`${f} não seguiu: ${(LOST(l)||'motivo não anotado').toLowerCase()}`});
 return out.reverse()}

function tlSeed(l,o){
 if(l.vol)return tlVol(l,o);
 const a=o.agents.find(x=>x.id===l.ag),an=a?a.name:'A equipe',first=l.n.split(' ')[0],t=l.created,out=[];
 out.push({ts:t,who:'lead',t:l.src==='wa'?`${first} mandou mensagem no WhatsApp pedindo ${l.want.toLowerCase()}`:l.src==='site'?`${first} preencheu o formulário do site: ${l.want.toLowerCase()}`:`${first} chegou por indicação${l.ind?' de '+l.ind:''}`});
 out.push({ts:t+2*60e3,who:'ag',ag:l.ag,t:`${an} respondeu em 2 minutos e se apresentou`});
 const order=STAGES.map(s=>s[0]),k=order.indexOf(l.stage);
 if(k>=1)out.push({ts:t+D,who:'ag',ag:l.ag,t:`${an} entendeu o pedido e passou o lead para Em conversa`});
 if(k>=2&&l.stage!=='perdido')out.push({ts:t+2*D,who:'ag',ag:l.ag,t:`${an} mandou a proposta de ${rs(l.v)}`});
 if(l.stage==='fechado')out.push({ts:t+3*D,who:'lead',t:`${first} aceitou a proposta. Pedido fechado em ${rs(l.v)}`});
 if(l.stage==='perdido')out.push({ts:t+3*D,who:'lead',t:`${first} disse que não vai seguir: ${l.lost.charAt(0).toLowerCase()+l.lost.slice(1)}`});
 return out.reverse();
}
const S=()=>store('crm',seedCrm);
/* a linha do tempo dos leads em volume nasce quando alguém abre o lead */
const LEAD=id=>{const l=S().leads.find(l=>l.id===id);if(l&&!l.tl)l.tl=tlSeed(l,O());return l};
const MV=l=>l.tl&&l.tl[0]?Math.max(l.tl[0].ts,l.mv||0):l.mv||l.created;
const andou=(l,x)=>{if(!l.tl)l.tl=tlSeed(l,O());l.tl.unshift({ts:Date.now(),...x});l.mv=Date.now()};
const AGN=id=>{const a=AG(id);return a?a.name:'Ninguém'};

/* ---------- funil de cada IAgente e visões salvas ----------
   Cada IAgente tem o funil do trabalho dele, com as próprias etapas (as mesmas da página do IAgente, em CRM).
   "Todos os funis" junta tudo nas etapas em comum. Visão = busca, filtros, ordem e forma (funil ou lista), com nome. */
const PIPE_DEF={
 rita:{n:'Eventos e empresas',lb:{}},
 bento:{n:'Balcão e encomendas',lb:{novo:'Novo pedido',conversa:'Orçamento',proposta:'Encomenda confirmada',fechado:'Retirou',perdido:'Desistiu'}},
 otto:{n:'Pós-venda',lb:{novo:'Pós-venda aberta',conversa:'Pediu avaliação',fechado:'Voltou a comprar',perdido:'Não voltou'},skip:['proposta']},
 clara:{n:'Exames e convênios',lb:{proposta:'Proposta enviada'}},
 davi:{n:'Consultas',lb:{conversa:'Marcando consulta',fechado:'Consulta marcada'},skip:['proposta']},
 iris:{n:'Projetos de identidade',lb:{proposta:'Proposta enviada',fechado:'Projeto fechado'}}};
const PIPE=()=>{const u=S().ui;return u.pipe&&u.pipe!=='all'&&AG(u.pipe)?u.pipe:'all'};
const pipeStages=ag=>{const d=ag&&ag!=='all'&&PIPE_DEF[ag];return STAGES.filter(x=>!((d&&d.skip)||[]).includes(x[0])).map(x=>[x[0],(d&&d.lb[x[0]])||x[1],x[2]])};
const SNa=(k,ag)=>{const d=ag&&PIPE_DEF[ag];return (d&&d.lb[k])||SN(k)};
const pipeName=ag=>(PIPE_DEF[ag]||{}).n||'Funil de vendas';
/* a página do IAgente mostra as mesmas etapas e leva ao funil dele no CRM */
window.CRM_PIPE={has:ag=>!!PIPE_DEF[ag]&&S().leads.some(l=>l.ag===ag),stages:ag=>pipeStages(ag).map(x=>x[1]),name:pipeName,count:ag=>S().leads.filter(l=>l.ag===ag).length};
const isOpen=l=>l.stage!=='fechado'&&l.stage!=='perdido';
/* visões prontas: valem em qualquer funil. As que têm IAgente no fim só aparecem no funil dele e em Todos */
const VWA=[['tudo','Tudo','layers',()=>true],
 ['hoje','Para hoje','calendar-clock',l=>isOpen(l)&&l.nd&&dayDiff(l.nd)<=0],
 ['semresp','Sem resposta','hourglass',l=>l.stage==='proposta'&&Date.now()-MV(l)>7*D,'rita'],
 ['festa','Festa em família','megaphone',l=>l.camp==='c1','rita'],
 ['parados','Parados','hourglass',l=>isOpen(l)&&Date.now()-MV(l)>3*D],
 ['alto','Valor alto','dollar-sign',l=>l.v>5000]];
const VWP=()=>{const pp=PIPE(),u=S().ui;return VWA.filter(v=>!v[4]||((pp==='all'?AG(v[4]):v[4]===pp)&&(u.vw===v[0]||S().leads.some(v[3]))))};
const VW=VWA;
/* jeito de ver: 'auto' escolhe pelo tamanho. Conta o funil e a visão, não a busca nem os filtros, para a tela não mudar enquanto a pessoa digita */
const LIM_Q=60;
const SNAP0=()=>({q:'',f:{src:[],ag:[],val:''},sort:['nd',1],view:'auto',grp:'acao',stg:''});
const snapOf=u=>({q:u.q||'',f:clone(u.f),sort:[...u.sort],view:u.view,grp:u.grp||'acao',stg:u.stg||''});
const sameSnap=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const tamanho=()=>{const cv=curView(),p=(VWA.find(v=>v[0]===(cv.b?cv.id:cv.base))||[])[3],pp=PIPE();return S().leads.filter(l=>viewMatch(l,cv.snap,p,pp)).length};
const vEff=()=>{const v=S().ui.view;return v==='quadro'||v==='panorama'||v==='lista'?v:tamanho()>LIM_Q?'panorama':'quadro'};
function crmEnsure(){const s=S(),u=s.ui;if(!u.pipe)u.pipe='all';if(!u.vw)u.vw='tudo';if(u.view==='funil')u.view='auto';if(!s.views)s.views=[];if(!s.mem)s.mem={};if(!u.og)u.og={};if(!u.lim)u.lim={};return s}

/* o que cada visão pronta junta, dito ao passar o mouse */
const TIPV={hoje:'Atrasadas e para hoje',semresp:'Propostas enviadas há mais de 7 dias, sem resposta',festa:'Quem veio da campanha Festa em família',parados:'Sem nenhum passo há mais de 3 dias',alto:'Acima de R$ 5.000'};
const curView=()=>{const s=crmEnsure(),u=s.ui;return VWP().find(v=>v[0]===u.vw)?{id:u.vw,b:1,snap:SNAP0()}:(s.views.find(v=>v.id===u.vw)||{id:'tudo',b:1,snap:SNAP0()})};
/* numa visão pronta, trocar só o jeito de ver (Quadro, Panorama, Lista) não pede para salvar: o funil já lembra */
const vDirty=()=>{const cv=curView(),a=snapOf(S().ui),b=clone(cv.snap);if(cv.b){a.view=b.view='';a.grp=b.grp='';a.stg=b.stg='';a.sort=b.sort=[]}return !sameSnap(a,b)};
const semAc=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function viewMatch(l,snap,pred,pipe){const q=semAc((snap.q||'').trim()),f=snap.f;
 return (pipe==='all'||l.ag===pipe)&&(!pred||pred(l))&&(!q||semAc([l.n,l.emp,l.want,l.tel,l.mail].join(' ')).includes(q))
  &&(!snap.stg||l.stage===snap.stg)&&(!f.src.length||f.src.includes(l.src))&&(!f.ag.length||f.ag.includes(l.ag))&&(!f.val||VALS.find(v=>v[0]===f.val)[2](l.v))&&(!f.lk||l.lk===f.lk)}
const pipeAgs=()=>[...new Set(S().leads.map(l=>l.ag))].filter(id=>AG(id));
/* Funis à vista: uma pílula por IAgente, com rosto e quantos leads tem. Um clique troca, e cada funil volta do jeito que a pessoa deixou. */
const MAXF=4;
function funisHtml(){const s=crmEnsure(),pp=PIPE(),ags=pipeAgs();if(!ags.length)return '';
 const c={};s.leads.forEach(l=>{c[l.ag]=(c[l.ag]||0)+1});let vis=ags.slice().sort((a,b)=>c[b]-c[a]);const extra=vis.length>MAXF?vis.splice(MAXF):[];if(pp!=='all'&&extra.includes(pp)){extra.splice(extra.indexOf(pp),1);extra.unshift(vis.pop());vis.push(pp)}
 const b=(id,f,n,k,sub)=>`<button class="crm-fn${pp===id?' on':''}" data-act="crm-pipe" data-v="${id}" aria-pressed="${pp===id}" ${sub?`data-tip="${esc(sub)}"`:''}>${f}<span>${n}</span><b class="num">${k}</b></button>`;
 return `<div class="crm-fns" role="group" aria-label="Funis">${b('all',`<span class="crm-pall">${ic('layers','s')}</span>`,'Todos',s.leads.length,'Todos os funis juntos, nas etapas em comum')}${vis.map(id=>b(id,face(id,26),esc(AGN(id)),c[id],`Funil ${art(AG(id))==='a'?'da':'do'} ${AGN(id)}: ${pipeName(id)}`)).join('')}${extra.length?`<button class="crm-fn mais" data-act="pop" data-pop="crm-pipes" aria-haspopup="dialog">Mais ${extra.length}${ic('chevron-down','s')}</button>`:''}<button class="iconbtn crm-fi" data-act="pop" data-pop="crm-pipes" aria-haspopup="dialog" aria-expanded="${st.pop?.k==='crm-pipes'}" aria-label="Sobre os funis" data-tip="Etapas e valores de cada funil">${ic('info','s')}</button></div>`}
function vrowHtml(){
 const s=crmEnsure(),u=s.ui,pp=PIPE(),a=pp!=='all'&&AG(pp),cv=curView(),dirty=vDirty();
 const tabs=[...VWP().map(v=>({id:v[0],n:v[1],snap:SNAP0(),pred:v[3]})),...s.views.filter(v=>v.pipe===pp).map(v=>({id:v.id,n:v.n,snap:v.snap,own:1,pred:(VWA.find(x=>x[0]===v.base)||[])[3]}))];
 const tab=t=>{const on=u.vw===t.id,n=s.leads.filter(l=>viewMatch(l,t.snap,t.pred,pp)).length;
  return `<span class="crm-vw${on?' on':''}"><button class="crm-vt${on?' on':''}" aria-pressed="${on}" data-act="crm-vw" data-v="${t.id}" ${TIPV[t.id]?`data-tip="${TIPV[t.id]}"`:''}>${t.own?ic('bookmark','s'):''}<span>${esc(t.n)}</span><span class="n num">${n}</span></button>${on&&t.own?`<button class="crm-vm" data-act="pop" data-pop="crm-vmenu" data-id="${t.id}" aria-haspopup="menu" aria-expanded="${st.pop?.k==='crm-vmenu'}" aria-label="Opções da visão ${esc(t.n)}">${ic('ellipsis','s')}</button>`:''}</span>`};
 return `<div class="crm-vrow"><div class="crm-vtabs" role="group" aria-label="Visões ${a?'do funil '+(art(a)==='a'?'da ':'do ')+esc(a.name):'de todos os funis'}">${tabs.map(tab).join('')}</div>
  <div class="crm-vact" aria-live="polite">${dirty?cv.b?`<button class="btn s sm" data-act="crm-vnewopen" data-pop="crm-vnew" aria-haspopup="dialog">${ic('bookmark','s')}Salvar visão</button>`:`<button class="btn s sm" data-act="crm-vsave" data-tip="Guarda as mudanças em ${esc(cv.n)}">Atualizar visão</button>`:`<button class="iconbtn" data-act="crm-vnewopen" data-pop="crm-vnew" aria-haspopup="dialog" aria-label="Nova visão" data-tip="Nova visão: guarda a busca, os filtros e o jeito de ver">${ic('plus','s')}</button>`}</div></div>`}
POPS['crm-pipes']=()=>{const s=crmEnsure(),pp=PIPE();
 const row=(id,face_,n,sub,cnt,val)=>`<button class="crm-pr" data-act="crm-pipe" data-v="${id}" aria-pressed="${pp===id}">${face_}<span class="tx"><b>${n}</b><span>${sub}</span></span><span class="crm-cnt"><b class="num">${cnt}</b><span class="num">${val}</span></span>${pp===id?ic('check','s'):'<i class="ck"></i>'}</button>`;
 const tot=s.leads,ags=pipeAgs();
 return `<div class="crm-pp" role="dialog" aria-label="Escolher funil"><h4>Funis</h4>
  ${row('all',`<span class="crm-pall">${ic('kanban','s')}</span>`,'Todos os funis','Etapas em comum a todos',tot.length,rs(tot.filter(isOpen).reduce((x,l)=>x+l.v,0)))}
  ${ags.map(id=>{const a=AG(id),L=tot.filter(l=>l.ag===id);return row(id,face(a,30),`${esc(a.name)}`,`${esc(pipeName(id))} · ${pipeStages(id).length} etapas`,L.length,rs(L.filter(isOpen).reduce((x,l)=>x+l.v,0)))}).join('')}
  <p class="crm-ppn">${ic('info','s')}<span>As etapas de cada funil ficam na página do IAgente, em CRM. Quem ainda não tem funil próprio usa Todos os funis.</span>${pp!=='all'?` <button class="crm-lnk" data-act="crm-pipeedit" data-id="${pp}">Ver as etapas ${art(AG(pp))==='a'?'da':'do'} ${esc(AGN(pp))}</button>`:''}</p></div>`};
POPS['crm-vnew']=()=>{const pp=PIPE(),cv=curView(),base=cv.b?(VWP().find(v=>v[0]===cv.id)||[])[1]:cv.n;const sug=(pp!=='all'?AGN(pp)+' · ':'')+(base&&base!=='Tudo'?base:'Minha visão');
 return `<form class="crm-vn" data-form="crm-vnew"><label for="crm-vn-i">Nome da visão</label><input class="inp" id="crm-vn-i" name="n" value="${esc(sug)}" maxlength="40" autocomplete="off"><p class="small" id="crm-vn-h">Guarda a busca, os filtros, a ordem e a forma de ver${pp!=='all'?`, no funil ${art(AG(pp))==='a'?'da':'do'} ${esc(AGN(pp))}`:''}.</p><p class="crm-vn-err hide" id="crm-vn-err">${ic('circle-alert','s')}Dê um nome para a visão.</p><div class="ft"><button type="button" class="btn g sm" data-act="closepop">Cancelar</button><button class="btn p sm" type="submit">Salvar visão</button></div></form>`};
POPS['crm-vmenu']=p=>{const v=S().views.find(x=>x.id===p.id);if(!v)return '';
 return `${vDirty()?`<button class="pi" data-act="crm-vundo">${ic('undo-2')}Voltar como estava</button><button class="pi" data-act="crm-vcomo">${ic('bookmark')}Salvar como nova visão</button><hr>`:''}<button class="pi" data-act="crm-vren" data-id="${v.id}">${ic('pencil')}Renomear</button><button class="pi danger" data-act="crm-vdel" data-id="${v.id}">${ic('trash-2')}Excluir visão</button>`};
POPS['crm-vren']=p=>{const v=S().views.find(x=>x.id===p.id);if(!v)return '';return `<form class="crm-vn" data-form="crm-vren" data-id="${v.id}"><label for="crm-vr-i">Novo nome</label><input class="inp" id="crm-vr-i" name="n" value="${esc(v.n)}" maxlength="40" autocomplete="off"><p class="crm-vn-err hide" id="crm-vn-err">${ic('circle-alert','s')}Dê um nome para a visão.</p><div class="ft"><button type="button" class="btn g sm" data-act="closepop">Cancelar</button><button class="btn p sm" type="submit">Renomear</button></div></form>`};


/* ---------- estilos da área ---------- */
{const s=document.createElement('style');s.textContent=`
.crm-sd{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}
.ag-sec h3:has(.os-sto){display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ag-sec h3 .os-stn{font-size:13px;color:var(--t2);font-weight:400}.ag-sec h3 .os-sto{margin-left:auto}
.crm-sdst{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}.crm-sdst li{display:grid;grid-template-columns:minmax(0,1fr) 90px 28px;align-items:center;gap:10px;font-size:14px}.crm-sdst .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.crm-sdst .b{height:6px;border-radius:3px;background:var(--s3);overflow:hidden}.crm-sdst .b i{display:block;height:100%;background:var(--sc);border-radius:3px}.crm-sdst b{text-align:right;font-weight:500}
.crm-sdnx{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:2px}.crm-sdnx a{display:flex;flex-direction:column;gap:2px;padding:10px 12px;margin:0 -12px;border-radius:12px;color:var(--t1);text-decoration:none}.crm-sdnx a:hover{background:var(--s2)}.crm-sdnx b{font-weight:500}.crm-sdnx span{font-size:13px;color:var(--t2)}.crm-sdnx span.crm-late{color:var(--warn-ink)}
.crm-pipe{margin:28px 0 0;display:flex;flex-direction:column;gap:14px}
.crm-psel{display:flex;align-items:center;gap:12px;align-self:flex-start;max-width:100%;min-height:56px;padding:8px 14px 8px 8px;border:1px solid var(--line2);border-radius:16px;background:var(--s1);color:var(--t1);font:inherit;cursor:pointer;text-align:left;transition:border-color .15s,background .15s}
.crm-psel:hover{border-color:rgba(255,255,255,.22)}.crm-psel>svg{color:var(--t2);flex:none;margin-left:6px}
.crm-psel .tx{display:flex;flex-direction:column;min-width:0}.crm-psel b{font-size:17px;font-weight:500;letter-spacing:-.01em;line-height:1.25}.crm-psel .tx>span{font-size:13px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.crm-psel img,.crm-pr img{border-radius:50%;flex:none}
.crm-pall{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--s3);color:var(--t1);flex:none}.crm-pr .crm-pall{width:30px;height:30px}
.crm-vrow{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);min-height:44px}
.crm-vtabs{display:flex;gap:2px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;align-self:stretch;align-items:stretch}.crm-vtabs::-webkit-scrollbar{display:none}
.crm-vt{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 12px;border:0;background:none;color:var(--t2);font:inherit;font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap;position:relative}
.crm-vt:hover{color:var(--t1)}.crm-vt svg{width:15px;height:15px}
.crm-vt .n{font-size:12px;color:var(--t3);background:var(--s3);border-radius:999px;padding:0 7px;line-height:19px}
.crm-vt.on{color:var(--t1)}.crm-vt.on:after{content:"";position:absolute;left:10px;right:10px;bottom:-1px;height:2px;border-radius:2px;background:var(--t1)}
.crm-vm{width:32px;height:32px;margin:auto 4px auto -6px;border:0;border-radius:8px;background:none;color:var(--t2);display:grid;place-items:center;cursor:pointer;flex:none}.crm-vm:hover{background:var(--s3);color:var(--t1)}
.crm-vact{display:flex;align-items:center;gap:6px;flex:none}
.crm-vch{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--t2);margin-right:2px}.crm-vch svg{width:14px;height:14px}
.crm-pipe+.crm-bar{margin-top:16px}
.crm-pp{width:380px;max-width:calc(100vw - 32px);padding:6px}.crm-pp h4{font-size:12px;color:var(--t3);font-weight:500;margin:6px 8px 6px}
.crm-pr{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 10px;border:0;border-radius:12px;background:none;color:var(--t1);font:inherit;text-align:left;cursor:pointer}
.crm-pr:hover,.crm-pr[aria-pressed=true]{background:var(--s3)}
.crm-pr .tx{flex:1;min-width:0;display:flex;flex-direction:column}.crm-pr b{font-weight:500;font-size:14px}.crm-pr .tx span{font-size:12.5px;color:var(--t2)}
.crm-pr .crm-cnt{display:flex;flex-direction:column;align-items:flex-end;font-size:12.5px;color:var(--t2)}.crm-pr .crm-cnt b{font-size:14px;color:var(--t1)}
.crm-pr>svg,.crm-pr .ck{width:16px;height:16px;flex:none}
.crm-ppn{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12.5px;color:var(--t2);border-top:1px solid var(--line);margin:8px 0 0;padding:10px 8px 4px}.crm-ppn svg{width:14px;height:14px}
.crm-lnk{border:0;background:none;padding:0;color:var(--t1);font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;min-height:28px}
.crm-vn{width:320px;max-width:calc(100vw - 32px);padding:12px;display:flex;flex-direction:column;gap:8px}.crm-vn label{font-size:13px;font-weight:500}.crm-vn .ft{display:flex;justify-content:flex-end;gap:8px;margin-top:4px}
.crm-vn-err{display:flex;gap:6px;align-items:center;font-size:13px;color:var(--danger-ink)}
.crm-board{grid-template-columns:repeat(var(--ncol,5),minmax(228px,1fr))!important}.crm-ch b{min-width:0;overflow:hidden;text-overflow:ellipsis}.crm-ch .s{flex:none}
@media(max-width:767px){.crm-psel{align-self:stretch}.crm-vrow{flex-wrap:wrap;border-bottom:0}.crm-vtabs{flex:1 1 100%;border-bottom:1px solid var(--line)}.crm-vact{flex:1 1 100%;justify-content:flex-end}.crm-board{grid-template-columns:repeat(var(--ncol,5),84vw)!important}}
html.a11y-light .crm-psel:hover{border-color:rgba(20,20,20,.25)}html.a11y-light .crm-vt.on:after{background:#141414}
.crm-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:24px 0 12px}
.crm-bar .search{width:260px}
.crm-bar .grow{flex:1}
.crm-sum{font-size:13px;color:var(--t2)}
.crm-sum b{color:var(--t1);font-weight:600}
.crm-fc{font-size:12px;font-weight:600;background:var(--s4);color:var(--t1);border-radius:999px;padding:0 6px;line-height:18px}
.crm-applied{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:0 0 14px}
.crm-applied .chip{height:28px;font-size:13px}
.crm-applied .chip b{font-weight:500;color:var(--t2)}
.crm-note{display:flex;gap:6px;align-items:center;font-size:13px;color:var(--t3);margin-top:20px}
.crm-board{display:grid;grid-template-columns:repeat(5,minmax(228px,1fr));gap:14px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin}
.crm-col{display:flex;flex-direction:column;min-height:240px;border-radius:var(--r3);transition:background .15s}
.crm-col.over{background:rgba(255,255,255,.025);box-shadow:inset 0 0 0 1px var(--line2)}
.crm-ch{display:flex;align-items:center;gap:8px;padding:4px 4px 10px;border-bottom:1px solid var(--line);margin-bottom:10px}
.crm-ch b{font-size:14px;font-weight:600;white-space:nowrap}
.crm-ch .n{font-size:12px;color:var(--t3)}
.crm-ch .s{margin-left:auto;font-size:13px;color:var(--t2);white-space:nowrap}
.crm-cards{display:flex;flex-direction:column;gap:8px}
.crm-card{display:block;text-decoration:none;background:var(--s1);border:1px solid var(--line);border-radius:var(--r2);padding:12px 12px 10px;color:var(--t1);transition:border-color .15s,background .15s;cursor:pointer}
.crm-card:hover{border-color:var(--line2);background:#161616}
.crm-card.drag{opacity:.45}
.crm-card .t{font-weight:600;font-size:14px;line-height:1.3}
.crm-card .e{font-size:13px;color:var(--t2);margin-top:2px;line-height:1.35}
.crm-card .r{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
.crm-card .v{font-size:14px;font-weight:500}
.crm-card .m{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--t2)}
.crm-card .m svg{width:14px;height:14px}
.crm-card .nx{display:flex;gap:6px;align-items:flex-start;font-size:12px;color:var(--t2);margin-top:10px;padding-top:9px;border-top:1px solid var(--line);line-height:1.4}
.crm-card .nx svg{width:13px;height:13px;margin-top:2px}
.crm-card .nx.late{color:var(--warn-ink)}
.crm-add{display:flex;align-items:center;gap:6px;justify-content:center;width:100%;margin-top:8px;height:32px;border:1px dashed var(--line2);border-radius:var(--r2);background:none;color:var(--t3);font-size:13px;cursor:pointer}
.crm-add:hover{color:var(--t1);border-color:rgba(255,255,255,.25)}
.crm-empty-col{font-size:13px;color:var(--t3);padding:14px 6px;text-align:center}
.crm-src{display:inline-flex;align-items:center;gap:6px;color:var(--t2);font-size:13px;white-space:nowrap}
.crm-ag{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
.crm-th{background:none;border:0;color:inherit;font:inherit;display:inline-flex;gap:4px;align-items:center;cursor:pointer;padding:0}
.crm-th:hover{color:var(--t1)}
.crm-th[aria-sort] {color:var(--t1)}
.tbl td .crm-nm b{font-weight:600;display:block}
.tbl td .crm-nm span{font-size:13px;color:var(--t2)}
.crm-late{color:var(--warn-ink)}
.crm-fp{width:330px;padding:6px}
.crm-fp h4{font-size:12px;color:var(--t3);font-weight:500;margin:8px 4px 6px}
.crm-fp .chips{padding:0 2px}
.crm-fp .ft{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:12px;padding:8px 2px 2px}
/* detalhe */
.crm-lh{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:20px}
.crm-lh .who{flex:1;min-width:220px}
.crm-lh h1{font-size:26px;letter-spacing:-.02em}
.crm-lh .sub{color:var(--t2);font-size:15px;margin-top:2px}
.crm-steps{display:flex;flex-wrap:wrap;gap:2px;background:var(--s1);border:1px solid var(--line2);border-radius:var(--r2);padding:2px;width:max-content;max-width:100%}
.crm-steps button{display:inline-flex;align-items:center;gap:7px;background:none;border:0;border-radius:var(--r1);padding:0 12px;height:30px;cursor:pointer;color:var(--t2);font-weight:500;font-size:13px}
.crm-steps button:hover{color:var(--t1)}
.crm-steps button[aria-pressed=true]{background:var(--s3);color:var(--t1)}
.crm-lead{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:40px;margin-top:28px}
.crm-h3{font-size:14px;font-weight:600;margin:0 0 12px;display:flex;align-items:center;gap:8px}
.crm-h3 svg{color:var(--t3)}
.crm-next{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);margin-bottom:32px}
.crm-next .tx{flex:1}
.crm-next b{font-weight:600}
.crm-tl{list-style:none;margin:0 0 36px;padding:0;position:relative}
.crm-tl:before{content:"";position:absolute;left:13px;top:6px;bottom:6px;width:1px;background:var(--line)}
.crm-tl li{position:relative;display:flex;gap:12px;align-items:flex-start;padding:7px 0}
.crm-tl .ico{width:27px;height:27px;border-radius:50%;background:var(--s2);border:1px solid var(--line);display:grid;place-items:center;color:var(--t2);flex:none;position:relative;z-index:1}
.crm-tl .ico svg{width:14px;height:14px}
.crm-tl .ico img{width:27px;height:27px}
.crm-tl .tx{font-size:14px;line-height:1.45;padding-top:3px}
.crm-tl .tm{font-size:12px;color:var(--t3)}
.crm-notes{display:flex;flex-direction:column;gap:10px;margin-top:14px}
.crm-nt{border-left:2px solid var(--line2);padding:2px 0 2px 12px;font-size:14px}
.crm-nt .tm{font-size:12px;color:var(--t3);margin-top:2px}
.crm-side .kv{grid-template-columns:84px minmax(0,1fr);font-size:14px;gap:12px 14px}
.crm-side dd{overflow-wrap:anywhere}
.crm-side .blk{padding-bottom:20px;margin-bottom:20px;border-bottom:1px solid var(--line)}
.crm-cv{display:flex;flex-direction:column;gap:10px}
.crm-cv .msg.ag{background:var(--s2)}
.crm-cv .msg.lead{background:var(--s3);align-self:flex-start}
.crm-cv .msg.me2{align-self:flex-end;background:rgba(45,221,0,.08);border-color:rgba(45,221,0,.25)}
.crm-cv .msg.ag2{align-self:flex-end}
.crm-pv{font-size:14px;color:var(--t2);margin-top:8px;border-left:2px solid var(--line2);padding-left:10px}
.crm-consq{display:flex;gap:12px;align-items:flex-start}
.crm-consq .tx{flex:1}
@media (max-width:1023px){.crm-lead{grid-template-columns:1fr;gap:28px}}
@media (max-width:767px){
 .crm-board{grid-template-columns:repeat(5,84vw);scroll-snap-type:x mandatory}
 .crm-col{scroll-snap-align:start}
 .crm-bar .search{width:100%;order:3}
 .crm-bar .grow{display:none}
 .crm-steps button{height:40px}
}
`;document.head.appendChild(s)}

/* ---------- filtros ---------- */
function filtered(){
 const s=crmEnsure(),u=s.ui,cv=curView(),pred=(VWA.find(v=>v[0]===(cv.b?cv.id:cv.base))||[])[3];
 return s.leads.filter(l=>viewMatch(l,snapOf(u),pred,PIPE()));
}
const nFilters=()=>{const f=S().ui.f;return f.src.length+f.ag.length+(f.val?1:0)+(f.lk?1:0)};
function appliedHtml(){
 const f=S().ui.f;const c=[];
 f.src.forEach(v=>c.push(`<button class="chip" data-act="crm-f" data-k="src" data-v="${v}" aria-label="Tirar filtro de origem ${SRC[v][1]}">${srcIc(v)}<b>Origem:</b> ${SRC[v][1]}<span class="x">${ic('x','s')}</span></button>`));
 f.ag.forEach(v=>c.push(`<button class="chip" data-act="crm-f" data-k="ag" data-v="${v}" aria-label="Tirar filtro de IAgente ${esc(AGN(v))}">${face(v,18)}<b>IAgente:</b> ${esc(AGN(v))}<span class="x">${ic('x','s')}</span></button>`));
 if(f.val){const v=VALS.find(x=>x[0]===f.val);c.push(`<button class="chip" data-act="crm-f" data-k="val" data-v="${v[0]}" aria-label="Tirar filtro de valor">${ic('dollar-sign','s')}<b>Valor:</b> ${v[1]}<span class="x">${ic('x','s')}</span></button>`)}
 if(f.lk)c.push(`<button class="chip" data-act="crm-f" data-k="lk" data-v="${f.lk}" aria-label="Tirar filtro de motivo">${ic('circle-x','s')}<b>Motivo:</b> ${MOT[f.lk]}<span class="x">${ic('x','s')}</span></button>`);
 if(!c.length)return '';
 return `<div class="crm-applied">${c.join('')}<button class="btn g sm" data-act="crm-clear">Limpar filtros</button></div>`;
}
POPS['crm-filtros']=()=>{
 const f=S().ui.f,ags=[...new Set(S().leads.map(l=>l.ag))].filter(id=>AG(id));
 return `<div class="crm-fp"><h4>Origem</h4><div class="chips">${Object.entries(SRC).map(([k,[i,n]])=>`<button class="chip" data-act="crm-f" data-k="src" data-v="${k}" aria-pressed="${f.src.includes(k)}">${ic(i,'s')}${n}</button>`).join('')}</div>
 ${PIPE()==='all'?`<h4>IAgente que atende</h4><div class="chips">${ags.length?ags.map(id=>`<button class="chip" data-act="crm-f" data-k="ag" data-v="${id}" aria-pressed="${f.ag.includes(id)}">${face(id,18)}${esc(AGN(id))}</button>`).join(''):'<span class="small" style="padding:0 4px">Nenhum IAgente atende leads ainda.</span>'}</div>`:''}
 <h4>Valor</h4><div class="chips">${VALS.filter(([k])=>k!=='2mais'||f.val===k).map(([k,n])=>`<button class="chip" data-act="crm-f" data-k="val" data-v="${k}" aria-pressed="${f.val===k}">${n}</button>`).join('')}</div>
 <h4>Por que não fechou</h4><div class="chips">${Object.entries(MOT).map(([k,n])=>`<button class="chip" data-act="crm-f" data-k="lk" data-v="${k}" aria-pressed="${f.lk===k}">${n}</button>`).join('')}</div>
 <div class="ft"><button class="btn g sm" data-act="crm-clear">Limpar</button><button class="btn s sm" data-act="closepop">Pronto</button></div></div>`};

/* CRM do IAgente numa tela lateral (Início e menu do IAgente), do mesmo jeito que um app abre */
DRAWERS['crm-side']=d=>{const a=AG(d.id);if(!a)return null;const L=S().leads.filter(l=>l.ag===a.id),stg=pipeStages(a.id),open=L.filter(isOpen);
 const next=open.filter(l=>l.nd).sort((x,y)=>x.nd-y.nd).slice(0,4);const mx=Math.max(1,...stg.map(([k])=>L.filter(l=>l.stage===k).length));
 return {t:`CRM ${art(a)==='a'?'da':'do'} ${a.name}`,icon:'kanban',b:`<div class="crm-sd2"><p class="small">${esc(pipeName(a.id))} · ${L.length} ${L.length===1?'lead':'leads'} · <b class="num">${rs(open.reduce((x,l)=>x+l.v,0))}</b> em aberto</p>
  <ol class="crm-sdst" aria-label="Etapas">${stg.map(([k,n])=>{const it=L.filter(l=>l.stage===k);return `<li style="--sc:${SC(k)}"><span class="n">${esc(n)}</span><span class="b" aria-hidden="true"><i style="width:${Math.round(it.length/mx*100)}%"></i></span><b class="num">${it.length}</b></li>`}).join('')}</ol>
  <p class="hx-lb" style="margin-top:22px">Próximas ações</p>${next.length?`<ul class="crm-sdnx">${next.map(l=>{const dd=due(l.nd);return `<li><a href="#lead-${l.id}" data-act="closedrawer"><b>${esc(l.n)}</b><span>${esc(l.next)}</span><span class="${dd.late?'crm-late':''}">${dd.late?`Atrasada ${dd.t==='ontem'?'desde ontem':dd.t}`:dd.t[0].toUpperCase()+dd.t.slice(1)} · ${esc(SNa(l.stage,l.ag))}</span></a></li>`}).join('')}</ul>`:`<p class="muted">Nada marcado.</p>`}</div>`,
 f:`<button class="btn g" data-act="crm-pipeedit" data-id="${a.id}">Ver as etapas</button><button class="btn p" data-act="crm-open" data-id="${a.id}">Abrir o funil no CRM${ic('arrow-right','s')}</button>`}};
/* aba de visão ativa sempre à vista na fileira (celular), sem mexer na rolagem da página */
new MutationObserver(()=>{const r=document.querySelector('.crm-vtabs'),a=r&&r.querySelector('.crm-vt.on');if(!a||r.dataset.k===a.dataset.v)return;r.dataset.k=a.dataset.v;const rr=r.getBoundingClientRect(),ar=a.getBoundingClientRect();if(ar.left<rr.left||ar.right>rr.right)r.scrollLeft+=ar.left-rr.left-(rr.width-ar.width)/2}).observe(document.documentElement,{childList:true,subtree:true});
/* ---------- Quadro, Panorama e Lista ---------- */
/* rosto parado para os pequenos: o rosto vivo mede a tela a cada foto, e com 150 cartões isso travava por 2 segundos */
const rosto=(a,z)=>face(a,z).replace(/<\/?iagente-vivo[^>]*>/g,'');
const PC=30;/* cartões por coluna de cada vez */
const u_vw=()=>vEff()==='panorama';
const quando=l=>{const d=due(l.nd),o=isOpen(l);return l.nd?`<span class="crm-due${o&&d.late?' late':d.today&&o?' hoje':''}">${o&&d.late?ic('clock','s'):''}${o&&d.late?`<span class="sr">Atrasado, era </span>`:''}${d.t}</span>`:''};
const motivo=(l,cls)=>LOST(l)?`<span class="mt">${esc(l.lost||MOT[l.lk])}</span>`:can('responder')?`<button class="crm-mot" data-act="crm-lost" data-id="${l.id}">Anotar o motivo</button>`:'<span class="mt">Motivo não anotado</span>';
function cardHtml(l){
 const a=AG(l.ag),todos=PIPE()==='all';
 return `<article class="crm-card ${window._crmDrop===l.id?'dropped':''}" draggable="${can('responder')}" data-id="${l.id}">
  <div class="l1"><a class="t" href="#lead-${l.id}" draggable="false">${esc(l.n)}</a><span class="v num">${rs(l.v)}</span></div>
  <div class="l2"><span class="e">${esc(l.emp)}</span><span class="m"><span data-tip="Veio por ${SRC[l.src][1]}">${srcIc(l.src,16)}</span>${l.eu?`<span data-tip="Com você">${EU(18)}</span>`:a&&todos?`<span data-tip="Com ${esc(a.name)}">${rosto(a,18)}</span>`:''}</span></div>
  <div class="l3">${l.stage==='perdido'?motivo(l):`<span class="nx">${esc(l.next||'Sem próxima ação')}</span>${quando(l)}`}</div>
  <button class="iconbtn crm-cm" data-act="pop" data-pop="crm-lead" data-id="${l.id}" aria-label="Ações de ${esc(l.n)}">${ic('ellipsis','s')}</button>
 </article>`;
}
/* no quadro, quem precisa de ação primeiro vem em cima */
const urg=l=>isOpen(l)?(l.nd||9e14):9e15-MV(l);
function boardHtml(list){
 const pp=PIPE(),stg=pipeStages(pp),a=pp!=='all'&&AG(pp),u=S().ui,ed=can('responder');
 return `<div class="crm-board" role="list" aria-label="${a?'Funil '+(art(a)==='a'?'da ':'do ')+esc(a.name):'Todos os funis'}" style="--ncol:${stg.length}">${stg.map(([k,n])=>{const it=list.filter(l=>l.stage===k).sort((x,y)=>urg(x)-urg(y)),sum=it.reduce((x,l)=>x+l.v,0),lim=(u.lim&&u.lim[k])||PC,rest=it.length-lim;
  return `<section class="crm-col" style="--sc:${SC(k)}" data-stage="${k}" role="listitem" aria-label="${n}, ${it.length} ${it.length===1?'lead':'leads'}"><div class="crm-ch">${sdot(k)}<b>${n}</b><span class="n num">${it.length}</span><span class="s num">${it.length?rs(sum):''}</span>${(k==='novo'||k==='conversa')&&ed?`<button class="iconbtn crm-plus" data-act="crm-new" data-s="${k}" aria-label="Novo lead em ${n}" data-tip="Novo lead">${ic('plus','s')}</button>`:''}</div>
  <div class="crm-cards">${it.slice(0,lim).map(cardHtml).join('')||`<div class="crm-empty-col">${k==='novo'?'Nenhum lead novo':k==='perdido'?'Nenhum perdido':ed?'Arraste um lead para cá':'Nenhum lead'}</div>`}${rest>0?`<button class="crm-mais" data-act="crm-lim" data-k="${k}">Mostrar mais ${Math.min(rest,PC)}<span class="num">de ${rest}</span></button>`:''}</div></section>`}).join('')}</div>`;
}
/* ---------- Panorama: cada ponto é um cliente ---------- */
const st4=l=>l.stage==='fechado'?'w':l.stage==='perdido'?'x':l.nd&&dayDiff(l.nd)<0?'a':l.nd&&dayDiff(l.nd)===0?'h':'';
const S4N={w:'fechado',x:'perdido',a:'atrasado',h:'para hoje','':'em dia'};
const ORD={a:0,h:1,'':2,w:3,x:4};
/* a frase de cada etapa diz o que olhar primeiro, e é também um atalho */
function dica(k,it){
 if(!it.length)return '';const late=it.filter(l=>st4(l)==='a').length;
 if(k==='proposta'){const n=it.filter(l=>Date.now()-MV(l)>7*D).length;if(n>2&&VWP().some(v=>v[0]==='semresp'))return `<button class="pm-i" data-act="crm-vw" data-v="semresp"><b class="num">${n}</b> sem resposta há 7 dias</button>`}
 if(k==='perdido'){const c={};it.forEach(l=>{if(l.lk)c[l.lk]=(c[l.lk]||0)+1});const t=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];if(t&&it.length>4)return `<button class="pm-i" data-act="crm-lk" data-v="${t[0]}"><b class="num">${t[1]}</b> ${({preco:'acharam caro',prazo:'por causa da data',outro:'foram para outro',sumiu:'pararam de responder',mudou:'desistiram'})[t[0]]}</button>`}
 if(k==='fechado'){const n=it.filter(l=>l.camp).length;if(n>2)return `<button class="pm-i" data-act="crm-vw" data-v="festa"><b class="num">${n}</b> da Festa em família</button>`}
 return late?`<span class="pm-i"><b class="num">${late}</b> ${late===1?'atrasado':'atrasados'}</span>`:'<span class="pm-i">Tudo em dia</span>'}
function mapaHtml(list0){const u=S().ui,stg=pipeStages(PIPE());
 return `<div class="pm-map" role="group" aria-label="Onde estão os clientes. Escolha uma etapa para ver só ela na lista" style="--ncol:${stg.length}">${stg.map(([k,n])=>{const it=list0.filter(l=>l.stage===k).sort((a,b)=>ORD[st4(a)]-ORD[st4(b)]||b.v-a.v),on=u.stg===k;
  return `<section class="pm-s${on?' on':u.stg?' off':''}" style="--sc:${SC(k)}"><button class="pm-h" data-act="crm-stg" data-v="${k}" aria-pressed="${on}">${sdot(k)}<b>${n}</b><span class="n num">${it.length}</span><span class="s num">${rs(it.reduce((x,l)=>x+l.v,0))}</span></button>
  <div class="pm-d" aria-hidden="true">${it.map(l=>`<i class="${st4(l)}" data-id="${l.id}"></i>`).join('')}</div>${dica(k,it)}</section>`}).join('')}</div>`}
const GRP={acao:['Próxima ação',[['a','Atrasados',l=>isOpen(l)&&l.nd&&dayDiff(l.nd)<0],['h','Para hoje',l=>isOpen(l)&&l.nd&&dayDiff(l.nd)===0],['s','Nos próximos 7 dias',l=>isOpen(l)&&l.nd&&dayDiff(l.nd)>0&&dayDiff(l.nd)<=7],['d','Mais para frente',l=>isOpen(l)&&l.nd&&dayDiff(l.nd)>7],['n','Sem próxima ação',l=>isOpen(l)&&!l.nd],['w','Fechados nos últimos 30 dias',l=>l.stage==='fechado'],['x','Perdidos nos últimos 30 dias',l=>l.stage==='perdido']]],
 etapa:['Etapa',null],src:['Origem',null],ag:['IAgente',null]};
function grupos(list){const u=S().ui,g=u.grp||'acao';
 if(g==='etapa')return pipeStages(PIPE()).map(([k,n])=>[k,n,list.filter(l=>l.stage===k)]);
 if(g==='src')return Object.entries(SRC).map(([k,[,n]])=>[k,n,list.filter(l=>l.src===k)]);
 if(g==='ag')return pipeAgs().map(id=>[id,AGN(id),list.filter(l=>l.ag===id)]);
 return GRP.acao[1].map(([k,n,f])=>[k,n,list.filter(f)])}
const sel=()=>st.crmSel||(st.crmSel=[]);
const chk=(l)=>can('responder')?`<label class="crm-ck"><input type="checkbox" data-ck="1" data-id="${l.id}" ${sel().includes(l.id)?'checked':''} aria-label="Selecionar ${esc(l.n)}"><i aria-hidden="true">${ic('check','s')}</i></label>`:'<span></span>';
function linha(l){const a=AG(l.ag);
 return `<div class="pm-r${sel().includes(l.id)?' sel':''}" data-id="${l.id}">${chk(l)}<a class="q" href="#lead-${l.id}"><b>${esc(l.n)}</b><span>${esc(l.emp)}</span></a><span class="et">${sdot(l.stage)}<span>${esc(PIPE()==='all'?SN(l.stage):SNa(l.stage,l.ag))}</span></span><span class="nx">${l.stage==='perdido'?motivo(l):esc(l.next||'Sem próxima ação')}</span><span class="pm-qd">${isOpen(l)?quando(l):`<span class="crm-due">${rel(MV(l))}</span>`}</span><span class="v num">${rs(l.v)}</span><span class="sr2"><span data-tip="Veio por ${SRC[l.src][1]}">${srcIc(l.src,16)}</span>${l.eu?`<span data-tip="Com você">${EU(20)}</span>`:a&&PIPE()==='all'?`<span data-tip="Com ${esc(a.name)}">${rosto(a,20)}</span>`:''}</span><button class="iconbtn" data-act="pop" data-pop="crm-lead" data-id="${l.id}" aria-label="Ações de ${esc(l.n)}">${ic('ellipsis','s')}</button></div>`}
const P1=8,P2=25;
function panoramaHtml(list){const u=S().ui,base=(()=>{const x={...snapOf(u),stg:''},cv=curView(),p=(VWA.find(v=>v[0]===(cv.b?cv.id:cv.base))||[])[3];return S().leads.filter(l=>viewMatch(l,x,p,PIPE()))})();
 const G=grupos(list).filter(g=>g[2].length);let ab=0;const g0=u.grp||'acao';
 const body=G.map(([k,n,it])=>{const key=g0+k,def=G.length<3||ab<2;if(def)ab++;const open=key in u.og?u.og[key]:def,lim=(u.lim&&u.lim[key])||P1,ord=it.sort((x,y)=>g0==='acao'&&(k==='w'||k==='x')?MV(y)-MV(x):(x.nd||9e14)-(y.nd||9e14)||y.v-x.v),rest=it.length-lim,all=it.every(l=>sel().includes(l.id));
  return `<section class="pm-g" aria-label="${esc(n)}"><div class="pm-gh">${can('responder')?`<label class="crm-ck"><input type="checkbox" data-ck="g" data-k="${k}" ${all?'checked':''} aria-label="Selecionar todos em ${esc(n)}"><i aria-hidden="true">${ic('check','s')}</i></label>`:''}<button class="pm-tg" data-act="crm-og" data-k="${key}" data-o="${open?1:0}" aria-expanded="${open}">${ic('chevron-down','s')}${g0==='etapa'?sdot(k):g0==='src'?srcIc(k,16):g0==='ag'?rosto(k,20):`<i class="pm-k ${k==='w'||k==='x'||k==='a'||k==='h'?k:''}"></i>`}<b>${esc(n)}</b><span class="n num">${it.length}</span></button><span class="s num">${rs(it.reduce((x,l)=>x+l.v,0))}</span></div>
  ${open?`<div class="pm-rs">${ord.slice(0,lim).map(linha).join('')}${rest>0?`<button class="crm-mais" data-act="crm-lim" data-k="${key}">Mostrar mais ${Math.min(rest,P2)}<span class="num">de ${rest}</span></button>`:''}</div>`:''}</section>`}).join('');
 return `${mapaHtml(base)}<div class="pm-bar"><div class="pm-leg" aria-hidden="true"><span><i class="a"></i>Atrasado</span><span><i class="h"></i>Para hoje</span><span><i></i>Em dia</span><span class="dc">Cada ponto é um cliente</span></div><span class="grow"></span>${u.stg?`<button class="chip" data-act="crm-stg" data-v="${u.stg}" aria-label="Voltar a ver todas as etapas">${sdot(u.stg)}Só ${esc((pipeStages(PIPE()).find(x=>x[0]===u.stg)||[,''])[1])}<span class="x">${ic('x','s')}</span></button>`:''}<button class="btn g sm" data-act="pop" data-pop="crm-grp" aria-haspopup="menu" aria-expanded="${st.pop?.k==='crm-grp'}">Separar por <b>${GRP[g0][0].toLowerCase()}</b>${ic('chevron-down','s')}</button></div><div class="pm-l">${body||vazioHtml()}</div>`}
POPS['crm-grp']=()=>{const g=S().ui.grp||'acao';return Object.entries(GRP).filter(([k])=>k!=='ag'||PIPE()==='all').map(([k,[n]])=>`<button class="pi" role="menuitemradio" aria-checked="${g===k}" data-act="crm-grp" data-v="${k}"><span class="pi-sd">${g===k?ic('check','s'):''}</span>${n}</button>`).join('')};
/* ações para vários de uma vez */
function loteHtml(){const n=sel().length;if(!n)return '';const L=S().leads.filter(l=>sel().includes(l.id)),v=L.reduce((x,l)=>x+l.v,0);
 return `<div class="crm-lote" role="toolbar" aria-label="Ações para os selecionados"><span><b class="num">${n}</b> ${n===1?'selecionado':'selecionados'} <span class="t2 num">${rs(v)}</span></span><button class="btn s sm" data-act="pop" data-pop="crm-lmover" aria-haspopup="menu">${ic('arrow-right-left','s')}Mover</button><button class="btn s sm" data-act="pop" data-pop="crm-lpassar" aria-haspopup="menu">${ic('bot','s')}Passar para</button><button class="btn s sm" data-act="crm-lhoje">${ic('calendar-check','s')}Falar hoje</button><button class="iconbtn" data-act="crm-lx" aria-label="Limpar a seleção" data-tip="Limpar">${ic('x','s')}</button></div>`}
POPS['crm-lmover']=()=>pipeStages(PIPE()).map(([k,n])=>`<button class="pi" data-act="crm-lmover" data-v="${k}"><span class="pi-sd">${sdot(k)}</span>${n}</button>`).join('');
POPS['crm-lpassar']=()=>O().agents.map(a=>`<button class="pi" data-act="crm-lpassar" data-v="${a.id}">${rosto(a,24)}<span>${esc(a.name)}<span class="sub">${esc(a.role)}</span></span></button>`).join('');
const PL=50;
function listHtml(list){
 const u=S().ui,[sk,sd]=u.sort,ed=can('responder');
 const key={n:l=>l.n.toLowerCase(),stage:l=>STAGES.findIndex(s=>s[0]===l.stage),v:l=>l.v,src:l=>SRC[l.src][1],ag:l=>AGN(l.ag),nd:l=>isOpen(l)?l.nd||9e14:9e15};
 const rows=[...list].sort((a,b)=>{const x=key[sk](a),y=key[sk](b);return (x>y?1:x<y?-1:0)*sd}),lim=(u.lim&&u.lim.lista)||PL,rest=rows.length-lim;
 const th=(k,n,r)=>`<th${sk===k?` aria-sort="${sd>0?'ascending':'descending'}"`:''}${r?' class="r"':''}><button class="crm-th" data-act="crm-sort" data-k="${k}">${n}${ic(sk===k?(sd>0?'arrow-up':'arrow-down'):'arrow-up-down','s')}</button></th>`;
 return `<table class="tbl stack crm-tb"><thead><tr>${ed?'<th class="ck"><span class="sr">Selecionar</span></th>':''}${th('n','Lead')}${th('stage','Etapa')}${th('nd','Próxima ação')}${th('v','Valor',1)}${th('src','Origem')}${PIPE()==='all'?th('ag','IAgente'):''}</tr></thead><tbody>
 ${rows.slice(0,lim).map(l=>{const a=AG(l.ag);return `<tr class="click${sel().includes(l.id)?' sel':''}" data-act="crm-row" data-id="${l.id}">
  ${ed?`<td class="ck">${chk(l)}</td>`:''}<td class="q"><a class="crm-nm2" href="#lead-${l.id}"><b>${esc(l.n)}</b><span>${esc(l.emp)}</span></a></td>
  <td class="e"><span class="et">${sdot(l.stage)}${esc(SNa(l.stage,l.ag))}</span></td>
  <td class="x"><span class="nxl"><span class="nx">${l.stage==='perdido'?motivo(l):esc(l.next||'Sem próxima ação')}</span>${isOpen(l)?quando(l):''}</span></td>
  <td class="num r v">${rs(l.v)}</td>
  <td class="o"><span class="crm-src">${srcIc(l.src,16)}${SRC[l.src][1]}</span></td>
  ${PIPE()==='all'?`<td class="g">${l.eu?`<span class="crm-ag">${EU(20)}Com você</span>`:a?`<span class="crm-ag">${rosto(a,20)}${esc(a.name)}</span>`:'<span class="muted">Ninguém</span>'}</td>`:''}
 </tr>`}).join('')}</tbody></table>${rest>0?`<button class="crm-mais" data-act="crm-lim" data-k="lista">Mostrar mais ${Math.min(rest,PL)}<span class="num">de ${rest}</span></button>`:''}`;
}
function vazioHtml(){const u=S().ui,tot=S().leads.filter(l=>PIPE()==='all'||l.ag===PIPE()).length,filt=u.q||nFilters()||u.stg;
 return filt?`<div class="empty"><div class="eic">${ic('search')}</div><h3>Nenhum lead com ${u.q?`“${esc(u.q)}”`:'esses filtros'}</h3><p>${tot===1?'O lead deste funil continua':`Os ${tot} leads deste funil continuam`} aqui. É só limpar a busca.</p><button class="btn s" data-act="crm-clear">Limpar busca e filtros</button></div>`
 :`<div class="empty"><div class="eic">${ic('circle-check')}</div><h3>Nada nesta visão agora</h3><p>Quando um lead se encaixar aqui, ele aparece sozinho.</p><button class="btn s" data-act="crm-vw" data-v="tudo">Ver todos</button></div>`}
function bodyHtml(){
 const list=filtered(),v=vEff();
 if(!list.length&&v!=='panorama')return vazioHtml();
 return v==='lista'?listHtml(list):v==='panorama'?panoramaHtml(list):boardHtml(list);
}
function sumHtml(){const s=S(),list=filtered(),open=list.filter(l=>l.stage!=='fechado'&&l.stage!=='perdido');const tot=s.leads.filter(l=>PIPE()==='all'||l.ag===PIPE()).length;if(list.length===tot||u_vw())return '';
 const part=list.length===tot?`<b class="num">${list.length}</b> leads`:`<b class="num">${list.length}</b> de ${tot} leads`;
 return `${part} · <b class="num">${rs(open.reduce((x,l)=>x+l.v,0))}</b> em aberto`}
/* 3.28.1: os quatro números numa faixa baixa, uma linha só */
function kpiStrip(){
 const L=S().leads.filter(l=>PIPE()==='all'||l.ag===PIPE()),open=L.filter(l=>!['fechado','perdido'].includes(l.stage)),won=L.filter(l=>l.stage==='fechado'),lost=L.filter(l=>l.stage==='perdido');
 const late=open.filter(l=>l.nd&&dayDiff(l.nd)<0).length,today=open.filter(l=>l.nd&&dayDiff(l.nd)===0).length;
 const conv=won.length+lost.length?Math.round(won.length/(won.length+lost.length)*100)+'%':null;
 const it=(i,c,k,v,d,dc)=>`<div class="phx-ki" style="--kc:${c}" title="${k}: ${v}, ${d}"><span class="ki">${ic(i,'s')}</span><span class="kk">${k}</span><b class="num">${v}</b><span class="kd${dc?' '+dc:''}">${d}</span></div>`;
 return `<div class="phx-k" role="group" aria-label="Resumo do funil">${it('kanban','var(--area-2)','Em aberto',rs(open.reduce((x,l)=>x+l.v,0)),`${open.length} ${open.length===1?'lead':'leads'}`)}${it('handshake','var(--brand)','Fechado',rs(won.reduce((x,l)=>x+l.v,0)),`${won.length} ${won.length===1?'pedido':'pedidos'}`)}${it('target','var(--area-4)','Conversão',conv||'—',conv?`${won.length} de ${won.length+lost.length} decididos`:'nenhum fechado ainda')}${it('clock','var(--area-3)','Próximas ações',`${today} hoje`,late?`${late} ${late===1?'atrasada':'atrasadas'}`:'nenhuma atrasada',late?'down':'')}</div>`}
PAGES['crm']=()=>{
 const s=crmEnsure(),u=s.ui,nf=nFilters(),v=vEff();
 const op=s.leads.filter(l=>PIPE()==='all'||l.ag===PIPE()).filter(isOpen),lt=op.filter(l=>l.nd&&dayDiff(l.nd)<0).length,td=op.filter(l=>l.nd&&dayDiff(l.nd)===0).length;
 const head=phx({k:'crm',icon:'users',title:'CRM',sel:funisHtml(),sum:`<b class="num">${rs(op.reduce((x,l)=>x+l.v,0))}</b> em aberto · <b class="num">${td}</b> para hoje${lt?` · <b class="num crm-late">${lt}</b> ${lt===1?'atrasada':'atrasadas'}`:''}`,big:s.leads.length?kpiStrip():'',tog:!!s.leads.length,acts:s.leads.length?`<button class="btn p" data-act="crm-new">${ic('user-plus','s')}Novo lead</button>`:''});
 if(!s.leads.length)return head+`<div class="crm-zero"><div class="pm-map" aria-hidden="true" style="--ncol:5">${STAGES.map(([k,n],i)=>`<div class="pm-s" style="--sc:${SC(k)}"><span class="pm-h">${sdot(k)}<b>${n}</b></span><div class="pm-d">${'<i class="g"></i>'.repeat([21,16,11,7,4][i])}</div></div>`).join('')}</div><div class="tx"><h2>Seu funil começa com a primeira conversa</h2><p>Quando alguém de fora falar com um IAgente no WhatsApp ou no site, aparece aqui sozinho, com o valor e a próxima ação.</p><div class="row">${O().agents.length?`<button class="btn p" data-act="crm-new">${ic('user-plus','s')}Adicionar o primeiro lead</button>`:`<a class="btn p" href="#novo-iagente">Criar o primeiro IAgente</a><button class="btn s" data-act="crm-new">${ic('user-plus','s')}Adicionar um lead</button>`}</div></div></div>`;
 const vb=(k,i,n,t)=>`<button aria-pressed="${v===k}" data-act="crm-view" data-v="${k}" aria-label="${n}" data-tip="${t}">${ic(i,'s')}<span class="lb">${n}</span></button>`;
 return head+`
 <div class="crm-bar phx-tools">
  ${vrowHtml()}
  <span class="crm-sum" id="crm-sum" aria-live="polite">${sumHtml()}</span>
  <div class="seg" role="group" aria-label="Jeito de ver">${vb('quadro','kanban','Quadro','Cartões por etapa')}${vb('panorama','grid-2x2','Panorama','Cada cliente é um ponto. Bom para centenas')}${vb('lista','list','Lista','Tabela para ordenar')}</div>
  <label class="search"><span class="sr">Buscar leads</span>${ic('search','s')}<input class="inp" id="crm-q" type="search" aria-label="Buscar lead por nome, empresa ou telefone" placeholder="Buscar" value="${esc(u.q)}" data-act-input="crm-q" autocomplete="off"></label>
  <button class="btn s" data-act="pop" data-pop="crm-filtros" aria-haspopup="dialog" aria-expanded="${st.pop?.k==='crm-filtros'}">${ic('sliders-horizontal','s')}Filtros${nf?`<span class="crm-fc num">${nf}</span>`:''}</button>
 </div>${appliedHtml()}<div id="crm-body" class="v-${v}${v==='quadro'?'':' pnl-rola'}" data-k="crm|${PIPE()}|${esc(u.vw)}|${v}">${bodyHtml()}</div><div id="crm-lote">${loteHtml()}</div>`;
};

/* ---------- detalhe do lead (#lead-L103) ---------- */
function tlIcon(e){if(e.who==='ag'&&AG(e.ag))return face(e.ag,27);return `<span class="ico">${ic(e.who==='lead'?'user':e.who==='me'?'pencil':'arrow-right')}</span>`}
PAGES['lead-']=id=>{
 const l=LEAD(id);if(!l)return notFound();
 const a=AG(l.ag),d=due(l.nd),open=l.stage!=='fechado'&&l.stage!=='perdido',canR=can('responder');
 const steps=`<div class="crm-steps" role="group" aria-label="Etapa do lead">${pipeStages(l.ag).map(([k,n])=>`<button aria-pressed="${l.stage===k}" data-act="${canR?'crm-stage':'locked'}" data-why="${LOCK_EDIT}" data-id="${l.id}" data-s="${k}">${sdot(k)}${n}</button>`).join('')}</div>`;
 return `<nav class="crumbs" aria-label="Você está em"><a href="#crm">CRM</a>${ic('chevron-right','s')}<span>${esc(l.n)}</span></nav>
 <div class="crm-lh">${face({name:l.n},52)}<div class="who"><h1>${esc(l.n)}</h1><div class="sub">${esc(l.emp)} · <span class="num">${rs(l.v)}</span></div></div>
  <div class="row"><button class="btn p" data-act="crm-conv" data-id="${l.id}">${ic('message-circle','s')}Conversar</button>${window.emLeadBtn?emLeadBtn(l):''}<button class="btn s" data-act="crm-edit" data-id="${l.id}">${ic('pencil','s')}Editar</button><button class="iconbtn" data-act="pop" data-pop="crm-lead" data-id="${l.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div></div>
 ${steps}
 <div class="crm-lead"><div>
  ${l.stage==='perdido'?`<div class="crm-next">${ic('circle-x')}<div class="tx"><div class="tiny">Não fechou</div><b>${esc(MOT[l.lk]||(l.lost?'Outro motivo':'Motivo ainda não anotado'))}</b>${l.lost?`<div class="small">${esc(l.lost)}</div>`:''}</div>${canR?`<button class="btn ${l.lk||l.lost?'g':'s'} sm" data-act="crm-lost" data-id="${l.id}">${ic('pencil','s')}${l.lk||l.lost?'Mudar':'Anotar motivo'}</button>`:''}</div>`:`<div class="crm-next">${ic(open&&d.late?'clock':'calendar-check')}<div class="tx"><div class="tiny">Próxima ação</div><b>${esc(l.next||'Nada marcado')}</b><div class="small ${open&&d.late?'crm-late':''}">${l.nd?(open&&d.late?`Atrasada ${d.t==='ontem'?'desde ontem':d.t} · `:/^\d/.test(d.t)||!open?'':d.t[0].toUpperCase()+d.t.slice(1)+' · ')+fData(new Date(l.nd)):'Sem data'}${a?` · ${l.eu?'Com você':esc(a.name)+' cuida disso'}`:''}</div></div><button class="btn g sm" data-act="crm-edit" data-id="${l.id}" data-f="next">${ic('pencil','s')}Mudar</button></div>`}
  <h2 class="crm-h3">${ic('history','s')}Linha do tempo</h2>
  <ol class="crm-tl">${l.tl.map(e=>`<li>${tlIcon(e)}<div><div class="tx">${esc(e.t)}</div>${window.emTl?emTl(e,l):''}<div class="tm">${rel(e.ts)} · ${fData(new Date(e.ts))} às ${fHora(new Date(e.ts))}</div></div></li>`).join('')}</ol>
  <h2 class="crm-h3">${ic('notebook-pen','s')}Anotações <span class="tiny" style="font-weight:400">Só a equipe vê. ${a?esc(a.name)+' lê antes de responder.':''}</span></h2>
  ${canR?`<form data-form="crm-note" data-id="${l.id}"><div class="field" style="margin-bottom:8px"><label class="sr" for="crm-nt">Nova anotação</label><textarea class="inp" id="crm-nt" rows="3" placeholder="Ex.: prefere ser chamada pelo WhatsApp depois das 14h"></textarea><span class="err hide" id="crm-nt-err">${ic('circle-alert','s')}Escreva a anotação antes de salvar.</span></div><button class="btn s sm" type="submit">${ic('plus','s')}Adicionar anotação</button></form>`:lockBtn('Adicionar anotação',LOCK_EDIT,'s sm')}
  <div class="crm-notes">${l.notes.map(n=>`<div class="crm-nt">${esc(n.t)}<div class="tm">${esc(n.by)} · ${rel(n.ts)}</div></div>`).join('')||'<p class="small">Nenhuma anotação ainda.</p>'}</div>
 </div>
 <aside class="crm-side">
  <div class="blk"><h2 class="crm-h3">${ic('user','s')}Contato</h2><dl class="kv">
   <dt>Pedido</dt><dd>${esc(l.want)}</dd>
   <dt>WhatsApp</dt><dd class="num">${esc(l.tel)}</dd>
   <dt>E-mail</dt><dd>${esc(l.mail).replace('@','<wbr>@').replace(/\.(?=[^.@]*$)/,'<wbr>.')}</dd>
   <dt>Origem</dt><dd><span class="crm-src" style="white-space:normal">${srcIc(l.src)}${SRC[l.src][1]}${l.ind?' de '+esc(l.ind):''}</span></dd>
   <dt>Entrou em</dt><dd class="num">${fData(new Date(l.created))}</dd>
  </dl></div>
  <div class="blk"><h2 class="crm-h3">${ic('bot','s')}Quem atende</h2>${a&&l.eu?`<div class="row" style="gap:10px;margin-bottom:12px;flex-wrap:nowrap">${EU(36)}<span><b style="font-weight:600">Com você</b><span class="small" style="display:block">${esc(a.name)} não responde enquanto estiver com você</span></span></div>${can('responder')?volB(l,a):''}`:a?`<a class="row" href="#agente-${a.id}" style="text-decoration:none;gap:10px">${faceSt(a,36)}<span><b style="font-weight:600">${esc(a.name)}</b><span class="small" style="display:block">${esc(a.role)}</span></span></a>`:'<p class="small">Nenhum IAgente. Só a equipe cuida deste lead.</p>'}</div>
  <div><h2 class="crm-h3">${ic('dollar-sign','s')}Valor</h2><div style="font-size:22px;font-weight:600" class="num">${rs(l.v)}</div><div class="small">Estimado pel${art(a)||'a'} ${a?esc(a.name):'equipe'} pelo pedido</div></div>
 </aside></div>`;
};
TITLES['lead-']=id=>{const l=LEAD(id);return l?'Lead '+l.n:'Lead'};
POPS['crm-lead']=p=>{const l=LEAD(p.id);if(!l)return '';
 return `<button class="pi" data-act="crm-edit" data-id="${l.id}">${ic('pencil')}Editar dados</button>
 <button class="pi" data-act="crm-conv" data-id="${l.id}">${ic('message-circle')}Ver conversa</button>
 <button class="pi" data-act="crm-copy" data-id="${l.id}">${ic('link')}Copiar link do lead</button><hr>
 ${can('responder')?`<div class="ph">Mover para</div>${pipeStages(l.ag).filter(x=>x[0]!==l.stage).map(([k,n])=>`<button class="pi" data-act="crm-stage" data-id="${l.id}" data-s="${k}"><span class="pi-sd">${sdot(k)}</span>${n}</button>`).join('')}<hr>`:''}
 ${can('editar')?`<button class="pi danger" data-act="crm-del" data-id="${l.id}">${ic('trash-2')}Excluir lead</button>`:`<button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Excluir lead<span class="sub">${LOCK_EDIT}</span></span></button>`}`};

/* ---------- gaveta: conversa ---------- */
function convOf(l){
 if(l.conv)return l.conv;const a=AG(l.ag),first=l.n.split(' ')[0],o=O();
 const fim=Math.max(l.created+36e5,Math.min(MV(l),Date.now())),em=k=>l.created+Math.round((fim-l.created)*k);
 const c=[{who:'lead',t:`Oi! Queria saber sobre ${l.want.toLowerCase()}.`,ts:l.created}];
 if(a)c.push({who:'ag',t:`Oi, ${first}! Aqui é ${art(a)} ${a.name}, do ${o.name}. Consigo te ajudar sim. Para quando seria e para quantas pessoas?`,ts:l.vol?Math.min(l.created+(19+l.id.length*3)*1e3,em(.3)):l.created+2*60e3});
 if(l.stage!=='novo')c.push({who:'lead',t:'Seria para o mês que vem. Vocês mandam uma proposta?',ts:em(.4)});
 if(['proposta','fechado'].includes(l.stage)&&a)c.push({who:'ag',t:`Mandei a proposta de ${rs(l.v)}. Qualquer dúvida, é só falar comigo por aqui.`,ts:em(.7)});
 if(l.stage==='fechado')c.push({who:'lead',t:'Fechado! Pode confirmar.',ts:em(1)});
 if(l.stage==='perdido')c.push({who:'lead',t:'Obrigado, mas dessa vez vamos seguir com outra opção.',ts:em(1)});
 l.conv=c;return c;
}
DRAWERS['crm-conv']=d=>{const l=LEAD(d.id);if(!l)return null;const a=AG(l.ag),c=convOf(l),canR=can('responder');
 return {t:`Conversa com ${l.n}`,icon:SRC[l.src][0],b:`<p class="small" style="margin-bottom:16px">${SRC[l.src][1]==='Site'?'Chat do site':SRC[l.src][1]==='Indicação'?'WhatsApp':SRC[l.src][1]} · ${a?l.eu?`Com você. ${esc(a.name)} não responde até você devolver.`:`${esc(a.name)} atende. Se você responder, ${a.pron} para e deixa com você.`:'Ninguém atende sozinho este lead.'}</p>${a&&l.eu&&canR?`<div style="margin:-6px 0 16px">${volB(l,a)}</div>`:''}
 <div class="crm-cv">${c.map(m=>`<div class="msg ${m.who==='lead'?'lead':m.who==='me'?'me2':'ag ag2'}">${esc(m.t)}<span class="tm">${m.who==='lead'?esc(l.n):m.who==='me'?'Você':esc(a?a.name:'Equipe')} · ${fDia(new Date(m.ts))} ${fHora(new Date(m.ts))}</span></div>`).join('')}</div>`,
 f:canR?`<form data-form="crm-reply" data-id="${l.id}" style="width:100%"><label class="sr" for="crm-rp">Responder como você</label><textarea class="inp" id="crm-rp" rows="2" placeholder="Responder como você. Vai para ${esc(l.n)}."></textarea><span class="err hide" id="crm-rp-err">${ic('circle-alert','s')}Escreva a mensagem antes de enviar.</span><div class="spread" style="margin-top:8px"><a class="btn g sm" href="#conversas">${ic('messages-square','s')}Abrir em Conversas</a><button class="btn p sm" type="submit">${ic('send','s')}Enviar para ${esc(l.n.split(' ')[0])}</button></div></form>`:lockBtn('Responder',LOCK_EDIT,'s')};
};

/* ---------- gaveta: editar ---------- */
DRAWERS['crm-edit']=d=>{const l=LEAD(d.id);if(!l)return null;const v=l;
 const dt=v.nd?fData(new Date(v.nd)):'';
 return {t:'Editar lead',icon:'pencil',b:`<form id="crm-ef" data-form="crm-save" data-id="${l.id}">
 <div class="field"><label for="ce-n">Nome do contato</label><input class="inp" id="ce-n" name="n" value="${esc(v.n)}" aria-required="true"></div>
 <div class="field"><label for="ce-e">Empresa ou ocasião</label><input class="inp" id="ce-e" name="emp" value="${esc(v.emp)}"></div>
 <div class="field"><label for="ce-w">O que a pessoa quer</label><input class="inp" id="ce-w" name="want" value="${esc(v.want)}"></div>
 <div class="grid2"><div class="field"><label for="ce-v">Valor estimado (R$)</label><input class="inp num" id="ce-v" name="v" inputmode="decimal" value="${esc(v.v)}"></div>
 <div class="field"><label for="ce-a">IAgente que atende</label><select class="inp" id="ce-a" name="ag">${O().agents.map(a=>`<option value="${a.id}" ${v.ag===a.id?'selected':''}>${esc(a.name)} · ${esc(a.role)}</option>`).join('')}<option value="" ${!v.ag?'selected':''}>Ninguém, só a equipe</option></select></div></div>
 <div class="field"><label for="ce-x">Próxima ação</label><input class="inp" id="ce-x" name="next" value="${esc(v.next)}" placeholder="Ex.: ligar para confirmar a data"></div>
 <div class="field"><label for="ce-d">Data da próxima ação</label><span class="bvf-w"><input class="inp num" id="ce-d" name="nd" value="${dt}" placeholder="dd/mm/aaaa" inputmode="numeric" autocomplete="off" data-bvf="crmdt" data-dt><button type="button" class="bvf-b" data-bvdp aria-label="Escolher no calendário" data-tip="Calendário">${ic('calendar','s')}</button></span><span class="help">Fica em destaque no funil quando passar.</span></div>
 </form>`,f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="crm-save" data-id="${l.id}">Salvar</button>`};
};

/* ---------- modal: novo lead (D06) ---------- */
const defAg=()=>{const ags=O().agents;return (ags.find(a=>/vend/i.test(a.role))||ags.find(a=>/recep|atend|brief/i.test(a.role))||ags[0]||{}).id||''};
function consqText(ag,on,hasContact){
 const a=AG(ag);
 if(!a)return {t:'Ninguém vai mandar mensagem. O lead só entra no funil e a equipe cuida dele.',sw:false};
 if(!on)return {t:`${art(a).toUpperCase()} ${a.name} não vai mandar mensagem. O lead só entra no funil.`,sw:true};
 return {t:`${art(a).toUpperCase()} ${a.name} vai mandar uma mensagem de apresentação para este contato. Você pode desligar abaixo.`,sw:true};
}
/* quem atende o lead novo: o dono do funil aberto, ou o único IAgente do filtro, ou quem vende e tem aquela etapa */
const temEt=(id,k)=>pipeStages(id).some(x=>x[0]===k);
const novoAg=k=>{const u=S().ui,p=PIPE(),f=(u.f&&u.f.ag||[]).filter(id=>AG(id)),d=defAg();if(p!=='all')return p;if(f.length===1)return f[0];return !k||temEt(d,k)?d:(O().agents.find(a=>temEt(a.id,k))||{}).id||d};
const entraEm=v=>{const a=AG(v.ag);return `Entra na etapa <b>${esc(SNa(v.stage,v.ag))}</b>${a?` do funil ${art(a)==='a'?'da':'do'} ${esc(a.name)}`:''}.`};
/* o campo com problema é marcado ali mesmo, com o motivo embaixo, e recebe o teclado; a janela não se refaz */
const limpaErro=el=>{const w=el.closest('.field');el.classList.remove('bad');el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');w&&w.querySelectorAll('.err').forEach(x=>x.remove())};
function marca(f,L,foco){f.querySelectorAll('.inp.bad').forEach(limpaErro);f.querySelectorAll('.err').forEach(x=>x.remove());
 L.forEach(([ids,t])=>{const E=ids.map(i=>document.getElementById(i)).filter(Boolean);if(!E.length)return;const id=ids[0]+'-err';
  E.forEach(e=>{e.classList.add('bad');e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',id)});
  const m=`<span class="err${E.length>1?' par':''}" id="${id}">${ic('circle-alert','s')}<span>${t}</span></span>`;if(E.length>1)E[0].closest('.grid2').insertAdjacentHTML('afterend',m);else E[0].closest('.field').insertAdjacentHTML('beforeend',m)});
 if(foco&&L[0]){const e=document.getElementById(L[0][0][0]);if(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}}}
document.addEventListener('input',e=>{const el=e.target;if(!el.matches||!el.matches('#crm-nf .inp.bad,#crm-ef .inp.bad'))return;const p=document.getElementById(el.getAttribute('aria-describedby'));
 if(p&&p.classList.contains('par')){el.form.querySelectorAll(`[aria-describedby="${p.id}"]`).forEach(limpaErro);p.remove()}else limpaErro(el);if(st.modal&&st.modal.k==='crm-new')st.modal.err=null});
/* dia escolhido no calendário: o aviso sai quando o teclado volta ao campo */
document.addEventListener('focusin',e=>{const i=e.target;if(i.id==='ce-d'&&i.classList.contains('bad')&&CAMPO.aceita('data',i.value).ok)limpaErro(i)});
const errosNovo=(e,v)=>{const a=AG(v.ag),L=[];if(e.n)L.push([['cn-n'],'Escreva o nome do contato.']);if(e.c)L.push([['cn-t','cn-m'],`Para ${a?art(a)+' '+esc(a.name):'o IAgente'} se apresentar, informe WhatsApp ou e-mail. Ou desligue a apresentação.`]);
 if(e.t)L.push([['cn-t'],'Escreva o número com o DDD.']);if(e.m)L.push([['cn-m'],'Falta uma parte do e-mail.']);if(e.v)L.push([['cn-v'],'Use só números, como 1.500.']);return L};
MODALS['crm-new']=m=>{
 const v=m.v||(m.v={n:'',emp:'',tel:'',mail:'',v:'',stage:m.stage||'',ag:novoAg(m.stage),hello:true}),a=AG(v.ag);v.stage=m.stage&&temEt(v.ag,m.stage)?m.stage:pipeStages(v.ag)[0][0];const cq=consqText(v.ag,v.hello);
 return {t:'Novo lead',b:`<form id="crm-nf" data-form="crm-create">
 <div class="consq crm-consq" id="crm-cq">${a?face(a,32):`<span class="ic-tile">${ic('info')}</span>`}<div class="tx"><span id="crm-cqt">${esc(cq.t)}</span>
  ${a?`<label class="row" style="margin-top:10px;gap:10px;cursor:pointer"><span class="switch"><input type="checkbox" id="cn-h" name="hello" ${v.hello?'checked':''} data-act-change="crm-hello"><span></span></span><span class="small" style="color:var(--t1)">Mandar apresentação</span></label>
  <details style="margin-top:8px"><summary class="small" style="cursor:pointer">Ver a mensagem</summary><div class="crm-pv" id="crm-pvt">${esc(a.b.onde.boas)}</div></details>`:''}</div></div>
 <div class="field"><label for="cn-n">Nome do contato</label><input class="inp" id="cn-n" name="n" value="${esc(v.n)}" autocomplete="off" aria-required="true"></div>
 <div class="field"><label for="cn-e">Empresa ou ocasião <span class="tiny">opcional</span></label><input class="inp" id="cn-e" name="emp" value="${esc(v.emp)}" placeholder="ex.: Construtora Horizonte"></div>
 <div class="grid2"><div class="field"><label for="cn-t">WhatsApp</label><input class="inp" id="cn-t" name="tel" value="${esc(v.tel)}" inputmode="tel" placeholder="ex.: (31) 90000-0002"></div>
 <div class="field"><label for="cn-m">E-mail</label><input class="inp" id="cn-m" name="mail" value="${esc(v.mail)}" inputmode="email" placeholder="ex.: nome@empresa.exemplo"></div></div>
 <div class="grid2"><div class="field"><label for="cn-v">Valor estimado (R$) <span class="tiny">opcional</span></label><input class="inp num" id="cn-v" name="v" value="${esc(v.v)}" inputmode="decimal" placeholder="ex.: 1.500"></div>
 <div class="field"><label for="cn-a">IAgente que atende</label><select class="inp" id="cn-a" name="ag" data-act-change="crm-agsel">${O().agents.map(x=>`<option value="${x.id}" ${v.ag===x.id?'selected':''}>${esc(x.name)} · ${esc(x.role)}</option>`).join('')}<option value="" ${!v.ag?'selected':''}>Ninguém, só a equipe</option></select></div></div>
 <input type="hidden" name="stage" value="${esc(v.stage)}">
 <p class="tiny crm-ent">${entraEm(v)} Mensagens internas dos IAgentes nunca viram lead.</p>
 </form>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="crm-create">${ic('user-plus','s')}Criar lead</button>`};
};
/* telefone, e-mail e valor que não existem não entram; o erro fica embaixo do campo */
function confere(v){const e={},d=String(v.tel||'').replace(/\D/g,'');if('tel' in v&&v.tel.trim()&&(d.length<10||d.length>13))e.t=1;if('mail' in v&&v.mail.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.mail.trim()))e.m=1;if(String(v.v||'').trim()&&!/^\s*(R\$)?\s*[\d.,]+\s*$/.test(String(v.v)))e.v=1;return e}
function formVals(id){const f=document.getElementById(id);if(!f)return null;const o={};[...f.elements].forEach(x=>{if(!x.name)return;o[x.name]=x.type==='checkbox'?x.checked:x.value});return o}
const num=s=>{const n=parseFloat(String(s||'').replace(/[^\d,.-]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return isNaN(n)?0:n};

const solta=()=>{st.crmSel=[]};
/* mudar de etapa: o que muda acompanha (data da mudança, data do fechamento) e tudo volta no Desfazer */
function poe(l,to){const from=l.stage;l.stage=to;andou(l,{who:'me',t:`Você moveu de ${SNa(from,l.ag)} para ${SNa(to,l.ag)}`});l.fx=to==='fechado'?Date.now():null;if(to!=='perdido'){l.lk='';l.lost=''}}
const volta=L=>()=>{L.forEach(p=>{const i=S().leads.findIndex(x=>x.id===p.id);if(i>=0)S().leads[i]=p});render()};
function moveStage(id,to){
 const l=LEAD(id);if(!l||l.stage===to)return;const prev=clone(l);poe(l,to);st.pop=null;
 const desf=()=>{volta([prev])();toast('Etapa desfeita')};
 if(to==='perdido'){st.crmPrev=[prev];openModal({k:'crm-lost',ids:[id],novo:1});focusSoon('.crm-lk button');return}
 render();toast(`${l.n} foi para ${SNa(to,l.ag)}`,desf);
}
/* Perdido tem lugar para o motivo: a mudança já valeu, a pergunta é rápida e dá para pular */
MODALS['crm-lost']=m=>{const L=m.ids.map(LEAD).filter(Boolean),l=L[0];if(!l)return {t:'',b:''};const k=m.lk!==undefined?m.lk:l.lk||'';
 return {t:L.length>1?`Por que estes ${L.length} não fecharam?`:`Por que ${l.n.split(' ')[0]} não fechou?`,b:`<div class="crm-lk" role="radiogroup" aria-label="Motivo">${Object.entries(MOT).map(([v,n])=>`<button type="button" class="chip" role="radio" aria-checked="${k===v}" aria-pressed="${k===v}" data-act="crm-lkset" data-v="${v}">${n}</button>`).join('')}</div>
 <div class="field" style="margin:16px 0 0"><label for="crm-lt">Detalhe <span class="tiny">opcional</span></label><textarea class="inp" id="crm-lt" rows="2" data-act-input="crm-lt" placeholder="Ex.: pediu para falar de novo em março">${esc(m.tx!==undefined?m.tx:l.lost||'')}</textarea></div>${m.err?`<p class="err" role="alert">${ic('circle-alert','s')}Escolha um motivo ou escreva o detalhe.</p>`:''}`,
 f:`<button class="btn g" data-act="crm-lskip">${m.novo?'Agora não':'Cancelar'}</button><button class="btn p" data-act="crm-lsave">Salvar motivo</button>`}};
/* ao trocar de Quadro para Panorama (e de volta), os cartões à vista viram os pontos deles, sem corte */
const RMv=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function morfar(){if(RMv())return semNovo;const vis=e=>{const r=e.getBoundingClientRect();return r.width&&r.bottom>90&&r.top<innerHeight?r:null},A={};document.querySelectorAll('#crm-body .crm-card[data-id],#crm-body .pm-d i[data-id]').forEach(e=>{const r=vis(e);if(r)A[e.dataset.id]=r});
 return ()=>{const alvo=[...document.querySelectorAll('#crm-body .crm-card[data-id],#crm-body .pm-d i[data-id]')].map(e=>[e,A[e.dataset.id],vis(e)]).filter(x=>x[1]&&x[2]).slice(0,60);const b=document.getElementById('crm-body');if(!b)return;
  semNovo();b.animate([{opacity:.3},{opacity:1}],{duration:260,easing:'ease-out'});
  const c=document.createElement('div');c.className='crm-mv';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  alvo.forEach(([,a,z],i)=>{const g=document.createElement('i');Object.assign(g.style,{left:z.left+'px',top:z.top+'px',width:z.width+'px',height:z.height+'px'});c.appendChild(g);
   g.animate([{transform:`translate(${a.left-z.left}px,${a.top-z.top}px) scale(${a.width/z.width},${a.height/z.height})`,opacity:.9},{opacity:.7,offset:.7},{transform:'none',opacity:0}],{duration:340,easing:'cubic-bezier(.32,.72,0,1)',fill:'both'})});setTimeout(()=>c.remove(),380)}}
/* trocar de funil ou de visão: só o miolo troca, num esmaecer curto */
/* o contorno de "acabou de chegar" é só para lead novo, não para quem apareceu porque a pessoa trocou de funil */
const semNovo=()=>document.querySelectorAll('#crm-body .fx-in').forEach(e=>e.classList.remove('fx-in'));
function entra(){semNovo();if(RMv())return;const b=document.getElementById('crm-body');if(b)b.animate([{opacity:.25},{opacity:1}],{duration:170,easing:'ease-out'})}
function vaiFunil(v){const s=crmEnsure(),u=s.ui,de=u.pipe;if(de===v)return;s.mem[de]={vw:u.vw,...snapOf(u)};const m=s.mem[v]||{vw:'tudo',...SNAP0()};u.pipe=v;Object.assign(u,clone(m));if(v!=='all')u.f.ag=[];if(!VWP().some(x=>x[0]===u.vw)&&!s.views.some(x=>x.id===u.vw&&x.pipe===v)){u.vw='tudo'}u.og={};u.lim={};solta()}
const uso=(ids,f,txt)=>{const L=S().leads.filter(l=>ids.includes(l.id)),prev=L.map(l=>clone(l));L.forEach(f);solta();st.pop=null;render();toast(txt,volta(prev))};
function refreshBody(){const b=document.getElementById('crm-body'),s=document.getElementById('crm-sum');if(b){const f=document.activeElement&&document.activeElement.id==='crm-q';b.innerHTML=bodyHtml();b.scrollTop=0;if(f)document.getElementById('crm-q').focus()}if(s)s.innerHTML=sumHtml();
 const vr=document.querySelector('.crm-vrow');if(vr){const t=document.createElement('div');t.innerHTML=vrowHtml();const n=t.firstElementChild,x=vr.querySelector('.crm-vtabs').scrollLeft;vr.replaceWith(n);n.querySelector('.crm-vtabs').scrollLeft=x}if(window.hoFit)hoFit();if(window.a11yFix&&b)a11yFix(b)}

Object.assign(A,{
 'crm-view'(el){const u=S().ui,v=el.dataset.v;if(vEff()===v)return;const m0=morfar(),de=vEff();
  /* voltar para o jeito que a tela escolheria sozinha religa a escolha automática */
  u.view=v!=='lista'&&(tamanho()>LIM_Q?'panorama':'quadro')===v?'auto':v;if(v!=='panorama')u.stg='';u.lim={};solta();render();if(de==='lista'||v==='lista')entra();else m0()},
 'crm-pipe'(el){const v=el.dataset.v,de=PIPE();st.pop=null;if(v===de){render();return}
  const ind=document.querySelector('.crm-fn.on'),r0=ind&&ind.getBoundingClientRect(),v0=vEff();vaiFunil(v);render();entra();
  const n=document.querySelector('.crm-fn.on');if(n&&r0&&!RMv()){const r=n.getBoundingClientRect();n.animate([{'--fx':(r0.left-r.left)+'px','--fw':r0.width+'px'},{'--fx':'0px','--fw':r.width+'px'}],{duration:1});const g=document.createElement('i');g.className='crm-fg';n.prepend(g);n.classList.add('mv');g.animate([{transform:`translateX(${r0.left-r.left}px)`,width:r0.width+'px'},{transform:'none',width:r.width+'px'}],{duration:280,easing:'cubic-bezier(.32,.72,0,1)'}).onfinish=()=>{g.remove();n.classList.remove('mv')}}
  const v1=vEff(),k=tamanho();if(v1!==v0&&S().ui.view==='auto')toast(v1==='panorama'?`São ${k} leads, então este funil abre em Panorama`:`${k===1?'É 1 lead':`São ${k} leads`}, então este funil abre em Quadro`)},
 'crm-stg'(el){const u=S().ui,v=el.dataset.v;u.stg=u.stg===v?'':v;u.og={};u.lim={};solta();render();entraLista()},
 'crm-lk'(el){const u=S().ui;u.f.lk=el.dataset.v;u.stg='perdido';u.og={};solta();render();entraLista()},
 'crm-grp'(el){const u=S().ui;u.grp=el.dataset.v;u.og={};u.lim={};st.pop=null;render();entraLista()},
 'crm-og'(el){const u=S().ui;u.og[el.dataset.k]=el.dataset.o!=='1';render()},
 'crm-lim'(el){const u=S().ui,k=el.dataset.k,quadro=vEff()==='quadro',c=el.closest('.crm-cards'),y=c?c.scrollTop:0;const ini=k==='lista'?PL:quadro?PC:P1;u.lim[k]=(u.lim[k]||ini)+(k==='lista'?PL:quadro?PC:P2);refreshBodyKeep(c?k:'',y)},
 'crm-lost'(el){st.pop=null;st.crmPrev=null;openModal({k:'crm-lost',ids:[el.dataset.id]});focusSoon('.crm-lk button')},
 'crm-lkset'(el){const m=st.modal;m.tx=(document.getElementById('crm-lt')||{}).value;m.lk=m.lk===el.dataset.v?'':el.dataset.v;m.err=0;render();focusSoon(`.crm-lk [data-v="${el.dataset.v}"]`)},
 'crm-lskip'(){const m=st.modal,p=st.crmPrev;st.modal=null;st.crmPrev=null;render();if(m.novo&&p)toast(p.length>1?`${p.length} leads foram para Perdido`:`${p[0].n} foi para ${SNa('perdido',p[0].ag)}`,()=>{volta(p)();toast('Etapa desfeita')})},
 'crm-lsave'(){const m=st.modal,tx=(document.getElementById('crm-lt')||{}).value.trim(),L=m.ids.map(LEAD).filter(Boolean),lk=m.lk!==undefined?m.lk:L[0].lk;if(!lk&&!tx){m.err=1;m.tx=tx;render();focusSoon('.crm-lk button');return}
  const prev=st.crmPrev||L.map(l=>clone(l));L.forEach(l=>{l.lk=lk;l.lost=tx;andou(l,{who:'me',t:`Você anotou o motivo: ${(MOT[lk]||tx).toLowerCase()}`})});st.modal=null;st.crmPrev=null;render();toast(`${L.length>1?`${L.length} leads`:L[0].n}: ${(MOT[lk]||'motivo anotado').toLowerCase()}`,volta(prev))},
 'crm-lx'(){solta();render()},
 'crm-lmover'(el){const v=el.dataset.v,ids=sel().slice(),n=ids.length;if(v==='perdido'){const L=S().leads.filter(l=>ids.includes(l.id)&&l.stage!=='perdido');L.forEach(l=>LEAD(l.id));st.crmPrev=L.map(l=>clone(l));L.forEach(l=>poe(l,v));solta();st.pop=null;if(!L.length){render();return}openModal({k:'crm-lost',ids:L.map(l=>l.id),novo:1});focusSoon('.crm-lk button');return}
  uso(ids,l=>{if(l.stage!==v){LEAD(l.id);poe(l,v)}},`${n} ${n===1?'lead foi':'leads foram'} para ${(pipeStages(PIPE()).find(x=>x[0]===v)||[,SN(v)])[1]}`)},
 'crm-lpassar'(el){const v=el.dataset.v,n=sel().length;uso(sel().slice(),l=>{if(l.ag!==v){LEAD(l.id);andou(l,{who:'me',t:`Você passou de ${AGN(l.ag)} para ${AGN(v)}`});l.ag=v;l.eu=0}},`${n} ${n===1?'lead agora é':'leads agora são'} ${art(AG(v))==='a'?'da':'do'} ${AGN(v)}`)},
 'crm-lhoje'(){const n=sel().length;uso(sel().slice(),l=>{if(isOpen(l)){l.nd=sod(Date.now())+17*36e5;if(!l.next)l.next='Falar com o cliente'}},`${n} ${n===1?'lead ficou':'leads ficaram'} para hoje`)},
 'crm-side'(el){st.pop=null;openDrawer({k:'crm-side',id:el.dataset.id})},
 'crm-open'(el){st.drawer=null;st.pop=null;vaiFunil(el.dataset.id);go('crm')},
 'crm-pipeedit'(el){st.pop=null;st.drawer=null;st.agSec=st.agSec||{};st.agSec[el.dataset.id]='crm';st.sqGo='crm';go('agente-'+el.dataset.id)},
 'crm-vw'(el){const s=crmEnsure(),u=s.ui,id=el.dataset.v;if(u.vw===id&&!vDirty())return;const a0=vEff(),m0=morfar();u.vw=id;const v=s.views.find(x=>x.id===id);Object.assign(u,clone(v?v.snap:SNAP0()));u.og={};u.lim={};solta();st.pop=null;render();if(vEff()!==a0)m0();else entra()},
 'crm-vnewopen'(el){A.pop(el);focusSoon('#crm-vn-i')},
 'crm-vundo'(){const u=S().ui,p=snapOf(u);Object.assign(u,clone(curView().snap));st.pop=null;render();toast('Visão como estava',()=>{Object.assign(u,clone(p));render()})},
 'crm-vcomo'(){st.pop={...(st.pop||{}),k:'crm-vnew',id:undefined};render();focusSoon('#crm-vn-i')},
 'crm-vsave'(){const s=S(),v=s.views.find(x=>x.id===s.ui.vw);if(!v)return;const prev=clone(v.snap);v.snap=snapOf(s.ui);render();toast(`Visão ${v.n} salva`,()=>{v.snap=prev;render();toast('Mudança na visão desfeita')})},
 'crm-vren'(el){const o=st.pop||{};st.pop={...o,k:'crm-vren',id:el.dataset.id};render();focusSoon('#crm-vr-i')},
 'crm-vdel'(el){const s=S(),i=s.views.findIndex(x=>x.id===el.dataset.id);if(i<0)return;const v=s.views[i];s.views.splice(i,1);s.ui.vw='tudo';Object.assign(s.ui,SNAP0());st.pop=null;render();
  toast(`Visão ${v.n} excluída`,()=>{s.views.splice(i,0,v);s.ui.vw=v.id;Object.assign(s.ui,clone(v.snap));render();toast('Visão de volta')})},
 'crm-f'(el){const f=S().ui.f,k=el.dataset.k,v=el.dataset.v;
  if(k==='val'||k==='lk')f[k]=f[k]===v?'':v;else{const a=f[k];const i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v)}
  /* o teclado fica no item escolhido, dentro do menu; ao tirar um filtro da fila, vai para o vizinho ou para o botão Filtros */
  const pop=el.closest('#pop'),L=[...document.querySelectorAll('.crm-applied .chip')],n=L.indexOf(el);render();
  if(pop){const e=[...document.querySelectorAll('#pop [data-act="crm-f"]')].find(x=>x.dataset.k===k&&x.dataset.v===v);if(e)e.focus({preventScroll:true})}
  else if(n>=0){const R=document.querySelectorAll('.crm-applied .chip'),e=R[Math.min(n,R.length-1)];if(e)e.focus({preventScroll:true});else popVolta({k:'crm-filtros'})}},
 'crm-clear'(){const u=S().ui;u.f={src:[],ag:[],val:''};u.q='';u.stg='';st.pop=null;render();popVolta({k:'crm-filtros'});toast('Filtros limpos')},
 'crm-sort'(el){const u=S().ui,k=el.dataset.k;u.sort=u.sort[0]===k?[k,-u.sort[1]]:[k,k==='v'?-1:1];render()},
 'crm-row'(el){go('lead-'+el.dataset.id)},
 'crm-new'(el){openModal({k:'crm-new',stage:el.dataset.s||''});focusSoon('#cn-n')},
 'crm-create'(){
  const m=st.modal,v=formVals('crm-nf');if(!v)return;v.hello=!!v.hello&&!!AG(v.ag);m.v=v;const err={};
  if(!v.n.trim())err.n=1;
  if(!err.n&&v.hello&&!v.tel.trim()&&!v.mail.trim())err.c=1;
 const e2=confere(v);Object.assign(err,e2);
  if(Object.keys(err).length){m.err=err;marca(document.getElementById('crm-nf'),errosNovo(err,v),1);return}
  const s=S(),id='L'+(++s.seq),t=Date.now(),a=AG(v.ag);
  const l={id,n:v.n.trim(),emp:v.emp.trim()||'Particular',want:'Ainda não anotado',v:num(v.v),src:'ind',ag:v.ag||'',stage:v.stage||'novo',next:a&&v.hello?`${a.name} manda a apresentação`:'Fazer o primeiro contato',nd:sod(t)+11*3600e3,tel:v.tel.trim()||'Não informado',mail:v.mail.trim()||'Não informado',created:t,mv:t,notes:[],lost:'',ind:'você',
   tl:[{ts:t,who:'me',t:'Você adicionou este lead à mão'}]};
  if(a&&v.hello)l.tl.unshift({ts:t+1000,who:'ag',ag:a.id,t:`${a.name} vai mandar a apresentação ${v.tel.trim()?'no WhatsApp':'por e-mail'} nos próximos minutos`});
  s.leads.unshift(l);st.modal=null;render();
  toast(`${l.n} entrou no funil${a&&v.hello?`. ${a.name} manda a apresentação`:''}`,()=>{s.leads=s.leads.filter(x=>x.id!==id);if(st.route==='lead-'+id)go('crm');else render();toast('Lead tirado do funil. Nenhuma mensagem foi enviada.')});
 },
 'crm-stage'(el){moveStage(el.dataset.id,el.dataset.s)},
 'crm-volta'(el){const l=LEAD(el.dataset.id),a=l&&AG(l.ag);if(!a)return;l.eu=0;andou(l,{who:'me',t:`Você devolveu a conversa para ${a.name}`});const e=l.tl[0];render();toast(`${a.name} voltou a atender ${l.n}`,()=>{l.eu=1;const i=l.tl.indexOf(e);if(i>=0)l.tl.splice(i,1);render()})},
 'crm-conv'(el){openDrawer({k:'crm-conv',id:el.dataset.id});focusSoon('#crm-rp')},
 'crm-edit'(el){openDrawer({k:'crm-edit',id:el.dataset.id});focusSoon(el.dataset.f==='next'?'#ce-x':'#ce-n')},
 'crm-save'(el){
  const l=LEAD(el.dataset.id),v=formVals('crm-ef');if(!l||!v)return;
  const e2=confere({v:v.v}),dd=v.nd.trim()?CAMPO.aceita('data',v.nd):{ok:1,v:''};if(!v.n.trim())e2.n=1;if(!dd.ok)e2.d=1;const nd=dd.ok&&dd.v?new Date(...dd.v.split('/').reverse().map((x,i)=>i===1?x-1:+x),11).getTime():null;if(Object.keys(e2).length){marca(document.getElementById('crm-ef'),[...(e2.n?[[['ce-n'],'Escreva o nome do contato.']]:[]),...(e2.v?[[['ce-v'],'Use só números, como 1.500.']]:[]),...(e2.d?[[['ce-d'],dd.m||'Essa data não existe. Escreva dia, mês e ano.']]:[])],1);return}
  const prev=clone(l);
  Object.assign(l,{n:v.n.trim(),emp:v.emp.trim(),want:v.want.trim(),v:num(v.v),ag:v.ag,next:v.next.trim(),nd});
  const ch=[];if(prev.v!==l.v)ch.push(`valor de ${rs(prev.v)} para ${rs(l.v)}`);if(prev.ag!==l.ag)ch.push(`IAgente de ${AGN(prev.ag)} para ${AGN(l.ag)}`);if(prev.next!==l.next)ch.push('próxima ação');
  if(ch.length)andou(l,{who:'me',t:'Você mudou '+ch.join(', ')});if(prev.ag!==l.ag)l.eu=0;
  st.drawer=null;render();
  toast('Lead salvo',()=>{const i=S().leads.findIndex(x=>x.id===l.id);if(i>=0)S().leads[i]=prev;render();toast('Alteração desfeita')});
 },
 'crm-del'(el){const l=LEAD(el.dataset.id);if(!l)return;st.pop=null;
  confirmBox({t:`Excluir o lead ${l.n}?`,body:`${esc(l.n)} (${esc(l.emp)}, ${rs(l.v)}) sai do funil e da lista. As anotações saem junto. A conversa continua em Conversas e ${l.ag&&AG(l.ag)?esc(AGN(l.ag))+' continua respondendo se a pessoa escrever':'ninguém é avisado'}.`,ok:'Excluir lead',danger:true},()=>{
   const s=S(),i=s.leads.findIndex(x=>x.id===l.id);s.leads.splice(i,1);go('crm');
   toast(`Lead ${l.n} excluído`,()=>{s.leads.splice(i,0,l);render();toast('Lead de volta ao funil')});
  })},
 'crm-copy'(el){st.pop=null;const u=location.href.split('#')[0]+'#lead-'+el.dataset.id;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link do lead copiado'),()=>toast('Link: '+u));render()}
});
/* Esc, X, Cancelar ou toque fora no Novo lead: fecha, avisa e o Desfazer traz tudo o que foi escrito */
{const fecha=A.closemodal;A.closemodal=function(...x){const m=st.modal,v=m&&m.k==='crm-new'&&formVals('crm-nf'),tem=v&&[v.n,v.emp,v.tel,v.mail,v.v].some(t=>String(t||'').trim());const r=fecha.apply(this,x);if(tem)toast('Novo lead descartado',()=>{openModal({...m,v:{...v,hello:!!v.hello}});focusSoon('#cn-n',1)});return r}}
Object.assign(CHANGES,{
 'crm-agsel'(t){const m=st.modal;if(!m)return;m.v=formVals('crm-nf');m.v.hello=m.v.hello!==false;if(!('hello' in m.v)||!document.getElementById('cn-h'))m.v.hello=true;
  /* troca só o miolo: a janela não some nem reaparece */
  const b=document.querySelector('.modal .modal-b'),y=b.scrollTop;b.innerHTML=MODALS['crm-new'](m).b;b.scrollTop=y;if(m.err){const r=errosNovo(m.err,m.v);marca(document.getElementById('crm-nf'),r,0)}const c=document.getElementById('cn-a');if(c)c.focus({preventScroll:true})},
 'crm-hello'(t){const v=formVals('crm-nf');const c=consqText(v.ag,t.checked);const e=document.getElementById('crm-cqt');if(e)e.textContent=c.t;if(st.modal){st.modal.v=v}}
});
Object.assign(INPUTS,{'crm-q'(t){S().ui.q=t.value;refreshBody()}});
Object.assign(FORMS,{
 'crm-create'(){A['crm-create']()},
 'crm-vnew'(f){const s=crmEnsure(),i=f.querySelector('input'),n=i.value.trim();if(!n){i.classList.add('bad');i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','crm-vn-err');document.getElementById('crm-vn-err').classList.remove('hide');i.focus();return}
  const id='V'+(++s.seq),pp=PIPE();const cv=curView();s.views.push({id,n,pipe:pp,base:cv.b?cv.id:(cv.base||'tudo'),snap:snapOf(s.ui)});s.ui.vw=id;st.pop=null;render();
  toast(`Visão ${n} salva${pp!=='all'?` no funil ${art(AG(pp))==='a'?'da':'do'} ${AGN(pp)}`:''}`,()=>{s.views=s.views.filter(x=>x.id!==id);s.ui.vw='tudo';render();toast('Visão tirada')})},
 'crm-vren'(f){const s=S(),v=s.views.find(x=>x.id===f.dataset.id),i=f.querySelector('input'),n=i.value.trim();if(!v)return;if(!n){i.classList.add('bad');i.setAttribute('aria-invalid','true');document.getElementById('crm-vn-err').classList.remove('hide');i.focus();return}
  const old=v.n;v.n=n;st.pop=null;render();toast(`Visão renomeada para ${n}`,()=>{v.n=old;render()})},
 'crm-save'(f){A['crm-save'](f)},
 'crm-note'(f){const l=LEAD(f.dataset.id),ta=f.querySelector('textarea'),t=ta.value.trim();
  if(!t){ta.classList.add('bad');document.getElementById('crm-nt-err').classList.remove('hide');ta.focus();return}
  l.notes.unshift({t,by:'Você',ts:Date.now()});andou(l,{who:'me',t:'Você escreveu uma anotação'});render();toast('Anotação salva')},
 'crm-reply'(f){const l=LEAD(f.dataset.id),ta=f.querySelector('textarea'),t=ta.value.trim();
  if(!t){ta.classList.add('bad');document.getElementById('crm-rp-err').classList.remove('hide');ta.focus();return}
  convOf(l).push({who:'me',t,ts:Date.now()});andou(l,{who:'me',t:`Você respondeu ${l.n.split(' ')[0]} pela conversa`});const a=AG(l.ag),novo=a&&!l.eu;if(a)l.eu=1;render();focusSoon('#crm-rp');
  toast(novo?`Mensagem enviada para ${l.n} (simulado). Agora a conversa está com você`:`Mensagem enviada para ${l.n} (simulado)`)}
});

/* arrastar entre etapas (computador) */
let crmPh=null,crmH=0;
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('.crm-card');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.id);e.dataTransfer.effectAllowed='move';crmH=c.offsetHeight;
 const g=c.cloneNode(true);g.classList.add('crm-ghost');g.removeAttribute('data-id');g.style.width=c.offsetWidth+'px';document.body.appendChild(g);try{e.dataTransfer.setDragImage(g,e.offsetX||40,e.offsetY||20)}catch(_){}setTimeout(()=>g.remove(),0);
 requestAnimationFrame(()=>c.classList.add('drag'))});
document.addEventListener('dragover',e=>{const col=e.target.closest&&e.target.closest('.crm-col');if(!col)return;const box=col.querySelector('.crm-cards');if(!box)return;
 if(!crmPh){crmPh=document.createElement('div');crmPh.className='crm-ph'}crmPh.style.height=crmH+'px';
 const cards=[...box.querySelectorAll('.crm-card:not(.drag)')];const after=cards.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});
 if(after){if(crmPh.nextSibling!==after)box.insertBefore(crmPh,after)}else if(box.lastChild!==crmPh)box.appendChild(crmPh)});
document.addEventListener('dragend',e=>{const c=e.target.closest&&e.target.closest('.crm-card');if(c)c.classList.remove('drag');if(crmPh){crmPh.remove();crmPh=null}document.querySelectorAll('.crm-col.over').forEach(x=>x.classList.remove('over'))});
document.addEventListener('dragover',e=>{const c=e.target.closest&&e.target.closest('.crm-col');if(!c)return;e.preventDefault();document.querySelectorAll('.crm-col.over').forEach(x=>x!==c&&x.classList.remove('over'));c.classList.add('over')});
document.addEventListener('drop',e=>{const c=e.target.closest&&e.target.closest('.crm-col');if(!c)return;e.preventDefault();const id=e.dataTransfer.getData('text/plain');c.classList.remove('over');
 if(!can('responder')){toast(LOCK_EDIT);return}if(crmPh){crmPh.remove();crmPh=null}if(id){window._crmDrop=id;moveStage(id,c.dataset.stage);setTimeout(()=>{window._crmDrop=null},700)}});

SEARCH.push(()=>S().leads.map(l=>['lead-'+l.id,`${l.n} · ${l.emp}`,'user','Leads']));
IARA_RULES.push((t,ctx,base)=>ctx&&ctx.src==='crm'?{...base,t:'Anotado. Eu monto o lead e te mostro antes de entrar no funil. Nenhuma mensagem sai para o contato sem o seu ok.'}:null);
function refreshBodyKeep(k,y){const b=document.getElementById('crm-body');if(!b)return;const t=b.scrollTop,bx=b.querySelector('.crm-board'),x=bx?bx.scrollLeft:0;b.innerHTML=bodyHtml();b.scrollTop=t;const b2=b.querySelector('.crm-board');if(b2)b2.scrollLeft=x;if(window.hoFit)hoFit();if(k){const c=b.querySelector(`[data-stage="${k}"] .crm-cards`);if(c)c.scrollTop=y}if(window.a11yFix)a11yFix(b)}
function entraLista(){if(RMv())return;const e=document.querySelector('.pm-l');if(e)e.animate([{opacity:.2,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})}
/* selecionar não redesenha a página: só a linha, o grupo e a barra de baixo */
function pintaSel(){const s=sel();document.querySelectorAll('#crm-body [data-id].pm-r,#crm-body tr[data-id]').forEach(r=>{const on=s.includes(r.dataset.id);r.classList.toggle('sel',on);const c=r.querySelector('input[type=checkbox]');if(c)c.checked=on});
 document.querySelectorAll('.pm-g').forEach(g=>{const c=g.querySelector('.pm-gh input');if(c){const ids=grpIds(c.dataset.k),n=ids.filter(i=>s.includes(i)).length;c.checked=n>0&&n===ids.length;c.indeterminate=n>0&&n<ids.length}});
 const b=document.getElementById('crm-lote');if(b){const tinha=!!b.firstElementChild;b.innerHTML=loteHtml();const e=b.firstElementChild;if(e&&!tinha&&!RMv())e.animate([{opacity:0,transform:'translate(-50%,12px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:220,easing:'cubic-bezier(.32,.72,0,1)'})}}
const grpIds=k=>((grupos(filtered()).find(g=>g[0]===k)||[,,[]])[2]).map(l=>l.id);
/* marcar não é salvar: por isso não usa data-act-change, que mostraria "Salvo" em cada linha */
const CKS={
 '1'(t){const s=sel(),i=s.indexOf(t.dataset.id);if(t.checked&&i<0)s.push(t.dataset.id);if(!t.checked&&i>=0)s.splice(i,1);pintaSel()},
 'g'(t){const ids=grpIds(t.dataset.k);st.crmSel=t.checked?[...new Set([...sel(),...ids])]:sel().filter(i=>!ids.includes(i));pintaSel()}};
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.ck&&CKS[t.dataset.ck])CKS[t.dataset.ck](t)});
INPUTS['crm-lt']=t=>{if(st.modal)st.modal.tx=t.value};
/* passar o mouse numa linha acende o ponto dela no mapa, e no ponto mostra de quem é; clicar no ponto abre o lead */
let pmT=null;const pmTip=()=>pmT&&document.contains(pmT)?pmT:(pmT=Object.assign(document.createElement('div'),{className:'pm-tip'}),pmT.setAttribute('aria-hidden','true'),document.body.appendChild(pmT),pmT);
const acende=id=>{document.querySelectorAll('.pm-d i.lit').forEach(e=>e.classList.remove('lit'));if(id){const e=document.querySelector(`.pm-d i[data-id="${id}"]`);if(e)e.classList.add('lit')}};
document.addEventListener('mouseover',e=>{const t=e.target;if(!t.closest)return;const d=t.closest('.pm-d i[data-id]');
 if(d){const l=S().leads.find(x=>x.id===d.dataset.id);if(!l)return;const p=pmTip();p.innerHTML=`<b>${esc(l.n)}</b><span>${esc(l.emp)} · <span class="num">${rs(l.v)}</span></span><span class="${st4(l)==='a'?'late':''}">${l.stage==='perdido'?esc(LOST(l)||'Motivo não anotado'):esc(l.next||'Sem próxima ação')}${isOpen(l)&&l.nd?' · '+(st4(l)==='a'?'atrasado, era ':'')+due(l.nd).t:''}</span>`;p.style.display='flex';const r=d.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';p.style.top=(r.top-h-8<8?r.bottom+8:r.top-h-8)+'px';acende(l.id);return}
 if(pmT)pmT.style.display='none';const r=t.closest('.pm-r[data-id]');acende(r?r.dataset.id:'')},{passive:true});
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('.pm-d i[data-id]');if(d){if(pmT)pmT.style.display='none';go('lead-'+d.dataset.id)}});
addEventListener('hashchange',()=>{if(pmT)pmT.style.display='none';if(!/^#?crm([/?]|$)/.test(location.hash))solta()});
/* para o endereço: jeito de ver, funil e visão salva */
window.CRMV={le(){const u=crmEnsure().ui,p=PIPE();return [vEff(),p!=='all'&&'funil-'+p,u.vw!=='tudo'&&'visao-'+u.vw]},
 poe(s){const e=crmEnsure(),u=e.ui,q=k=>(s.find(x=>x.startsWith(k))||'').slice(k.length),p=q('funil-'),w=q('visao-')||'tudo',v=s[0];vaiFunil(p&&AG(p)?p:'all');
  if(u.vw!==w&&(w==='tudo'||VWP().some(x=>x[0]===w)||e.views.some(x=>x.id===w))){u.vw=w;const z=e.views.find(x=>x.id===w);Object.assign(u,clone(z?z.snap:SNAP0()))}
  if(['quadro','panorama','lista'].includes(v)&&vEff()!==v){u.view='auto';if(vEff()!==v)u.view=v}}};
/* a visão ativa também conta quando outra tela pede: o Painel e o Marketing abrem o CRM já no recorte certo */
window.CRMX={leads:()=>S().leads,etapas:k=>SN(k),cor:k=>SC(k),motivos:MOT,origem:k=>SRC[k][1],origemIc:srcIc,
 ver({pipe='all',vw='tudo',stg='',src='',lk='',val=''}={}){st.drawer=null;st.pop=null;vaiFunil(pipe);const u=crmEnsure().ui;Object.assign(u,SNAP0(),{vw});u.stg=stg;u.f={src:src?[src]:[],ag:[],val,...(lk?{lk}:{})};if(stg||lk||src)u.view='panorama';u.og={};u.lim={};go('crm')}};
A['crm-ver']=el=>{const d=el.dataset;CRMX.ver({pipe:d.pipe||'all',vw:d.vw||'tudo',stg:d.stg||'',src:d.src||'',lk:d.lk||''})};

}
