/* Apps: pequenos aplicativos que a Iara constrói. Cada card mostra uma prévia de verdade da tela do app, desenhada em HTML (sem imagem),
   com status, versão, quem usa, uso da semana e as bases. Estilos em css/apps.css. Cobre D14 e D15. Dados fictícios. */
{
const AC={coral:'#FB9B79',violeta:'#C4A5FB',ambar:'#ECA758',menta:'#4FD1AE',dourado:'#D4B54F'};
const RISK='#F66D67';
const dm=d=>fData(d).slice(0,5);
const wd=d=>new Intl.DateTimeFormat('pt-BR',{weekday:'short'}).format(d).replace('.','');
const lim=(L,m,c,l,t)=>L.slice(0,m==='l'?l:m==='t'?t:c);
/* pessoas que usam os apps: quem é do escritório vem dos membros; o time da loja vem daqui (fictício) */
const STAFF={'Aparecida Rocha':'Chefe de cozinha','Lucas Prado':'Cozinha · Savassi','Bruna Alves':'Caixa · Pampulha','Diego Martins':'Entregas','Renata Dias':'Atendimento · Savassi','Você':'Diretor de operações'};
const MEM=n=>(O().members||[]).find(x=>x.n===n);
const P=n=>{const m=MEM(n);return {name:n,photo:(m&&(m.photo||m.p))||null}};
const roleOf=n=>{const m=MEM(n);return (m&&m.c)||STAFF[n]||'Equipe'};

/* ---------- prévias: uma por tipo de app. m = 'c' card, 'l' página do app, 't' modelo ---------- */
const hd=(t,r)=>`<div class="ps-h"><span class="ps-dot"></span><b>${t}</b>${r?`<span class="ps-r">${r}</span>`:''}</div>`;
const PV={
 estoque(m){const R=lim([['Farinha de trigo','42 kg','9 dias',0],['Queijo canastra','6 kg','2 dias',2],['Polvilho azedo','30 kg','12 dias',0],['Frango desfiado','8 kg','3 dias',1],['Manteiga','12 kg','6 dias',0],['Leite integral','40 L','4 dias',0],['Ovos','18 dz','5 dias',0]],m,4,7,3);
  const B=[92,86,80,71,66,58,52,44,38,31,27,22,18,14];
  return hd('Estoque da cozinha','hoje, 07:40')+`<div class="ps-b">
  ${m!=='t'?`<div class="ps-al">${ic('triangle-alert','s')}<span><b>Queijo canastra</b> acaba em 2 dias</span><span class="ps-btn">Pedir 20 kg</span></div>`:''}
  <div class="ps-2 w60"><div class="ps-tb c3"><span class="th">Ingrediente</span><span class="th r">Tem</span><span class="th r">Dura</span>${R.map(([n,q,d,l])=>`<span class="${l?'lw'+l:''}">${n}</span><span class="r num">${q}</span><span class="r num ${l?'lw'+l:''}">${d}</span>`).join('')}</div>
  <div class="ps-ch"><span class="ps-cap">Queijo · 14 dias</span><div class="ps-bars">${B.map((h,k)=>`<i style="height:${h}%" class="${h<25?'lo':''}"></i>`).join('')}<em class="ps-lim" style="bottom:25%"></em></div><span class="ps-cap r">mínimo 3 kg</span></div></div></div>`},
 pedidos(m){const C=[['Recebido','',4,[['#1284','11:30','50 pães de queijo','Savassi'],['#1285','12:00','Bolo de cenoura','Retirada'],['#1286','12:15','Cento de kibe','Lourdes']]],
   ['No forno','pr',3,[['#1279','10:45','Cento de coxinha','Lourdes'],['#1281','11:00','2 kg pão de queijo','Pampulha'],['#1282','11:10','20 empadas','Savassi']]],
   ['Saiu','ok',5,[['#1272','10:10','Kit festa 30 pessoas','Funcionários'],['#1275','10:20','20 empadas','Savassi'],['#1276','10:30','Bolo de fubá','Gutierrez']]]];
  return hd('Pedidos de hoje','12 pedidos · '+dm(new Date()))+`<div class="ps-b ps-kb">${C.map(([t,c,n,L])=>`<div class="ps-col"><span class="ps-ct ${c}"><i></i>${t}<em class="num">${n}</em></span>${lim(L,m,2,3,1).map(([id,h,it,pl])=>`<span class="ps-oc"><span class="ps-or"><b class="num">${id}</b><span class="num">${h}</span></span><span class="ps-oi">${it}</span>${m!=='t'?`<span class="ps-op">${ic('map-pin','s')}${pl}</span>`:''}</span>`).join('')}</div>`).join('')}</div>`},
 agenda(m){const t0=new Date();t0.setHours(0,0,0,0);const s0=new Date(t0);s0.setDate(t0.getDate()-t0.getDay());
  const E=[[3,'Festa de 80 pessoas','Coxinha, kibe e empada'],[5,'Café da manhã','Escola Pequeno Saber · 120'],[9,'Aniversário','Bolo de 3 kg e 200 salgados'],[16,'Casamento','Mesa de doces · 150 pessoas'],[24,'Confraternização','Buffet Estrela · 60']];
  const ev=new Set(E.map(e=>{const d=new Date(t0);d.setDate(d.getDate()+e[0]);return d.toDateString()}));
  const rows=m==='t'?3:5,cells=[];for(let i=0;i<rows*7;i++){const d=new Date(s0);d.setDate(s0.getDate()+i);cells.push(d)}
  const mo=d=>new Intl.DateTimeFormat('pt-BR',{month:'short'}).format(d).replace('.','');
  return hd('Encomendas grandes',`${mo(cells[0])} – ${mo(cells[cells.length-1])}`)+`<div class="ps-b"><div class="ps-2 ${m==='t'?'w100':'w55'}"><div class="ps-cal"><span class="th">D</span><span class="th">S</span><span class="th">T</span><span class="th">Q</span><span class="th">Q</span><span class="th">S</span><span class="th">S</span>${cells.map(d=>`<span class="num ${d.toDateString()===t0.toDateString()?'td':''} ${ev.has(d.toDateString())?'ev':''} ${d<t0?'past':''}">${d.getDate()===1?`<b>${d.getDate()}</b>`:d.getDate()}</span>`).join('')}</div>
  ${m==='t'?'':`<ul class="ps-ev">${lim(E,m,3,5,0).map(([o,t,s])=>{const d=plusDays(o);return `<li><span class="ps-dd num"><b>${d.getDate()}</b>${wd(d)}</span><span><b>${t}</b><span>${s}</span></span></li>`}).join('')}</ul>`}</div></div>`},
 abertura(m){const L=lim([[1,'Ligar forno e estufa','Paula · 06:02'],[1,'Vitrine a 4 °C','Paula · 06:10'],[1,'Repor pão de queijo na estufa','Marina · 06:25'],[1,'Conferir encomendas do dia','Marina · 06:31'],[0,'Abrir caixa com troco de R$ 200',''],[0,'Limpar mesas e calçada',''],[0,'Ligar as luzes da fachada','']],m,5,7,3);
  return hd('Abertura · Loja Savassi','hoje')+`<div class="ps-b"><div class="ps-pg"><span><b class="num">7 de 10</b> feitos</span><i><b style="width:70%"></b></i><span class="num">faltam 3</span></div>
  <ul class="ps-ck">${L.map(([d,t,w])=>`<li class="${d?'dn':''}"><span class="bx">${d?ic('check','s'):''}</span><span>${t}</span>${w?`<em>${w}</em>`:''}</li>`).join('')}</ul></div>`},
 pesquisa(m){const B=lim([[5,68],[4,21],[3,7],[2,3],[1,1]],m,5,5,3);
  return hd('Satisfação depois da entrega','312 respostas')+`<div class="ps-b"><div class="ps-2 ${m==='t'?'w100':'w45'}"><div class="ps-sc"><span class="ps-big num">4,7</span><span class="ps-stars">${'★★★★★'}</span><div class="ps-rb">${B.map(([s,p])=>`<span class="num">${s}</span><i><b style="width:${p}%"></b></i><span class="num r">${p}%</span>`).join('')}</div></div>
  ${m==='t'?'':`<div class="ps-ans">${lim([['“Pão de queijo chegou quentinho, como sempre!”','Juliana P. · 5 ★'],['“Entrega atrasou uns 15 minutos.”','Marcos T. · 3 ★'],['“A coxinha é a melhor da Savassi.”','Ana Clara L. · 5 ★']],m,2,3,0).map(([q,w])=>`<p>${q}<span>${w}</span></p>`).join('')}</div>`}</div>${m==='l'?`<div class="ps-k3 ps-end"><span><em>Taxa de resposta</em><b class="num">38%</b></span><span><em>Chegou quentinho</em><b class="num">92% sim</b></span><span class="ac"><em>Nota desta semana</em><b class="num">4,8</b></span></div>`:''}</div>`},
 escala(m){const D=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];const R=lim([['Paula','MMTTFMM'],['Marina','TTMMMFF'],['Tiago','MMMMMFF'],['Lucas','FTTTTMM'],['Renata','TFMMTTM'],['Bruna','MMFTTTT']],m,4,6,3);
  const cell=(c,i,r)=>c==='F'?`<span class="sf">folga</span>`:`<span class="${c==='M'?'sm':'st'}">${c==='M'?'6–14':'14–22'}${r===1&&i===2?'<em title="troca pedida"></em>':''}</span>`;
  return hd('Escala da semana','Loja Savassi')+`<div class="ps-b"><div class="ps-sg"><span></span>${D.map(d=>`<span class="th">${d}</span>`).join('')}${R.map(([n,s],r)=>`<span class="nm">${n}</span>${[...s].map((c,i)=>cell(c,i,r)).join('')}`).join('')}</div>
  ${m==='l'?`<div class="ps-rq"><span class="ps-dot2"></span><span><b>Marina pediu troca</b><span>Quarta, manhã, com o Tiago</span></span><span class="ps-btn">Aprovar</span><span class="ps-btn gh">Recusar</span></div>`:''}
  ${m!=='t'?`<div class="ps-lg"><span><i class="sm"></i>Manhã</span><span><i class="st"></i>Tarde</span><span><i class="tr"></i>Troca pedida</span></div>`:''}</div>`},
 entregas(m){const S=[['Savassi','Rua Pernambuco, 1000','10:40',2],['Funcionários','Rua Alagoas, 410','11:05',2],['Lourdes','Rua Curitiba, 1820','11:30',1],['Santo Agostinho','Av. Olegário Maciel, 1600','11:50',0],['Gutierrez','Rua Rio Pomba, 120','12:15',0]];
  const pts=[[28,82],[62,60],[96,70],[132,38],[170,52]];
  const map=`<svg class="ps-map" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="200" height="120" class="bg"/><path class="pk" d="M118 78q20-8 44 2t30 26v14h-82z"/>
   ${['M0 30H200','M0 64H200','M0 98H200','M40 0V120','M88 0V120','M146 0V120','M0 120L120 0','M70 120L200 10'].map(d=>`<path class="rd" d="${d}"/>`).join('')}
   <polyline class="rt" points="${pts.map(p=>p.join(',')).join(' ')}"/>${pts.map(([x,y],i)=>`<circle class="${S[i][3]===2?'dn':S[i][3]===1?'nw':'nx'}" cx="${x}" cy="${y}" r="${S[i][3]===1?6:5}"/>${S[i][3]===1?`<circle class="pu" cx="${x}" cy="${y}" r="10"/>`:''}`).join('')}<rect class="lj" x="8" y="94" width="10" height="10" rx="2"/></svg>`;
  return hd('Rota de hoje','Diego · 3 de 7 entregues')+`<div class="ps-b"><div class="ps-2 ${m==='t'?'w100':'w52'}">${map}${m==='t'?'':`<ol class="ps-stp">${lim(S,m,4,5,0).map(([b,r,h,s],i)=>`<li class="${s===2?'dn':s===1?'nw':''}"><span class="n num">${s===2?ic('check','s'):i+1}</span><span><b>${b}</b><span>${s===1?'chegando · ':''}${r}</span></span><span class="num h">${h}</span></li>`).join('')}</ol>`}</div></div>`},
 precos(m){const R=lim([['Pão de queijo','kg','49,90','42,00',1],['Coxinha','cento','120,00','98,00',0],['Kibe','cento','115,00','94,00',0],['Empada de frango','cento','130,00','108,00',0],['Bolo de cenoura','un.','45,00','38,00',0],['Pão de queijo recheado','dúzia','36,00','30,00',0],['Bolo de fubá','un.','38,00','32,00',0]],m,5,7,3);
  return hd('Tabela de preços','142 produtos')+`<div class="ps-b">${m!=='t'?`<div class="ps-se">${ic('search','s')}<span>Buscar produto</span><span class="ps-pl">Dezembro</span></div>`:''}
  <div class="ps-tb c4"><span class="th">Produto</span><span class="th">Unid.</span><span class="th r">Varejo</span><span class="th r">Atacado</span>${R.map(([n,u,v,a,up])=>`<span>${n}</span><span class="mt">${u}</span><span class="r num">${up?`<em class="ps-up">${ic('arrow-up','s')}4%</em>`:''}R$ ${v}</span><span class="r num mt">R$ ${a}</span>`).join('')}</div></div>`},
 validade(m){const R=lim([['Creme de leite','Lote 2291 · Geladeira 2','amanhã',2],['Requeijão cremoso','Lote 1180 · Geladeira 1','em 3 dias',2],['Presunto fatiado','Lote 0874 · Geladeira 2','em 5 dias',1],['Massa folhada','Lote 3302 · Freezer','em 12 dias',0],['Fermento biológico','Lote 5510 · Estoque seco','em 18 dias',0],['Leite condensado','Lote 7731 · Estoque seco','em 40 dias',0]],m,4,6,3);
  return hd('Validade','Cozinha central')+`<div class="ps-b">${m!=='t'?`<div class="ps-chips"><span class="k2"><b class="num">2</b> vencem em 3 dias</span><span class="k1"><b class="num">5</b> nesta semana</span><span class="k0"><b class="num">38</b> em dia</span></div>`:''}
  <ul class="ps-vl">${R.map(([n,l,d,k])=>`<li><span><b>${n}</b>${m!=='t'?`<span>${l}</span>`:''}</span><span class="ps-pl k${k}">${d}</span></li>`).join('')}</ul></div>`},
 caixa(m){const V=[5120,5480,4960,6210,5890,7340,6482],mx=7600,mn=4400;const pts=V.map((v,i)=>[(i*(200/6)).toFixed(1),(56-(v-mn)/(mx-mn)*50).toFixed(1)]);
  return hd('Fechamento · Loja Pampulha',dm(plusDays(-1))+', 19h')+`<div class="ps-b"><div class="ps-k3">${[['Entradas','6.482,40',''],['Saídas','1.120,00',''],['Saldo','5.362,40','ac']].map(([l,v,c])=>`<span class="${c}"><em>${l}</em><b class="num">R$ ${v}</b></span>`).join('')}</div>
  <div class="ps-ln"><span class="ps-cap">Entradas · 7 dias</span><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="M0,60 L${pts.map(p=>p.join(',')).join(' L')} L200,60Z"/><polyline points="${pts.map(p=>p.join(',')).join(' ')}"/></svg></div>
  ${m==='t'?'':`<div class="ps-pay"><i style="width:54%"></i><i style="width:38%"></i><i style="width:8%"></i></div><div class="ps-lg"><span><i class="p1"></i>Pix 54%</span><span><i class="p2"></i>Cartão 38%</span><span><i class="p3"></i>Dinheiro 8%</span><span class="ok">${ic('circle-check','s')}Diferença R$ 0,00</span></div>`}</div>`},
 atacado(m){const R=lim([['Restaurante Dona Lia','300 salgados',2,'Confirmado','ok'],['Escola Pequeno Saber','120 pães de queijo',5,'Aguardando','wt'],['Café Primavera','8 kg pão de queijo',6,'Confirmado','ok'],['Buffet Estrela','600 salgados',10,'Orçamento',''],['Padaria Bom Dia','40 bolos de fubá',12,'Aguardando','wt']],m,4,5,3);
  return hd('Pedidos de atacado','R$ 4.860,00 em aberto')+`<div class="ps-b"><div class="ps-tb c4 at"><span class="th">Cliente</span><span class="th">Pedido</span><span class="th r">Entrega</span><span class="th r">Situação</span>${R.map(([c,p,o,s,k])=>`<span>${c}</span><span class="mt">${p}</span><span class="r num">${dm(plusDays(o))}</span><span class="r"><span class="ps-pl s-${k||'nt'}">${s}</span></span>`).join('')}</div>${m==='l'?`<div class="ps-k3 ps-end"><span><em>Em aberto</em><b class="num">R$ 4.860,00</b></span><span><em>Entregas nesta semana</em><b class="num">3</b></span><span class="ac"><em>Clientes de atacado</em><b class="num">23</b></span></div>`:''}</div>`},
 receitas(m){const R=lim([['Polvilho azedo','1 kg','12,40'],['Queijo canastra','600 g','33,00'],['Leite integral','500 ml','2,90'],['Ovos','6 un.','4,80'],['Óleo','250 ml','2,10'],['Sal','20 g','0,05']],m,5,6,3);
  return hd('Pão de queijo mineiro','rende 120 un.')+`<div class="ps-b"><div class="ps-2 ${m==='t'?'w100':'w58'}"><div class="ps-tb c3"><span class="th">Ingrediente</span><span class="th r">Qtd.</span><span class="th r">Custo</span>${R.map(([n,q,c])=>`<span>${n}</span><span class="r num mt">${q}</span><span class="r num">R$ ${c}</span>`).join('')}</div>
  ${m==='t'?'':`<div class="ps-cu"><span><em>Custo por unidade</em><b class="num">R$ 0,46</b></span><span><em>Preço de venda</em><b class="num">R$ 1,45</b></span><span><em>Margem</em><b class="num">68%</b><i><b style="width:68%"></b></i></span></div>`}</div>${m==='l'?`<div class="ps-steps"><span><b class="num">1</b>Escaldar o polvilho com leite e óleo</span><span><b class="num">2</b>Misturar os ovos e o queijo</span><span><b class="num">3</b>Bolear 25 g e assar a 180 °C por 25 min</span></div>`:''}</div>`}
};
const pvHtml=(k,ac,m)=>`<div class="ap-pv ${m}" style="--ac:${AC[ac]||AC.violeta}" aria-hidden="true"><div class="ap-scr">${(PV[k]||PV.estoque)(m)}</div></div>`;

/* ---------- modelos ---------- */
const TPL=[['Controle de estoque','Entradas, saídas e aviso quando um ingrediente está acabando.','boxes','violeta','estoque',['Produtos e preços']],
 ['Painel de pedidos','Pedidos do dia em colunas, do recebido até sair para entrega.','columns-3','coral','pedidos',['Produtos e preços','Áreas de entrega']],
 ['Agenda de encomendas','Calendário das festas e retiradas, com a produção de cada dia.','calendar-days','violeta','agenda',['Áreas de entrega']],
 ['Checklist diário','Passo a passo para abrir ou fechar a loja, com quem fez cada item.','list-checks','ambar','abertura',['Horários das lojas']],
 ['Escala de turnos','Quem trabalha em cada turno da semana, com folgas e trocas.','calendar-range','menta','escala',['Horários das lojas']],
 ['Pesquisa de satisfação','Duas perguntas depois da entrega e a nota da semana.','star','dourado','pesquisa',['Perguntas frequentes']],
 ['Fechamento de caixa','Entradas, saídas e diferença do caixa no fim do dia.','wallet','menta','caixa',['Negócio']],
 ['Mapa de entregas','Rota do dia no mapa, com a ordem das paradas.','route','coral','entregas',['Áreas de entrega']]];

/* ---------- apps do escritório (fictícios) ---------- */
function seedA(o){const full=o.id==='sabor';const ap=(id,n,d,st,v,ac,i,k,bases,upd,w,nu,u,dl,sp,wk,h,ped)=>({id,n,d,st,v,ac,i,k,bases,upd:plusDays(upd),w,nu,u,dl,sp,wk,h:h.map(([o,t])=>[plusDays(o),t]),ped:ped||d,url:st==='rasc'?'':id+'-sabor.apps.headoffice.ai'});
 return {draft:'',err:0,f:'all',sort:'uso',born:'',
 list:full?[
  ap('estoque','Controle de estoque','Mostra o que entrou e saiu da cozinha e avisa quando um ingrediente está acabando.','pub',3,'violeta','boxes','estoque',['Produtos e preços','Operações'],-2,['Aparecida Rocha','Lucas Prado','Carla Mendes','Tiago Reis'],6,184,12,[22,25,31,24,28,30,24],[141,152,164,184],[[-2,'Aviso quando um ingrediente acaba em até 2 dias'],[-9,'Login da cozinha corrigido'],[-23,'Primeira versão: entradas e saídas']],'Quero um app para controlar o estoque de farinha, queijo e frango. Avisar quando faltar para 2 dias. Depois: corrigir o login que não estava funcionando.'),
  ap('pedidos','Painel de pedidos do dia','Pedidos de hoje em três colunas, do recebido até sair para entrega, com o bairro de cada um.','pub',5,'coral','columns-3','pedidos',['Produtos e preços','Áreas de entrega'],-1,['Paula Nunes','Marina Costa','Renata Dias','Lucas Prado'],9,412,8,[52,61,58,66,59,63,53],[356,371,381,412],[[-1,'Cartão do pedido mostra o bairro'],[-6,'Coluna "Saiu" com horário de saída'],[-14,'Aviso sonoro para pedido novo'],[-30,'Arrastar o pedido entre colunas']],'Painel com os pedidos do dia ordenados pela hora de entrega, com o nome de quem prepara.'),
  ap('agenda','Agenda de encomendas','Calendário das encomendas grandes, com o que precisa ser produzido em cada dia.','pub',3,'violeta','calendar-days','agenda',['Áreas de entrega','CRM'],-4,['Rafael Souza','Aparecida Rocha','Paula Nunes'],5,96,21,[10,12,15,13,16,17,13],[61,70,79,96],[[-4,'Lista de produção por dia'],[-12,'Encomendas acima de 50 pessoas em destaque'],[-26,'Primeira versão']],'Agenda das encomendas acima de 50 pessoas, com lista de produção por dia.'),
  ap('abertura','Checklist de abertura da loja','Passo a passo para abrir cada loja, com quem fez cada item e a que horas.','pub',4,'ambar','list-checks','abertura',['Horários das lojas','Operações'],-3,['Paula Nunes','Marina Costa','Bruna Alves'],7,138,2,[20,19,21,20,20,19,19],[131,129,135,138],[[-3,'Foto da vitrine pronta no fim do checklist'],[-10,'Um checklist para cada loja'],[-19,'Horário em cada item feito'],[-35,'Primeira versão']]),
  ap('escala','Escala de turnos','Quem trabalha em cada turno da semana, com folgas e trocas pedidas pelo time.','pub',3,'menta','calendar-range','escala',['Horários das lojas'],-5,['Carla Mendes','Paula Nunes','Marina Costa','Tiago Reis'],11,227,-4,[41,30,28,33,35,38,22],[238,231,236,227],[[-5,'Pedido de troca de turno'],[-15,'Cores para manhã e tarde'],[-32,'Primeira versão']]),
  ap('precos','Tabela de preços','Preço de varejo e de atacado de cada produto, igual ao que os IAgentes informam aos clientes.','pub',6,'dourado','tag','precos',['Produtos e preços'],-6,['Rafael Souza','Jorge Lima','Paula Nunes'],8,163,5,[24,22,25,23,26,22,21],[140,149,155,163],[[-6,'Reajuste de dezembro aplicado'],[-13,'Coluna de atacado'],[-22,'Busca por produto'],[-44,'Unidades de venda: kg, cento e dúzia']]),
  ap('caixa','Fechamento de caixa','Entradas, saídas e diferença do caixa de cada loja no fim do dia.','pub',4,'menta','wallet','caixa',['Negócio','Operações'],-1,['Tiago Reis','Bruna Alves','Helena Duarte'],4,64,3,[9,9,10,9,9,10,8],[58,61,62,64],[[-1,'Diferença de caixa em destaque'],[-8,'Divisão por Pix, cartão e dinheiro'],[-17,'Gráfico das entradas da semana'],[-29,'Primeira versão']]),
  ap('entregas','Mapa de entregas','Rota do dia no mapa, com a ordem das paradas e o que já foi entregue.','test',3,'coral','route','entregas',['Áreas de entrega'],-1,['Diego Martins','Renata Dias'],2,58,31,[6,7,9,8,10,9,9],[22,36,44,58],[[-1,'Horário previsto em cada parada'],[-4,'Ordem das paradas sugerida pela Iara'],[-8,'Primeira versão']]),
  ap('pesquisa','Pesquisa de satisfação','Duas perguntas enviadas depois da entrega, com a nota da semana e os comentários.','test',3,'dourado','star','pesquisa',['CRM','Perguntas frequentes'],0,['Carla Mendes','Paula Nunes'],2,41,64,[3,4,6,5,7,8,8],[0,12,25,41],[[0,'Pergunta sobre a temperatura do pedido'],[-5,'Envio 30 minutos depois da entrega'],[-11,'Primeira versão']]),
  ap('validade','Controle de validade','Lista do que vence primeiro na geladeira e no estoque, por lote e por lugar.','rasc',3,'ambar','calendar-clock','validade',['Operações'],0,['Você','Aparecida Rocha'],2,6,0,null,null,[[0,'Cores por prazo de validade'],[-2,'Lote lido da foto da etiqueta'],[-3,'Primeira versão']]),
  ap('receitas','Ficha técnica de receitas','Ingredientes, rendimento e custo por unidade de cada receita da cozinha.','rasc',3,'violeta','notebook-pen','receitas',['Produtos e preços'],-1,['Você','Aparecida Rocha'],2,4,0,null,null,[[-1,'Custo por unidade e margem'],[-4,'Modo de preparo em 3 passos'],[-6,'Primeira versão']]),
  ap('atacado','Pedidos de atacado','Pedidos de restaurantes, escolas e buffets, com data de entrega e situação.','rasc',3,'ambar','truck','atacado',['CRM','Produtos e preços'],-2,['Você','Rafael Souza'],2,9,0,null,null,[[-2,'Total em aberto no topo'],[-7,'Situação de cada pedido'],[-12,'Primeira versão']])
 ]:[]}}
const S=()=>store('apps',seedA);
const AP=id=>S().list.find(a=>a.id===id);

/* ---------- peças ---------- */
const STL={pub:['b-noar','globe','Publicado'],test:['b-test','flask-conical','Em teste'],rasc:['b-rasc','pencil','Rascunho']};
const stB=s=>{const [c,i,t]=STL[s]||STL.rasc;return `<span class="badge ${c}">${ic(i,'s')}${t}</span>`};
const spark=d=>{if(!d)return '';const mx=Math.max(...d),mn=Math.min(...d),r=(mx-mn)||1;const p=d.map((v,i)=>`${(i*(60/(d.length-1))).toFixed(1)},${(17-(v-mn)/r*14).toFixed(1)}`).join(' ');return `<svg class="ap-spk" viewBox="0 0 60 18" aria-hidden="true"><polyline points="${p}"/><circle cx="60" cy="${p.split(' ').pop().split(',')[1]}" r="2"/></svg>`};
const delta=x=>x?`<span class="ap-dl ${x>0?'up':'dn'} num">${ic(x>0?'trending-up':'trending-down','s')}${x>0?'+':''}${x}%</span>`:'';
const avs=a=>{const sh=a.w.slice(0,a.w.length>3?3:a.w.length),more=a.nu-sh.length;return `<span class="ap-avs" aria-hidden="true">${sh.map(n=>face(P(n),24)).join('')}${more>0?`<span class="ap-mr num">+${more}</span>`:''}</span>`};
const whoLine=a=>a.st==='rasc'?'Só você e quem edita':a.st==='test'?`Em teste com ${a.nu} pessoas`:`${a.nu} pessoas usam`;
const useLine=a=>a.st==='rasc'?`<span class="ap-us"><b class="num">${a.u}</b> prévias suas · ainda não publicado</span>`:`<span class="ap-us"><b class="num">${a.u}</b> aberturas nesta semana</span>${spark(a.sp)}${delta(a.dl)}`;
const basesLine=a=>`<span class="ap-bs" title="${esc(a.bases.join(', '))}">${ic('database','s')}<span>${esc(a.bases[0])}</span>${a.bases.length>1?`<em class="num">+${a.bases.length-1}</em>`:''}</span>`;
const FILTERS=[['all','Todos'],['pub','Publicados'],['rasc','Rascunhos'],['test','Em teste']];
const SORTS=[['uso','Mais usados'],['rec','Atualizados agora']];
const visible=s=>{const L=s.list.filter(a=>s.f==='all'||a.st===s.f);return L.slice().sort((x,y)=>(y.fresh||0)-(x.fresh||0)||(s.sort==='rec'?y.upd-x.upd:(y.st!=='rasc')-(x.st!=='rasc')||y.u-x.u))};
const card=(a,k)=>`<a class="ap-card ${S().born===a.id?'ap-born':''}" href="#app-${a.id}" style="--ac:${AC[a.ac]||AC.violeta};--k:${k}" aria-label="${esc(a.n)}, ${STL[a.st][2]}, versão ${a.v}">${pvHtml(a.k,a.ac,'c')}
 <div class="ap-bd"><div class="ap-tt"><span class="ap-ic" aria-hidden="true">${ic(a.i,'s')}</span><h3>${esc(a.n)}</h3>${stB(a.st)}</div>
 <p class="ap-ds">${esc(a.d)}</p>
 <div class="ap-ul">${useLine(a)}</div>
 <div class="ap-ft">${avs(a)}<span class="ap-who">${whoLine(a)}</span></div>
 <div class="ap-mt"><span class="num">Versão ${a.v} · ${fData(a.upd)}</span>${basesLine(a)}</div></div></a>`;
const listInner=s=>{const L=visible(s);const lbl={all:'',pub:'publicado',rasc:'em rascunho',test:'em teste'}[s.f];
 return L.length?`<div class="ap-grid">${L.map(card).join('')}</div>`:`<div class="ap-none">${ic('layout-template')}<p>Nenhum app ${lbl} por aqui.</p><button class="btn s" data-act="ap-f" data-f="all">Ver todos</button></div>`};
const toolbar=s=>{const n=f=>f==='all'?s.list.length:s.list.filter(a=>a.st===f).length;
 return `<div class="ap-bar"><div class="ap-fl" role="group" aria-label="Filtrar apps">${FILTERS.map(([f,t])=>`<button class="ap-fc" data-act="ap-f" data-f="${f}" aria-pressed="${s.f===f}">${t}<span class="num">${n(f)}</span></button>`).join('')}</div>
 <div class="ap-so" role="group" aria-label="Ordenar">${ic('arrow-up-down','s')}${SORTS.map(([k,t])=>`<button data-act="ap-sort" data-s="${k}" aria-pressed="${s.sort===k}">${t}</button>`).join('')}</div></div>`};

PAGES.apps=()=>{const s=S();
 return pageHead('app-window','Apps','Pequenos aplicativos para a equipe, feitos pela Iara a partir das suas bases.',`<button class="iconbtn" data-act="pop" data-pop="ap-more" aria-label="Mais opções" data-tip="Mais opções">${ic('ellipsis')}</button>`)
 +`<form class="ap-new" data-form="ap-create"><span class="ap-nic" aria-hidden="true">${ic('sparkles')}</span><div class="ap-nf"><label for="ap-d">Descreva o app que você precisa</label><textarea class="inp ${s.err?'bad':''}" id="ap-d" data-act-input="ap-d" rows="2" placeholder="ex.: Um app para a equipe ver os pedidos de amanhã e marcar o que já foi produzido">${esc(s.draft)}</textarea>
 ${s.err?`<p class="err">${ic('circle-alert','s')}Descreva em uma frase o que o app deve fazer.</p>`:'<p class="small">A Iara monta um rascunho. Nada fica visível para a equipe antes de você publicar.</p>'}</div><button class="btn p" type="submit">${ic('sparkles','s')}Criar com a Iara</button></form>`
 +(mob()&&s.list.length?seus(s)+modelos():modelos()+seus(s))};
/* no celular, quem já tem app encontra os seus primeiro; os modelos vêm depois */
const mob=()=>matchMedia('(max-width:767px)').matches;matchMedia('(max-width:767px)').addEventListener?.('change',()=>{if(st.route==='apps')render()});
const modelos=()=>`<h2 class="sec-title">Ou comece de um modelo <span class="small">A Iara já preenche com as suas bases</span></h2>
 <div class="ap-tpl">${TPL.map(([n,d,i,c,k,b],x)=>`<button class="ap-tc" data-act="ap-tpl" data-i="${x}" style="--ac:${AC[c]}">${pvHtml(k,c,'t')}<span class="ap-tb"><span class="ap-tn"><span class="ap-ic" aria-hidden="true">${ic(i,'s')}</span><b>${n}</b></span><span class="ap-td">${d}</span><span class="ap-bs">${ic('database','s')}<span>${b.join(', ')}</span></span></span><span class="ap-use" aria-hidden="true">${ic('plus','s')}Usar</span></button>`).join('')}</div>`;
const seus=s=>`<h2 class="sec-title" id="ap-seus">Seus apps <span class="small num">${s.list.length} ${s.list.length===1?'app':'apps'}</span></h2>
 ${s.list.length?`${toolbar(s)}<p class="sr" aria-live="polite" id="ap-live"></p><div id="ap-list">${listInner(s)}</div>`:emptyState('app-window','Nenhum app ainda','Descreva acima o que você precisa ou escolha um modelo.','')}`;

/* ---------- página do app ---------- */
const weeks=()=>[3,2,1,0].map(w=>w?'sem. '+dm(plusDays(-7*w-6)):'Esta semana');
const lastUse=(n,i)=>['hoje, 07:42','hoje, 06:58','ontem, 18:20','ontem, 11:05','há 3 dias'][i%5];
PAGES['app-']=id=>{const a=AP(id);if(!a)return notFound();const ac=AC[a.ac]||AC.violeta;
 const head=pageHead('',esc(a.n),'',`<button class="btn s" data-act="ap-iara" data-id="${a.id}">${ic('sparkles','s')}Pedir mudança à Iara</button>${a.st==='pub'?`<button class="btn s" data-act="soon">${ic('external-link','s')}Abrir app</button>`:`<button class="btn p" data-act="ap-pub" data-id="${a.id}">${ic('globe','s')}Publicar para a equipe</button>`}<button class="iconbtn" data-act="pop" data-pop="ap-app" data-id="${a.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button>`,[['apps','Apps'],['app-'+id,a.n]]);
 const W=a.wk,mx=W?Math.max(...W,1):1,wl=weeks();
 const usage=W?`<div class="ap-wk">${W.map((v,i)=>`<div class="${i===3?'now':''}"><b class="num">${v}</b><i style="--h:${Math.max(4,v/mx*100).toFixed(0)}%"></i><span class="num">${wl[i]}</span></div>`).join('')}</div><p class="small ap-wkn">${a.dl>0?`${ic('trending-up','s')}<b class="num up">+${a.dl}%</b> em relação à semana passada`:a.dl<0?`${ic('trending-down','s')}<b class="num">${a.dl}%</b> em relação à semana passada`:'Igual à semana passada'}</p>`
  :`<div class="ap-wk ghost" aria-hidden="true">${[30,46,38,22].map(h=>`<div><b>&nbsp;</b><i style="--h:${h}%"></i><span>&nbsp;</span></div>`).join('')}</div><p class="small ap-wkn">${ic('info','s')}<span>Ainda sem uso da equipe. Depois de publicar, as aberturas de cada semana aparecem aqui.</span></p>`;
 const ppl=a.w.map((n,i)=>`<li>${face(P(n),32)}<span><b>${esc(n)}</b><span>${esc(roleOf(n))}</span></span><em class="num">${a.st==='rasc'&&n==='Você'?'editando':lastUse(n,i)}</em></li>`).join('')+(a.nu>a.w.length?`<li class="more"><span class="ap-mr num">+${a.nu-a.w.length}</span><span>${a.nu-a.w.length===1?'mais 1 pessoa':`mais ${a.nu-a.w.length} pessoas`} da equipe</span></li>`:'');
 const hist=a.h.slice(0,4).map(([d,t],i)=>`<li class="${i===0?'cur':''}"><span class="ap-vn num">v${a.v-i}</span><span><b>${esc(t)}</b><span class="num">${fData(d)}${i===0?' · versão atual':''}</span></span></li>`).join('');
 const sees=a.st==='pub'?`Toda a equipe do ${esc(O().name)}`:a.st==='test'?`Só quem testa: ${esc(a.w.map(n=>n.split(' ')[0]).join(' e '))}`:'Só você, até publicar';
 return `${head}<div class="ap-dt" style="--ac:${ac}">
 <section class="card ap-big">${pvHtml(a.k,a.ac,'l')}</section>
 <aside class="card pad ap-side"><div class="row" style="gap:8px;flex-wrap:wrap">${stB(a.st)}<span class="small num">Versão ${a.v} · ${fData(a.upd)}</span></div><p class="ap-sd">${esc(a.d)}</p>
  <div class="ap-qs"><span><b class="num">${a.st==='rasc'?'—':a.u}</b><em>${a.st==='rasc'?'sem uso ainda':'aberturas nesta semana'}</em></span><span><b class="num">${a.nu}</b><em>${a.nu===1?'pessoa':'pessoas'}</em></span></div>
  <dl class="ap-kv"><dt>Usa as bases</dt><dd>${a.bases.map(b=>`<a class="chip" href="#dados">${ic('database','s')}${esc(b)}</a>`).join('')}</dd><dt>Quem vê</dt><dd>${a.st==='pub'?ic('users','s'):ic('lock','s')}${sees}</dd></dl>
  <details><summary>${ic('chevron-right','s')}Ver pedido original</summary><p>${esc(a.ped)}</p></details>
  <details><summary>${ic('chevron-right','s')}Detalhes técnicos</summary><p class="num">${a.url?esc(a.url):'Ainda sem endereço. Ele aparece ao publicar.'}</p></details></aside></div>
 <div class="ap-low" style="--ac:${ac}"><section class="card pad ap-pn"><h2>${ic('chart-column','s')}Uso nas últimas 4 semanas</h2>${usage}</section>
 <section class="card pad ap-pn"><h2>${ic('users','s')}Quem usa</h2><ul class="ap-pp">${ppl}</ul></section>
 <section class="card pad ap-pn"><h2>${ic('history','s')}Versões</h2><ol class="ap-vh">${hist}</ol></section></div>`};
TITLES['app-']=id=>'Apps › '+((AP(id)||{}).n||'');
POPS['ap-more']=()=>`<button class="pi" data-act="soon">${ic('import')}<span>Importar de outra ferramenta<span class="sub">Traga um app que você já fez em outro lugar.</span></span></button>`;
POPS['ap-app']=p=>`<button class="pi" data-act="ap-dup" data-id="${p.id}">${ic('copy')}Duplicar</button>${AP(p.id).st==='pub'?`<button class="pi" data-act="ap-unpub" data-id="${p.id}">${ic('eye-off')}Tirar do ar</button>`:''}<hr><button class="pi danger" data-act="ap-del" data-id="${p.id}">${ic('trash-2')}Excluir app</button>`;

/* ---------- ações ---------- */
const create=(n,desc,bases,k,ac,i)=>{const s=S(),id='a'+Date.now().toString(36);s.list.unshift({id,fresh:Date.now(),n,d:desc,st:'rasc',v:1,ac:ac||'violeta',i:i||'layout-template',k:k||'estoque',ped:desc,bases,upd:new Date(),url:'',w:['Você'],nu:1,u:0,dl:0,sp:null,wk:null,h:[[new Date(),'Primeira versão, feita pela Iara']]});s.born=id;setTimeout(()=>{if(S().born===id)S().born=''},2500);return id};
/* filtro e ordem: troca só a lista, sem repintar a página e sem mexer na rolagem */
const scroller=()=>{const f=document.querySelector('.frame');return f&&getComputedStyle(f).overflowY==='auto'?f:document.scrollingElement};
function patchList(msg){const s=S(),box=document.getElementById('ap-list');if(!box){render();return}
 const sc=scroller(),y0=sc?sc.scrollTop:0,h0=box.offsetHeight;box.style.minHeight=h0+'px';
 box.innerHTML=listInner(s);box.classList.remove('ap-swap');void box.offsetWidth;box.classList.add('ap-swap');
 document.querySelectorAll('[data-act="ap-f"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===s.f)));
 document.querySelectorAll('[data-act="ap-sort"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===s.sort)));
 /* a altura antiga segura a rolagem; depois encolhe só o que não deixa a posição mudar */
 box.style.minHeight='';if(sc){const max=sc.scrollHeight-sc.clientHeight;if(y0>max)box.style.minHeight=Math.ceil(box.getBoundingClientRect().height+(y0-max)+2)+'px';sc.style.scrollBehavior='auto';sc.scrollTop=y0;sc.style.scrollBehavior=''}
 const lv=document.getElementById('ap-live');if(lv)lv.textContent=msg}
Object.assign(A,{
 'ap-f'(el){const s=S();s.f=el.dataset.f;const n=visible(s).length;patchList(`Mostrando ${n} ${n===1?'app':'apps'}`)},
 'ap-sort'(el){const s=S();if(s.sort===el.dataset.s)return;s.sort=el.dataset.s;patchList(s.sort==='rec'?'Ordenado pelos atualizados agora':'Ordenado pelos mais usados')},
 'ap-tpl'(el){const [n,d,i,c,k,b]=TPL[+el.dataset.i];const id=create(n,d,b,k,c,i);go('app-'+id);toast(`Rascunho "${n}" criado. Revise e publique quando quiser.`)},
 'ap-iara'(el){openIara(`No app "${AP(el.dataset.id).n}", quero mudar `,{page:'Apps'})},
 'ap-pub'(el){const a=AP(el.dataset.id),was=a.st,wasUrl=a.url,wasNu=a.nu;confirmBox({t:`Publicar "${a.n}"?`,body:`Toda a equipe do ${esc(O().name)} passa a ver e usar o app. Dá para tirar do ar depois.`,ok:'Publicar'},()=>{a.st='pub';a.url=a.id+'-sabor.apps.headoffice.ai';a.upd=new Date();toast('App publicado para a equipe',()=>{a.st=was;a.url=wasUrl;a.nu=wasNu;render()})})},
 'ap-unpub'(el){const a=AP(el.dataset.id);st.pop=null;a.st='rasc';render();toast('App fora do ar. Só você vê.',()=>{a.st='pub';render()})},
 'ap-dup'(el){const a=AP(el.dataset.id);st.pop=null;const id=create(a.n+' (cópia)',a.d,a.bases.slice(),a.k,a.ac,a.i);go('app-'+id);toast('App duplicado como rascunho')},
 'ap-del'(el){const s=S(),i=s.list.findIndex(x=>x.id===el.dataset.id),a=s.list[i];confirmBox({t:`Excluir "${a.n}"?`,body:a.st==='pub'?'O app sai do ar e a equipe perde o acesso. Os dados das bases continuam.':'O rascunho é apagado. Os dados das bases continuam.',type:a.st==='pub'?a.n:'',ok:'Excluir',danger:1},()=>{s.list.splice(i,1);go('apps');toast('App excluído',()=>{s.list.splice(i,0,a);render()})})}
});
Object.assign(INPUTS,{'ap-d'(el){const s=S();s.draft=el.value;if(s.err&&el.value.trim()){s.err=0;el.classList.remove('bad')}}});
Object.assign(FORMS,{'ap-create'(){const s=S(),v=s.draft.trim();if(!v){s.err=1;render();focusSoon('#ap-d');return}s.draft='';openIara('Crie um app: '+v,{page:'Apps'})}});
SEARCH.push(()=>S().list.map(a=>['app-'+a.id,`App ${a.n}`,'app-window','Apps']));
}
