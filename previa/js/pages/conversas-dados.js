/* Conversas de exemplo: cada cliente tem a própria história, e o motivo da espera combina com o que foi dito.
   Tudo inventado. t = minutos antes de agora; w: c cliente, a IAgente, s aviso do sistema, me você. */
window.CVDADOS={
 /* sug nunca afirma o que ninguém confirmou: diz o que já se sabe, o que vai ser conferido e quando volta. _ant: conversa anterior, dias atrás e assunto */
 /* why = motivo curto · pede = o que resolve · wait = espera em minutos · sug = resposta sugerida */
 sabor:{
  'Juliana Prado':{ch:'whatsapp',ag:'rita',set:'vendas',wait:48,why:'Pediu desconto acima do limite',pede:'Aprovar 15% em 300 salgados ou manter os 8%.',orig:'Indicação de cliente',code:'A-2412',
   msgs:[['c','Oi! Quero 300 salgados sortidos para sábado. Retiro depois das 17h.',-71],['a','Oi, Juliana! Dá sim. Os 300 saem por R$ 276,00 e ficam prontos no sábado às 17h.',-70],['c','Fechando agora, você faz 15% de desconto? No mês passado eu já levei 200.',-52,9],['a','Consigo até 8%. Para 15% eu preciso perguntar para a equipe. Já volto.',-51],['c','Tá bom, espero.',-48]],
   sug:'Os 8% eu consigo garantir agora, e os 300 salgados ficam em R$ 253,92. Os 15% precisam de aprovação: vou pedir e te respondo ainda hoje.'},
  'Marcos Teixeira':{ch:'whatsapp',ag:'rita',set:'suporte',wait:35,why:'Pedido que não chegou',pede:'Descobrir onde está a entrega de ontem.',orig:'Site, botão de chat',code:'A-2419',
   msgs:[['a','Oi, Marcos! Como foi seu pedido de ontem? Dá uma nota de 0 a 10?',-44],['c','Ainda não chegou, na verdade.',-41],['a','Puxa, desculpe! Vou verificar com a loja.',-40],['c','Era para a festa do meu pai. Alguém consegue me dizer onde está?',-35]],
   sug:'Sinto muito, ainda mais sendo para a festa do seu pai. Vou falar com o entregador agora e te digo onde o pedido está assim que ele responder.'},
  'Ana Clara Lopes':{ch:'instagram',ag:'rita',set:'suporte',wait:22,why:'Faltou item no pedido',pede:'Repor o pão de queijo ou devolver R$ 78,00.',orig:'Anúncio no Instagram',code:'A-2426',
   msgs:[['c','Meu pedido chegou agora, mas veio faltando o pão de queijo.',-27],['a','Que chato, Ana Clara. Quantos faltaram?',-26],['c','O cento inteiro. A coxinha e o bolo vieram certinhos.',-24],['a','Entendi. Vou chamar alguém da equipe para resolver ainda hoje.',-23],['c','Os convidados chegam às 20h.',-22]],
   sug:'Sinto muito pelo que faltou. Vou ver com a loja se o pão de queijo consegue chegar antes das 20h e já te respondo. Se não der, vejo a devolução dos R$ 78,00.'},
  'Pedro Henrique':{ch:'site',ag:'rita',set:'financeiro',wait:26,why:'Cobrança em dobro',pede:'Conferir o cartão e estornar uma das duas.',orig:'Google, busca por encomendas',code:'A-2433',
   msgs:[['c','Oi, apareceram duas cobranças de R$ 210,00 no meu cartão pelo mesmo kit café da manhã.',-31],['a','Oi, Pedro! Achei o pedido e ele é um só. Você consegue mandar um print da fatura?',-30],['c','Acabei de anexar. As duas são de hoje, com um minuto de diferença.',-26]],
   sug:'Recebi a imagem das duas cobranças de R$ 210,00. Vou conferir com o financeiro e te respondo ainda hoje. Se for mesmo em dobro, peço o estorno de uma delas.'},
  'Bia Fonseca':{ch:'email',ag:'rita',set:'suporte',wait:27,why:'Quer mudar um pedido já pago',pede:'Trocar o endereço da entrega de amanhã.',orig:'Site, botão de chat',code:'A-2440',
   msgs:[['c','Boa tarde. A festa mudou de lugar e preciso trocar o endereço da entrega de amanhã. O pedido já está pago.',-39],['a','Boa tarde, Bia! Pode me passar o endereço novo?',-37],['c','É no salão do condomínio Jardim das Acácias, bairro Santa Efigênia. A entrega continua às 15h.',-27]],
   sug:'Anotei o endereço novo: salão do condomínio Jardim das Acácias, no Santa Efigênia. Vou confirmar com a entrega se dá para trocar para amanhã às 15h e já volto.'},
  'Restaurante Dona Lia':{ch:'whatsapp',ag:'rita',set:'suporte',wait:18,why:'Reclamação de atraso',pede:'Garantir a entrega das 7h de amanhã.',orig:'Indicação de cliente',code:'A-2447',
   msgs:[['c','Bom dia. O pão de queijo das 7h chegou às 8h30. Perdi o café da manhã inteiro.',-24],['a','Bom dia! Sinto muito. Vou registrar o atraso agora.',-23],['c','É a segunda vez na semana. Quero falar com quem cuida das entregas.',-18]],
   sug:'Você tem razão, e sinto muito pelo café da manhã perdido. Vou falar com quem cuida da rota das 7h e te respondo ainda hoje sobre a entrega de amanhã.'},
  'Felipe Araújo':{ch:'site',ag:'rita',set:'vendas',wait:12,why:'Pergunta que a Rita não soube responder',pede:'Dizer se a loja monta a mesa no local.',orig:'Google, busca por encomendas',code:'A-2454',
   msgs:[['c','Oi! Vocês montam a mesa de doces no salão ou só entregam?',-15],['a','Oi, Felipe! A entrega eu garanto. Sobre montar a mesa, vou confirmar com a equipe para não te passar errado.',-14],['c','Beleza. São 40 pessoas, no dia 16.',-12]],
   sug:'Vou confirmar com a equipe se montamos a mesa no salão e quanto fica para 40 pessoas no dia 16. Já volto com a resposta.'},
  'Sônia Ribeiro':{ch:'whatsapp',ag:'rita',set:'financeiro',wait:9,why:'Pediu reembolso',pede:'Decidir entre outro bolo e o dinheiro de volta.',orig:'Indicação de cliente',code:'A-2461',
   msgs:[['a','Oi, Sônia! O bolo de fubá chegou bem?',-20],['c','Chegou, mas estava solado no meio. Joguei metade fora.',-16],['a','Que pena! Posso mandar outro ou devolver o valor. O que você prefere?',-15],['c','Prefiro os R$ 46,00 de volta.',-9]],
   sug:'Sinto muito pelo bolo. Vou pedir a devolução dos R$ 46,00 para o financeiro e te aviso assim que responderem.'},
  'Luiz Carlos':{ch:'whatsapp',ag:'rita',set:'financeiro',wait:95,why:'Pix pago e pedido sem confirmar',pede:'Achar o Pix de R$ 389,00 e liberar o pedido.',orig:'Anúncio no Instagram',code:'A-2468',
   msgs:[['c','Paguei o kit festa por Pix faz uma hora e o pedido continua como esperando pagamento.',-104],['a','Oi, Luiz! Aqui ainda não apareceu. Pode me mandar o comprovante?',-103],['c','Mandei. R$ 389,00, hoje às 14h03.',-98],['c','Alguém aí? Preciso saber se está garantido.',-95]],
   sug:'Recebi o seu comprovante de R$ 389,00, de hoje às 14h03. Vou localizar o Pix com o financeiro e te confirmo assim que ele aparecer.'},
  'Camila Torres':{ch:'whatsapp',ag:'rita',set:'vendas',wait:71,why:'Encomenda com menos de 48 horas',pede:'Dizer se a cozinha faz 120 lanches até amanhã.',orig:'Google, busca por encomendas',code:'A-2475',
   msgs:[['c','Oi! O evento da empresa foi antecipado. Vocês fazem 120 lanches para amanhã às 10h?',-80],['a','Oi, Camila! Para eventos a gente pede 48 horas, mas vou perguntar para a cozinha.',-79],['c','Pode ser um cardápio mais simples, se ajudar. Só não posso ficar sem.',-71]],
   sug:'Vou perguntar para a cozinha se 120 lanches cabem até amanhã às 10h, com um cardápio mais simples. Te respondo ainda hoje, já com o preço.'},
  'Escola Pequeno Saber':{ch:'email',ag:'rita',set:'vendas',wait:4,why:'Quer pedido fixo todo mês',pede:'Passar o preço para 80 salgados toda sexta.',orig:'Indicação de cliente',code:'A-2482',
   msgs:[['c','Olá! Gostaríamos de 80 salgados toda sexta-feira para o lanche dos alunos, com nota no fim do mês.',-9],['a','Olá! Que ótimo. Para pedido fixo com nota mensal, vou pedir a proposta para a equipe.',-8],['c','Perfeito. Se der para começar já na próxima sexta, melhor.',-4]],
   sug:'Vou montar a proposta para 80 salgados toda sexta, com nota no fim do mês, e mando por aqui. Vejo também se dá para começar já na próxima sexta.'},
  'Rodrigo Melo':{ch:'whatsapp',ag:'rita',set:'suporte',wait:140,why:'Pediu para falar com uma pessoa',pede:'Confirmar se o kit café da manhã leva amendoim.',orig:'Anúncio no Instagram',code:'A-2489',
   msgs:[['c','Oi, o kit café da manhã tem amendoim em alguma coisa?',-151],['a','Oi, Rodrigo! Na lista de ingredientes não aparece amendoim.',-150],['c','Tenho alergia. Preciso saber se usam na mesma cozinha.',-146],['a','Essa resposta eu não tenho com certeza, e não quero arriscar. Vou chamar uma pessoa.',-145],['c','Quero falar com alguém da cozinha, por favor.',-140]],
   sug:'Como é alergia, não quero responder sem ter certeza. Vou confirmar com a cozinha se o kit leva amendoim e se ele é usado no mesmo espaço, e já volto.'},
  _ant:{'Juliana Prado':[33,'Encomenda de 200 salgados'],'Marcos Teixeira':[64,'Dúvida sobre o horário de domingo'],'Ana Clara Lopes':[1,'Pedido de pão de queijo, coxinha e bolo'],'Bia Fonseca':[6,'Pagamento da festa'],'Restaurante Dona Lia':[2,'Atraso na entrega das 7h'],'Sônia Ribeiro':[2,'Encomenda de um bolo de fubá'],'Camila Torres':[12,'Data do evento da empresa'],'Natália Prates':[1,'Cento de pão de queijo para entregar às 19h'],'Hotel Serra Azul':[31,'Boleto do mês anterior'],'Lara Monteiro':[190,'Bolo para o chá de bebê'],'Otávio Braga':[4,'Encomenda para sábado']},
  _outros:[
   {n:'Natália Prates',state:'ia',ch:'site',ag:'rita',set:'suporte',t:-17,why:'',orig:'Site, botão de chat',code:'A-2496',msgs:[['c','O pedido de ontem chegou frio.',-22],['a','Poxa, Natália, desculpe. Qual foi o horário da entrega?',-21],['c','Era para 19h e chegou 19h40.',-19],['a','Obrigado. Posso mandar outro cento de pão de queijo amanhã, quentinho, sem custo. Qual horário fica bom?',-17]]},
   {n:'Hotel Serra Azul',state:'ia',ch:'email',ag:'rita',set:'financeiro',t:-54,why:'',orig:'Indicação de cliente',code:'A-2503',msgs:[['c','O boleto do último mês não chegou por e-mail. Podem reenviar?',-66],['a','Claro! Reenviei agora, com vencimento em 3 dias úteis. Chegou aí?',-54]]},
   {n:'Gabriela Mota',state:'ia',ch:'instagram',ag:'rita',set:'vendas',t:-91,why:'',orig:'Anúncio no Instagram',code:'A-2510',msgs:[['c','O pão de mel tem glúten?',-93],['a','Tem sim, Gabriela. Ainda não fazemos sem glúten, mas temos opções sem lactose. Quer ver a lista?',-91]]},
   {n:'Lara Monteiro',state:'ia',ch:'whatsapp',ag:'rita',set:'vendas',t:-128,why:'',orig:'Indicação de cliente',code:'A-2517',msgs:[['c','Para o bolo de aniversário, vocês têm recheio de doce de leite?',-133],['a','Temos! Doce de leite com nozes ou doce de leite puro. Qual vai ser?',-132],['c','Vou perguntar para o aniversariante e já falo.',-130],['a','Combinado. Guardo a data de sexta até amanhã ao meio-dia.',-128]]},
   {n:'Otávio Braga',state:'ok',ch:'whatsapp',ag:'rita',set:'financeiro',t:-1500,why:'',orig:'Indicação de cliente',code:'A-2524',msgs:[['c','Cancelei o pedido de sábado. Quando recebo de volta?',-1512],['a','Oi, Otávio! O reembolso de R$ 92,00 já saiu e cai em até 2 dias úteis.',-1510],['c','Caiu aqui. Obrigado!',-1500]]},
   {n:'Vinícius Paiva',state:'ok',ch:'site',ag:'rita',set:'vendas',t:-1720,why:'',orig:'Google, busca por encomendas',code:'A-2531',msgs:[['c','Vocês abrem no domingo?',-1722],['a','Abrimos das 8h às 13h. Quer deixar algo encomendado?',-1721],['c','Não precisa, passo aí. Valeu!',-1720]]},
   {n:'Tiago Rezende',state:'ok',ch:'whatsapp',ag:'rita',set:'vendas',t:-2890,why:'',orig:'Anúncio no Instagram',code:'A-2538',msgs:[['c','Consegue 50 coxinhas para hoje às 18h?',-2905],['a','Consigo! Ficam R$ 46,00. Retira na loja ou entrego?',-2904],['c','Retiro. Pode separar.',-2902],['a','Separado, Tiago. É só dizer seu nome no balcão.',-2890]]},
   {n:'Paula Castro',state:'ok',ch:'email',ag:'rita',set:'vendas',t:-4330,why:'',orig:'Site, botão de chat',code:'A-2545',msgs:[['c','Vocês mandam cardápio para festa de empresa?',-4340],['a','Mandei em anexo, Paula. Para grupos acima de 50 pessoas eu monto um orçamento sob medida.',-4330]]}],
  tickets:[
   {id:'t1',t:'Desconto em 300 salgados para sábado',who:'Juliana Prado',cat:'Pedido',pr:'alta',lv:'N1',ty:'cliente',col:'aguardando',set:'vendas',d:1},
   {id:'t2',t:'Entrega chegou faltando o pão de queijo',who:'Ana Clara Lopes',cat:'Reclamação',pr:'alta',lv:'N2',ty:'cliente',col:'aguardando',set:'suporte',d:0},
   {id:'t3',t:'Trocar o endereço da entrega de amanhã',who:'Bia Fonseca',cat:'Entrega',pr:'media',lv:'N1',ty:'cliente',col:'atendendo',set:'suporte',d:1},
   {id:'t4',t:'Link do cardápio fora do ar no site',who:'Equipe',cat:'Cardápio',pr:'media',lv:'N2',ty:'interno',col:'atendendo',set:'sem',d:2},
   {id:'t5',t:'Boleto de empresa não chegou por e-mail',who:'Hotel Serra Azul',cat:'Pagamento',pr:'media',lv:'N1',ty:'cliente',col:'cliente',set:'financeiro',d:3},
   {id:'t6',t:'Dois atrasos na rota das 7h nesta semana',who:'4 clientes',cat:'Entrega',pr:'alta',lv:'N2',ty:'acomp',col:'aguardando',set:'suporte',d:0,n:4},
   {id:'t7',t:'Confirmar o recheio do bolo de aniversário',who:'Lara Monteiro',cat:'Pedido',pr:'baixa',lv:'N1',ty:'cliente',col:'cliente',set:'vendas',d:4},
   {id:'t8',t:'Reembolso de pedido cancelado',who:'Otávio Braga',cat:'Pagamento',pr:'media',lv:'N1',ty:'cliente',col:'resolvido',set:'financeiro',d:-1},
   {id:'t9',t:'Dúvida sobre glúten no pão de mel',who:'Gabriela Mota',cat:'Cardápio',pr:'baixa',lv:'N1',ty:'cliente',col:'resolvido',set:'vendas',d:-2}]
 },
 viva:{
  'Roberta Dias':{ch:'whatsapp',ag:'davi',set:'suporte',wait:41,why:'Não pode vir no horário novo',pede:'Achar outro horário na próxima semana.',orig:'Indicação de paciente',code:'C-318',
   msgs:[['a','Oi, Roberta! A consulta de sábado precisou mudar. Terça às 9h fica bom?',-52],['c','Terça eu trabalho o dia todo.',-49],['a','Entendi. Vou ver com a recepção se abre um horário no fim do dia.',-48],['c','Depois das 18h eu consigo qualquer dia.',-41]],sug:'Vou ver com a recepção um horário depois das 18h na próxima semana e te mando as opções por aqui.'},
  'Carlos Eduardo':{ch:'site',ag:'clara',set:'financeiro',wait:23,why:'Pergunta que a Clara não soube responder',pede:'Dizer se a clínica dá recibo para o plano.',orig:'Google',code:'C-325',
   msgs:[['c','Vocês dão recibo para eu pedir reembolso no plano?',-26],['a','Oi, Carlos! Vou confirmar com a recepção para te passar certo.',-25],['c','Obrigado. Preciso para esta semana.',-23]],sug:'Vou confirmar com a recepção se o recibo serve para o reembolso do plano e te respondo ainda hoje.'},
  'Neide Martins':{ch:'telefone',ag:'clara',set:'suporte',wait:14,why:'Pediu para falar com uma pessoa',pede:'Ligar de volta para a Neide.',orig:'Indicação de paciente',code:'C-332',
   msgs:[['c','Boa tarde, queria falar com a moça da recepção, por favor.',-16,11],['a','Boa tarde, Neide! Já aviso a recepção que você ligou.',-15],['c','Pode me ligar neste número mesmo.',-14]],sug:'Vi que você ligou. Vou pedir para a recepção te ligar de volta neste número.'},
  'Família Souza':{ch:'whatsapp',ag:'davi',set:'suporte',wait:6,why:'Quer remarcar três consultas juntas',pede:'Achar três horários seguidos no mesmo dia.',orig:'Indicação de paciente',code:'C-339',
   msgs:[['c','Dá para remarcar nós três no mesmo dia? Assim faço uma viagem só.',-9],['a','Boa ideia! Vou pedir para a recepção juntar os horários.',-8],['c','Pode ser qualquer manhã.',-6]],sug:'Vou procurar três horários seguidos de manhã, no mesmo dia, e te mando as opções por aqui.'},
  _ant:{'Roberta Dias':[9,'Consulta marcada para sábado'],'Família Souza':[40,'Três consultas marcadas']},
  _outros:[
   {n:'Sandra Lopes',state:'ia',ch:'whatsapp',ag:'clara',set:'vendas',t:-33,why:'',orig:'Google',code:'C-346',msgs:[['c','Vocês atendem aos sábados?',-35],['a','Atendemos das 8h ao meio-dia, Sandra. Quer que eu veja um horário?',-33]]},
   {n:'Igor Matos',state:'ok',ch:'site',ag:'clara',set:'vendas',t:-1460,why:'',orig:'Site, botão de chat',code:'C-353',msgs:[['c','Preciso levar algum exame na primeira consulta?',-1464],['a','Só se você já tiver algum, Igor. Chegue 10 minutos antes para o cadastro.',-1462],['c','Perfeito, obrigado.',-1460]]}],
  tickets:[{id:'t1',t:'Achar três horários seguidos para a família',who:'Família Souza',cat:'Outro',pr:'media',lv:'N1',ty:'cliente',col:'aguardando',set:'suporte',d:1},{id:'t2',t:'Remarcar as consultas de sábado',who:'6 pacientes',cat:'Outro',pr:'alta',lv:'N1',ty:'acomp',col:'atendendo',set:'suporte',d:0,n:6}]
 }
};
/* Volume de conversas por período: vem da fonte única (js/numeros.js), igual ao Painel, ao Início e à página do IAgente */
window.CVNUM=new Proxy({},{get:(_,id)=>typeof id==='string'&&id===O().id?HN.periodos():undefined});
