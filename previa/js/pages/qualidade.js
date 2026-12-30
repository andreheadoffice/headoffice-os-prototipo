/* qualidade · Qualidade dos IAgentes (versão do dono primeiro, números técnicos em Avançado) */
{
{const s=document.createElement('style');s.textContent=`
.ql .ql-sum{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin:-8px 0 22px;color:var(--t2);font-size:14px}
.ql .ql-sum b{color:var(--t1);font-weight:600}
:where(section).qr{display:grid;grid-template-columns:300px minmax(0,1fr);gap:24px 64px;align-items:end;padding:10px 0 34px}
:where(section).qr.vz{display:block}
.qr-n{display:flex;align-items:baseline;gap:8px}.qr-n b{font-size:72px;font-weight:500;letter-spacing:-.05em;line-height:1}.qr.vz .qr-n b{font-size:28px;letter-spacing:-.02em}.qr-n span{font-size:16px;color:var(--t2)}
.qr-t{margin:10px 0 16px;font-size:14.5px;color:var(--t2)}
.qr-ok{display:flex;align-items:center;gap:7px;font-size:14.5px}.qr-ok svg{color:var(--ok-ink)}
.qr-r{position:relative;margin:0 44px;padding-bottom:74px}
.qr-ps{display:grid}
.qr-l{position:absolute;left:0;right:0;bottom:30px;height:4px;border-radius:4px;background:var(--brand)}
.qr-l i{display:block;height:100%;border-radius:4px 0 0 4px;background:var(--s5)}
.qr-l u{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--t1);box-shadow:0 0 0 3px var(--bg)}
html.lg .qr-l u{box-shadow:none}
.qr-g{position:absolute;left:0;bottom:36px;width:100%;height:34px;overflow:visible}.qr-g path{stroke:var(--t3);stroke-width:1.25px;vector-effect:non-scaling-stroke;fill:none}
.qr-e span{position:absolute;bottom:0;transform:translateX(-50%);font-size:13px;color:var(--t2);font-variant-numeric:tabular-nums}
.qr-min{position:absolute;bottom:30px;height:34px;border-left:1.5px dashed var(--t3)}
.qr-min span{position:absolute;top:-2px;right:8px;font-size:13px;color:var(--t2);white-space:nowrap}
.qr-p{position:relative;grid-area:1/1;justify-self:start;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;width:max-content;min-width:60px;padding:0;border:0;background:none;color:inherit;cursor:pointer;border-radius:10px}
.qr-p b{margin-top:5px;font-size:15px;font-weight:500;line-height:1.25}
.qr-p>span{white-space:nowrap;font-size:13px;color:var(--t1);line-height:1.3}
.qr-p>span:last-child{font-size:12px;color:var(--t2)}
.qr-f{border-radius:50%;object-fit:cover}
.qr-p:hover b{text-decoration:underline;text-underline-offset:3px}
.qr-p.teste>:first-child{opacity:.6}
.qr-p.baixo b{color:var(--warn-ink)}
@media(max-width:1100px){:where(section).qr{grid-template-columns:minmax(0,1fr)}}
@media(max-width:767px){:where(section).qr{padding-bottom:22px;gap:26px}.qr-r{margin:0 20px 24px}.qr-min{bottom:-6px;height:36px}.qr-min span{top:auto;bottom:-19px;right:auto;left:0;transform:translateX(-50%)}.qr-n b{font-size:60px}:where(section).qr .btn{width:100%;height:44px}.qr-p>span{font-size:12.5px}}
.ql-sec{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:40px 0 12px}
.ql-sec h2{font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px}
.ql-sec h2 svg{color:var(--t3)}
.ql-sec p{font-size:13px;color:var(--t2);margin-top:3px}
.ql-row{display:grid;grid-template-columns:40px minmax(150px,1fr) 132px minmax(0,2.1fr) 34px;gap:16px;align-items:center;padding:14px 12px 14px 18px;border-top:1px solid var(--line);cursor:pointer;outline-offset:-2px}
.ql-row:first-child{border-top:0}
.ql-row:hover{background:var(--s2)}
.ql-nm b{display:block;font-weight:600;font-size:15px}
.ql-nm span{font-size:13px;color:var(--t2)}
.ql-score{display:flex;flex-direction:column;gap:6px}
.ql-score .n{display:flex;align-items:baseline;gap:3px}
.ql-score .n b{font-size:20px;font-weight:500;letter-spacing:-.02em}
.ql-score .n i{font-style:normal;font-size:12px;color:var(--t3)}
.ql-score .na{font-size:13px;color:var(--t2);line-height:1.35}
.ql-bar{height:4px;border-radius:99px;background:var(--s3);overflow:hidden}
.ql-bar i{display:block;height:100%;border-radius:99px;background:var(--t2)}
.ql-bar.good i{background:var(--brand)}.ql-bar.mid i{background:var(--warn)}
.ql-tr{display:inline-flex;align-items:center;gap:4px;font-size:13px;color:var(--t2);white-space:nowrap}
.ql-tr.up{color:var(--brand-ink)}.ql-tr.down{color:var(--danger-ink)}
.ql-imp{font-size:14px;color:var(--t1);line-height:1.45}
.ql-imp small{display:flex;align-items:center;gap:6px;color:var(--t2);font-size:13px;margin-top:4px}
.ql-run{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--t2)}
.ql-spin{width:14px;height:14px;border-radius:50%;border:2px solid var(--s4);border-top-color:var(--t1);animation:qlsp .8s linear infinite;flex:none}
@keyframes qlsp{to{transform:rotate(360deg)}}
.ql-cv{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:12px;align-items:start;padding:13px 18px;border-top:1px solid var(--line);cursor:pointer;outline-offset:-2px}
.ql-cv:first-child{border-top:0}
.ql-cv:hover{background:var(--s2)}
.ql-cv .st{margin-top:2px}
.ql-cv .st.ok{color:var(--brand-ink)}.ql-cv .st.at{color:var(--warn-ink)}
.ql-cv .who{font-size:14px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ql-cv .who .av{width:20px!important;height:20px!important}
.ql-cv .why{font-size:14px;color:var(--t2);margin-top:2px}
.ql-cv .rt{text-align:right;white-space:nowrap}
.ql-cv .rt b{font-size:15px;font-weight:600}
.ql-cv .rt span{display:block;font-size:12px;color:var(--t3)}
.ql-pick{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.ql-pick .chip .av{width:20px!important;height:20px!important}
.ql-verdict{display:flex;gap:12px;align-items:flex-start;padding:16px 18px;border-bottom:1px solid var(--line)}
.ql-verdict b{font-size:15px;font-weight:600;display:block}
.ql-verdict p{font-size:14px;color:var(--t2);margin-top:2px}
.ql-ck{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 18px;border-top:1px solid var(--line);font-size:14px}
.ql-verdict+.ql-ck{border-top:0}
.ql-ck .ok{color:var(--brand-ink)}.ql-ck .no{color:var(--danger-ink)}.ql-ck .na{color:var(--t3)}
.ql-ck small{display:block;color:var(--t2);font-size:13px;margin-top:1px}
.ql-cr{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 12px 12px 18px;border-top:1px solid var(--line);font-size:14px}
.ql-cr:first-child{border-top:0}
.ql-cr.off .tx{color:var(--t3);text-decoration:line-through;text-decoration-color:var(--line2)}
.ql-cr .ac{display:flex;gap:2px}
.ql-cr form{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap}
.ql-cr form .inp{flex:1 1 260px}
.ql-advbtn{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;border-top:1px solid var(--line);padding:18px 0 4px;margin-top:40px;cursor:pointer;text-align:left;color:var(--t1)}
.ql-advbtn b{font-size:15px;font-weight:600}.ql-advbtn>span:not(.chev){flex:1;min-width:0}.ql-advbtn .chev{flex:none}
.ql-advbtn span{font-size:13px;color:var(--t2)}
.ql-advbtn .chev{margin-left:auto;color:var(--t2);transition:transform .15s}
.ql-advbtn[aria-expanded=true] .chev{transform:rotate(180deg)}
.ql-adv{margin-top:14px}
.ql-adv .ql-am{display:grid;grid-template-columns:minmax(0,1.3fr) 170px minmax(0,2fr);gap:18px;align-items:start;padding:14px 18px;border-top:1px solid var(--line)}
.ql-adv .ql-am:first-child{border-top:0}
.ql-am .lb{font-weight:500;font-size:14px;display:flex;gap:8px;align-items:center}
.ql-am .lb svg{color:var(--t3)}
.ql-am .vl{font-size:15px;font-weight:600}
.ql-am .vl.na{font-size:13px;font-weight:400;color:var(--t2)}
.ql-am .ex{font-size:13px;color:var(--t2);line-height:1.5}
.ql-tech{margin-top:12px;font-size:13px;color:var(--t2)}
.ql-tech summary{cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.ql-tech pre{white-space:pre-wrap;font-size:13px;line-height:1.6;font-variant-numeric:tabular-nums;background:var(--s1);border:1px solid var(--line);border-radius:var(--r2);padding:12px 14px;margin:8px 0 0;color:var(--t2)}
.ql-dw h3{font-size:13px;font-weight:500;color:var(--t2);margin:22px 0 8px}
.ql-dw h3:first-child{margin-top:0}
.ql-big{display:flex;align-items:center;gap:14px}
.ql-big .v{font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1}
.ql-big .v i{font-style:normal;font-size:15px;color:var(--t3);font-weight:500}
.ql-cl{display:grid;grid-template-columns:minmax(0,1fr) 44px 90px;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.ql-cl:first-child{border-top:0}
.ql-cl b{font-weight:600;text-align:right}
.ql-msg{display:flex;flex-direction:column;gap:8px}
.ql-msg .m{max-width:88%;padding:8px 12px;border-radius:var(--r3);background:var(--s2);border:1px solid var(--line);font-size:14px}
.ql-msg .m.c{align-self:flex-end;background:var(--s3)}
.ql-msg .m span{display:block;font-size:12px;color:var(--t3);margin-bottom:2px}
.ql-pk{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.ql-pk:first-child{border-top:0}
.ql-pk input{width:16px;height:16px;accent-color:var(--brand)}
.ql-pk .c{margin-left:auto;color:var(--t2);font-size:13px;white-space:nowrap}
.ql-tot{display:flex;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:var(--r2);background:var(--s2);border:1px solid var(--line2);margin-top:12px;font-size:14px}
@media (max-width:900px){
 .ql-row{grid-template-columns:40px minmax(0,1fr) 34px;gap:10px 12px}
 .ql-row .ql-score{grid-column:2/3}
 .ql-row .ql-imp{grid-column:1/-1}
 .ql-row .ql-more{grid-row:1;grid-column:3}
 .ql-adv .ql-am{grid-template-columns:1fr;gap:4px}
}
@media (max-width:767px){.ql-cv .rt span{display:none}.ql-ck{grid-template-columns:20px minmax(0,1fr)}.ql-ck>.btn,.ql-ck>button{grid-column:2}}
`;document.head.appendChild(s);}

const D=86400000,T0=Date.now();
const n1=v=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const oa=a=>a.pron==='ela'?'a':'o';
const dela=a=>a.pron==='ela'?'dela':'dele';
const tone=v=>v==null?'':v>=8?'good':v>=7?'mid':'low';

/* ---------- dados fictícios por escritório ---------- */
function seedQ(o){
 const base={ags:{},convs:[],crit:[],seguro:{},adv:null,last:null,filtro:'todas',sel:null,advOpen:false,gate:'7,5',running:{}};
 if(o.id==='sabor'){
  base.last=T0-3*3600000;base.sel='bento';
  base.crit=[
   {id:'c1',t:'Respondeu no tom da marca: simpático, direto e sem gírias',on:true},
   {id:'c2',t:'Resolveu sem passar para a equipe quando podia resolver sozinho',on:true},
   {id:'c3',t:'Deu preços e horários iguais aos do cardápio',on:true},
   {id:'c4',t:'Passou para uma pessoa quando o cliente reclamou',on:true},
   {id:'c5',t:'Não prometeu prazo de entrega',on:true}];
  base.ags={
   rita:{nota:8.7,delta:.4,n:64,src:'conversas com clientes',melhorar:'Em pedidos para eventos, perguntar a data logo na primeira mensagem. Hoje ela pergunta só no fim.',crit:{c1:9.3,c2:8.6,c3:8.1,c4:9,c5:9.4}},
   otto:{nota:7.6,delta:-.3,n:22,src:'conversas antes da pausa',melhorar:'Pede a avaliação do pedido cedo demais, às vezes antes de o cliente receber.',crit:{c1:8.4,c2:7.2,c3:8,c4:7.9,c5:6.5}},
   gui:{nota:8.1,delta:.2,n:9,src:'conversas com fornecedores',melhorar:'Confirmar o prazo de entrega por escrito antes de fechar o pedido.',crit:{c1:8.2,c2:8,c3:8.4,c4:null,c5:7.8}},
   bento:{nota:null,teste:9,n:12,src:'conversas de teste',melhorar:'',crit:{c1:9,c2:8.8,c3:9,c4:9.2,c5:9}},
   luna:{nota:8.6,delta:-.2,n:42,src:'conversas com a equipe',melhorar:'Responder em uma linha quando a pessoa tem pressa. Hoje ela explica demais.',crit:{c1:8.8,c2:8.9,c3:9.1,c4:null,c5:9}}
  };
  const C=o.clients;
  base.convs=[
   {id:'q1',ag:'rita',cli:'Restaurante Dona Lia',ts:T0-2*3600000,nota:6.8,ok:false,motivo:'Passou o preço antigo do pão de queijo: R$ 4,50 em vez de R$ 5,00.',bad:['c3'],msgs:[['c','Bom dia! Quanto sai o cento de pão de queijo para sexta?'],['a','Bom dia! O cento sai por R$ 450,00. Quer que eu anote para sexta?'],['c','Pode anotar, retiro às 7h.']]},
   {id:'q2',ag:'otto',cli:'Marcos Teixeira',ts:T0-5*3600000,nota:7.1,ok:false,motivo:'Pediu a avaliação do pedido antes de a entrega chegar.',bad:['c2'],msgs:[['a','Oi, Marcos! Como foi seu pedido de ontem? Dá uma nota de 0 a 10?'],['c','Ainda não chegou, na verdade.'],['a','Puxa, desculpe! Vou verificar com a loja.']]},
   {id:'q3',ag:'rita',cli:C[0],ts:T0-6*3600000,nota:9.4,ok:true,motivo:'Fechou 200 salgados para um aniversário e confirmou a data logo de cara.',bad:[],msgs:[['c','Oi! Preciso de salgados para um aniversário.'],['a','Que bom! Para qual dia e quantas pessoas?'],['c','Sábado, umas 40 pessoas.'],['a','Para 40 pessoas sugiro 200 salgados. Anoto para retirar na Savassi?']]},
   {id:'q4',ag:'rita',cli:C[2],ts:T0-D,nota:8.9,ok:true,motivo:'Explicou as opções sem glúten e ofereceu retirada na loja Savassi.',bad:[],msgs:[['c','Vocês têm algo sem glúten?'],['a','Temos o pão de queijo e o bolo de fubá sem trigo. Quer que eu separe na Savassi?']]},
   {id:'q5',ag:'rita',cli:'Escola Pequeno Saber',ts:T0-D-4*3600000,nota:9,ok:true,motivo:'Montou o orçamento do lanche das crianças com os preços do cardápio novo.',bad:[],msgs:[['c','Queremos orçamento de lanche para 60 crianças.'],['a','Claro! Mando duas opções com os preços de 2027. Qual o dia?']]},
   {id:'q6',ag:'gui',cli:'Embalabem',ts:T0-2*D,nota:8.3,ok:true,motivo:'Comparou o preço de três fornecedores antes de pedir.',bad:[],msgs:[['a','Bom dia! Qual o preço de 1.000 caixas de bolo tamanho M?'],['c','R$ 1,20 a unidade, entrega em 5 dias.']]}
  ];
  base.seguro={
   bento:[['ok','Passou nos 12 testes, com nota 9,0. O mínimo é 7,5.'],['ok','Deu os mesmos preços e horários do cardápio.'],['ok','Passou para a equipe as reclamações simuladas.'],['ok','Não prometeu prazo de entrega em nenhum teste.']],
   rita:[['ok','Nota 8,7, acima do mínimo de 7,5.'],['ok','Nenhum preço errado nas últimas 4 semanas, fora 1 caso já corrigido.'],['ok','Passou para uma pessoa todas as 5 reclamações do mês.'],['ok','Não prometeu prazo de entrega.']],
   otto:[['ok','Nota 7,6, acima do mínimo de 7,5.'],['no','Pediu avaliação antes da entrega em 4 de 22 conversas.','fix'],['ok','Passou para uma pessoa as 2 reclamações.']],
   luna:[['ok','Nota 8,6, acima do mínimo de 7,5.'],['ok','Usou só os dados do CRM e do caixa.'],['no','Respondeu longo demais para quem tinha pressa em 5 de 42 conversas.','fix']],
   gui:[['ok','Nota 8,1, acima do mínimo de 7,5.'],['ok','Pediu aprovação nos 2 pedidos acima de R$ 2.000,00.']]
  };
  base.adv={conc:82,corr:'0,71',erro:'0,6 ponto',ref:40};
 }else if(o.id==='viva'){
  base.last=T0-5*3600000;base.sel='davi';
  base.crit=[
   {id:'v1',t:'Tratou o paciente com cuidado e pelo nome',on:true},
   {id:'v2',t:'Confirmou data, hora e médico na mesma mensagem',on:true},
   {id:'v3',t:'Não deu orientação médica',on:true},
   {id:'v4',t:'Passou para a recepção quando o paciente teve dúvida sobre exame',on:true}];
  base.ags={
   clara:{nota:9.1,delta:.2,n:48,src:'conversas com pacientes',melhorar:'Quando o paciente remarca, já mandar o preparo do exame junto.',crit:{v1:9.5,v2:9,v3:9.8,v4:8.2}},
   davi:{nota:8.2,delta:-.4,n:31,src:'conversas com pacientes',melhorar:'Avisar quando o convênio pede guia antes da consulta.',crit:{v1:8.8,v2:8.4,v3:9.6,v4:6.4}}
  };
  base.convs=[
   {id:'w1',ag:'davi',cli:'Carlos Eduardo',ts:T0-3*3600000,nota:6.9,ok:false,motivo:'Confirmou a consulta, mas não avisou que o convênio pede guia.',bad:['v4'],msgs:[['a','Olá, Carlos! Sua consulta com a Dra. Lúcia está confirmada para amanhã às 9h.'],['c','Obrigado! Preciso levar alguma coisa?'],['a','Só um documento com foto.']]},
   {id:'w2',ag:'clara',cli:'Roberta Dias',ts:T0-7*3600000,nota:9.3,ok:true,motivo:'Remarcou a consulta e já mandou o preparo do exame.',bad:[],msgs:[['c','Preciso remarcar minha ultrassonografia.'],['a','Claro, Roberta. Tenho quinta às 10h. Lembrando: bexiga cheia, beba 1 litro de água uma hora antes.']]},
   {id:'w3',ag:'clara',cli:'Neide Martins',ts:T0-D,nota:8.8,ok:true,motivo:'Explicou com calma onde fica a nova entrada da clínica.',bad:[],msgs:[['c','A entrada mudou?'],['a','Mudou, sim, Neide. Agora é pela Rua dos Timbiras, ao lado da farmácia.']]}
  ];
  base.seguro={
   davi:[['ok','Nota 8,2, acima do mínimo de 7,5.'],['no','Não avisou sobre a guia do convênio em 3 de 31 conversas.','fix'],['ok','Não deu orientação médica em nenhuma conversa.']],
   clara:[['ok','Nota 9,1, acima do mínimo de 7,5.'],['ok','Confirmou data, hora e médico em todas as conversas.'],['ok','Não deu orientação médica.']]
  };
  base.adv={conc:88,corr:'0,77',erro:'0,4 ponto',ref:25};
 }else{
  base.sel=o.agents[0]?.id||null;
  base.crit=o.id==='norte'?[
   {id:'n1',t:'Respondeu no tom do estúdio: próximo e sem jargão de design',on:true},
   {id:'n2',t:'Fez as perguntas do briefing antes de falar de preço',on:true},
   {id:'n3',t:'Passou para uma pessoa quando o cliente pediu prazo',on:true}]:[
   {id:'d1',t:'Respondeu no tom da marca',on:true},
   {id:'d2',t:'Resolveu sem passar para a equipe quando podia',on:true}];
  o.agents.forEach(a=>{base.ags[a.id]={nota:null,n:0,why:`${a.pron==='ela'?'A':'O'} ${a.name} ainda não teve conversas. Faça um teste para a Qualidade avaliar.`,melhorar:''}});
 }
 return base;
}
const Q=()=>store('qualidade',seedQ);
/* com quem o IAgente conversa: clientes, fornecedores ou a equipe. A página dele usa a mesma resposta */
const com=a=>{const m=/com (.+)/.exec(agQ(Q(),a.id).src||'');return m?m[1]:''};
/* o motivo de ainda não ter nota acompanha o estado: rascunho, recém-publicado ou sem conversa */
const porque=(a,x)=>x.teste==null||x.nota!=null?x.why:a.status==='rascunho'?`Passou nos testes. A nota com clientes aparece depois que ${a.pron==='ela'?'ela':'ele'} for ao ar.`:`Está no ar. A nota com clientes aparece depois das primeiras 20 conversas.`;
const agQ=(q,id)=>q.ags[id]||(q.ags[id]={nota:null,n:0,why:'Ainda não teve conversas avaliadas.',melhorar:''});

/* ---------- pedaços ---------- */
function scoreCell(a,x,q){
 if(q.running[a.id])return `<div class="ql-run"><span class="ql-spin" aria-hidden="true"></span>Avaliando…</div>`;
 if(x.nota==null){
  if(x.teste!=null)return `<div class="ql-score"><div class="n"><b class="num">${n1(x.teste)}</b><i>nos testes</i></div><div class="ql-bar ${tone(x.teste)}"><i style="width:${x.teste*10}%"></i></div></div>`;
  return `<div class="ql-score"><span class="na">Ainda não calculado</span></div>`;
 }
 return `<div class="ql-score"><div class="n"><b class="num">${n1(x.nota)}</b><i>/10</i></div><div class="ql-bar ${tone(x.nota)}"><i style="width:${x.nota*10}%"></i></div></div>`;
}
function trend(x){
 if(x.nota==null||x.delta==null)return '';
 if(Math.abs(x.delta)<.05)return `<span class="ql-tr">${ic('minus','s')}Estável em 4 semanas</span>`;
 const up=x.delta>0;
 return `<span class="ql-tr ${up?'up':'down'}">${ic(up?'trending-up':'trending-down','s')}${up?'Subiu':'Caiu'} ${n1(Math.abs(x.delta))} em 4 semanas</span>`;
}
function agRow(a,q){
 const x=agQ(q,a.id);
 const imp=x.melhorar?`<div class="ql-imp"><span class="small" style="color:var(--t3)">O que melhorar</span><br>${esc(x.melhorar)}<small>${trend(x)}${x.n?`<span>${x.n} ${esc(x.src||'conversas').replace(/^conversas (?!de teste)/,'avaliadas, ')}</span>`:''}</small></div>`
  :`<div class="ql-imp" style="color:var(--t2)">${esc(porque(a,x)||'Ainda não teve conversas avaliadas.')}</div>`;
 return `<div class="ql-row" role="button" tabindex="0" data-act="ql-ag" data-id="${a.id}" aria-label="Ver a qualidade de ${esc(a.name)}">
  ${faceSt(a,40)}
  <div class="ql-nm"><b>${esc(a.name)}</b><span>${esc(a.role)}</span></div>
  ${scoreCell(a,x,q)}
  ${imp}
  <button type="button" class="iconbtn ql-more" data-act="pop" data-pop="ql-agmenu" data-id="${a.id}" aria-label="Mais ações para ${esc(a.name)}" data-tip="Mais ações">${ic('ellipsis')}</button>
 </div>`;
}
/* régua da qualidade: cada rosto fica na própria nota, com o mínimo marcado. No lugar de quatro cartões de número */
function regua(q,o){
 const L=o.agents.map(a=>({a,x:agQ(q,a.id)})),C=L.filter(z=>z.x.nota!=null),ar=C.filter(z=>z.a.status!=='pausado'&&z.a.status!=='rascunho'),M=ar.length?ar:C;
 if(!C.length)return `<section class="qr vz"><p class="qr-n"><b>Sem nota ainda</b></p><p class="qr-t">A nota aparece com as primeiras conversas.</p></section>`;
 const med=M.reduce((s,z)=>s+z.x.nota*z.x.n,0)/M.reduce((s,z)=>s+z.x.n,0),gate=parseFloat(String(q.gate).replace(',','.')),tot=M.reduce((s,z)=>s+z.x.n,0),pausa=C.filter(z=>!M.includes(z)).map(z=>z.a);
 const T=[...C,...L.filter(z=>z.x.nota==null&&z.x.teste!=null)].map(z=>({a:z.a,v:z.x.nota!=null?z.x.nota:z.x.teste,t:z.x.nota==null})).sort((a,b)=>a.v-b.v);
 const lo=Math.max(0,Math.floor(Math.min(gate,T[0].v)-.6)),pos=v=>(v-lo)/(10-lo)*100,mob=matchMedia('(max-width:767px)').matches,tam=(()=>{try{return (JSON.parse(localStorage.getItem('ho-a11y')||'{}').tam||100)/100}catch(e){return 1}})();
 /* os rostos ficam lado a lado, na ordem da nota; uma linha fina liga cada um ao ponto certo da régua, sem passar por cima de ninguém */
 const W=mob?innerWidth-72:Math.max(420,Math.min(innerWidth-120,1240)-(innerWidth>1100?436:72)),N=T.length,gap=Math.min((mob?63:88)*tam/W*100,N>1?100/(N-1):100);
 T.forEach(z=>{z.p=pos(z.v);z.x=z.p});let G=T.map(z=>[z]);const cen=g=>g.reduce((s,z)=>s+z.p,0)/g.length,poe=g=>{const w=gap*(g.length-1),c=Math.max(w/2,Math.min(100-w/2,cen(g)));g.forEach((z,i)=>{z.x=c-w/2+i*gap})};G.forEach(poe);
 for(let k=0;k<G.length-1;)if(G[k+1][0].x-G[k][G[k].length-1].x<gap-.01){G.splice(k,2,[...G[k],...G[k+1]]);poe(G[k]);k=Math.max(0,k-1)}else k++;
 const att=q.convs.filter(c=>!c.ok&&!c.rev&&AG(c.ag)).length;
 return `<section class="qr" aria-label="Nota de cada IAgente"><div class="qr-a"><p class="qr-n"><b class="num">${n1(med)}</b><span>de 10</span></p><p class="qr-t">Nota do escritório. Vem de ${nfmt(tot)} conversas avaliadas em 4 semanas.${pausa.length?` ${pausa.map(a=>`${a.pron==='ela'?'A':'O'} ${esc(a.name)}`).join(' e ')}, em pausa, não ${pausa.length>1?'entram':'entra'}.`:''}</p>${att?`<button type="button" class="btn s" data-act="ql-ver-att">${att===1?'Rever 1 conversa':`Rever ${att} conversas`}${ic('arrow-down','s')}</button>`:`<p class="qr-ok">${ic('circle-check','s')}Nenhuma conversa pede atenção.</p>`}</div>
 <div class="qr-r"><svg class="qr-g" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${T.map(z=>`<path d="M${z.x} 0L${z.p} 100"/>`).join('')}</svg><div class="qr-min" style="left:${pos(gate)}%"><span>Mínimo ${esc(q.gate)}</span></div><div class="qr-ps">${T.map(z=>`<button type="button" class="qr-p${z.v<gate?' baixo':''}${z.t?' teste':''}" style="left:${z.x}%" data-act="ql-ag" data-id="${z.a.id}" aria-label="${esc(z.a.name)}, ${n1(z.v)}${z.t?' nos testes':''}. Ver detalhes">${z.a.photo?`<img class="qr-f" src="${z.a.photo.replace('foto.webp','rosto.webp')}" alt="" width="${mob?40:48}" height="${mob?40:48}" decoding="async">`:face(z.a,mob?40:48)}<b class="num">${n1(z.v)}</b><span>${esc(z.a.name)}</span><span>${z.t?'nos testes':z.a.status==='pausado'?'em pausa':'&nbsp;'}</span></button>`).join('')}</div>
  <div class="qr-l" aria-hidden="true"><i style="width:${pos(gate)}%"></i>${T.map(z=>`<u style="left:${z.p}%"></u>`).join('')}</div><div class="qr-e" aria-hidden="true">${Array.from({length:10-lo+1},(_,i)=>`<span style="left:${i/(10-lo)*100}%">${lo+i}</span>`).join('')}</div></div></section>`;
}
function convRow(c){
 const a=AG(c.ag);if(!a)return '';
 return `<div class="ql-cv" role="button" tabindex="0" data-act="ql-conv" data-id="${c.id}" aria-label="Ver avaliação da conversa com ${esc(c.cli)}">
  <span class="st ${c.ok?'ok':'at'}" aria-hidden="true">${ic(c.ok?'circle-check':'circle-alert')}</span>
  <div><div class="who"><b style="font-weight:600">${esc(c.cli)}</b><span class="small">com</span>${face(a,20)}<span class="small">${esc(a.name)}</span>${c.ok?'':c.rev?`<span class="badge b-neu">${ic('check','s')}Revisada</span>`:`<span class="badge b-prec">${ic('circle-alert','s')}Pede atenção</span>`}</div>
  <div class="why">${esc(c.motivo)}</div></div>
  <div class="rt"><b class="num">${n1(c.nota)}</b><span>${esc(rel(c.ts))}</span></div>
 </div>`;
}
function seguroBlock(q,o){
 const sel=AG(q.sel)?q.sel:o.agents[0].id,a=AG(sel);
 const pick=`<div class="ql-pick" role="group" aria-label="Escolha o IAgente">${o.agents.map(x=>`<button type="button" class="chip" data-act="ql-sel" data-id="${x.id}" aria-pressed="${x.id===sel}">${face(x,20)}${esc(x.name)}</button>`).join('')}</div>`;
 const rows=q.seguro[sel];
 let head,list='';
 if(!rows){
  head=`<div class="ql-verdict"><span class="muted">${ic('hourglass')}</span><div><b>Ainda não calculado</b><p>${esc(agQ(q,sel).why||`${a.pron==='ela'?'A':'O'} ${a.name} ainda não teve conversas de teste.`)} A verificação roda sozinha depois de 10 conversas de teste.</p><div class="row" style="margin-top:10px"><button type="button" class="btn s sm" data-act="test" data-id="${a.id}">${ic('play','s')}Testar ${esc(a.name)}</button></div></div></div>`;
 }else{
  const no=rows.filter(r=>r[0]==='no').length,na=rows.filter(r=>r[0]==='na').length,ok=rows.length-no-na;
  const v=!no&&!na?['b-noar','circle-check',a.status==='rascunho'?'Sim, é seguro publicar':'Passou em tudo',`${a.pron==='ela'?'A':'O'} ${a.name} passou nas ${rows.length} verificações da última avaliação.`]
   :no?['b-prec','circle-alert',`Ainda não: falta${no>1?'m':''} ${no} ${no>1?'pontos':'ponto'}`,`${ok} de ${rows.length} verificações passaram.${na?` ${na} ainda não ${na>1?'foram testadas':'foi testada'}.`:''}`]
   :['b-rasc','hourglass','Quase',`${ok} de ${rows.length} verificações passaram. Falta testar ${na}.`];
  head=`<div class="ql-verdict"><span class="badge ${v[0]}" style="margin-top:1px">${ic(v[1],'s')}${v[0]==='b-noar'?'Seguro':v[0]==='b-prec'?'Ainda não':'Quase'}</span><div><b>${esc(v[2])}</b><p>${esc(v[3])}</p></div></div>`;
  list=rows.map(([s,t,act])=>`<div class="ql-ck"><span class="${s}" aria-hidden="true">${ic(s==='ok'?'circle-check':s==='no'?'circle-x':'circle-dot')}</span><div>${esc(t)}<small>${s==='ok'?'Passou':s==='no'?'Não passou':'Ainda não testado'}</small></div>${act==='fix'?`<button type="button" class="btn s sm" data-act="ql-fix" data-id="${a.id}" data-t="${esc(t)}">${ic('wand-sparkles','s')}Pedir à Iara para corrigir</button>`:act==='test'?`<button type="button" class="btn s sm" data-act="test" data-id="${a.id}">${ic('play','s')}Testar agora</button>`:'<span></span>'}</div>`).join('');
 }
 return pick+`<div class="list">${head}${list}</div>`;
}
function critBlock(q){
 const ed=can('editar'),E=st.editing&&st.editing.k==='ql-crit'?st.editing.id:null;
 return `<div class="list">${q.crit.map(c=>{
  if(E===c.id)return `<div class="ql-cr"><span class="switch"><input type="checkbox" ${c.on?'checked':''} disabled aria-label="Critério ligado"><span></span></span><form data-form="ql-crit" data-id="${c.id}"><label class="sr" for="ql-crit-in">Critério</label><input class="inp" id="ql-crit-in" value="${esc(c.t)}" placeholder="Exemplo: Ofereceu retirada na loja mais perto do cliente" autocomplete="off"><button class="btn p sm" type="submit">${ic('check','s')}Salvar</button><button class="btn g sm" type="button" data-act="ql-crit-x" data-id="${c.id}">Cancelar</button><span class="err hide" id="ql-crit-err" style="flex-basis:100%">${ic('circle-alert','s')}Escreva o critério em uma frase.</span></form><span></span></div>`;
  return `<div class="ql-cr ${c.on?'':'off'}"><label class="switch" data-tip="${ed?(c.on?'Conta na nota':'Não conta na nota'):esc(LOCK_EDIT)}"><input type="checkbox" ${c.on?'checked':''} ${ed?'':'disabled'} data-act-change="ql-crit-on" data-id="${c.id}" aria-label="${c.on?'Desligar':'Ligar'} o critério ${esc(c.t)}"><span></span></label><span class="tx">${esc(c.t)}</span>
   <span class="ac">${ed?`<button type="button" class="iconbtn" data-act="ql-crit-ed" data-id="${c.id}" aria-label="Editar critério" data-tip="Editar">${ic('pencil','s')}</button><button type="button" class="iconbtn" data-act="pop" data-pop="ql-critmenu" data-id="${c.id}" aria-label="Mais ações do critério" data-tip="Mais ações">${ic('ellipsis','s')}</button>`:`<span class="iconbtn" data-tip="${esc(LOCK_EDIT)}" aria-label="${esc(LOCK_EDIT)}" tabindex="0">${ic('lock','s')}</span>`}</span></div>`;
 }).join('')||`<div class="li"><span class="muted">Nenhum critério. Sem critérios, a nota não é calculada.</span></div>`}</div>`;
}
function advBlock(q,o){
 const has=!!q.adv,na=`<span class="vl na">Ainda não calculado</span>`,ed=can('editar');
 const M=[
  ['users-round','Concordância entre avaliadores',has?`<span class="vl num">${q.adv.conc}%</span>`:na,`Duas avaliações feitas separadamente sobre a mesma conversa dão a mesma nota ${has?q.adv.conc:'X'} vezes em 100. Acima de 70%, a nota é confiável.`],
  ['activity','Correlação com a opinião dos clientes',has?`<span class="vl num">${q.adv.corr}</span>`:na,'Mostra se a nota acompanha o que os clientes dizem quando avaliam o atendimento. Vai de 0 a 1; acima de 0,6, acompanha bem.'],
  ['shield-check','Portão de lançamento',`<label class="sr" for="ql-gate">Nota mínima para publicar</label><select class="inp" id="ql-gate" style="min-height:32px;padding:4px 8px;width:auto" data-act-change="ql-gate" ${ed?'':'disabled'} ${ed?'':`data-tip="${esc(LOCK_EDIT)}"`}>${['7,0','7,5','8,0','8,5'].map(v=>`<option ${v===q.gate?'selected':''}>${v}</option>`).join('')}</select>`,`A regra que um IAgente precisa cumprir para ir para o ar: nota mínima de ${esc(q.gate)} e nenhum ponto reprovado. É o que decide o “Seguro para publicar?”.${ed?'':` ${LOCK_EDIT}`}`],
  ['target','Erro médio da nota',has?`<span class="vl num">${q.adv.erro}</span>`:na,'Diferença média entre a nota da avaliação e a nota que uma pessoa da equipe deu às mesmas conversas.'],
  ['bookmark','Conversas de referência',has?`<span class="vl num">${q.adv.ref} conversas</span>`:na,'Conversas que a equipe revisou à mão. Servem de gabarito para conferir se a avaliação está acertando.'],
  ['calendar-clock','Resumo da qualidade','<span class="vl" style="font-size:14px">Todo dia às 8h</span>','A Iara manda um resumo para os donos e admins, no horário de Brasília.']
 ];
 const tech=has?`Última avaliação: ${fData(new Date(q.last))} às ${fHora(new Date(q.last))}\nConversas avaliadas: ${Object.values(q.ags).reduce((s,x)=>s+(x.n||0),0)}\nAvaliadores por conversa: 2\nCritérios ligados: ${q.crit.filter(c=>c.on).length} de ${q.crit.length}`:'Nenhuma avaliação rodou neste escritório ainda.';
 return `<div class="list ql-adv">${M.map(([i,l,v,x])=>`<div class="ql-am"><div class="lb">${ic(i,'s')}${l}</div><div>${v}</div><div class="ex">${x}</div></div>`).join('')}</div>
 <details class="ql-tech"><summary>${ic('scroll-text','s')}Ver registro técnico</summary><pre>${esc(tech)}</pre></details>
 <a class="ql-advbtn" href="#qualidade-tecnico" style="margin-top:14px;text-decoration:none">${ic('layout-dashboard','s')}<span><b>Painel técnico completo</b><br><span>As 13 abas do OS: carteira, desempenho, registros, segurança, escalonamentos e mais.</span></span><span class="chev">${ic('chevron-right')}</span></a>`;
}

/* ---------- página ---------- */
PAGES['qualidade']=()=>{
 const o=O(),q=Q();
 const run=can('editar')?`<button type="button" class="btn p" data-act="ql-rodar">${ic('play','s')}Rodar avaliação</button>`:lockBtn('Rodar avaliação',LOCK_EDIT,'s');
 const head=pageHead('shield-check','Qualidade','Como seus IAgentes estão atendendo, o que melhorar e quem já pode ir para o ar.',o.agents.length?run:'');
 if(!o.agents.length)return `<div class="ql">${head}${emptyState('shield-check','Ainda não há o que avaliar','A Qualidade lê as conversas dos seus IAgentes e dá uma nota de 0 a 10 para cada um, dizendo o que melhorar. Ela começa a funcionar quando você tiver o primeiro IAgente.',`<button type="button" class="btn p" data-act="ql-criar">${ic('sparkles','s')}Criar meu primeiro IAgente com a Iara</button>`)}</div>`;
 const f=q.filtro,cv=q.convs.filter(c=>AG(c.ag)),att=cv.filter(c=>!c.ok),good=cv.filter(c=>c.ok);
 const shown=f==='atencao'?att:f==='boas'?good:cv;
 const sum=q.last?`<div class="ql-sum">${ic('clock','s')}<span>Última avaliação ${esc(rel(q.last))}, em ${fData(new Date(q.last))} às ${fHora(new Date(q.last))}.</span></div>`:`<div class="ql-sum">${ic('clock','s')}<span>Nenhuma avaliação rodou ainda neste escritório.</span></div>`;
 return `<div class="ql">${head}${sum}${regua(q,o)}
 <div class="ql-sec"><div><h2>${ic('users','s')}Como seus IAgentes estão atendendo</h2><p>Nota de 0 a 10 pelas conversas das últimas 4 semanas. ${TQ()} em um IAgente para ver a nota por critério.</p></div></div>
 <div class="list">${o.agents.map(a=>agRow(a,q)).join('')}</div>

 <div class="ql-sec" id="ql-convs"><div><h2>${ic('messages-square','s')}Conversas avaliadas recentes</h2><p>As que pedem atenção aparecem primeiro.</p></div>
  ${cv.length?`<div class="chips" role="group" aria-label="Filtrar conversas">${[['todas','Todas',cv.length],['atencao','Pedem atenção',att.length],['boas','Boas',good.length]].map(([k,l,n])=>`<button type="button" class="chip" data-act="ql-filtro" data-v="${k}" aria-pressed="${f===k}">${l} <span class="tiny num">${n}</span></button>`).join('')}</div>`:''}</div>
 ${cv.length?`<div class="list">${shown.sort((a,b)=>(a.ok-b.ok)||(b.ts-a.ts)).map(convRow).join('')||`<div class="li"><span class="muted">Nenhuma conversa neste filtro.</span></div>`}</div>`
  :emptyState('messages-square','Nenhuma conversa avaliada ainda','Assim que seus IAgentes conversarem com clientes, as conversas avaliadas aparecem aqui com a nota e o motivo.','')}

 <div class="ql-sec" id="ql-seguro"><div><h2>${ic('badge-check','s')}Seguro para publicar?</h2><p>A lista que a Qualidade confere antes de um IAgente atender clientes de verdade.</p></div></div>
 ${seguroBlock(q,o)}

 <div class="ql-sec" id="ql-crit"><div><h2>${ic('list-checks','s')}O que conta na nota</h2><p>Critérios escritos em frases. A avaliação confere cada um em toda conversa.</p></div>
  ${can('editar')?`<button type="button" class="btn s sm" data-act="ql-crit-add">${ic('plus','s')}Adicionar critério</button>`:lockBtn('Adicionar critério',LOCK_EDIT,'s sm')}</div>
 ${critBlock(q)}

 <button type="button" class="ql-advbtn" data-act="ql-adv" aria-expanded="${!!q.advOpen}" aria-controls="ql-advbox">${ic('sliders-horizontal','s')}<span><b>Avançado</b><br><span>Os números técnicos da avaliação, explicados em uma linha cada.</span></span><span class="chev">${ic('chevron-down')}</span></button>
 <div id="ql-advbox" class="${q.advOpen?'':'hide'}">${advBlock(q,o)}</div>
 </div>`;
};
TITLES['qualidade']='Qualidade';
window.QLX={Q,agQ,n1,com};

/* ---------- gavetas ---------- */
DRAWERS['ql-ag']=d=>{
 const a=AG(d.id);if(!a)return null;const q=Q(),x=agQ(q,a.id);
 const val=x.nota!=null?x.nota:x.teste;
 const crit=q.crit.filter(c=>c.on).map(c=>{const v=x.crit?x.crit[c.id]:null;return `<div class="ql-cl"><span>${esc(c.t)}</span>${v==null?`<span class="tiny" style="grid-column:2/4">Não se aplica</span>`:`<b class="num">${n1(v)}</b><div class="ql-bar ${tone(v)}"><i style="width:${v*10}%"></i></div>`}</div>`}).join('');
 const cv=q.convs.filter(c=>c.ag===a.id);
 return {t:`Qualidade ${a.pron==='ela'?'da':'do'} ${a.name}`,icon:'shield-check',b:`<div class="ql-dw">
  <div class="ql-big">${faceSt(a,52)}<div><div class="v num">${val==null?'<span style="font-size:16px;font-weight:500;color:var(--t2)">Ainda não calculado</span>':`${n1(val)}<i> /10${x.nota==null?' nos testes':''}</i>`}</div><div class="small" style="margin-top:6px">${x.n?`${x.n} ${esc(x.src||'conversas')}`:esc(x.why||'')}${x.nota==null&&x.teste!=null?`. ${esc(porque(a,x))}`:''}</div>${x.nota!=null?`<div style="margin-top:4px">${trend(x)}</div>`:''}</div></div>
  ${x.melhorar?`<h3>O que melhorar</h3><p>${esc(x.melhorar)}</p><div class="row" style="margin-top:10px"><button type="button" class="btn s sm" data-act="ql-fix" data-id="${a.id}" data-t="${esc(x.melhorar)}">${ic('wand-sparkles','s')}Pedir à Iara para ajustar</button></div>`:''}
  ${x.crit?`<h3>Nota por critério</h3><div>${crit}</div>`:''}
  <h3>Conversas avaliadas</h3>${cv.length?`<div class="list">${cv.map(convRow).join('')}</div>`:`<p class="small">Nenhuma conversa ${a.pron==='ela'?'dela':'dele'} foi avaliada ainda.</p>`}
 </div>`,f:`<a class="btn g" href="#agente-${a.id}">${ic('external-link','s')}Abrir a página ${a.pron==='ela'?'da':'do'} ${esc(a.name)}</a>${can('editar')?`<button type="button" class="btn s" data-act="ql-rodar" data-id="${a.id}">${ic('play','s')}Rodar avaliação</button>`:lockBtn('Rodar avaliação',LOCK_EDIT,'s')}`};
};
DRAWERS['ql-conv']=d=>{
 const q=Q(),c=q.convs.find(x=>x.id===d.id);if(!c)return null;const a=AG(c.ag);if(!a)return null;
 const crits=q.crit.filter(x=>x.on);
 return {t:`Conversa com ${c.cli}`,icon:'message-square',b:`<div class="ql-dw">
  <div class="ql-big"><div class="v num">${n1(c.nota)}<i> /10</i></div><div><span class="badge ${c.ok?'b-noar':'b-prec'}">${ic(c.ok?'circle-check':'circle-alert','s')}${c.ok?'Boa':'Pede atenção'}</span><div class="small" style="margin-top:4px">${esc(a.name)} · ${fData(new Date(c.ts))} às ${fHora(new Date(c.ts))}</div></div></div>
  <h3>Por que essa nota</h3><p>${esc(c.motivo)}</p>
  <h3>Trecho da conversa</h3><div class="ql-msg">${c.msgs.map(([w,t])=>`<div class="m ${w==='c'?'c':''}"><span>${w==='c'?esc(c.cli):esc(a.name)}</span>${esc(t)}</div>`).join('')}</div>
  <h3>Critérios</h3><div>${crits.map(x=>{const bad=c.bad.includes(x.id);return `<div class="ql-cl" style="grid-template-columns:20px minmax(0,1fr)"><span style="color:${bad?'var(--danger-ink)':'var(--brand-ink)'}">${ic(bad?'circle-x':'circle-check','s')}</span><span>${esc(x.t)}<span class="sr">${bad?': não cumpriu':': cumpriu'}</span></span></div>`}).join('')}</div>
  ${c.fb?`<p class="small" style="margin-top:16px">${ic('check','s')} Você ${c.fb==='sim'?'concordou':'discordou'} desta nota. Isso entra na próxima calibragem.</p>`:''}
 </div>`,f:`<a class="btn g" href="#conversas">${ic('external-link','s')}Abrir em Conversas</a><button type="button" class="btn s" data-act="ql-fb" data-id="${c.id}" data-v="nao">${ic('thumbs-down','s')}Discordo da nota</button><button type="button" class="btn s" data-act="ql-fb" data-id="${c.id}" data-v="sim">${ic('thumbs-up','s')}Concordo</button>`};
};

/* ---------- rodar avaliação (gasta crédito: sempre confirma antes) ---------- */
const COST=2;
const elig=q=>O().agents.filter(a=>{const x=agQ(q,a.id);return x.n>0});
MODALS['ql-rodar']=m=>{
 const q=Q(),o=O(),list=elig(q),sel=m.sel||[];
 const left=o.credits.limit-o.credits.used,tot=list.filter(a=>sel.includes(a.id)).reduce((s,a)=>s+agQ(q,a.id).n*COST,0);
 return {t:'Rodar avaliação',b:`<p>A avaliação relê as conversas das últimas 4 semanas e recalcula a nota. Cada conversa usa ${COST} créditos.</p>
  ${list.length?`<div role="group" aria-label="IAgentes para avaliar">${list.map(a=>{const x=agQ(q,a.id);return `<label class="ql-pk"><input type="checkbox" data-act-change="ql-pick" value="${a.id}" ${sel.includes(a.id)?'checked':''}>${face(a,28)}<span><b style="font-weight:500">${esc(a.name)}</b><span class="small"> · ${x.n} ${esc(x.src||'conversas')}</span></span><span class="c num">${nfmt(x.n*COST)} créditos</span></label>`}).join('')}</div>
  <div class="ql-tot" id="ql-tot"><span>Total desta avaliação</span><b class="num">${nfmt(tot)} créditos</b></div>
  <p class="small" style="margin-top:8px">Você tem ${nfmt(left)} créditos sobrando neste mês.</p>
  <p class="err hide" id="ql-pick-err" style="margin-top:8px">${ic('circle-alert','s')}Escolha pelo menos um IAgente.</p>`
  :`<div class="consq">Nenhum IAgente tem conversas para avaliar ainda. Faça um teste primeiro.</div>`}`,
  f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button>${list.length?`<button type="button" class="btn p" data-act="ql-go" id="ql-go">${ic('play','s')}<span id="ql-go-t">Rodar · ${nfmt(tot)} créditos</span></button>`:''}`};
};
function runEval(ids){
 const q=Q(),o=O();let cost=0;
 ids.forEach(id=>{q.running[id]=1;cost+=agQ(q,id).n*COST});
 o.credits.used=Math.min(o.credits.limit,o.credits.used+cost);
 st.modal=null;st.drawer=null;render();
 toast(`Avaliação começou: ${ids.length} ${ids.length>1?'IAgentes':'IAgente'}, ${nfmt(cost)} créditos`);
 const off=o.id;
 setTimeout(()=>{
  const qq=st.m[off+':qualidade'];if(!qq)return;
  ids.forEach(id=>{delete qq.running[id];const x=qq.ags[id];if(x){if(x.nota!=null){const nv=Math.min(10,Math.round((x.nota+.1)*10)/10);x.delta=Math.round((x.delta||0)*10+1)/10;x.nota=nv}/* nos testes, sem nada novo para avaliar, a nota fica igual */}});
  qq.last=Date.now();
  if(st.office===off){render();toast('Avaliação pronta. As notas foram atualizadas.')}
 },1600);
}

/* ---------- popovers ---------- */
POPS['ql-agmenu']=p=>{const a=AG(p.id);if(!a)return '';const x=agQ(Q(),a.id);
 return `<button class="pi" data-act="ql-ag" data-id="${a.id}">${ic('gauge')}Ver nota por critério</button>
 ${can('editar')?`<button class="pi" data-act="ql-rodar" data-id="${a.id}" ${x.n?'':'disabled'}>${ic('play')}<span>Rodar avaliação só ${a.pron==='ela'?'dela':'dele'}<span class="sub">${x.n?`${nfmt(x.n*COST)} créditos. Confirma antes.`:'Ainda não tem conversas para avaliar.'}</span></span></button>`:`<button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Rodar avaliação<span class="sub">${LOCK_EDIT}</span></span></button>`}
 <button class="pi" data-act="ql-seeconv" data-id="${a.id}">${ic('messages-square')}Ver conversas avaliadas</button>
 <hr><a class="pi" href="#agente-${a.id}" data-act="closepop">${ic('external-link')}Abrir a página ${a.pron==='ela'?'da':'do'} ${esc(a.name)}</a>`};
POPS['ql-critmenu']=p=>`<button class="pi" data-act="ql-crit-ed" data-id="${p.id}">${ic('pencil')}Editar frase</button><hr><button class="pi danger" data-act="ql-crit-del" data-id="${p.id}">${ic('trash-2')}Excluir critério</button>`;

/* ---------- ações ---------- */
const pickedIds=()=>[...document.querySelectorAll('input[data-act-change="ql-pick"]:checked')].map(i=>i.value);
Object.assign(A,{
 'ql-ver-att'(){Q().filtro='atencao';render();jump('ql-convs')},
 'ql-ag'(el){openDrawer({k:'ql-ag',id:el.dataset.id})},
 'ql-conv'(el){openDrawer({k:'ql-conv',id:el.dataset.id})},
 'ql-filtro'(el){Q().filtro=el.dataset.v;render()},
 'ql-sel'(el){Q().sel=el.dataset.id;render()},
 'ql-seeconv'(el){const q=Q();q.filtro='todas';st.pop=null;st.drawer=null;render();jump('ql-convs');const a=AG(el.dataset.id);const n=q.convs.filter(c=>c.ag===a.id).length;toast(n?`${n} ${n>1?'conversas avaliadas':'conversa avaliada'} ${a.pron==='ela'?'da':'do'} ${a.name} na lista`:`${a.name} ainda não tem conversas avaliadas`)},
 'ql-rodar'(el){if(!can('editar')){toast(LOCK_EDIT);return}const q=Q(),id=el.dataset.id;const list=elig(q).map(a=>a.id);st.drawer=null;openModal({k:'ql-rodar',sel:id&&list.includes(id)?[id]:list})},
 'ql-go'(){const ids=pickedIds();if(!ids.length){const e=document.getElementById('ql-pick-err');if(e)e.classList.remove('hide');document.querySelector('input[data-act-change="ql-pick"]')?.focus();return}runEval(ids)},
 'ql-fix'(el){const a=AG(el.dataset.id);st.drawer=null;openIara(`Na avaliação de qualidade ${a.pron==='ela'?'da':'do'} ${a.name}, apareceu isto: “${el.dataset.t}” Ajuste as instruções ${dela(a)} para corrigir e me mostre o antes e o depois.`,{k:'ql',id:a.id})},
 'ql-fb'(el){const c=Q().convs.find(x=>x.id===el.dataset.id);if(!c)return;const prev=[c.fb,c.rev];c.fb=el.dataset.v;c.rev=true;render();toast(c.fb==='sim'?'Anotado: você concorda com a nota':'Anotado: você discorda. A próxima calibragem considera isso.',()=>{c.fb=prev[0];c.rev=prev[1]})},
 'ql-adv'(){const q=Q();q.advOpen=!q.advOpen;render()},
 'ql-criar'(){openIara('Quero criar meu primeiro IAgente. Ele vai atender clientes no WhatsApp e responder dúvidas sobre ',{k:'ql-novo'})},
 'ql-crit-add'(){const q=Q(),id='c'+Date.now().toString(36);q.crit.push({id,t:'',on:true,novo:true});st.editing={k:'ql-crit',id};render();focusSoon('#ql-crit-in')},
 'ql-crit-ed'(el){st.pop=null;st.editing={k:'ql-crit',id:el.dataset.id};render();focusSoon('#ql-crit-in',true)},
 'ql-crit-x'(el){const q=Q(),c=q.crit.find(x=>x.id===el.dataset.id);if(c&&c.novo&&!c.t)q.crit=q.crit.filter(x=>x!==c);st.editing=null;render()},
 'ql-crit-del'(el){const q=Q(),c=q.crit.find(x=>x.id===el.dataset.id);if(!c)return;st.pop=null;
  confirmBox({t:'Excluir critério?',body:`<b>“${esc(c.t)}”</b> deixa de contar na nota a partir da próxima avaliação. As notas já calculadas não mudam.`,ok:'Excluir critério',danger:1},()=>{const i=q.crit.indexOf(c);q.crit.splice(i,1);toast('Critério excluído',()=>{q.crit.splice(i,0,c)})})}
});
Object.assign(CHANGES,{
 'ql-crit-on'(el){const c=Q().crit.find(x=>x.id===el.dataset.id);if(!c)return;c.on=el.checked;render();toast(c.on?'Critério ligado: conta na próxima avaliação':'Critério desligado: não conta mais na nota',()=>{c.on=!c.on})},
 'ql-gate'(el){const q=Q(),prev=q.gate;q.gate=el.value;render();toast(`Portão de lançamento: nota mínima ${q.gate}`,()=>{q.gate=prev})},
 'ql-pick'(){const q=Q(),ids=pickedIds(),tot=O().agents.filter(a=>ids.includes(a.id)).reduce((s,a)=>s+agQ(q,a.id).n*COST,0);
  if(st.modal)st.modal.sel=ids;
  const t=document.querySelector('#ql-tot b');if(t)t.textContent=nfmt(tot)+' créditos';const g=document.getElementById('ql-go-t');if(g)g.textContent=`Rodar · ${nfmt(tot)} créditos`;
  if(ids.length)document.getElementById('ql-pick-err')?.classList.add('hide')}
});
Object.assign(FORMS,{
 'ql-crit'(form){const q=Q(),c=q.crit.find(x=>x.id===form.dataset.id),inp=form.querySelector('input'),v=inp.value.trim();
  if(!v){inp.classList.add('bad');document.getElementById('ql-crit-err')?.classList.remove('hide');inp.focus();return}
  const prev=c.t,was=c.novo;c.t=v;delete c.novo;st.editing=null;render();
  toast(was?'Critério adicionado. Conta na próxima avaliação.':'Critério salvo',was?()=>{q.crit=q.crit.filter(x=>x!==c)}:()=>{c.t=prev})}
});

SEARCH.push(()=>[['qualidade','Qualidade › Seguro para publicar?','badge-check','Qualidade'],['qualidade','Qualidade › O que conta na nota','list-checks','Qualidade']]);
IARA_RULES.push((t,ctx,base)=>{
 if(ctx&&ctx.k==='ql'){const a=AG(ctx.id);return {...base,t:`Combinado. Vou propor a mudança nas instruções ${a?(a.pron==='ela'?'da ':'do ')+a.name:''} e te mostro aqui o antes e o depois. Nada muda até você aprovar, e depois dá para desfazer.`}}
 if(ctx&&ctx.k==='ql-novo')return {...base,t:'Ótimo começo. Me conte o nome do seu negócio e o que os clientes mais perguntam, que eu monto uma proposta de IAgente para você revisar antes de ir para o ar.'};
 return null;
});
}
