/* Conversas de exemplo: cada cliente tem a própria história, e o motivo da espera combina com o que foi dito.
   Tudo inventado. t = minutos antes de agora; w: c cliente, a IAgente, s aviso do sistema, me você. */
window.CVDADOS={
 /* why = motivo curto · pede = o que resolve · wait = espera em minutos · sug = resposta sugerida */
 sabor:{
  'Juliana Prado':{ch:'whatsapp',ag:'bento',set:'vendas',wait:48,why:'Pediu desconto acima do limite',pede:'Aprovar 15% em 300 salgados ou manter os 8%.',orig:'Indicação de cliente',code:'A-2412',
   msgs:[['c','Oi! Quero 300 salgados sortidos para sábado. Retiro depois das 17h.',-71],['a','Oi, Juliana! Dá sim. Os 300 saem por R$ 276,00 e ficam prontos no sábado às 17h.',-70],['c','Fechando agora, você faz 15% de desconto? No mês passado eu já levei 200.',-52,9],['a','Consigo até 8%. Para 15% eu preciso perguntar para a equipe. Já volto.',-51],['c','Tá bom, espero.',-48]],
   sug:'Para 300 salgados consigo 10% de desconto, e o total fica em R$ 248,40. Posso confirmar para sábado às 17h?'},
  'Marcos Teixeira':{ch:'whatsapp',ag:'otto',set:'suporte',wait:35,why:'Pedido que não chegou',pede:'Descobrir onde está a entrega de ontem.',orig:'Site, botão de chat',code:'A-2419',
   msgs:[['a','Oi, Marcos! Como foi seu pedido de ontem? Dá uma nota de 0 a 10?',-44],['c','Ainda não chegou, na verdade.',-41],['a','Puxa, desculpe! Vou verificar com a loja.',-40],['c','Era para a festa do meu pai. Alguém consegue me dizer onde está?',-35]],
   sug:'Peço desculpas pelo atraso. Já falei com o entregador e ele sai agora com o seu pedido. A entrega fica por nossa conta.'},
  'Ana Clara Lopes':{ch:'instagram',ag:'bento',set:'suporte',wait:22,why:'Faltou item no pedido',pede:'Repor o pão de queijo ou devolver R$ 78,00.',orig:'Anúncio no Instagram',code:'A-2426',
   msgs:[['c','Meu pedido chegou agora, mas veio faltando o pão de queijo.',-27],['a','Que chato, Ana Clara. Quantos faltaram?',-26],['c','O cento inteiro. A coxinha e o bolo vieram certinhos.',-24],['a','Entendi. Vou chamar alguém da equipe para resolver ainda hoje.',-23],['c','Os convidados chegam às 20h.',-22]],
   sug:'Sinto muito pelo que faltou. O pão de queijo sai agora da loja e chega antes das 20h, sem custo nenhum.'},
  'Pedro Henrique':{ch:'site',ag:'bento',set:'financeiro',wait:26,why:'Cobrança em dobro',pede:'Conferir o cartão e estornar uma das duas.',orig:'Google, busca por encomendas',code:'A-2433',
   msgs:[['c','Oi, apareceram duas cobranças de R$ 210,00 no meu cartão pelo mesmo kit café da manhã.',-31],['a','Oi, Pedro! Achei o pedido e ele é um só. Você consegue mandar um print da fatura?',-30],['c','Acabei de anexar. As duas são de hoje, 14h12.',-26]],
   sug:'Conferi aqui e a cobrança saiu mesmo em dobro. Já pedi o estorno de R$ 210,00 e ele aparece na sua fatura em até 5 dias úteis.'},
  'Bia Fonseca':{ch:'email',ag:'rita',set:'suporte',wait:27,why:'Quer mudar um pedido já pago',pede:'Trocar o endereço da entrega de amanhã.',orig:'Site, botão de chat',code:'A-2440',
   msgs:[['c','Boa tarde. A festa mudou de lugar e preciso trocar o endereço da entrega de amanhã. O pedido já está pago.',-39],['a','Boa tarde, Bia! Pode me passar o endereço novo?',-37],['c','É no salão do condomínio Jardim das Acácias, bairro Santa Efigênia. A entrega continua às 15h.',-27]],
   sug:'Endereço trocado para o Jardim das Acácias, no Santa Efigênia. A taxa é a mesma e a entrega continua amanhã às 15h.'},
  'Restaurante Dona Lia':{ch:'whatsapp',ag:'rita',set:'suporte',wait:18,why:'Reclamação de atraso',pede:'Garantir a entrega das 7h de amanhã.',orig:'Indicação de cliente',code:'A-2447',
   msgs:[['c','Bom dia. O pão de queijo das 7h chegou às 8h30. Perdi o café da manhã inteiro.',-24],['a','Bom dia! Sinto muito. Vou registrar o atraso agora.',-23],['c','É a segunda vez na semana. Quero falar com quem cuida das entregas.',-18]],
   sug:'Você tem razão, foram dois atrasos na semana. Amanhã seu pedido sai na primeira rota, às 6h30, e eu acompanho pessoalmente.'},
  'Felipe Araújo':{ch:'site',ag:'bento',set:'vendas',wait:12,why:'Pergunta que o Bento não soube responder',pede:'Dizer se a loja monta a mesa no local.',orig:'Google, busca por encomendas',code:'A-2454',
   msgs:[['c','Oi! Vocês montam a mesa de doces no salão ou só entregam?',-15],['a','Oi, Felipe! A entrega eu garanto. Sobre montar a mesa, vou confirmar com a equipe para não te passar errado.',-14],['c','Beleza. São 40 pessoas, no dia 16.',-12]],
   sug:'A gente monta sim! Para 40 pessoas, a montagem da mesa sai por R$ 120,00 e leva cerca de uma hora. Reservo o dia 16?'},
  'Sônia Ribeiro':{ch:'whatsapp',ag:'otto',set:'financeiro',wait:9,why:'Pediu reembolso',pede:'Decidir entre outro bolo e o dinheiro de volta.',orig:'Indicação de cliente',code:'A-2461',
   msgs:[['a','Oi, Sônia! O bolo de fubá chegou bem?',-20],['c','Chegou, mas estava solado no meio. Joguei metade fora.',-16],['a','Que pena! Posso mandar outro ou devolver o valor. O que você prefere?',-15],['c','Prefiro os R$ 46,00 de volta.',-9]],
   sug:'Combinado, Sônia. Os R$ 46,00 voltam por Pix ainda hoje. Obrigado por avisar do bolo, já passei para a cozinha.'},
  'Luiz Carlos':{ch:'whatsapp',ag:'bento',set:'financeiro',wait:95,why:'Pix pago e pedido sem confirmar',pede:'Achar o Pix de R$ 389,00 e liberar o pedido.',orig:'Anúncio no Instagram',code:'A-2468',
   msgs:[['c','Paguei o kit festa por Pix faz uma hora e o pedido continua como esperando pagamento.',-104],['a','Oi, Luiz! Aqui ainda não apareceu. Pode me mandar o comprovante?',-103],['c','Mandei. R$ 389,00, hoje às 14h03.',-98],['c','Alguém aí? Preciso saber se está garantido.',-95]],
   sug:'Achei o seu Pix de R$ 389,00, Luiz. O kit festa está garantido e a cozinha já recebeu o pedido.'},
  'Camila Torres':{ch:'whatsapp',ag:'rita',set:'vendas',wait:71,why:'Encomenda com menos de 48 horas',pede:'Dizer se a cozinha faz 120 lanches até amanhã.',orig:'Google, busca por encomendas',code:'A-2475',
   msgs:[['c','Oi! O evento da empresa foi antecipado. Vocês fazem 120 lanches para amanhã às 10h?',-80],['a','Oi, Camila! Para eventos a gente pede 48 horas, mas vou perguntar para a cozinha.',-79],['c','Pode ser um cardápio mais simples, se ajudar. Só não posso ficar sem.',-71]],
   sug:'Conseguimos! Para amanhã às 10h faço 120 lanches com pão de queijo, coxinha e suco, por R$ 1.560,00. Posso fechar?'},
  'Escola Pequeno Saber':{ch:'email',ag:'rita',set:'vendas',wait:4,why:'Quer pedido fixo todo mês',pede:'Passar o preço para 80 salgados toda sexta.',orig:'Indicação de cliente',code:'A-2482',
   msgs:[['c','Olá! Gostaríamos de 80 salgados toda sexta-feira para o lanche dos alunos, com nota no fim do mês.',-9],['a','Olá! Que ótimo. Para pedido fixo com nota mensal, vou pedir a proposta para a equipe.',-8],['c','Perfeito. Se der para começar já na próxima sexta, melhor.',-4]],
   sug:'Para 80 salgados toda sexta, o cento sai por R$ 84,00, com uma nota só no fim do mês. Começamos na próxima sexta?'},
  'Rodrigo Melo':{ch:'whatsapp',ag:'bento',set:'suporte',wait:140,why:'Pediu para falar com uma pessoa',pede:'Confirmar se o kit café da manhã leva amendoim.',orig:'Anúncio no Instagram',code:'A-2489',
   msgs:[['c','Oi, o kit café da manhã tem amendoim em alguma coisa?',-151],['a','Oi, Rodrigo! Na lista de ingredientes não aparece amendoim.',-150],['c','Tenho alergia. Preciso saber se usam na mesma cozinha.',-146],['a','Essa resposta eu não tenho com certeza, e não quero arriscar. Vou chamar uma pessoa.',-145],['c','Quero falar com alguém da cozinha, por favor.',-140]],
   sug:'Falei com a cozinha: o kit não leva amendoim, mas usamos amendoim no mesmo espaço. Para sua segurança, eu não recomendo.'},
  _outros:[
   {n:'Natália Prates',state:'ia',ch:'site',ag:'bento',set:'suporte',t:-17,why:'',orig:'Site, botão de chat',code:'A-2496',msgs:[['c','O pedido de ontem chegou frio.',-22],['a','Poxa, Natália, desculpe. Qual foi o horário da entrega?',-21],['c','Era para 19h e chegou 19h40.',-19],['a','Obrigado. Posso mandar outro cento de pão de queijo amanhã, quentinho, sem custo. Qual horário fica bom?',-17]]},
   {n:'Hotel Serra Azul',state:'ia',ch:'email',ag:'rita',set:'financeiro',t:-54,why:'',orig:'Indicação de cliente',code:'A-2503',msgs:[['c','O boleto do último mês não chegou por e-mail. Podem reenviar?',-66],['a','Claro! Reenviei agora, com vencimento em 3 dias úteis. Chegou aí?',-54]]},
   {n:'Gabriela Mota',state:'ia',ch:'instagram',ag:'bento',set:'vendas',t:-91,why:'',orig:'Anúncio no Instagram',code:'A-2510',msgs:[['c','O pão de mel tem glúten?',-93],['a','Tem sim, Gabriela. Ainda não fazemos sem glúten, mas temos opções sem lactose. Quer ver a lista?',-91]]},
   {n:'Lara Monteiro',state:'ia',ch:'whatsapp',ag:'rita',set:'vendas',t:-128,why:'',orig:'Indicação de cliente',code:'A-2517',msgs:[['c','Para o bolo de aniversário, vocês têm recheio de doce de leite?',-133],['a','Temos! Doce de leite com nozes ou doce de leite puro. Qual vai ser?',-132],['c','Vou perguntar para o aniversariante e já falo.',-130],['a','Combinado. Guardo a data de sexta até amanhã ao meio-dia.',-128]]},
   {n:'Otávio Braga',state:'ok',ch:'whatsapp',ag:'otto',set:'financeiro',t:-1500,why:'',orig:'Indicação de cliente',code:'A-2524',msgs:[['c','Cancelei o pedido de sábado. Quando recebo de volta?',-1512],['a','Oi, Otávio! O reembolso de R$ 92,00 já saiu e cai em até 2 dias úteis.',-1510],['c','Caiu aqui. Obrigado!',-1500]]},
   {n:'Vinícius Paiva',state:'ok',ch:'site',ag:'bento',set:'vendas',t:-1720,why:'',orig:'Google, busca por encomendas',code:'A-2531',msgs:[['c','Vocês abrem no domingo?',-1722],['a','Abrimos das 8h às 13h. Quer deixar algo encomendado?',-1721],['c','Não precisa, passo aí. Valeu!',-1720]]},
   {n:'Tiago Rezende',state:'ok',ch:'whatsapp',ag:'bento',set:'vendas',t:-2890,why:'',orig:'Anúncio no Instagram',code:'A-2538',msgs:[['c','Consegue 50 coxinhas para hoje às 18h?',-2905],['a','Consigo! Ficam R$ 46,00. Retira na loja ou entrego?',-2904],['c','Retiro. Pode separar.',-2902],['a','Separado, Tiago. É só dizer seu nome no balcão.',-2890]]},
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
   msgs:[['a','Oi, Roberta! A consulta de sábado precisou mudar. Terça às 9h fica bom?',-52],['c','Terça eu trabalho o dia todo.',-49],['a','Entendi. Vou ver com a recepção se abre um horário no fim do dia.',-48],['c','Depois das 18h eu consigo qualquer dia.',-41]],sug:'Consegui quarta às 18h30. Posso confirmar?'},
  'Carlos Eduardo':{ch:'site',ag:'clara',set:'financeiro',wait:23,why:'Pergunta que a Clara não soube responder',pede:'Dizer se a clínica dá recibo para o plano.',orig:'Google',code:'C-325',
   msgs:[['c','Vocês dão recibo para eu pedir reembolso no plano?',-26],['a','Oi, Carlos! Vou confirmar com a recepção para te passar certo.',-25],['c','Obrigado. Preciso para esta semana.',-23]],sug:'Damos sim, Carlos. O recibo sai no dia da consulta e também vai para o seu e-mail.'},
  'Neide Martins':{ch:'telefone',ag:'clara',set:'suporte',wait:14,why:'Pediu para falar com uma pessoa',pede:'Ligar de volta para a Neide.',orig:'Indicação de paciente',code:'C-332',
   msgs:[['c','Boa tarde, queria falar com a moça da recepção, por favor.',-16,11],['a','Boa tarde, Neide! Já aviso a recepção que você ligou.',-15],['c','Pode me ligar neste número mesmo.',-14]],sug:'Oi, Neide! Aqui é da recepção. Já te ligo neste número.'},
  'Família Souza':{ch:'whatsapp',ag:'davi',set:'suporte',wait:6,why:'Quer remarcar três consultas juntas',pede:'Achar três horários seguidos no mesmo dia.',orig:'Indicação de paciente',code:'C-339',
   msgs:[['c','Dá para remarcar nós três no mesmo dia? Assim faço uma viagem só.',-9],['a','Boa ideia! Vou pedir para a recepção juntar os horários.',-8],['c','Pode ser qualquer manhã.',-6]],sug:'Consegui quinta de manhã, às 8h, 8h40 e 9h20. Fica bom para vocês?'},
  _outros:[
   {n:'Sandra Lopes',state:'ia',ch:'whatsapp',ag:'clara',set:'vendas',t:-33,why:'',orig:'Google',code:'C-346',msgs:[['c','Vocês atendem aos sábados?',-35],['a','Atendemos das 8h ao meio-dia, Sandra. Quer que eu veja um horário?',-33]]},
   {n:'Igor Matos',state:'ok',ch:'site',ag:'clara',set:'vendas',t:-1460,why:'',orig:'Site, botão de chat',code:'C-353',msgs:[['c','Preciso levar algum exame na primeira consulta?',-1464],['a','Só se você já tiver algum, Igor. Chegue 10 minutos antes para o cadastro.',-1462],['c','Perfeito, obrigado.',-1460]]}],
  tickets:[{id:'t1',t:'Achar três horários seguidos para a família',who:'Família Souza',cat:'Outro',pr:'media',lv:'N1',ty:'cliente',col:'aguardando',set:'suporte',d:1},{id:'t2',t:'Remarcar as consultas de sábado',who:'6 pacientes',cat:'Outro',pr:'alta',lv:'N1',ty:'acomp',col:'atendendo',set:'suporte',d:0,n:6}]
 }
};
/* Volume de conversas por período, um lugar só: total = soma dos canais = soma dos IAgentes. Outras telas podem ler daqui. */
window.CVNUM={sabor:{
 hoje:{canal:{whatsapp:52,site:32,instagram:22,email:9},ag:{bento:66,rita:49},semAjuda:80},
 '7d':{canal:{whatsapp:333,site:205,instagram:142,email:60},ag:{bento:421,rita:268,otto:51},semAjuda:81},
 '30d':{canal:{whatsapp:1247,site:767,instagram:532,email:225},ag:{bento:1588,rita:964,otto:219},semAjuda:79}},
 viva:{hoje:{canal:{whatsapp:9,site:4,telefone:3},ag:{clara:10,davi:6},semAjuda:74},'7d':{canal:{whatsapp:58,site:21,telefone:17},ag:{clara:61,davi:35},semAjuda:76},'30d':{canal:{whatsapp:240,site:88,telefone:71},ag:{clara:255,davi:144},semAjuda:75}}};
