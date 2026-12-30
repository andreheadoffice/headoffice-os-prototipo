/* Configurações › Plano e créditos: seu plano em destaque, planos com o que cada um faz na prática, mensal ou anual, e a comparação completa.
   Referência: o modal "Créditos e plano" do OS atual (cartões com preço, créditos, botão e "Inclui"), com mais destaque visual. Preços fictícios. */
{
const PL=[
 {k:'Essencial',ic:'sprout',c:'#4FD1AE',tag:'Para começar com um IAgente bem treinado.',m:490,cr:'20.000',fit:'Até 3 IAgentes e 5 pessoas',
  inc:['Até 3 IAgentes no WhatsApp e no site','5 pessoas na equipe','Iara como gerente do escritório','Base de dados com 3 tabelas','Relatório semanal por e-mail'],val:['~40 horas da equipe por mês','~3.000 conversas por mês']},
 {k:'Negócio',ic:'rocket',c:'#2DDD00',tag:'Um time completo de IAgentes em todos os canais.',m:1490,cr:'80.000',fit:'Até 15 IAgentes e 10 pessoas',pop:1,
  inc:['Tudo do Essencial, mais:','Até 15 IAgentes em times','WhatsApp, Instagram, site, e-mail e ligações','CRM, Apps do time e Marketing','Metas e leitura do negócio pela Iara','Suporte em até 4 horas'],val:['~160 horas da equipe por mês','~12.000 conversas e 25 mil contatos no CRM','Substitui R$ 2 a 4 mil por mês em ferramentas soltas']},
 {k:'Rede',ic:'network',c:'#C4A5FB',tag:'Várias unidades, regras da marca e time dedicado.',m:0,cr:'Sob medida',fit:'Unidades e IAgentes sem limite',
  inc:['Tudo do Negócio, mais:','Várias unidades com dados separados','Papéis e regras por unidade','Integrações sob medida e SSO','Gerente de sucesso dedicado'],val:['Preço do crédito por volume','Implantação e migração junto com o seu time']}];
const ROWS=[['IAgentes','3','15','Sem limite'],['Pessoas na equipe','5','10','Sem limite'],['Créditos por mês','20.000','80.000','Sob medida'],['Canais','WhatsApp e site','Todos','Todos'],['CRM e Apps do time',0,1,1],['Metas e leitura do negócio',0,1,1],['Várias unidades',0,0,1],['Suporte','E-mail','Em até 4 h','Dedicado']];
const brl=v=>'R$ '+v.toLocaleString('pt-BR');
const P=()=>{const s=store('config',()=>({}));if(!s.per)s.per='mes';return s};
window.planosHtml=function(o,dono){const s=P(),ano=s.per==='ano',cur=PL.find(p=>p.k===o.plan)||PL[1],left=o.credits.limit-o.credits.used,pct=Math.round(o.credits.used/o.credits.limit*100),days=Math.max(1,Math.round(left/(o.credits.used/20)));
 const price=p=>p.m?`<div class="pl-pr"><span class="pl-v num">${brl(ano?Math.round(p.m*10/12):p.m)}</span><span class="pl-u">/mês</span></div><p class="pl-pn">${ano?`${brl(p.m*10)} por ano · 2 meses grátis`:'Cobrado todo mês'}</p>`:`<div class="pl-pr"><span class="pl-v">Sob consulta</span></div><p class="pl-pn">Proposta para o tamanho da sua rede</p>`;
 const cta=p=>o.plan===p.k?`<button class="btn s pl-cta" disabled>${ic('check','s')}Seu plano atual</button>`:!dono?lockBtn(p.m?'Mudar para '+p.k:'Falar com vendas',`Só o dono (${o.owner}) pode mudar o plano.`,'s'):p.m?`<button class="btn ${p.pop?'p':'s'} pl-cta" data-act="pl-change" data-k="${p.k}">${PL.indexOf(p)>PL.indexOf(cur)?'Subir para':'Mudar para'} ${p.k}${ic('arrow-right','s')}</button>`:`<button class="btn s pl-cta" data-act="pl-sales">${ic('message-circle','s')}Falar com vendas</button>`;
 return `<section class="cf-sec pl-w"><div class="pl-hero" style="--c:${cur.c}">
  <div class="pl-hl"><span class="pl-ic" aria-hidden="true">${ic(cur.ic)}</span><div><span class="pl-k">Seu plano</span><h2>${esc(o.plan)}</h2><p>${esc(cur.fit)} · renova em ${fData(plusDays(10))}</p></div></div>
  <div class="pl-hc"><div class="pl-ring" style="--p:${100-pct}" role="img" aria-label="${100-pct}% dos créditos sobrando"><span class="num">${100-pct}%</span><small>sobrando</small></div>
  <div class="pl-hn"><b class="num">${nfmt(left)}</b><span>créditos sobrando de ${nfmt(o.credits.limit)}</span><span class="pl-pace ${days<10?'warn':''}">${ic(days<10?'triangle-alert':'trending-up','s')}${days<10?`No ritmo de hoje, acaba em ${fData(plusDays(days))}, antes da renovação`:'No ritmo de hoje, dá até a renovação com folga'}</span></div>
  <div class="pl-ha">${dono?`<button class="btn p" data-act="pl-extra">${ic('zap','s')}Comprar créditos extras</button><button class="btn g" data-act="soon">${ic('external-link','s')}Gerenciar assinatura</button>`:lockBtn('Comprar créditos extras',`Só o dono (${o.owner}) pode comprar créditos.`,'s')}</div></div></div>
 <div class="pl-head"><div><h2>Planos</h2><p>Preços em reais. Troque quando quiser, sem multa.</p></div>
  <div class="pl-per" role="radiogroup" aria-label="Forma de pagamento"><button role="radio" aria-checked="${!ano}" class="${ano?'':'on'}" data-act="pl-per" data-v="mes">Mensal</button><button role="radio" aria-checked="${ano}" class="${ano?'on':''}" data-act="pl-per" data-v="ano">Anual<span class="pl-save">2 meses grátis</span></button><i class="pl-thumb" aria-hidden="true"></i></div></div>
 <div class="pl-cards">${PL.map(p=>`<article class="pl-card ${p.pop?'pop':''} ${o.plan===p.k?'cur':''}" style="--c:${p.c}">
  ${p.pop?`<span class="pl-flag">${ic('sparkles','s')}Mais escolhido</span>`:''}
  <header><span class="pl-ic sm" aria-hidden="true">${ic(p.ic)}</span><h3>${p.k}</h3>${o.plan===p.k?`<span class="badge b-noar">${ic('check','s')}Seu plano</span>`:''}</header>
  <p class="pl-tag">${p.tag}</p>${price(p)}
  <div class="pl-cr">${ic('zap','s')}<b class="num">${o.plan===p.k?nfmt(o.credits.limit):p.cr}</b> ${p.m?'créditos por mês':'créditos'}</div>
  ${cta(p)}
  <ul class="pl-inc">${p.inc.map((x,i)=>i===0&&/mais:$/.test(x)?`<li class="hd">${x}</li>`:`<li>${ic('check','s')}<span>${x}</span></li>`).join('')}</ul>
  <div class="pl-val"><span>${ic('gauge','s')}Na prática</span>${p.val.map(v=>`<p>${v}</p>`).join('')}</div></article>`).join('')}</div>
 <details class="pl-cmp"><summary>${ic('list-checks','s')}Comparar todos os recursos${ic('chevron-down','s')}</summary><div class="tblwrap"><table class="tbl"><thead><tr><th>Recurso</th>${PL.map(p=>`<th style="--c:${p.c}"><span class="pl-dot"></span>${p.k}</th>`).join('')}</tr></thead><tbody>${ROWS.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td>${v===1?`<span class="pl-y">${ic('check','s')}<span class="sr">Sim</span></span>`:v===0?`<span class="pl-n" aria-label="Não">—</span>`:esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
 <form class="pl-cp" data-form="cf-coupon"><span>${ic('ticket','s')}<b>Tem um cupom?</b> Ele vale para a próxima fatura.</span><label class="sr" for="cf-cp">Cupom</label><input class="inp" id="cf-cp" placeholder="Código do cupom"><button class="btn s" type="submit">Aplicar</button></form></section>`};
Object.assign(A,{
 'pl-per'(el){const s=P();if(s.per===el.dataset.v)return;s.per=el.dataset.v;render();toast(s.per==='ano'?'Preços no plano anual: você paga 10 meses e usa 12.':'Preços no plano mensal.')},
 'pl-change'(el){const k=el.dataset.k,p=PL.find(x=>x.k===k),o=O(),ano=P().per==='ano';confirmBox({t:`Mudar para o plano ${k}?`,body:`O novo valor é ${brl(ano?p.m*10:p.m)} ${ano?'por ano':'por mês'}. Os créditos passam a ${p.cr} por mês a partir de hoje, e a diferença deste mês entra na próxima fatura.`,ok:'Mudar plano'},()=>{const old=o.plan;o.plan=k;o.credits.limit=+p.cr.replace(/\D/g,'');render();toast(`Plano ${k} ativo`,()=>{o.plan=old;o.credits.limit=+PL.find(x=>x.k===old).cr.replace(/\D/g,'')||o.credits.limit;render()})})},
 'pl-sales'(){openIara('Quero falar com vendas sobre o plano Rede para ',{page:'Plano e créditos'})},
 'pl-extra'(){confirmBox({t:'Comprar 10.000 créditos extras?',body:'Custa R$ 390 e entra na próxima fatura. Os créditos extras valem até o fim do mês que vem.',ok:'Comprar'},()=>{const o=O();o.credits.limit+=10000;render();toast('10.000 créditos adicionados',()=>{o.credits.limit-=10000;render()})})}
});
}
