/* tons dos avatares de iniciais: sem azul (verde, roxo do selo, terracota, oliva, musgo) */
const AVH=[140,265,22,78,112];
/* crm: funil de leads (só contatos de fora), lista, detalhe por rota (#lead-L3), novo lead com aviso de consequência */
{
const D=864e5;
const STAGES=[['novo','Novo','#B0B0B0'],['conversa','Em conversa','#B0B0B0'],['proposta','Proposta','#F5A524'],['fechado','Fechado','#2DDD00'],['perdido','Perdido','#EF4444']];
const SN=k=>(STAGES.find(s=>s[0]===k)||STAGES[0])[1];
const SC=k=>(STAGES.find(s=>s[0]===k)||STAGES[0])[2];
const srcIc=(k,z)=>k==='wa'?brand('whatsapp',z||18):k==='site'?brand('site',z||18):ic(SRC[k][0],'s');
const SRC={wa:['message-circle','WhatsApp'],site:['globe','Site'],ind:['handshake','Indicação']};
const VALS=[['ate1','Até R$ 1.000',v=>v<=1000],['1a5','R$ 1.000 a R$ 5.000',v=>v>1000&&v<=5000],['5mais','Acima de R$ 5.000',v=>v>5000]];
const rs=v=>'R$ '+Math.round(Number(v)||0).toLocaleString('pt-BR');
const sod=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);return d.getTime()};
const dayDiff=ts=>Math.round((sod(ts)-sod(Date.now()))/D);
function due(ts){if(!ts)return {t:'Sem data',late:false};const n=dayDiff(ts);
 if(n===0)return {t:'hoje',late:false,today:true};if(n===1)return {t:'amanhã',late:false};if(n===-1)return {t:'ontem',late:true};
 if(n<0)return {t:`há ${-n} dias`,late:true};if(n<7)return {t:`em ${n} dias`,late:false};return {t:fDia(new Date(ts)),late:false}}
const sdot=k=>`<span class="crm-sd" style="background:${SC(k)}" aria-hidden="true"></span>`;
const art=a=>a?(a.pron==='ela'?'a':'o'):'';

/* ---------- dados fictícios por escritório ---------- */
function seedCrm(o){
 const t=Date.now();let i=0;
 const L=(n,emp,want,v,src,ag,stage,next,nd,x)=>{i++;const created=t-(3+i*2)*D-i*3600e3;
  const l={id:'L'+(100+i),n,emp,want,v,src,ag,stage,next,nd:nd===null?null:sod(t)+nd*D+11*3600e3,tel:`(${o.id==='norte'?'81':'31'}) 9${8100+i*137}-${1000+i*71}`,mail:n.split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'@'+emp.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,'').slice(0,14)+'.com.br',created,notes:[],lost:'',ind:'',...(x||{})};
  l.tl=tlSeed(l,o);return l};
 let leads=[];
 if(o.id==='sabor')leads=[
  L('Mariana Couto','Escritório Contábil Pires','Coffee break mensal para 25 pessoas',1800,'wa','rita','novo','Responder sobre o cardápio de coffee break',0),
  L('Eduardo Ramos','Construtora Horizonte','Café da manhã para 60 pessoas na obra',4200,'site','rita','conversa','Mandar proposta do café da manhã',1),
  L('Fernanda Lage','Casamento de Fernanda e Caio','Doces e salgados para 180 convidados',6500,'ind','rita','proposta','Confirmar a degustação de sábado',3,{ind:'Juliana Prado'}),
  L('Sérgio Antunes','Colégio Monte Verde','Lanche dos professores no semestre',9600,'site','rita','proposta','Ligar para fechar o lanche do semestre',-2),
  L('Patrícia Gomes','Clínica Bem Estar','Bolos para o aniversário da equipe',950,'wa','bento','novo','Mandar o cardápio de bolos',1),
  L('Rogério Faria','Hotel Liberdade','Pão de queijo congelado para o café do hotel',12400,'ind','rita','conversa','Agendar visita do Rafael ao hotel',5,{ind:'Rafael Souza'}),
  L('Aline Moreira','Festa de 15 anos','Bolo de três andares e 400 docinhos',2300,'wa','bento','conversa','Enviar as opções de bolo',0),
  L('Gustavo Pena','Agência Pampulha','Café da tarde toda sexta',1500,'site','rita','fechado','Entregar o primeiro pedido na sexta',4),
  L('Luciana Brandão','Coworking Savassi','Pães e café para a copa, toda semana',3200,'wa','otto','fechado','Pedir avaliação depois da entrega',9),
  L('Renato Siqueira','Associação Feira da Praça','Lanches para os expositores',2800,'ind','rita','perdido','',null,{ind:'Paula Nunes',lost:'Escolheu um fornecedor mais perto da praça'}),
  L('Tânia Correia','Academia Corpo Ativo','Lanches leves para a recepção',700,'site','bento','novo','Responder o pedido de orçamento',-1),
  L('Bruno Vasconcelos','Startup Trilha','Café da manhã no evento de lançamento',2100,'wa','rita','conversa','Mandar amostras para degustação',2)];
 else if(o.id==='viva')leads=[
  L('Helena Rocha','Construtora Alfa','Exames admissionais para 40 pessoas',7800,'site','clara','proposta','Mandar a proposta revisada',1),
  L('Márcio Teles','Escola Aquarela','Check-up dos professores',5400,'ind','clara','conversa','Marcar conversa com a coordenação',2,{ind:'Marta Alves'}),
  L('Jéssica Amaral','Particular','Pacote de check-up completo',890,'wa','clara','novo','Responder sobre o preço do pacote',0),
  L('Lúcio Barros','Transportadora Via Sul','Convênio de exames para motoristas',12000,'site','clara','conversa','Enviar lista de exames do convênio',-1),
  L('Paulo Mendes','Família Mendes','Plano de consultas para a família',1200,'wa','davi','fechado','Confirmar a primeira consulta',3),
  L('Irene Costa','Restaurante Sabor da Serra','Exames periódicos da cozinha',2600,'ind','clara','perdido','',null,{ind:'Rosa Lima',lost:'Fechou com uma clínica do bairro'}),
  L('Diego Prates','Academia Força Total','Avaliação médica dos alunos novos',3100,'wa','clara','novo','Mandar horários disponíveis',2)];
 else if(o.id==='norte')leads=[
  L('Larissa Neves','Café Aroma','Nova identidade visual',14000,'ind','iris','proposta','Apresentar a proposta por vídeo',2,{ind:'Lívia Ramos'}),
  L('Hugo Martins','Pousada Recanto','Site e cardápio digital',8500,'site','iris','conversa','Pedir fotos da pousada',1),
  L('Bianca Freitas','Loja Trama','Embalagens da nova coleção',6200,'site','iris','novo','Responder o briefing do site',0),
  L('Otávio Reis','Cervejaria Vale Alto','Rótulos da linha de inverno',18000,'ind','iris','fechado','Marcar reunião de início',5),
  L('Clarice Mota','Editora Pássaro','Capas de três livros',4800,'wa','iris','perdido','',null,{lost:'Achou o prazo longo demais'})];
 return {ui:{view:'funil',q:'',f:{src:[],ag:[],val:''},sort:['nd',1]},leads,seq:200};
}
function tlSeed(l,o){
 const a=o.agents.find(x=>x.id===l.ag),an=a?a.name:'A equipe',first=l.n.split(' ')[0],t=l.created,out=[];
 out.push({ts:t,who:'lead',t:l.src==='wa'?`${first} mandou mensagem no WhatsApp pedindo ${l.want.toLowerCase()}`:l.src==='site'?`${first} preencheu o formulário do site: ${l.want.toLowerCase()}`:`${first} chegou por indicação${l.ind?' de '+l.ind:''}`});
 out.push({ts:t+40*60e3,who:'ag',ag:l.ag,t:`${an} respondeu em 2 minutos e se apresentou`});
 const order=STAGES.map(s=>s[0]),k=order.indexOf(l.stage);
 if(k>=1)out.push({ts:t+D,who:'ag',ag:l.ag,t:`${an} entendeu o pedido e passou o lead para Em conversa`});
 if(k>=2&&l.stage!=='perdido')out.push({ts:t+2*D,who:'ag',ag:l.ag,t:`${an} mandou a proposta de ${rs(l.v)}`});
 if(l.stage==='fechado')out.push({ts:t+3*D,who:'lead',t:`${first} aceitou a proposta. Pedido fechado em ${rs(l.v)}`});
 if(l.stage==='perdido')out.push({ts:t+3*D,who:'lead',t:`${first} disse que não vai seguir: ${l.lost.charAt(0).toLowerCase()+l.lost.slice(1)}`});
 return out.reverse();
}
const S=()=>store('crm',seedCrm);
const LEAD=id=>S().leads.find(l=>l.id===id);
const AGN=id=>{const a=AG(id);return a?a.name:'Ninguém'};

/* ---------- estilos da área ---------- */
{const s=document.createElement('style');s.textContent=`
.crm-sd{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}
.crm-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:24px 0 12px}
.crm-bar .search{width:260px}
.crm-bar .grow{flex:1}
.crm-sum{font-size:13px;color:var(--t2)}
.crm-sum b{color:var(--t1);font-weight:600}
.crm-fc{font-size:12px;font-weight:600;background:var(--s4);color:var(--t1);border-radius:999px;padding:0 6px;line-height:18px}
.crm-applied{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:0 0 14px}
.crm-applied .chip{height:28px;font-size:13px}
.crm-applied .chip b{font-weight:500;color:var(--t2)}
.crm-note{display:flex;gap:6px;align-items:center;font-size:13px;color:var(--t3);margin-top:20px}
.crm-board{display:grid;grid-template-columns:repeat(5,minmax(228px,1fr));gap:14px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin}
.crm-col{display:flex;flex-direction:column;min-height:240px;border-radius:var(--r3);transition:background .15s}
.crm-col.over{background:rgba(255,255,255,.025);box-shadow:inset 0 0 0 1px var(--line2)}
.crm-ch{display:flex;align-items:center;gap:8px;padding:4px 4px 10px;border-bottom:1px solid var(--line);margin-bottom:10px}
.crm-ch b{font-size:14px;font-weight:600;white-space:nowrap}
.crm-ch .n{font-size:12px;color:var(--t3)}
.crm-ch .s{margin-left:auto;font-size:13px;color:var(--t2);white-space:nowrap}
.crm-cards{display:flex;flex-direction:column;gap:8px}
.crm-card{display:block;text-decoration:none;background:var(--s1);border:1px solid var(--line);border-radius:var(--r2);padding:12px 12px 10px;color:var(--t1);transition:border-color .15s,background .15s;cursor:pointer}
.crm-card:hover{border-color:var(--line2);background:#161616}
.crm-card.drag{opacity:.45}
.crm-card .t{font-weight:600;font-size:14px;line-height:1.3}
.crm-card .e{font-size:13px;color:var(--t2);margin-top:2px;line-height:1.35}
.crm-card .r{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
.crm-card .v{font-size:14px;font-weight:500}
.crm-card .m{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--t2)}
.crm-card .m svg{width:14px;height:14px}
.crm-card .nx{display:flex;gap:6px;align-items:flex-start;font-size:12px;color:var(--t2);margin-top:10px;padding-top:9px;border-top:1px solid var(--line);line-height:1.4}
.crm-card .nx svg{width:13px;height:13px;margin-top:2px}
.crm-card .nx.late{color:var(--warn-ink)}
.crm-add{display:flex;align-items:center;gap:6px;justify-content:center;width:100%;margin-top:8px;height:32px;border:1px dashed var(--line2);border-radius:var(--r2);background:none;color:var(--t3);font-size:13px;cursor:pointer}
.crm-add:hover{color:var(--t1);border-color:rgba(255,255,255,.25)}
.crm-empty-col{font-size:13px;color:var(--t3);padding:14px 6px;text-align:center}
.crm-src{display:inline-flex;align-items:center;gap:6px;color:var(--t2);font-size:13px;white-space:nowrap}
.crm-ag{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
.crm-th{background:none;border:0;color:inherit;font:inherit;display:inline-flex;gap:4px;align-items:center;cursor:pointer;padding:0}
.crm-th:hover{color:var(--t1)}
.crm-th[aria-sort] {color:var(--t1)}
.tbl td .crm-nm b{font-weight:600;display:block}
.tbl td .crm-nm span{font-size:13px;color:var(--t2)}
.crm-late{color:var(--warn-ink)}
.crm-fp{width:330px;padding:6px}
.crm-fp h4{font-size:12px;color:var(--t3);font-weight:500;margin:8px 4px 6px}
.crm-fp .chips{padding:0 2px}
.crm-fp .ft{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:12px;padding:8px 2px 2px}
/* detalhe */
.crm-lh{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:20px}
.crm-lh .who{flex:1;min-width:220px}
.crm-lh h1{font-size:26px;letter-spacing:-.02em}
.crm-lh .sub{color:var(--t2);font-size:15px;margin-top:2px}
.crm-steps{display:flex;flex-wrap:wrap;gap:2px;background:var(--s1);border:1px solid var(--line2);border-radius:var(--r2);padding:2px;width:max-content;max-width:100%}
.crm-steps button{display:inline-flex;align-items:center;gap:7px;background:none;border:0;border-radius:var(--r1);padding:0 12px;height:30px;cursor:pointer;color:var(--t2);font-weight:500;font-size:13px}
.crm-steps button:hover{color:var(--t1)}
.crm-steps button[aria-pressed=true]{background:var(--s3);color:var(--t1)}
.crm-lead{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:40px;margin-top:28px}
.crm-h3{font-size:14px;font-weight:600;margin:0 0 12px;display:flex;align-items:center;gap:8px}
.crm-h3 svg{color:var(--t3)}
.crm-next{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);margin-bottom:32px}
.crm-next .tx{flex:1}
.crm-next b{font-weight:600}
.crm-tl{list-style:none;margin:0 0 36px;padding:0;position:relative}
.crm-tl:before{content:"";position:absolute;left:13px;top:6px;bottom:6px;width:1px;background:var(--line)}
.crm-tl li{position:relative;display:flex;gap:12px;align-items:flex-start;padding:7px 0}
.crm-tl .ico{width:27px;height:27px;border-radius:50%;background:var(--s2);border:1px solid var(--line);display:grid;place-items:center;color:var(--t2);flex:none;position:relative;z-index:1}
.crm-tl .ico svg{width:14px;height:14px}
.crm-tl .ico img{width:27px;height:27px}
.crm-tl .tx{font-size:14px;line-height:1.45;padding-top:3px}
.crm-tl .tm{font-size:12px;color:var(--t3)}
.crm-notes{display:flex;flex-direction:column;gap:10px;margin-top:14px}
.crm-nt{border-left:2px solid var(--line2);padding:2px 0 2px 12px;font-size:14px}
.crm-nt .tm{font-size:12px;color:var(--t3);margin-top:2px}
.crm-side .kv{grid-template-columns:110px minmax(0,1fr);font-size:14px;gap:12px 14px}
.crm-side dd{overflow-wrap:anywhere}
.crm-side .blk{padding-bottom:20px;margin-bottom:20px;border-bottom:1px solid var(--line)}
.crm-cv{display:flex;flex-direction:column;gap:10px}
.crm-cv .msg.ag{background:var(--s2)}
.crm-cv .msg.lead{background:var(--s3);align-self:flex-start}
.crm-cv .msg.me2{align-self:flex-end;background:rgba(45,221,0,.08);border-color:rgba(45,221,0,.25)}
.crm-cv .msg.ag2{align-self:flex-end}
.crm-pv{font-size:14px;color:var(--t2);margin-top:8px;border-left:2px solid var(--line2);padding-left:10px}
.crm-consq{display:flex;gap:12px;align-items:flex-start}
.crm-consq .tx{flex:1}
@media (max-width:1023px){.crm-lead{grid-template-columns:1fr;gap:28px}}
@media (max-width:767px){
 .crm-board{grid-template-columns:repeat(5,84vw);scroll-snap-type:x mandatory}
 .crm-col{scroll-snap-align:start}
 .crm-bar .search{width:100%;order:3}
 .crm-bar .grow{display:none}
 .crm-steps button{height:40px}
}
`;document.head.appendChild(s)}

/* ---------- filtros ---------- */
function filtered(){
 const s=S(),u=s.ui,q=(u.q||'').trim().toLowerCase();
 return s.leads.filter(l=>(!q||[l.n,l.emp,l.want,l.tel,l.mail].join(' ').toLowerCase().includes(q))
  &&(!u.f.src.length||u.f.src.includes(l.src))
  &&(!u.f.ag.length||u.f.ag.includes(l.ag))
  &&(!u.f.val||VALS.find(v=>v[0]===u.f.val)[2](l.v)));
}
const nFilters=()=>{const f=S().ui.f;return f.src.length+f.ag.length+(f.val?1:0)};
function appliedHtml(){
 const f=S().ui.f;const c=[];
 f.src.forEach(v=>c.push(`<button class="chip" data-act="crm-f" data-k="src" data-v="${v}" aria-label="Tirar filtro de origem ${SRC[v][1]}">${srcIc(v)}<b>Origem:</b> ${SRC[v][1]}<span class="x">${ic('x','s')}</span></button>`));
 f.ag.forEach(v=>c.push(`<button class="chip" data-act="crm-f" data-k="ag" data-v="${v}" aria-label="Tirar filtro de IAgente ${esc(AGN(v))}">${face(v,18)}<b>IAgente:</b> ${esc(AGN(v))}<span class="x">${ic('x','s')}</span></button>`));
 if(f.val){const v=VALS.find(x=>x[0]===f.val);c.push(`<button class="chip" data-act="crm-f" data-k="val" data-v="${v[0]}" aria-label="Tirar filtro de valor">${ic('dollar-sign','s')}<b>Valor:</b> ${v[1]}<span class="x">${ic('x','s')}</span></button>`)}
 if(!c.length)return '';
 return `<div class="crm-applied">${c.join('')}<button class="btn g sm" data-act="crm-clear">Limpar filtros</button></div>`;
}
POPS['crm-filtros']=()=>{
 const f=S().ui.f,ags=[...new Set(S().leads.map(l=>l.ag))].filter(id=>AG(id));
 return `<div class="crm-fp"><h4>Origem</h4><div class="chips">${Object.entries(SRC).map(([k,[i,n]])=>`<button class="chip" data-act="crm-f" data-k="src" data-v="${k}" aria-pressed="${f.src.includes(k)}">${ic(i,'s')}${n}</button>`).join('')}</div>
 <h4>IAgente que atende</h4><div class="chips">${ags.length?ags.map(id=>`<button class="chip" data-act="crm-f" data-k="ag" data-v="${id}" aria-pressed="${f.ag.includes(id)}">${face(id,18)}${esc(AGN(id))}</button>`).join(''):'<span class="small" style="padding:0 4px">Nenhum IAgente atende leads ainda.</span>'}</div>
 <h4>Valor</h4><div class="chips">${VALS.map(([k,n])=>`<button class="chip" data-act="crm-f" data-k="val" data-v="${k}" aria-pressed="${f.val===k}">${n}</button>`).join('')}</div>
 <div class="ft"><button class="btn g sm" data-act="crm-clear">Limpar</button><button class="btn s sm" data-act="closepop">Pronto</button></div></div>`};

/* ---------- funil e lista ---------- */
function cardHtml(l){
 const a=AG(l.ag),d=due(l.nd),open=l.stage!=='fechado'&&l.stage!=='perdido';
 return `<a class="crm-card ${window._crmDrop===l.id?'dropped':''}" style="--sc:${SC(l.stage)}" href="#lead-${l.id}" draggable="true" data-id="${l.id}" aria-label="${esc(l.n)}, ${esc(l.emp)}, ${rs(l.v)}">
  <div class="crm-top"><span class="crm-av" style="--h:${AVH[[...l.emp].reduce((x,c)=>x+c.charCodeAt(0),0)%AVH.length]}">${esc(initials(l.emp))}</span><div class="crm-nm"><div class="t">${esc(l.n)}</div><div class="e">${esc(l.emp)}</div></div></div>
  <div class="crm-vb" aria-hidden="true"><i style="width:${Math.max(6,Math.min(100,l.v/Math.max(...S().leads.map(z=>z.v))*100))}%"></i></div>
  <div class="r"><span class="v num">${rs(l.v)}</span><span class="m"><span data-tip="Origem: ${SRC[l.src][1]}">${srcIc(l.src)}</span>${a?`<span data-tip="Atendido por ${esc(a.name)}">${face(a,20)}</span>`:''}</span></div>
  ${l.stage==='perdido'?`<div class="nx">${ic('circle-x')}<span>${esc(l.lost||'Sem motivo anotado')}</span></div>`:l.next?`<div class="nx ${open&&d.late?'late':''}">${ic(open&&d.late?'clock':'calendar')}<span>${esc(l.next)} · ${open&&d.late?'atrasada, era ':''}${d.t}</span></div>`:''}
 </a>`;
}
function boardHtml(list){
 return `<div class="crm-board" role="list" aria-label="Funil de vendas">${STAGES.map(([k,n])=>{const it=list.filter(l=>l.stage===k),sum=it.reduce((x,l)=>x+l.v,0);
  return `<section class="crm-col" style="--sc:${SC(k)}" data-stage="${k}" role="listitem" aria-label="${n}, ${it.length} leads"><div class="crm-ch">${sdot(k)}<b>${n}</b><span class="n num">${it.length}</span><span class="s num">${it.length?rs(sum):''}</span></div>
  <div class="crm-cards">${it.map(cardHtml).join('')||`<div class="crm-empty-col">${k==='novo'?'Nenhum lead novo.':'Arraste um lead para cá.'}</div>`}</div>
  ${k==='novo'||k==='conversa'?`<button class="crm-add" data-act="crm-new" data-s="${k}">${ic('plus','s')}Novo lead</button>`:''}</section>`}).join('')}</div>`;
}
function listHtml(list){
 const u=S().ui,[sk,sd]=u.sort;
 const key={n:l=>l.n.toLowerCase(),stage:l=>STAGES.findIndex(s=>s[0]===l.stage),v:l=>l.v,src:l=>SRC[l.src][1],ag:l=>AGN(l.ag),nd:l=>l.nd||9e15};
 const rows=[...list].sort((a,b)=>{const x=key[sk](a),y=key[sk](b);return (x>y?1:x<y?-1:0)*sd});
 const th=(k,n)=>`<th${sk===k?` aria-sort="${sd>0?'ascending':'descending'}"`:''}><button class="crm-th" data-act="crm-sort" data-k="${k}" ${sk===k?'aria-sort="1"':''}>${n}${ic(sk===k?(sd>0?'arrow-up':'arrow-down'):'arrow-up-down','s')}</button></th>`;
 if(!rows.length)return '';
 return `<div class="tblwrap"><table class="tbl stack"><thead><tr>${th('n','Lead')}${th('stage','Etapa')}${th('v','Valor')}${th('src','Origem')}${th('ag','IAgente')}${th('nd','Próxima ação')}</tr></thead><tbody>
 ${rows.map(l=>{const d=due(l.nd),open=l.stage!=='fechado'&&l.stage!=='perdido',a=AG(l.ag);return `<tr class="click" tabindex="0" data-act="crm-row" data-id="${l.id}">
  <td><span class="crm-nm"><b>${esc(l.n)}</b><span>${esc(l.emp)}</span></span></td>
  <td><span class="row" style="gap:7px;flex-wrap:nowrap">${sdot(l.stage)}${SN(l.stage)}</span></td>
  <td class="num">${rs(l.v)}</td>
  <td><span class="crm-src">${srcIc(l.src)}${SRC[l.src][1]}</span></td>
  <td>${a?`<span class="crm-ag">${face(a,22)}${esc(a.name)}</span>`:'<span class="muted">Ninguém</span>'}</td>
  <td>${l.stage==='perdido'?`<span class="small">${esc(l.lost)}</span>`:l.next?`<span class="${open&&d.late?'crm-late':''}">${esc(l.next)}</span><div class="tiny ${open&&d.late?'crm-late':''}">${open&&d.late?ic('clock','s')+' Atrasada, era ':''}${d.t}</div>`:'<span class="muted">Nada marcado</span>'}</td>
 </tr>`}).join('')}</tbody></table></div>`;
}
function bodyHtml(){
 const s=S(),list=filtered();
 if(!list.length)return `<div class="empty"><div class="eic">${ic('search')}</div><h3>Nenhum lead com esses filtros</h3><p>Tente outra busca ou tire um filtro. Os ${s.leads.length} leads continuam no funil.</p><button class="btn s" data-act="crm-clear">Limpar busca e filtros</button></div>`;
 return s.ui.view==='lista'?listHtml(list):boardHtml(list);
}
function sumHtml(){const s=S(),list=filtered(),open=list.filter(l=>l.stage!=='fechado'&&l.stage!=='perdido');
 const part=list.length===s.leads.length?`<b class="num">${list.length}</b> leads`:`<b class="num">${list.length}</b> de ${s.leads.length} leads`;
 return `${part} · <b class="num">${rs(open.reduce((x,l)=>x+l.v,0))}</b> em aberto`}
function kpisHtml(){
 const L=S().leads,open=L.filter(l=>!['fechado','perdido'].includes(l.stage)),won=L.filter(l=>l.stage==='fechado'),lost=L.filter(l=>l.stage==='perdido');
 const late=open.filter(l=>l.nd&&dayDiff(l.nd)<0).length,today=open.filter(l=>l.nd&&dayDiff(l.nd)===0).length;
 const conv=won.length+lost.length?Math.round(won.length/(won.length+lost.length)*100)+'%':null;
 return `<div class="kpis">
 <div class="kpi"><div class="k">${ic('kanban','s')}Em aberto</div><div class="v num">${rs(open.reduce((x,l)=>x+l.v,0))}</div><div class="d">${open.length} ${open.length===1?'lead':'leads'} em negociação</div></div>
 <div class="kpi"><div class="k">${ic('handshake','s')}Fechado</div><div class="v num">${rs(won.reduce((x,l)=>x+l.v,0))}</div><div class="d">${won.length} ${won.length===1?'pedido':'pedidos'} fechados</div></div>
 <div class="kpi"><div class="k">${ic('target','s')}Conversão</div>${conv?`<div class="v num">${conv}</div><div class="d">${won.length} fechados de ${won.length+lost.length} decididos</div>`:`<div class="v" style="font-size:15px;font-weight:500;color:var(--t2);margin-top:9px">Ainda não calculado</div><div class="d">Aparece quando o primeiro lead fechar ou for perdido</div>`}</div>
 <div class="kpi"><div class="k">${ic('clock','s')}Próximas ações</div><div class="v num">${today} hoje</div><div class="d ${late?'down':''}">${late?`${late} ${late===1?'atrasada':'atrasadas'}`:'Nenhuma atrasada'}</div></div>
 </div>`;
}
PAGES['crm']=()=>{
 const s=S(),u=s.ui,nf=nFilters();
 const head=pageHead('users','CRM','Contatos de fora que podem virar clientes, do primeiro oi ao pedido fechado.',`<button class="btn p" data-act="crm-new">${ic('user-plus','s')}Novo lead</button>`);
 if(!s.leads.length)return head+emptyState('users','Seu funil ainda está vazio','Quando alguém de fora falar com um IAgente no WhatsApp ou no site, vira lead aqui, com valor e próxima ação. Assim você vê quanto dinheiro está em negociação e o que fazer hoje.',`<button class="btn p" data-act="crm-new">${ic('user-plus','s')}Adicionar o primeiro lead</button>`)+note();
 return head+kpisHtml()+`
 <div class="crm-bar">
  <div class="seg" role="group" aria-label="Forma de ver"><button aria-pressed="${u.view==='funil'}" data-act="crm-view" data-v="funil">${ic('kanban','s')}Funil</button><button aria-pressed="${u.view==='lista'}" data-act="crm-view" data-v="lista">${ic('list','s')}Lista</button></div>
  <label class="search"><span class="sr">Buscar leads</span>${ic('search','s')}<input class="inp" id="crm-q" type="search" placeholder="Buscar por nome, empresa ou telefone" value="${esc(u.q)}" data-act-input="crm-q" autocomplete="off"></label>
  <button class="btn s" data-act="pop" data-pop="crm-filtros" aria-haspopup="dialog" aria-expanded="${st.pop?.k==='crm-filtros'}">${ic('sliders-horizontal','s')}Filtros${nf?`<span class="crm-fc num">${nf}</span>`:''}</button>
  <span class="grow"></span><span class="crm-sum" id="crm-sum" aria-live="polite">${sumHtml()}</span>
 </div>${appliedHtml()}<div id="crm-body">${bodyHtml()}</div>${note()}`;
};
const note=()=>`<p class="crm-note">${ic('info','s')}Só contatos de fora entram aqui. Mensagens dos IAgentes para a equipe ficam em Conversas e nunca viram lead.</p>`;

/* ---------- detalhe do lead (#lead-L103) ---------- */
function tlIcon(e){if(e.who==='ag'&&AG(e.ag))return face(e.ag,27);return `<span class="ico">${ic(e.who==='lead'?'user':e.who==='me'?'pencil':'arrow-right')}</span>`}
PAGES['lead-']=id=>{
 const l=LEAD(id);if(!l)return notFound();
 const a=AG(l.ag),d=due(l.nd),open=l.stage!=='fechado'&&l.stage!=='perdido',canR=can('responder');
 const steps=`<div class="crm-steps" role="group" aria-label="Etapa do lead">${STAGES.map(([k,n])=>`<button aria-pressed="${l.stage===k}" data-act="${canR?'crm-stage':'locked'}" data-why="${LOCK_EDIT}" data-id="${l.id}" data-s="${k}">${sdot(k)}${n}</button>`).join('')}</div>`;
 return `<nav class="crumbs" aria-label="Você está em"><a href="#crm">CRM</a>${ic('chevron-right','s')}<span>${esc(l.n)}</span></nav>
 <div class="crm-lh">${face({name:l.n},52)}<div class="who"><h1>${esc(l.n)}</h1><div class="sub">${esc(l.emp)} · <span class="num">${rs(l.v)}</span></div></div>
  <div class="row"><button class="btn p" data-act="crm-conv" data-id="${l.id}">${ic('message-circle','s')}Conversar</button><button class="btn s" data-act="crm-edit" data-id="${l.id}">${ic('pencil','s')}Editar</button><button class="iconbtn" data-act="pop" data-pop="crm-lead" data-id="${l.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div></div>
 ${steps}
 <div class="crm-lead"><div>
  ${l.stage==='perdido'?`<div class="crm-next">${ic('circle-x')}<div class="tx"><b>Perdido</b><div class="small">${esc(l.lost||'Sem motivo anotado')}</div></div></div>`:`<div class="crm-next">${ic(open&&d.late?'clock':'calendar-check')}<div class="tx"><div class="tiny">Próxima ação</div><b>${esc(l.next||'Nada marcado')}</b><div class="small ${open&&d.late?'crm-late':''}">${l.nd?(open&&d.late?'Atrasada, era '+d.t:'Para '+d.t)+' · '+fData(new Date(l.nd)):'Sem data'}${a?` · ${esc(a.name)} cuida disso`:''}</div></div><button class="btn g sm" data-act="crm-edit" data-id="${l.id}" data-f="next">${ic('pencil','s')}Mudar</button></div>`}
  <h2 class="crm-h3">${ic('history','s')}Linha do tempo</h2>
  <ol class="crm-tl">${l.tl.map(e=>`<li>${tlIcon(e)}<div><div class="tx">${esc(e.t)}</div><div class="tm">${rel(e.ts)} · ${fData(new Date(e.ts))} às ${fHora(new Date(e.ts))}</div></div></li>`).join('')}</ol>
  <h2 class="crm-h3">${ic('notebook-pen','s')}Anotações <span class="tiny" style="font-weight:400">Só a equipe vê. ${a?esc(a.name)+' lê antes de responder.':''}</span></h2>
  ${canR?`<form data-form="crm-note" data-id="${l.id}"><div class="field" style="margin-bottom:8px"><label class="sr" for="crm-nt">Nova anotação</label><textarea class="inp" id="crm-nt" rows="3" placeholder="Ex.: prefere ser chamada pelo WhatsApp depois das 14h"></textarea><span class="err hide" id="crm-nt-err">${ic('circle-alert','s')}Escreva a anotação antes de salvar.</span></div><button class="btn s sm" type="submit">${ic('plus','s')}Adicionar anotação</button></form>`:lockBtn('Adicionar anotação',LOCK_EDIT,'s sm')}
  <div class="crm-notes">${l.notes.map(n=>`<div class="crm-nt">${esc(n.t)}<div class="tm">${esc(n.by)} · ${rel(n.ts)}</div></div>`).join('')||'<p class="small">Nenhuma anotação ainda.</p>'}</div>
 </div>
 <aside class="crm-side">
  <div class="blk"><h2 class="crm-h3">${ic('user','s')}Contato</h2><dl class="kv">
   <dt>Pedido</dt><dd>${esc(l.want)}</dd>
   <dt>WhatsApp</dt><dd class="num">${esc(l.tel)}</dd>
   <dt>E-mail</dt><dd>${esc(l.mail)}</dd>
   <dt>Origem</dt><dd><span class="crm-src">${srcIc(l.src)}${SRC[l.src][1]}${l.ind?' de '+esc(l.ind):''}</span></dd>
   <dt>Entrou em</dt><dd class="num">${fData(new Date(l.created))}</dd>
  </dl></div>
  <div class="blk"><h2 class="crm-h3">${ic('bot','s')}Quem atende</h2>${a?`<a class="row" href="#agente-${a.id}" style="text-decoration:none;gap:10px">${faceSt(a,36)}<span><b style="font-weight:600">${esc(a.name)}</b><span class="small" style="display:block">${esc(a.role)}</span></span></a>`:'<p class="small">Nenhum IAgente. Só a equipe cuida deste lead.</p>'}</div>
  <div><h2 class="crm-h3">${ic('dollar-sign','s')}Valor</h2><div style="font-size:22px;font-weight:600" class="num">${rs(l.v)}</div><div class="small">Estimado pel${art(a)||'a'} ${a?esc(a.name):'equipe'} pelo pedido</div></div>
 </aside></div>`;
};
TITLES['lead-']=id=>{const l=LEAD(id);return l?'Lead '+l.n:'Lead'};
POPS['crm-lead']=p=>{const l=LEAD(p.id);if(!l)return '';
 return `<button class="pi" data-act="crm-edit" data-id="${l.id}">${ic('pencil')}Editar dados</button>
 <button class="pi" data-act="crm-conv" data-id="${l.id}">${ic('message-circle')}Ver conversa</button>
 <button class="pi" data-act="crm-copy" data-id="${l.id}">${ic('link')}Copiar link do lead</button><hr>
 ${can('editar')?`<button class="pi danger" data-act="crm-del" data-id="${l.id}">${ic('trash-2')}Excluir lead</button>`:`<button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Excluir lead<span class="sub">${LOCK_EDIT}</span></span></button>`}`};

/* ---------- gaveta: conversa ---------- */
function convOf(l){
 if(l.conv)return l.conv;const a=AG(l.ag),first=l.n.split(' ')[0],o=O();
 const c=[{who:'lead',t:`Oi! Queria saber sobre ${l.want.toLowerCase()}.`,ts:l.created}];
 if(a)c.push({who:'ag',t:`Oi, ${first}! Aqui é ${art(a)} ${a.name}, do ${o.name}. Consigo te ajudar sim. Para quando seria e para quantas pessoas?`,ts:l.created+2*60e3});
 if(l.stage!=='novo')c.push({who:'lead',t:'Seria para o mês que vem. Vocês mandam uma proposta?',ts:l.created+D});
 if(['proposta','fechado'].includes(l.stage)&&a)c.push({who:'ag',t:`Mandei a proposta de ${rs(l.v)}. Qualquer dúvida, é só falar comigo por aqui.`,ts:l.created+2*D});
 if(l.stage==='fechado')c.push({who:'lead',t:'Fechado! Pode confirmar.',ts:l.created+3*D});
 if(l.stage==='perdido')c.push({who:'lead',t:'Obrigado, mas dessa vez vamos seguir com outra opção.',ts:l.created+3*D});
 l.conv=c;return c;
}
DRAWERS['crm-conv']=d=>{const l=LEAD(d.id);if(!l)return null;const a=AG(l.ag),c=convOf(l),canR=can('responder');
 return {t:`Conversa com ${l.n}`,icon:SRC[l.src][0],b:`<p class="small" style="margin-bottom:16px">${SRC[l.src][1]==='Site'?'Chat do site':SRC[l.src][1]==='Indicação'?'WhatsApp':SRC[l.src][1]} · ${a?`${esc(a.name)} atende. Se você responder, ${a.pron} para e deixa com você.`:'Ninguém atende sozinho este lead.'}</p>
 <div class="crm-cv">${c.map(m=>`<div class="msg ${m.who==='lead'?'lead':m.who==='me'?'me2':'ag ag2'}">${esc(m.t)}<span class="tm">${m.who==='lead'?esc(l.n):m.who==='me'?'Você':esc(a?a.name:'Equipe')} · ${fDia(new Date(m.ts))} ${fHora(new Date(m.ts))}</span></div>`).join('')}</div>`,
 f:canR?`<form data-form="crm-reply" data-id="${l.id}" style="width:100%"><label class="sr" for="crm-rp">Responder como você</label><textarea class="inp" id="crm-rp" rows="2" placeholder="Responder como você. Vai para ${esc(l.n)}."></textarea><span class="err hide" id="crm-rp-err">${ic('circle-alert','s')}Escreva a mensagem antes de enviar.</span><div class="spread" style="margin-top:8px"><a class="btn g sm" href="#conversas">${ic('messages-square','s')}Abrir em Conversas</a><button class="btn p sm" type="submit">${ic('send','s')}Enviar para ${esc(l.n.split(' ')[0])}</button></div></form>`:lockBtn('Responder',LOCK_EDIT,'s')};
};

/* ---------- gaveta: editar ---------- */
DRAWERS['crm-edit']=d=>{const l=LEAD(d.id);if(!l)return null;const e=d.err||{};const v=d.v||l;
 const dt=v.nd?new Date(v.nd):null,iso=dt?`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`:'';
 return {t:'Editar lead',icon:'pencil',b:`<form id="crm-ef" data-form="crm-save" data-id="${l.id}">
 <div class="field"><label for="ce-n">Nome do contato</label><input class="inp ${e.n?'bad':''}" id="ce-n" name="n" value="${esc(v.n)}">${e.n?`<span class="err">${ic('circle-alert','s')}Escreva o nome do contato.</span>`:''}</div>
 <div class="field"><label for="ce-e">Empresa ou ocasião</label><input class="inp" id="ce-e" name="emp" value="${esc(v.emp)}"></div>
 <div class="field"><label for="ce-w">O que a pessoa quer</label><input class="inp" id="ce-w" name="want" value="${esc(v.want)}"></div>
 <div class="grid2"><div class="field"><label for="ce-v">Valor estimado (R$)</label><input class="inp num" id="ce-v" name="v" inputmode="decimal" value="${esc(v.v)}"></div>
 <div class="field"><label for="ce-a">IAgente que atende</label><select class="inp" id="ce-a" name="ag">${O().agents.map(a=>`<option value="${a.id}" ${v.ag===a.id?'selected':''}>${esc(a.name)} · ${esc(a.role)}</option>`).join('')}<option value="" ${!v.ag?'selected':''}>Ninguém, só a equipe</option></select></div></div>
 <div class="field"><label for="ce-x">Próxima ação</label><input class="inp" id="ce-x" name="next" value="${esc(v.next)}" placeholder="Ex.: ligar para confirmar a data"></div>
 <div class="field"><label for="ce-d">Data da próxima ação</label><input class="inp" id="ce-d" name="nd" type="date" value="${iso}"><span class="help">Aparece em vermelho-âmbar no funil quando passar.</span></div>
 </form>`,f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="crm-save" data-id="${l.id}">Salvar</button>`};
};

/* ---------- modal: novo lead (D06) ---------- */
const defAg=()=>{const ags=O().agents;return (ags.find(a=>/vend/i.test(a.role))||ags.find(a=>/recep|atend|brief/i.test(a.role))||ags[0]||{}).id||''};
function consqText(ag,on,hasContact){
 const a=AG(ag);
 if(!a)return {t:'Ninguém vai mandar mensagem. O lead só entra no funil e a equipe cuida dele.',sw:false};
 if(!on)return {t:`${art(a).toUpperCase()} ${a.name} não vai mandar mensagem. O lead só entra no funil.`,sw:true};
 return {t:`${art(a).toUpperCase()} ${a.name} vai mandar uma mensagem de apresentação para este contato. Você pode desligar abaixo.`,sw:true};
}
MODALS['crm-new']=m=>{
 const v=m.v||{n:'',emp:'',tel:'',mail:'',v:'',stage:m.stage||'novo',ag:defAg(),hello:true},e=m.err||{},a=AG(v.ag),cq=consqText(v.ag,v.hello);
 return {t:'Novo lead',b:`<form id="crm-nf" data-form="crm-create">
 <div class="consq crm-consq" id="crm-cq">${a?face(a,32):`<span class="ic-tile">${ic('info')}</span>`}<div class="tx"><span id="crm-cqt">${esc(cq.t)}</span>
  ${a?`<label class="row" style="margin-top:10px;gap:10px;cursor:pointer"><span class="switch"><input type="checkbox" id="cn-h" name="hello" ${v.hello?'checked':''} data-act-change="crm-hello"><span></span></span><span class="small" style="color:var(--t1)">Mandar apresentação</span></label>
  <details style="margin-top:8px"><summary class="small" style="cursor:pointer">Ver a mensagem</summary><div class="crm-pv" id="crm-pvt">${esc(a.b.onde.boas)}</div></details>`:''}</div></div>
 <div class="field"><label for="cn-n">Nome do contato</label><input class="inp ${e.n?'bad':''}" id="cn-n" name="n" value="${esc(v.n)}" autocomplete="off">${e.n?`<span class="err">${ic('circle-alert','s')}Escreva o nome de quem vai receber o contato.</span>`:''}</div>
 <div class="field"><label for="cn-e">Empresa ou ocasião <span class="tiny">opcional</span></label><input class="inp" id="cn-e" name="emp" value="${esc(v.emp)}" placeholder="ex.: Construtora Horizonte"></div>
 <div class="grid2"><div class="field"><label for="cn-t">WhatsApp</label><input class="inp ${e.c?'bad':''}" id="cn-t" name="tel" value="${esc(v.tel)}" inputmode="tel" placeholder="ex.: (31) 90000-0002"></div>
 <div class="field"><label for="cn-m">E-mail</label><input class="inp ${e.c?'bad':''}" id="cn-m" name="mail" value="${esc(v.mail)}" inputmode="email" placeholder="ex.: nome@empresa.com.br"></div></div>
 ${e.c?`<p class="err" style="margin:-8px 0 14px">${ic('circle-alert','s')}Para ${a?art(a)+' '+esc(a.name):'o IAgente'} se apresentar, informe WhatsApp ou e-mail. Ou desligue a apresentação.</p>`:''}
 <div class="grid2"><div class="field"><label for="cn-v">Valor estimado (R$) <span class="tiny">opcional</span></label><input class="inp num" id="cn-v" name="v" value="${esc(v.v)}" inputmode="decimal" placeholder="ex.: 1.500"></div>
 <div class="field"><label for="cn-a">IAgente que atende</label><select class="inp" id="cn-a" name="ag" data-act-change="crm-agsel">${O().agents.map(x=>`<option value="${x.id}" ${v.ag===x.id?'selected':''}>${esc(x.name)} · ${esc(x.role)}</option>`).join('')}<option value="" ${!v.ag?'selected':''}>Ninguém, só a equipe</option></select></div></div>
 <input type="hidden" name="stage" value="${esc(v.stage)}">
 <p class="tiny">Entra na etapa ${SN(v.stage)}. Mensagens internas dos IAgentes nunca viram lead.</p>
 </form>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="crm-create">${ic('user-plus','s')}Criar lead</button>`};
};
function formVals(id){const f=document.getElementById(id);if(!f)return null;const o={};[...f.elements].forEach(x=>{if(!x.name)return;o[x.name]=x.type==='checkbox'?x.checked:x.value});return o}
const num=s=>{const n=parseFloat(String(s||'').replace(/[^\d,.-]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return isNaN(n)?0:n};

function moveStage(id,to,silent){
 const l=LEAD(id);if(!l||l.stage===to)return;const from=l.stage,prev=clone(l);
 l.stage=to;l.tl.unshift({ts:Date.now(),who:'me',t:`Você moveu de ${SN(from)} para ${SN(to)}`});
 if(to==='perdido'&&!l.lost)l.lost='Motivo ainda não anotado';
 render();
 toast(`${l.n} foi para ${SN(to)}`,()=>{const i=S().leads.findIndex(x=>x.id===id);if(i>=0)S().leads[i]=prev;render();toast('Etapa desfeita')});
}
function refreshBody(){const b=document.getElementById('crm-body'),s=document.getElementById('crm-sum');if(b)b.innerHTML=bodyHtml();if(s)s.innerHTML=sumHtml()}

Object.assign(A,{
 'crm-view'(el){S().ui.view=el.dataset.v;render()},
 'crm-f'(el){const f=S().ui.f,k=el.dataset.k,v=el.dataset.v;
  if(k==='val')f.val=f.val===v?'':v;else{const a=f[k];const i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v)}render()},
 'crm-clear'(){const u=S().ui;u.f={src:[],ag:[],val:''};u.q='';st.pop=null;render();toast('Filtros limpos')},
 'crm-sort'(el){const u=S().ui,k=el.dataset.k;u.sort=u.sort[0]===k?[k,-u.sort[1]]:[k,k==='v'?-1:1];render()},
 'crm-row'(el){go('lead-'+el.dataset.id)},
 'crm-new'(el){openModal({k:'crm-new',stage:el.dataset.s||'novo'});focusSoon('#cn-n')},
 'crm-create'(){
  const m=st.modal,v=formVals('crm-nf');if(!v)return;v.hello=!!v.hello&&!!AG(v.ag);m.v=v;const err={};
  if(!v.n.trim())err.n=1;
  if(!err.n&&v.hello&&!v.tel.trim()&&!v.mail.trim())err.c=1;
  if(err.n||err.c){m.err=err;render();focusSoon(err.n?'#cn-n':'#cn-t');return}
  const s=S(),id='L'+(++s.seq),t=Date.now(),a=AG(v.ag);
  const l={id,n:v.n.trim(),emp:v.emp.trim()||'Particular',want:'Ainda não anotado',v:num(v.v),src:'ind',ag:v.ag||'',stage:v.stage||'novo',next:a&&v.hello?`${a.name} manda a apresentação`:'Fazer o primeiro contato',nd:sod(t)+11*3600e3,tel:v.tel.trim()||'Não informado',mail:v.mail.trim()||'Não informado',created:t,notes:[],lost:'',ind:'você',
   tl:[{ts:t,who:'me',t:'Você adicionou este lead à mão'}]};
  if(a&&v.hello)l.tl.unshift({ts:t+1000,who:'ag',ag:a.id,t:`${a.name} vai mandar a apresentação ${v.tel.trim()?'no WhatsApp':'por e-mail'} nos próximos minutos`});
  s.leads.unshift(l);st.modal=null;render();
  toast(`${l.n} entrou no funil${a&&v.hello?`. ${a.name} manda a apresentação`:''}`,()=>{s.leads=s.leads.filter(x=>x.id!==id);if(st.route==='lead-'+id)go('crm');else render();toast('Lead tirado do funil. Nenhuma mensagem foi enviada.')});
 },
 'crm-stage'(el){moveStage(el.dataset.id,el.dataset.s)},
 'crm-conv'(el){openDrawer({k:'crm-conv',id:el.dataset.id});focusSoon('#crm-rp')},
 'crm-edit'(el){openDrawer({k:'crm-edit',id:el.dataset.id});focusSoon(el.dataset.f==='next'?'#ce-x':'#ce-n')},
 'crm-save'(el){
  const l=LEAD(el.dataset.id),v=formVals('crm-ef');if(!l||!v)return;
  if(!v.n.trim()){st.drawer.v={...l,...v,nd:v.nd?new Date(v.nd+'T11:00').getTime():null};st.drawer.err={n:1};render();focusSoon('#ce-n');return}
  const prev=clone(l);
  Object.assign(l,{n:v.n.trim(),emp:v.emp.trim(),want:v.want.trim(),v:num(v.v),ag:v.ag,next:v.next.trim(),nd:v.nd?new Date(v.nd+'T11:00').getTime():null});
  const ch=[];if(prev.v!==l.v)ch.push(`valor de ${rs(prev.v)} para ${rs(l.v)}`);if(prev.ag!==l.ag)ch.push(`IAgente de ${AGN(prev.ag)} para ${AGN(l.ag)}`);if(prev.next!==l.next)ch.push('próxima ação');
  if(ch.length)l.tl.unshift({ts:Date.now(),who:'me',t:'Você mudou '+ch.join(', ')});
  st.drawer=null;render();
  toast('Lead salvo',()=>{const i=S().leads.findIndex(x=>x.id===l.id);if(i>=0)S().leads[i]=prev;render();toast('Alteração desfeita')});
 },
 'crm-del'(el){const l=LEAD(el.dataset.id);if(!l)return;st.pop=null;
  confirmBox({t:`Excluir o lead ${l.n}?`,body:`${esc(l.n)} (${esc(l.emp)}, ${rs(l.v)}) sai do funil e da lista. As anotações saem junto. A conversa continua em Conversas e ${l.ag&&AG(l.ag)?esc(AGN(l.ag))+' continua respondendo se a pessoa escrever':'ninguém é avisado'}.`,ok:'Excluir lead',danger:true},()=>{
   const s=S(),i=s.leads.findIndex(x=>x.id===l.id);s.leads.splice(i,1);go('crm');
   toast(`Lead ${l.n} excluído`,()=>{s.leads.splice(i,0,l);render();toast('Lead de volta ao funil')});
  })},
 'crm-copy'(el){st.pop=null;const u=location.href.split('#')[0]+'#lead-'+el.dataset.id;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link do lead copiado'),()=>toast('Link: '+u));render()}
});
Object.assign(CHANGES,{
 'crm-agsel'(t){const m=st.modal;if(!m)return;m.v=formVals('crm-nf');m.v.hello=m.v.hello!==false;if(!('hello' in m.v)||!document.getElementById('cn-h'))m.v.hello=true;render();focusSoon('#cn-a')},
 'crm-hello'(t){const v=formVals('crm-nf');const c=consqText(v.ag,t.checked);const e=document.getElementById('crm-cqt');if(e)e.textContent=c.t;if(st.modal){st.modal.v=v}}
});
Object.assign(INPUTS,{'crm-q'(t){S().ui.q=t.value;refreshBody()}});
Object.assign(FORMS,{
 'crm-create'(){A['crm-create']()},
 'crm-save'(f){A['crm-save'](f)},
 'crm-note'(f){const l=LEAD(f.dataset.id),ta=f.querySelector('textarea'),t=ta.value.trim();
  if(!t){ta.classList.add('bad');document.getElementById('crm-nt-err').classList.remove('hide');ta.focus();return}
  l.notes.unshift({t,by:'Você',ts:Date.now()});l.tl.unshift({ts:Date.now(),who:'me',t:'Você escreveu uma anotação'});render();toast('Anotação salva')},
 'crm-reply'(f){const l=LEAD(f.dataset.id),ta=f.querySelector('textarea'),t=ta.value.trim();
  if(!t){ta.classList.add('bad');document.getElementById('crm-rp-err').classList.remove('hide');ta.focus();return}
  convOf(l).push({who:'me',t,ts:Date.now()});l.tl.unshift({ts:Date.now(),who:'me',t:`Você respondeu ${l.n.split(' ')[0]} pela conversa`});render();focusSoon('#crm-rp');
  toast(`Mensagem enviada para ${l.n} (simulado)`)}
});

/* arrastar entre etapas (computador) */
let crmPh=null,crmH=0;
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('.crm-card');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.id);e.dataTransfer.effectAllowed='move';crmH=c.offsetHeight;
 const g=c.cloneNode(true);g.classList.add('crm-ghost');g.style.width=c.offsetWidth+'px';document.body.appendChild(g);try{e.dataTransfer.setDragImage(g,e.offsetX||40,e.offsetY||20)}catch(_){}setTimeout(()=>g.remove(),0);
 requestAnimationFrame(()=>c.classList.add('drag'))});
document.addEventListener('dragover',e=>{const col=e.target.closest&&e.target.closest('.crm-col');if(!col)return;const box=col.querySelector('.crm-cards');if(!box)return;
 if(!crmPh){crmPh=document.createElement('div');crmPh.className='crm-ph'}crmPh.style.height=crmH+'px';
 const cards=[...box.querySelectorAll('.crm-card:not(.drag)')];const after=cards.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});
 if(after){if(crmPh.nextSibling!==after)box.insertBefore(crmPh,after)}else if(box.lastChild!==crmPh)box.appendChild(crmPh)});
document.addEventListener('dragend',e=>{const c=e.target.closest&&e.target.closest('.crm-card');if(c)c.classList.remove('drag');if(crmPh){crmPh.remove();crmPh=null}document.querySelectorAll('.crm-col.over').forEach(x=>x.classList.remove('over'))});
document.addEventListener('dragover',e=>{const c=e.target.closest&&e.target.closest('.crm-col');if(!c)return;e.preventDefault();document.querySelectorAll('.crm-col.over').forEach(x=>x!==c&&x.classList.remove('over'));c.classList.add('over')});
document.addEventListener('drop',e=>{const c=e.target.closest&&e.target.closest('.crm-col');if(!c)return;e.preventDefault();const id=e.dataTransfer.getData('text/plain');c.classList.remove('over');
 if(!can('responder')){toast(LOCK_EDIT);return}if(crmPh){crmPh.remove();crmPh=null}if(id){window._crmDrop=id;moveStage(id,c.dataset.stage);setTimeout(()=>{window._crmDrop=null},700)}});

SEARCH.push(()=>S().leads.map(l=>['lead-'+l.id,`${l.n} · ${l.emp}`,'user','Leads']));
IARA_RULES.push((t,ctx,base)=>ctx&&ctx.src==='crm'?{...base,t:'Anotado. Eu monto o lead e te mostro antes de entrar no funil. Nenhuma mensagem sai para o contato sem o seu ok.'}:null);
}
