/* 3.29 · Conversa da equipe com cada IAgente: o que cada um conta, o histórico, os arquivos e as respostas de exemplo.
   Só dados fictícios. A tela em si mora em js/pages/iara.js (a mesma para a Iara e para todos os IAgentes).
   Nada de função dentro das mensagens: elas ficam no estado e precisam virar texto. */
{
const dia=n=>fData(plusDays(n)).slice(0,5);
/* tudo acompanha o dia de hoje: datas curtas, as três últimas semanas fechadas e o mês (vira 4 dias depois da virada, para falar do mês que já tem números) */
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DS=['dom','seg','ter','qua','qui','sex','sáb'];
const dm=n=>{const d=plusDays(n);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)};
const SEM=(()=>{for(let n=-2;;n--){const w=plusDays(n).getDay();if(w>0&&w<6)return DS[w]}})();
const sem=k=>{const h=(new Date().getDay()+6)%7,a=plusDays(-h-7*k),b=plusDays(-h-7*k+6),m=a.getMonth()===b.getMonth(),z=d=>String(d.getMonth()+1).padStart(2,'0');return `${a.getDate()}${m?'':'/'+z(a)} a ${b.getDate()}/${z(b)}`},S1=sem(1),S2=sem(2),S3=sem(3);
const M0=plusDays(-4).getMonth(),mes=MES[M0],antes=MES[(M0+11)%12],Cap=s=>s[0].toUpperCase()+s.slice(1);
const troca=s=>s.replace(/dezembro|Dezembro|novembro|Novembro/g,x=>({dezembro:mes,Dezembro:Cap(mes),novembro:antes,Novembro:Cap(antes)})[x]);
const hoje=v=>typeof v==='string'?troca(v):typeof v==='function'?(...a)=>hoje(v(...a)):v instanceof RegExp?new RegExp(troca(v.source),v.flags):Array.isArray(v)?v.map(hoje):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[troca(k),hoje(x)])):v;
const me=(t,tm,x)=>({who:'me',t,tm,...(x||{})});
const ag=(t,tm,x)=>({who:'ag',t,tm,...(x||{})});

/* ---------- arquivos que aparecem nas conversas: o clique abre a folha ao lado ---------- */
const FILES=window.CHAT_FILES=hoje({
 'Orçamento Embalagens Sul.pdf':{h:'Embalagens Sul',s:()=>`Orçamento nº 0412 · ${fData(plusDays(-10))}`,meta:'PDF · 2 páginas · 180 KB',c:['Item','Qtd','Valor'],r:[['Caixa de bolo 25 cm','300','R$ 540,00'],['Caixa de bolo 30 cm','200','R$ 420,00'],['Fita de cetim','20','R$ 96,00']],hl:0,n:'Entrega na sexta-feira, até 10h.'},
 'Vendas de dezembro.xlsx':()=>{const d=sems();return {h:'Vendas das três últimas semanas',s:()=>'Planilha · 3 semanas',c:['Semana','Pedidos','Total'],r:d.map(x=>[x[0],String(x[2]),RS(x[1])]),hl:maior(d)}},
 'Estoque de dezembro.xlsx':{h:'Estoque de caixas',s:()=>'Planilha · 1 aba',c:['Item','Temos','Dura até'],r:[['Caixa de bolo 25 cm','42','10 dias'],['Caixa de bolo 30 cm','65','16 dias'],['Fita de cetim','8 rolos','20 dias']],hl:0},
 'Comparação das embalagens.xlsx':{h:'Embalagens de janeiro',s:()=>'Planilha · 2 fornecedores',c:['','Embalabem','Caixa Forte'],r:[['Preço do pedido','R$ 1.500','R$ 1.380'],['Entrega','7 dias','10 dias'],['Já compramos lá','Sim','Não']],hl:1},
 'Cotação da farinha.xlsx':{h:'Farinha de trigo, 25 kg',s:()=>'Planilha · 3 fornecedores',c:['Fornecedor','Saca','Entrega'],r:[['Moinho Real','R$ 96','2 dias'],['Casa do Trigo','R$ 99','6 dias'],['Grãos do Vale','R$ 101','3 dias']],hl:0,n:'25 sacas no Moinho Real: R$ 2.400.'},
 'Compras de dezembro.xlsx':{h:'Compras de dezembro',s:()=>'Planilha · 1 aba',c:['Grupo','Pedidos','Total'],r:[['Farinha e polvilho','4','R$ 6.180'],['Queijo e leite','9','R$ 5.340'],['Embalagens','2','R$ 2.910'],['Café e bebidas','3','R$ 1.270']],hl:0},
 'Leads de dezembro.xlsx':()=>{const k=cont();return {h:'Contatos dos últimos 30 dias',s:()=>`Planilha · ${k.n} contatos`,c:['De onde veio','Contatos','Viraram pedido'],r:k.d.map(([n,v])=>[n,String(v),String(k.f[n]||0)]),hl:0}},
 'Proposta Construtora Horizonte.pdf':{h:'Café da manhã na obra',s:()=>'Proposta · Construtora Horizonte',c:['Item','Qtd','Valor'],r:[['Café da manhã completo','60','R$ 3.900,00'],['Entrega e montagem','1','R$ 300,00']],hl:0,n:'Total: R$ 4.200,00.'},
 'Pós-venda antes da pausa.xlsx':{h:'Pós-venda',s:()=>'Planilha · 22 conversas',c:['Resultado','Conversas'],r:[['Deu nota e comentou','13'],['Não respondeu','5'],['Pedi antes da entrega','4']],hl:2},
 'Proposta Construtora Alfa.pdf':{h:'Exames admissionais',s:()=>'Proposta · Construtora Alfa',c:['Exame','Pessoas','Valor'],r:[['Consulta clínica','40','R$ 3.600,00'],['Exame de sangue','40','R$ 2.400,00'],['Audiometria','30','R$ 1.800,00']],hl:0,n:'Total: R$ 7.800,00.'},
 'Briefing Café Aroma.pdf':{h:'Briefing · Café Aroma',s:()=>'1 página',c:['Pergunta','Resposta'],r:[['O que vocês vendem?','Café especial e doces da casa'],['Quem compra?','Quem trabalha no bairro, de 25 a 45 anos'],['Como quer ser visto?','Perto, simples e bem feito'],['Onde a marca aparece primeiro?','Sem resposta ainda']],hl:3}
});

/* ---------- decisões que esperam a pessoa: são as mesmas de Pra você (window.PV), com a pergunta na voz de quem pediu ----------
   pv: qual pedido de Pra você · k: o que cada botão responde lá · d: o que o IAgente diz depois */
const ASKS=window.CHAT_ASKS={
 emb:{a:'gui',pv:'n:n1',k:['opt','opt'],t:'Embalagens de janeiro: qual fornecedor?',o:[['Embalabem','Entrega em 7 dias. Já compramos lá.'],['Caixa Forte','8% mais barata. Entrega em 10 dias.']],
  d:['Fechado, vou com a Embalabem. O pedido chega em 7 dias, e eu confiro a entrega.','Fechado, vou com a Caixa Forte. Sai 8% mais barato e chega em 10 dias. As caixas que temos duram até lá.'],st:['Fiz o pedido','Coloquei a entrega no calendário'],dn:['truck','1 pedido de embalagens feito']},
 hot:{a:'rita',pv:'e:E1040',k:['ok','nao'],t:'Posso aceitar a encomenda do Hotel Serra Azul?',s:'São 400 salgados para daqui a 4 dias. A cozinha dá conta, e o sinal de 50% já foi pago.',o:[['Aprovar',''],['Recusar','']],yn:1,
  d:['Encomenda aceita. A cozinha recebe a lista agora, e eu lembro o hotel na véspera.','Certo, não aceitei. Nada foi enviado ao hotel. Se quiser, eu escrevo a resposta para você conferir.'],st:['Avisei a cozinha','Marquei o lembrete da véspera'],dn:['circle-check','1 encomenda aceita']},
 sab:{a:'davi',pv:'n:v1',k:['opt','later'],t:'Posso remarcar as consultas de sábado?',s:'São 6 pacientes. Ofereço segunda ou terça, no mesmo horário.',o:[['Pode remarcar',''],['Espere, vou ver','']],yn:1,keep:1,
  d:['Mandei mensagem para os 6 pacientes. Quatro já escolheram segunda, e aviso aqui quando os outros dois responderem.','Certo, não mando nada ainda. Preciso da sua resposta hoje, para ninguém vir à toa no sábado.'],st:['Vi os horários de segunda e terça','Escrevi para cada paciente'],dn:['send','6 pacientes avisados']}
};

/* ---------- vendas e contatos: os mesmos números do Painel e do CRM (window.HN) ---------- */
const RS=v=>'R$ '+nfmt(Math.round(v)),DOM=()=>(new Date().getDay()+6)%7+1;
const vend=(de=0,dias=30)=>HN.vendas({dias,de});
const sems=()=>[[S3,3],[S2,2],[S1,1]].map(([n,k])=>{const v=vend(DOM()+7*(k-1),7);return [n,v.v,v.n]});
const maior=L=>L.reduce((m,x,i)=>x[1]>L[m][1]?i:m,0);
const graf=()=>{const d=sems();return {t:'Vendas por semana',u:'R$ ',d:d.map(x=>[x[0],x[1]]),hl:maior(d)}};
const melhor=()=>{const d=sems();return `A melhor semana foi a de ${d[maior(d)][0]}.`};
const cont=()=>{const N={wa:'WhatsApp',ig:'Instagram',site:'Site',ind:'Indicação'},g={},f={};const L=HN.leads({dias:30});L.forEach(l=>{const k=N[l.src]||'Outros';g[k]=(g[k]||0)+1;if(l.stage==='fechado')f[k]=(f[k]||0)+1});return {n:L.length,d:Object.entries(g).sort((a,b)=>b[1]-a[1]),f}};

/* ---------- cada IAgente ----------
   c: cor da área · faz: o que ele faz, em uma linha · apps: [id em Apps, o que está acontecendo lá]
   now: o que está fazendo · voz: exemplo de áudio da pessoa · sug: pedidos prontos · L: conversas · M: mensagens · P: painel · R: respostas */
const TOP={t:'Centos vendidos no mês',u:'',d:[['Coxinha',96],['Pão de queijo',88],['Kibe',52],['Empada de frango',41]],hl:0};
const grCmp=()=>({t:'Vendas em 30 dias',u:'R$ ',d:[['30 dias anteriores',vend(30).v],['Últimos 30 dias',vend().v]],hl:1});
const cmp=()=>{const a=vend(30).v,b=vend().v,p=a?Math.round((b/a-1)*100):0;return `Foram ${RS(b)} nos últimos 30 dias e ${RS(a)} nos 30 anteriores: ${p<0?`${-p}% a menos`:`${p}% a mais`}.`};
const G=window.CHAT_GENTE=hoje({
gui:{c:'var(--area-3)',faz:'Compro embalagens e ingredientes, e comparo preços para você.',apps:[['estoque','Queijo canastra acaba em 2 dias']],
 voz:'Guilherme, quanto a gente já gastou em compras neste mês?',
 now:()=>({t:'Acompanhando 3 entregas',s:'a próxima chega amanhã, às 9h',p:60,st:[['ok','Leite: chega amanhã'],['ok','Frango: nota conferida'],['run','Polvilho: esperando o rastreio']]}),feito:'Preços e prazos comparados',
 sug:[['boxes','O que está acabando no estoque?','Controle de estoque'],['wallet','Quanto gastamos em compras neste mês?','Compras de dezembro'],['scale','Compara o preço da farinha','3 fornecedores'],['truck','Que entregas chegam nesta semana?','Fornecedores']],
 L:[['queijo','Queijo canastra acabando','Hoje','07:45'],['farinha','Preço da farinha de trigo','Hoje','07:20'],['cafe','Café em grão para janeiro','Ontem'],['entregas','Dias de entrega dos fornecedores','Últimos 7 dias'],['limite','Até quanto posso comprar sozinho','Fixadas']],
 M:()=>({
  agora:[ag('Oi, Heitor! Uma compra espera você. Sem resposta, eu paro as compras em 2 dias.','08:01'),
   ag('Comparei os dois fornecedores de embalagens. A diferença está no preço e no prazo.','08:01',{steps:[['Pedi proposta aos dois fornecedores','responderam por e-mail'],['Comparei preço, prazo e quantidade','300 caixas'],['Montei a comparação','2 fornecedores']],secs:11,file:['Comparação das embalagens.xlsx','xls'],ask:'emb'})],
  queijo:[ag('O queijo canastra acaba em 2 dias: sobraram 6 kg. Posso pedir 20 kg ao Laticínios da Serra, que entrega amanhã.','07:45',{app:'estoque',draft:{to:'Laticínios da Serra',ch:'WhatsApp',t:'Bom dia! Aqui é da HeadOffice. Precisamos de 20 kg de queijo canastra para amanhã, até as 10h. O quilo continua R$ 55? Pode confirmar para mim?'}})],
  farinha:[me('Vê se a farinha está mais barata em outro lugar','07:12'),ag('Pedi preço a três fornecedores. O Moinho Real continua o melhor: R$ 96 a saca, com entrega em 2 dias.','07:20',{steps:[['Pedi preço a três fornecedores','todos responderam'],['Igualei quantidade e frete','25 sacas de 25 kg'],['Montei a comparação','']],secs:14,table:{c:['Fornecedor','Saca','Entrega'],r:[['Moinho Real','R$ 96','2 dias'],['Casa do Trigo','R$ 99','6 dias'],['Grãos do Vale','R$ 101','3 dias']],hl:0},file:['Cotação da farinha.xlsx','xls']}),me('Boa! Pode deixar pronto o pedido','07:24',{rx:{ag:'👍'}})],
  cafe:[me('Precisamos de café para janeiro?','ontem'),ag('Ainda não. Temos 14 kg, que duram até a metade do mês. Peço de novo quando chegar a 5 kg.','ontem')],
  entregas:[me('Me lembra os dias de entrega',SEM),ag('Cada fornecedor tem um dia fixo. Se algum atrasar, eu aviso você no mesmo dia.',SEM,{table:{c:['Fornecedor','Dia','Horário'],r:[['Moinho Real','Terça','até 9h'],['Laticínios da Serra','Todo dia','até 10h'],['Embalabem','Sexta','até 12h']]}})],
  limite:[ag('Combinamos assim: até R$ 2.000 por pedido eu compro sozinho. Acima disso, eu peço o seu ok antes.',dm(-27))]}),
 P:{agora:{files:[['Comparação das embalagens.xlsx','xls']],read:[['mail','Propostas dos dois fornecedores','e-mail'],['boxes','Controle de estoque','app']]},
  queijo:{read:[['boxes','Controle de estoque','app'],['message-circle','Conversa com o Laticínios da Serra','WhatsApp']]},
  farinha:{files:[['Cotação da farinha.xlsx','xls']],read:[['mail','Respostas de 3 fornecedores','e-mail'],['database','Compras de novembro','Dados']],done:[['file-text','1 comparação feita']]},
  entregas:{read:[['calendar-days','Agenda da loja','Google Agenda']]}},
 R:[[/estoque|acab|falt/i,{t:'Só o queijo canastra preocupa: 6 kg, que duram 2 dias. O frango desfiado dura 3 dias, e o resto passa de 4.',app:'estoque',steps:[['Abri o Controle de estoque','7 ingredientes'],['Comparei com o uso da semana','']]}],
  [/gast|quanto.*(m[eê]s|compra)|compras? d/i,{t:'Foram R$ 15.700 em dezembro, em 18 pedidos. Farinha e polvilho são a maior parte.',chart:{t:'Compras de dezembro',u:'R$ ',d:[['Farinha e polvilho',6180],['Queijo e leite',5340],['Embalagens',2910],['Café e bebidas',1270]]},file:['Compras de dezembro.xlsx','xls'],steps:[['Somei as notas do mês','18 pedidos'],['Separei por grupo','4 grupos'],['Montei a planilha','']]}],
  [/farinha|compar/i,{t:'O Moinho Real tem o melhor preço da farinha: R$ 96 a saca, com entrega em 2 dias.',table:{c:['Fornecedor','Saca','Entrega'],r:[['Moinho Real','R$ 96','2 dias'],['Casa do Trigo','R$ 99','6 dias'],['Grãos do Vale','R$ 101','3 dias']],hl:0},steps:[['Pedi preço a três fornecedores',''],['Igualei quantidade e frete','']]}],
  [/entreg|cheg|semana/i,{t:'Chegam três entregas: leite amanhã às 9h, frango em 2 dias e polvilho na sexta.',steps:[['Olhei os pedidos abertos','3 pedidos'],['Conferi os rastreios','']]}],
  [/embal|caixa/i,{t:'A Embalabem entrega em 7 dias. A Caixa Forte é 8% mais barata, mas demora 10. A escolha é sua.',ask:'emb',file:['Comparação das embalagens.xlsx','xls']}]]},

luna:{c:'var(--area-2)',faz:'Transformo vendas e contatos em relatórios fáceis de ler.',
 voz:'Luna, qual foi a melhor semana de vendas do mês?',
 now:()=>({t:'Preparando o relatório de segunda',s:'fica pronto às 7h',p:70,st:[['ok','Vendas somadas'],['ok','Leads lidos no CRM'],['run','Escrevendo o resumo']]}),
 sug:[['chart-column','Como estão as vendas?','Vendas por semana'],['star','O que mais vendeu no mês?','Produtos'],['trending-up','Compara com o mês anterior','Vendas'],['calendar-clock','Quando sai o próximo relatório?','Rotinas']],
 L:[['semana','Vendas por semana','Hoje','07:45'],['top','O que mais vendeu no mês','Ontem'],['nov','Comparação com o mês anterior','Últimos 7 dias'],['queda','Avisar se as vendas caírem','Fixadas']],
 M:()=>({
  agora:[ag('Não consegui terminar o relatório de leads. Ainda não tenho acesso ao CRM, e sem ele o relatório de segunda não sai.','08:01',{card:'fix'})],
  semana:[me('Como estão as vendas, semana a semana?','07:40'),ag(`Foram ${RS(vend().v)} nos últimos 30 dias, em ${vend().n} pedidos. ${melhor()}`,'07:45',{chart:graf(),steps:[['Somei os pedidos do site e do WhatsApp',`${vend().n} pedidos`],['Separei por semana','3 semanas'],['Conferi com o caixa','bateu']],secs:9,file:['Vendas de dezembro.xlsx','xls']}),me('Ficou ótimo, obrigado!','07:47',{rx:{ag:'❤️'}})],
  top:[me('O que mais vendeu?','ontem'),ag('A coxinha ficou na frente, com 96 centos. O pão de queijo vem logo depois.','ontem',{chart:TOP})],
  nov:[me('Estamos vendendo mais que no mês anterior?',SEM),ag(cmp(),SEM,{chart:grCmp()})],
  queda:[ag('Combinado. Se um dia vender 10% menos que o mesmo dia da semana anterior, eu aviso aqui.',dm(-25))]}),
 P:{agora:{read:[['contact','CRM do escritório','sem acesso'],['shopping-bag','Pedidos do site e do WhatsApp','Dados']]},
  semana:{files:[['Vendas de dezembro.xlsx','xls']],read:[['shopping-bag','Pedidos do site e do WhatsApp','Dados'],['wallet','Caixa das lojas','Dados']],done:[['chart-column','1 relatório feito']]},
  top:{read:[['shopping-bag','Pedidos do site e do WhatsApp','Dados']]},nov:{read:[['shopping-bag','Pedidos do site e do WhatsApp','Dados']]}},
 R:[[/nov|compar|anterior/i,()=>({t:cmp(),chart:grCmp(),steps:[['Somei os dois períodos','30 dias cada'],['Comparei os totais','']]})],
  [/mais vend|produto|top\b/i,{t:'A coxinha lidera, com 96 centos no mês.',chart:TOP,steps:[['Contei os pedidos por produto','']]}],
  [/quando|pr[oó]ximo|segunda|rotina/i,{t:'Toda segunda, às 7h. Ele traz vendas, contatos e o que mudou na semana.',steps:[['Abri as minhas rotinas','']]}],
  [/lead|crm|contato/i,()=>{const k=cont();return {erro:'Ainda não consigo ler os contatos: falta o meu acesso ao CRM. Libere na conversa de agora, e eu termino em seguida.',t:`Foram ${k.n} contatos novos nos últimos 30 dias, e a maioria veio pelo ${k.d[0][0]}.`,chart:{t:'De onde vieram',u:'',d:k.d,hl:0},file:['Leads de dezembro.xlsx','xls'],steps:[['Li o CRM',`${k.n} contatos`],['Separei por origem','']]}}],
  [/dezembro|venda|semana|m[eê]s|vai indo/i,()=>({t:`Foram ${RS(vend().v)} nos últimos 30 dias, em ${vend().n} pedidos. ${melhor()}`,chart:graf(),file:['Vendas de dezembro.xlsx','xls'],steps:[['Somei os pedidos',`${vend().n} pedidos`],['Separei por semana','3 semanas']]})]],
 FIX:()=>{const k=cont();return {t:`Pronto, já leio o CRM. Foram ${k.n} contatos novos nos últimos 30 dias, e a maioria veio pelo ${k.d[0][0]}. Quando o relatório ficar pronto, ele vai para você aprovar.`,chart:{t:'De onde vieram os contatos',u:'',d:k.d,hl:0},file:['Leads de dezembro.xlsx','xls'],steps:[['Abri o CRM','só leitura'],['Li os contatos dos últimos 30 dias',`${k.n} contatos`],['Montei o gráfico','']],secs:12}}},

bento:{c:'var(--area-1)',faz:'Tiro dúvidas do cardápio e anoto encomendas no WhatsApp.',apps:[['pedidos','4 pedidos recebidos agora'],['agenda','5 encomendas grandes']],
 voz:'Bento, o que falta para você começar a atender?',
 now:()=>({t:'Atendendo no WhatsApp',s:'2 conversas abertas',p:50,st:[['ok','Respondi sobre o cardápio'],['run','Anotando uma encomenda']]}),
 sug:[['rocket','O que falta para você atender?','Publicar'],['cake-slice','Que encomendas temos para sábado?','Agenda de encomendas'],['tag','Quanto custa o bolo de fubá?','Tabela de preços'],['message-circle','O que você responde se atrasar?','Regras']],
 L:[['aval','Avaliação de 2 estrelas','Hoje','07:50'],['fuba','Preço do bolo de fubá','Hoje','07:32'],['muitos','Encomenda para 80 pessoas','Ontem'],['roteiro','Roteiro de boas-vindas','Últimos 7 dias'],['nunca','O que eu nunca prometo','Fixadas']],
 M:()=>({
  agora:[ag('Já sei o cardápio, os preços e os horários. Para eu atender os clientes, falta pouco.','08:01',{card:'publicar'})],
  aval:[me('Responde as avaliações do Google desta semana','07:41'),ag('As duas de 5 estrelas eu já agradeci. A de 2 estrelas é uma reclamação, então espero o seu ok antes de publicar.','07:50',{steps:[['Li as 3 avaliações novas','duas de 5 e uma de 2 estrelas'],['Agradeci as duas de 5 estrelas','com o texto que você aprovou'],['Escrevi a resposta da reclamação','']],secs:10,draft:{to:'Diego',ch:'Google, resposta pública',nm:'em nome da loja',bt:'Publicar resposta',ok:'Publicado no Google',t:'Oi, Diego. Você tem razão: 40 minutos de espera é tempo demais. Vamos rever o atendimento de sábado. Se puder, chame a loja no WhatsApp para a gente acertar isso com você.'}})],
  fuba:[me('No teste você disse que o bolo de fubá custa R$ 32. Está errado','07:30'),ag('Errei, obrigado por avisar. No balcão ele custa R$ 38,00. R$ 32,00 é o preço de atacado, e eu misturei os dois. Já corrigi e refiz o teste: acertei 12 de 12.','07:32',{steps:[['Conferi a Tabela de preços','varejo e atacado'],['Corrigi a minha resposta',''],['Refiz o teste','12 de 12 certas']],secs:7})],
  muitos:[me('O que você faz se pedirem encomenda para 80 pessoas?','ontem'),ag('Anoto tudo, vejo o dia na Agenda de encomendas e passo para a loja confirmar. Acima de 50 pessoas eu não fecho sozinho.','ontem',{app:'agenda'})],
  roteiro:[ag('Preciso do roteiro de boas-vindas novo para atender quem chega pela primeira vez. A Rita e o Otto pediram o mesmo arquivo.',SEM,{pv1:'n:n3'})],
  nunca:[ag('Não prometo prazo de entrega e não dou desconto sem falar com a Carla. Se o cliente reclamar, eu passo para uma pessoa.',dm(-14))]}),
 P:{agora:{read:[['file-text','Cardápio de 2027','PDF'],['book-open','Perguntas frequentes','14 respostas'],['globe','Site da loja','lido ontem']]},
  aval:{now:{t:'Esperando o seu ok',s:'1 resposta para publicar',p:75,st:[['ok','2 avaliações agradecidas'],['run','Resposta da reclamação']]},read:[['star','Avaliações do Google','3 novas']],done:[['star','2 avaliações respondidas']]},
  fuba:{read:[['tag','Tabela de preços','app']],done:[['circle-check','1 resposta corrigida']]},muitos:{read:[['calendar-days','Agenda de encomendas','app']]}},
 R:[[/falta|public|come[cç]ar|atender\b/i,{get t(){const a=AG('bento');return a&&window.PRONTO&&a.status==='rascunho'?PRONTO.frase(a):'Já estou no ar.'},card:'publicar',steps:[['Conferi a minha configuração','4 partes']]}],
  [/encomend|s[aá]bado|festa/i,{t:'Para sábado tenho a encomenda da Cecília Rangel: 100 pães de queijo, para retirar na loja.',app:'agenda',steps:[['Abri a Agenda de encomendas',''],['Olhei o sábado','1 encomenda']]}],
  [/quanto|pre[cç]o|custa|bolo/i,{t:'O bolo de fubá inteiro custa R$ 38,00 no balcão e R$ 32,00 no atacado.',steps:[['Consultei a Tabela de preços','']]}],
  [/atras|reclam|desconto/i,{t:'Peço desculpas, não invento prazo e passo a conversa para a Carla. Ela recebe o resumo e já sabe o que aconteceu.',steps:[['Li as minhas regras','2 regras']]}],
  [/pedido/i,{t:'Hoje são 12 pedidos: 4 recebidos, 3 no forno e 5 que já saíram.',app:'pedidos',steps:[['Abri o Painel de pedidos do dia','12 pedidos']]}]]},

rita:{c:'var(--area-4)',faz:'Vendo para empresas e eventos, da proposta ao pedido.',apps:[['precos','142 produtos no atacado']],
 voz:'Rita, quais propostas ainda estão sem resposta?',
 now:()=>({t:'Conversando com 3 empresas',s:'no WhatsApp e no e-mail',p:55,st:[['ok','Colégio Monte Verde: lembrete enviado'],['ok','Hotel Liberdade: visita combinada'],['run','Construtora Horizonte: proposta']]}),
 sug:[['receipt','Quais propostas esperam resposta?','CRM'],['tag','Qual o preço da coxinha no atacado?','Tabela de preços'],['calendar-check','O que eu preciso fazer hoje?','Vendas para empresas'],['mail','Escreve um convite para o Hotel Liberdade','E-mail']],
 L:[['horizonte','Proposta da Construtora Horizonte','Hoje','07:58'],['monte','Colégio Monte Verde: lanche do semestre','Hoje','07:55'],['abertas','Propostas para empresas','Hoje','07:30'],['verao','Texto da campanha de verão','Ontem'],['hotel','Visita ao Hotel Liberdade','Ontem'],['coffee','Coffee break do Escritório Pires','Últimos 7 dias'],['atacado','Preços de atacado','Fixadas']],
 M:()=>({
  agora:[ag('Bom dia, Heitor! O Hotel Serra Azul fez uma encomenda grande, e eu só fecho com o seu ok.','08:01',{steps:[['Conferi a agenda da cozinha','tem vaga no dia'],['Pedi o sinal ao hotel','50% pago']],secs:9,ask:'hot'})],
  verao:[me('O texto da campanha de verão está no tom da marca?','ontem'),ag('Quase. Troquei 3 trechos que soavam formais demais. A versão nova está em Tarefas.','ontem',{pv1:'t:13'})],
  horizonte:[me('Prepara a proposta da Construtora Horizonte e me mostra','07:50'),ag('Pronta. É café da manhã para 60 pessoas na obra. Escrevi também a mensagem para o Eduardo.','07:58',{steps:[['Li o pedido do Eduardo Ramos','chegou pelo site'],['Calculei com a Tabela de preços','60 pessoas'],['Montei a proposta','2 itens']],secs:13,file:['Proposta Construtora Horizonte.pdf','pdf'],draft:{to:'Eduardo Ramos',ch:'E-mail',t:'Oi, Eduardo! Segue a proposta do café da manhã para 60 pessoas na obra, com entrega e montagem: R$ 4.200,00. Se estiver tudo certo, me diga o melhor dia e eu reservo a data para vocês.'}})],
  monte:[me('O Colégio Monte Verde respondeu?','07:51'),ag('Ainda não. A proposta de R$ 9.600 está parada há 2 dias. Eles costumam responder melhor por telefone, então sugiro que o Rafael ligue hoje. Peço para ele?','07:55',{qr:'monte',steps:[['Abri a conversa com o Sérgio Antunes','6 mensagens'],['Vi quando ele responde','quase sempre por telefone']],secs:6})],
  abertas:[me('Quais são as maiores propostas abertas?','07:28'),ag('Estas são as duas para chamar primeiro. Juntas, somam R$ 16.100.','07:30',{table:{c:['Cliente','Valor','Próximo passo'],r:[['Colégio Monte Verde','R$ 9.600','Ligar hoje'],['Casamento de Fernanda e Caio','R$ 6.500','Degustação']]},link:['crm','Abrir o CRM']})],
  hotel:[me('Marca a visita do Rafael ao hotel','ontem'),ag(`Combinei com o Rogério Faria para ${dia(5)}, às 10h. Está na agenda do Rafael, com o endereço.`,'ontem')],
  coffee:[ag('A Mariana Couto, do Escritório Pires, pediu coffee break todo mês para 25 pessoas. Mandei o cardápio e aviso quando ela escolher.',SEM)],
  atacado:[ag('Uso sempre estes preços de atacado. Se um mudar na Tabela de preços, eu passo a usar o novo na hora.',dm(-28),{app:'precos',table:{c:['Produto','Unidade','Atacado'],r:[['Coxinha','cento','R$ 98'],['Kibe','cento','R$ 94'],['Empada de frango','cento','R$ 108'],['Pão de queijo','kg','R$ 42']]}})]}),
 P:{agora:{read:[['calendar-days','Agenda da cozinha','app'],['message-circle','Conversa com o Hotel Serra Azul','WhatsApp']]},verao:{read:[['palette','DNA da marca','Marketing']],done:[['pencil','3 trechos trocados']]},
  horizonte:{files:[['Proposta Construtora Horizonte.pdf','pdf']],read:[['contact','Eduardo Ramos, Construtora Horizonte','CRM'],['tag','Tabela de preços','app']]},
  monte:{read:[['message-circle','Conversa com Sérgio Antunes','WhatsApp']]},abertas:{read:[['contact','Eventos e empresas','CRM']]},hotel:{read:[['calendar-days','Agenda do Rafael','Google Agenda']],done:[['calendar-check','1 visita marcada']]},atacado:{read:[['tag','Tabela de preços','app']]}},
 R:[[/proposta|resposta|abert/i,{t:'As duas para chamar primeiro: Colégio Monte Verde, de R$ 9.600, e o casamento de Fernanda e Caio, de R$ 6.500.',link:['crm','Abrir o CRM'],steps:[['Olhei as propostas no CRM','']]}],
  [/pre[cç]o|atacado|coxinha|quanto/i,{t:'No atacado, o cento da coxinha sai por R$ 98. No varejo, R$ 120.',app:'precos',steps:[['Consultei a Tabela de preços','']]}],
  [/convite|escreve|e-?mail|hotel/i,{t:'Escrevi um convite curto. Confira antes de eu enviar.',draft:{to:'Rogério Faria',ch:'E-mail',t:'Oi, Rogério! Queremos levar um café com pão de queijo saindo do forno para o Hotel Liberdade provar. Pode ser na semana que vem, pela manhã? Leva 30 minutos.'},steps:[['Li a conversa com o Rogério',''],['Escrevi no tom da marca','']]}],
  [/hoje|fazer|dia/i,{t:'Duas coisas: conferir a proposta da Construtora Horizonte e pedir ao Rafael que ligue para o Colégio Monte Verde.',qr:'monte',steps:[['Olhei os próximos passos no CRM','2 para hoje']]}]]},

otto:{c:'var(--area-5)',faz:'Pergunto se o pedido chegou bem e chamo o cliente de volta.',apps:[['pesquisa','Nota 4,7 com 312 respostas']],
 voz:'Otto, por que você foi pausado?',
 now:()=>({t:'Escrevendo para quem comprou ontem',s:'3 clientes',p:35,st:[['ok','Lista de entregas conferida'],['run','Perguntando se chegou bem']]}),
 sug:[['star','Qual é a nota dos clientes?','Pesquisa de satisfação'],['repeat','Quem não voltou a comprar?','Pós-venda'],['circle-help','Por que você foi pausado?','Histórico'],['message-circle','Mostra a mensagem que você manda','Pós-venda']],
 L:[['cedo','Pedir avaliação na hora certa','Antes da pausa'],['volta','Quem não voltou a comprar','Antes da pausa'],['cesta','Cesta da Vera Lúcia','Antes da pausa'],['roteiro','Roteiro do pós-venda','Fixadas']],
 M:()=>({
  agora:[ag('Estou pausado e não falo com clientes. Você pode me perguntar o que quiser, e eu volto de onde parei quando você me reativar.','08:01',{card:'pausa'})],
  cedo:[me('Tem cliente reclamando que você pede avaliação antes de receber',dm(-21)),ag('É verdade. Aconteceu em 4 de 22 conversas. Quando eu voltar, só pergunto 30 minutos depois da entrega.',dm(-21),{app:'pesquisa',steps:[['Revi as 22 conversas','4 cedo demais'],['Mudei a hora da pergunta','30 minutos depois da entrega']],secs:9,file:['Pós-venda antes da pausa.xlsx','xls']})],
  volta:[me('Quem comprou uma vez e não voltou?',dm(-22)),ag('Escolhi três para chamar primeiro. São os que mais compraram.',dm(-22),{table:{c:['Cliente','Última compra','Valor'],r:[['Escritório Matos e Filhos','coffee break','R$ 1.800'],['Denise Prado','bolo','R$ 320'],['Vera Lúcia Campos','cesta','R$ 260']]}})],
  cesta:[ag('A Vera Lúcia recebeu a cesta de café da manhã. Falta perguntar como foi, e deixo isso para quando eu voltar.',dm(-20))],
  roteiro:[ag('Primeiro pergunto se chegou bem. Se sim, peço a nota. Se não, passo para uma pessoa na hora e não peço nota nenhuma.',dm(-30))]}),
 P:{cedo:{files:[['Pós-venda antes da pausa.xlsx','xls']],read:[['star','Pesquisa de satisfação','app']],done:[['clock','Hora da pergunta corrigida']]},volta:{read:[['contact','Pós-venda','CRM']]}},
 R:[[/nota|avalia|satisf/i,{t:'A nota está em 4,7, com 312 respostas. Quem reclama fala mais do atraso do que da comida.',app:'pesquisa',steps:[['Abri a Pesquisa de satisfação','312 respostas']]}],
  [/paus|por que/i,{t:'O Rafael me pausou porque eu pedia avaliação cedo demais. Já corrigi a hora da pergunta e estou pronto para voltar.',card:'pausa',steps:[['Li o meu histórico','']]}],
  [/volt|quem|comprar/i,{t:'Três clientes para chamar primeiro: Escritório Matos e Filhos, Denise Prado e Vera Lúcia Campos.',steps:[['Olhei as compras no CRM','']]}],
  [/mensagem|manda|mostra/i,{t:'Oi! Aqui é o Otto. Seu pedido chegou bem? Se faltou alguma coisa, me conta que a gente resolve.',steps:[['Abri o meu roteiro','']]}]]},

clara:{c:'var(--area-4)',faz:'Atendo os pacientes, marco consultas e tiro dúvidas da clínica.',
 voz:'Clara, tem horário livre amanhã de manhã?',
 now:()=>({t:'Confirmando as consultas de hoje',s:'12 de 14 confirmadas',p:86,st:[['ok','12 pacientes confirmados'],['run','Esperando Neide Martins'],['run','Esperando Família Souza']]}),
 sug:[['calendar-days','Como está a agenda de hoje?','Consultas'],['clock','Tem horário livre amanhã?','Agenda'],['users','Quem ainda não confirmou?','2 pacientes'],['stethoscope','O que você não responde?','Regras']],
 L:[['encaixe','Encaixe para a Roberta Dias','Hoje','07:40'],['preparo','Preparo do exame na remarcação','Ontem'],['alfa','Exames da Construtora Alfa','Últimos 7 dias'],['limites','O que eu não respondo','Fixadas']],
 M:()=>({
  agora:[ag('Bom dia! Hoje são 14 consultas, e 12 pacientes já confirmaram. Faltam a Neide Martins e a Família Souza.','08:01',{steps:[['Mandei os lembretes às 7h','14 pacientes'],['Li as respostas','12 confirmaram']],secs:5})],
  encaixe:[me('Consegue um encaixe para a Roberta Dias amanhã?','07:33'),ag('Consegui às 11h20, com o Dr. Paulo. Se você confirmar, eu aviso a Roberta.','07:40',{draft:{to:'Roberta Dias',ch:'WhatsApp',nm:'em nome da clínica',bt:'Enviar mensagem',t:'Oi, Roberta! Conseguimos um horário para você amanhã, às 11h20, com o Dr. Paulo. Posso confirmar?'}})],
  preparo:[ag('Agora, quando alguém remarca um exame, eu já mando o preparo na mesma mensagem. Testei com 5 pedidos, e todos receberam.','ontem')],
  alfa:[me('Como ficou a proposta da Construtora Alfa?',SEM),ag('São exames para 40 pessoas, por R$ 7.800. A Helena Rocha pediu uma versão com menos exames, e eu mando depois que a Marta revisar.',SEM,{file:['Proposta Construtora Alfa.pdf','pdf']})],
  limites:[ag('Não dou orientação médica, não leio resultado de exame e não falo de um paciente com outra pessoa. Nesses casos, chamo a equipe.',dm(-28))]}),
 P:{agora:{read:[['calendar-days','Agenda de hoje','14 consultas'],['message-circle','Respostas dos pacientes','WhatsApp']],done:[['send','14 lembretes enviados']]},encaixe:{read:[['calendar-days','Agenda do Dr. Paulo','amanhã']]},alfa:{files:[['Proposta Construtora Alfa.pdf','pdf']],read:[['contact','Exames e convênios','CRM']]}},
 R:[[/confirm|quem/i,{t:'Faltam a Neide Martins, das 14h, e a Família Souza, das 15h30. Mando outro lembrete às 11h.',steps:[['Li as respostas da manhã','12 de 14']]}],
  [/amanh|livre|hor[aá]rio|encaixe/i,{t:'Amanhã tenho dois horários: 9h40 e 11h20, os dois com o Dr. Paulo.',steps:[['Abri a agenda de amanhã','2 horários livres']]}],
  [/agenda|hoje|consulta/i,{t:'São 14 consultas. A manhã está cheia, e à tarde há um horário livre às 16h.',steps:[['Abri a agenda de hoje','14 consultas']]}],
  [/n[aã]o respond|limite|regra/i,{t:'Não dou orientação médica nem leio resultado de exame. Quando perguntam, chamo alguém da equipe.',steps:[['Li as minhas regras','']]}]]},

davi:{c:'var(--area-1)',faz:'Confirmo consultas e remarco quando o médico não pode.',
 voz:'Davi, quantos pacientes faltam responder?',
 feito:'Agenda de sábado conferida',now:()=>({t:'Confirmando as consultas de amanhã',s:'11 de 14 confirmadas',p:78,st:[['ok','11 confirmaram'],['ok','1 remarcou'],['run','Esperando 2 respostas']]}),
 sug:[['calendar-check','Quem confirmou para amanhã?','Consultas'],['calendar-days','Quem tem consulta no sábado?','6 pacientes'],['file-text','Quem precisa de guia do convênio?','Convênios'],['clock','Até que horas você manda mensagem?','Regras']],
 L:[['guia','Guia do convênio esquecida','Hoje','07:30'],['amanha','Confirmações de amanhã','Ontem'],['hora','Horário para avisar pacientes','Fixadas']],
 M:()=>({
  agora:[ag('A Dra. Lúcia avisou que não atende neste sábado. São 6 pacientes, e quero avisar todos ainda hoje.','08:01',{ask:'sab'})],
  guia:[me('O Carlos Eduardo chegou sem a guia do convênio','07:22'),ag('Foi falha minha: confirmei a consulta e não falei da guia. Revi as 31 conversas da semana e achei mais 2 pacientes sem o aviso. A mensagem para os dois está pronta.','07:30',{steps:[['Revi as conversas da semana','31 conversas'],['Achei quem não recebeu o aviso','2 pacientes'],['Mudei a minha mensagem','a guia agora vem primeiro']],secs:12,draft:{to:'2 pacientes',ch:'WhatsApp',nm:'em nome da clínica',bt:'Enviar aos dois',t:'Oi! Sua consulta está confirmada. Lembrete importante: o seu convênio pede a guia de autorização. Traga a guia no dia, por favor. Se precisar de ajuda, responda aqui.'}})],
  amanha:[me('Como estão as confirmações?','ontem'),ag('Onze pacientes confirmaram. Mando outro lembrete para os dois que faltam.','ontem',{chart:{t:'14 consultas',u:'',d:[['Confirmaram',11],['Sem resposta',2],['Remarcou',1]],hl:0}})],
  hora:[ag('Só mando mensagem das 8h às 19h. O que chega depois eu respondo na manhã seguinte.',dm(-28))]}),
 P:{agora:{read:[['calendar-days','Agenda de sábado','6 consultas'],['message-circle','Aviso da Dra. Lúcia','WhatsApp']]},guia:{read:[['messages-square','Conversas da semana','31 conversas']],done:[['circle-check','Mensagem corrigida']]},amanha:{read:[['calendar-days','Agenda de amanhã','14 consultas']]}},
 R:[[/s[aá]bado|l[uú]cia/i,{t:'São 6 pacientes no sábado, todos com a Dra. Lúcia. A decisão é sua.',ask:'sab',steps:[['Abri a agenda de sábado','6 consultas']]}],
  [/guia|conv[eê]nio/i,{t:'Quatro pacientes de amanhã têm convênio que pede guia. Todos já receberam o aviso.',steps:[['Conferi os convênios','14 pacientes']]}],
  [/confirm|amanh|falta/i,{t:'Onze confirmaram, um remarcou e dois ainda não responderam.',chart:{t:'14 consultas',u:'',d:[['Confirmaram',11],['Sem resposta',2],['Remarcou',1]],hl:0},steps:[['Li as respostas','14 pacientes']]}],
  [/hora|mensagem/i,{t:'Das 8h às 19h. Fora disso, espero a manhã seguinte.',steps:[['Li as minhas regras','']]}]]},

iris:{c:'var(--area-2)',faz:'Organizo o briefing antes da primeira reunião com o cliente.',
 voz:'Íris, o briefing do Café Aroma está completo?',
 now:()=>({t:'Lendo pedidos novos no e-mail',s:'1 briefing aberto',p:40,st:[['ok','Perguntas enviadas à Loja Trama'],['run','Esperando a resposta']]}),
 sug:[['rocket','O que falta para você começar?','Publicar'],['clipboard-list','Quais briefings estão abertos?','Projetos'],['circle-help','Que perguntas você faz?','Briefing'],['file-text','Resume o briefing do Café Aroma','1 página']],
 L:[['aroma','Briefing do Café Aroma','Hoje','07:48'],['recanto','Fotos da Pousada Recanto','Ontem'],['vale','Rótulos da Cervejaria Vale Alto','Últimos 7 dias'],['perguntas','Perguntas de todo briefing','Fixadas']],
 M:()=>({
  agora:[ag('Oi! Já sei as perguntas do briefing e o jeito de falar do estúdio. Falta pouco para eu receber os pedidos sozinha.','08:01',{card:'publicar'})],
  aroma:[me('Organiza o briefing do Café Aroma','07:41'),ag('Coloquei tudo em uma página. Faltou uma resposta: onde a marca vai aparecer primeiro. Pergunto para a Larissa antes da apresentação?','07:48',{qr:'aroma',steps:[['Li as respostas da Larissa Neves','e-mail e áudio'],['Organizei por pergunta','4 perguntas'],['Marquei o que faltou','1 resposta']],secs:8,file:['Briefing Café Aroma.pdf','pdf']})],
  recanto:[me('Pede as fotos da pousada','ontem'),ag('Escrevi para o Hugo Martins. Falta só o seu ok.','ontem',{draft:{to:'Hugo Martins',ch:'E-mail',t:'Oi, Hugo! Para começar o site da pousada, precisamos de umas dez fotos: quartos, café da manhã e a vista. Podem ser do celular, tiradas de dia. Consegue mandar até sexta?'}})],
  vale:[ag('O projeto dos rótulos foi fechado. Antes da reunião de início, preciso de três coisas do cliente.',SEM,{list:['Os sabores da linha de inverno','O tamanho das garrafas','Os textos obrigatórios do rótulo']})],
  perguntas:[ag('Estas são as quatro que nunca faltam.',dm(-28),{list:['O que vocês vendem?','Quem compra?','Como a marca quer ser vista?','Onde ela aparece primeiro?']})]}),
 P:{agora:{read:[['book-open','Perguntas frequentes','14 respostas']]},aroma:{files:[['Briefing Café Aroma.pdf','pdf']],read:[['mail','Respostas da Larissa Neves','e-mail']],done:[['file-text','1 briefing organizado']]},recanto:{read:[['contact','Hugo Martins, Pousada Recanto','CRM']]}},
 R:[[/falta|public|come[cç]ar/i,{t:'Falta conectar o e-mail do estúdio e dizer para quem vai o meu resumo.',card:'publicar',steps:[['Conferi a minha configuração','']]}],
  [/quais|abert/i,{t:'São dois: Café Aroma, quase completo, e Loja Trama, que ainda não respondeu.',steps:[['Olhei os projetos no CRM','2 briefings']]}],
  [/pergunta/i,{t:'Quatro, sempre nesta ordem.',list:['O que vocês vendem?','Quem compra?','Como a marca quer ser vista?','Onde ela aparece primeiro?'],steps:[['Abri o meu roteiro','4 perguntas']]}],
  [/aroma|resum|briefing/i,{t:'O Café Aroma vende café especial para quem trabalha no bairro, e quer parecer perto, simples e bem feito.',file:['Briefing Café Aroma.pdf','pdf'],steps:[['Li o briefing','1 página']]}]]}
});

/* quem foi criado agora: a conversa começa pelo que ele já sabe fazer */
window.chatGente=a=>G[a.id]||{c:'var(--area-4)',faz:((a.b&&a.b.faz&&a.b.faz.tarefas)||[])[0]||a.role,voz:`${a.name}, o que você já sabe fazer?`,novo:1,
 now:()=>({t:'Pronto para trabalhar',s:'esperando o primeiro pedido',p:10,st:[['run','Esperando você']]}),
 sug:[['sparkles','O que você já sabe fazer?','Tarefas'],['rocket','O que falta para você atender?','Publicar'],['book-open','O que você consulta para responder?','Conhecimento'],['shield-check','O que você nunca faz?','Regras']],
 L:[],P:{},M:()=>({agora:[ag(`Oi! Sou ${a.pron==='ela'?'a':'o'} ${a.name}. ${a.status==='rascunho'?'Ainda estou em rascunho, mas você já pode me ensinar por aqui.':'Por onde eu começo?'}`,now(),a.status==='rascunho'?{card:'publicar'}:{sug:1})]}),
 R:[[/sabe fazer|tarefa|fazer\?/i,{t:'É isto que eu já sei fazer:',list:((a.b&&a.b.faz&&a.b.faz.tarefas)||['Conversar com a sua equipe']).slice(0,5),steps:[['Li as minhas tarefas','']]}],
  [/falta|public|atender/i,{t:'Falta isto:',card:'publicar',steps:[['Conferi a minha configuração','']]}],
  [/consult|respond/i,{t:'Consulto estes conteúdos:',list:((a.b&&a.b.sabe&&a.b.sabe.itens)||[]).map(i=>i.n).slice(0,5),steps:[['Abri o que eu sei','']]}],
  [/nunca|regra/i,{t:'Sigo estas regras:',list:((a.b&&a.b.faz&&a.b.faz.regras)||['Peço o seu ok antes de enviar algo em seu nome']).slice(0,5),steps:[['Li as minhas regras','']]}]]};

/* a Iara: no escritório de exemplo, o histórico de sempre; nos outros, o recado fala de quem trabalha lá */
const rapidas=()=>window.PV&&PV.count()?['Dá para responder aqui mesmo. Toque na resposta de cada um, e eu passo na hora.','08:01',{lote:1}]:['Quer que eu mostre o que os IAgentes fizeram hoje?','08:01',{qr:'hoje'}];
/* a mais urgente é a que está aberta agora, não a de quando a frase foi escrita */
const urg=T=>{const i=window.PV&&PV.items()[0];if(!i)return '';if(T[i.id])return T[i.id];const a=i.ags[0];return i.cli?`A mais urgente: ${i.who} pediu para falar com uma pessoa.`:`A mais urgente é ${a?(a.pron==='ela'?'a da ':'a do ')+a.name:'esta'}: ${i.q}`};
const espv=x=>{const n=window.PV?PV.count():0;return n?`Bom dia! ${PV.nTx(n)} ${n===1?'espera':'esperam'} você hoje${n>1?', todas em Pra você':''}. ${x}`:'Bom dia! Está tudo em dia, e nada espera você.'};
window.CHAT_IARA=hoje({
 sabor:{agora:()=>[ag(espv(urg({'n:n1':'A mais urgente é a do Guilherme, que espera uma resposta sobre as embalagens há 5 dias.'})),'08:01',{audio:1}),ag(...rapidas())],
  L:[['gui','Resposta para o Guilherme sobre embalagens','Hoje','07:40'],['vend','Relatório de vendas','Hoje','07:12'],['esc','Escala do fim de semana','Ontem'],['kit','Campanha do kit festa','Ontem'],['luna','Treinar a Luna com o cardápio novo','Últimos 7 dias'],['nat','Festa em família: quem falta pagar','Últimos 7 dias'],['rotina','Rotina da segunda-feira','Fixadas']],
  M:()=>({
   gui:[me('Prepara uma resposta para o Guilherme sobre as embalagens e me mostra antes de enviar','07:31'),
    ag('Li a conversa com o Guilherme e o orçamento da Embalagens Sul. Ele pergunta quando as caixas de bolo chegam e se dá para trocar o tamanho.','07:32',{steps:[['Li a conversa com o Guilherme','12 mensagens, de seg a hoje'],['Abri o orçamento da Embalagens Sul','PDF, 2 páginas'],['Conferi o estoque de caixas','planilha Estoque de dezembro'],['Escrevi a resposta','no tom das suas mensagens']],secs:12,t2:'Pelo orçamento, a entrega é na sexta de manhã, e a caixa de 25 cm tem o mesmo preço. Escrevi assim:',draft:{to:'Guilherme',ch:'WhatsApp',done:'07:39',t:'Oi, Guilherme! As caixas de bolo saem na quinta e chegam aí na sexta de manhã. Dá para trocar para a de 25 cm sem mudar o preço. Te mando a nota assim que sair.'},file:['Orçamento Embalagens Sul.pdf','pdf']}),
    me('Manda e cria uma tarefa para conferir a entrega na sexta','07:38',{rx:{ag:'👍'}}),
    ag('Pronto, a mensagem foi. Deixei a tarefa "Conferir entrega das embalagens" para você na sexta às 9h, e aviso se a transportadora mudar o horário.','07:40')],
   vend:[me('Fecha o relatório de vendas dos últimos 30 dias','07:05'),ag(`${cmp()} ${melhor()}`,'07:12',{steps:[['Somei os pedidos do site e do WhatsApp',`${vend().n} pedidos`],['Comparei com os 30 dias anteriores',''],['Montei a planilha','3 semanas']],secs:8,file:['Vendas de dezembro.xlsx','xls']})],
   esc:[me('Monta a escala do fim de semana com quem pode','ontem'),ag('A escala está nas Tarefas: Paula e Carla no sábado, Marina no domingo de manhã. Ninguém passou de 8 horas no dia.','ontem',{link:['tarefas','Abrir as Tarefas']})],
   kit:[me('Escreve a campanha do kit festa para o Instagram','ontem'),ag('Fiz três versões curtas, todas com o preço e o link do pedido. Estão no Marketing, esperando seu ok para publicar.','ontem',{link:['marketing','Abrir o Marketing']})],
   luna:[me('Ensina o cardápio novo para a Luna',SEM),ag('A Luna já sabe os 18 itens novos e os preços. Testei com 5 perguntas de cliente e ela acertou todas.',SEM,{link:['chat-luna','Falar com a Luna']})],
   nat:[me('Quem ainda não pagou os pedidos da Festa em família?',SEM),ag('Faltam 6 clientes, somando R$ 1.140. Posso mandar um lembrete gentil para cada um?',SEM,{qr:'nat'})],
   rotina:[ag('Toda segunda às 8h eu mando o resumo da semana: vendas, conversas que pedem você e o que os IAgentes fizeram.',dm(-28))]}),
  P:{gui:{now:{t:'Conferir entrega das embalagens',s:'tarefa para sexta, 9h',p:66,st:[['ok','Mensagem enviada ao Guilherme'],['ok','Tarefa criada em Tarefas'],['run','Pedindo o rastreio à transportadora']]},files:[['Orçamento Embalagens Sul.pdf','pdf'],['Estoque de dezembro.xlsx','xls']],read:[['message-circle','Conversa com o Guilherme','WhatsApp'],['file-text','Orçamento Embalagens Sul','e-mail'],['database','Estoque de dezembro','Dados']],done:[['send','1 mensagem enviada'],['list-checks','1 tarefa criada']]},
   vend:{files:[['Vendas de dezembro.xlsx','xls']],read:[['shopping-bag','Pedidos do site e do WhatsApp','Dados']],done:[['file-text','1 planilha criada']]}}},
 viva:{agora:()=>[ag(espv(urg({'n:v1':'A mais urgente é a do Davi: a Dra. Lúcia não atende no sábado, e são 6 pacientes para remarcar.'})),'08:01',window.PV&&PV.count()?{lote:1}:{qr:'hoje'})],
  L:[['conf','Confirmações de hoje','Hoje','07:50'],['meta','Meta de confirmar na véspera','Fixadas']],
  M:()=>({conf:[me('Como estão as confirmações de hoje?','07:48'),ag('A Clara já confirmou 12 das 14 consultas. Faltam a Neide Martins e a Família Souza.','07:50')],meta:[ag('A meta é confirmar 95% das consultas na véspera. Estamos em 88%, e aviso você se cair.',dm(-28))]})},
 norte:{agora:()=>[ag('Oi! A Íris está quase pronta para receber os briefings. Falta conectar o e-mail do estúdio. Vamos fazer isso agora?','08:01',{qr:'iris'})],
  L:[['proj','Projetos deste mês','Hoje','07:40']],M:()=>({proj:[me('Quais projetos estão abertos?','07:38'),ag('São três conversas em andamento: Café Aroma, Pousada Recanto e Loja Trama. A Cervejaria Vale Alto já fechou.','07:40',{link:['crm','Abrir o CRM']})]})},
 novo:{agora:()=>[ag('Oi! Este escritório é novo. O que a sua empresa faz? Com isso eu já sugiro o primeiro IAgente.','08:01',{qr:'novo'})],L:[],M:()=>({})}});
}
