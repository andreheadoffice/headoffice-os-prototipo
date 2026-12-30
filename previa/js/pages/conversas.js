/* Conversas: Para você, Clientes, Contatos, Colegas, Painel. Dados fictícios. */
{
const css=document.createElement('style');css.textContent=`
.cv-row{display:flex;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line);cursor:pointer;text-decoration:none;color:inherit}
.cv-row:last-child{border-bottom:0}.cv-row:hover{background:var(--s2)}
.cv-row .cv-m{flex:1;min-width:0}.cv-row .cv-m p{color:var(--t2);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.cv-row .cv-r{display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex:none}
.cv-why{display:inline-flex;gap:5px;align-items:center;font-size:13px;color:var(--warn-ink)}
.cv-ch{display:inline-flex;gap:4px;align-items:center;font-size:12px;color:var(--t3)}
.cv-lay{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:start}
.cv-th{display:flex;flex-direction:column;gap:12px;padding:20px;min-height:380px}
.cv-b{max-width:78%;display:flex;gap:8px;align-items:flex-end}
.cv-b .bb{padding:10px 13px;border-radius:var(--r3);background:var(--s2);font-size:15px;line-height:1.5}
.cv-b.out{align-self:flex-end;flex-direction:row-reverse}
.cv-b:not(.out){align-self:flex-start}
.cv-b.out:not(.me) .bb{background:rgba(45,221,0,.1);box-shadow:inset 0 0 0 1px rgba(45,221,0,.18)}
.cv-backm{display:none;margin-bottom:12px}
@media(max-width:767px){.cv-backm{display:inline-flex}.cv-b{max-width:82%}.cv-b.out{max-width:76%}.cv-b.out>:first-child{display:none}.cv-th{padding:16px 12px!important}.cv-b .bb{font-size:15px}.content:has(>.cv-backm) .crumbs{display:none}}
.cv-b.out .bb{background:var(--s3)}
.cv-b.me .bb{background:var(--brand-soft);box-shadow:inset 0 0 0 1px rgba(45,221,0,.25)}
.cv-b .cv-tm{font-size:12px;color:var(--t3);margin-top:4px}
.cv-sys{align-self:center;font-size:13px;color:var(--t3);display:flex;gap:6px;align-items:center;padding:4px 10px;border-radius:999px;background:var(--s1);border:1px solid var(--line)}
.cv-comp{border-top:1px solid var(--line);padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.cv-comp textarea{min-height:76px}
.cv-side{position:sticky;top:125px;display:flex;flex-direction:column;gap:14px}
.cv-bars{display:flex;flex-direction:column;gap:10px}
.cv-bars div{display:grid;grid-template-columns:110px 1fr 44px;gap:10px;align-items:center;font-size:14px}
.cv-bars i{display:block;height:8px;border-radius:4px;background:var(--brand)}
.cv-int{display:inline-flex;gap:5px;align-items:center;font-size:12px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.12);color:#D4D4D4}
@media(max-width:1023px){.cv-lay{grid-template-columns:1fr}.cv-side{position:static}}
@media(max-width:767px){.cv-b{max-width:92%}.cv-bars div{grid-template-columns:90px 1fr 40px}}
`;document.head.appendChild(css);

const CH={whatsapp:['WhatsApp','message-circle'],site:['Chat do site','globe'],email:['E-mail','mail'],instagram:['Instagram','instagram'],telefone:['Telefone','phone']};
const WHY=['Pediu para falar com uma pessoa','Pediu desconto acima do limite','Reclamação sobre um pedido','Pergunta que o IAgente não soube responder','Quer mudar um pedido já pago'];
/* cada conversa vem escrita em conversas-dados.js; escritório novo começa sem nenhuma */
function seedC(o){
 const D=(window.CVDADOS||{})[o.id]||{},ags=o.agents.length?o.agents:[{id:'iara',name:'Iara'}],has=id=>ags.some(a=>a.id===id)?id:ags[0].id;
 const nome=id=>(ags.find(a=>a.id===id)||ags[0]).name;
 const mail=n=>hoNorm(n).replace(/[^a-z0-9]+/g,'.').replace(/\.$/,'')+'@email.exemplo';
 const mk=(n,x,i,state)=>{const ag=has(x.ag),t=x.wait!=null?-x.wait:x.t,msgs=x.msgs.map(([w,tx,tm,au])=>({w,x:tx,t:tm,...(au?{au}:{})}));if(state==='espera')msgs.push({w:'s',x:`${nome(ag)} passou a conversa para a equipe. Motivo: ${x.why.charAt(0).toLowerCase()+x.why.slice(1)}.`,t});
  return {id:'k'+(i+1),n,ch:x.ch,ag,state,why:x.why||'',pede:x.pede||'',sug:x.sug||'',t:Date.now()+t*60000,wait:x.wait||0,set:x.set,code:x.code,orig:x.orig,mail:mail(n),msgs,un:state==='espera'?msgs.filter((m,k)=>m.w==='c'&&!msgs.slice(k).some(z=>z.w==='a')).length||1:0,tel:'(31) 90000-'+String(2001+i),test:false}};
 const gen={ch:'whatsapp',ag:ags[0].id,wait:10,why:WHY[0],pede:'',set:'sem',code:'',orig:'Site, botão de chat',msgs:[['c','Oi! Pode me ajudar?',-12],['a','Oi! Claro. Vou chamar alguém da equipe.',-11],['c','Obrigado.',-10]]};
 const espera=o.clients.map((n,i)=>mk(n,D[n]||gen,i,'espera')),outros=(D._outros||[]).map((x,i)=>mk(x.n,x,espera.length+i,x.state));
 const colegas=o.id==='sabor'?[
  {id:'g1',ag:'bento',t:Date.now()-3600000,read:false,msgs:[{w:'a',x:'Bom dia! Antes de responder sobre encomendas de sábado: a cozinha fecha às 14h ou às 16h?'},{w:'me',x:'Às 14h no sábado.'},{w:'a',x:'Anotado. Vou usar 14h daqui em diante.'}]},
  {id:'g2',ag:'luna',t:Date.now()-4*3600000,read:true,msgs:[{w:'a',x:(c=>`Fechei o resumo da semana: ${c.n} conversas, ${c.pct}% resolvidas sem ajuda. Quer que eu mande toda segunda?`)(HN.conversas({dias:7}))}]},
  {id:'g3',ag:'gui',t:Date.now()-7*3600000,read:true,msgs:[{w:'a',x:'O link do cardápio no site está fora do ar desde ontem. Quem pode olhar?'}]}]:[];
 return {list:[...espera,...outros],colegas,f:{st:'espera',ch:'todos',ag:'todos',q:''},cq:'',draft:{},sug:{}}
}
const S=()=>store('conv',seedC);
const byId=id=>S().list.find(c=>c.id===id);
const chip=ch=>`<span class="cv-ch">${brand(ch,18)}${CH[ch][0]}</span>`;
const hora=ms=>{const d=new Date(ms);return (Date.now()-ms<864e5?'':fData(d)+' ')+fHora(d)};
/* quem volta a responder: um IAgente pausado não recebe conversa de volta */
const volta=c=>{const a=AG(c.ag)||IARA;if(a.status!=='pausado')return a;return O().agents.find(x=>x.id!==a.id&&x.status!=='pausado'&&(x.b.onde.canais||[]).some(k=>/wa|site/.test(k.id)))||a};
const voltaL=c=>{const a=AG(c.ag)||IARA,b=volta(c);return a.id===b.id?`Devolver para ${esc(a.name)}`:`Passar para ${esc(b.name)}`};
const eu=s=>`<span class="ini" style="width:${s}px;height:${s}px;font-size:${Math.max(8,Math.round(s*.4))}px" aria-hidden="true">HS</span>`;
/* tempo de espera em palavras, nunca negativo */
const faz=m=>{m=Math.max(0,Math.round(m));return m<1?'agora':m<60?`${m} min`:m<1440?`${Math.floor(m/60)}h${m%60?' '+String(m%60).padStart(2,'0')+'min':''}`:`${Math.floor(m/1440)} ${m<2880?'dia':'dias'}`};
const waitingList=()=>{const o=O();return S().list.filter(c=>c.state==='espera'&&o.clients.includes(c.n))};
/* um menu só para Conversas inteira: quem espera, o atendimento, e depois as pessoas e os canais. Os dois painéis dividem uma entrada */
const tabs=cur=>{const w=waiting(),un=window.CGU?window.CGU():S().colegas.filter(g=>!g.read).length,tk=window.ATX&&ATX.tk?ATX.tk():0,pn=cur==='conversas-painel'||cur==='conversas-suporte';
 const a=([r,l,n])=>`<a href="#${r}" ${cur===r||(pn&&r==='conversas-painel')?'aria-current="page"':''}>${l}${n?`<span class="cnt num">${n}</span>`:''}</a>`;
 return `<div class="cl-nav"><nav class="tabs" aria-label="Seções de Conversas">${[['conversas','Para você',w],['conversas-clientes','Caixa de entrada',0],['conversas-fila','Fila',0],['conversas-tickets','Tickets',tk]].map(a).join('')}<i aria-hidden="true"></i>${[['conversas-contatos','Contatos',0],['conversas-colegas','Colegas',un],['conversas-canais','Canais',0],['conversas-painel','Painel',0]].map(a).join('')}</nav>
 <a class="btn g sm" href="#conversas-modelos" ${cur==='conversas-modelos'?'aria-current="page"':''} data-tip="Respostas prontas para a equipe">${ic('file-text','s')}<span class="lb">Modelos</span></a><button class="iconbtn" data-act="at-cfg" aria-label="Configurações do atendimento" data-tip="Configurações do atendimento">${ic('sliders-horizontal','s')}</button></div>${pn?`<nav class="seg cl-seg" aria-label="Qual painel">${[['conversas-painel','Conversas'],['conversas-suporte','Equipe']].map(([r,l])=>`<a href="#${r}" ${cur===r?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`:''}`};
const head=cur=>phx({k:'conversas',tog:false,icon:'messages-square',title:'Conversas',acts:`<button class="btn s cv-iara" data-act="cv-iara" aria-label="Perguntar à Iara">${ic('sparkles','s')}<span class="lb">Perguntar à Iara</span></button>`})+tabs(cur);
const row=c=>{const a=AG(c.ag)||IARA;return `<a class="cv-row" href="#conversa-${c.id}">${face({name:c.n},40)}<div class="cv-m"><div class="row" style="gap:8px"><b style="font-weight:600">${esc(c.n)}</b>${c.test?'<span class="badge b-neu">Teste</span>':''}</div><p>${esc(c.msgs.filter(m=>m.w!=='s').slice(-1)[0].x)}</p><div class="row" style="gap:10px;margin-top:4px">${chip(c.ch)}<span class="cv-ch">${c.state==='eu'?eu(16)+'com você':face(a,16)+'com '+esc(a.name)}</span></div></div><div class="cv-r"><span class="small num">${c.state==='espera'?`espera há ${faz(c.wait)}`:hora(c.t)}</span>${c.state==='eu'?`<span class="badge b-noar">${ic('user','s')}Com você</span>`:c.state==='espera'?`<span class="cv-why">${ic('hand','s')}Espera você</span>`:c.state==='ia'?`<span class="badge b-noar">${ic('bot','s')}Com ${esc(a.name)}</span>`:`<span class="badge b-neu">${ic('check','s')}Resolvida</span>`}</div></a>`};

PAGES.conversas=()=>{const L=waitingList();
 return head('conversas')+(L.length?`<p class="muted" style="margin-bottom:14px"><b class="num">${L.length}</b> ${L.length===1?'cliente espera':'clientes esperam'} uma pessoa da equipe. Quem chegou primeiro está no alto.</p><div class="card">${L.sort((a,b)=>b.wait-a.wait).map(c=>row(c).replace('Espera você',esc(c.why))).join('')}</div>`
 :emptyState('circle-check','Ninguém esperando por você','Quando um IAgente passar uma conversa para a equipe, ela aparece aqui e no número do menu.',`<a class="btn s" href="#conversas-clientes">Ver todas as conversas</a>`))};

PAGES['conversas-']=sub=>{
 if(sub==='clientes'){const s=S(),f=s.f,o=O();const L=s.list.filter(c=>(f.st==='todos'||c.state===f.st||(f.st==='espera'&&c.state==='espera'))&&(f.ch==='todos'||c.ch===f.ch)&&(f.ag==='todos'||c.ag===f.ag)&&c.n.toLowerCase().includes(f.q.toLowerCase())).filter(c=>c.state!=='espera'||o.clients.includes(c.n));
  const n=k=>s.list.filter(c=>c.state===k&&(k!=='espera'||o.clients.includes(c.n))).length;
  return head('conversas-clientes')+`<div class="row" style="margin-bottom:14px;gap:10px"><div class="chips">${[['espera',`Esperam você · ${n('espera')}`],['ia',`Com IAgentes · ${n('ia')}`],['ok',`Resolvidas · ${n('ok')}`],['todos','Todas']].map(([k,l])=>`<button class="chip" aria-pressed="${f.st===k}" data-act="cv-f" data-k="st" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="search" style="flex:1;min-width:180px">${ic('search','s')}<input class="inp" id="cv-q" placeholder="Buscar cliente" value="${esc(f.q)}" data-act-input="cv-q" aria-label="Buscar cliente"></div>
  <select class="inp" style="max-width:170px" data-semsalvo data-act-change="cv-fs" data-k="ch" aria-label="Canal"><option value="todos">Todos os canais</option>${Object.entries(CH).map(([k,v])=>`<option value="${k}" ${f.ch===k?'selected':''}>${v[0]}</option>`).join('')}</select>
  <select class="inp" style="max-width:170px" data-semsalvo data-act-change="cv-fs" data-k="ag" aria-label="IAgente"><option value="todos">Todos os IAgentes</option>${o.agents.map(a=>`<option value="${a.id}" ${f.ag===a.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select></div>
  ${L.length?`<div class="card">${L.map(row).join('')}</div>`:emptyState('search-x','Nenhuma conversa com esses filtros','Tire um filtro ou busque por outro nome.',`<button class="btn s" data-act="cv-clear">Limpar filtros</button>`)}`}
 if(sub==='contatos'){const s=S(),q=hoNorm(s.cq),L=s.list.filter(c=>hoNorm(c.n+' '+c.tel+' '+(c.mail||'')).includes(q));
  return head('conversas-contatos')+`<div class="spread" style="margin-bottom:14px"><div class="search" style="flex:1;max-width:360px">${ic('search','s')}<input class="inp" id="cv-cq" placeholder="Nome, telefone ou e-mail" value="${esc(s.cq)}" data-act-input="cv-cq" aria-label="Buscar contato"></div><button class="btn s" data-act="cv-newcontact">${ic('user-plus','s')}Novo contato</button></div>
  <div class="tblwrap"><table class="tbl stack"><thead><tr><th>Contato</th><th>Telefone</th><th>Canal</th><th>Última conversa</th><th><span class="sr">Ações</span></th></tr></thead><tbody>${L.map(c=>`<tr class="click" data-act="cv-open" data-id="${c.id}" tabindex="0"><td><span class="row" style="gap:10px">${face({name:c.n},28)}${esc(c.n)}</span></td><td class="num">${c.tel}</td><td>${chip(c.ch)}</td><td class="num">${fData(new Date(c.t))}</td><td style="text-align:right"><a class="btn g sm" href="#crm" data-tip="Ver este contato no CRM">${ic('kanban','s')}No CRM</a></td></tr>`).join('')||`<tr><td colspan="5" class="small">${s.list.length?'Nenhum contato com esse nome, telefone ou e-mail.':'Quem falar com os IAgentes aparece aqui sozinho.'}</td></tr>`}</tbody></table></div>
  <p class="small" style="margin-top:10px">Só pessoas e empresas de fora aparecem aqui. A sua equipe e os IAgentes ficam em <a href="#conversas-colegas">Colegas</a>.</p>`}
 if(sub==='colegas'){const s=S();
  return head('conversas-colegas')+`<div class="cf-lock" style="display:flex;gap:10px;align-items:center;background:var(--s1);border:1px solid var(--line2);border-radius:var(--r2);padding:12px 14px;margin-bottom:18px;color:var(--t2)">${ic('lock')}<span>Conversas internas entre os IAgentes e a equipe. <b>Nunca viram cliente nem lead.</b></span></div>
  <div class="list">${s.colegas.map(g=>{const a=AG(g.ag)||IARA;return `<div class="li" style="align-items:flex-start">${faceSt(a,40)}<div style="flex:1;min-width:0"><div class="spread"><b style="font-weight:600">${esc(a.name)} <span class="small" style="font-weight:400">· ${esc(a.role||'')}</span></b><span class="row" style="gap:6px"><span class="cv-int">${ic('building-2','s')}Interno</span><span class="small num">${hora(g.t)}</span></span></div>
   <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">${g.msgs.map(m=>`<div class="cv-b ${m.w==='me'?'out me':''}" style="max-width:100%"><div class="bb" style="font-size:14px">${esc(m.x)}</div></div>`).join('')}</div>
   <form class="row" data-form="cv-col" data-id="${g.id}" style="margin-top:10px"><label class="sr" for="cl-${g.id}">Responder ${esc(a.name)}</label><input class="inp" id="cl-${g.id}" style="flex:1;min-width:0" placeholder="Responder" aria-label="Responder ${esc(a.name)}"><button class="btn s" type="submit">${ic('send','s')}Enviar</button><button class="btn g" type="button" data-act="cv-chat" data-id="${a.id}" aria-label="Abrir conversa com ${esc(a.name)} no balão" data-tip="Abrir no balão de conversas">${ic('maximize-2','s')}</button></form></div></div>`}).join('')}</div>`}
 if(sub==='painel'){const s=S(),o=O(),per=s.per||'7d',dd={hoje:1,'7d':7,'30d':30}[per]||7,HC=HN.conversas({dias:dd}),P=HC.n?{canal:HC.porCanal,semAjuda:HC.pct,ag:HC.porAg,resp:HC.resp,sem:HC.sem,eq:HC.eq,parou:HC.n-HC.sem-HC.eq}:null,dias=dd-1;
  const seg=`<div class="seg" role="group" aria-label="Período">${[['hoje','Hoje'],['7d','7 dias'],['30d','30 dias']].map(([k,x])=>`<button aria-pressed="${per===k}" data-act="cv-per" data-k="${k}">${x}</button>`).join('')}</div>`;
  if(!P)return head('conversas-painel')+emptyState('chart-column','Os números aparecem com a primeira conversa','Publique um IAgente em um canal e volte aqui para ver quantas conversas ele resolve sozinho.',`<a class="btn p" href="#conversas-canais">${ic('plug','s')}Ver os canais</a>`);
  const tot=Object.values(P.canal).reduce((x,y)=>x+y,0),so=P.sem,by=Object.entries(P.canal).sort((x,y)=>y[1]-x[1]),mx=by[0][1],ag=o.agents.filter(a=>P.ag[a.id]).sort((x,y)=>P.ag[y.id]-P.ag[x.id]),w=waiting();
  return head('conversas-painel')+`<div class="cvp-top"><span class="small">${dias?`De ${fData(plusDays(-dias))} a ${fData(new Date())}`:`Hoje, ${fData(new Date())}`}</span>${seg}<span style="flex:1"></span><button class="btn g sm" data-act="cv-export">${ic('download','s')}Exportar conversas</button></div>
  <section class="cvp-hero"><div class="cvp-n"><b class="num">${nfmt(tot)}</b><span>conversas</span></div><div class="cvp-s"><p>Os IAgentes resolveram <b class="num">${nfmt(so)}</b> sem ajuda. A equipe entrou em <b class="num">${nfmt(P.eq)}</b>${P.parou?` e em <b class="num">${nfmt(P.parou)}</b> o cliente parou de responder`:''}.</p><div class="cvp-bar" role="img" aria-label="${nfmt(P.sem)} sem ajuda, ${nfmt(P.eq)} com a equipe, ${nfmt(P.parou)} sem resposta do cliente"><i style="width:${P.sem/tot*100}%"></i><i class="eq" style="width:${P.eq/tot*100}%"></i></div><div class="cvp-lg"><span><i></i>${P.semAjuda}% sem ajuda</span><span class="eq"><i></i>${Math.round(P.eq/tot*100)}% com a equipe</span>${P.parou?`<span class="cvp-par"><i></i>${100-P.semAjuda-Math.round(P.eq/tot*100)}% o cliente parou</span>`:''}</div></div>
   <div class="cvp-f"><span class="small">Primeira resposta</span><b class="num">${P.resp==null?'Sem dado':P.resp+' s'}</b></div><a class="cvp-f cvp-w" href="#conversas-fila"><span class="small">Esperam agora</span><b class="num">${w}</b><span class="go">Abrir a Fila${ic('arrow-right','s')}</span></a></section>
  <div class="cvp-g"><section><h2>Por canal</h2><div class="cv-bars">${by.map(([k,v])=>`<div><span class="row" style="gap:8px">${brand(k,20)}${CH[k][0]}</span><i style="width:${Math.max(2,Math.round(v/mx*100))}%" aria-hidden="true"></i><span class="num small">${nfmt(v)}</span></div>`).join('')}</div></section>
  <section><h2>Por IAgente</h2><div class="cvp-ag">${ag.map(a=>`<a href="#agente-${a.id}">${face(a,32)}<span><b>${esc(a.name)}</b><span class="small">${esc(a.role)}${(()=>{const w=window.QLX?QLX.com(a):'';return w&&!/clientes|pacientes/.test(w)?' · com '+esc(w):''})()}${a.status==='pausado'?' · pausado agora':''}</span></span><span class="num">${nfmt(P.ag[a.id])}</span></a>`).join('')}</div>${o.agents.length>ag.length?`<p class="small" style="margin-top:12px">Sem conversas neste período: ${o.agents.filter(a=>!P.ag[a.id]).map(a=>esc(a.name)).join(', ').replace(/, ([^,]*)$/,' e $1')}.</p>`:''}</section></div>`}
 return notFound()};

PAGES['conversa-']=id=>{const c=byId(id);if(!c)return notFound();const a=AG(c.ag)||IARA,s=S(),d=s.draft[id]||'',wait=c.state==='espera'&&O().clients.includes(c.n),mine=c.state==='eu',vb=volta(c);
 const msg=(m,i)=>m.w==='s'?`<div class="cv-sys">${ic('arrow-right-left','s')}${esc(m.x)}</div>`:`<div class="cv-b ${m.w!=='c'?'out':''} ${m.w==='me'?'me':''}">${m.w==='c'?face({name:c.n},28):m.w==='me'?`<span class="ini" style="width:28px;height:28px;font-size:11px">HS</span>`:face(a,28)}<div class="cv-bw">${(()=>{const rx=(cvRx[id]||{})[i];return `<div class="bb${m.au?' au':''}">${m.au?vpHtml('cv-'+id+'-'+i,m.au,{tr:esc(m.x),who:c.n.split(' ')[0]}):esc(m.x)}</div>${rxBar('cv:'+id+':'+i,rx)}`})()}<div class="cv-tm num" style="${m.w!=='c'?'text-align:right':''}">${m.w==='me'?'Você':m.w==='a'?esc(a.name):esc(c.n.split(' ')[0])} · ${fHora(new Date(Date.now()+m.t*60000))}</div></div></div>`;
 return `<a class="btn s sm cv-backm" href="#conversas-clientes">${ic('arrow-left','s')}Voltar para Clientes</a>${pageHead('',esc(c.n),'','',[['conversas','Conversas'],['conversas-clientes','Clientes'],['conversa-'+id,c.n]])}
 <div class="cv-lay"><section class="card cv-box" style="padding:0">
  <div class="spread" style="padding:12px 16px;border-bottom:1px solid var(--line)"><span class="row" style="gap:10px">${chip(c.ch)}<span class="cv-ch">${mine?eu(18)+'Você assumiu esta conversa':wait?ic('hand','s')+`Espera uma pessoa há ${faz(c.wait)}`:face(a,16)+(c.state==='ok'?'Atendida por ':'Com ')+esc(a.name)}</span></span><span class="small">Horário de Brasília</span></div>
  <div class="cv-th" id="cvth" aria-live="polite">${c.msgs.map(msg).join('')}</div>
  <form class="cv-comp" data-form="cv-send" data-id="${id}"><label for="cv-t" class="small">${wait||mine?'Sua resposta para '+esc(c.n.split(' ')[0]):`Responder. Ao enviar, você assume a conversa e ${esc(a.name)} para de responder até você devolver.`}</label>
   <textarea class="inp" id="cv-t" data-act-input="cv-draft" data-id="${id}" placeholder="Escreva a resposta">${esc(d)}</textarea>
   <div class="spread"><span class="row" style="gap:6px"><button class="btn g sm" type="button" data-act="cv-suggest" data-id="${id}">${ic('sparkles','s')}Sugerir resposta</button><button class="btn g sm" type="button" data-act="soon" data-tip="Anexar arquivo">${ic('paperclip','s')}Anexar</button><button class="iconbtn" type="button" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="cv-t" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile')}</button></span><button class="btn p" type="submit">${ic('send','s')}Enviar por ${CH[c.ch][0]}</button></div>
   ${s.sug[id]?`<p class="small">${ic('info','s')} A sugestão entrou no campo. Nada foi enviado: revise e envie você.</p>`:''}</form></section>
 <aside class="cv-side"><section class="card pad"><div class="row" style="gap:12px;margin-bottom:12px">${face({name:c.n},48)}<div><b>${esc(c.n)}</b><div class="small num">${c.tel}</div></div></div>
  <dl class="kv"><dt>Canal</dt><dd>${CH[c.ch][0]}</dd><dt>Primeiro contato</dt><dd class="num">${fData(new Date(c.t-864e5*12))}</dd><dt>Situação</dt><dd>${wait?`<span class="cv-why">${ic('hand','s')}${esc(c.why)}</span>`:mine?'Com você':c.state==='ia'?'Com '+esc(a.name):'Resolvida'}</dd>${wait&&c.pede?`<dt>O que resolve</dt><dd>${esc(c.pede)}</dd>`:''}</dl>
  <a class="btn s sm" href="#crm" style="margin-top:12px">${ic('kanban','s')}Ver no CRM</a></section>
  <section class="card pad"><h3 class="sec-title">Ações</h3><div style="display:flex;flex-direction:column;gap:8px">
   ${/* os botões nunca trocam de lugar: o que já foi feito vira estado no mesmo ponto */mine||wait?`<button class="btn s" data-act="cv-back" data-id="${id}">${ic('bot','s')}${voltaL(c)}</button>`:`<span class="cv-done">${ic('bot','s')}${c.state==='ok'?'Conversa encerrada':'Com '+esc(a.name)+' agora'}</span>`}
   ${c.state!=='ok'?`<button class="btn s" data-act="cv-resolve" data-id="${id}">${ic('circle-check','s')}Marcar como resolvida</button>`:`<span class="cv-done ok">${ic('circle-check','s')}Resolvida</span>`}
   <button class="btn s" data-act="cv-test" data-id="${id}">${ic('flask-conical','s')}${c.test?'Não é teste':'Marcar como teste'}</button>
   <button class="btn s" data-act="cv-export">${ic('download','s')}Exportar conversa</button>
   <button class="btn s" data-act="pop" data-pop="cv-more" data-id="${id}">${ic('ellipsis','s')}Mais</button></div></section></aside></div>`};
TITLES['conversas-']=k=>({clientes:'Conversas › Clientes',contatos:'Conversas › Contatos',colegas:'Conversas › Colegas',painel:'Conversas › Painel'}[k]||'Conversas');
TITLES['conversa-']=id=>'Conversa com '+((byId(id)||{}).n||'cliente');
POPS['cv-more']=p=>`<button class="pi" data-act="cv-internal" data-id="${p.id}">${ic('building-2')}<span>Isto não é um cliente<span class="sub">Move para Colegas e tira do CRM.</span></span></button><hr><button class="pi danger" data-act="cv-block" data-id="${p.id}">${ic('ban')}Bloquear contato</button>`;
MODALS['cv-newcontact']=m=>({t:'Novo contato',b:`<div class="field"><label for="nc-n">Nome</label><input class="inp ${m.err?'bad':''}" id="nc-n">${m.err?`<span class="err">${ic('circle-alert','s')}Escreva o nome do contato.</span>`:''}</div><div class="field"><label for="nc-t">Telefone</label><input class="inp" id="nc-t" placeholder="ex.: (31) 90000-0002"><span class="help">Opcional.</span></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cv-addcontact">Criar contato</button>`});

/* dois cliques seguidos no mesmo ponto não disparam a ação que entrou no lugar */
let ult=0;const rapido=()=>{const n=performance.now(),r=n-ult<450;if(!r)ult=n;return r};
const rmWait=c=>{const o=O(),i=o.clients.indexOf(c.n);if(i>=0)o.clients.splice(i,1);return ()=>{if(i>=0&&!o.clients.includes(c.n))o.clients.splice(i,0,c.n)}};
Object.assign(A,{
 'cv-per'(el){S().per=el.dataset.k;render()},
 'cv-chat'(el){openChat(el.dataset.id,'',{page:'Conversas'})},
 'cv-iara'(){openIara('Quais conversas de hoje precisam de mim primeiro?',{page:'Conversas'})},
 'cv-f'(el){S().f[el.dataset.k]=el.dataset.v;render()},
 'cv-clear'(){Object.assign(S().f,{st:'todos',ch:'todos',ag:'todos',q:''});render()},
 'cv-open'(el){go('conversa-'+el.dataset.id)},
 'cv-suggest'(el){const id=el.dataset.id,c=byId(id),s=S();s.draft[id]=`Oi, ${c.n.split(' ')[0]}! Aqui é o Heitor, da ${O().name}. `+(c.sug||'Vi sua mensagem e já estou cuidando disso. Me conta só mais um detalhe para eu resolver agora.');s.sug[id]=1;render();focusSoon('#cv-t',1)},
 'cv-back'(el){if(rapido())return;const c=byId(el.dataset.id),de=c.ag,a=volta(c),old=c.state,undo=rmWait(c);c.state='ia';c.ag=a.id;c.msgs.push({w:'s',x:de===a.id?`Você devolveu a conversa para ${a.name}.`:`${(AG(de)||IARA).name} está pausado. Você passou a conversa para ${a.name}.`,t:0});render();toast(de===a.id?`${a.name} voltou a atender ${c.n}`:`${a.name} assumiu a conversa com ${c.n}`,()=>{c.state=old;c.ag=de;c.msgs.pop();undo();render()})},
 'cv-resolve'(el){if(rapido())return;st.pop=null;const c=byId(el.dataset.id),old=c.state,undo=rmWait(c);c.state='ok';render();toast('Conversa marcada como resolvida',()=>{c.state=old;undo();render()})},
 'cv-test'(el){const c=byId(el.dataset.id);c.test=!c.test;render();toast(c.test?'Marcada como teste. Não entra nos números do painel.':'Não é mais teste')},
 'cv-export'(){toast('Exportação começou. Você recebe um aviso quando o arquivo ficar pronto.')},
 'cv-internal'(el){const c=byId(el.dataset.id),s=S(),i=s.list.indexOf(c),undo=rmWait(c);st.pop=null;s.list.splice(i,1);s.colegas.unshift({id:'g'+c.id,ag:c.ag,t:c.t,read:true,msgs:c.msgs.filter(m=>m.w!=='s').map(m=>({w:m.w==='c'?'a':m.w,x:m.x}))});go('conversas-colegas');toast('Movida para Colegas e tirada do CRM',()=>{s.colegas.shift();s.list.splice(i,0,c);undo();render()})},
 'cv-block'(el){const c=byId(el.dataset.id);confirmBox({t:`Bloquear ${c.n}?`,body:'Os IAgentes deixam de responder este contato em todos os canais. Dá para desbloquear em Contatos.',ok:'Bloquear',danger:1},()=>{const s=S(),i=s.list.indexOf(c),undo=rmWait(c);s.list.splice(i,1);go('conversas-clientes');toast(`${c.n} bloqueado`,()=>{s.list.splice(i,0,c);undo();render()})})},
 'cv-newcontact'(){openModal({k:'cv-newcontact'});focusSoon('#nc-n')},
 'cv-addcontact'(){const n=document.getElementById('nc-n').value.trim();if(!n){st.modal.err=1;render();focusSoon('#nc-n');return}const s=S();s.list.push({id:'k'+Date.now().toString(36),n,ch:'whatsapp',ag:(O().agents[0]||{}).id||'iara',state:'ok',why:'',wait:0,set:'sem',orig:'Criado pela equipe',t:Date.now(),msgs:[{w:'s',x:'Contato criado por você.',t:0}],tel:document.getElementById('nc-t').value||'Sem telefone',test:false});st.modal=null;render();toast(`${n} adicionado aos contatos`)}
});
Object.assign(INPUTS,{
 'cv-q'(el){S().f.q=el.value;const p=el.selectionStart;render();const i=document.getElementById('cv-q');if(i){i.focus();i.setSelectionRange(p,p)}},
 'cv-cq'(el){S().cq=el.value;const p=el.selectionStart;render();const i=document.getElementById('cv-cq');if(i){i.focus();i.setSelectionRange(p,p)}},
 'cv-draft'(el){S().draft[el.dataset.id]=el.value}
});
Object.assign(CHANGES,{'cv-fs'(el){S().f[el.dataset.k]=el.value;render()}});
Object.assign(FORMS,{
 'cv-send'(f){const id=f.dataset.id,c=byId(id),s=S(),t=(s.draft[id]||'').trim();if(!t){toast('Escreva a resposta antes de enviar.');focusSoon('#cv-t');return}
  const old=c.state,undo=rmWait(c);if(c.state!=='eu')c.msgs.push({w:'s',x:'Você assumiu a conversa.',t:0});c.msgs.push({w:'me',x:t,t:0});c.state='eu';s.draft[id]='';s.sug[id]=0;render();toast(`Enviado para ${c.n} por ${CH[c.ch][0]} (simulado)`)},
 'cv-col'(f){const g=S().colegas.find(x=>x.id===f.dataset.id),v=f.querySelector('input').value.trim();if(!v)return;g.msgs.push({w:'me',x:v});g.read=true;render();toast('Resposta enviada para '+(AG(g.ag)||IARA).name)}
});
SEARCH.push(()=>S().list.map(c=>['conversa-'+c.id,`Conversa com ${c.n}`,'message-square','Conversas']));
/* v3.13 peças para as telas de atendimento (atendimento.js) */
window.CVX={S,byId,CH,chip,hora,head,WHY,rmWait,volta,voltaL,eu,faz,rapido};
}
