/* Configurações › Plano e créditos. Uma superfície só, dividida por linhas: seu consumo, quanto você atende e os três planos lado a lado.
   Cada plano mostra a equipe que ele dá: os rostos dos IAgentes. O controle de conversas aponta o plano que cabe.
   Referência: o modal "Créditos e plano" do OS atual (tudo o que ele tem continua aqui). Preços fictícios. */
{
const TX={quanto:'Quantas conversas por mês?',serve:'Serve para você',seu:'Seu plano',mensal:'Mensal',anual:'Anual',economia:'2 meses grátis',
 comparar:'Comparar tudo',cupom:'Tem um cupom?'};
const PL=[
 {k:'Essencial',tag:'Para começar com poucos IAgentes, bem treinados.',m:490,cr:'20.000',max:3000,gente:3,time:'3 IAgentes',
  inc:['WhatsApp e chat do site','5 pessoas na equipe','Iara como gerente do escritório','Base de dados com 3 tabelas','Relatório semanal por e-mail'],val:'Cerca de 40 horas da equipe por mês'},
 {k:'Negócio',tag:'Um time completo, em todos os canais.',m:1490,cr:'80.000',max:12000,gente:15,time:'15 IAgentes',pop:1,
  inc:['WhatsApp, Instagram, site, e-mail e telefone','10 pessoas na equipe','CRM, Apps do time e Marketing','Metas e leitura do negócio pela Iara','Suporte em até 4 horas'],val:'Cerca de 160 horas da equipe por mês'},
 {k:'Rede',tag:'Várias unidades, com as regras da marca.',m:0,cr:'Sob medida',max:1e9,gente:0,time:'IAgentes sem limite',
  inc:['Dados separados por unidade','Papéis e regras por unidade','Integrações sob medida e SSO','Gerente de sucesso dedicado','Implantação junto com o seu time'],val:'Preço do crédito por volume'}];
const ROWS=[['IAgentes','3','15','Sem limite'],['Pessoas na equipe','5','10','Sem limite'],['Créditos por mês','20.000','80.000','Sob medida'],['Conversas por mês, em média','3.000','12.000','Sem limite'],['Contatos no CRM','—','25 mil','Sem limite'],['Canais','WhatsApp e site','Todos','Todos'],['CRM e Apps do time',0,1,1],['Metas e leitura do negócio',0,1,1],['Várias unidades',0,0,1],['Suporte','E-mail','Em até 4 h','Dedicado']];
const QT=['rita','bento','luna','gui','clara','otto','iris','davi','mel','teo'];
const rosto=(k,s)=>`<img src="img/iagentes/${k}/rosto.webp" alt="" width="${s}" height="${s}" loading="lazy" decoding="async">`;
/* quem vem no plano: 3 rostos, 10 e mais 5, ou três unidades com o próprio time */
const TIME={Essencial:()=>`<div class="pl-tm t3">${QT.slice(0,3).map(k=>rosto(k,72)).join('')}</div>`,
 'Negócio':()=>`<div class="pl-tm t15">${QT.slice(0,5).map(k=>rosto(k,46)).join('')}<br>${QT.slice(5).map(k=>rosto(k,46)).join('')}<span>+5</span></div>`,
 Rede:()=>`<div class="pl-tm un">${[[0,1,2],[3,4,5],[6,7,8]].map((L,i)=>`<div><span>${L.map(j=>rosto(QT[j],34)).join('')}</span><small>Unidade ${i+1}</small></div>`).join('')}</div>`};
const brl=v=>'R$ '+v.toLocaleString('pt-BR');
const PASSO=[300,500,1000,1500,2000,3000,4000,6000,8000,10000,12000,16000,20000,30000];
const P=()=>{const s=store('config',()=>({}));if(!s.per)s.per='mes';return s};
const serve=n=>PL.find(p=>n<=p.max)||PL[2];
const conta=(p,n,ano)=>{if(!p.m)return 'O valor por conversa cai com o volume.';const v=(ano?p.m*10/12:p.m)/n;return `Sai a ${v<1?'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):money(v)} por conversa.`};
const ini=o=>{const s=P();if(s.conv==null)s.conv=o.id==='sabor'?6:o.plan==='Negócio'?6:3;return s.conv};
window.planosHtml=function(o,dono){const s=P(),ano=s.per==='ano',cur=PL.find(p=>p.k===o.plan)||PL[1],usado=o.credits.used,left=Math.max(0,o.credits.limit-usado),pct=Math.min(100,Math.round(usado/o.credits.limit*100)),days=usado?Math.max(1,Math.round(left/(usado/20))):99,curto=days<10,n=PASSO[ini(o)],alvo=serve(n);
 const preco=p=>p.m?`<p class="pl-pr"><b class="num">${brl(ano?Math.round(p.m*10/12):p.m)}</b><span>/mês</span></p><p class="pl-pn">${ano?`${brl(p.m*10)} por ano`:'Sem multa para trocar'}</p>`:`<p class="pl-pr"><b>Sob consulta</b></p><p class="pl-pn">Proposta do tamanho da sua rede</p>`;
 const cta=p=>o.plan===p.k?`<button type="button" class="btn s pl-cta" disabled>${ic('check','s')}${TX.seu}</button>`:!dono?lockBtn(p.m?'Mudar para '+p.k:'Falar com vendas',`Só o dono (${o.owner}) pode mudar o plano.`,'s'):p.m?`<button type="button" class="btn ${PL.indexOf(p)>PL.indexOf(cur)?'p':'s'} pl-cta" data-act="pl-change" data-k="${p.k}">${PL.indexOf(p)>PL.indexOf(cur)?'Subir para':'Mudar para'} ${p.k}</button>`:`<button type="button" class="btn s pl-cta" data-act="pl-sales">Falar com vendas</button>`;
 return `<section class="plx">
 <div class="pl-uso"><div class="pl-u1"><h2>Plano ${esc(o.plan)}</h2><p>Renova em ${fData(plusDays(10))}</p></div>
  <div class="pl-u2"><p><b class="num">${nfmt(left)}</b> créditos sobrando de ${nfmt(o.credits.limit)}</p><div class="pl-barra" role="img" aria-label="${100-pct}% dos créditos sobrando"><i style="width:${Math.max(1,100-pct)}%" class="${curto?'curto':''}"></i></div><p class="pl-rit${curto?' av':''}">${curto?`${ic('triangle-alert','s')}No ritmo de hoje, acaba em ${fData(plusDays(days))}, antes de renovar.`:'No ritmo de hoje, dá até renovar.'}</p></div>
  <div class="pl-u3">${dono?`<button type="button" class="btn ${curto?'p':'s'}" data-act="pl-extra">Comprar créditos</button><button type="button" class="btn g" data-act="pl-assina">Assinatura</button>`:lockBtn('Comprar créditos',`Só o dono (${o.owner}) pode comprar créditos.`,'s')}</div></div>
 <div class="pl-q"><div class="pl-q1"><label for="pl-n">${TX.quanto}</label><output class="num" id="pl-no" for="pl-n">${nfmt(n)}${ini(o)===PASSO.length-1?' ou mais':''}</output><input type="range" id="pl-n" min="0" max="${PASSO.length-1}" step="1" value="${ini(o)}" style="--v:${ini(o)/(PASSO.length-1)*100}%" data-act-input="pl-n" aria-valuetext="${nfmt(n)} conversas"></div>
  <p class="pl-qr" id="pl-qr" aria-live="polite"><b>${alvo.k}</b> ${TX.serve.toLowerCase()}.<br>${conta(alvo,n,ano)}</p></div>
 <div class="pl-3"><div class="pl-per" role="radiogroup" aria-label="Forma de pagamento">${[['mes',TX.mensal],['ano',TX.anual]].map(([v,l])=>`<button type="button" role="radio" aria-checked="${s.per===v}" data-act="pl-per" data-v="${v}">${l}${v==='ano'?`<span>${TX.economia}</span>`:''}</button>`).join('')}</div>
  <div class="pl-cols">${PL.map(p=>`<article class="pl-c${alvo===p?' serve':''}${o.plan===p.k?' seu':''}" data-plk="${p.k}" aria-label="Plano ${p.k}">
   <p class="pl-fl"><span class="a">${ic('check','s')}${TX.serve}</span>${p.pop?`<span class="b">Mais escolhido</span>`:''}</p>
   ${TIME[p.k]()}<h3>${p.k}</h3><p class="pl-tag">${p.tag}</p>${preco(p)}${cta(p)}
   <ul><li class="f"><b>${p.time}</b></li><li class="f"><b class="num">${p.m?p.cr+' créditos por mês':'Créditos sob medida'}</b></li>${p.inc.map(x=>`<li>${x}</li>`).join('')}</ul><p class="pl-val">${p.val}</p></article>`).join('')}</div></div>
 <details class="pl-cmp"><summary>${TX.comparar}${ic('chevron-down','s')}</summary><div class="tblwrap"><table class="tbl"><thead><tr><th>Recurso</th>${PL.map(p=>`<th>${p.k}</th>`).join('')}</tr></thead><tbody>${ROWS.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td>${v===1?`${ic('check','s')}<span class="sr">Sim</span>`:v===0||v==='—'?`<span class="pl-nao">Não</span>`:esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
 <form class="pl-cp" data-form="cf-coupon"><label for="cf-cp">${TX.cupom}</label><input class="inp" id="cf-cp" placeholder="Código" autocomplete="off"><button class="btn s" type="submit">Aplicar</button></form></section>`};
/* arrastar muda só o texto e a marca do plano: a tela não é redesenhada */
INPUTS['pl-n']=el=>{const s=P(),i=+el.value,n=PASSO[i],a=serve(n);s.conv=i;el.style.setProperty('--v',i/(PASSO.length-1)*100+'%');el.setAttribute('aria-valuetext',nfmt(n)+' conversas');const o=document.getElementById('pl-no'),r=document.getElementById('pl-qr');if(o)o.textContent=nfmt(n)+(i===PASSO.length-1?' ou mais':'');if(r)r.innerHTML=`<b>${a.k}</b> ${TX.serve.toLowerCase()}.<br>${conta(a,n,s.per==='ano')}`;document.querySelectorAll('.pl-c').forEach(c=>c.classList.toggle('serve',c.dataset.plk===a.k))};
MODALS['pl-assina']=()=>{const o=O(),p=PL.find(x=>x.k===o.plan)||PL[1],ano=P().per==='ano',v=p.m?brl(ano?p.m*10:p.m):'Sob consulta';return {t:'Assinatura',b:`<dl class="kv"><dt>Plano</dt><dd>${esc(o.plan)}, ${ano?'anual':'mensal'}</dd><dt>Próxima cobrança</dt><dd>${v} em ${fData(plusDays(10))}</dd><dt>Pagamento</dt><dd>Cartão final 0000</dd><dt>Nota fiscal</dt><dd>financeiro@${String(o.name).toLowerCase().replace(/[^a-z]/g,'')}.exemplo</dd></dl>`,f:`<button type="button" class="btn ds" data-act="pl-fim">Cancelar assinatura</button><button type="button" class="btn s" data-act="closemodal">Fechar</button>`}};
Object.assign(A,{
 'pl-per'(el){const s=P(),v=el.dataset.v;if(s.per===v)return;s.per=v;const m=window.CNX?CNX.keep:f=>{render()};m(null,`[data-act="pl-per"][data-v="${v}"]`);toast(v==='ano'?'No anual você paga 10 meses e usa 12':'Preços por mês')},
 'pl-change'(el){const k=el.dataset.k,p=PL.find(x=>x.k===k),o=O(),ano=P().per==='ano';confirmBox({t:`Mudar para o plano ${k}?`,body:`O novo valor é ${brl(ano?p.m*10:p.m)} ${ano?'por ano':'por mês'}. Os créditos passam a ${p.cr} por mês a partir de hoje, e a diferença deste mês entra na próxima fatura.`,ok:'Mudar plano'},()=>{const old=o.plan,lim=o.credits.limit;o.plan=k;o.credits.limit=+p.cr.replace(/\D/g,'');render();toast(`Plano ${k} ativo`,()=>{o.plan=old;o.credits.limit=lim;render()})})},
 'pl-sales'(){openIara('Quero falar com vendas sobre o plano Rede para ',{page:'Plano e créditos'})},
 'pl-assina'(){openModal({k:'pl-assina'})},
 'pl-fim'(){const o=O();confirmBox({t:'Cancelar a assinatura?',body:`Os IAgentes continuam no ar até ${fData(plusDays(10))}. Depois disso eles param de atender, e os seus dados ficam guardados por 90 dias.`,ok:'Cancelar assinatura',danger:1},()=>{const s=P();s.fim=true;render();toast(`Assinatura termina em ${fData(plusDays(10))}`,()=>{s.fim=false;render()})})},
 'pl-extra'(){confirmBox({t:'Comprar 10.000 créditos?',body:'Custa R$ 390 e entra na próxima fatura. Eles valem até o fim do mês que vem.',ok:'Comprar'},()=>{const o=O();o.credits.limit+=10000;render();toast('10.000 créditos adicionados',()=>{o.credits.limit-=10000;render()})})}
});
}
