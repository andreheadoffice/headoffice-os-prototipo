/* v3.13 Atendimento dentro de Conversas › Clientes: Caixa de entrada em 3 colunas, Fila com prazo, Tickets em quadro, Painel de suporte e Modelos.
   Referências: Zendesk (selo de prazo), Plain (situações da fila), Intercom (tipos de ticket), Help Scout (mapa de horários). Dados fictícios. */
{
const X=window.CVX;if(!X)throw new Error('conversas.js precisa vir antes');
const {S,byId,CH,chip,hora,head,WHY,rmWait}=X;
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
.su-bars div{display:grid;grid-template-columns:120px minmax(0,1fr) 40px auto;gap:10px;align-items:center;font-size:14px}
.su-bars i{display:block;height:8px;border-radius:4px;background:var(--brand)}
.su-tr{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.su-tr.up{color:var(--warn-ink)}.su-tr.dn{color:#6EE7C8}
.su-info{width:26px;height:26px;border-radius:8px;border:0;background:none;color:var(--t3);cursor:help;display:grid;place-items:center}
/* modelos */
.md-it{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start;padding:14px 16px;border-bottom:1px solid var(--line)}
.md-it:last-child{border-bottom:0}
.md-it p{color:var(--t2);font-size:14px;margin-top:4px}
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
@media(max-width:767px){.at-sub{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-8px -16px 16px;padding:0 16px}.at-sub::-webkit-scrollbar{display:none}.at-sub nav{flex-wrap:nowrap;flex:none}.at-sub nav a,.at-sub .btn{flex:none}.at-sub .sp{display:none}.fl-top>select,.fl-top>.search{max-width:none!important;flex:1 1 100%!important;min-width:0!important}.fl-top>span[style*='flex:1']{display:none}.fl-top>.chip,.fl-top>.btn{flex:1 1 auto;justify-content:center}.cx{grid-template-columns:1fr;height:auto;border-radius:var(--r3)}.cx-l{border-right:0}.cx.open .cx-l{display:none}.cx:not(.open) .cx-m{display:none}.cx-list{max-height:none}.cx-th{max-height:60vh}.cx-back{display:inline-grid}.cx-mh{flex-wrap:wrap;gap:10px}.cx-mh .ti{flex:1 1 calc(100% - 110px)}.cx-mh>.btn{flex:1 1 0;justify-content:center}.fl-sum{grid-template-columns:1fr 1fr}.su-3{grid-template-columns:1fr}.su-4{grid-template-columns:1fr 1fr}.hm{grid-template-columns:28px repeat(24,minmax(0,1fr));gap:2px}.su-bars div{grid-template-columns:90px minmax(0,1fr) 34px}.su-bars .su-tr{display:none}.at-sub nav a{height:34px;padding:0 10px;font-size:13px}}
`;document.head.appendChild(css);

/* ---------- dados ---------- */
const SET=[['vendas','Vendas'],['suporte','Suporte'],['financeiro','Financeiro'],['sem','Sem setor']];
const setN=k=>(SET.find(x=>x[0]===k)||SET[3])[1];
const SLA_MIN=30;/* primeira resposta em até 30 minutos */
const TCOLS=[['aguardando','Aguardando atendimento','var(--area-3)'],['atendendo','Em atendimento','var(--area-2)'],['cliente','Aguardando cliente','var(--area-1)'],['resolvido','Resolvido','var(--area-4)']];
const TCAT=['Pedido','Entrega','Pagamento','Cardápio','Reclamação','Outro'];
const TTYPE={cliente:['Do cliente','user'],interno:['Interno','building-2'],acomp:['Acompanhamento','layers']};
function ensure(){const s=S();if(s.at)return s;const o=O();
 s.list.forEach((c,i)=>{c.code=c.code||('A-'+(2412+i*7));c.set=c.set||SET[i%4][0];c.un=c.un??(c.state==='espera'?(i%3)+1:0);c.mail=c.mail||(c.n.split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'@exemplo.com.br');c.orig=c.orig||['Anúncio no Instagram','Site, botão de chat','Indicação de cliente','Google, busca por encomendas'][i%4];c.wait=c.wait||[4,12,22,26,35,48,9,71,18,95,27,140,6,52][i%14]})
 const ag=o.agents[0]||{id:'iara',name:'Iara'};
 s.tickets=[
  {id:'t1',t:'Pedido de 300 salgados para sábado',who:s.list[0]?.n,cat:'Pedido',pr:'alta',lv:'N1',ty:'cliente',col:'aguardando',set:'vendas',conv:s.list[0]?.id,d:1},
  {id:'t2',t:'Entrega chegou faltando pão de queijo',who:s.list[2]?.n,cat:'Reclamação',pr:'alta',lv:'N2',ty:'cliente',col:'aguardando',set:'suporte',conv:s.list[2]?.id,d:0},
  {id:'t3',t:'Trocar endereço da entrega de amanhã',who:s.list[4]?.n,cat:'Entrega',pr:'media',lv:'N1',ty:'cliente',col:'atendendo',set:'suporte',conv:s.list[4]?.id,d:1},
  {id:'t4',t:'Link do cardápio fora do ar no site',who:'Equipe',cat:'Cardápio',pr:'media',lv:'N2',ty:'interno',col:'atendendo',set:'sem',d:2},
  {id:'t5',t:'Boleto de empresa não chegou por e-mail',who:'Hotel Serra Azul',cat:'Pagamento',pr:'media',lv:'N1',ty:'cliente',col:'cliente',set:'financeiro',d:3},
  {id:'t6',t:'Vários clientes sem resposta no WhatsApp às 17h',who:'4 clientes',cat:'Outro',pr:'alta',lv:'N2',ty:'acomp',col:'aguardando',set:'suporte',d:0,n:4},
  {id:'t7',t:'Confirmar sabores do bolo de aniversário',who:'Lara Monteiro',cat:'Pedido',pr:'baixa',lv:'N1',ty:'cliente',col:'cliente',set:'vendas',d:4},
  {id:'t8',t:'Reembolso de pedido cancelado',who:'Otávio Braga',cat:'Pagamento',pr:'media',lv:'N1',ty:'cliente',col:'resolvido',set:'financeiro',d:-1},
  {id:'t9',t:'Dúvida sobre glúten no pão de mel',who:'Gabriela Mota',cat:'Cardápio',pr:'baixa',lv:'N1',ty:'cliente',col:'resolvido',set:'vendas',d:-2}
 ].filter(t=>t.who);
 s.modelos=[
  {id:'m1',n:'Prazo de encomenda',k:'prazo',x:'Para encomendas, a gente precisa de 48 horas de antecedência. Qual é a data e o horário que você precisa?',u:142,c:'Vendas'},
  {id:'m2',n:'Desconto para festa',k:'desconto',x:'Para pedidos acima de 200 unidades, consigo 8% de desconto. Quer que eu monte o orçamento?',u:96,c:'Vendas'},
  {id:'m3',n:'Item faltando no pedido',k:'faltou',x:'Sinto muito pelo item que faltou. Já separei a reposição e ela sai na próxima entrega, sem custo.',u:41,c:'Suporte'},
  {id:'m4',n:'Mudança de endereço',k:'endereco',x:'Sem problema. Me passa o endereço novo com número e complemento que eu já atualizo aqui.',u:58,c:'Suporte'},
  {id:'m5',n:'Segunda via do boleto',k:'boleto',x:'Gerei a segunda via e enviei para o seu e-mail agora. Vence em 3 dias úteis.',u:23,c:'Financeiro'}
 ];
 s.notes={};s.at={st:'atendendo',ag:'todos',q:'',sel:null,ff:{set:'todos',ord:'prazo',over:false,tab:'aguardando'},tf:{set:'todos',cat:'todos',q:''},per:'7',fb:{}};
 return s}
const A2=()=>ensure().at;
const stOf=c=>c.state==='ok'?'encerrada':(c.state==='espera'&&!O().clients.includes(c.n))?'encerrada':c.state==='espera'?'aguardando':'atendendo';
const left=c=>SLA_MIN-c.wait;/* minutos que faltam para a primeira resposta */
function slaB(c){if(c.state!=='espera')return '';const l=left(c);const f=m=>{const a=Math.abs(m);return a>=60?Math.floor(a/60)+'h'+(a%60?String(a%60).padStart(2,'0'):''):a+'min'};
 return l<0?`<span class="sla over" data-tip="O prazo de ${SLA_MIN} min para a primeira resposta passou">${ic('alarm-clock','s')}-${f(l)}</span>`:l<=10?`<span class="sla near" data-tip="Faltam ${l} min para o prazo">${ic('timer','s')}${f(l)}</span>`:`<span class="sla ok" data-tip="Dentro do prazo">${ic('timer','s')}${f(l)}</span>`}
const waitT=m=>m>=60?`${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}min`:`${m} min`;

/* ---------- sub-navegação de Clientes ---------- */
function sub(cur){const s=ensure(),o=O();const fila=s.list.filter(c=>c.state==='espera'&&o.clients.includes(c.n)).length,tk=s.tickets.filter(t=>t.col==='aguardando').length,cx=s.list.filter(c=>stOf(c)!=='encerrada').length;
 const L=[['conversas-clientes','Caixa de entrada','inbox',cx],['conversas-fila','Fila de atendimento','hourglass',fila],['conversas-tickets','Tickets','ticket',tk],['conversas-suporte','Painel de suporte','chart-column',0]];
 return `<div class="at-sub"><nav aria-label="Atendimento">${L.map(([r,l,i,n])=>`<a href="#${r}" ${cur===r?'aria-current="page"':''}>${ic(i,'s')}${l}${n?`<span class="cnt">${n}</span>`:''}</a>`).join('')}</nav><span class="sp"></span><a class="btn g sm" href="#conversas-modelos" ${cur==='conversas-modelos'?'aria-current="page"':''}>${ic('file-text','s')}<span class="lb">Modelos</span></a><button class="btn g sm" data-act="at-cfg" aria-label="Configurações do atendimento" data-tip="Configurações do atendimento">${ic('sliders-horizontal','s')}<span class="lb">Configurações</span></button></div>`}
const top=cur=>head('conversas-clientes')+sub(cur);

/* ---------- caixa de entrada ---------- */
function msgs(c,a){const s=ensure();let out=`<span class="cx-day">Hoje</span>`;
 c.msgs.forEach((m,i)=>{if(m.w==='s'){out+=`<div class="cv-sys">${ic('arrow-right-left','s')}${esc(m.x)}</div>`;return}
  const who=m.w==='c'?face({name:c.n},28):m.w==='me'?`<span class="ini" style="width:28px;height:28px;font-size:11px">HS</span>`:face(a,28);
  const k=c.id+':'+i,fb=s.at.fb[k];
  out+=`<div class="cv-b ${m.w!=='c'?'out':''} ${m.w==='me'?'me':''}">${who}<div class="cv-bw"><div class="small" style="margin:0 0 3px;display:flex;gap:6px;align-items:center;${m.w!=='c'?'justify-content:flex-end':''}">${m.w==='a'&&i<3?`<span class="cx-conf">${ic('badge-check','s')}Alta confiança</span>`:''}${m.w==='c'?esc(c.n.split(' ')[0]):m.w==='me'?'Você':esc(a.name)}</div><div class="bb${m.au?' au':''}">${m.au?vpHtml('cx-'+k,m.au,{tr:esc(m.x),who:c.n.split(' ')[0]}):esc(m.x)}</div>${m.w==='a'?`<div class="cx-fb" style="justify-content:flex-end"><button data-act="cx-fb" data-k="${k}" data-v="1" aria-pressed="${fb===1}" aria-label="Boa resposta" data-tip="Boa resposta">${ic('thumbs-up','s')}</button><button data-act="cx-fb" data-k="${k}" data-v="-1" aria-pressed="${fb===-1}" aria-label="Resposta ruim" data-tip="Resposta ruim">${ic('thumbs-down','s')}</button><button data-act="cx-copy" data-k="${k}" aria-label="Copiar" data-tip="Copiar">${ic('copy','s')}</button></div>`:''}</div></div>`});
 return out}
const PAGESX={};
PAGESX.clientes=()=>{const s=ensure(),at=s.at,o=O();
 const cnt=k=>s.list.filter(c=>stOf(c)===k).length;
 const L=s.list.filter(c=>stOf(c)===at.st&&(at.ag==='todos'||c.ag===at.ag)&&c.n.toLowerCase().includes(at.q.toLowerCase())).sort((a,b)=>b.t-a.t);
 if(!at.sel||!byId(at.sel))at.sel=(L[0]||s.list[0]).id;
 const c=byId(at.sel),a=AG(c.ag)||IARA,mine=c.state==='eu',wait=c.state==='espera'&&o.clients.includes(c.n),d=s.draft[c.id]||'';
 const tk=s.tickets.find(t=>t.conv===c.id),nt=s.notes[c.id]||[];
 const item=x=>{const ax=AG(x.ag)||IARA;return `<button class="cx-it" data-act="cx-sel" data-id="${x.id}" aria-current="${x.id===c.id}">${face({name:x.n},40)}<span style="min-width:0"><span class="nm" style="display:block">${esc(x.n)}</span><span class="pv" style="display:block">${esc(x.msgs.filter(m=>m.w!=='s').slice(-1)[0].x)}</span><span class="mt">${chip(x.ch)}${x.state==='eu'?`<span class="cx-tag me">${ic('user','s')}Você</span>`:x.state==='espera'&&o.clients.includes(x.n)?`<span class="cx-tag w">${ic('hand','s')}Espera</span>`:`<span class="cx-who">${face(ax,14)}${esc(ax.name)}</span>`}</span></span><span class="rt"><span class="small num">${hora(x.t)}</span>${x.un?`<span class="cx-un" aria-label="${x.un} não lidas">${x.un}</span>`:''}</span></button>`};
 return top('conversas-clientes')+`<div class="cx ${at.open?'open':''} ${at.ct?'ct':''} ${at.nr?'nr':''}" id="cx">
 <section class="cx-l" aria-label="Conversas"><div class="cx-lh"><div class="search">${ic('search','s')}<input class="inp" id="cx-q" placeholder="Buscar pelo nome" value="${esc(at.q)}" data-act-input="cx-q" aria-label="Buscar conversa pelo nome"></div>
  <div class="cx-st" role="group" aria-label="Situação">${[['atendendo','Em atendimento'],['aguardando','Aguardando'],['encerrada','Encerradas']].map(([k,l])=>`<button data-act="cx-st" data-k="${k}" aria-pressed="${at.st===k}">${l}<b>${cnt(k)}</b></button>`).join('')}</div>
  <div class="row" style="gap:8px"><select class="inp" style="flex:1" data-act-change="cx-ag" aria-label="IAgente"><option value="todos">Todos os IAgentes</option>${o.agents.map(x=>`<option value="${x.id}" ${at.ag===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn s sm" data-act="pop" data-pop="cx-filt" data-id="f" style="height:var(--h)">${ic('list-filter','s')}Filtros</button></div></div>
  <div class="cx-list">${L.map(item).join('')||`<p class="small" style="padding:18px;text-align:center">Nenhuma conversa aqui.</p>`}</div></section>
 <section class="cx-m" aria-label="Conversa com ${esc(c.n)}"><div class="cx-mh"><button class="iconbtn cx-back" data-act="cx-back" aria-label="Voltar para a lista">${ic('arrow-left')}</button>${face({name:c.n},40)}<div class="ti"><b>${esc(c.n)}</b><div class="small">${chip(c.ch)}<span class="cx-code" data-tip="Código do atendimento">${c.code}</span><span>${mine?'Com você':'Conversando com '+esc(a.name)}</span></div></div>
  <button class="btn s sm" data-act="cx-transfer" data-id="${c.id}">${ic('arrow-right-left','s')}Transferir</button>${mine?`<button class="btn s sm" data-act="cv-back" data-id="${c.id}">${ic('bot','s')}Devolver para ${esc(a.name)}</button>`:`<button class="btn p sm" data-act="cx-take" data-id="${c.id}">${ic('headphones','s')}Assumir</button>`}<button class="iconbtn cx-ctb" data-act="cx-ct" aria-label="Mostrar ou esconder os dados de ${esc(c.n)}" aria-pressed="${!at.nr}" data-tip="Dados do contato">${ic('contact-round')}</button><button class="iconbtn" data-act="pop" data-pop="cx-more" data-id="${c.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div>
  <div class="cx-th" id="cxth" aria-live="polite">${msgs(c,a)}</div>
  <div class="cx-cp">${mine?`<form data-form="cx-send" data-id="${c.id}" style="display:flex;flex-direction:column;gap:8px"><label class="sr" for="cx-t">Sua resposta</label><textarea class="inp" id="cx-t" data-act-input="cv-draft" data-id="${c.id}" placeholder="Escreva para ${esc(c.n.split(' ')[0])}. Digite / para usar um modelo">${esc(d)}</textarea><div class="spread"><span class="row" style="gap:4px"><button class="btn g sm" type="button" data-act="cv-suggest" data-id="${c.id}">${ic('sparkles','s')}Sugerir</button><button class="btn g sm" type="button" data-act="pop" data-pop="cx-mod" data-id="${c.id}">${ic('file-text','s')}Modelos</button><button class="iconbtn" type="button" data-act="chat-attach" aria-label="Anexar arquivo" data-tip="Anexar">${ic('paperclip','s')}</button><button class="iconbtn" type="button" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="cx-t" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile','s')}</button></span><button class="btn p" type="submit">${ic('send','s')}Enviar por ${CH[c.ch][0]}</button></div></form>`
   :`<div class="cx-lock"><span>${ic('lock','s')}${esc(a.name)} está respondendo. Para escrever, assuma o atendimento.</span><button class="btn p sm" data-act="cx-take" data-id="${c.id}">${ic('headphones','s')}Assumir atendimento</button></div>`}</div></section>
 <button class="cx-scrim" data-act="cx-ct" aria-label="Fechar dados do contato" tabindex="-1"></button><section class="cx-r" aria-label="Contato"><div class="cx-sh"><span class="cx-grab"></span><b>Dados do contato</b><button class="iconbtn" data-act="cx-ct" aria-label="Fechar">${ic('x')}</button></div><div class="cx-rb">
  <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px">${face({name:c.n},64)}<b style="font-size:16px">${esc(c.n)}</b>${chip(c.ch)}</div>
  <div><h4>Dados</h4><div class="cx-kv"><div>${ic('phone','s')}<span><small>Telefone</small><span class="num">${c.tel}</span></span></div><div>${ic('mail','s')}<span><small>E-mail</small>${esc(c.mail)}</span></div><div>${ic('megaphone','s')}<span><small>Origem</small>${esc(c.orig)}</span></div><div>${ic('layers','s')}<span><small>Setor</small>${setN(c.set)}</span></div></div><a class="btn g sm" href="#crm" style="margin-top:10px">${ic('kanban','s')}Ver no CRM</a></div>
  <div><h4>Ticket</h4>${tk?`<a class="cx-tk" href="#conversas-tickets">${ic('ticket','s')}<span style="flex:1;min-width:0"><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tk.t)}</span><span class="small">${TCOLS.find(x=>x[0]===tk.col)[1]}</span></span></a>`:`<button class="btn s sm" data-act="cx-newtk" data-id="${c.id}">${ic('plus','s')}Criar ticket</button>`}</div>
  <div><h4>Notas</h4><div style="display:flex;flex-direction:column;gap:6px">${nt.map(n=>`<div class="cx-note">${esc(n.x)}<small>Você · ${n.h}</small></div>`).join('')}<form data-form="cx-note" data-id="${c.id}" class="row" style="gap:6px"><label class="sr" for="cx-n">Nova nota</label><input class="inp" id="cx-n" placeholder="Nota só para a equipe" style="flex:1"><button class="btn s sm" type="submit" style="height:var(--h)">Salvar</button></form></div></div>
  <div><h4>Conversas anteriores</h4>${c.state==='ok'||c.id.charCodeAt(1)%2?`<div class="cx-note">${fData(plusDays(-18))} · Encomenda de 120 salgados<small>Resolvida por ${esc(a.name)}</small></div>`:`<p class="small">Primeira conversa com este contato.</p>`}</div>
 </div></section></div>`};

/* ---------- fila ---------- */
PAGESX.fila=()=>{const s=ensure(),f=s.at.ff,o=O();
 const base=s.list.filter(c=>stOf(c)===({aguardando:'aguardando',andamento:'atendendo',resolvido:'encerrada'})[f.tab]);
 let L=base.filter(c=>(f.set==='todos'||c.set===f.set)&&(!f.ch||f.ch==='todos'||c.ch===f.ch)&&(!f.over||left(c)<0));
 L=L.sort(f.ord==='prazo'?(a,b)=>left(a)-left(b):f.ord==='antigo'?(a,b)=>b.wait-a.wait:(a,b)=>a.n.localeCompare(b.n));
 const W=s.list.filter(c=>c.state==='espera'&&o.clients.includes(c.n)),over=W.filter(c=>left(c)<0).length,near=W.filter(c=>left(c)>=0&&left(c)<=10).length,med=W.length?Math.round(W.reduce((x,c)=>x+c.wait,0)/W.length):0;
 const cnt=k=>s.list.filter(c=>stOf(c)===({aguardando:'aguardando',andamento:'atendendo',resolvido:'encerrada'})[k]).length;
 return top('conversas-fila')+`<div class="fl-sum"><div><span class="small">Esperando uma pessoa</span><b>${W.length}</b></div><div><span class="small">Prazo passou</span><b style="color:var(--danger-ink)">${over}</b></div><div><span class="small">Prazo perto do fim</span><b style="color:var(--warn-ink)">${near}</b></div><div><span class="small">Espera média</span><b>${waitT(med)}</b></div></div>
 <div class="fl-top"><div class="cx-st" role="group" aria-label="Situação">${[['aguardando','Aguardando atendimento'],['andamento','Em atendimento'],['resolvido','Encerradas']].map(([k,l])=>`<button data-act="fl-tab" data-k="${k}" aria-pressed="${f.tab===k}">${l}<b>${cnt(k)}</b></button>`).join('')}</div><span style="flex:1"></span>
  <select class="inp" style="max-width:170px" data-act-change="fl-set" aria-label="Setor"><option value="todos">Todos os setores</option>${SET.map(([k,l])=>`<option value="${k}" ${f.set===k?'selected':''}>${l}</option>`).join('')}</select>
  <select class="inp" style="max-width:170px" data-act-change="fl-ch" aria-label="Canal"><option value="todos">Todos os canais</option>${[['whatsapp','WhatsApp'],['site','Chat do site'],['instagram','Instagram'],['email','E-mail']].map(([k,l])=>`<option value="${k}" ${f.ch===k?'selected':''}>${l}</option>`).join('')}</select>
  <select class="inp" style="max-width:210px" data-act-change="fl-ord" aria-label="Ordenar"><option value="prazo" ${f.ord==='prazo'?'selected':''}>Prazo mais perto</option><option value="antigo" ${f.ord==='antigo'?'selected':''}>Esperando há mais tempo</option><option value="nome" ${f.ord==='nome'?'selected':''}>Nome</option></select>
  <button class="chip" data-act="fl-over" aria-pressed="${f.over}">${ic('alarm-clock','s')}Só prazo vencido</button></div>
 ${L.length?`<div class="tblwrap"><table class="tbl stack fl-tbl"><thead><tr><th>Contato</th><th>Setor</th><th>${f.tab==='aguardando'?'Motivo':'Com quem está'}</th><th>${f.tab==='aguardando'?'Esperando':'Última mensagem'}</th><th><span class="sr">Ações</span></th></tr></thead><tbody>${L.map(c=>`<tr><td><span class="row" style="gap:10px">${face({name:c.n},34)}<span><b style="font-weight:600">${esc(c.n)}</b><span class="small" style="display:flex;gap:6px;align-items:center">${chip(c.ch)}<span class="cx-code">${c.code}</span></span></span></span></td><td>${setN(c.set)}</td><td>${f.tab==='aguardando'?`<span class="fl-why">${ic('hand','s')}${esc(c.why)}</span>`:`<span class="cx-who" style="font-size:13px">${c.state==='eu'?'Com você':`${face(AG(c.ag)||IARA,16)}Com ${esc((AG(c.ag)||IARA).name)}`}</span>`}</td><td>${f.tab==='aguardando'?`<span class="row" style="gap:8px"><span class="num">${waitT(c.wait)}</span>${slaB(c)}</span>`:`<span class="small num">${hora(c.t)}</span>`}</td><td><div class="fl-acts">${f.tab==='aguardando'?`<button class="iconbtn" data-act="cv-resolve" data-id="${c.id}" aria-label="Marcar ${esc(c.n)} como resolvido" data-tip="Resolver">${ic('check','s')}</button><button class="btn p sm" data-act="fl-go" data-id="${c.id}">Atender</button>`:`<button class="btn s sm" data-act="fl-go" data-id="${c.id}">Abrir</button>`}</div></td></tr>`).join('')}</tbody></table></div>
 <p class="small" style="margin-top:10px">${ic('info','s')} O prazo é de ${SLA_MIN} minutos para a primeira resposta de uma pessoa. Verde está dentro, âmbar faltam 10 minutos ou menos, vermelho já passou. Dá para mudar em Configurações.</p>`
 :emptyState('circle-check',f.tab==='aguardando'?'Ninguém esperando na fila':'Nada por aqui','Quando um IAgente passar uma conversa para a equipe, ela entra nesta fila com o motivo e o prazo.','')}`};

/* ---------- tickets ---------- */
PAGESX.tickets=()=>{const s=ensure(),f=s.at.tf;
 const L=s.tickets.filter(t=>(f.set==='todos'||t.set===f.set)&&(f.cat==='todos'||t.cat===f.cat)&&(!f.ty||f.ty==='todos'||t.ty===f.ty)&&(t.t+' '+t.who).toLowerCase().includes(f.q.toLowerCase()));
 const card=t=>`<div class="tq-card" draggable="true" data-tq="${t.id}" tabindex="0" role="button" data-act="tq-open" data-id="${t.id}" aria-label="Ticket ${esc(t.t)}"><span class="k">${ic(TTYPE[t.ty][1],'s')}${TTYPE[t.ty][0]}${t.n?` · ${t.n} conversas`:''}</span><b>${esc(t.t)}</b><span class="tq-meta"><span class="pr ${t.pr}">${ic(t.pr==='alta'?'arrow-up':t.pr==='media'?'minus':'arrow-down','s')}${{alta:'Alta',media:'Média',baixa:'Baixa'}[t.pr]}</span><span class="lv" data-tip="${t.lv==='N2'?'Nível 2: precisa de alguém com mais acesso':'Nível 1: a equipe da linha de frente resolve'}">${t.lv}</span><span>${esc(t.who)} · ${esc(t.cat)}</span></span><button class="iconbtn tq-mn" data-act="pop" data-pop="tq-move" data-id="${t.id}" aria-label="Mover ${esc(t.t)}" data-tip="Mover para">${ic('ellipsis','s')}</button></div>`;
 return top('conversas-tickets')+`<div class="fl-top"><select class="inp" style="max-width:170px" data-act-change="tq-set" aria-label="Setor"><option value="todos">Todos os setores</option>${SET.map(([k,l])=>`<option value="${k}" ${f.set===k?'selected':''}>${l}</option>`).join('')}</select><select class="inp" style="max-width:190px" data-act-change="tq-ty" aria-label="Tipo"><option value="todos">Todos os tipos</option>${Object.entries(TTYPE).map(([k,v])=>`<option value="${k}" ${f.ty===k?'selected':''}>${v[0]}</option>`).join('')}</select><select class="inp" style="max-width:190px" data-act-change="tq-cat" aria-label="Categoria"><option value="todos">Todas as categorias</option>${TCAT.map(k=>`<option ${f.cat===k?'selected':''}>${k}</option>`).join('')}</select><div class="search" style="flex:1;min-width:180px;max-width:320px">${ic('search','s')}<input class="inp" id="tq-q" placeholder="Buscar por título ou contato" value="${esc(f.q)}" data-act-input="tq-q" aria-label="Buscar ticket"></div><span style="flex:1"></span><span class="small" data-tip="Arraste o cartão entre as colunas, ou use o menu ··· do cartão">${ic('info','s')}</span><button class="btn g sm" data-act="tq-cats">${ic('tag','s')}Categorias</button><button class="btn p sm" data-act="tq-new">${ic('plus','s')}Novo ticket</button></div>
 <div class="tk-bwrap"><div class="tk-board" id="tq-board" style="grid-template-columns:repeat(4,minmax(220px,1fr))">${TCOLS.map(([k,l,c])=>{const it=L.filter(t=>t.col===k);return `<section class="tk-col" style="--c:${c}" data-col="${k}" aria-label="${l}"><h3>${l}<span class="small num">${it.length}</span></h3><div class="tk-cards">${it.map(card).join('')||`<p class="small" style="padding:4px">Nada aqui.</p>`}</div></section>`}).join('')}</div></div>`};
function tqMove(id,col){const s=ensure(),t=s.tickets.find(x=>x.id===id);if(!t||t.col===col)return;const old=t.col;t.col=col;st.pop=null;render();toast(`Ticket movido para ${TCOLS.find(x=>x[0]===col)[1]}`,()=>{t.col=old;render()})}
document.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('.tq-card');if(c&&e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openDrawer({k:'tq',id:c.dataset.tq})}});
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-tq]');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.tq);e.dataTransfer.effectAllowed='move';c.classList.add('drag')});
document.addEventListener('dragend',e=>{document.querySelectorAll('.tq-card.drag').forEach(x=>x.classList.remove('drag'));document.querySelectorAll('.tk-col.over').forEach(x=>x.classList.remove('over'))});
document.addEventListener('dragover',e=>{const col=e.target.closest&&e.target.closest('#tq-board .tk-col');if(!col)return;e.preventDefault();document.querySelectorAll('.tk-col.over').forEach(x=>x!==col&&x.classList.remove('over'));col.classList.add('over')});
document.addEventListener('drop',e=>{const col=e.target.closest&&e.target.closest('#tq-board .tk-col');if(!col)return;e.preventDefault();tqMove(e.dataTransfer.getData('text/plain'),col.dataset.col)});

/* ---------- painel de suporte ---------- */
PAGESX.suporte=()=>{const s=ensure(),per=s.at.per,m={'7':1,'14':2,'30':4.3}[per]||1;const n=v=>Math.round(v*m);
 const tot=n(126),chs=[['E-mail',n(38)],['Chat do site',n(26)],['WhatsApp',n(48)],['Telefone',n(14)]],hum=n(19);
 const tkc=TCOLS.map(([k,l,c])=>[l,s.tickets.filter(t=>t.col===k).length,c]);
 const H=[0,0,0,0,0,0,1,2,4,6,7,6,5,6,7,8,9,10,8,5,3,2,1,0];const D=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];const peak=H.indexOf(Math.max(...H));
 const info=t=>`<button class="su-info" data-tip="${t}" aria-label="${t}">${ic('info','s')}</button>`;
 const sets=[['Vendas',n(52),'+12%','up'],['Suporte',n(41),'-8%','dn'],['Financeiro',n(19),'+3%','up'],['Sem setor',n(14),'-20%','dn']],mx=Math.max(...sets.map(x=>x[1]));
 const subj=[['Encomenda para festa',n(34),'+18%','up'],['Prazo de entrega',n(27),'-5%','dn'],['Desconto',n(21),'+9%','up'],['Item faltando',n(12),'-30%','dn'],['Segunda via de boleto',n(8),'0%','']],mx2=Math.max(...subj.map(x=>x[1]));
 return top('conversas-suporte')+`<div class="spread" style="margin-bottom:16px;gap:12px;flex-wrap:wrap"><div><b style="font-size:17px">Como está o atendimento</b><p class="small">Números do período. Passe o mouse no i para ver o que cada um quer dizer.</p></div><div class="seg" role="group" aria-label="Período">${[['7','7 dias'],['14','14 dias'],['30','30 dias'],['p','Escolher datas']].map(([k,l])=>`<button aria-pressed="${per===k}" data-act="ps-per" data-k="${k}">${l}</button>`).join('')}</div></div>
 <div class="su-g">
  <section class="su-b" style="grid-column:span 7"><h3>${ic('message-square','s')}Conversas no período<span class="sp"></span>${info('Toda conversa que começou no período, em qualquer canal')}</h3><div class="su-k">${nfmt(tot)}</div><div class="su-chips">${chs.map(([l,v])=>`<span>${l}<b>${v}</b></span>`).join('')}<span>Abertas<b>${n(122)}</b></span><span>Fechadas<b>${n(4)}</b></span></div></section>
  <section class="su-b" style="grid-column:span 5"><h3>${ic('headphones','s')}Assumidas por pessoas<span class="sp"></span>${info('Conversas em que alguém da equipe assumiu no lugar do IAgente')}</h3><div class="su-k">${hum}</div><p class="small" style="margin-top:6px">${Math.round(hum/tot*100)}% das conversas. As outras ficaram com os IAgentes do começo ao fim.</p></section>
  <section class="su-b" style="grid-column:span 12"><h3>${ic('ticket','s')}Tickets por etapa<span class="sp"></span>${info('Quantos tickets estão em cada coluna agora')}</h3><div class="su-4">${tkc.map(([l,v,c])=>`<div style="--c:${c}"><span class="small">${l}</span><b>${v}</b></div>`).join('')}</div></section>
  <section class="su-b" style="grid-column:span 5"><h3>${ic('timer','s')}Tempo até uma pessoa atender<span class="sp"></span>${info('Desde que o IAgente passou a conversa até alguém responder')}</h3><div class="su-3"><div><span class="small">Metade em até</span><b>11 min</b></div><div><span class="small">Média</span><b>14 min</b></div><div><span class="small">90% em até</span><b>32 min</b></div></div><p class="small" style="margin-top:12px">O prazo combinado é ${SLA_MIN} min. 9 de cada 10 ficam dentro.</p><div style="margin-top:16px"><div class="small" style="display:flex;justify-content:space-between;margin-bottom:6px"><span>Dentro do prazo</span><span class="num">91%</span></div><div style="height:8px;border-radius:4px;background:var(--s3);overflow:hidden"><i style="display:block;height:100%;width:91%;background:var(--area-4)"></i></div><div class="small" style="display:flex;justify-content:space-between;margin:12px 0 6px"><span>Prazo passou</span><span class="num">9%</span></div><div style="height:8px;border-radius:4px;background:var(--s3);overflow:hidden"><i style="display:block;height:100%;width:9%;background:var(--risk)"></i></div></div></section>
  <section class="su-b" style="grid-column:span 7"><h3>${ic('calendar-clock','s')}Horários mais cheios<span class="sp"></span>${info('Cada quadrado é uma hora do dia. Quanto mais forte o verde, mais conversas novas')}</h3><div class="hm" role="img" aria-label="Mapa de horários: o pico é às ${peak}h, de segunda a sexta"><span></span>${H.map((x,h)=>`<span style="justify-content:center">${h%6===0?h+'h':''}</span>`).join('')}${D.map((d,di)=>`<span>${d}</span>`+H.map(v=>{const w=di>=5?.45:1;const a=Math.min(1,(v*w)/10);return `<i style="opacity:${(0.08+a*.92).toFixed(2)}"></i>`}).join('')).join('')}</div><p class="small" style="margin-top:10px">Pico às <b>${peak}h</b>, de segunda a sexta. Vale ter alguém de plantão das 16h às 18h.</p></section>
  <section class="su-b" style="grid-column:span 6"><h3>${ic('layers','s')}Atendimentos por setor<span class="sp"></span>${info('Em qual setor cada conversa terminou')}</h3><div class="su-bars">${sets.map(([l,v,tr,d])=>`<div><span>${l}</span><i style="width:${Math.round(v/mx*100)}%"></i><span class="num small">${v}</span><span class="su-tr ${d}">${tr}</span></div>`).join('')}</div></section>
  <section class="su-b" style="grid-column:span 6"><h3>${ic('tag','s')}Assuntos mais frequentes<span class="sp"></span>${info('A Iara agrupa as conversas pelo assunto principal. A seta compara com o período anterior')}</h3><div class="su-bars">${subj.map(([l,v,tr,d])=>`<div><span>${l}</span><i style="width:${Math.round(v/mx2*100)}%;background:var(--area-2)"></i><span class="num small">${v}</span><span class="su-tr ${d}">${tr}</span></div>`).join('')}</div></section>
 </div>`};

/* ---------- modelos ---------- */
PAGESX.modelos=()=>{const s=ensure();
 return top('conversas-modelos')+`<div class="spread" style="margin-bottom:14px;gap:12px;flex-wrap:wrap"><div><b style="font-size:17px">Respostas prontas</b><p class="small">Para a equipe usar nas conversas. Digite / na resposta e o nome do modelo.</p></div><button class="btn p sm" data-act="md-new">${ic('plus','s')}Novo modelo</button></div>
 <div class="card">${s.modelos.map(m=>`<div class="md-it"><div><div class="row" style="gap:8px;flex-wrap:wrap"><b style="font-weight:600">${esc(m.n)}</b><code>/${m.k}</code><span class="badge b-neu">${esc(m.c)}</span></div><p>${esc(m.x)}</p></div><div class="row" style="gap:6px"><span class="small num" data-tip="Vezes usado nos últimos 30 dias">${m.u} usos</span><button class="iconbtn" data-act="md-del" data-id="${m.id}" aria-label="Apagar ${esc(m.n)}" data-tip="Apagar">${ic('trash-2','s')}</button></div></div>`).join('')}</div>`};

/* ---------- ligação com as páginas ---------- */
window.ATX={PAGESX};
const OLD=PAGES['conversas-'];
PAGES['conversas-']=k=>PAGESX[k]?PAGESX[k]():OLD(k);
const OT=TITLES['conversas-'];TITLES['conversas-']=k=>({clientes:'Conversas › Caixa de entrada',fila:'Conversas › Fila de atendimento',tickets:'Conversas › Tickets',suporte:'Conversas › Painel de suporte',modelos:'Conversas › Modelos'}[k]||OT(k));

POPS['cx-filt']=()=>{const at=A2();return `<div style="padding:6px 4px;display:flex;flex-direction:column;gap:2px;min-width:240px">${[['ext','Só clientes de fora','Esconde testes e contatos da equipe'],['lig','Quem atende ligações','Mostra só conversas por telefone'],['un','Só não lidas','']].map(([k,l,d])=>`<button class="pi" data-act="cx-ff" data-k="${k}">${ic(at['f_'+k]?'square-check':'square')}<span>${l}${d?`<span class="sub">${d}</span>`:''}</span></button>`).join('')}</div>`};
POPS['cx-more']=p=>`<button class="pi" data-act="cv-test" data-id="${p.id}">${ic('flask-conical')}Marcar como teste</button><button class="pi" data-act="cv-export">${ic('download')}Baixar conversa</button><button class="pi" data-act="cx-newtk" data-id="${p.id}">${ic('ticket')}Criar ticket</button><button class="pi" data-act="cv-resolve" data-id="${p.id}">${ic('circle-check')}Encerrar conversa</button>`;
POPS['cx-mod']=p=>`<div class="md-pick">${ensure().modelos.map(m=>`<button class="pi" data-act="md-ins" data-id="${p.id}" data-m="${m.id}">${ic('file-text')}<span>${esc(m.n)}<span class="sub">/${m.k}</span></span></button>`).join('')}</div>`;
POPS['tq-move']=p=>{const t=ensure().tickets.find(x=>x.id===p.id);return `<div style="padding:4px 4px 2px" class="small">Mover para</div>${TCOLS.map(([k,l])=>`<button class="pi" data-act="tq-mv" data-id="${p.id}" data-c="${k}" ${t.col===k?'aria-current="true"':''}>${ic(t.col===k?'check':'arrow-right')}${l}</button>`).join('')}`};
MODALS['cx-transfer']=m=>{const o=O();const grp=(t,L)=>`<div class="small" style="margin:14px 0 8px">${t}</div><div class="grid2" style="gap:8px">${L.map(([k,l,f],i)=>`<label class="choice" style="padding:8px 10px"><input type="radio" name="tr" value="${k}" ${k===m.first?'checked':''}><span class="row" style="gap:10px">${f}<b>${esc(l)}</b></span></label>`).join('')}</div>`;const P=o.members.filter(x=>!/^Você|Heitor Saraiva/.test(x.n)).slice(0,2).map(x=>['p:'+x.id,x.n,face({name:x.n},26)]);m.first=m.first||(P[0]||[])[0];
 return {wide:1,t:'Transferir conversa',b:`<p class="muted">Para quem vai a conversa com ${esc(byId(m.id).n)}? Quem recebe vê tudo o que já foi dito.</p>${grp('Pessoa da equipe',P)}${grp('Setor',SET.slice(0,3).map(([k,l])=>['s:'+k,l,`<span class="ini" style="width:26px;height:26px">${ic('layers','s')}</span>`]))}${grp('IAgente',o.agents.slice(0,4).map(a=>['a:'+a.id,a.name,face(a,26)]))}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cx-dotransfer" data-id="${m.id}">Transferir</button>`}};
MODALS['tq-new']=()=>({t:'Novo ticket',b:`<div class="field"><label for="tq-t">O que precisa ser resolvido</label><input class="inp" id="tq-t" placeholder="ex.: Trocar o sabor do bolo de sábado"></div><div class="grid2"><div class="field"><label for="tq-c">Categoria</label><select class="inp" id="tq-c">${TCAT.map(k=>`<option>${k}</option>`).join('')}</select></div><div class="field"><label for="tq-p">Prioridade</label><select class="inp" id="tq-p"><option value="media">Média</option><option value="alta">Alta</option><option value="baixa">Baixa</option></select></div></div><div class="field"><label>Tipo</label>${Object.entries(TTYPE).map(([k,[l,i]],j)=>`<label class="choice" style="margin-bottom:6px"><input type="radio" name="tq-ty" value="${k}" ${j===0?'checked':''}><span><b>${l}</b><span>${{cliente:'O cliente acompanha e recebe aviso a cada mudança',interno:'Só a equipe vê, para outro time resolver',acomp:'Um problema que afeta vários clientes, com aviso para todos de uma vez'}[k]}</span></span></label>`).join('')}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="tq-add">Criar ticket</button>`});
MODALS['tq-cats']=()=>({t:'Categorias de ticket',b:`<p class="muted" style="margin-bottom:12px">Usadas para filtrar e no Painel de suporte.</p><div class="chips">${TCAT.map(k=>`<span class="chip">${ic('tag','s')}${k}</span>`).join('')}</div>`,f:`<button class="btn s" data-act="closemodal">Fechar</button>`});
MODALS['at-cfg']=()=>({wide:1,t:'Configurações do atendimento',b:`<div class="field"><label for="ac-sla">Prazo para a primeira resposta de uma pessoa</label><select class="inp" id="ac-sla"><option>15 minutos</option><option selected>30 minutos</option><option>1 hora</option><option>4 horas</option></select><span class="help">Conta só dentro do horário de atendimento.</span></div><div class="field"><label>Horário de atendimento</label><div class="row" style="gap:8px"><input class="inp" value="08:00" style="max-width:110px" aria-label="Começa"><span class="small">até</span><input class="inp" value="18:00" style="max-width:110px" aria-label="Termina"><span class="small">de segunda a sábado</span></div></div><div class="field"><label>Quando o IAgente passa para uma pessoa</label>${['Cliente pede para falar com uma pessoa','Pedido de desconto acima do limite','Reclamação','Pergunta que o IAgente não sabe responder'].map(x=>`<label class="choice" style="margin-bottom:6px"><input type="checkbox" checked><span><b>${x}</b></span></label>`).join('')}</div><div class="field"><label>Setores</label><div class="chips">${SET.map(([k,l])=>`<span class="chip">${l}</span>`).join('')}</div></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="at-cfgsave">Salvar</button>`});
DRAWERS['tq']=d=>{const s=ensure(),t=s.tickets.find(x=>x.id===d.id);if(!t)return null;return {t:t.t,icon:'ticket',b:`<dl class="kv"><dt>Situação</dt><dd>${TCOLS.find(x=>x[0]===t.col)[1]}</dd><dt>Tipo</dt><dd>${TTYPE[t.ty][0]}</dd><dt>Quem pediu</dt><dd>${esc(t.who)}</dd><dt>Categoria</dt><dd>${esc(t.cat)}</dd><dt>Setor</dt><dd>${setN(t.set)}</dd><dt>Prioridade</dt><dd><span class="pr ${t.pr}">${{alta:'Alta',media:'Média',baixa:'Baixa'}[t.pr]}</span></dd><dt>Nível</dt><dd>${t.lv}</dd></dl>${t.conv?`<a class="btn s sm" href="#conversas-clientes" data-act="fl-go" data-id="${t.conv}" style="margin-top:14px">${ic('message-square','s')}Abrir a conversa</a>`:''}<div style="margin-top:20px"><div class="small" style="margin-bottom:8px">Mover para</div><div class="chips">${TCOLS.map(([k,l])=>`<button class="chip" aria-pressed="${t.col===k}" data-act="tq-mv" data-id="${t.id}" data-c="${k}">${l}</button>`).join('')}</div></div>`}};

const fitCx=()=>{const b=document.getElementById('cx');if(!b||matchMedia('(max-width:767px)').matches)return;const fr=document.querySelector('.frame');if(!fr)return;const fs=getComputedStyle(fr);if(!/(auto|scroll)/.test(fs.overflowY))return;const off=b.getBoundingClientRect().top-fr.getBoundingClientRect().top+fr.scrollTop;const h=Math.max(460,Math.floor(fr.clientHeight-off-24));b.style.setProperty('--cxh',h+'px')};
{const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);fitCx();const sb=document.querySelector('.at-sub'),ac=sb&&sb.querySelector('nav a[aria-current=page]');if(sb&&ac&&sb.scrollWidth>sb.clientWidth){const x=ac.offsetLeft-(sb.clientWidth-ac.offsetWidth)/2;if(Math.abs(sb.scrollLeft-x)>4)sb.scrollLeft=Math.max(0,x)}const t=document.getElementById('cxth');if(t&&!t.dataset.sc){t.dataset.sc=1;t.scrollTop=t.scrollHeight}return out}}
addEventListener('resize',fitCx);

Object.assign(A,{
 'cx-sel'(el){const at=A2(),c=byId(el.dataset.id);at.sel=el.dataset.id;at.open=1;at.ct=0;if(c)c.un=0;render()},
 'cx-back'(){A2().open=0;A2().ct=0;render()},
 'cx-ct'(){const at=A2();if(matchMedia('(min-width:1181px)').matches&&!matchMedia('(max-width:1180px)').matches){at.nr=!at.nr;render();return}at.ct=!at.ct;render()},
 'cx-st'(el){const at=A2();at.st=el.dataset.k;at.sel=null;render()},
 'cx-ff'(el){const at=A2();at['f_'+el.dataset.k]=!at['f_'+el.dataset.k];render()},
 'cx-fb'(el){const at=A2(),k=el.dataset.k,v=+el.dataset.v;at.fb[k]=at.fb[k]===v?0:v;render();toast(at.fb[k]===1?'Obrigado. A Iara usa isso para treinar o IAgente.':at.fb[k]===-1?'Anotado. A Iara vai olhar esta resposta.':'Avaliação retirada')},
 'cx-copy'(){toast('Resposta copiada')},
 'cx-take'(el){const c=byId(el.dataset.id),old=c.state,undo=rmWait(c);c.state='eu';c.un=0;c.msgs.push({w:'s',x:'Você assumiu o atendimento. O IAgente para de responder até você devolver.',t:0});A2().st='atendendo';render();focusSoon('#cx-t',1);toast('Você assumiu o atendimento',()=>{c.state=old;c.msgs.pop();undo();render()})},
 'cx-transfer'(el){openModal({k:'cx-transfer',id:el.dataset.id})},
 'cx-dotransfer'(el){const c=byId(el.dataset.id),v=(document.querySelector('input[name=tr]:checked')||{}).value||'',o=O();const [t,id]=v.split(':');const nm=t==='p'?(o.members.find(x=>x.id===id)||{}).n:t==='s'?setN(id):(AG(id)||{}).name;st.modal=null;c.msgs.push({w:'s',x:`Você transferiu a conversa para ${nm}.`,t:0});if(t==='s')c.set=id;if(t==='a'){c.ag=id;c.state='ia'}render();toast(`Conversa transferida para ${nm}`)},
 'cx-newtk'(el){const s=ensure(),c=byId(el.dataset.id);st.pop=null;if(s.tickets.find(t=>t.conv===c.id)){go('conversas-tickets');return}s.tickets.unshift({id:'t'+Date.now().toString(36),t:c.why||'Atendimento de '+c.n,who:c.n,cat:'Outro',pr:'media',lv:'N1',ty:'cliente',col:'aguardando',set:c.set,conv:c.id,d:1});render();toast('Ticket criado e ligado a esta conversa',()=>{s.tickets.shift();render()})},
 'fl-tab'(el){A2().ff.tab=el.dataset.k;render()},
 'fl-over'(){const f=A2().ff;f.over=!f.over;render()},
 'fl-go'(el){const at=A2(),c=byId(el.dataset.id);at.sel=el.dataset.id;at.st=stOf(c);at.open=1;st.drawer=null;go('conversas-clientes')},
 'tq-open'(el,e){if(e&&e.target.closest('.tq-mn'))return;openDrawer({k:'tq',id:el.dataset.id})},
 'tq-mv'(el){tqMove(el.dataset.id,el.dataset.c);if(st.drawer&&st.drawer.k==='tq')render()},
 'tq-new'(){openModal({k:'tq-new'});focusSoon('#tq-t')},
 'tq-cats'(){openModal({k:'tq-cats'})},
 'tq-add'(){const v=document.getElementById('tq-t').value.trim();if(!v){toast('Escreva o que precisa ser resolvido.');focusSoon('#tq-t');return}const s=ensure();s.tickets.unshift({id:'t'+Date.now().toString(36),t:v,who:'Você',cat:document.getElementById('tq-c').value,pr:document.getElementById('tq-p').value,lv:'N1',ty:(document.querySelector('input[name=tq-ty]:checked')||{}).value||'cliente',col:'aguardando',set:'sem',d:1});st.modal=null;render();toast('Ticket criado em Aguardando atendimento',()=>{s.tickets.shift();render()})},
 'ps-per'(el){if(el.dataset.k==='p'){toast('No OS, aqui abre um calendário para escolher as datas.');return}A2().per=el.dataset.k;render()},
 'md-new'(){const s=ensure();s.modelos.unshift({id:'m'+Date.now().toString(36),n:'Modelo novo',k:'novo',x:'Escreva aqui a resposta pronta.',u:0,c:'Geral'});render();toast('Modelo criado. Clique para editar o texto.',()=>{s.modelos.shift();render()})},
 'md-del'(el){const s=ensure(),i=s.modelos.findIndex(m=>m.id===el.dataset.id),m=s.modelos[i];s.modelos.splice(i,1);render();toast(`Modelo "${m.n}" apagado`,()=>{s.modelos.splice(i,0,m);render()})},
 'md-ins'(el){const s=ensure(),m=s.modelos.find(x=>x.id===el.dataset.m),id=el.dataset.id;s.draft[id]=((s.draft[id]||'')+(s.draft[id]?' ':'')+m.x);m.u++;st.pop=null;render();focusSoon('#cx-t',1);toast(`Modelo "${m.n}" entrou na resposta. Nada foi enviado.`)},
 'at-cfg'(){openModal({k:'at-cfg'})},
 'at-cfgsave'(){st.modal=null;render();toast('Configurações do atendimento salvas')}
});
Object.assign(INPUTS,{
 'cx-q'(el){A2().q=el.value;const p=el.selectionStart;render();const i=document.getElementById('cx-q');if(i){i.focus();i.setSelectionRange(p,p)}},
 'tq-q'(el){A2().tf.q=el.value;const p=el.selectionStart;render();const i=document.getElementById('tq-q');if(i){i.focus();i.setSelectionRange(p,p)}}
});
Object.assign(CHANGES,{'cx-ag'(el){A2().ag=el.value;A2().sel=null;render()},'fl-set'(el){A2().ff.set=el.value;render()},'fl-ord'(el){A2().ff.ord=el.value;render()},'tq-set'(el){A2().tf.set=el.value;render()},'tq-cat'(el){A2().tf.cat=el.value;render()},'tq-ty'(el){A2().tf.ty=el.value;render()},'fl-ch'(el){A2().ff.ch=el.value;render()}});
Object.assign(FORMS,{
 'cx-send'(f){const id=f.dataset.id,c=byId(id),s=S(),t=(s.draft[id]||'').trim();if(!t){toast('Escreva a resposta antes de enviar.');focusSoon('#cx-t');return}c.msgs.push({w:'me',x:t,t:0});s.draft[id]='';s.sug[id]=0;const th=document.getElementById('cxth');if(th)delete th.dataset.sc;render();toast(`Enviado para ${c.n} por ${CH[c.ch][0]} (simulado)`)},
 'cx-note'(f){const v=f.querySelector('input').value.trim();if(!v)return;const s=ensure();(s.notes[f.dataset.id]=s.notes[f.dataset.id]||[]).push({x:v,h:fHora(new Date())});render();toast('Nota salva. Só a equipe vê.')}
});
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
 L.push({id:'iara',ty:'ag',ag:'iara',n:'Iara',un:2,t:Date.now()-20*60000,msgs:[{w:'a',ag:'iara',x:'Bom dia! Fechei o resumo da noite: 23 conversas, 2 passaram para a equipe.'},{w:'a',ag:'iara',x:'Quer que eu avise a cozinha sobre o pedido de 300 salgados de sábado?'}]});
 s.colegas.forEach((g,i)=>{const a=AG(g.ag)||IARA;L.push({id:'c'+g.id,ty:'ag',ag:g.ag,n:a.name,un:g.read?0:1,t:g.t,msgs:g.msgs.map(m=>m.w==='me'?{w:'me',x:m.x}:{w:'a',ag:g.ag,x:m.x})})});
 L.push({id:'gr1',ty:'grupo',n:'Atendimento',mem:[...mem.slice(0,2).map(x=>({p:x.n})),...ags.slice(0,2).map(a=>({a:a.id}))],un:3,t:Date.now()-45*60000,msgs:[{w:'p',who:mem[0]?.n||'Helena',x:'Alguém viu o pedido da Juliana? Ela pediu desconto de 15%.'},{w:'a',ag:ags[0].id,x:'Vi sim. Passei para a fila porque o limite é 8%. Está com prazo de 30 min.'},{w:'p',who:mem[1]?.n||'Carla',x:'Eu pego, @'+(ags[0].name)+' me manda o resumo?'}]});
 L.push({id:'gr2',ty:'grupo',n:'Cozinha e entregas',mem:[...mem.slice(1,3).map(x=>({p:x.n})),...ags.slice(1,2).map(a=>({a:a.id}))],un:0,t:Date.now()-3*3600000,msgs:[{w:'a',ag:(ags[1]||ags[0]).id,x:'Lembrete: sábado a cozinha fecha às 14h. 4 encomendas para retirar até lá.'}]});
 mem.slice(0,2).forEach((x,i)=>L.push({id:'p'+i,ty:'time',p:x.n,n:x.n,un:0,t:Date.now()-(5+i)*3600000,msgs:[{w:'p',who:x.n,x:i?'Fechei o caixa de ontem, bateu tudo.':'Amanhã chego às 7h para abrir a loja.'}]}));
 s.cg={L,sel:'iara',f:'todos',q:'',open:0};return s.cg};
window.CGU=()=>G().L.filter(c=>c.un).length;
const avOf=c=>c.ty==='grupo'?`<span class="cg-av">${c.mem.slice(0,2).map(m=>m.a?face(AG(m.a)||IARA,26):face({name:m.p},26)).join('')}</span>`:c.ty==='ag'?faceSt(c.ag==='iara'?IARA:(AG(c.ag)||IARA),40):face({name:c.p},40);
const men=t=>esc(t).replace(/@([A-ZÀ-Ú][\wÀ-ú]+)/g,'<span class="cg-men">@$1</span>');
PAGESX.colegas=()=>{const g=G();const L=g.L.filter(c=>(g.f==='todos'||(g.f==='time'&&c.ty==='time')||(g.f==='ia'&&c.ty==='ag')||(g.f==='grupos'&&c.ty==='grupo'))&&c.n.toLowerCase().includes(g.q.toLowerCase())).sort((a,b)=>b.t-a.t);
 const c=g.L.find(x=>x.id===g.sel)||L[0]||g.L[0];g.sel=c.id;
 const sub2=c.ty==='grupo'?`${c.mem.filter(m=>m.p).length} pessoas e ${c.mem.filter(m=>m.a).length} IAgentes`:c.ty==='ag'?'IAgente · disponível':'Pessoa da equipe';
 const bub=m=>{if(m.w==='me')return `<div class="cg-b me"><span class="ini" style="width:28px;height:28px;font-size:11px">HS</span><div><div class="bb">${men(m.x)}</div></div></div>`;const a=m.w==='a'?(m.ag==='iara'?IARA:(AG(m.ag)||IARA)):null;return `<div class="cg-b">${a?face(a,28):face({name:m.who},28)}<div><div class="wn">${esc(a?a.name:m.who)}${a?'<span class="cg-ia">IA</span>':''}</div><div class="bb">${men(m.x)}</div></div></div>`};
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
