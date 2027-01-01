/* v3.13 Atendimento dentro de Conversas › Clientes: Caixa de entrada em 3 colunas, Fila com prazo, Tickets em quadro, Painel de suporte e Modelos.
   Referências: Zendesk (selo de prazo), Plain (situações da fila), Intercom (tipos de ticket), Help Scout (mapa de horários). Dados fictícios. */
{
const X=window.CVX;if(!X)throw new Error('conversas.js precisa vir antes');
const {S,byId,CH,chip,hora,head,WHY,rmWait,volta,voltaL,eu,faz,rapido,com,hm,crmBt,qualPn,semEnviar}=X;
const css=document.createElement('style');css.textContent=`
.at-sub{display:flex;align-items:center;gap:8px;margin:-8px 0 18px;flex-wrap:wrap}
.at-sub nav{display:flex;gap:4px;flex-wrap:wrap}
.at-sub nav a{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:var(--r2);color:var(--t2);text-decoration:none;font-weight:500;font-size:14px;border:1px solid transparent}
.at-sub nav a:hover{color:var(--t1);background:var(--s1)}
.at-sub nav a[aria-current=page]{background:var(--brand-soft);color:var(--t1);border-color:rgba(45,221,0,.35)}
.at-sub nav a[aria-current=page] svg{color:var(--brand)}
.at-sub nav .cnt{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--s3);font-size:12px;display:inline-grid;place-items:center}
.at-sub nav a[aria-current=page] .cnt{background:var(--brand);color:#0A0A0A}
.at-sub .sp{flex:1}
.at-sub .btn[aria-current=page]{background:var(--brand-soft);border-color:rgba(45,221,0,.35);color:var(--t1)}
/* caixa em 3 colunas */
.cx{display:grid;grid-template-columns:320px minmax(0,1fr) 300px;border:1px solid var(--line);border-radius:var(--r4);overflow:hidden;background:var(--s1);height:var(--cxh,640px)}
.cx>section{min-height:0;display:flex;flex-direction:column}
.cx-l{border-right:1px solid var(--line)}
.cx-r{border-left:1px solid var(--line)}
.cx-lh{padding:16px 16px 12px;display:flex;flex-direction:column;gap:10px;border-bottom:1px solid var(--line)}
.cx-st{display:flex;gap:6px;flex-wrap:wrap}
.cx-st button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:var(--r2);border:1px solid var(--line2);background:transparent;color:var(--t2);font-size:13px;cursor:pointer}
.cx-st button[aria-pressed=true]{background:var(--brand-soft);border-color:rgba(45,221,0,.4);color:var(--t1)}
.cx-st b{font-weight:600;font-variant-numeric:tabular-nums}
.cx-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px;scrollbar-width:thin}
.cx-it{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;padding:10px;border-radius:var(--r3);cursor:pointer;align-items:start;border:1px solid transparent;width:100%;text-align:left;background:none;color:inherit;font:inherit}
.cx-it:hover{background:var(--s2)}
.cx-it[aria-current=true]{background:var(--s2);border-color:var(--line2)}
.cx-it .nm{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cx-it .pv{font-size:13px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.cx-it .mt{display:flex;gap:8px;align-items:center;margin-top:5px;flex-wrap:wrap}
.cx-it .rt{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.cx-un{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--brand);color:#0A0A0A;font-size:12px;font-weight:600;display:inline-grid;place-items:center}
.cx-who{display:inline-flex;gap:4px;align-items:center;font-size:12px;color:var(--t3)}
.cx-tag{display:inline-flex;gap:4px;align-items:center;font-size:11.5px;padding:1px 7px;border-radius:999px;background:var(--s3);color:var(--t2)}
.cx-tag.me{background:var(--brand-soft);color:var(--brand-ink)}
.cx-tag.w{background:var(--warn-soft);color:var(--warn-ink)}
.cx-mh{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line)}
.cx-mh .ti{flex:1;min-width:0}
.cx-mh .ti b{font-size:15px;font-weight:600}
.cx-mh .ti .small{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.cx-code{font:12px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--t3);background:var(--s2);border-radius:6px;padding:1px 6px}
.cx-th{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin}
.cx-day{align-self:center;font-size:12px;color:var(--t3);padding:3px 10px;border-radius:999px;border:1px solid var(--line)}
.cx-conf{display:inline-flex;gap:4px;align-items:center;font-size:11.5px;color:var(--brand-ink);background:var(--brand-soft);padding:1px 7px;border-radius:999px}
.cx-fb{display:flex;gap:2px;margin-top:4px}
.cx-fb button{width:28px;height:28px;border-radius:8px;border:0;background:none;color:var(--t3);cursor:pointer;display:grid;place-items:center}
.cx-fb button:hover{background:var(--s2);color:var(--t1)}
.cx-fb button[aria-pressed=true]{color:var(--brand)}
.cx-cp{border-top:1px solid var(--line);padding:12px 16px 14px;display:flex;flex-direction:column;gap:8px}
.cx-lock{display:flex;align-items:center;gap:12px;justify-content:space-between;background:var(--s2);border:1px dashed var(--line2);border-radius:var(--r3);padding:12px 14px;flex-wrap:wrap}
.cx-lock span{color:var(--t2);font-size:14px;display:flex;gap:8px;align-items:center;flex:1;min-width:200px}
.cx-cp textarea{min-height:64px;resize:vertical}
.cx-r .cx-rb{flex:1;min-height:0;overflow-y:auto;padding:18px 18px 24px;scrollbar-width:thin;display:flex;flex-direction:column;gap:18px}
.cx-r h4{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--t3);font-weight:600;margin:0 0 8px}
.cx-kv{display:flex;flex-direction:column;gap:9px;font-size:14px}
.cx-kv div{display:grid;grid-template-columns:18px minmax(0,1fr);gap:8px;align-items:start}
.cx-kv small{display:block;color:var(--t3);font-size:12px}
.cx-kv svg{color:var(--t3);margin-top:2px}
.cx-note{background:var(--s2);border-radius:var(--r2);padding:9px 11px;font-size:13.5px}
.cx-note small{display:block;color:var(--t3);font-size:12px;margin-top:3px}
.cx-tk{display:flex;gap:10px;align-items:center;background:var(--s2);border-radius:var(--r2);padding:10px 12px;text-decoration:none;color:inherit;font-size:14px}
.cx-tk:hover{background:var(--s3)}
.cx-back{display:none}
/* prazo (estilo Zendesk) */
.sla{display:inline-flex;gap:5px;align-items:center;font-size:12.5px;font-weight:600;padding:2px 8px;border-radius:999px;font-variant-numeric:tabular-nums;white-space:nowrap}
.sla.ok{background:rgba(79,209,174,.14);color:#6EE7C8}
.sla.near{background:var(--warn-soft);color:var(--warn-ink)}
.sla.over{background:var(--danger-soft);color:var(--danger-ink)}
/* fila */
.fl-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.fl-tbl td{vertical-align:middle}
.fl-why{display:inline-flex;gap:6px;align-items:center;font-size:13px;padding:3px 10px;border-radius:999px;background:var(--s2);border:1px solid var(--line)}
.fl-acts{display:flex;gap:6px;justify-content:flex-end}
.fl-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}
.fl-sum div{background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:14px 16px}
.fl-sum b{display:block;font-size:24px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin-top:2px}
/* tickets */
.tq-card{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:var(--s2);border:1px solid var(--line);border-radius:var(--r2);padding:11px 12px;cursor:grab;position:relative}
.tq-card:hover{border-color:var(--line2)}
.tq-card.drag{opacity:.4}
.tq-card b{display:block;font-weight:500;font-size:14px;line-height:1.4;margin:0 26px 6px 0}
.tq-card .k{font-size:12px;color:var(--t3);display:flex;gap:6px;align-items:center}
.tq-meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:12.5px;color:var(--t2)}
.tq-mn{position:absolute;right:6px;top:6px}
.pr{display:inline-flex;gap:4px;align-items:center;font-size:12px;padding:1px 8px;border-radius:999px;font-weight:500}
.pr.alta{background:var(--danger-soft);color:var(--danger-ink)}.pr.media{background:var(--warn-soft);color:var(--warn-ink)}.pr.baixa{background:var(--s3);color:var(--t2)}
.lv{font-size:11.5px;font-weight:600;padding:1px 6px;border-radius:6px;background:var(--s3);color:var(--t1)}
.tk-col.over{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 6%,var(--s1))}
/* painel de suporte */
.su-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}
.su-b{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:20px 22px}
.su-b h3{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--t2);margin:0 0 12px}
.su-b h3 .sp{flex:1}
.su-k{font-size:34px;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;line-height:1.1}
.su-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.su-chips span{font-size:12.5px;padding:3px 9px;border-radius:999px;background:var(--s2);color:var(--t2)}
.su-chips b{color:var(--t1);font-weight:600;margin-left:4px}
.su-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.su-3 div,.su-4 div{background:var(--s2);border-radius:var(--r3);padding:12px 14px}
.su-3 b,.su-4 b{display:block;font-size:22px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:2px}
.su-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.su-4 div{border-top:3px solid var(--c)}
.hm{display:grid;grid-template-columns:34px repeat(24,minmax(0,1fr));gap:3px;font-size:11px;color:var(--t3)}
.hm i{display:block;aspect-ratio:1;border-radius:4px;background:var(--brand)}
.hm span{display:flex;align-items:center}
.su-bars{display:flex;flex-direction:column;gap:10px}
.su-bars div{display:grid;grid-template-columns:minmax(104px,164px) minmax(0,1fr) 40px 58px;gap:10px;align-items:center;font-size:14px}
.su-bars i{display:block;height:8px;border-radius:4px;background:var(--brand)}
.su-tr{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.su-bars .num{text-align:right}.su-tr{display:inline-flex;align-items:center;justify-content:flex-end;gap:4px;color:var(--t2)}.su-tr svg{width:13px;height:13px}.su-cmp{margin-top:14px}
.su-info{width:26px;height:26px;border-radius:8px;border:0;background:none;color:var(--t3);cursor:help;display:grid;place-items:center}
/* modelos */
.md-it{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start;padding:14px 16px;border-bottom:1px solid var(--line)}
.md-it:last-child{border-bottom:0}.md-it{cursor:pointer}.md-it:hover{background:var(--s2)}.md-tx{min-height:120px;field-sizing:content;max-height:280px}
.md-it p{color:var(--t2);font-size:14px;margin-top:4px}@media(max-width:767px){.md-it{gap:4px 12px}.md-it>div:first-child{display:contents}.md-it p{grid-column:1/-1;grid-row:2;margin:0}}
.md-it code{font:12px ui-monospace,Menlo,monospace;background:var(--s2);border-radius:6px;padding:1px 6px;color:var(--t2)}
.md-pick{display:flex;flex-direction:column;gap:4px;max-height:320px;overflow:auto}
@media(max-height:820px) and (min-width:768px){.content:has(.at-sub) .pagehead>div>p{display:none}.content:has(.at-sub) .pagehead{margin-bottom:10px}.content:has(.at-sub) .tabs{margin-bottom:18px}}
@media(max-width:1180px) and (min-width:768px){.at-sub .lb{display:none}.at-sub nav a{padding:0 11px}}
.cx-sh,.cx-scrim{display:none}
@media(min-width:1181px){.cx.nr{grid-template-columns:320px minmax(0,1fr)}.cx.nr>.cx-r{display:none}.cx-ctb[aria-pressed=true]{background:var(--s3)}}
@media(max-width:1180px){.cx-ctb{display:inline-grid}
 .cx.ct .cx-scrim{display:block;position:fixed;inset:0;z-index:94;background:rgba(0,0,0,.5);border:0;animation:cxF .2s ease}
 .cx.ct>.cx-r{display:flex;flex-direction:column;position:fixed;z-index:95;right:12px;top:12px;bottom:12px;width:min(380px,calc(100vw - 24px));background:var(--s1);border:1px solid var(--line2);border-radius:var(--r4);box-shadow:0 24px 60px rgba(0,0,0,.5);overflow:hidden;animation:cxR .28s cubic-bezier(.2,.8,.2,1)}
 .cx.ct .cx-r .cx-rb{overflow-y:auto;overscroll-behavior:contain;flex:1}
 .cx-sh{align-items:center;gap:10px;padding:12px 12px 4px 20px}.cx.ct .cx-sh{display:flex}.cx-sh b{flex:1;font-weight:600;font-size:15px}.cx-grab{display:none}}
@media(max-width:767px){.cx.ct .cx-r{left:0;right:0;top:auto;bottom:0;width:auto;max-height:82vh;border-radius:20px 20px 0 0;border-bottom:0;animation:cxU .32s cubic-bezier(.2,.8,.2,1);padding-bottom:env(safe-area-inset-bottom)}
 .cx-sh{position:relative;padding-top:18px}.cx-grab{display:block;position:absolute;left:50%;top:7px;width:36px;height:4px;margin-left:-18px;border-radius:4px;background:var(--s5)}
 .cx-th .msg,.cx-th .bub{max-width:80%}.cx-th .vp{width:min(100%,260px)}
 .cx-mh .ti{flex:1 1 calc(100% - 150px)!important;min-width:0}.cx-mh>.iconbtn:not(.cx-back){order:1}.cx-mh>.btn{order:2;flex:1 1 40%!important}
 .content:has(>.cx.open)>.pagehead,.content:has(>.cx.open)>nav.tabs,.content:has(>.cx.open)>.at-sub{display:none}.cx.open{border:0;background:none}.cx.open .cx-m{display:flex;flex-direction:column;height:calc(100dvh - 206px - env(safe-area-inset-bottom));min-height:420px}.cx.open .cx-th{max-height:none;flex:1;padding:14px 4px}.cx.open .cx-mh{padding:0 0 12px}.cx.open .cx-cp{padding:10px 0 0}.cx-mh>.av,.cx-mh>img{display:none}
 .at-sub{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 40px),transparent)}
 .cx-lock span{min-width:0;flex-basis:100%}.cx-lock .btn{width:100%;justify-content:center}}
@keyframes cxF{from{opacity:0}}@keyframes cxR{from{transform:translateX(24px);opacity:0}}@keyframes cxU{from{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){.cx.ct .cx-r,.cx.ct .cx-scrim{animation:none}}
@media(max-width:1180px){.cx{grid-template-columns:300px minmax(0,1fr)}.cx>.cx-r{display:none}.su-g>*{grid-column:span 12!important}}
@media(max-width:767px){.at-sub{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-8px -16px 16px;padding:0 16px}.at-sub::-webkit-scrollbar{display:none}.at-sub nav{flex-wrap:nowrap;flex:none}.at-sub nav a,.at-sub .btn{flex:none}.at-sub .sp{display:none}.fl-top>select,.fl-top>.search{max-width:none!important;flex:1 1 100%!important;min-width:0!important}.fl-top>span[style*='flex:1']{display:none}.fl-top>.chip,.fl-top>.btn{flex:1 1 auto;justify-content:center}.cx{grid-template-columns:1fr;height:auto;border-radius:var(--r3)}.cx-l{border-right:0}.cx.open .cx-l{display:none}.cx:not(.open) .cx-m{display:none}.cx-list{max-height:none}.cx-th{max-height:60vh}.cx-back{display:inline-grid}.cx-mh{flex-wrap:wrap;gap:10px}.cx-mh .ti{flex:1 1 calc(100% - 110px)}.cx-mh>.btn{flex:1 1 0;justify-content:center}.fl-sum{grid-template-columns:1fr 1fr}.su-3{grid-template-columns:1fr}.su-4{grid-template-columns:1fr 1fr}.hm{grid-template-columns:28px repeat(24,minmax(0,1fr));gap:2px}.su-bars div{grid-template-columns:96px minmax(0,1fr) 32px 52px;gap:8px}.at-sub nav a{height:34px;padding:0 10px;font-size:13px}}
`;document.head.appendChild(css);

/* ---------- dados ---------- */
const SET=[['vendas','Vendas'],['suporte','Suporte'],['financeiro','Financeiro'],['sem','Sem setor']];
const setN=k=>(SET.find(x=>x[0]===k)||SET[3])[1];
/* primeira resposta de uma pessoa: 30 minutos, ou o que a equipe escolher em Configurações do atendimento */
const SLA=()=>(S().at||{}).sla||30;
const TCOLS=[['aguardando','Aguardando atendimento','var(--area-3)'],['atendendo','Em atendimento','var(--area-2)'],['cliente','Aguardando cliente','var(--area-1)'],['resolvido','Resolvido','var(--area-4)']];
/* cada negócio com as suas */
const TC=()=>O().id==='viva'?['Consulta','Exame','Convênio','Pagamento','Reclamação','Outro']:['Pedido','Entrega','Pagamento','Cardápio','Reclamação','Outro'];
const TTYPE={cliente:['Do cliente','user'],interno:['Interno','building-2'],acomp:['Acompanhamento','layers']};
function ensure(){const s=S();if(s.at)return s;const o=O();
 s.list.forEach((c,i)=>{c.code=c.code||('A-'+(2412+i*7));c.set=c.set||'sem';c.un=c.un??0;c.mail=c.mail||'';c.orig=c.orig||'Criado pela equipe';c.wait=c.wait||0});
 const D=(window.CVDADOS||{})[o.id]||{};
 s.tickets=(D.tickets||[]).map(t=>({...t,conv:(s.list.find(c=>c.n===t.who)||{}).id}));
 s.modelos=o.id==='viva'?[{id:'m1',n:'Confirmar consulta',k:'confirmar',x:'Sua consulta está confirmada. Chegue 10 minutos antes, por favor.',u:88,c:'Suporte'},{id:'m2',n:'Remarcar',k:'remarcar',x:'Sem problema. Quais dias e horários ficam melhores para você?',u:41,c:'Suporte'}]:[
  {id:'m1',n:'Prazo de encomenda',k:'prazo',x:'Para encomendas, a gente precisa de 48 horas de antecedência. Qual é a data e o horário que você precisa?',u:142,c:'Vendas'},
  {id:'m2',n:'Desconto para festa',k:'desconto',x:'Para pedidos acima de 200 unidades, consigo 8% de desconto. Quer que eu monte o orçamento?',u:96,c:'Vendas'},
  {id:'m3',n:'Item faltando no pedido',k:'faltou',x:'Sinto muito pelo item que faltou. Vou ver com a loja quando a reposição consegue sair e já te respondo.',u:41,c:'Suporte'},
  {id:'m4',n:'Mudança de endereço',k:'endereco',x:'Sem problema. Me passa o endereço novo com número e complemento que eu já atualizo aqui.',u:58,c:'Suporte'},
  {id:'m5',n:'Segunda via do boleto',k:'boleto',x:'Claro! Vou gerar a segunda via e mandar para o seu e-mail. Pode me confirmar o endereço?',u:23,c:'Financeiro'}
 ];
 s.notes={};s.at={st:'atendendo',ag:'todos',q:'',sel:null,sla:30,gone:{},ff:{set:'todos',ord:'antigo',so:'',tab:'aguardando'},tf:{set:'todos',cat:'todos',q:''},per:'7',fb:{}};
 return s}
const A2=()=>ensure().at;
/* assumir é um caminho só (Caixa de entrada e Fila): a conversa vira sua e o ticket dela anda junto. Devolve o desfazer */
function assumir(c){const s=ensure(),a={state:c.state,un:c.un,quem:c.quem},n=c.msgs.length,u=rmWait(c),tk=s.tickets.find(t=>t.conv===c.id&&t.col==='aguardando');
 c.state='eu';c.un=0;c.quem='';if(tk)tk.col='atendendo';c.msgs.push({w:'s',x:'Você assumiu o atendimento. O IAgente para de responder até você devolver.',at:Date.now()});
 return ()=>{Object.assign(c,a);c.msgs.length=n;if(tk)tk.col='aguardando';u()}}
/* quem abriu por um link de conversa e mexeu na lista volta ao endereço da Caixa de entrada, sem recarregar */
const livre=()=>{if(/^conversa-/.test(st.route)){history.replaceState(null,'','#conversas-clientes');st.route='conversas-clientes'}};
/* o foco segue a ação sem mexer na rolagem */
const foca=(...q)=>setTimeout(()=>{if(st.modal||st.drawer)return;for(const x of q){const e=document.querySelector(x);if(e&&e.getClientRects().length){e.focus({preventScroll:true});const l=e.closest('.cx-list');if(l){const a=e.getBoundingClientRect(),b=l.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)l.scrollTop+=a.top-b.top-(b.height-a.height)/2}return}}},40);
const stOf=c=>c.state==='novo'?'novo':c.state==='ok'?'encerrada':(c.state==='espera'&&!O().clients.includes(c.n))?'encerrada':c.state==='espera'?'aguardando':'atendendo';
const left=c=>SLA()-c.wait;/* minutos que faltam para a primeira resposta */
const slaK=c=>{const l=left(c);return l<0?'over':l<=10?'near':'ok'};
const slaT=c=>{const l=left(c);return l<0?`passou ${faz(-l)}`:l===0?'vence agora':`faltam ${faz(l)}`};

/* o menu de Clientes agora é o mesmo de Conversas (tabs, em conversas.js) */
const top=cur=>head(cur);

/* ---------- caixa de entrada ---------- */
function msgs(c,a){const s=ensure();let out='',dia='';const qd=d=>{const k=fData(d);return k===fData(new Date())?'Hoje':k===fData(plusDays(-1))?'Ontem':k};
 c.msgs.forEach((m,i)=>{const h=hm(m),q=qd(h),aut=m.ag?AG(m.ag)||a:a;if(q!==dia){dia=q;out+=`<span class="cx-day">${q}</span>`}if(m.w==='s'){out+=`<div class="cv-sys">${ic('arrow-right-left','s')}${esc(m.x)}</div>`;return}
  const who=m.w==='c'?face({name:c.n},28):m.w==='me'?euAv(28,'font-size:11px'):face(aut,28);
  const k=c.id+':'+i,fb=s.at.fb[k];
  out+=`<div class="cv-b ${m.w!=='c'?'out':''} ${m.w==='me'?'me':''}">${who}<div class="cv-bw"><div class="small" style="margin:0 0 3px;display:flex;gap:6px;align-items:center;${m.w!=='c'?'justify-content:flex-end':''}">${m.w==='a'&&i<3?`<span class="cx-conf">${ic('badge-check','s')}Alta confiança</span>`:''}${m.w==='c'?esc(c.n.split(' ')[0]):m.w==='me'?'Você':esc(aut.name)} <time class="num">${fHora(h)}</time></div><div class="bb${m.au?' au':''}">${m.au?vpHtml('cx-'+k,m.au,{tr:esc(m.x),who:c.n.split(' ')[0]}):esc(m.x)}</div>${rxBar('cv:'+k,(cvRx[c.id]||{})[i])}${m.w==='a'?`<div class="cx-fb" style="justify-content:flex-end"><button data-act="cx-fb" data-k="${k}" data-v="1" aria-pressed="${fb===1}" aria-label="Boa resposta" data-tip="Boa resposta">${ic('thumbs-up','s')}</button><button data-act="cx-fb" data-k="${k}" data-v="-1" aria-pressed="${fb===-1}" aria-label="Resposta ruim" data-tip="Resposta ruim">${ic('thumbs-down','s')}</button><button data-act="cx-copy" data-k="${k}" aria-label="Copiar" data-tip="Copiar">${ic('copy','s')}</button></div>`:''}</div></div>`});
 return out}
const PAGESX={};
PAGESX.clientes=()=>{const s=ensure(),at=s.at,o=O();
 if(!s.list.length)return top('conversas-clientes')+emptyState('messages-square','Nenhuma conversa ainda','Quando alguém escrever para um IAgente, a conversa aparece aqui. Falta só ligar um canal.',`<a class="btn p" href="#conversas-canais">${ic('plug','s')}Ligar um canal</a>`);
 /* a busca olha todas as situações, sem ligar para acento: nome, telefone, código e o que foi dito */
 const q=hoNorm(at.q),bate=c=>!q||hoNorm([c.n,c.tel,c.code,c.mail].join(' ')).includes(q)||c.msgs.some(m=>m.w!=='s'&&hoNorm(m.x).includes(q));
 const vale=c=>(at.ag==='todos'||c.ag===at.ag)&&(!at.f_un||c.un)&&(!at.f_ext||!c.test)&&(!at.f_lig||c.ch==='telefone')&&bate(c);
 const cnt=k=>s.list.filter(c=>stOf(c)===k&&vale(c)).length,ordem=(a,b)=>stOf(a)==='aguardando'&&stOf(b)==='aguardando'?b.wait-a.wait:b.t-a.t;
 const L=s.list.filter(c=>(q||stOf(c)===at.st)&&vale(c)).sort((a,b)=>(b.state==='eu')-(a.state==='eu')||ordem(a,b));
 if(!at.sel||!byId(at.sel))at.sel=(L[0]||s.list[0]).id;
 const c=byId(at.sel),a=AG(c.ag)||IARA,mine=c.state==='eu',wait=c.state==='espera'&&o.clients.includes(c.n),d=s.draft[c.id]||'';
 const tk=s.tickets.find(t=>t.conv===c.id),nt=s.notes[c.id]||[];
 const trecho=x=>{const L=x.msgs.filter(m=>m.w!=='s'),u=L[L.length-1]||{x:'Sem mensagens'};if(!q||hoNorm(x.n).includes(q))return esc(u.x);const m=L.find(m=>hoNorm(m.x).includes(q));if(!m)return esc(u.x);const i=hoNorm(m.x).indexOf(q),d=Math.max(0,i-14);return (d?'…':'')+esc(m.x.slice(d,i))+'<mark>'+esc(m.x.slice(i,i+q.length))+'</mark>'+esc(m.x.slice(i+q.length))};
 const GRP=[['atendendo','Em atendimento'],['aguardando','Aguardando'],['encerrada','Encerradas']];
 const item=x=>{const ax=AG(x.ag)||IARA;return `<button class="cx-it" data-act="cx-sel" data-id="${x.id}" aria-current="${x.id===c.id}">${face({name:x.n},40)}<span style="min-width:0"><span class="nm" style="display:block">${esc(x.n)}</span><span class="pv" style="display:block">${trecho(x)}</span><span class="mt">${chip(x.ch)}${x.state==='eu'?`<span class="cx-tag me">${ic('user','s')}Você</span>`:x.state==='espera'&&o.clients.includes(x.n)?`<span class="cx-tag w">${ic('hand','s')}Espera</span>`:`<span class="cx-who">${com(x).f(14)}${esc(com(x).n.split(' ')[0])}</span>`}</span></span><span class="rt"><span class="small num ${stOf(x)==='aguardando'?'cx-w '+slaK(x):''}">${stOf(x)==='aguardando'?faz(x.wait):hora(x.t)}</span>${x.un&&x.id!==c.id?`<span class="cx-un" aria-label="${x.un} não lidas">${x.un}</span>`:''}</span></button>`};
 return top('conversas-clientes')+`<div class="cx ${at.open?'open':''} ${at.ct?'ct':''} ${at.nr?'nr':''}" id="cx">
 <section class="cx-l" aria-label="Conversas"><div class="cx-lh"><div class="search">${ic('search','s')}<input class="inp" id="cx-q" placeholder="Buscar em todas as conversas" value="${esc(at.q)}" data-act-input="cx-q" aria-label="Buscar em todas as conversas: nome, telefone ou assunto"></div>
  <div class="cx-st" role="group" aria-label="Situação">${GRP.map(([k,l])=>`<button data-act="cx-st" data-k="${k}" aria-pressed="${!q&&at.st===k}">${l}<b>${cnt(k)}</b></button>`).join('')}</div>
  <div class="row" style="gap:8px"><select class="inp" style="flex:1" data-semsalvo data-act-change="cx-ag" aria-label="IAgente"><option value="todos">Todos os IAgentes</option>${o.agents.map(x=>`<option value="${x.id}" ${at.ag===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn s sm" data-act="pop" data-pop="cx-filt" data-id="f" style="height:var(--h)">${ic('list-filter','s')}Filtros</button></div></div>
  <div class="cx-list">${q?GRP.map(([k,l])=>{const G=L.filter(c=>stOf(c)===k);return G.length?`<h3 class="cx-gh">${l}</h3>`+G.map(item).join(''):''}).join('')||`<div class="cx-nada"><b>Nada com “${esc(at.q)}”</b><span>Procurei em todas as conversas, inclusive nas encerradas.</span><button class="btn s sm" data-act="cx-qx">Limpar a busca</button></div>`:L.map(item).join('')||`<p class="small" style="padding:18px;text-align:center">Nenhuma conversa aqui.</p>`}</div></section>
 <section class="cx-m" aria-label="Conversa com ${esc(c.n)}"><div class="cx-mh"><button class="iconbtn cx-back" data-act="cx-back" aria-label="Voltar para a lista">${ic('arrow-left')}</button>${face({name:c.n},40)}<div class="ti"><button type="button" class="cx-quem" data-act="cx-ct" aria-label="Ver os dados de ${esc(c.n)}"></button><b>${esc(c.n)}</b><div class="small">${chip(c.ch)}<span class="cx-code" data-tip="Código do atendimento">${c.code}</span><span class="cx-stt ${wait?'cx-w '+slaK(c):''}">${mine?'Com você':wait?`Espera<span class="ha"> há</span> ${matchMedia('(max-width:767px)').matches?faz(c.wait).replace(/h (\d+)min/,(_,m)=>'h'+m.padStart(2,'0')):faz(c.wait)}`:c.state==='novo'?'Contato novo':c.state==='ok'?'Encerrada':c.state==='eq'?'Com '+esc(c.quem):`<span class="ha">Conversando </span><span class="cf">com ${esc(a.name)}</span>`}</span></div></div>
  <button class="btn s sm cx-tr" data-act="cx-transfer" data-id="${c.id}" aria-label="Transferir">${ic('arrow-right-left','s')}<span class="lb">Transferir</span></button>${mine?`<button class="btn s sm cx-dv" data-act="cv-back" data-id="${c.id}">${ic('bot','s')}${voltaL(c)}</button>`:''}<button class="iconbtn cx-ctb" data-act="cx-ct" aria-label="Mostrar ou esconder os dados de ${esc(c.n)}" aria-pressed="${!at.nr}" data-tip="Dados do contato">${ic('contact-round')}</button><button class="iconbtn" data-act="pop" data-pop="cx-more" data-id="${c.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div>${mine?`<div class="cx-bar"><span>Com você</span><button type="button" data-act="cv-back" data-id="${c.id}">${voltaL(c)}</button></div>`:''}
  <div class="cx-th" id="cxth" aria-live="polite">${msgs(c,a)}</div>
  <div class="cx-cp">${mine?`<form data-form="cx-send" data-semsalvo data-id="${c.id}" style="position:relative;display:flex;flex-direction:column;gap:8px"><label class="sr" for="cx-t">Sua resposta</label><textarea class="inp" id="cx-t" aria-autocomplete="list" data-act-input="cv-draft" data-id="${c.id}" placeholder="${matchMedia('(max-width:767px)').matches?NOCEL[c.ch]||'Escreva a mensagem':`Escreva para ${esc(c.n.split(' ')[0])}. Digite / para usar um modelo`}">${esc(d)}</textarea><button type="button" class="cx-mais" data-act="pop" data-pop="cx-plus" data-id="${c.id}" aria-label="Sugerir, modelos, anexo e emoji" aria-haspopup="menu">${ic('plus')}</button><button type="button" class="cx-sug" data-act="cv-suggest" data-id="${c.id}" aria-label="Sugerir resposta">${ic('sparkles')}</button><div class="spread"><span class="row" style="gap:4px"><button class="btn g sm" type="button" data-act="cv-suggest" data-id="${c.id}">${ic('sparkles','s')}Sugerir</button><button class="btn g sm" type="button" data-act="pop" data-pop="cx-mod" data-id="${c.id}">${ic('file-text','s')}Modelos</button><button class="iconbtn" type="button" data-act="chat-attach" aria-label="Anexar arquivo" data-tip="Anexar">${ic('paperclip','s')}</button><button class="iconbtn" type="button" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="cx-t" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile','s')}</button></span><button class="btn p cx-env" type="submit">${ic('send','s')}<span class="lb">Enviar por ${CH[c.ch][0]}</span></button></div>${s.sug[c.id]&&d?`<p class="small cx-sg">${ic('info','s')}Sugestão da Iara.<span class="ha"> Nada foi enviado:</span> <span class="cf">confira antes de mandar.</span></p>`:''}</form>`
   :`${wait?`<div class="cx-pede">${ic('hand','s')}<span><b>${esc(c.why)}</b>${c.pede?`<small>${esc(c.pede)}</small>`:''}</span></div>`:''}<div class="cx-lock"><span>${wait?'':ic('lock','s')}${wait?`${esc(a.name)} parou de responder e chamou a equipe.`:c.state==='novo'?`Ainda não há conversa com ${esc(c.n)}. Para mandar a primeira mensagem, assuma.`:c.state==='ok'?'Conversa encerrada. Para escrever de novo, assuma.':c.state==='eq'?`${esc(c.quem)} está cuidando desta conversa. Para escrever, assuma o atendimento.`:`${esc(a.name)} está respondendo. Para escrever, assuma o atendimento.`}</span><button class="btn p sm" data-act="cx-take" data-id="${c.id}">${ic('headphones','s')}Assumir atendimento</button></div>`}</div></section>
 <button class="cx-scrim" data-act="cx-ct" aria-label="Fechar dados do contato" tabindex="-1"></button><section class="cx-r" aria-label="Contato"><div class="cx-sh"><span class="cx-grab"></span><b>Dados do contato</b><button class="iconbtn" data-act="cx-ct" aria-label="Fechar">${ic('x')}</button></div><div class="cx-rb">
  <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px">${face({name:c.n},64)}<b style="font-size:16px">${esc(c.n)}</b>${chip(c.ch)}</div>
  <div><h4>Dados</h4><div class="cx-kv"><div class="cx-cod">${ic('hash','s')}<span><small>Atendimento</small><span class="num">${c.code}</span></span></div><div>${ic('phone','s')}<span><small>Telefone</small><span class="num">${c.tel}</span></span></div>${c.mail?`<div>${ic('mail','s')}<span><small>E-mail</small><span class="cx-ml">${esc(c.mail)}</span></span></div>`:''}<div>${ic('megaphone','s')}<span><small>Origem</small>${esc(c.orig)}</span></div><div>${ic('layers','s')}<span><small>Setor</small>${setN(c.set)}</span></div></div><div style="margin-top:10px">${crmBt(c)}</div></div>
  <div><h4>Ticket</h4>${tk?`<a class="cx-tk" href="#conversas-tickets">${ic('ticket','s')}<span style="flex:1;min-width:0"><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tk.t)}</span><span class="small">${TCOLS.find(x=>x[0]===tk.col)[1]}</span></span></a>`:`<button class="btn s sm" data-act="cx-newtk" data-id="${c.id}">${ic('plus','s')}Criar ticket</button>`}</div>
  <div><h4>Notas</h4><div style="display:flex;flex-direction:column;gap:6px">${nt.map(n=>`<div class="cx-note">${esc(n.x)}<small>Você · ${n.h}</small></div>`).join('')}<form data-form="cx-note" data-id="${c.id}" class="row" style="gap:6px"><label class="sr" for="cx-n">Nova nota</label><input class="inp" id="cx-n" placeholder="Nota só para a equipe" style="flex:1" data-semsalvo data-act-input="cx-n" data-id="${c.id}" value="${esc((s.notaD||{})[c.id]||'')}" aria-describedby="cx-nr" autocomplete="off"><button class="btn s sm" type="submit" style="height:var(--h)">Salvar</button></form><p class="small" id="cx-nr" ${(s.notaD||{})[c.id]?'':'hidden'}>Rascunho guardado. A equipe só vê depois de salvar.</p></div></div>
  <div><h4>Conversas anteriores</h4>${c.ant?`<div class="cx-note">${fData(plusDays(-c.ant[0]))} · ${esc(c.ant[1])}</div>`:`<p class="small">Primeira conversa com este contato.</p>`}</div>
 </div></section></div>`};

/* ---------- fila ---------- */
/* Quem espera há mais tempo vem sozinho no alto, com o tempo em número grande, o que a pessoa disse e o que resolve.
   Os outros descem numa lista em que a barra mostra a espera e a linha tracejada mostra o prazo. */
PAGESX.fila=()=>{const s=ensure(),at=s.at,f=at.ff,o=O(),T=SLA(),W=s.list.filter(c=>stOf(c)==='aguardando'),sai=c=>at.gone[c.id]&&stOf(c)!=='aguardando';
 const cnt=k=>s.list.filter(c=>stOf(c)===({aguardando:'aguardando',andamento:'atendendo',resolvido:'encerrada'})[k]).length;
 const over=W.filter(c=>slaK(c)==='over').length,near=W.filter(c=>slaK(c)==='near').length,med=W.length?Math.round(W.reduce((x,c)=>x+c.wait,0)/W.length):0;
 const passa=c=>(f.set==='todos'||c.set===f.set)&&(!f.ch||f.ch==='todos'||c.ch===f.ch);
 const CHS=Object.entries(CH).filter(([k])=>s.list.some(c=>c.ch===k)),filtrado=f.set!=='todos'||(f.ch&&f.ch!=='todos')||f.so;
 const bar=`<div class="fq-bar"><div class="cx-st" role="group" aria-label="Situação">${[['aguardando','Esperando'],['andamento','Atendendo'],['resolvido','Encerradas']].map(([k,l])=>`<button data-act="fl-tab" data-k="${k}" aria-pressed="${f.tab===k}">${l}<b>${cnt(k)}</b></button>`).join('')}</div><span class="sp"></span>
  <span class="fq-sel"><select class="inp" data-semsalvo data-act-change="fl-set" id="fl-set" aria-label="Setor"><option value="todos">Todos os setores</option>${SET.map(([k,l])=>`<option value="${k}" ${f.set===k?'selected':''}>${l}</option>`).join('')}</select>
  <select class="inp" data-semsalvo data-act-change="fl-ch" id="fl-ch" aria-label="Canal"><option value="todos">Todos os canais</option>${CHS.map(([k,l])=>`<option value="${k}" ${f.ch===k?'selected':''}>${l[0]}</option>`).join('')}</select>
  <select class="inp" data-semsalvo data-act-change="fl-ord" id="fl-ord" aria-label="Ordem"><option value="antigo" ${f.ord==='antigo'?'selected':''}>Espera há mais tempo</option><option value="novo" ${f.ord==='novo'?'selected':''}>Chegou por último</option><option value="nome" ${f.ord==='nome'?'selected':''}>Nome</option></select></span></div>`;
 if(f.tab!=='aguardando'){const L=s.list.filter(c=>stOf(c)===(f.tab==='andamento'?'atendendo':'encerrada')&&passa(c)).sort(f.ord==='nome'?(a,b)=>a.n.localeCompare(b.n):f.ord==='novo'?(a,b)=>b.t-a.t:(a,b)=>a.t-b.t);
  return top('conversas-fila')+bar+(L.length?`<ul class="fq-l simples">${L.map(c=>{const a=AG(c.ag)||IARA,u=c.msgs.filter(m=>m.w!=='s').slice(-1)[0];return `<li class="fq-r"><span class="fq-q">${face({name:c.n},36)}<span><b>${esc(c.n)}</b>${chip(c.ch)}</span></span><span class="fq-y"><span class="one">${esc(u?u.x:'')}</span></span><span class="fq-with">${com(c).f(20)}${c.state==='ok'?'Resolvida com ':'Com '}${esc(com(c).n)}</span><span class="small num fq-h">${hora(c.t)}</span><span class="fq-a"><button class="btn s sm" data-act="fl-go" data-id="${c.id}">Abrir<span class="sr"> a conversa com ${esc(c.n)}</span></button></span></li>`}).join('')}</ul>`
   :emptyState('circle-check',f.tab==='andamento'?'Ninguém em atendimento':'Nada encerrado ainda',filtrado?'Nenhuma conversa com esses filtros.':'As conversas aparecem aqui quando mudam de situação.',filtrado?`<button class="btn s" data-act="fl-limpa">Limpar filtros</button>`:''))}
 const L=s.list.filter(c=>(stOf(c)==='aguardando'||sai(c))&&passa(c)&&(!f.so||slaK(c)===f.so)).sort(f.ord==='nome'?(a,b)=>a.n.localeCompare(b.n):f.ord==='novo'?(a,b)=>a.wait-b.wait:(a,b)=>b.wait-a.wait);
 if(!L.length)return top('conversas-fila')+bar+(filtrado&&W.length?emptyState('list-filter','Ninguém espera com esses filtros',`${W.length} ${W.length===1?'pessoa espera':'pessoas esperam'} fora deles.`,`<button class="btn s" data-act="fl-limpa">Limpar filtros</button>`):emptyState('circle-check','Ninguém esperando você',`Quando um IAgente precisar da equipe, a pessoa entra aqui com o motivo. O prazo combinado é de ${faz(T)}.`,`<a class="btn s" href="#conversas-clientes">Ver todas as conversas</a>`));
 /* o destaque é o primeiro da ordem escolhida; na busca por nome ele sai e fica só a lista */
 const h=f.ord==='nome'?null:L.find(c=>c.id===at.hero&&sai(c))||L.find(c=>!sai(c))||L[0],R=L.filter(c=>c!==h),prox=R.find(c=>!sai(c));
 const max=Math.max(T*1.6,...R.map(c=>c.wait)),pc=v=>Math.min(100,Math.round(v/max*1000)/10),nome=c=>esc(c.n.split(' ')[0].length<3||/^(Restaurante|Escola|Hotel|Família)$/.test(c.n.split(' ')[0])?c.n:c.n.split(' ')[0]);
 /* com filtro, o destaque é o primeiro só daquele recorte, e o rótulo diz qual */
 const onde=[f.set!=='todos'?(f.set==='sem'?'sem setor':'em '+setN(f.set)):'',f.ch&&f.ch!=='todos'?'por '+CH[f.ch][0]:'',''].filter(Boolean).join(', '),rot=(f.ord==='novo'?'Chegou por último':f.so==='near'?'Mais perto do prazo':'Espera há mais tempo')+(onde?' '+onde:'');
 const foi=c=>stOf(c)==='encerrada'?'Resolvida':'Com '+esc(com(c).n);
 const falas=c=>{const u=c.msgs.filter(m=>m.w==='c');return u.slice(-1)[0]};
 const hero=h?(()=>{const k=slaK(h),fora=sai(h),u=falas(h),big=h.wait>=60?`${Math.floor(h.wait/60)}<small>h</small>${h.wait%60?` ${String(h.wait%60).padStart(2,'0')}<small>min</small>`:''}`:`${h.wait}<small>min</small>`;
  return `<section class="fq-now ${fora?'fora':k}" aria-label="${rot}"><div class="fq-w"><span class="fq-lb">${fora?'Atendida':rot}</span><b class="fq-t num">${big}</b><span class="fq-s">${fora?'saiu da fila':slaT(h)+(k==='over'?' do prazo':k==='near'?' para o prazo':' de prazo')}</span></div>
  <div class="fq-c"><div class="fq-cq">${face({name:h.n},44)}<div><b>${esc(h.n)}</b><span class="fq-m">${chip(h.ch)}<span>${setN(h.set)}</span><span class="cx-code">${h.code}</span></span></div></div>${u?`<blockquote>“${esc(u.x)}”</blockquote>`:''}<p class="fq-pq"><b>${esc(h.why)}.</b> ${esc(h.pede||'')}</p></div>
  <div class="fq-b">${fora?`<span class="cv-done ok">${ic('circle-check','s')}${foi(h)}</span>${prox?`<button class="btn s" data-act="fl-next">Ver o próximo: ${nome(prox)}</button>`:''}`:`<button class="btn p" data-act="fl-take" data-id="${h.id}">${ic('headphones','s')}Atender ${nome(h)}</button><div class="fq-b2"><button class="btn g sm" data-act="fl-ok" data-id="${h.id}">${ic('check','s')}Resolver</button><button class="btn g sm" data-act="cx-transfer" data-id="${h.id}">${ic('arrow-right-left','s')}Transferir</button></div>`}</div></section>`})():'';
 const linha=c=>{const k=slaK(c),fora=sai(c);return `<li class="fq-r ${fora?'fora':k}"><span class="fq-e"><span class="fq-n"><b class="num">${faz(c.wait)}</b><small>${fora?'saiu da fila':slaT(c)}</small></span><span class="fq-tr" aria-hidden="true"><i class="b" style="width:${pc(Math.min(c.wait,T))}%"></i>${c.wait>T?`<i class="x" style="left:${pc(T)}%;width:${pc(c.wait)-pc(T)}%"></i>`:''}</span></span>
  <span class="fq-q">${face({name:c.n},36)}<span><b>${esc(c.n)}</b><span class="fq-m">${chip(c.ch)}<span>${setN(c.set)}</span></span></span></span><span class="fq-y"><b>${esc(c.why)}</b><span class="one">${esc(c.pede||(falas(c)||{}).x||'')}</span></span>
  <span class="fq-a">${fora?`<span class="cv-done ok">${ic('circle-check','s')}${foi(c)}</span>`:`<button class="btn g sm" data-act="fl-ok" data-id="${c.id}">${ic('check','s')}Resolver<span class="sr"> a conversa com ${esc(c.n)}</span></button><button class="btn s sm" data-act="fl-take" data-id="${c.id}">Atender<span class="sr"> ${esc(c.n)}</span></button>`}</span></li>`};
 const so=[['over','Passaram do prazo',over],['near','Perto do prazo',near]].filter(x=>x[2]||f.so===x[0]);
 return top('conversas-fila')+bar+hero+(R.length||f.so?`<div class="fq-h2"><h2>${h?'Depois, nesta ordem':'Todos que esperam'}</h2><span class="small">espera média de ${faz(med)}</span><span class="sp"></span>${so.map(([k,l,n])=>`<button class="chip fq-f ${k}" data-act="fl-so" data-k="${k}" aria-pressed="${f.so===k}"><i aria-hidden="true"></i>${l}<b class="num">${n}</b></button>`).join('')}</div>`:'')+(R.length?`<div class="fq-lw" style="--sla:${pc(T)/100}"><div class="fq-ax" aria-hidden="true"><span class="fq-e"><span class="fq-n"></span><span class="fq-tr"><em>prazo ${faz(T)}</em></span></span></div><ul class="fq-l">${R.map(linha).join('')}</ul></div>`:'')+`<p class="small fq-ft">O prazo é de ${faz(T)} para a primeira resposta de uma pessoa. <button class="lk" data-act="at-cfg">Mudar o prazo</button></p>`};

/* ---------- tickets ---------- */
PAGESX.tickets=()=>{const s=ensure(),f=s.at.tf;
 const L=s.tickets.filter(t=>(f.set==='todos'||t.set===f.set)&&(f.cat==='todos'||t.cat===f.cat)&&(!f.ty||f.ty==='todos'||t.ty===f.ty)&&hoNorm(t.t+' '+t.who).includes(hoNorm(f.q)));
 const card=t=>`<div class="tq-card" draggable="true" data-tq="${t.id}" tabindex="0" role="button" data-act="tq-open" data-id="${t.id}" aria-label="Ticket ${esc(t.t)}"><span class="k">${ic(TTYPE[t.ty][1],'s')}${TTYPE[t.ty][0]}${t.n?` · ${t.n} conversas`:''}</span><b>${esc(t.t)}</b><span class="tq-meta"><span class="pr ${t.pr}">${ic(t.pr==='alta'?'arrow-up':t.pr==='media'?'minus':'arrow-down','s')}${{alta:'Alta',media:'Média',baixa:'Baixa'}[t.pr]}</span>${t.lv==='N2'?'<span class="lv" data-tip="Precisa de alguém com mais acesso para resolver">Especialista</span>':''}<span>${esc(t.who)} · ${esc(t.cat)}</span></span><button class="iconbtn tq-mn" data-act="pop" data-pop="tq-move" data-id="${t.id}" aria-label="Mover ${esc(t.t)}" data-tip="Mover para">${ic('ellipsis','s')}</button></div>`;
 return top('conversas-tickets')+`<div class="fl-top"><select class="inp" style="max-width:170px" data-semsalvo data-act-change="tq-set" aria-label="Setor"><option value="todos">Todos os setores</option>${SET.map(([k,l])=>`<option value="${k}" ${f.set===k?'selected':''}>${l}</option>`).join('')}</select><select class="inp" style="max-width:190px" data-semsalvo data-act-change="tq-ty" aria-label="Tipo"><option value="todos">Todos os tipos</option>${Object.entries(TTYPE).map(([k,v])=>`<option value="${k}" ${f.ty===k?'selected':''}>${v[0]}</option>`).join('')}</select><select class="inp" style="max-width:190px" data-semsalvo data-act-change="tq-cat" aria-label="Categoria"><option value="todos">Todas as categorias</option>${TC().map(k=>`<option ${f.cat===k?'selected':''}>${k}</option>`).join('')}</select><div class="search" style="flex:1;min-width:180px;max-width:320px">${ic('search','s')}<input class="inp" id="tq-q" placeholder="Buscar ticket" value="${esc(f.q)}" data-act-input="tq-q" aria-label="Buscar ticket por título ou contato"></div><span style="flex:1"></span><button class="iconbtn" type="button" data-act="tq-como" data-tip="Arraste o cartão entre as colunas ou use o menu do cartão" aria-label="Como mover um ticket">${ic('info','s')}</button><button class="btn g sm" data-act="tq-cats">${ic('tag','s')}Categorias</button><button class="btn p sm" data-act="tq-new">${ic('plus','s')}Novo ticket</button></div>
 <div class="tk-bwrap"><div class="tk-board" id="tq-board" style="grid-template-columns:repeat(4,minmax(220px,1fr))">${TCOLS.map(([k,l,c])=>{const it=L.filter(t=>t.col===k);return `<section class="tk-col" style="--c:${c}" data-col="${k}" aria-label="${l}"><h3>${l}<span class="small num">${it.length}</span></h3><div class="tk-cards">${it.map(card).join('')||`<p class="small" style="padding:4px">Nada aqui.</p>`}</div></section>`}).join('')}</div></div>`};
function tqMove(id,col){const s=ensure(),t=s.tickets.find(x=>x.id===id);if(!t||t.col===col)return;const old=t.col;t.col=col;st.pop=null;render();toast(`Ticket movido para ${TCOLS.find(x=>x[0]===col)[1]}`,()=>{t.col=old;render()})}
document.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('.tq-card');if(c&&e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openDrawer({k:'tq',id:c.dataset.tq})}});
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-tq]');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.tq);e.dataTransfer.effectAllowed='move';c.classList.add('drag')});
document.addEventListener('dragend',e=>{document.querySelectorAll('.tq-card.drag').forEach(x=>x.classList.remove('drag'));document.querySelectorAll('.tk-col.over').forEach(x=>x.classList.remove('over'))});
document.addEventListener('dragover',e=>{const col=e.target.closest&&e.target.closest('#tq-board .tk-col');if(!col)return;e.preventDefault();document.querySelectorAll('.tk-col.over').forEach(x=>x!==col&&x.classList.remove('over'));col.classList.add('over')});
document.addEventListener('drop',e=>{const col=e.target.closest&&e.target.closest('#tq-board .tk-col');if(!col)return;e.preventDefault();tqMove(e.dataTransfer.getData('text/plain'),col.dataset.col)});

/* ---------- painel de suporte ---------- */
PAGESX.suporte=()=>{if(!ensure().list.length)return top('conversas-suporte')+emptyState('chart-column','Os números aparecem com a primeira conversa','Aqui você vê quantas conversas chegam, quanto tempo esperam e quem responde.',`<a class="btn p" href="#conversas-canais">${ic('plug','s')}Ligar um canal</a>`);const s=ensure(),per=s.at.per,m={'7':1,'14':2,'30':4.3}[per]||1;const n=v=>Math.round(v*m);
 const HC=HN.conversas({dias:{'7':7,'14':14,'30':30}[per]||7}),tot=HC.n,chs=Object.entries(HC.porCanal).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[HN.CANAIS[k],v]),hum=HC.eq,ab=Math.min(tot,s.list.filter(c=>stOf(c)!=='encerrada').length);
 const tkc=TCOLS.map(([k,l,c])=>[l,s.tickets.filter(t=>t.col===k).length,c]);
 const H=[0,0,0,0,0,0,1,2,4,6,7,6,5,6,7,8,9,10,8,5,3,2,1,0];const D=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];const peak=H.indexOf(Math.max(...H));
 const info=t=>`<button class="su-info" data-tip="${t}" aria-label="${t}">${ic('info','s')}</button>`;
 const qs=HN.dividir(tot,[52,41,19,14]),sets=[['Vendas',qs[0],'+12%','up'],['Suporte',qs[1],'-8%','dn'],['Financeiro',qs[2],'+3%','up'],['Sem setor',qs[3],'-20%','dn']],mx=Math.max(1,...sets.map(x=>x[1]));
 const qa=HN.dividir(tot,[34,27,21,12,8,24]),asn={sabor:['Encomenda para festa','Prazo de entrega','Desconto','Item faltando','Segunda via de boleto'],viva:['Marcar consulta','Remarcar horário','Convênio aceito','Preparo de exame','Segunda via de recibo']}[O().id]||['Preço e orçamento','Prazo','Horário de funcionamento','Mudar um pedido','Segunda via de boleto'],subj=[[asn[0],qa[0],'+18%','up'],[asn[1],qa[1],'-5%','dn'],[asn[2],qa[2],'+9%','up'],[asn[3],qa[3],'-30%','dn'],[asn[4],qa[4],'0%','']],mx2=Math.max(1,...subj.map(x=>x[1]));
 return top('conversas-suporte')+`<div class="cvp-top">${qualPn('conversas-suporte')}<span style="flex:1"></span><div class="seg" role="group" aria-label="Período">${[['7','7 dias'],['14','14 dias'],['30','30 dias'],['p','Escolher datas']].map(([k,l])=>`<button aria-pressed="${per===k}" data-act="ps-per" data-k="${k}">${l}</button>`).join('')}</div></div>
 <div class="su-g">
  <section class="su-b" style="grid-column:span 7"><h3>${ic('message-square','s')}Conversas no período<span class="sp"></span>${info('Toda conversa que começou no período, em qualquer canal')}</h3><div class="su-k">${nfmt(tot)}</div><div class="su-chips">${chs.map(([l,v])=>`<span>${l}<b>${v}</b></span>`).join('')}<span>Abertas agora<b>${ab}</b></span><span>Encerradas<b>${nfmt(tot-ab)}</b></span></div></section>
  <section class="su-b" style="grid-column:span 5"><h3>${ic('headphones','s')}Assumidas por pessoas<span class="sp"></span>${info('Conversas em que alguém da equipe assumiu no lugar do IAgente')}</h3><div class="su-k">${hum}</div><p class="small" style="margin-top:6px">${tot?Math.round(hum/tot*100):0}% das conversas. As outras ficaram com os IAgentes do começo ao fim.</p></section>
  <section class="su-b" style="grid-column:span 12"><h3>${ic('ticket','s')}Tickets por etapa<span class="sp"></span>${info('Quantos tickets estão em cada coluna agora')}</h3><div class="su-4">${tkc.map(([l,v,c])=>`<div style="--c:${c}"><span class="small">${l}</span><b>${v}</b></div>`).join('')}</div></section>
  <section class="su-b" style="grid-column:span 5"><h3>${ic('timer','s')}Tempo até uma pessoa atender<span class="sp"></span>${info('Desde que o IAgente passou a conversa até alguém responder')}</h3><div class="su-3"><div><span class="small">Metade em até</span><b>11 min</b></div><div><span class="small">Média</span><b>14 min</b></div><div><span class="small">90% em até</span><b>32 min</b></div></div><p class="small" style="margin-top:12px">O prazo combinado é ${faz(SLA())}. 9 de cada 10 ficam dentro.</p><div style="margin-top:16px"><div class="small" style="display:flex;justify-content:space-between;margin-bottom:6px"><span>Dentro do prazo</span><span class="num">91%</span></div><div style="height:8px;border-radius:4px;background:var(--s3);overflow:hidden"><i style="display:block;height:100%;width:91%;background:var(--area-4)"></i></div><div class="small" style="display:flex;justify-content:space-between;margin:12px 0 6px"><span>Prazo passou</span><span class="num">9%</span></div><div style="height:8px;border-radius:4px;background:var(--s3);overflow:hidden"><i style="display:block;height:100%;width:9%;background:var(--risk)"></i></div></div></section>
  <section class="su-b" style="grid-column:span 7"><h3>${ic('calendar-clock','s')}Horários mais cheios<span class="sp"></span>${info('Cada quadrado é uma hora do dia. Quanto mais forte o verde, mais conversas novas')}</h3><div class="hm" role="img" aria-label="Mapa de horários: o pico é às ${peak}h, de segunda a sexta"><span></span>${H.map((x,h)=>`<span style="justify-content:center">${h%6===0?h+'h':''}</span>`).join('')}${D.map((d,di)=>`<span>${d}</span>`+H.map(v=>{const w=di>=5?.45:1;const a=Math.min(1,(v*w)/10);return `<i style="opacity:${(0.08+a*.92).toFixed(2)}"></i>`}).join('')).join('')}</div><p class="small" style="margin-top:10px">Pico às <b>${peak}h</b>, de segunda a sexta. Vale ter alguém de plantão das 16h às 18h.</p></section>
  <section class="su-b" style="grid-column:span 6"><h3>${ic('layers','s')}Atendimentos por setor<span class="sp"></span>${info('Em qual setor cada conversa terminou')}</h3><div class="su-bars">${sets.map(([l,v,tr,d])=>`<div><span>${l}</span><i style="width:${Math.round(v/mx*100)}%"></i><span class="num small">${v}</span><span class="su-tr">${d?ic(d==='up'?'arrow-up':'arrow-down','s'):''}${tr==='0%'?'igual':tr.replace(/^[+-]/,'')}</span></div>`).join('')}</div><p class="small su-cmp">Conversas em cada um. A seta compara com ${({7:'os 7',14:'os 14',30:'os 30'})[per]||'os'} dias anteriores.</p></section>
  <section class="su-b" style="grid-column:span 6"><h3>${ic('tag','s')}Assuntos mais frequentes<span class="sp"></span>${info('A Iara agrupa as conversas pelo assunto principal. A seta compara com o período anterior')}</h3><div class="su-bars">${subj.map(([l,v,tr,d])=>`<div><span>${l}</span><i style="width:${Math.round(v/mx2*100)}%;background:var(--area-2)"></i><span class="num small">${v}</span><span class="su-tr">${d?ic(d==='up'?'arrow-up':'arrow-down','s'):''}${tr==='0%'?'igual':tr.replace(/^[+-]/,'')}</span></div>`).join('')}</div><p class="small su-cmp">Conversas em cada um. A seta compara com ${({7:'os 7',14:'os 14',30:'os 30'})[per]||'os'} dias anteriores.</p></section>
 </div>`};

/* ---------- modelos ---------- */
PAGESX.modelos=()=>{const s=ensure();
 return top('conversas-modelos')+`<div class="spread" style="margin-bottom:14px;gap:12px;flex-wrap:wrap"><div><b style="font-size:17px">Respostas prontas</b><p class="small">Para a equipe usar nas conversas. Digite / na resposta e o nome do modelo.</p></div><button class="btn p sm" data-act="md-new">${ic('plus','s')}Novo modelo</button></div>
 <div class="card">${s.modelos.map(m=>`<div class="md-it" data-act="md-edit" data-id="${m.id}"><div><div class="row" style="gap:8px;flex-wrap:wrap"><b style="font-weight:600">${esc(m.n)}</b><code>/${m.k}</code><span class="badge b-neu">${esc(m.c)}</span></div><p>${esc(m.x)}</p></div><div class="row" style="gap:6px"><span class="small num" data-tip="Vezes usado nos últimos 30 dias">${m.u} ${m.u===1?'uso':'usos'}</span><button class="iconbtn" data-act="md-edit" data-id="${m.id}" aria-label="Editar ${esc(m.n)}" data-tip="Editar">${ic('pencil','s')}</button><button class="iconbtn" data-act="md-del" data-id="${m.id}" aria-label="Apagar ${esc(m.n)}" data-tip="Apagar">${ic('trash-2','s')}</button></div></div>`).join('')}</div>`};

/* ---------- ligação com as páginas ---------- */
window.ATX={PAGESX,at:()=>A2(),tk:()=>ensure().tickets.filter(t=>t.col==='aguardando').length};
const OLD=PAGES['conversas-'];
PAGES['conversas-']=k=>PAGESX[k]?PAGESX[k]():OLD(k);
/* o endereço de uma conversa abre a Caixa de entrada com ela escolhida: uma tela só para a mesma conversa */
PAGES['conversa-']=id=>{const c=byId(id);if(!c)return notFound();const at=A2();at.sel=id;at.st=stOf(c);at.open=1;at.q='';return PAGESX.clientes()};
addEventListener('hashchange',()=>{if(st.route!=='conversas-fila'&&S().at){S().at.gone={};S().at.hero=null}});
const OT=TITLES['conversas-'];TITLES['conversas-']=k=>({clientes:'Conversas › Caixa de entrada',fila:'Conversas › Fila de atendimento',tickets:'Conversas › Tickets',suporte:'Conversas › Painel de suporte',modelos:'Conversas › Modelos'}[k]||OT(k));

POPS['cx-filt']=()=>{const at=A2();return `<div style="padding:6px 4px;display:flex;flex-direction:column;gap:2px;min-width:240px">${[['ext','Só clientes de fora','Esconde testes e contatos da equipe'],['lig','Quem atende ligações','Mostra só conversas por telefone'],['un','Só não lidas','']].map(([k,l,d])=>`<button class="pi" data-act="cx-ff" data-k="${k}">${ic(at['f_'+k]?'square-check':'square')}<span>${l}${d?`<span class="sub">${d}</span>`:''}</span></button>`).join('')}</div>`};
const NOCEL={whatsapp:'Mensagem no WhatsApp',instagram:'Mensagem no Instagram',site:'Mensagem no chat do site',email:'Responder por e-mail',telefone:'Mensagem por SMS'};
/* no celular, o que ajuda a escrever fica no "+", e cada painel abre no lugar dele */
POPS['cx-plus']=p=>`<button class="pi" data-act="cv-suggest" data-id="${p.id}">${ic('sparkles')}<span>Sugerir resposta<span class="sub">A Iara escreve, você confere</span></span></button>${[['cx-mod','file-text','Modelos',p.id],['chat-emoji','smile','Emoji','cmp']].map(([k,i,l,id])=>`<button class="pi" data-act="cx-plus-ir" data-k="${k}" data-id="${id}">${ic(i)}${l}</button>`).join('')}<button class="pi" data-act="chat-attach">${ic('paperclip')}Anexar arquivo</button>`;
A['cx-plus-ir']=el=>{const m=document.querySelector('.cx-mais');if(!m)return;const r=m.getBoundingClientRect();A.pop({dataset:{pop:el.dataset.k,id:el.dataset.id,to:'cx-t'},getBoundingClientRect:()=>r,getAttribute:()=>null})};
POPS['cx-more']=p=>`${matchMedia('(max-width:767px)').matches?`<button class="pi" data-act="cx-ct">${ic('contact-round')}Dados do contato</button>`:''}<button class="pi" data-act="cv-test" data-id="${p.id}">${ic('flask-conical')}${(byId(p.id)||{}).test?'Não é teste':'Marcar como teste'}</button><button class="pi" data-act="cv-export">${ic('download')}Baixar conversa</button><button class="pi" data-act="cx-newtk" data-id="${p.id}">${ic('ticket')}Criar ticket</button><button class="pi" data-act="cv-resolve" data-id="${p.id}">${ic('circle-check')}Encerrar conversa</button><hr><button class="pi" data-act="cv-internal" data-id="${p.id}">${ic('building-2')}<span>Isto não é um cliente<span class="sub">Move para Colegas e tira do CRM</span></span></button><button class="pi danger" data-act="cv-block" data-id="${p.id}">${ic('ban')}Bloquear contato</button>`;
POPS['cx-mod']=p=>`<div class="md-pick">${ensure().modelos.map(m=>`<button class="pi" data-act="md-ins" data-id="${p.id}" data-m="${m.id}">${ic('file-text')}<span>${esc(m.n)}<span class="sub">/${m.k}</span></span></button>`).join('')}</div>`;
POPS['tq-move']=p=>{const t=ensure().tickets.find(x=>x.id===p.id);return `<div style="padding:4px 4px 2px" class="small">Mover para</div>${TCOLS.map(([k,l])=>`<button class="pi" data-act="tq-mv" data-id="${p.id}" data-c="${k}" ${t.col===k?'aria-current="true"':''}>${ic(t.col===k?'check':'arrow-right')}${l}</button>`).join('')}`};
/* quem pode receber: só IAgente no ar e que responde neste canal. Os outros aparecem apagados, com o porquê */
const CHID={whatsapp:'wa',site:'site',email:'mail',instagram:'ig',telefone:'tel'};
const naoPode=(a,c)=>{const S1={rascunho:'Ainda é rascunho',pausado:'Está em pausa',erro:'Está com erro',precisa:'Parou e espera você'}[a.status];if(S1)return S1;const k=CHID[c.ch],on=(a.b.onde.canais||[]).some(x=>x.id===k&&x.ok)||(k==='ig'||k==='tel')&&a.id===c.ag;return on?'':`Não responde por ${CH[c.ch][0]}`};
MODALS['cx-transfer']=m=>{const o=O(),c=byId(m.id),grp=(t,L)=>L.length?`<fieldset class="tr-g"><legend>${t}</legend><div class="grid2" style="gap:8px">${L.map(([k,l,f,d,no])=>`<label class="choice ${no?'no':''}"><input type="radio" name="tr" value="${k}" data-semsalvo data-act-change="cx-tr" ${no?'disabled':''} ${m.v===k?'checked':''}><span class="row" style="gap:10px;flex-wrap:nowrap">${f}<span><b>${esc(l)}</b><small>${esc(no||d||'')}</small></span></span></label>`).join('')}</div></fieldset>`:'';
 const P=o.members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n)&&x.r!=='leitor'&&x.n!==c.quem).slice(0,4).map(x=>['p:'+x.id,x.n,face({name:x.n},28),x.c]),ags=o.agents.filter(a=>!(c.state==='ia'&&a.id===c.ag)).map(a=>['a:'+a.id,a.name,face(a,28),a.role,naoPode(a,c)]).sort((x,y)=>!!x[4]-!!y[4]);
 return {wide:1,t:`Transferir ${esc(c.n)}`,b:`<p class="muted">Quem recebe vê tudo o que já foi dito.</p>${grp('Pessoa da equipe',P)}${grp('Setor, para quem estiver livre',SET.slice(0,3).filter(([k])=>!(c.state==='espera'&&c.set===k)).map(([k,l])=>['s:'+k,l,`<span class="ini" style="width:28px;height:28px">${ic('layers','s')}</span>`,'Volta para a Fila']))}${grp('IAgente',ags)}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" id="tr-ok" data-act="cx-dotransfer" data-id="${m.id}" ${m.v?'':'disabled'}>Transferir</button>`}};
MODALS['md-edit']=m=>{const e=m.err||{},cp=(k,l,v,ph,h)=>`<div class="field"><label for="md-${k}">${l}</label><input class="inp ${e[k]?'bad':''}" id="md-${k}" data-semsalvo data-act-input="md-in" data-k="${k}" value="${esc(v)}" placeholder="${ph}" ${e[k]?`aria-invalid="true" aria-describedby="md-e${k}"`:''}>${e[k]?`<span class="err" id="md-e${k}">${ic('circle-alert','s')}${esc(e[k])}</span>`:h?`<span class="help">${h}</span>`:''}</div>`;
 return {t:m.id?'Editar modelo':'Novo modelo',b:`${cp('n','Nome',m.n,'ex.: Prazo de entrega')}<div class="field"><label for="md-x">Resposta</label><textarea class="inp md-tx ${e.x?'bad':''}" id="md-x" data-semsalvo data-act-input="md-in" data-k="x" placeholder="Escreva o que a equipe costuma responder" ${e.x?'aria-invalid="true" aria-describedby="md-ex"':''}>${esc(m.x)}</textarea>${e.x?`<span class="err" id="md-ex">${ic('circle-alert','s')}${esc(e.x)}</span>`:''}</div>
  <div class="grid2">${cp('k','Atalho',m.k2,'prazo','Na conversa, digite / e esta palavra.')}<div class="field"><label for="md-c">Setor</label><select class="inp" id="md-c" data-semsalvo data-act-change="md-c">${[...SET.slice(0,3).map(x=>x[1]),'Geral'].map(x=>`<option ${x===m.c?'selected':''}>${x}</option>`).join('')}</select></div></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="md-save">${m.id?'Salvar':'Criar modelo'}</button>`}};
MODALS['tq-new']=()=>({t:'Novo ticket',b:`<div class="field"><label for="tq-t">O que precisa ser resolvido</label><input class="inp" id="tq-t" placeholder="${O().id==='viva'?'ex.: Trocar o horário da consulta de sábado':'ex.: Trocar o sabor do bolo de sábado'}"></div><div class="grid2"><div class="field"><label for="tq-c">Categoria</label><select class="inp" id="tq-c">${TC().map(k=>`<option>${k}</option>`).join('')}</select></div><div class="field"><label for="tq-p">Prioridade</label><select class="inp" id="tq-p"><option value="media">Média</option><option value="alta">Alta</option><option value="baixa">Baixa</option></select></div></div><div class="field"><label>Tipo</label>${Object.entries(TTYPE).map(([k,[l,i]],j)=>`<label class="choice" style="margin-bottom:6px"><input type="radio" name="tq-ty" value="${k}" ${j===0?'checked':''}><span><b>${l}</b><span>${{cliente:'O cliente acompanha e recebe aviso a cada mudança',interno:'Só a equipe vê, para outro time resolver',acomp:'Um problema que afeta vários clientes, com aviso para todos de uma vez'}[k]}</span></span></label>`).join('')}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="tq-add">Criar ticket</button>`});
MODALS['tq-cats']=()=>({t:'Categorias de ticket',b:`<p class="muted" style="margin-bottom:12px">Usadas para filtrar e no Painel de suporte.</p><div class="chips">${TC().map(k=>`<span class="chip">${ic('tag','s')}${k}</span>`).join('')}</div>`,f:`<button class="btn s" data-act="closemodal">Fechar</button>`});
const HS=[...Array(37)].map((_,i)=>{const t=360+i*30;return String(t/60|0).padStart(2,'0')+':'+(t%60?'30':'00')}),PASSA=['Cliente pede para falar com uma pessoa','Pedido de desconto acima do limite','Reclamação','Pergunta que o IAgente não sabe responder'];
const hOp=(L,v)=>L.map(h=>`<option ${h===v?'selected':''}>${h}</option>`).join('');
MODALS['at-cfg']=()=>({wide:1,t:'Configurações do atendimento',b:`<div class="field"><label for="ac-sla">Prazo para a primeira resposta de uma pessoa</label><select class="inp" id="ac-sla">${[[15,'15 minutos'],[30,'30 minutos'],[60,'1 hora'],[240,'4 horas']].map(([v,l])=>`<option value="${v}" ${SLA()===v?'selected':''}>${l}</option>`).join('')}</select><span class="help">Conta só dentro do horário de atendimento.</span></div><div class="field"><label>Horário de atendimento</label><div class="row" style="gap:8px"><select class="inp" id="ac-de" data-semsalvo data-act-change="ac-de" style="max-width:110px" aria-label="Começa">${hOp(HS.slice(0,-1),A2().de||'08:00')}</select><span class="small">até</span><select class="inp" id="ac-ate" data-semsalvo style="max-width:110px" aria-label="Termina">${hOp(HS.filter(h=>h>(A2().de||'08:00')),A2().ate||'18:00')}</select><span class="small">de segunda a sábado</span></div></div><div class="field"><label>Quando o IAgente passa para uma pessoa</label>${PASSA.map((x,i)=>`<label class="choice" style="margin-bottom:6px"><input type="checkbox" name="ac-p" data-semsalvo ${(A2().passa||[1,1,1,1])[i]?'checked':''}><span><b>${x}</b></span></label>`).join('')}</div><div class="field"><label>Setores</label><div class="chips">${SET.map(([k,l])=>`<span class="chip">${l}</span>`).join('')}</div></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="at-cfgsave">Salvar</button>`});
DRAWERS['tq']=d=>{const s=ensure(),t=s.tickets.find(x=>x.id===d.id);if(!t)return null;return {t:t.t,icon:'ticket',b:`<dl class="kv"><dt>Situação</dt><dd>${TCOLS.find(x=>x[0]===t.col)[1]}</dd><dt>Tipo</dt><dd>${TTYPE[t.ty][0]}</dd><dt>Quem pediu</dt><dd>${esc(t.who)}</dd><dt>Categoria</dt><dd>${esc(t.cat)}</dd><dt>Setor</dt><dd>${setN(t.set)}</dd><dt>Prioridade</dt><dd><span class="pr ${t.pr}">${{alta:'Alta',media:'Média',baixa:'Baixa'}[t.pr]}</span></dd><dt>Quem resolve</dt><dd>${t.lv==='N2'?'Um especialista':'A equipe da linha de frente'}</dd></dl>${t.conv?`<a class="btn s sm" href="#conversas-clientes" data-act="fl-go" data-id="${t.conv}" style="margin-top:14px">${ic('message-square','s')}Abrir a conversa</a>`:''}<div style="margin-top:20px"><div class="small" style="margin-bottom:8px">Mover para</div><div class="chips">${TCOLS.map(([k,l])=>`<button class="chip" aria-pressed="${t.col===k}" data-act="tq-mv" data-id="${t.id}" data-c="${k}">${l}</button>`).join('')}</div></div>`}};

const fitCx=()=>{const b=document.getElementById('cx');if(!b||matchMedia('(max-width:767px)').matches)return;const fr=document.querySelector('.frame');if(!fr)return;const fs=getComputedStyle(fr);if(!/(auto|scroll)/.test(fs.overflowY))return;const off=b.getBoundingClientRect().top-fr.getBoundingClientRect().top+fr.scrollTop;const h=Math.max(460,Math.floor(fr.clientHeight-off-24));b.style.setProperty('--cxh',h+'px')};
{const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);fitCx();const sb=document.querySelector('.at-sub'),ac=sb&&sb.querySelector('nav a[aria-current=page]');if(sb&&ac&&sb.scrollWidth>sb.clientWidth){const x=ac.offsetLeft-(sb.clientWidth-ac.offsetWidth)/2;if(Math.abs(sb.scrollLeft-x)>4)sb.scrollLeft=Math.max(0,x)}const t=document.getElementById('cxth');if(t&&!t.dataset.sc){t.dataset.sc=1;t.scrollTop=t.scrollHeight}return out}}
addEventListener('resize',fitCx);

Object.assign(A,{
 'cx-sel'(el){livre();const at=A2(),c=byId(el.dataset.id);at.sel=el.dataset.id;at.open=1;at.ct=0;if(c)c.un=0;render();foca('.cx-it[aria-current="true"]','.cx-back')},
 'cx-back'(){livre();A2().open=0;A2().ct=0;render();foca('.cx-it[aria-current="true"]')},
 'cx-ct'(){const at=A2();if(matchMedia('(min-width:1181px)').matches&&!matchMedia('(max-width:1180px)').matches){at.nr=!at.nr;render();return}at.ct=!at.ct;render()},
 'cx-st'(el){livre();const at=A2();at.st=el.dataset.k;at.sel=null;render()},
 'cx-ff'(el){livre();const at=A2();at['f_'+el.dataset.k]=!at['f_'+el.dataset.k];render()},
 'cx-fb'(el){const at=A2(),k=el.dataset.k,v=+el.dataset.v;at.fb[k]=at.fb[k]===v?0:v;render();toast(at.fb[k]===1?'Obrigado. A Iara usa isso para treinar o IAgente.':at.fb[k]===-1?'Anotado. A Iara vai olhar esta resposta.':'Avaliação retirada')},
 'cx-copy'(){toast('Resposta copiada')},
 'cx-qx'(){livre();A2().q='';render();focusSoon('#cx-q')},
 'cx-take'(el){if(rapido())return;const c=byId(el.dataset.id),undo=assumir(c),at=A2();at.st='atendendo';at.sel=c.id;render();focusSoon('#cx-t',1);toast('Você assumiu o atendimento',()=>{undo();at.st=stOf(c);render()})},
 'tq-como'(){toast('Arraste o cartão entre as colunas ou use o menu do cartão.')},
 'cx-transfer'(el){openModal({k:'cx-transfer',id:el.dataset.id})},
 'cx-dotransfer'(el){if(rapido())return;const s=ensure(),at=s.at,c=byId(el.dataset.id),v=(document.querySelector('input[name=tr]:checked')||{}).value||'',o=O();if(!v)return;const [t,id]=v.split(':');
  const nm=t==='p'?(o.members.find(x=>x.id===id)||{}).n:t==='s'?setN(id):(AG(id)||{}).name,a={state:c.state,ag:c.ag,set:c.set,quem:c.quem,why:c.why,pede:c.pede,wait:c.wait,un:c.un},n=c.msgs.length,cl=[...o.clients],tk=s.tickets.find(x=>x.conv===c.id&&x.col!=='resolvido'),tc=tk&&{col:tk.col,set:tk.set},h=document.querySelector('.fq-now [data-act="fl-ok"]'),fila=st.route==='conversas-fila';
  if(t==='s'){c.set=id;if(tk)tk.set=id;if(c.state!=='espera'){c.state='espera';c.wait=0;c.why='Transferida por você';c.pede=`Alguém de ${nm} assume daqui.`;c.quem='';if(!o.clients.includes(c.n))o.clients.push(c.n)}}
  else{rmWait(c);c.un=0;if(t==='p'){c.state='eq';c.quem=nm}else{c.state='ia';c.ag=id;c.quem=''}if(tk&&tk.col==='aguardando')tk.col='atendendo';if(fila){at.gone[c.id]=1;if(h&&h.dataset.id===c.id)at.hero=c.id}}
  st.modal=null;c.msgs.push({w:'s',x:`Você transferiu a conversa para ${nm}.`,at:Date.now()});if(!fila)at.st=stOf(c);render();foca(fila?'[data-act="fl-next"]':'.cx-it[aria-current="true"]','.fq-r [data-act="fl-take"]');
  toast(t==='s'?`${c.n} está na fila de ${nm}`:`${c.n} está com ${nm}`,()=>{Object.assign(c,a);c.msgs.length=n;o.clients.splice(0,o.clients.length,...cl);if(tk)Object.assign(tk,tc);if(!fila)at.st=stOf(c);delete at.gone[c.id];render()})},
 'cx-newtk'(el){const s=ensure(),c=byId(el.dataset.id);st.pop=null;if(s.tickets.find(t=>t.conv===c.id)){go('conversas-tickets');return}s.tickets.unshift({id:'t'+Date.now().toString(36),t:c.why||'Atendimento de '+c.n,who:c.n,cat:'Outro',pr:'media',lv:'N1',ty:'cliente',col:'aguardando',set:c.set,conv:c.id,d:1});render();toast('Ticket criado e ligado a esta conversa',()=>{s.tickets.shift();render()})},
 'fl-tab'(el){const at=A2();at.ff.tab=el.dataset.k;at.gone={};at.hero=null;render()},
 'fl-so'(el){const at=A2(),f=at.ff;f.so=f.so===el.dataset.k?'':el.dataset.k;at.gone={};at.hero=null;render()},
 'fl-limpa'(){const at=A2();Object.assign(at.ff,{set:'todos',ch:'todos',so:''});render()},
 'fl-next'(){const at=A2();at.gone={};at.hero=null;render()},
 /* quem sai da fila fica no lugar, marcado, até a pessoa seguir: nada sobe para baixo do mouse */
 'fl-ok'(el){const rs=ensure().draft[el.dataset.id];if(rs&&rs.trim()&&!el.__ok){semEnviar(el,'fl-ok');return}const at=A2(),h=document.querySelector('.fq-now [data-act="fl-ok"]');at.gone[el.dataset.id]=1;if(h&&h.dataset.id===el.dataset.id)at.hero=el.dataset.id;const li=el.closest('.fq-r'),pr=li&&li.nextElementSibling&&li.nextElementSibling.querySelector('[data-act="fl-take"]');A['cv-resolve'](el);foca(li?(pr?`.fq-r [data-act="fl-take"][data-id="${pr.dataset.id}"]`:'.fq-r [data-act="fl-take"]'):'[data-act="fl-next"]')},
 /* Atender já assume: abre a conversa pronta para escrever */
 'fl-take'(el){if(rapido())return;const at=A2(),c=byId(el.dataset.id),undo=assumir(c);at.sel=c.id;at.st='atendendo';at.open=1;at.q='';at.gone={};at.hero=null;go('conversas-clientes');setTimeout(()=>focusSoon('#cx-t',1),120);toast(`Você está atendendo ${c.n}`,()=>{undo();go('conversas-fila')})},
 'fl-go'(el){const at=A2(),c=byId(el.dataset.id);at.sel=el.dataset.id;at.st=stOf(c);at.open=1;st.drawer=null;go('conversas-clientes')},
 'tq-open'(el,e){if(e&&e.target.closest('.tq-mn'))return;openDrawer({k:'tq',id:el.dataset.id})},
 'tq-mv'(el){tqMove(el.dataset.id,el.dataset.c);foca(`.tq-mn[data-id="${el.dataset.id}"]`);if(st.drawer&&st.drawer.k==='tq')render()},
 'tq-new'(){openModal({k:'tq-new'});focusSoon('#tq-t')},
 'tq-cats'(){openModal({k:'tq-cats'})},
 'tq-add'(){const v=document.getElementById('tq-t').value.trim();if(!v){toast('Escreva o que precisa ser resolvido.');focusSoon('#tq-t');return}const s=ensure();s.tickets.unshift({id:'t'+Date.now().toString(36),t:v,who:'Você',cat:document.getElementById('tq-c').value,pr:document.getElementById('tq-p').value,lv:'N1',ty:(document.querySelector('input[name=tq-ty]:checked')||{}).value||'cliente',col:'aguardando',set:'sem',d:1});st.modal=null;render();toast('Ticket criado em Aguardando atendimento',()=>{s.tickets.shift();render()})},
 'ps-per'(el){if(el.dataset.k==='p'){toast('No OS, aqui abre um calendário para escolher as datas.');return}A2().per=el.dataset.k;render()},
 'md-new'(){openModal({k:'md-edit',n:'',x:'',c:'Geral',k2:''});focusSoon('#md-n')},
 'md-edit'(el,e){if(e)e.stopPropagation();const m=ensure().modelos.find(x=>x.id===el.dataset.id);if(!m)return;openModal({k:'md-edit',id:m.id,n:m.n,x:m.x,c:m.c,k2:m.k,mao:1});focusSoon('#md-x',1)},
 'md-save'(){const s=ensure(),m=st.modal,n=m.n.trim(),x=m.x.trim(),k=hoNorm(m.k2).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),er={};if(!n)er.n='Dê um nome ao modelo.';if(!x)er.x='Escreva a resposta.';if(n&&!k)er.k='Escreva o atalho.';else if(s.modelos.some(z=>z.k===k&&z.id!==m.id))er.k=`O atalho /${k} já é de outro modelo.`;
  const q=Object.keys(er);if(q.length){m.err=er;render();focusSoon('#md-'+q[0],1);return}
  const v=s.modelos.find(z=>z.id===m.id),ant=v&&{...v},d={n,x,k,c:m.c};if(v)Object.assign(v,d);else s.modelos.unshift({id:'m'+Date.now().toString(36),u:0,...d});st.modal=null;render();toast(v?`Modelo “${n}” salvo`:`Modelo “${n}” criado. Use com /${k}`,()=>{if(v)Object.assign(v,ant);else s.modelos.shift();render()})},
 'md-del'(el,e){if(e)e.stopPropagation();const s=ensure(),i=s.modelos.findIndex(m=>m.id===el.dataset.id),m=s.modelos[i];s.modelos.splice(i,1);render();toast(`Modelo "${m.n}" apagado`,()=>{s.modelos.splice(i,0,m);render()})},
 'md-ins'(el){const s=ensure(),m=s.modelos.find(x=>x.id===el.dataset.m),id=el.dataset.id;const base=(s.draft[id]||'').replace(/(^|\s)\/\S*$/,'$1').trimEnd();s.draft[id]=base+(base?' ':'')+m.x;m.u++;st.pop=null;render();focusSoon('#cx-t',1);toast(`Modelo "${m.n}" entrou na resposta. Nada foi enviado.`)},
 'at-cfg'(){openModal({k:'at-cfg'})},
 'at-cfgsave'(){const at=A2(),g=i=>document.getElementById(i).value,ant={sla:SLA(),de:at.de||'08:00',ate:at.ate||'18:00',passa:at.passa||[1,1,1,1]},nv={sla:+g('ac-sla')||ant.sla,de:g('ac-de'),ate:g('ac-ate'),passa:[...document.querySelectorAll('[name=ac-p]')].map(x=>x.checked?1:0)},mud=JSON.stringify(ant)!==JSON.stringify(nv);Object.assign(at,nv);st.modal=null;render();if(!mud){toast('Nada mudou nas configurações do atendimento');return}toast(nv.sla!==ant.sla?`Prazo da primeira resposta: ${faz(nv.sla)}`:nv.de!==ant.de||nv.ate!==ant.ate?`Atendimento das ${nv.de} às ${nv.ate}, de segunda a sábado`:'Configurações do atendimento salvas',()=>{Object.assign(at,ant);render()})}
});
Object.assign(INPUTS,{
 /* o atalho nasce do nome, até a pessoa mudar */
 'md-in'(el){const m=st.modal,k=el.dataset.k;if(k==='k'){m.k2=el.value;m.mao=1}else m[k]=el.value;if(k==='n'&&!m.mao){m.k2=hoNorm(el.value).split(/[^a-z0-9]+/).filter(w=>w.length>2)[0]||'';const a=document.getElementById('md-k');if(a)a.value=m.k2}if(m.err&&m.err[k]){delete m.err[k];el.classList.remove('bad');el.removeAttribute('aria-invalid');document.getElementById('md-e'+k)?.remove()}},
 'cx-q'(el){livre();A2().q=el.value;const p=el.selectionStart;render();const i=document.getElementById('cx-q');if(i){i.focus();i.setSelectionRange(p,p)}},
 'tq-q'(el){A2().tf.q=el.value;const p=el.selectionStart;render();const i=document.getElementById('tq-q');if(i){i.focus();i.setSelectionRange(p,p)}}
});
Object.assign(CHANGES,{'ac-de'(el){const f=document.getElementById('ac-ate'),L=HS.filter(h=>h>el.value),v=L.includes(f.value)?f.value:L[Math.min(1,L.length-1)];f.innerHTML=hOp(L,v)},'md-c'(el){st.modal.c=el.value},'cx-tr'(el){if(st.modal)st.modal.v=el.value;const b=document.getElementById('tr-ok');if(b)b.disabled=false},'cx-ag'(el){livre();A2().ag=el.value;A2().sel=null;render()},'fl-set'(el){A2().ff.set=el.value;A2().gone={};render()},'fl-ord'(el){A2().ff.ord=el.value;A2().gone={};A2().hero=null;render()},'tq-set'(el){A2().tf.set=el.value;render()},'tq-cat'(el){A2().tf.cat=el.value;render()},'tq-ty'(el){A2().tf.ty=el.value;render()},'fl-ch'(el){A2().ff.ch=el.value;A2().gone={};render()}});
Object.assign(FORMS,{
 'cx-send'(f){const id=f.dataset.id,c=byId(id),s=S(),t=(s.draft[id]||'').trim();if(!t){toast('Escreva a resposta antes de enviar.');focusSoon('#cx-t');return}c.msgs.push({w:'me',x:t,at:Date.now()});c.t=Date.now();c.un=0;s.draft[id]='';fecha();s.sug[id]=0;const th=document.getElementById('cxth');if(th)delete th.dataset.sc;render();focusSoon('#cx-t');toast(`Enviado para ${c.n} por ${CH[c.ch][0]} (simulado)`)},
 'cx-note'(f){const v=f.querySelector('input').value.trim();if(!v){f.querySelector('input').focus();return}const s=ensure(),id=f.dataset.id,L=s.notes[id]=s.notes[id]||[],n={x:v,h:fHora(new Date())};L.push(n);if(s.notaD)delete s.notaD[id];render();foca('#cx-n');toast('Nota salva. Só a equipe vê.',()=>{const i=L.indexOf(n);if(i>=0)L.splice(i,1);(s.notaD=s.notaD||{})[id]=v;render()})}
});
/* "/" na resposta abre os modelos ali mesmo: escreve para filtrar, setas e Enter para escolher, Esc fecha */
let sl=null;
const toca=el=>{const v=el.value.slice(0,el.selectionStart),m=/(^|\s)\/(\S*)$/.exec(v);return m?{q:hoNorm(m[2]),i:v.length-m[2].length-1,f:v.length}:null};
function fecha(){const b=document.getElementById('cx-sl');if(b)b.remove();sl=null;const e=document.getElementById('cx-t');if(e){e.removeAttribute('aria-controls');e.removeAttribute('aria-activedescendant')}}
function abre(el){const k=toca(el);if(!k){fecha();return}const M=ensure().modelos.filter(m=>!k.q||hoNorm(m.k+' '+m.n).includes(k.q));sl={k,M,n:Math.min(sl&&sl.k.q===k.q?sl.n:0,Math.max(0,M.length-1))};pinta(el)}
function pinta(el){let b=document.getElementById('cx-sl');if(!b){b=document.createElement('div');b.id='cx-sl';b.className='cx-sl';b.setAttribute('role','listbox');b.setAttribute('aria-label','Modelos de resposta');el.closest('form').append(b);b.addEventListener('mousedown',e=>e.preventDefault());b.addEventListener('click',e=>{const o=e.target.closest('[data-n]');if(o)poe(+o.dataset.n)})}
 b.innerHTML=sl.M.length?sl.M.map((m,i)=>`<div role="option" id="cx-sl${i}" data-n="${i}" aria-selected="${i===sl.n}"><b>${esc(m.n)}</b><code>/${esc(m.k)}</code><span>${esc(m.x)}</span></div>`).join(''):`<p>Nenhum modelo com “/${esc(sl.k.q)}”.</p>`;
 el.setAttribute('aria-controls','cx-sl');if(sl.M.length)el.setAttribute('aria-activedescendant','cx-sl'+sl.n);const on=b.querySelector('[aria-selected=true]');if(on)b.scrollTop=Math.max(0,on.offsetTop-b.clientHeight+on.offsetHeight+6)}
function poe(n){const el=document.getElementById('cx-t'),m=sl&&sl.M[n];if(!el||!m)return;const {i,f}=sl.k,v=el.value;el.value=v.slice(0,i)+m.x+v.slice(f);const p=i+m.x.length;S().draft[el.dataset.id]=el.value;m.u++;fecha();el.focus();el.setSelectionRange(p,p)}
{const antes=INPUTS['cv-draft'];INPUTS['cv-draft']=el=>{antes(el);if(!el.value.trim()){S().sug[el.dataset.id]=0;const g=el.form&&el.form.querySelector('.cx-sg');if(g)g.remove()}if(el.id==='cx-t')abre(el)}}
document.addEventListener('keydown',e=>{if(!sl||e.target.id!=='cx-t'||!document.getElementById('cx-sl'))return;const n=sl.M.length;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fecha()}else if(n&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();sl.n=(sl.n+(e.key==='ArrowDown'?1:n-1))%n;pinta(e.target)}else if(n&&(e.key==='Enter'||e.key==='Tab')){e.preventDefault();e.stopPropagation();poe(sl.n)}},true);
/* nota ainda não salva: fica guardada como rascunho desta conversa, também ao recarregar */
INPUTS['cx-n']=el=>{const s=ensure(),D=s.notaD||(s.notaD={}),v=el.value;if(v.trim())D[el.dataset.id]=v;else delete D[el.dataset.id];const p=document.getElementById('cx-nr');if(p)p.hidden=!v.trim()};
document.addEventListener('focusout',e=>{if(e.target.id==='cx-t')setTimeout(()=>{if(document.activeElement!==document.getElementById('cx-t'))fecha()},120)});
SEARCH.push(()=>ensure().tickets.map(t=>['conversas-tickets',`Ticket: ${t.t}`,'ticket','Conversas']));
}
/* ---------- v3.13 Colegas: conversas internas em 2 colunas, com grupos de pessoas e IAgentes ---------- */
{
const {PAGESX}=window.ATX,{S,head,hora}=window.CVX;
const css2=document.createElement('style');css2.textContent=`
.cg{display:grid;grid-template-columns:320px minmax(0,1fr);border:1px solid var(--line);border-radius:var(--r4);overflow:hidden;background:var(--s1);height:var(--cxh,640px)}
.cg>section{min-height:0;display:flex;flex-direction:column}
.cg-l{border-right:1px solid var(--line)}
.cg-h{display:flex;align-items:center;gap:8px;padding:16px 16px 4px}
.cg-h b{flex:1;font-size:16px}
.cg-av{position:relative;width:40px;height:40px;flex:none}
.cg-av>*{position:absolute}
.cg-av>*:nth-child(1){left:0;top:0}.cg-av>*:nth-child(2){right:0;bottom:0;box-shadow:0 0 0 2px var(--s1);border-radius:50%}
.cg-ia{font-size:10.5px;font-weight:600;padding:0 5px;border-radius:5px;background:var(--brand-soft);color:var(--brand-ink);margin-left:6px}
.cg-mt{display:flex;flex-direction:column;gap:3px}
.cg-b{display:flex;gap:8px;align-items:flex-end;max-width:78%}
.cg-b.me{align-self:flex-end;flex-direction:row-reverse}
.cg-b .bb{padding:9px 12px;border-radius:var(--r3);background:var(--s2);font-size:14.5px;line-height:1.5}
.cg-b.me .bb{background:var(--brand-soft);box-shadow:inset 0 0 0 1px rgba(45,221,0,.25)}
.cg-b .wn{font-size:12px;color:var(--t3);margin:0 0 3px}
.cg-men{color:var(--brand-ink);font-weight:500}
.cg-cp{border-top:1px solid var(--line);padding:12px 16px 14px}
.cg-cp .box{border:1px solid var(--line2);border-radius:var(--r3);background:var(--bg);padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.cg-cp textarea{border:0;background:transparent;resize:none;min-height:44px;outline:none;font:inherit;color:inherit;padding:4px 2px}
.cg-mem{display:flex;gap:-6px;align-items:center}
.cg-mem>*{margin-left:-6px;box-shadow:0 0 0 2px var(--s1);border-radius:50%}
.cg-mem>*:first-child{margin-left:0}
@media(max-width:767px){.cg{grid-template-columns:1fr;height:auto}.cg-l{border-right:0}.cg.open .cg-l{display:none}.cg:not(.open) .cg-m{display:none}.cg .cx-th{max-height:60vh}}
html.lg .cg{background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%),rgba(24,24,26,.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
html.lg .cg-b .bb{background:rgba(255,255,255,.07)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
html.lg .cg-b.me .bb{background:rgba(45,221,0,.14)!important}
html.lg .cg-cp .box{background:rgba(255,255,255,.04)}
`;document.head.appendChild(css2);
const G=()=>{const s=S();if(s.cg)return s.cg;const o=O(),ags=o.agents.length?o.agents:[{id:'iara',name:'Iara'}],mem=o.members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n));
 const L=[];
 L.push({id:'iara',ty:'ag',ag:'iara',n:'Iara',un:2,t:Date.now()-20*60000,msgs:[{w:'a',ag:'iara',x:o.id==='sabor'||o.id==='viva'?(h=>h?`Bom dia! Ontem foram ${h.n} conversas e ${h.eq} ${h.eq===1?'passou':'passaram'} para a equipe.`:'Bom dia! O resumo de ontem está pronto.')(window.HN&&HN.conversas({dias:1,de:1})):'Bom dia! Ainda não há conversas. Quando houver, eu resumo a noite aqui para você.'},{w:'a',ag:'iara',x:o.id==='sabor'?'Quer que eu avise a cozinha sobre o pedido de 300 salgados de sábado?':o.id==='viva'?'Quer que eu chame quem ainda não confirmou a consulta de amanhã?':'Quer que eu prepare a lista do que ficou para amanhã?'}]});
 s.colegas.forEach((g,i)=>{const a=AG(g.ag)||IARA;L.push({id:'c'+g.id,ty:'ag',ag:g.ag,n:a.name,un:g.read?0:1,t:g.t,msgs:g.msgs.map(m=>m.w==='me'?{w:'me',x:m.x}:{w:'a',ag:g.ag,x:m.x})})});
 if(o.id==='sabor')L.push({id:'gr1',ty:'grupo',n:'Atendimento',mem:[...mem.slice(0,2).map(x=>({p:x.n})),...ags.slice(0,2).map(a=>({a:a.id}))],un:3,t:Date.now()-45*60000,msgs:[{w:'p',who:mem[0]?.n||'Helena',x:'Alguém viu o pedido da Juliana? Ela pediu desconto de 15%.'},{w:'a',ag:ags[0].id,x:'Vi sim. Passei para a fila porque o limite é 8%. Está com prazo de 30 min.'},{w:'p',who:mem[1]?.n||'Carla',x:'Eu pego, @'+(ags[0].name)+' me manda o resumo?'}]});
 if(o.id==='sabor')L.push({id:'gr2',ty:'grupo',n:'Cozinha e entregas',mem:[...mem.slice(1,3).map(x=>({p:x.n})),...ags.slice(1,2).map(a=>({a:a.id}))],un:0,t:Date.now()-3*3600000,msgs:[{w:'a',ag:(ags[1]||ags[0]).id,x:'Lembrete: sábado a cozinha fecha às 14h. 4 encomendas para retirar até lá.'}]});
 mem.slice(0,2).forEach((x,i)=>L.push({id:'p'+i,ty:'time',p:x.n,n:x.n,un:0,t:Date.now()-(5+i)*3600000,msgs:[{w:'p',who:x.n,x:o.id!=='sabor'?'Tudo certo por aqui hoje.':i?'Fechei o caixa de ontem, bateu tudo.':'Amanhã chego às 7h para abrir a loja.'}]}));
 s.cg={L,sel:'iara',f:'todos',q:'',open:0};return s.cg};
window.CGU=()=>G().L.filter(c=>c.un).length;
const avOf=c=>c.ty==='grupo'?`<span class="cg-av">${c.mem.slice(0,2).map(m=>m.a?face(AG(m.a)||IARA,26):face({name:m.p},26)).join('')}</span>`:c.ty==='ag'?faceSt(c.ag==='iara'?IARA:(AG(c.ag)||IARA),40):face({name:c.p},40);
const men=t=>esc(t).replace(/@([A-ZÀ-Ú][\wÀ-ú]+)/g,'<span class="cg-men">@$1</span>');
PAGESX.colegas=()=>{const g=G();const L=g.L.filter(c=>(g.f==='todos'||(g.f==='time'&&c.ty==='time')||(g.f==='ia'&&c.ty==='ag')||(g.f==='grupos'&&c.ty==='grupo'))&&(hoNorm(c.n).includes(hoNorm(g.q))||c.msgs.some(m=>g.q&&hoNorm(m.x).includes(hoNorm(g.q))))).sort((a,b)=>b.t-a.t);
 const c=g.L.find(x=>x.id===g.sel)||L[0]||g.L[0];g.sel=c.id;
 const sub2=c.ty==='grupo'?`${c.mem.filter(m=>m.p).length} pessoas e ${c.mem.filter(m=>m.a).length} IAgentes`:c.ty==='ag'?'IAgente · disponível':'Pessoa da equipe';
 const bub=m=>{if(m.w==='me')return `<div class="cg-b me">${euAv(28,'font-size:11px')}<div><div class="bb">${men(m.x)}</div></div></div>`;const a=m.w==='a'?(m.ag==='iara'?IARA:(AG(m.ag)||IARA)):null;return `<div class="cg-b">${a?face(a,28):face({name:m.who},28)}<div><div class="wn">${esc(a?a.name:m.who)}${a?'<span class="cg-ia">IA</span>':''}</div><div class="bb">${men(m.x)}</div></div></div>`};
 return head('conversas-colegas')+`<div class="cg ${g.open?'open':''}" id="cx">
 <section class="cg-l" aria-label="Conversas internas"><div class="cg-h"><b>Mensagens</b><button class="iconbtn" data-act="cg-new" data-k="conversa" aria-label="Nova conversa" data-tip="Nova conversa">${ic('square-pen','s')}</button><button class="iconbtn" data-act="cg-new" data-k="grupo" aria-label="Novo grupo" data-tip="Novo grupo com pessoas e IAgentes">${ic('users-round','s')}</button></div>
  <div class="cx-lh" style="border-bottom:0;padding-top:8px"><div class="search">${ic('search','s')}<input class="inp" id="cg-q" placeholder="Buscar conversas" value="${esc(g.q)}" data-act-input="cg-q" aria-label="Buscar conversas internas"></div>
  <div class="cx-st" role="group" aria-label="Mostrar">${[['todos','Todos'],['time','Time'],['ia','IAgentes'],['grupos','Grupos']].map(([k,l])=>`<button data-act="cg-f" data-k="${k}" aria-pressed="${g.f===k}">${l}</button>`).join('')}</div></div>
  <div class="cx-list" style="border-top:1px solid var(--line)">${L.map(x=>`<button class="cx-it" data-act="cg-sel" data-id="${x.id}" aria-current="${x.id===c.id}">${avOf(x)}<span style="min-width:0"><span class="nm" style="display:flex;align-items:center;gap:4px">${esc(x.n)}${x.ty==='ag'?'<span class="cg-ia">IA</span>':x.ty==='grupo'?ic('users','s'):''}</span><span class="pv" style="display:block">${esc(x.msgs.slice(-1)[0].x)}</span></span><span class="rt"><span class="small num">${hora(x.t)}</span>${x.un?`<span class="cx-un">${x.un}</span>`:''}</span></button>`).join('')||`<p class="small" style="padding:18px;text-align:center">Nada com esse nome.</p>`}</div></section>
 <section class="cg-m cx-m" aria-label="Conversa com ${esc(c.n)}"><div class="cx-mh"><button class="iconbtn cx-back" data-act="cg-back" aria-label="Voltar para a lista">${ic('arrow-left')}</button>${avOf(c)}<div class="ti"><b>${esc(c.n)}</b><div class="small"><span>${sub2}</span></div></div>${c.ty==='grupo'?`<span class="cg-mem">${c.mem.map(m=>m.a?face(AG(m.a)||IARA,24):face({name:m.p},24)).join('')}</span><button class="btn s sm" data-act="cg-add" data-id="${c.id}">${ic('user-plus','s')}Adicionar</button>`:c.ty==='ag'?`<button class="btn s sm" data-act="cv-chat" data-id="${c.ag}">${ic('message-circle','s')}Abrir no balão</button>`:''}</div>
  <div class="cx-th" id="cxth">${`<div class="cf-lock" style="align-self:center;display:flex;gap:8px;align-items:center;font-size:13px;color:var(--t3)">${ic('lock','s')}Conversa interna. Nunca vira cliente nem lead.</div>`}${c.msgs.map(bub).join('')}</div>
  <form class="cg-cp" data-form="cg-send" data-id="${c.id}"><div class="box"><label class="sr" for="cg-t">Mensagem</label><textarea id="cg-t" rows="2" placeholder="Mensagem. Use @ para chamar alguém">${esc(g.draft||'')}</textarea><div class="row" style="gap:4px"><button class="iconbtn" type="button" data-act="chat-attach" aria-label="Anexar arquivo" data-tip="Anexar">${ic('paperclip','s')}</button><button class="iconbtn" type="button" data-act="pop" data-pop="cg-at" data-id="${c.id}" aria-label="Mencionar alguém" data-tip="Mencionar">${ic('at-sign','s')}</button><button class="iconbtn" type="button" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="cg-t" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile','s')}</button><span style="flex:1"></span><button class="btn p sm" type="submit">${ic('send','s')}Enviar</button></div></div></form></section></div>`};
POPS['cg-at']=p=>{const o=O(),c=G().L.find(x=>x.id===p.id);const opts=c&&c.ty==='grupo'?c.mem.map(m=>m.a?(AG(m.a)||IARA).name:m.p):[...o.agents.map(a=>a.name),...o.members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n)).slice(0,3).map(x=>x.n)];return `<div style="padding:4px 4px 2px" class="small">Mencionar</div>${opts.map(n=>`<button class="pi" data-act="cg-men" data-n="${esc(n)}">${ic('at-sign')}${esc(n)}</button>`).join('')}`};
MODALS['cg-new']=m=>{const o=O(),mem=o.members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n)).slice(0,4);const opt=(k,l,f)=>`<label class="choice" style="padding:8px 10px"><input type="${m.k==='grupo'?'checkbox':'radio'}" name="cg-p" value="${k}"><span class="row" style="gap:10px">${f}<b>${esc(l)}</b></span></label>`;
 return {wide:1,t:m.k==='grupo'?'Novo grupo':'Nova conversa',b:`${m.k==='grupo'?`<div class="field"><label for="cg-nm">Nome do grupo</label><input class="inp" id="cg-nm" placeholder="ex.: Encomendas de fim de ano"></div><p class="small" style="margin-bottom:8px">Pode juntar pessoas e IAgentes. Os IAgentes só respondem quando alguém chama com @.</p>`:''}<div class="small" style="margin:8px 0">Pessoas da equipe</div><div class="grid2" style="gap:8px">${mem.map(x=>opt('p:'+x.n,x.n,face({name:x.n},26))).join('')}</div><div class="small" style="margin:14px 0 8px">IAgentes</div><div class="grid2" style="gap:8px">${o.agents.slice(0,4).map(a=>opt('a:'+a.id,a.name,face(a,26))).join('')}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cg-make" data-k="${m.k}">${m.k==='grupo'?'Criar grupo':'Começar conversa'}</button>`}};
Object.assign(A,{
 'cg-sel'(el){const g=G(),c=g.L.find(x=>x.id===el.dataset.id);g.sel=el.dataset.id;g.open=1;if(c)c.un=0;render()},
 'cg-back'(){G().open=0;render()},
 'cg-f'(el){G().f=el.dataset.k;render()},
 'cg-new'(el){openModal({k:'cg-new',k2:el.dataset.k,k:'cg-new'});st.modal.k='cg-new';st.modal.kind=el.dataset.k;render()},
 'cg-make'(el){const g=G(),sel=[...document.querySelectorAll('input[name=cg-p]:checked')].map(i=>i.value);if(!sel.length){toast('Escolha pelo menos uma pessoa ou IAgente.');return}
  const isG=el.dataset.k==='grupo',mem=sel.map(v=>v.startsWith('a:')?{a:v.slice(2)}:{p:v.slice(2)});let c;
  if(isG){const nm=(document.getElementById('cg-nm')||{}).value||'Grupo novo';c={id:'g'+Date.now().toString(36),ty:'grupo',n:nm.trim()||'Grupo novo',mem,un:0,t:Date.now(),msgs:[{w:'me',x:'Criei o grupo.'}]}}
  else{const m=mem[0];c=m.a?{id:'n'+Date.now().toString(36),ty:'ag',ag:m.a,n:(AG(m.a)||IARA).name,un:0,t:Date.now(),msgs:[{w:'a',ag:m.a,x:'Oi! Em que posso ajudar?'}]}:{id:'n'+Date.now().toString(36),ty:'time',p:m.p,n:m.p,un:0,t:Date.now(),msgs:[{w:'me',x:'Oi!'}]}}
  g.L.unshift(c);g.sel=c.id;g.open=1;st.modal=null;render();toast(isG?`Grupo "${c.n}" criado`:`Conversa com ${c.n} aberta`,()=>{g.L.shift();render()})},
 'cg-add'(){toast('No OS, aqui abre a lista para adicionar pessoas e IAgentes ao grupo.')},
 'cg-men'(el){const t=document.getElementById('cg-t');st.pop=null;const v=(t?t.value:'')+(t&&t.value&&!t.value.endsWith(' ')?' ':'')+'@'+el.dataset.n.split(' ')[0]+' ';G().draft=v;render();const n=document.getElementById('cg-t');if(n){n.focus();n.setSelectionRange(v.length,v.length)}}
});
// a modal usa m.kind
const MK=MODALS['cg-new'];MODALS['cg-new']=m=>MK({...m,k:m.kind||'conversa'});
Object.assign(INPUTS,{'cg-q'(el){G().q=el.value;const p=el.selectionStart;render();const i=document.getElementById('cg-q');if(i){i.focus();i.setSelectionRange(p,p)}}});
Object.assign(FORMS,{'cg-send'(f){const g=G(),c=g.L.find(x=>x.id===f.dataset.id),t=f.querySelector('textarea'),v=(t.value||'').trim();if(!v){toast('Escreva a mensagem.');return}
 c.msgs.push({w:'me',x:v});c.t=Date.now();g.draft='';const th=document.getElementById('cxth');if(th)delete th.dataset.sc;render();
 const hit=c.ty==='ag'?(c.ag==='iara'?IARA:AG(c.ag)):c.ty==='grupo'?c.mem.map(m=>m.a&&(AG(m.a)||IARA)).find(a=>a&&v.includes('@'+a.name.split(' ')[0])):null;
 if(hit){setTimeout(()=>{c.msgs.push({w:'a',ag:hit.id||'iara',x:'Anotado. Já estou cuidando e aviso aqui quando terminar.'});const th2=document.getElementById('cxth');if(th2)delete th2.dataset.sc;render()},900)}}});
}
/* 3.30-p1.2 · conversa aberta pelo toque: o foco vai para o nome da conversa, sem anel; quem usa teclado continua no Voltar, com o anel */
(()=>{let kb=false;addEventListener('keydown',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.altKey)kb=true},true);addEventListener('pointerdown',()=>{kb=false},true);
document.addEventListener('focusin',e=>{const t=e.target;if(kb||!t||!t.matches||!t.matches('.cx-mh .cx-back'))return;const b=t.closest('.cx-mh').querySelector('.ti b');if(!b)return;b.tabIndex=-1;b.style.outline='none';b.focus({preventScroll:true})})})();
