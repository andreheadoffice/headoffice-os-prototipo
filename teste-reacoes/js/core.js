/* HeadOffice OS · protótipo · núcleo
   Tudo o que é compartilhado fica aqui, em nomes globais. Cada área mora em js/pages/<area>.js,
   embrulhada em { } e registrada em PAGES, A, CHANGES, FORMS, INPUTS, MODALS, DRAWERS, POPS e STORE. */

/* ---------- utilidades ---------- */
const ic=(n,c)=>`<svg class="i${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS['circle-dot']}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TZ='America/Sao_Paulo';
/* dia no fuso do aparelho, o mesmo das contas (plusDays, getDate) e das datas digitadas: assim nenhuma data volta um dia */
const fData=d=>new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}).format(d);
const fDia=d=>new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit'}).format(d);
const fHora=d=>new Intl.DateTimeFormat('pt-BR',{timeZone:TZ,hour:'2-digit',minute:'2-digit'}).format(d);
const plusDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
const now=()=>fHora(new Date());
const money=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const nfmt=v=>Number(v).toLocaleString('pt-BR');
function rel(ts){if(!ts)return '';const m=Math.round((Date.now()-ts)/60000);if(m<1)return 'agora';if(m<60)return `há ${m} min`;const h=Math.round(m/60);if(h<24)return `há ${h} h`;const d=Math.round(h/24);return d===1?'ontem':`há ${d} dias`}
function greet(){const h=+new Intl.DateTimeFormat('pt-BR',{timeZone:TZ,hour:'numeric',hourCycle:'h23'}).format(new Date());return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}
/* 3.29 · quem está usando: o nome e a foto salvos em Perfil valem em toda tela */
const euNome=()=>String((st.perfil||{}).nome||'').trim()||'Heitor Saraiva',euIni=()=>initials(euNome());
const euAv=(s,x='')=>st.myPhoto?`<img class="ini" src="${st.myPhoto}" alt="" style="width:${s}px;height:${s}px;object-fit:cover">`:`<span class="ini" style="width:${s}px;height:${s}px;${x}" aria-hidden="true">${esc(euIni())}</span>`;
const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).map(x=>x[0]).slice(0,2).join('').toUpperCase();
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- fotos ---------- */
const IARA={id:'iara',name:'Iara',role:'Gerente do escritório',pron:'ela',status:'noar',photo:'img/iara.jpg'};
window.PHOTOS=window.PHOTOS||{};
function face(a,size,rad){
 a=typeof a==='string'?(a==='iara'?IARA:AG(a)):a;size=size||40;
 if(a&&!a.photo&&!a.nophoto&&a.name&&PHOTOS[a.name])a=Object.assign({},a,{photo:PHOTOS[a.name]});
 const r=rad||'50%';
 if(a&&a.photo){const v=/iagentes\/(\w+)\//.exec(a.photo),src=v&&size<=132?a.photo.replace('foto.webp','rosto.webp'):a.photo,
  im=`<img class="av" src="${src}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:${r}" loading="lazy">`;
  return v?`<iagente-vivo quem="${v[1]}"${size>132?' sorri':''}>${im}</iagente-vivo>`:im}
 return `<span class="ini" style="width:${size}px;height:${size}px;border-radius:${r};font-size:${Math.round(size*.36)}px;background:${a&&a.tint||'#2C2C2C'}" aria-hidden="true">${esc(initials(a?a.name:'?'))}</span>`;
}
function faceSt(a,size){a=typeof a==='string'?(a==='iara'?IARA:AG(a)):a;return `<span class="avst">${face(a,size)}<span class="sd ${a.status}" aria-hidden="true"></span></span>`}

/* ---------- papéis ---------- */
const ROLES={
 dono:{n:'Dono',d:'Pode tudo, inclusive plano, cobrança e apagar o escritório.'},
 admin:{n:'Admin',d:'Configura tudo, menos plano, cobrança e apagar o escritório.'},
 gestor:{n:'Gestor',d:'Cria e ajusta IAgentes dos times que gerencia.'},
 membro:{n:'Membro',d:'Conversa com IAgentes e responde clientes. Não muda configurações.'},
 leitor:{n:'Leitor',d:'Só vê painéis e conversas.'}
};
const LOCK_EDIT='Só donos e admins podem fazer isso.';
const LOCK_OWNER='Só o dono do escritório pode fazer isso.';
/* "da Clínica Viva", "do HeadOffice" */
const artO=n=>/^(cl[ií]nica|loja|escola|padaria|rede|ag[eê]ncia|empresa|confeitaria|f[aá]brica|cozinha|casa|farm[aá]cia|academia)\s/i.test(n+' ')?'a':'o';
function can(a){const r=O().role;if(a==='editar')return r==='dono'||r==='admin';if(a==='dono')return r==='dono';if(a==='responder')return r!=='leitor';return true}
const lockBtn=(label,why,cls)=>`<button type="button" class="btn ${cls||'s'} locked" aria-disabled="true" data-act="locked" data-why="${esc(why||LOCK_EDIT)}" data-tip="${esc(why||LOCK_EDIT)}">${ic('lock','s')}${label}</button>`;

/* ---------- status ---------- */
const STAT={noar:['b-noar','No ar','<span class="dot"></span>'],rascunho:['b-rasc','Rascunho',ic('pencil','s')],pausado:['b-paus','Pausado',ic('pause','s')],precisa:['b-prec','Precisa de você',ic('message-circle','s')],erro:['b-err','Com erro',ic('triangle-alert','s')]};
const badge=s=>{const x=STAT[s]||STAT.rascunho;return `<span class="badge ${x[0]}">${x[2]}${x[1]}</span>`};

/* ---------- dados do protótipo (fictícios) ---------- */
function agentBlocks(o){return Object.assign({
 quem:{tom:'Simpático e direto. Trata o cliente por você.',voz:'Voz calma, português do Brasil'},
 faz:{tarefas:['Responder dúvidas dos clientes'],regras:['Passa para uma pessoa quando o cliente reclamar']},
 sabe:{itens:[{t:'book-open',n:'Perguntas frequentes (14)'}],memoria:true},
 onde:{canais:[{id:'site',n:'Chat do site',ok:true}],boas:'Oi! Como posso ajudar?'},
 sozinho:{rotinas:[{n:'Resumo da semana',q:'Toda segunda, 8h',para:'Você'}]}
},o||{})}
function chatSeed(name,lines){return lines.map(([w,t,au])=>({who:w,t:t.replace('{n}',name),tm:w==='me'?'08:02':'08:01',audio:au||0}))}
function seed(){
 const t0=Date.now();
 return {
  v:8,t0,route:'inicio',office:'sabor',intro:true,green:'#2DDD00',font:'Inter',navNames:false,glass:(()=>{try{return localStorage.getItem('ho-glass')==='1'}catch(e){return false}})(),
  modal:null,drawer:null,pop:null,palette:false,loading:false,panel:null,
  chat:{open:false,dock:false,agent:'iara',draft:'',ctx:null,typing:false,tab:'atual'},
  editing:null,dirty:false,draft:null,m:{},
  offices:[
   {id:'sabor',name:'HeadOffice',unit:'Matriz',role:'admin',color:'#B0B0B0',ini:'HO',owner:'Helena Duarte',plan:'Negócio',credits:{used:48140,limit:80000},theme:{bg1:'#0B1220',bg2:'#1E3A8A',logo:'img/wordmark.png'},
    goal:{t:'Responder 90% dos clientes em até 5 minutos',p:72,prazo:fData(plusDays(41))},stage:2,
    settings:{nome:'HeadOffice',regiao:'Brasil (São Paulo)',alcance:'rede',reten:'2 anos',ips:[],ipOn:false},
    teams:[
     {id:'atend',name:'Atendimento',gest:['Carla Mendes'],users:['Paula Nunes','Marina Costa','Tiago Reis'],reach:'rede',min:false,apps:['Encomendas do dia']},
     {id:'com',name:'Comercial',gest:['Rafael Souza'],users:['Paula Nunes','Jorge Lima'],reach:'unidade',min:false,apps:[]}
    ],
    agents:[
     {id:'bento',team:'atend',name:'Bento',role:'Atendente de WhatsApp',pron:'ele',status:'rascunho',saved:t0-2*60000,photo:'img/iagentes/bento/foto.webp',unread:0,
      b:agentBlocks({
       faz:{tarefas:['Responder dúvidas sobre cardápio, preços e horários','Anotar encomendas e passar para a loja confirmar','Passar a conversa para uma pessoa quando o cliente reclamar'],regras:['Não promete prazo de entrega','Não dá desconto sem falar com a Carla']},
       sabe:{itens:[{t:'file-text',n:'Cardápio de 2027 (PDF)',f:'Atualizado há 3 dias'},{t:'globe',n:'Site da loja',f:'Lido ontem'},{t:'book-open',n:'Perguntas frequentes (14)',f:'Atualizado há 9 dias'}],memoria:true},
       onde:{canais:[{id:'wa',n:'WhatsApp',ok:false},{id:'site',n:'Chat do site',ok:true}],boas:'Oi! Aqui é o Bento, da HeadOffice. Posso ajudar com cardápio, horários e encomendas.'},
       sozinho:{rotinas:[{n:'Resumo do dia',q:'De segunda a sábado, 19h',para:''}]}
      })},
     {id:'luna',team:'atend',name:'Luna',role:'Analista de relatórios',pron:'ela',status:'erro',saved:t0-86400000*3,photo:'img/iagentes/luna/foto.webp',unread:1,b:agentBlocks({onde:{canais:[{id:'site',n:'Chat do site',ok:true}],boas:'Oi! Sou a Luna. Quer ver as vendas, os leads ou comparar dois períodos?'},sabe:{itens:[{t:'file-text',n:'Como lemos os números',f:'Atualizado há 4 dias'}],memoria:true},faz:{tarefas:['Montar o relatório semanal de leads','Avisar quando as vendas caírem mais de 10%'],regras:['Só usa dados do CRM e do caixa']}})},
     {id:'gui',team:'atend',name:'Guilherme',role:'Compras',pron:'ele',status:'precisa',saved:t0-86400000*6,photo:'img/iagentes/gui/foto.webp',unread:2,b:agentBlocks({onde:{canais:[{id:'mail',n:'E-mail',ok:true}],boas:'Olá! Sou o Guilherme, das compras da HeadOffice. Você quer mandar uma proposta ou falar de uma entrega?'},sabe:{itens:[{t:'file-text',n:'Tabela de fornecedores',f:'Atualizado há 2 dias'},{t:'file-spreadsheet',n:'Estoque de dezembro',f:'Lido ontem'}],memoria:true},faz:{tarefas:['Fazer pedidos de embalagens e insumos','Comparar preços de 3 fornecedores'],regras:['Pede aprovação para pedidos acima de R$ 2.000']}})},
     {id:'rita',team:'com',name:'Rita',role:'Vendas para empresas',pron:'ela',status:'noar',saved:t0-86400000*8,photo:'img/iagentes/rita/foto.webp',unread:1,b:agentBlocks({onde:{canais:[{id:'wa',n:'WhatsApp',ok:true,num:'(31) 90000-1001'},{id:'site',n:'Chat do site',ok:true},{id:'mail',n:'E-mail',ok:true}],boas:'Oi! Sou a Rita, cuido de pedidos para empresas e eventos.'}})},
     {id:'otto',team:'com',name:'Otto',role:'Pós-venda',pron:'ele',status:'pausado',saved:t0-86400000*20,photo:'img/iagentes/otto/foto.webp',unread:0,b:agentBlocks({onde:{canais:[{id:'wa',n:'WhatsApp',ok:true,num:'(31) 90000-1001'}],boas:'Oi! Aqui é o Otto. Como foi seu pedido?'}})}
    ],
    needs:[
     {id:'n1',kind:'parado',ag:['gui'],title:'O Guilherme espera sua resposta há 5 dias',text:'Para as embalagens de janeiro, uso a Embalabem ou a Caixa Forte? A Caixa Forte sai 8% mais barata, mas entrega em 10 dias.',warn:`Se ninguém responder, ele pausa as compras em 2 dias (${fData(plusDays(2))}).`,opts:['Embalabem','Caixa Forte']},
     {id:'n2',kind:'falha',ag:['luna'],title:'A Luna não conseguiu gerar o relatório de leads',text:'Ela não tem acesso ao CRM. Sem isso, o relatório de segunda não sai.'},
     {id:'n3',kind:'grupo',ag:['rita','luna'],title:'2 IAgentes perguntam onde está o roteiro de boas-vindas',text:'Rita e Luna precisam do mesmo arquivo para receber clientes novos e montar o relatório deles. Responder uma vez vale para as duas.'}
    ],
    clients:['Juliana Prado','Marcos Teixeira','Ana Clara Lopes','Pedro Henrique','Bia Fonseca','Restaurante Dona Lia','Felipe Araújo','Sônia Ribeiro','Luiz Carlos','Camila Torres','Escola Pequeno Saber','Rodrigo Melo'],
    members:[
     {id:'m1',n:'Helena Duarte',c:'Dona da rede',r:'dono'},{id:'m2',n:'Você',c:'Diretor de operações',r:'admin'},{id:'m3',n:'Carla Mendes',c:'Gestora de atendimento',r:'admin'},{id:'m4',n:'Rafael Souza',c:'Gerente comercial',r:'gestor'},
     {id:'m5',n:'Paula Nunes',c:'Loja Savassi',r:'membro'},{id:'m6',n:'Tiago Reis',c:'Financeiro',r:'membro'},{id:'m7',n:'Marina Costa',c:'Loja Pampulha',r:'membro'},{id:'m8',n:'Jorge Lima',c:'Contador',r:'leitor'}],
    seats:10
   },
   {id:'viva',name:'Clínica Viva',unit:'Unidade Centro',role:'membro',color:'#B0B0B0',ini:'CV',owner:'Dr. Paulo Vieira',plan:'Essencial',credits:{used:6200,limit:20000},theme:{bg1:'#06201C',bg2:'#0F766E',logoText:'Clínica Viva'},
    goal:{t:'Confirmar 95% das consultas na véspera',p:88,prazo:fData(plusDays(70))},stage:3,
    settings:{nome:'Clínica Viva',regiao:'Brasil (São Paulo)',alcance:'unidade',reten:'5 anos',ips:[],ipOn:false},
    teams:[{id:'rec',name:'Recepção',gest:['Marta Alves'],users:['Você','Rosa Lima'],reach:'unidade',min:false,apps:[]}],
    agents:[
     {id:'clara',team:'rec',name:'Clara',role:'Recepcionista virtual',pron:'ela',status:'noar',saved:t0-86400000*2,photo:'img/iagentes/clara/foto.webp',unread:0,b:agentBlocks({onde:{canais:[{id:'wa',n:'WhatsApp',ok:true,num:'(31) 90000-1003'},{id:'site',n:'Chat do site',ok:true},{id:'mail',n:'E-mail',ok:true}],boas:'Oi! Como posso ajudar?'}})},
     {id:'davi',team:'rec',name:'Davi',role:'Confirma consultas',pron:'ele',status:'precisa',saved:t0-86400000*5,photo:'img/iagentes/davi/foto.webp',unread:1,b:agentBlocks({onde:{canais:[{id:'wa',n:'WhatsApp',ok:true,num:'(31) 90000-1003'}],boas:'Oi! Aqui é o Davi. Posso confirmar a sua consulta?'}})}],
    needs:[{id:'v1',kind:'parado',ag:['davi'],title:'O Davi quer saber se pode remarcar as consultas de sábado',text:'A Dra. Lúcia avisou que não atende neste sábado. São 6 pacientes.',warn:'Ele espera sua resposta para avisar os pacientes hoje.',opts:['Pode remarcar','Espere, vou ver']}],
    clients:['Roberta Dias','Carlos Eduardo','Neide Martins','Família Souza'],
    members:[{id:'v1',n:'Dr. Paulo Vieira',c:'Diretor clínico',r:'dono'},{id:'v2',n:'Marta Alves',c:'Coordenadora',r:'admin'},{id:'v3',n:'Você',c:'Recepção',r:'membro'},{id:'v4',n:'Rosa Lima',c:'Recepção',r:'membro'}],seats:5
   },
   {id:'norte',name:'Studio Norte',unit:'Matriz',role:'dono',color:'#C084FC',ini:'SN',owner:'Você',plan:'Essencial',credits:{used:900,limit:20000},theme:{bg1:'#1A0B24',bg2:'#6D28D9',logoText:'Studio Norte'},
    goal:null,stage:0,settings:{nome:'Studio Norte',regiao:'Brasil (São Paulo)',alcance:'rede',reten:'1 ano',ips:[],ipOn:false},
    teams:[{id:'proj',name:'Projetos',gest:['Você'],users:['Lívia Ramos'],reach:'rede',min:false,apps:[]}],
    agents:[{id:'iris',team:'proj',name:'Íris',role:'Organiza briefings',pron:'ela',status:'rascunho',saved:t0-3600000,photo:'img/iagentes/iris/foto.webp',unread:0,b:agentBlocks({onde:{canais:[{id:'mail',n:'E-mail',ok:false}],boas:'Oi! Sou a Íris, do Studio Norte.'}})}],
    needs:[],clients:[],members:[{id:'s1',n:'Você',c:'Sócio',r:'dono'},{id:'s2',n:'Lívia Ramos',c:'Designer',r:'membro'}],seats:5
   }
  ],
  convos:{},iaraUnread:3
 };
}
const SEED=(f=>()=>window.hoMuitos?hoMuitos.escritorio(f()):f())(seed);/* os blocos das páginas também declaram seed() e tomam o nome global: Recomeçar usa esta */
let st=SEED();
const undoFns=new Map();

/* ---------- acesso ---------- */
const O=()=>st.offices.find(o=>o.id===st.office)||st.offices[0];
const AG=id=>id==='iara'?IARA:O().agents.find(a=>a.id===id);
const TEAM=id=>O().teams.find(t=>t.id===id);
const waiting=()=>O().clients.length;
function store(key,seedFn){const k=O().id+':'+key;if(!st.m[k])st.m[k]=seedFn(O());return st.m[k]}

/* ---------- registros ---------- */
const PAGES={},A={},CHANGES={},FORMS={},INPUTS={},MODALS={},DRAWERS={},POPS={},TITLES={};
const NAV=[
 ['Dia a dia',[['inicio','Início','house'],['tarefas','Tarefas','list-checks'],['conversas','Conversas','messages-square']]],
 ['Negócio',[['crm','CRM','users'],['marketing','Marketing','megaphone'],['negocio','Negócio','briefcase']]],
 ['Bastidores',[['qualidade','Qualidade','shield-check'],['dados','Base de dados','database'],['biblioteca','Biblioteca','folder'],['apps','Apps','layout-grid'],['painel','Painel','gauge']]]
];
const NAVKEYS=NAV.flatMap(([,it])=>it.map(x=>x[0]));
function pageFor(r){
 if(PAGES[r])return ()=>PAGES[r]();
 const k=Object.keys(PAGES).filter(k=>k.endsWith('-')&&r.startsWith(k)).sort((a,b)=>b.length-a.length)[0];
 if(k)return ()=>PAGES[k](r.slice(k.length));
 return null;
}
function routeName(r){
 for(const [,it] of NAV)for(const x of it)if(x[0]===r)return x[1];
 const k=Object.keys(TITLES).filter(k=>r===k||(k.endsWith('-')&&r.startsWith(k))).sort((a,b)=>b.length-a.length)[0];
 if(k){const t=TITLES[k];return typeof t==='function'?t(r.slice(k.length)):t}
 return 'Início';
}
function go(r){const h=location.hash.slice(1);if(h===r||(window.END&&END.rota(h)===r)){onRoute(!r.includes('/'));return}location.hash=r}

/* ---------- topo, celular, faixa ---------- */
const GREENS=[['#2DDD00','HeadOffice']];
function navActive(k){const r=st.route;if(r===k)return true;if(r.startsWith(k+'-'))return true;
 const map={inicio:matchMedia('(max-width:767px)').matches?['agente-','novo-iagente']:['agente-','novo-iagente','pra-voce'],tarefas:['tarefa-'],conversas:['conversa-'],crm:['lead-'],painel:['painel-'],apps:['app-'],dados:['base-']};
 return (map[k]||[]).some(p=>r.startsWith(p))}
function officeLogo(o,cls){const t=o.theme||{};return t.logo?`<img class="${cls||''}" src="${t.logo}" alt="${esc(o.name)}">`:`<span class="logotext ${cls||''}">${esc(t.logoText||o.name)}</span>`}
function topbar(){
 const o=O();
 const items=NAV.map(([g,it])=>it.map(([k,l,i])=>{const w=k==='conversas'?waiting():0;const tip=w?`${l} · ${w} ${w===1?'cliente espera':'clientes esperam'}`:l;
  return `<a href="#${k}" ${navActive(k)?'aria-current="page"':''} aria-label="${tip}" data-tip="${tip}">${ic(i)}<span class="lb">${l}</span>${w?`<b class="bn num" aria-hidden="true">${w>99?"99+":w}</b>`:''}</a>`}).join('')).join('');
 const left=o.credits.limit-o.credits.used;
 return `<header class="top ${st.navNames?'names':''}">
 <a class="applogo" href="#inicio" aria-label="HeadOffice, ir para o Início" data-tip="HeadOffice"><img src="img/applogo.png" alt=""></a>
 <nav class="tnav ${st.navNames?'names':''}" aria-label="Menu principal">${items}</nav>
 <button type="button" class="iconbtn tnav-more" data-act="pop" data-pop="mais" aria-label="Mais páginas" data-tip="Mais páginas" hidden>${ic('ellipsis')}</button>
 <span class="mid"><a class="wordmark" href="#inicio" aria-label="${esc(o.name)}, ir para o Início"${!(o.theme||{}).logo&&o.name.length>24?` data-tip="${esc(o.name)}"`:''}>${officeLogo(o)}</a></span>
 <button type="button" class="iconbtn" data-act="palette" aria-label="Buscar (Ctrl K)" data-tip="Buscar · Ctrl K">${ic('search')}</button>
 <a class="credits" href="#config-faturamento" data-tip="Você tem ${nfmt(left)} créditos. Já usou ${nfmt(o.credits.used)} de ${nfmt(o.credits.limit)} neste mês">${ic('zap','s')}<b class="num">${nfmt(left)}</b><span class="pl">· ${esc(o.plan)}</span></a>
 <button type="button" class="officebtn" data-act="pop" data-pop="office" aria-haspopup="menu" aria-expanded="${st.pop?.k==='office'}" aria-label="Escritório ${esc(o.name)}. Trocar de escritório" data-tip="${o.name.length>18?esc(o.name)+' · ':''}${esc(o.unit)} · você é ${ROLES[o.role].n}">
  <span class="on">${esc(o.name)}</span>${ic('chevrons-up-down','s')}
 </button>
 <button type="button" class="avbtn${["inicio","tarefas","conversas"].some(navActive)||["iara","pra-voce"].includes(st.route)?"":" aqui"}" data-act="pop" data-pop="profile" aria-label="Menu e perfil" aria-haspopup="menu" aria-expanded="${st.pop?.k==='profile'}" data-tip="Menu e perfil">${euAv(32,'background:#383838')}${ic('chevron-down','s')}</button>
 </header>`
}
function bottomnav(){
 const cur=k=>navActive(k)?'aria-current="page"':'',pv=(window.PV?PV.count():0)+(window.FM&&FM.avN?FM.avN():0);
 return `<nav class="bnav" aria-label="Menu do celular">
 <a href="#inicio" ${cur('inicio')}>${ic('house')}Início</a>
 <a href="#tarefas" ${cur('tarefas')}>${ic('list-checks')}Tarefas</a>
 <a href="#conversas" ${cur('conversas')}>${ic('messages-square')}Conversas${waiting()?`<span class="bn num">${waiting()}</span>`:''}</a>
 <button type="button" data-act="chat-open"><img src="img/iara.jpg" alt="">Iara</button>
 <a href="#pra-voce" data-act-pv ${st.route==='pra-voce'?'aria-current="page"':''} aria-label="${pv?`Pra você, ${pv} ${pv===1?'item espera':'itens esperam'}`:'Pra você, tudo em dia'}">${ic('hand')}Pra você<span class="bn num pv-bn" data-n="${pv}" aria-hidden="true" ${pv?'':'hidden'}><i>${pv}</i></span></a>
 </nav>`
}
/* 3.29 · a prévia (pasta /previa/) mostra o número da versão na faixa; a raiz não mostra */
const HO_V='3.30-p2',HO_PREV=/\/(previa|teste-[a-z-]+)\//.test(location.pathname),HO_TESTE=/\/teste-[a-z-]+\//.test(location.pathname);
function stripHtml(){
 return `<span class="sp-t"><b>Protótipo<span class="sp-l"> navegável</span></b><span class="sp-l"> · dados fictícios</span>${HO_PREV?`<span class="sp-v num"> · ${HO_TESTE?'teste':'prévia'} ${HO_V}</span>`:''}</span>
 <button type="button" data-act="roteiro" aria-label="Roteiro de teste">${ic('route','s')}<span class="sp-l">Roteiro de teste</span><span class="sp-s">Roteiro</span></button>
 <button type="button" class="lg-tg" data-act="glass" role="switch" aria-checked="${!!st.glass}"><span class="lg-sw" aria-hidden="true"><i></i></span><span class="sp-l">Vidro líquido</span><span class="sp-s">Vidro</span></button>


 <button type="button" data-act="reset" aria-label="Recomeçar" data-tip="Recomeçar">${ic('rotate-ccw','s')}<span class="sp-l">Recomeçar</span></button>`
}

/* ---------- chat bubble da HeadOffice ---------- */
function chatAgents(){return [IARA,...O().agents]}
function unreadOf(a){return a.id==='iara'?st.iaraUnread:(a.unread||0)}
const cnt=n=>n>9?'9+':String(n);
function convo(id){const k=O().id+':'+id;if(!st.convos[k]){const a=AG(id);
 st.convos[k]=id==='iara'?(()=>{/* 3.28.1.2 · a Iara fala do escritório aberto, não da HeadOffice */const o=O(),n=(o.needs||[]).length,N=['Nada','Uma coisa','Duas coisas','Três coisas','Quatro coisas','Cinco coisas'];
   const pv=window.PV?PV.count():n;if(o.id==='sabor'&&n)return chatSeed('',[['ag',`Bom dia! ${pv} decisões esperam você hoje, todas em Pra você. A mais urgente é a do Guilherme, que espera uma resposta sobre as embalagens há 5 dias.`,1],['ag','Quer que eu abra a pergunta dele para você responder?']]);
   if(!n)return chatSeed('',[['ag',`Bom dia! Nada precisa de você agora no ${o.name}. Quer que eu ajude a montar o primeiro IAgente?`,1]]);
   const t=o.needs[0].title.replace(/[.!?]?$/,'.');return chatSeed('',[['ag',n===1?`Bom dia! Uma coisa precisa de você hoje: ${t}`:`Bom dia! ${n<6?N[n]:n+' coisas'} precisam de você hoje. A mais urgente: ${t}`,1],['ag','Quer que eu abra esse pedido para você responder?']])})()
 :a.status==='precisa'?chatSeed(a.name,[['ag','Oi! Preciso de você para seguir com uma tarefa. Abri o pedido em Precisa de você, no Início.',1]])
 :a.status==='erro'?chatSeed(a.name,[['ag','Não consegui terminar o relatório de leads: não tenho acesso ao CRM. Pode me dar acesso ou pausar a rotina?']])
 :chatSeed(a.name,[['ag',`Oi, aqui é ${a.pron==='ela'?'a':'o'} ${a.name}. Em que posso ajudar?`]]);}
 return st.convos[k]}
function chatHtml(){
 const c=st.chat,ags=chatAgents(),tot=ags.reduce((s,a)=>s+unreadOf(a),0);
 const hidden=st.modal||st.drawer||st.palette;
 if(!c.open)return hidden?'':`<button type="button" class="cb-fab" data-act="chat-open" aria-label="Abrir conversas com a Iara e os IAgentes${tot?`, ${tot} não lidas`:''}" data-tip="Iara e seus IAgentes">${face(IARA,58)}${tot?`<span class="cb-badge num">${cnt(tot)}</span>`:''}</button>`;
 const a=AG(c.agent)||IARA,msgs=convo(a.id);
 const agBtn=x=>{const u=unreadOf(x);return `<button type="button" class="cb-ag" data-act="chat-agent" data-id="${x.id}" aria-pressed="${x.id===a.id}" aria-label="${esc(x.name)}${u?`, ${u} não lidas`:''}" data-tip="${esc(x.name)} · ${STAT[x.status][1]}">${face(x,46)}<span class="sd ${x.status}"></span>${u?`<span class="cb-badge num">${cnt(u)}</span>`:''}</button>`};
 const short=a.id==='iara'?['O que devo fazer primeiro?','Conhecer meu time','O que precisa de mim?',(()=>{const d=O().agents.find(x=>x.status==='rascunho');return d?`Como publico ${d.pron==='ela'?'a':'o'} ${d.name}?`:'Como crio um IAgente?'})()]:['O que você está fazendo agora?','Mostre seu último relatório'];
 const fresh=!msgs.some(m=>m.who==='me');const rp=c.replyTo!=null?msgs[c.replyTo]:null,edit=c.editing!=null?msgs[c.editing]:null;
 const sub=c.typing?`<span class="cb-typ">digitando…</span>`:`<span class="sd2 ${a.status}"></span><span class="sbt">${STAT[a.status][1]}${a.id==='iara'?` · vendo ${esc(routeName(st.route))}`:''}</span>`;
 const panel=`<section class="cbp v2 ${c.dock?'dock':''}" data-ag="${a.id}" role="dialog" aria-label="Conversa com ${esc(a.name)}">
  <div class="cbp-h">${faceSt(a,36)}<div class="who"><div class="nm">${esc(a.name)}</div><div class="sub">${sub}</div></div>
   <div class="acts">
    <button class="iconbtn" data-act="chat-call" aria-label="Ligar para ${esc(a.name)}" data-tip="Ligar">${ic('phone')}</button>
    ${a.id==='iara'?`<button class="iconbtn" data-act="chat-full" aria-label="Abrir em tela cheia" data-tip="Tela cheia">${ic('maximize-2')}</button>`:''}<button class="iconbtn" data-act="pop" data-pop="chat-more" data-id="${a.id}" aria-label="Mais opções da conversa" data-tip="Mais">${ic('ellipsis')}</button>
    <button class="iconbtn" data-act="chat-close" aria-label="Fechar (Esc)" data-tip="Fechar · Esc">${ic('x')}</button>
   </div></div>
  <div class="cbp-row${c.dock?'':' m-only'}" aria-label="Seus IAgentes">${ags.map(agBtn).join('')}</div>
  <div class="cbp-b" id="cbb">${c.tab==='nova'?'<div class="cb-day">Nova conversa</div>':'<div class="cb-day">Hoje</div>'}${msgs.map((m,i)=>cmHtml(m,a,i,msgs)).join('')}</div>
  ${fresh&&!c.typing?`<div class="cbp-sug" aria-label="Sugestões">${short.map(s=>`<button class="chip" data-act="chat-short" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}
  <form class="cbp-f" data-form="chat">${rp||edit?`<div class="cb-ctx">${ic(edit?'pencil':'reply','s')}<div><b>${edit?'Editando sua mensagem':`Respondendo ${rp.who==='me'?'a você':esc(a.name)}`}</b><span>${esc((edit||rp).t)}</span></div><button type="button" class="iconbtn" data-act="chat-ctxx" aria-label="Cancelar">${ic('x','s')}</button></div>`:''}<div class="box"><label class="sr" for="cb-in">Mensagem para ${esc(a.name)}</label><textarea id="cb-in" data-bind="chat.draft" rows="1" placeholder="Mensagem para ${esc(a.name)}">${esc(c.draft||'')}</textarea>
   <div class="bar2"><button type="button" class="iconbtn" data-act="chat-attach" aria-label="Anexar arquivo" data-tip="Anexar">${ic('paperclip')}</button><button type="button" class="iconbtn" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="cb-in" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile')}</button><span style="flex:1"></span><button type="button" class="iconbtn" data-act="chat-mic" aria-label="Falar em vez de digitar" data-tip="Falar">${ic('mic')}</button><button class="send" type="submit" aria-label="Enviar" data-tip="Enviar · Enter">${ic('arrow-up')}</button></div></div></form>
 </section>`;
 const col=c.dock?'':`<div class="cb-col" aria-label="Seus IAgentes">${ags.map(agBtn).join('')}</div><button type="button" class="cb-fab" data-act="chat-close" aria-label="Fechar conversas" data-tip="Fechar · Esc"><span class="x">${ic('x','l')}</span></button>`;
 return panel+col;
}
POPS['chat-more']=()=>{const c=st.chat,a=AG(c.agent)||IARA,el=a.pron==='ela'?'ela':'ele';return `${a.id==='iara'?`<button class="pi" data-act="chat-full">${ic('maximize-2')}Abrir em tela cheia</button><hr>`:''}<button class="pi" data-act="chat-new">${ic('square-pen')}Nova conversa</button><button class="pi" data-act="chat-hist">${ic('history')}Conversas anteriores</button><button class="pi" data-act="chat-see">${ic('eye')}O que ${el} vê nesta tela</button><hr><button class="pi" data-act="chat-dock">${ic(c.dock?'panel-left-close':'panel-left')}${c.dock?'Soltar da lateral':'Encaixar na lateral'}</button>`};

const EMOJI_SETS=[['Rostos',[['😀','sorrindo feliz'],['😃','feliz'],['😄','rindo'],['😁','sorriso'],['😆','rindo muito'],['😅','alivio suor'],['😂','chorando de rir'],['🤣','rolando de rir'],['🙂','leve sorriso'],['😉','piscando'],['😊','fofo corado'],['😇','anjo'],['🥰','apaixonado'],['😍','olhos de coracao'],['🤩','estrela uau'],['😘','beijo'],['😋','gostoso'],['😎','oculos legal'],['🤓','nerd'],['🧐','analisando'],['🤔','pensando duvida'],['🤨','desconfiado'],['😐','neutro'],['😶','sem palavras'],['🙄','revirando olhos'],['😏','sarcastico'],['😬','tenso nervoso'],['😮','surpreso'],['😯','espantado'],['😲','chocado'],['🥱','bocejo sono'],['😴','dormindo'],['😌','aliviado'],['😔','pensativo triste'],['😢','chorando triste'],['😭','chorando muito'],['😤','bravo bufando'],['😠','irritado'],['😡','furioso'],['🤯','explodindo cabeca'],['😳','envergonhado'],['🥺','pedindo por favor'],['😱','gritando medo'],['🤗','abraco'],['🫡','continencia ok'],['🤫','silencio'],['🫠','derretendo'],['🥳','festa comemoracao'],['🤒','doente'],['🤠','cowboy']]],['Gestos',[['👍','joinha ok sim'],['👎','nao ruim'],['👌','perfeito ok'],['🤌','italiano'],['✌️','paz'],['🤞','dedos cruzados sorte'],['🤙','me liga'],['👏','palmas'],['🙌','celebrando maos'],['🫶','coracao maos'],['🙏','obrigado por favor'],['🤝','acordo aperto de maos'],['💪','forca'],['👋','oi tchau'],['✋','pare'],['👀','olhando vendo'],['🫂','abraco apoio'],['👊','soco'],['✍️','escrevendo'],['🫵','voce']]],['Coração',[['❤️','coracao amor'],['🧡','laranja'],['💛','amarelo'],['💚','verde'],['💙','azul'],['💜','roxo'],['🖤','preto'],['🤍','branco'],['💔','coracao partido'],['❤️‍🔥','paixao'],['💯','cem perfeito'],['✨','brilho'],['⭐','estrela'],['🔥','fogo top'],['⚡','raio rapido'],['🎉','festa parabens'],['🎊','confete'],['🏆','trofeu vitoria'],['🥇','primeiro lugar'],['🎯','alvo meta']]],['Trabalho',[['✅','feito certo'],['❌','errado nao'],['⚠️','atencao alerta'],['❓','pergunta'],['❗','importante'],['💡','ideia'],['📌','fixar'],['📅','agenda data'],['⏰','horario alarme'],['📈','crescendo subindo'],['📉','caindo'],['💰','dinheiro'],['💸','gasto'],['📦','pedido entrega'],['🚀','lancamento foguete'],['🛠️','ferramenta conserto'],['📎','anexo'],['📝','anotacao'],['📞','telefone ligacao'],['💬','mensagem conversa'],['📣','anuncio'],['🔒','seguro cadeado'],['☕','cafe'],['🍕','pizza'],['🎁','presente']]]];
/* v3.11 seletor completo de emojis: recentes, categorias com atalhos, busca. Serve para reagir (data-i) e para inserir no campo (data-to) */
const EMJ_TAB={'Usados recentemente':'🕘','Rostos':'😀','Gestos e pessoas':'👋','Corações':'❤️','Animais e natureza':'🌿','Comida':'🍰','Atividades':'⚽','Viagem e lugares':'✈️','Objetos':'💡','Símbolos':'✅','Bandeiras':'🏳️'};
function emjRecent(){return st.emRecent||(st.emRecent=['👍','❤️','🔥','😂','🙏','😮','👏','🎉'])}
function emjUse(e){const r=emjRecent().filter(x=>x!==e);r.unshift(e);st.emRecent=r.slice(0,16)}
POPS['chat-emoji']=p=>{const ins=p.to!=null&&p.to!=='';const btn=(e,k)=>ins?`<button data-act="emj-ins" data-to="${esc(p.to)}" data-e="${e}" data-k="${esc(k)}" aria-label="${esc(k.split(' ')[0])}" title="${esc(k.split(' ')[0])}">${e}</button>`:`<button data-act="chat-react" data-i="${p.id}" data-e="${e}" data-k="${esc(k)}" aria-label="${esc(k.split(' ')[0])}" title="${esc(k.split(' ')[0])}">${e}</button>`;
 const groups=[['Usados recentemente',emjRecent().map(e=>[e,'recente'])],...EMOJI_ALL];
 return `<div class="emj"><div class="search emj-s">${ic('search','s')}<input class="inp" id="emj-q" placeholder="Buscar emoji" data-act-input="emj-q" aria-label="Buscar emoji"></div><nav class="emj-t" aria-label="Categorias">${groups.map(([g],k)=>`<button data-act="emj-tab" data-k="${k}" aria-label="${g}" data-tip="${g}">${EMJ_TAB[g]||'•'}</button>`).join('')}</nav><div class="emj-b">${groups.map(([g,l],k)=>`<div class="emj-g" data-g="${k}"><span class="emj-h">${g}</span><div class="emj-l">${l.map(([e,n])=>btn(e,n)).join('')}</div></div>`).join('')}<p class="emj-0" hidden>Nenhum emoji com esse nome.</p></div></div>`};
INPUTS['emj-q']=el=>{const q=el.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let n=0;document.querySelectorAll('#pop .emj-l button').forEach(b=>{const k=(b.dataset.k||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');const ok=!q||k.includes(q);b.hidden=!ok;if(ok)n++});document.querySelectorAll('#pop .emj-g').forEach(g=>g.hidden=(q&&g.dataset.g==='0')||![...g.querySelectorAll('button')].some(b=>!b.hidden));const t=document.querySelector('#pop .emj-t');if(t)t.hidden=!!q;const z=document.querySelector('#pop .emj-0');if(z)z.hidden=!!n};
Object.assign(A,{'emj-tab'(el){const b=document.querySelector('#pop .emj-b'),g=document.querySelector(`#pop .emj-g[data-g="${el.dataset.k}"]`);if(b&&g)b.scrollTo({top:g.offsetTop-b.offsetTop,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelectorAll('#pop .emj-t button').forEach(x=>x.classList.toggle('on',x===el))},
 'emj-ins'(el){const e=el.dataset.e,t=document.getElementById(el.dataset.to);emjUse(e);if(t){const a=t.selectionStart??t.value.length,b=t.selectionEnd??a;t.value=t.value.slice(0,a)+e+t.value.slice(b);t.dispatchEvent(new Event('input',{bubbles:true}));const c=a+e.length;st.pop=null;render();const t2=document.getElementById(el.dataset.to);if(t2){t2.value=t.value;t2.focus();try{t2.setSelectionRange(c,c)}catch(_){}}}else{st.pop=null;render()}}});

const cvRx={};
const REACTS=['👍','❤️','🔥','😂','😮','🙏'];
/* v3.11 barra de reação compacta (Conversas e teste): 6 rápidos + seletor completo */
function rxBar(key,rx){return `${rx?`<button class="rx-chip" data-act="chat-react" data-i="${key}" data-e="${rx}" aria-label="Tirar sua reação ${rx}">${rx}</button>`:''}<div class="rx-hov" role="toolbar" aria-label="Reagir">${REACTS.map(e=>`<button data-act="chat-react" data-i="${key}" data-e="${e}" aria-label="Reagir com ${e}" class="${rx===e?'on':''}">${e}</button>`).join('')}<button data-act="pop" data-pop="chat-emoji" data-id="${key}" aria-label="Todos os emojis" data-tip="Todos os emojis">${ic('plus','s')}</button></div>`}
function cmHtml(m,a,i,list){
 list=list||[];
 if(m.who==='sys')return `<div class="cb-sys" data-key="s${i}">${esc(m.t)}</div>`;
 const prev=list[i-1],next=list[i+1],first=!prev||prev.who!==m.who||prev.who==='sys',last=!next||next.who!==m.who;
 const anim=m.fresh?' in':'';
 const rx=RVISTO.selo(m.rx&&m.rx.ag,'ag',a.name)+RVISTO.selo(m.rx&&m.rx.me,'me','',`data-act="chat-react" data-i="${i}" data-e="${m.rx&&m.rx.me}"`),ky=`data-key="${esc('c'+(m.id||i))}"`;
 const quote=m.reply?`<div class="cb-q"><b>${m.reply.who==='me'?'Você':esc(a.name)}</b>${esc(m.reply.t)}</div>`:'';
 const bar=`<div class="cb-hov" role="toolbar" aria-label="Ações da mensagem">${REACTS.map(e=>`<button data-act="chat-react" data-i="${i}" data-e="${e}" aria-label="Reagir com ${e}">${e}</button>`).join('')}<button data-act="pop" data-pop="chat-emoji" data-id="${i}" aria-label="Todos os emojis" data-tip="Todos os emojis">${ic('plus','s')}</button><span class="sep"></span><button data-act="chat-reply" data-i="${i}" aria-label="Responder" data-tip="Responder">${ic('reply','s')}</button>${m.who==='me'?`<button data-act="chat-edit" data-i="${i}" aria-label="Editar" data-tip="Editar">${ic('pencil','s')}</button>`:`<button data-act="fb-copy" data-i="${i}" aria-label="Copiar" data-tip="Copiar">${ic('copy','s')}</button>`}</div>`;
 if(m.who==='me'){const lastMe=!list.slice(i+1).some(x=>x.who==='me');
  return `<div class="cm2 me${first?' f':''}${last?' l':''}${anim}${rx?' has-rx':''}" ${ky} data-i="${i}">${bar}<div class="bub" data-key="b">${quote}${esc(m.t)}${m.edited?'<span class="ed">editada</span>':''}${rx}</div>${lastMe?RVISTO.linha(m.st==='sent'?'env':st.chat.typing&&st.chat.agent===a.id?{t:st.chat.typing===1?'Pensando':'Escrevendo',n:a.name}:'vis',m.rtm||m.tm):''}</div>`}
 let extra='';
 if(m.change&&m.change.ln){const c=m.change;/* a Iara criou algo: diz o que é, com Ver e Desfazer */extra=`<div class="cb-card"><div class="cc-h">${ic(c.i||'check','s')}${esc(c.h)}</div>${c.ln.map(([l,v])=>`<div class="ln"><span>${esc(l)}</span>${esc(v)}</div>`).join('')}<div class="row">${c.undone?`<span class="small">${ic('undo-2','s')} Desfeito</span>`:`<a class="btn s sm" href="#${c.go}">${ic('eye','s')}${esc(c.goL)}</a><button class="btn g sm" data-act="undochange" data-c="${m.id}">${ic('undo-2','s')}Desfazer</button>`}</div></div>`}
 else if(m.change){const c=m.change;extra=`<div class="cb-card"><div class="cc-h">${ic('git-compare','s')}Mudei uma coisa</div><div class="ln"><span>Onde</span>${esc(c.where)}</div><div class="ln"><span>Antes</span><s>${esc(c.before)}</s></div><div class="ln"><span>Agora</span>${esc(c.after)}</div><div class="row">${c.undone?`<span class="small">${ic('undo-2','s')} Desfeito</span>`:`<button class="btn s sm" data-act="seechange" data-id="${c.agent}" data-k="${c.k}">${ic('eye','s')}Ver na tela</button><button class="btn g sm" data-act="undochange" data-c="${m.id}">${ic('undo-2','s')}Desfazer</button>`}</div></div>`}
 if(m.proposal)extra=`<div class="cb-card"><div class="row">${face(m.proposal,40)}<div><b>${esc(m.proposal.name)}</b><div class="small">${esc(m.proposal.role)}</div></div></div><div class="row"><button class="btn p sm" data-act="see-prop">Revisar proposta</button></div></div>`;
 if(m.team)extra+=`<div class="cb-card cb-team">${O().agents.map(x=>`<a class="cbt" href="#agente-${x.id}">${face(x,32)}<span class="cbt-t"><b>${esc(x.name)}</b><span>${esc(x.role)}</span></span><span class="cbt-s ${x.status}"><i></i>${STAT[x.status][1]}</span></a>`).join('')}</div>`;
 if(m.link)extra+=`<div class="cb-chips"><a class="chip" href="#${m.link[0]}">${esc(m.link[1])}${ic('arrow-right','s')}</a></div>`;
 const au=m.audio?vpHtml(`cb-${st.chat.agent}-${i}`,m.audio===1?45:8,{tr:esc(m.t),who:a.name}):'';
 if(m.tel)extra+=`<div class="rv-tel">${m.tel.map(([n,t])=>`<a class="btn s sm" href="tel:${n}">${ic('phone','s')}${esc(t)}</a>`).join('')}</div>`;
 return `<div class="cm2 ag${first?' f':''}${last?' l':''}${anim}${rx?' has-rx':''}" ${ky} data-i="${i}">${last?`<span class="av">${face(a,24)}</span>`:'<span class="av"></span>'}<div class="col">${bar}<div class="bub${au?' au':''}" data-key="b">${quote}${au||esc(m.t).replace(/\n/g,'<br>')}${rx}</div>${extra}${window.RQ?RQ.bal(m,a,i,list):''}${last?`<span class="ctm">${m.tm}</span>`:''}</div></div>`
}
function openIara(draft,ctx,title){openChat('iara',draft,ctx,title);cbFit()}
function openChat(id,draft,ctx){
 st.pop=null;const c=st.chat;c.open=true;c.agent=id;c.draft=draft||'';c.ctx=ctx||null;c.tab=ctx?'nova':'atual';
 const a=AG(id);if(a&&a.id!=='iara')a.unread=0;if(id==='iara')st.iaraUnread=0;
 if(ctx){const k=O().id+':'+id;st.convos[k]=[]}
 render();focusSoon('#cb-in',true);
}
const changeRestore=new Map();let mid=0;
/* Atualiza só a conversa aberta: nada de redesenhar o app inteiro (sem piscar, sem recarregar fotos) */
function chatPatch(){
 const c=st.chat,sec=document.querySelector('.cbp.v2');const a=AG(c.agent)||IARA;
 if(!c.open||!sec||sec.dataset.ag!==a.id||sec.classList.contains('dock')!==!!c.dock||st.pop){render();return}
 if(!st.pop){const pp=document.getElementById('pop');if(pp)pp.remove()}
 const tmp=document.createElement('div');tmp.innerHTML=chatHtml();const ns=tmp.querySelector('.cbp.v2');if(!ns){render();return}
 const sub=sec.querySelector('.cbp-h .sub'),nsub=ns.querySelector('.cbp-h .sub');if(sub&&nsub&&sub.innerHTML!==nsub.innerHTML)sub.innerHTML=nsub.innerHTML;
 const ob=sec.querySelector('#cbb'),nb=ns.querySelector('#cbb');const near=ob.scrollHeight-ob.scrollTop-ob.clientHeight<120;
 const ins=[];CHATV.morph(ob,nb,ins);ins.forEach(CHATV.nasce);if(window.a11yFix)a11yFix(ob);const added=ins.some(e=>e.classList&&e.classList.contains('cm2'));
 const sg=sec.querySelector('.cbp-sug'),nsg=ns.querySelector('.cbp-sug');if(sg&&!nsg)sg.remove();else if(!sg&&nsg)sec.querySelector('.cbp-f').before(nsg);
 const f=sec.querySelector('.cbp-f'),nf=ns.querySelector('.cbp-f');const cx=f.querySelector('.cb-ctx'),ncx=nf.querySelector('.cb-ctx');if(cx&&!ncx)cx.remove();else if(ncx){if(cx)cx.replaceWith(ncx);else f.prepend(ncx)}
 const ta=sec.querySelector('#cb-in');if(ta&&ta.value!==(c.draft||''))ta.value=c.draft||'';
 const nM=convo(a.id).length,mais=nM>(sec.__nm==null?nM:sec.__nm);sec.__nm=nM;
 if(added||mais){/* tocar num botão não mexe na rolagem; mensagem nova, sim */ob.style.scrollBehavior='smooth';ob.scrollTop=ob.scrollHeight;setTimeout(()=>{ob.scrollTop=ob.scrollHeight},360)}
}
function chatSend(){
 const c=st.chat,text=(c.draft||'').trim();if(!text){focusSoon('#cb-in');return}
 const a=AG(c.agent),list=convo(a.id);list.forEach(m=>m.fresh=false);
 if(c.editing!=null){const m=list[c.editing];if(m){m.t=text;m.edited=true}c.editing=null;c.draft='';chatPatch();toast('Mensagem editada');return}
 const rp=c.replyTo!=null?list[c.replyTo]:null;c.replyTo=null;
 const me={who:'me',t:text,tm:now(),st:'sent',fresh:true,id:'m'+(++mid)};if(rp)me.reply={who:rp.who,t:rp.t.slice(0,80)};
 list.push(me);c.draft='';chatPatch();
 /* mesma leitura da tela cheia: o que reage, o que só responde e o que pede cuidado */
 const ant=list.slice(0,-1),of=O().id,mem=CHATV.B(a.id),ld=RVISTO.le(text,{id:a.id,ctx:c.ctx,ult:ant.slice().reverse().find(m=>m.who==='ag')||{},antes:ant.filter(m=>m.who==='me'),care:mem.care&&mem.care.n>0?mem.care.c:0});
 if(mem.care&&mem.care.n>0)mem.care.n--;if(ld&&ld.care)mem.care={c:ld.care,n:3};
 const r0=c.ctx&&a.id==='iara'&&!(ld&&ld.t)?iaraReply(text,c.ctx):CHATV.responde(a.id,text,{lista:ant,lido:ld||undefined});
 const rxA=r0.rx,so=r0.so,reply={...r0,who:'ag',tm:now(),id:r0.id||'m'+(++mid)};['rx','so','care','serio','steps'].forEach(k=>delete reply[k]);
 const T=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches?0.4:1;
 const pinta=()=>{if(st.chat.open&&st.chat.agent===a.id&&O().id===of)chatPatch()};
 setTimeout(()=>{me.st='read';me.rtm=now();me.vs=me.rtm;me.fresh=false;RVISTO.diz(`${a.name} viu a sua mensagem`);pinta()},480*T);
 if(rxA)setTimeout(()=>{me.rx={...(me.rx||{}),ag:rxA};RVISTO.diz(`${a.name} reagiu com ${RVISTO.nome(rxA)}`);RVISTO.toca();pinta()},900*T);
 if(so)return;
 const t0=rxA?1350:950;setTimeout(()=>{c.typing=1;pinta()},t0*T);setTimeout(()=>{if(c.typing===1){c.typing=true;pinta()}},(t0+650)*T);
 const parts=reply.tel?[reply.t]:splitReply(reply.t);let t=(t0+650+Math.min(1600,400+reply.t.length*9))*T;
 parts.forEach((p,k)=>{const lastP=k===parts.length-1;setTimeout(()=>{list.forEach(m=>m.fresh=false);const msg=lastP?{...reply,t:p,fresh:true}:{who:'ag',t:p,tm:now(),fresh:true,id:'m'+(++mid)};if(lastP)['t2'].forEach(x=>{if(msg[x])msg.t+=' '+msg[x]});c.typing=!lastP;list.push(msg);/* 3.28.1.4 · resposta que mudou algo na página: a página mostra a mudança na hora */if(lastP&&reply.change)render();else pinta();if(!st.chat.open||st.chat.agent!==a.id){if(a.id==='iara')st.iaraUnread=(st.iaraUnread||0)+1;else a.unread=(a.unread||0)+1}},t);t+=Math.min(1600,500+p.length*10)*T});
}
function splitReply(t){if(t.length<110)return [t];const ss=t.match(/[^.!?]+[.!?]+(\s|$)/g)||[t];if(ss.length<2)return [t];const half=Math.ceil(ss.length/2);return [ss.slice(0,half).join('').trim(),ss.slice(half).join('').trim()].filter(Boolean)}
function agentReply(a,t){if(/relat/i.test(t))return 'O último relatório saiu na segunda. Abro para você em Painel?';if(/fazendo/i.test(t))return a.status==='precisa'?'Estou parado esperando sua resposta sobre as embalagens. Ela está no Início.':'Estou atendendo os clientes que chegam. Nada fora do normal agora.';return 'Anotado. Faço isso e te aviso aqui quando terminar.'}
/* Iara: respostas simuladas. As páginas podem acrescentar regras em IARA_RULES: (texto, ctx) => mensagem ou null */
const IARA_RULES=[];
function iaraReply(text,ctx){
 const base={who:'ag',tm:now(),id:'m'+(++mid)};
 for(const f of IARA_RULES){const r=f(text,ctx,base);if(r)return r}
 if(/primeiro|precisa de mim/i.test(text)){const n=O().needs;return {...base,t:n.length?(m=>`${m.length>1?`${['','','Duas','Três','Quatro','Cinco','Seis'][m.length]||m.length} coisas esperam você. Primeiro, `:'Só uma coisa: '}${m[0]}.${m.length>1?` Depois, ${m.slice(1).join(', ').replace(/, ([^,]*)$/,' e $1')}.`:''}`)(n.map(x=>x.title.replace(/[.!?]$/,'').replace(/^(O|A|Os|As|Um|Uma) /,q=>q.toLowerCase()))):'Nada precisa de você agora. Bom momento para revisar a meta do escritório.',link:['inicio','Abrir o Início']}}
 if(/time|equipe/i.test(text)){const ag=O().agents,need=ag.filter(x=>['precisa','erro','rascunho'].includes(x.status)).length;return {...base,t:`Seu time tem ${ag.length} IAgentes.${need?` ${need} ${need>1?'precisam':'precisa'} de atenção.`:''}`,team:true}}
 if(/publi/i.test(text)){/* 3.28.1.2 · fala do rascunho do escritório aberto */const d=O().agents.find(x=>x.status==='rascunho');if(!d)return {...base,t:'Todos os IAgentes deste escritório já estão no ar. Para criar um novo, toque em Novo IAgente no Início.',link:['inicio','Abrir o Início']};
  if(d.id!=='bento'||window.PRONTO)return {...base,t:window.PRONTO?`${PRONTO.frase(d)} Depois é só tocar em Publicar.`:`Na página ${d.pron==='ela'?'da':'do'} ${d.name}, a faixa “Pronto para publicar” mostra o que falta. Depois é só tocar em Publicar.`,link:['agente-'+d.id,`Abrir ${d.pron==='ela'?'a':'o'} ${d.name}`]};}
 if(/publi/i.test(text))return {...base,t:'Na página do Bento, a faixa “Pronto para publicar” mostra o que falta: conectar o WhatsApp e dizer para quem vai o resumo do dia. Depois é só tocar em Publicar.',link:['agente-bento','Abrir o Bento']}
 return {...base,t:'Entendi. Neste protótipo eu respondo só alguns pedidos de exemplo. Na versão real, eu mostro o que mudaria e só mudo depois do seu ok.'}
}

/* ---------- painel de teste (direita) ---------- */
/* fechar o teste devolve o foco ao botão que o abriu, que foi redesenhado nesse meio tempo */
let testeDe=null;
const quemAbriu=el=>{if(!el||!el.dataset||!el.dataset.act||!el.isConnected)return null;const q=`[data-act="${el.dataset.act}"]`+(el.dataset.id?`[data-id="${CSS.escape(el.dataset.id)}"]`:'');return [q,[...document.querySelectorAll(q)].indexOf(el)]};
function voltaAoTeste(){const t=testeDe;testeDe=null;if(!t)return;setTimeout(()=>{if(st.modal||st.drawer||st.panel)return;const L=[...document.querySelectorAll(t[0])],e=L[t[1]]||L[0];if(e)e.focus({preventScroll:true})},30)}
function panelHtml(){
 const p=st.panel;if(!p)return '';const a=AG(p.id);if(!a)return '';
 return `<aside class="panel" aria-label="Conversa de teste"><div class="panel-h">${face(a,38)}<div class="tt"><b>Testar ${esc(a.name)}</b><span>Você faz o papel do cliente. Nada vai para clientes reais.</span></div><button class="iconbtn" data-act="closepanel" aria-label="Fechar (Esc)" data-tip="Fechar · Esc">${ic('x')}</button></div>
 <div class="panel-b" id="pb" aria-live="polite"><div class="msg">${esc(a.b.onde.boas)}<span class="tm">${esc(a.name)}</span></div>${p.msgs.map((m,i)=>m.who==='sys'?`<div class="msg sys" data-key="t${i}">${esc(m.t)}</div>`:`<div class="msg ${m.who==='me'?'me':''}" data-key="t${i}" data-i="${i}">${esc(m.t)}<span class="tm">${m.who==='me'?'Você, como cliente':esc(a.name)} · ${m.tm}</span>${m.who==='me'?RVISTO.selo(m.ra,'ag',a.name):(m.rx?RVISTO.selo(m.rx,'me','',`data-act="chat-react" data-i="ts:${i}" data-e="${m.rx}"`):'')+rxBar('ts:'+i,null)}</div>${m.who==='me'&&!p.msgs.slice(i+1).some(x=>x.who==='me')?`<div class="rv-pt" data-key="pt">${RVISTO.linha(m.st==='env'?'env':p.typing?{t:p.typing===1?'Pensando':'Escrevendo',n:a.name}:'vis',m.vs||m.tm)}</div>`:''}`).join('')}
 ${!p.msgs.length?`<div class="chips">${(window.GENTE&&GENTE.de(a).teste||['Qual o cardápio de hoje?','Vocês abrem domingo?','Quero encomendar um bolo','Meu pedido atrasou']).map(s=>`<button class="chip" data-act="test-sug" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}</div>
 <form class="panel-f" data-form="test"><label class="sr" for="ts-in">Mensagem</label><textarea class="inp" id="ts-in" data-bind="panel.draft" placeholder="Escreva como se fosse um cliente">${esc(p.draft||'')}</textarea><div class="spread" style="margin-top:8px"><span class="row" style="gap:4px"><button class="btn g sm" type="button" data-act="test-reset">Recomeçar teste</button><button type="button" class="iconbtn" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="ts-in" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile')}</button></span><button class="btn p sm" type="submit">${ic('send','s')}Enviar</button></div></form></aside>`
}
/* 3.29-p4 · respostas às perguntas que alguém digita numa demonstração: entrega, fim de semana, preço, prazo, endereço e pagamento */
const AREPLY=[[/atras|reclam|ruim|errad/i,null],
 [/entreg/i,'Entregamos de segunda a sábado, das 7h às 18h. No domingo é só retirada na loja, das 7h às 13h. Quer que eu anote a sua?'],
 [/pag|pix|cart[aã]o|dinheiro|parcel/i,'Aceitamos Pix, cartão de crédito e débito. Em encomenda grande, pedimos 50% de sinal no Pix para reservar a data.'],
 [/pre[cç]o|quanto (custa|sai|fica|é)|valor|cento/i,'O cento de salgados sai por R$ 89,00 e o kit café da manhã para 10 pessoas, R$ 210,00. Quer o cardápio com todos os preços?'],
 [/prazo|anteced|quanto tempo|demora|com quantos dias/i,'Para encomenda, peço 1 dia de antecedência. Para festa com mais de 200 salgados, 3 dias.'],
 [/endere[cç]|onde fica|onde voc[eê]s ficam|localiza|como chego/i,'A loja fica na Rua dos Ipês, 120, em Santa Tereza. Abrimos de segunda a sábado, das 7h às 20h.'],
 [/s[aá]bado/i,'No sábado abrimos das 7h às 20h e entregamos até as 18h. Para encomendar para sábado, me avisa até sexta.'],
 [/card[aá]pio|menu/i,'O cardápio de hoje tem pão de queijo, broa de milho, bolo de fubá e café coado. Quer que eu mande o cardápio completo?'],[/hor[aá]rio|abre|abrem|fecha|domingo/i,'Abrimos de segunda a sábado, das 7h às 20h. Domingo, das 7h às 13h.'],[/encomend|pedido de|bolo/i,'Anoto sim! Me diz o que você quer, a quantidade e o dia de retirada, que eu passo para a loja confirmar.']];
/* só a conversa do teste muda: nada pisca e a rolagem fica onde estava, a não ser quando chega mensagem nova */
function testPatch(fim){const p=st.panel,o=document.querySelector('.panel .panel-b');if(!p)return;if(!o||st.pop||st.modal||st.drawer){render();return}
 const t=document.createElement('template');t.innerHTML=panelHtml();const n=t.content.querySelector('.panel-b'),ins=[];if(!n){render();return}
 const y=o.scrollTop;CHATV.morph(o,n,ins);ins.forEach(CHATV.nasce);if(window.a11yFix)a11yFix(o);const c=document.getElementById('ts-in');if(c&&c.value!==(p.draft||''))c.value=p.draft||'';
 if(fim)o.scrollTop=o.scrollHeight;else o.scrollTop=y}
function testSend(){
 const p=st.panel,a=AG(p.id),text=(p.draft||'').trim();if(!text){focusSoon('#ts-in');return}
 const eu={who:'me',t:text,tm:now(),st:'env'},ld=RVISTO.le(text,{id:a.id,ult:p.msgs[p.msgs.length-1]||{},antes:p.msgs.filter(m=>m.who==='me').map(m=>({rx:{ag:m.ra}})),care:p.care}),T=matchMedia('(prefers-reduced-motion:reduce)').matches?.4:1;
 /* com um cliente, só o que conversa pede: agradecimento, notícia boa, elogio e cuidado. Pergunta e reclamação seguem o caminho do atendimento */
 const usa=ld&&ld.t&&!/^(reclamacao|nao|perdao|sim|solto)$/.test(ld.tipo)?ld:null,rxA=usa&&usa.rx||ld&&ld.tipo==='pedido'&&ld.rx;if(ld&&ld.care)p.care=ld.care;
 p.msgs.push(eu);p.draft='';testPatch(1);
 setTimeout(()=>{delete eu.st;eu.vs=now();RVISTO.diz(`${a.name} viu a sua mensagem`);testPatch()},480*T);
 if(rxA)setTimeout(()=>{eu.ra=rxA;RVISTO.diz(`${a.name} reagiu com ${RVISTO.nome(rxA)}`);RVISTO.toca();testPatch()},900*T);
 if(usa&&usa.so)return;
 const t0=rxA?1350:950;setTimeout(()=>{p.typing=1;testPatch()},t0*T);setTimeout(()=>{if(p.typing===1){p.typing=true;testPatch()}},(t0+600)*T);
 setTimeout(()=>{p.typing=false;const fora=st.panel!==p;if(usa){p.msgs.push({who:'ag',t:usa.t,tm:now()});if(!fora)testPatch(1);return}const GE=window.GENTE?GENTE.de(a):{},hit=(GE.resps||AREPLY).find(([re])=>re.test(text));
  if(hit&&!hit[1]){p.msgs.push({who:'ag',t:`Sinto muito por isso. Vou passar sua conversa para a ${GE.quem||'Carla'}, da nossa equipe, que resolve com você ainda hoje.`,tm:now()});p.msgs.push({who:'sys',t:`${a.name} passaria esta conversa para a equipe, em Conversas › Clientes.`})}
  else p.msgs.push({who:'ag',t:hit?hit[1]:GE.padrao||'Posso ajudar com cardápio, horários e encomendas. O que você precisa?',tm:now()});if(!fora)testPatch(1)},(t0+1500)*T);
}

/* ---------- camadas ---------- */
/* menus do topo (escritórios, perfil, mais páginas): abrir e fechar troca só o menu. A página de trás não é redesenhada, então não pisca */
const SO_POP=['office','profile','mais'];
function popR(era){const v=[era,st.pop&&st.pop.k].filter(Boolean),t=document.querySelector('#root .top');if(!t||!v.every(k=>SO_POP.includes(k))||st.modal||st.drawer||st.palette){render();return}
 document.querySelectorAll('#root .pop').forEach(e=>e.remove());const h=popHtml();if(h)root.insertAdjacentHTML('beforeend',h);
 document.querySelectorAll('#root [data-pop][aria-expanded]').forEach(b=>b.setAttribute('aria-expanded',String(!!st.pop&&b.dataset.pop===st.pop.k)))}
function popHtml(){const p=st.pop;if(!p)return '';const f=POPS[p.k];if(!f)return '';return `<div class="pop pop-${p.k}" role="menu" style="left:${p.x}px;top:${p.y}px${p.mh?`;max-height:${p.mh}px`:''}" id="pop">${f(p)}</div>`}
/* 3.24.4: o menu fica preso ao botão. Cabe embaixo: abre embaixo. Só sobe se couber inteiro acima sem cobrir a barra do topo.
   Se não couber em nenhum lado, abre no lado com mais espaço e a lista rola por dentro (título e busca ficam parados). */
function popFit(pp,ar){if(!pp||!ar||!st.pop)return;const top=document.querySelector('header.top'),tr=top&&top.getBoundingClientRect(),tb=tr&&tr.height&&tr.top<140&&tr.bottom<ar.top?Math.max(12,tr.bottom+6):12;
 const bn=document.querySelector('.bnav'),br=bn&&bn.getBoundingClientRect(),fim=br&&br.height&&ar.bottom<br.top?br.top:innerHeight;
 pp.style.maxHeight='';const h=pp.scrollHeight+2,below=fim-ar.bottom-6-(fim<innerHeight?8:12),above=ar.top-6-tb;let y=ar.bottom+6,mh=0;
 if(h>below){if(h<=above)y=ar.top-h-6;else if(above>below&&below<200){mh=Math.floor(above);y=ar.top-6-mh}else mh=Math.floor(below)}
 mh=mh?Math.max(160,mh):0;if(mh&&y<tb&&y!==ar.bottom+6)y=tb;pp.style.top=y+'px';pp.style.maxHeight=mh?mh+'px':'';st.pop.y=y;st.pop.mh=mh||0}
function drawerHtml(){const d=st.drawer;if(!d)return '';const f=DRAWERS[d.k];if(!f)return '';const r=f(d);if(!r)return '';
 return `<div class="backdrop" data-act="closedrawer"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="${esc(r.t)}"><div class="drawer-h">${r.icon?`<span class="ic-tile">${ic(r.icon)}</span>`:''}<h2>${esc(r.t)}</h2>${r.head||''}<button class="iconbtn" data-act="closedrawer" aria-label="Fechar (Esc)" data-tip="Fechar · Esc">${ic('x')}</button></div><div class="drawer-b">${r.b}</div>${r.f?`<div class="drawer-f">${r.f}</div>`:''}</aside>`}
function modalHtml(){const m=st.modal;if(!m)return '';const f=MODALS[m.k];if(!f)return '';const r=f(m);if(!r)return '';
 return `<div class="backdrop" data-act="closemodal"></div><div class="modal ${r.wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="modal-h"><h2 id="mt">${esc(r.t)}</h2><button class="iconbtn" data-act="closemodal" aria-label="Fechar (Esc)" data-tip="Fechar · Esc">${ic('x')}</button></div><div class="modal-b">${r.b}</div>${r.f?`<div class="modal-f">${r.f}</div>`:''}</div>`}
function toastsHtml(){return `<div class="toasts" aria-live="polite">${(st.toasts||[]).map(t=>`<div class="toast" role="status">${ic('circle-check','s')}${esc(t.t)}${undoFns.has(t.id)?`<button data-act="undo" data-id="${t.id}">Desfazer</button>`:''}</div>`).join('')}</div>`}
/* destinos da busca: as páginas podem acrescentar em SEARCH: () => [[rota, rótulo, ícone, grupo]] */
const SEARCH=[];
function paletteHtml(){
 if(!st.palette)return '';const o=O();
 let rows=[...NAV.flatMap(([,it])=>it.map(x=>[x[0],x[1],x[2],'Páginas'])),...o.agents.map(a=>['agente-'+a.id,`${a.name} · ${a.role}`,'bot','IAgentes']),...CFG_ITEMS().map(([k,l])=>['config-'+k,'Configurações › '+l,'settings','Configurações'])];
 SEARCH.forEach(f=>{try{rows=rows.concat(f())}catch(e){}});
 const q=(st.pq||'').toLowerCase();const flat=[];const groups={};
 rows.filter(x=>x[1].toLowerCase().includes(q)).slice(0,40).forEach(x=>{(groups[x[3]]=groups[x[3]]||[]).push(x)});
 const html=Object.entries(groups).map(([g,it])=>`<div class="grp">${g}</div>`+it.map(x=>{flat.push(x[0]);const i=flat.length-1;return `<a href="#${x[0]}" data-act="closepal" aria-selected="${i===(st.psel||0)}">${ic(x[2])}${esc(x[1])}</a>`}).join('')).join('');
 st._pflat=flat;
 return `<div class="backdrop" data-act="closepal"></div><div class="palette" role="dialog" aria-label="Buscar"><div class="pin">${ic('search')}<input id="palin" placeholder="Buscar páginas, IAgentes, tarefas e configurações" value="${esc(st.pq||'')}" aria-label="Buscar" autocomplete="off"><kbd>Esc</kbd></div><div class="res" id="palres">${html||'<p class="muted" style="padding:12px">Nada encontrado.</p>'}</div></div>`
}
let CFG_ITEMS=()=>[];

/* ---------- páginas padrão ---------- */
function skeleton(){return `<div class="skel" style="height:34px;width:38%;margin-bottom:28px"></div><div class="skel" style="height:96px;margin-bottom:16px"></div><div class="skel" style="height:64px;margin-bottom:8px"></div><div class="skel" style="height:64px;margin-bottom:8px"></div><div class="skel" style="height:280px;margin-top:24px"></div>`}
function notFound(){return `<div class="empty"><div class="eic">${ic('circle-help')}</div><h3>Esta página não existe</h3><p>O endereço pode estar errado ou o item foi apagado.</p><a class="btn p" href="#inicio">Ir para o Início</a></div>`}
/* cabeçalho que a pessoa pode recolher (Tarefas, CRM): fica só o título numa linha fina com o resumo, e a escolha fica guardada */
function phMin(k){if(!st.phMin){try{st.phMin=JSON.parse(localStorage.getItem('ho-phmin')||'{}')}catch(e){st.phMin={}}}return !!st.phMin[k]}
/* o botão diz o que faz agora: Compacto quando o topo está aberto, Expandir quando está compacto; a largura não muda */
const phTL=m=>`${ic(m?'unfold-vertical':'fold-vertical','s')}<span>${m?'Expandir':'Compacto'}</span>`;
function phTog(k,label){const m=phMin(k);return `<button class="btn s ph-tg" data-act="ph-min" data-k="${k}" aria-pressed="${m}" aria-label="Topo compacto em ${label}" data-tip="${m?'Mostrar o resumo de novo':'Esconder o resumo e dar mais espaço ao quadro'}">${phTL(m)}</button>`}
/* 3.28.1 · cabeçalho único de Tarefas e CRM (refs: Linear, Attio, Pipedrive):
   linha 1 = título, seletor ou abas, resumo curto (só no compacto) e ações, que nunca saem do lugar;
   linha 2 = resumo (descrição e indicadores), que fecha com transição contínua; o quadro cresce junto */
function phx(o){const m=o.k&&o.tog!==false?phMin(o.k):false;
 return `<div class="phx${m?' min':''}"${o.k?` data-phx="${o.k}"`:''}><div class="phx-a"><h1 class="phx-t">${o.icon?`<span class="hic">${ic(o.icon)}</span>`:''}<span class="phx-tn">${esc(o.title)}</span></h1>${o.sel||''}${o.tabs?`<div class="phx-tabs">${o.tabs}</div>`:''}<span class="phx-sum" aria-hidden="${!m}">${o.sum||''}</span><div class="acts">${o.acts||''}${o.k&&o.tog!==false?phTog(o.k,o.title):''}</div></div>${o.desc||o.big?`<div class="phx-b"${m?' inert':''}><div class="phx-bi">${o.desc?`<p class="phx-d">${o.desc}</p>`:''}${o.big||''}</div></div>`:''}</div>`}
window.phx=phx;
A['ph-min']=el=>{const k=el.dataset.k;phMin(k);st.phMin[k]=!st.phMin[k];const m=st.phMin[k];try{localStorage.setItem('ho-phmin',JSON.stringify(st.phMin))}catch(e){}
 const box=document.querySelector(`[data-phx="${k}"]`);if(!box){render();return}
 box.classList.toggle('min',m);const b=box.querySelector('.phx-b');if(b){if(m)b.setAttribute('inert','');else b.removeAttribute('inert')}
 const sm=box.querySelector('.phx-sum');if(sm)sm.setAttribute('aria-hidden',String(!m));
 el.setAttribute('aria-pressed',String(m));el.innerHTML=phTL(m);el.dataset.tip=m?'Mostrar o resumo de novo':'Esconder o resumo e dar mais espaço ao quadro';
 /* o quadro acompanha a altura do resumo quadro a quadro, sem salto */
 const t0=performance.now();const loop=()=>{if(window.hoFit)hoFit();if(performance.now()-t0<460)requestAnimationFrame(loop)};loop()};
function pageHead(icon,title,desc,acts,crumbs){
 return `${crumbs?`<nav class="crumbs" aria-label="Você está em">${crumbs.map((c,i)=>i<crumbs.length-1?`<a href="#${c[0]}">${esc(c[1])}</a>${ic('chevron-right','s')}`:`<span>${esc(c[1])}</span>`).join('')}</nav>`:''}<div class="pagehead"><div><h1>${icon?`<span class="hic">${ic(icon)}</span>`:''}${esc(title)}</h1>${desc?`<p>${desc}</p>`:''}</div>${acts?`<div class="acts">${acts}</div>`:''}</div>`
}
const emptyState=(icon,t,d,btn)=>`<div class="empty"><div class="eic">${ic(icon)}</div><h3>${t}</h3><p>${d}</p>${btn||''}</div>`;

/* ---------- render ---------- */
const root=document.getElementById('root');
window.__kbd=false;addEventListener('keydown',e=>{if(e.key==='Tab'||e.key.startsWith('Arrow')||e.key==='Enter'||e.key===' ')window.__kbd=true},true);addEventListener('pointerdown',()=>{window.__kbd=false},true);
/* v3.9 chave do vidro líquido: troca com um esmaecer curto, sem mexer na rolagem */
function setGlass(on,withToast){
 const SEL=['#main','#os-pane','.os-rail','#cbb','#pb','.cf-pane'],se=document.scrollingElement,y=se?se.scrollTop:0,keep=SEL.map(q=>{const e=document.querySelector(q);return e?e.scrollTop:null});
 const back=()=>{if(se)se.scrollTop=y;SEL.forEach((q,k)=>{const e=document.querySelector(q);if(e&&keep[k]!=null)e.scrollTop=keep[k]})};
 const go=()=>{st.glass=on;if(!(st.pop&&st.pop.k==='profile'))st.pop=null;try{localStorage.setItem('ho-glass',on?'1':'0')}catch(e){}render();back()};
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(document.startViewTransition&&!rm){const de=document.documentElement;let ran=false;const run=()=>{if(ran)return;ran=true;go()};de.classList.add('lg-vt');const t=document.startViewTransition(run);t.ready.catch(()=>{});t.finished.catch(()=>{}).then(()=>de.classList.remove('lg-vt'));setTimeout(()=>{if(!ran){try{t.skipTransition()}catch(e){}run();de.classList.remove('lg-vt')}},260)}else go();
 if(withToast)toast(on?'Vidro líquido ligado':'Vidro líquido desligado',()=>setGlass(!on,false));
}
/* Clique no computador, Toque no celular */
function TQ(){try{return matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches?'Toque':'Clique'}catch(e){return 'Clique'}}
/* 3.29 · um painel de lado por vez: abrir a Iara (ou outra conversa) guarda o teste, e abrir o teste fecha a conversa. O teste volta de onde parou */
let panelWas=false,panelRota='';const testes={};
function umPainel(){if(st.panel){if(!panelWas)panelRota=st.route;else if(panelRota!==st.route){/* saiu da página: o teste fecha, e volta de onde parou quando abrir de novo */testes[O().id+st.panel.id]=st.panel;st.panel=null}}
 if(st.panel){testes[O().id+st.panel.id]=st.panel;if(st.chat.open){if(panelWas)st.panel=null;else st.chat.open=false}}panelWas=!!st.panel}
function render(){
 umPainel();
 const o=O(),de=document.documentElement;
 de.style.setProperty('--office',o.color);de.style.setProperty('--brand',st.green);de.style.setProperty('--brand-soft',hexA(st.green,.12));
 {const t=o.theme||{};de.style.setProperty('--bg1',t.bg1||'#0B1220');de.style.setProperty('--bg2',t.bg2||'#1E3A8A')}
 de.style.setProperty('--font','"InterVariable","Inter",system-ui,sans-serif');
 de.classList.toggle('lg',!!st.glass);
 let page;
 if(st.loading)page=skeleton();
 else{const f=pageFor(st.route);page=f?f():notFound()}
 const dock=st.chat.open&&st.chat.dock;
 /* 3.28.1.2 · o relógio do fundo vai na própria camada; mudar uma variável na página inteira a cada desenho refazia o estilo de tudo */
 const auT=(performance.now()/1000).toFixed(2)+'s';const pv0=document.getElementById('pop'),pvC=pv0&&pv0.className,pvY=pv0?pv0.scrollTop:0;
 root.innerHTML=`<div class="app ${dock?'docked':''} ${st.chat.open&&!dock?'chat-float':''} ${st.panel?'panel-open':''}">${topbar()}<div class="frame"><div class="lg-aura" aria-hidden="true" style="--aura-t:${auT}"><div><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i></div></div><main class="content" id="main">${page}</main></div></div>
 ${panelHtml()}${chatHtml()}${bottomnav()}${popHtml()}${drawerHtml()}${modalHtml()}${paletteHtml()}${toastsHtml()}`;
 {const p=pvY&&document.getElementById('pop');if(p&&p.className.split(' ')[1]===pvC.split(' ')[1])p.scrollTop=pvY}
 const sw=document.getElementById('strip');if(sw)sw.innerHTML=stripHtml();
 document.body.classList.toggle('ix-on',st.route==='iara');
 ['pb','cbb','cvth','ixs'].forEach(id=>{const e=document.getElementById(id);if(e){e.style.scrollBehavior='auto';e.scrollTop=e.scrollHeight;/* pergunta com botões abre pelo começo dela */const q=id==='cbb'&&e.querySelector('.cm2:last-child .rq'),u=q&&q.closest('.cm2');if(u)e.scrollTop=Math.min(e.scrollTop,e.scrollTop+u.getBoundingClientRect().top-e.getBoundingClientRect().top-10);e.style.scrollBehavior=''}});
 fitBig();tabsIntoView();
 snap();
}
/* v3.24 letra grande (150% e 200%): selos, números em círculo e pílulas de altura fixa crescem com o texto em vez de deixá-lo vazar */
/* navegador sem field-sizing: a caixa da Iara cresce por aqui */
const cbFit=()=>{const t=document.getElementById('cb-in');if(!t||CSS.supports('field-sizing','content'))return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,190)+'px'};document.addEventListener('input',e=>{if(e.target.id==='cb-in')cbFit()});
function fitBig(){const H=document.documentElement;if(!H.classList.contains('a11y-up'))return;document.querySelectorAll('.content .btn,.content button').forEach(b=>{if(!b.offsetWidth)return;let a=b.parentElement;while(a&&a!==document.body){const cs=getComputedStyle(a);if(parseFloat(cs.borderTopLeftRadius)>=8&&parseFloat(cs.borderRightWidth)>0)break;a=a.parentElement}if(!a||a===document.body)return;const r=b.getBoundingClientRect(),cr=a.getBoundingClientRect();if(r.right>cr.right+1){const p=b.parentElement;p.style.flexWrap='wrap';p.style.minWidth='0';b.style.maxWidth='100%';b.style.whiteSpace='normal'}});if(!H.classList.contains('a11y-big'))return;document.querySelectorAll('.content span,.content b,.content i,.content button,.content div,.pop span,.drawer span,.modal span').forEach(e=>{if(e.children.length>2||e.closest('svg'))return;const t=(e.textContent||'').trim();if(!t||t.length>24)return;const w=e.clientWidth,h=e.clientHeight;if(!w||!h||w>200)return;const ow=e.scrollWidth>w+1,oh=e.scrollHeight>h+4;if(!ow&&!oh)return;if(e.matches('.sr,.sr-only,.visually-hidden'))return;const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowX+cs.overflowY)||cs.clip!=='auto'&&cs.position==='absolute')return;if(h>44&&!(cs.borderRadius.includes('50%')&&h<=72))return;const r=parseFloat(cs.borderTopLeftRadius),circ=cs.borderRadius.includes('50%')||r>=Math.min(w,h)/2-1;if(!circ&&cs.display==='inline')return;const nw=e.scrollWidth,nh=e.scrollHeight;e.style.lineHeight='1.15';if(circ&&nw<=h*1.6){const d=Math.max(nw,nh,w,h)+4;Object.assign(e.style,{width:d+'px',height:d+'px',minWidth:d+'px',minHeight:d+'px',display:cs.display==='inline'?'inline-grid':cs.display,placeItems:'center',flex:'none'})}else if(oh&&!ow){Object.assign(e.style,{height:'auto',minHeight:h+'px',paddingTop:'.15em',paddingBottom:'.15em'})}else if(circ||/inline/.test(cs.display)){Object.assign(e.style,{width:'auto',height:'auto',minHeight:h+'px',maxWidth:'100%',whiteSpace:'normal',paddingTop:'.15em',paddingBottom:'.15em'})}})}
/* v3.24 fileiras de abas: a aba ativa sempre à vista, rolando só a fileira (nunca a página) */
function tabsIntoView(){document.querySelectorAll('.tabs,.cn-tabs,.b1-tabs,.os-tabs,.cf-nav,.os-rail,.at-sub,.x-r,.x-l,.ds-steps').forEach(r=>{if(r.scrollWidth<=r.clientWidth+1)return;const a=r.querySelector('[aria-current=page],[aria-current=step],[aria-current=true],[aria-selected=true],[aria-pressed=true]');if(!a)return;const rl=r.getBoundingClientRect(),al=a.getBoundingClientRect();if(al.width>rl.width-16){r.style.scrollBehavior='auto';r.scrollLeft+=al.left-rl.left-8;r.style.scrollBehavior=''}else if(al.left<rl.left+8||al.right>rl.right-8){const sb=r.style.scrollBehavior;r.style.scrollBehavior='auto';r.scrollLeft+=al.left-rl.left-Math.max(12,(rl.width-al.width)/2);r.style.scrollBehavior=sb}})}
function snap(){try{window.claude?.hot?.snapshot(()=>JSON.parse(JSON.stringify({st:{...st,toasts:[]}})))}catch(e){}}

/* ---------- toasts ---------- */
let tid=0;
function toast(t,undo){if(undo&&window.hoVale)hoVale.mudou();const id=++tid;(st.toasts||[]).forEach(x=>undoFns.delete(x.id));st.toasts=[{id,t}];if(undo)undoFns.set(id,undo);
 setTimeout(()=>{st.toasts=(st.toasts||[]).filter(x=>x.id!==id);undoFns.delete(id);softToasts()},undo?10000:4200);softToasts()}
function softToasts(){const el=root.querySelector('.toasts');if(el)el.outerHTML=toastsHtml();else render()}
function focusSoon(sel,end){setTimeout(()=>{const el=document.querySelector(sel);if(el){el.focus();if(end&&el.setSelectionRange){const n=el.value.length;el.setSelectionRange(n,n)}}},30)}
function jump(id){setTimeout(()=>{const el=document.getElementById(id);if(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});el.classList.remove('hl');void el.offsetWidth;el.classList.add('hl')}},40)}
/* ao fechar um menu com Esc ou Pronto, o teclado volta para o botão que o abriu */
function popVolta(p){if(!p)return;const L=[...document.querySelectorAll(`[data-pop="${p.k}"]`)],e=p.id?L.find(x=>x.dataset.id===String(p.id)):L[0];if(e&&e.getClientRects().length)e.focus({preventScroll:true})}
function anchorPos(el,w){const r=el.getBoundingClientRect();let x=Math.min(r.left,innerWidth-(w||300)-24);x=Math.max(12,x);return {x,y:r.bottom+6}}
let confirmCb=null;
/* 3.28.1.4 · toda janela recebe o teclado ao abrir: o campo, se houver, ou o botão principal (Esc e Tab já funcionam a partir dele) */
function modalFocus(){setTimeout(()=>{const md=document.querySelector('.modal[role=dialog]');if(!md||md.contains(document.activeElement))return;
 const el=md.querySelector('.modal-b input:not([type=hidden]):not([disabled]),.modal-b textarea,.modal-b select')||(md.querySelector('.modal-f .btn.d')?md.querySelector('.modal-f .btn.g,.modal-f .btn.s'):null)||md.querySelector('.modal-f .btn.p')||[...md.querySelectorAll('.modal-f button')].pop()||md.querySelector('button');
 if(el)el.focus({preventScroll:true})},60)}
function confirmBox(o,cb){st.modal={k:'confirm',...o};confirmCb=cb||null;render();if(o.type)focusSoon('#cf-t');else modalFocus()}
const openModal=m=>{st.pop=null;st.modal=m;render();modalFocus()};
const openDrawer=d=>{st.pop=null;st.drawer=d;render()};

/* ---------- modais do núcleo ---------- */
MODALS.confirm=m=>({t:m.t,b:`<div class="consq">${m.body}</div>${m.type?`<div class="field"><label for="cf-t">Para confirmar, digite <b>${esc(m.type)}</b></label><input class="inp" id="cf-t" autocomplete="off" data-act-input="typecheck"></div>`:''}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn ${m.danger?'d':'p'}" data-act="confirmok" ${m.type?'disabled':''} id="cf-ok">${esc(m.ok)}</button>`});
MODALS.leave=m=>({t:'Sair sem salvar?',b:`<div class="consq">Você mudou ${esc(m.what)} e ainda não salvou.</div>`,f:`<button class="btn g" data-act="leave-discard">Descartar e sair</button><button class="btn s" data-act="closemodal" autofocus>Continuar editando</button><button class="btn p" data-act="leave-save">Salvar e sair</button>`});
MODALS.newoffice=m=>({t:'Criar escritório',b:`<p>Um escritório é um espaço separado: equipe, IAgentes, dados e cobrança próprios. Nada d${artO(O().name)} ${esc(O().name)} vai junto.</p><div class="field"><label for="no-n">Nome</label><input class="inp ${m.err?'bad':''}" id="no-n" placeholder="Exemplo: Sabor Mineiro Savassi">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao escritório.</span>`:''}</div><p class="small">Incluído no seu plano: até 3 escritórios.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="createoffice">Criar escritório</button>`});
MODALS.call=m=>{const a=AG(m.id);return {t:`Ligar para ${a.name}`,b:`<div class="row" style="gap:14px;margin-bottom:12px">${face(a,56)}<div><b>${esc(a.name)}</b><div class="small">${esc(a.role)}</div></div></div><p>A ligação usa o microfone do seu computador. No protótipo ela não acontece de verdade.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="callgo">${ic('phone','s')}Ligar agora</button>`}};
MODALS.chathist=m=>({t:'Conversas anteriores',b:`<div class="list">${[['Configurar o Bento',2],['Relatório de vendas de novembro',6],['Dúvida sobre créditos',11]].map(([t,d])=>`<div class="li click" data-act="closemodal">${ic('message-square')}<div style="flex:1"><b style="font-weight:500">${t}</b><div class="small">${fData(plusDays(-d))}</div></div>${ic('chevron-right','s')}</div>`).join('')}</div>`,f:''});
MODALS.roteiro=()=>{
 const R=[['Responder o IAgente parado','No Início, a primeira decisão é a do Guilherme. Responda com um toque e use o Desfazer na própria linha.','inicio'],
  ['Pra você','Tudo o que espera uma decisão, num lugar só: perguntas, aprovações e clientes que pediram uma pessoa.','pra-voce'],
  ['Publicar o Bento','A página dele diz que falta uma coisa. Conecte o WhatsApp e publique.','agente-bento'],
  ['Pedir à Iara e desfazer','Na página do Bento, '+TQ().toLowerCase()+' em uma sugestão de “Peça à Iara”. O texto vai para o campo; nada sai sem você enviar.','agente-bento'],
  ['Chat bubble','A bolha da Iara fica no canto. Abra, troque de IAgente na coluna e encaixe na lateral.','inicio'],
  ['Tarefa que espera você','Escolha o fornecedor, veja os passos andarem sozinhos e desfaça se quiser.','tarefa-12'],
  ['Tarefas com muito volume','Enche o quadro com 200 tarefas de exemplo. O mesmo botão tira.','tarefas','tk-demo'],
  ['CRM só com clientes','Leads e funil sem as mensagens internas dos IAgentes.','crm'],
  ['Trocar de escritório','No canto direito, troque para Clínica Viva: lá você é Membro e vê o padrão de cadeado.','inicio'],
  ['Configurações seguras','Mude o papel de alguém, reduza a guarda de conversas e tente sair sem salvar.','config-geral'],
  ['Menu do topo','Ícones no topo, como no OS de hoje. O da página atual mostra o nome. No menu da sua foto, “Nomes nos ícones do topo” escreve todos.','inicio'],
  ['Celular','Embaixo fica o que se usa todo dia. As outras áreas estão na setinha, ao lado da sua foto.','inicio']];
 return {wide:1,t:'Roteiro de teste',b:`<p>Caminhos para mostrar o protótipo ao time. A busca (Ctrl K) e o Esc funcionam em qualquer tela.</p><div class="list">${R.map(([h,d,r,x],i)=>`<div class="li"><span class="ini num">${i+1}</span><div style="flex:1"><b style="font-weight:600">${h}</b><div class="small">${d}</div></div><button class="btn s sm" data-act="roteiro-go" data-r="${r}" ${x?`data-x="${x}"`:''} aria-label="Ir: ${h}">Ir</button></div>`).join('')}</div>`,f:`<button class="btn s" data-act="closemodal">Fechar</button>`}
};

/* ---------- popovers do núcleo ---------- */
POPS.office=()=>{const o=O();return `<div class="ph">Este escritório</div>
 <a class="pi" href="#config-geral" data-act="closepop">${ic('settings')}<span>Configurações<span class="sub nm-of">${esc(o.name)}</span></span></a>
 ${can('editar')?`<button class="pi" data-act="invite">${ic('user-plus')}<span>Convidar pessoas</span></button>`:`<button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Convidar pessoas<span class="sub">${LOCK_EDIT}</span></span></button>`}
 <a class="pi" href="#config-faturamento" data-act="closepop">${ic('zap')}<span>Créditos e plano<span class="sub">${nfmt(o.credits.limit-o.credits.used)} créditos sobrando · ${esc(o.plan)}</span></span></a>
 <hr><div class="ph">Trocar de escritório</div>
 ${st.offices.map(x=>`<button class="pi" data-act="switch" data-id="${x.id}"${x.name.length>28?` data-tip="${esc(x.name)}"`:''}><span class="ologo" style="background:${x.color};width:28px;height:28px;font-size:11px">${esc(x.ini)}</span><span><span class="nm-of">${esc(x.name)}</span><span class="sub">${ROLES[x.role].n}: ${ROLES[x.role].d}</span></span>${x.id===o.id?`<span class="ck">${ic('check')}</span>`:''}</button>`).join('')}
 <hr><button class="pi" data-act="newoffice">${ic('plus')}<span>Criar escritório<span class="sub">Um espaço separado, com equipe e IAgentes próprios</span></span></button>`};
/* 3.24.1 menu da conta: três grupos (lugares, preferências, saída), sem textos de apoio, preferências mudam ali mesmo */
POPS.profile=()=>{const o=O(),A11=window.a11yP?window.a11yP():{tema:'escuro'},lt=window.a11yLight?window.a11yLight():false,rm=A11.mov==='reduzir';
 const th=[['escuro','Escuro','moon'],['claro','Claro','sun'],['seguir','Automático','sun-moon']];
 const swr=(act,icon,label,on,dis,note)=>`<button class="pi pm-row${dis?' dis':''}" data-act="${dis?'pm-why':act}"${dis?` data-why="${esc(note)}"`:''} role="menuitemcheckbox" aria-checked="${!!on}"${dis?' aria-disabled="true"':''}>${ic(icon)}<span class="pm-l">${label}${dis&&note?`<span class="pm-n">${note}</span>`:''}</span><span class="pm-sw${on?' on':''}" aria-hidden="true"><i></i></span></button>`;
 return `<div class="pm-hd">${st.myPhoto?`<img class="pm-av" src="${st.myPhoto}" alt="" style="object-fit:cover">`:`<span class="pm-av" aria-hidden="true">${esc(euIni())}</span>`}<span class="pm-who"><b>${esc(euNome())}</b><span title="${esc(o.name)}">${ROLES[o.role].n} n${artO(o.name)} ${esc(o.name)}</span></span></div>
 <button class="pi pi-mob" data-act="pop" data-pop="office" data-tip="${esc(o.name)}">${ic('building-2')}<span class="pm-l">Trocar de escritório</span><span class="pm-v">${esc(o.name)}</span></button>
 <div class="pm-g pm-mob" role="group" aria-labelledby="pm-ar">
 <div class="pm-ph" id="pm-ar">Áreas</div>
 ${NAV.flatMap(([,it])=>it).filter(([k])=>!['inicio','tarefas','conversas'].includes(k)).map(([k,l,i])=>`<a class="pi" href="#${k}" data-act="closepop" ${navActive(k)?'aria-current="page"':''}>${ic(i)}${l}</a>`).join('')}
 <hr></div>
 <div class="pm-g">
 <a class="pi" href="#config-perfil" data-act="closepop">${ic('user')}Meu perfil</a>
 <a class="pi" href="#config-notificacoes" data-act="closepop">${ic('bell')}Notificações</a>
 <a class="pi" href="#config-geral" data-act="closepop">${ic('settings')}Configurações</a>
 <a class="pi pm-mob" href="#config-faturamento" data-act="closepop">${ic('zap')}<span class="pm-l">Créditos e plano</span><span class="pm-v num">${nfmt(o.credits.limit-o.credits.used)}</span></a>
 </div><hr>
 <div class="pm-g">
 <div class="pm-ph" id="pm-tema">Aparência</div>
 <div class="pm-seg" role="radiogroup" aria-labelledby="pm-tema">${th.map(([v,l,i])=>`<button role="radio" aria-checked="${A11.tema===v}" data-act="a11y-set" data-k="tema" data-v="${v}">${ic(i,'s')}<span>${l}</span></button>`).join('')}</div>
 ${swr('glass','sparkles','Vidro líquido',st.glass&&!rm,rm,'Desligado em Reduzir movimento')}
 ${swr('navnames','type','Nomes nos ícones do topo',st.navNames)}
 <a class="pi" href="#config-perfil" data-act="closepop">${ic('languages')}<span class="pm-l">Idioma</span><span class="pm-v">Português</span></a>
 <a class="pi" href="#config-acessibilidade" data-act="closepop">${ic('accessibility')}Acessibilidade</a>
 </div><hr>
 <div class="pm-g">
 <button class="pi" data-act="help">${ic('life-buoy')}Ajuda</button>
 ${matchMedia('(display-mode: standalone)').matches?'':`<button class="pi" data-act="pwa">${ic('download')}Instalar o app</button>`}
 <button class="pi" data-act="logout">${ic('log-out')}Sair</button>
 </div>`};
/* sobra do menu do topo no computador estreito: só os ícones que não couberam. No celular não existe: as áreas ficam no menu da setinha */
POPS.mais=()=>{const fora=[...document.querySelectorAll('.tnav a')].filter(a=>a.classList.contains('ovf')).map(a=>a.getAttribute('href').slice(1));if(fora.length)st.pop.fora=fora;const F=st.pop.fora||[];
 return NAV.flatMap(([,it])=>it).filter(([k])=>!F.length||F.includes(k)).map(([k,l,i])=>`<a class="pi" href="#${k}" data-act="closepop" ${navActive(k)?'aria-current="page"':''}>${ic(i)}${l}</a>`).join('')};

/* ---------- ações do núcleo ---------- */
Object.assign(A,{
 roteiro(){openModal({k:'roteiro'})},
 'roteiro-go'(el){const x=el.dataset.x;st.modal=null;if(x&&A[x])A[x](el);go(el.dataset.r)},
 reset(){for(const k in testes)delete testes[k];st=SEED();undoFns.clear();changeRestore.clear();location.hash='inicio';onRoute(true);const up=()=>{const f=document.querySelector('.frame');if(f)f.scrollTop=0;scrollTo(0,0)};up();requestAnimationFrame(up);setTimeout(up,320);/* a transição guarda a rolagem de antes */toast('Protótipo recomeçado');setTimeout(()=>{const a=document.activeElement;if(!a||a===document.body)document.querySelector('[data-act=reset]')?.focus({preventScroll:true})},360)},
 green(el){st.green=el.dataset.c;render()},
 font(el){st.font=el.dataset.f;render()},
 pop(el){const k=el.dataset.pop,id=el.dataset.id;if(st.pop&&st.pop.k===k&&st.pop.id===id){st.pop=null;popR(k);return}const era=st.pop&&st.pop.k,pos=anchorPos(el,k==='office'?340:k==='chat-emoji'?344:290);const ar=el.getBoundingClientRect();st.pop={k,id,to:el.dataset.to,...pos};hideTip();popR(era);const pp=document.getElementById('pop');if(pp){const pw=pp.offsetWidth;if(pos.x+pw>innerWidth-20){/* não cabe: alinha pela direita do botão, com 20 px de folga da borda (crm-3 + config-conversas-2) */const nx=Math.max(8,Math.min(innerWidth-pw-20,ar.right-pw));pp.style.left=nx+'px';st.pop.x=nx}popFit(pp,ar)}setTimeout(()=>{const q=document.querySelector('#pop #emj-q,#pop .gt-pq');if(q){if(!matchMedia('(hover:none)').matches)q.focus({preventScroll:true});return}if(window.__kbd)(document.querySelector('#pop .pi:not(.dis)')||document.querySelector('#pop button:not([disabled]),#pop a[href],#pop input'))?.focus({preventScroll:true});else{const q=document.getElementById('pop');if(q){q.setAttribute('tabindex','-1');/* painel com várias escolhas: o teclado entra nele */if(el.getAttribute('aria-haspopup')==='dialog'&&!q.contains(document.activeElement)){q.style.outline='none';q.focus({preventScroll:true})}}}},20)},
 closepop(el,e){const p=st.pop;st.pop=null;const h=el.getAttribute('href');if(h&&h.startsWith('#')){e.preventDefault();go(h.slice(1))}else{popR(p&&p.k);popVolta(p)}},
 locked(el){toast(el.dataset.why||LOCK_EDIT)},
 soon(){toast('No protótipo, esta ação só mostra onde ela fica.')},
 glass(){if(st.pop&&st.pop.k==='profile'){setGlass(!st.glass,false);return}setGlass(!st.glass,true)},
 'pm-why'(el){toast(el.dataset.why)},
 navnames(){if(st.pop&&st.pop.k==='profile'){st.navNames=!st.navNames;render();return}st.navNames=!st.navNames;st.pop=null;render();toast(st.navNames?'Nomes ligados no menu do topo':'Menu do topo só com ícones',()=>{st.navNames=!st.navNames;render()})},
 palette(){st.palette=true;st.pq='';st.psel=0;st.pop=null;render();focusSoon('#palin')},
 closepal(el,e){st.palette=false;const h=el.getAttribute('href');if(h&&h.startsWith('#')){e.preventDefault();go(h.slice(1))}else render()},
 help(){openIara('',null)},
 logout(){st.pop=null;render();toast('No protótipo, você continua conectado.')},
 newoffice(){openModal({k:'newoffice'});focusSoon('#no-n')},
 createoffice(){const n=document.getElementById('no-n').value.trim();if(!n){st.modal.err=1;render();focusSoon('#no-n');return}
  const id='o'+Date.now().toString(36);st.offices.push({id,name:n,unit:'Matriz',role:'dono',color:'#34D399',ini:initials(n),owner:'Você',plan:'Essencial',credits:{used:0,limit:20000},goal:null,stage:0,settings:{nome:n,regiao:'Brasil (São Paulo)',alcance:'rede',reten:'1 ano',ips:[],ipOn:false},teams:[],agents:[],needs:[],clients:[],members:[{id:'x1',n:'Você',c:'Dono',r:'dono'}],seats:5});
  st.modal=null;st.office=id;go('inicio');toast(`Escritório ${n} criado. Você é o dono.`)},
 switch(el){const id=el.dataset.id;if(id===st.office){st.pop=null;render();return}
  const prev=O(),r=st.route;st.office=id;st.pop=null;st.draft=null;st.dirty=false;st.editing=null;st.panel=null;st.chat.agent='iara';
  const f=pageFor(r);let keep=true;
  /* as seções existem nos dois escritórios; o que muda é o item aberto */if(r.includes('-')&&!/^(config|conversas|tarefas|painel|marketing|conexoes)-/.test(r)){keep=false}
  if(!keep){location.hash='inicio';st.route='inicio';toast(`Essa página é d${artO(prev.name)} ${prev.name}. Abrimos o Início d${artO(O().name)} ${O().name}.`)}
  else toast(`Agora você está n${artO(O().name)} ${O().name}, como ${ROLES[O().role].n}.`);
  render()},
 closedrawer(){st.drawer=null;render()},
 closemodal(){if(st.modal?.k==='leave'){st.modal=null;pendingRoute=null;render();return}st.modal=null;confirmCb=null;render()},
 confirmok(){const f=confirmCb;confirmCb=null;st.modal=null;f&&f();render()},
 'leave-discard'(){st.draft=null;st.dirty=false;st.modal=null;const r=pendingRoute;pendingRoute=null;go(r)},
 /* salvar pode precisar de uma pergunta própria (ou ter um campo com erro): nesse caso só sai depois dela */
 'leave-save'(){const r=pendingRoute,vai=()=>{pendingRoute=null;go(r)};st.modal=null;if(typeof saveCfg==='function'&&saveCfg(true,vai)===false)return;vai()},
 undo(el){const id=+el.dataset.id,f=undoFns.get(id);if(f){undoFns.delete(id);st.toasts=st.toasts.filter(x=>x.id!==id);f();if(f.soft)softToasts();else render()}},
 /* chat */
 'chat-open'(){st.chat.open=true;const a=AG(st.chat.agent);if(a)a.id==='iara'?st.iaraUnread=0:a.unread=0;render();focusSoon('#cb-in',true)},
 'chat-close'(){st.chat.open=false;render()},
 'chat-agent'(el){const c=st.chat;c.agent=el.dataset.id;c.draft='';c.ctx=null;c.tab='atual';const a=AG(c.agent);if(a.id==='iara')st.iaraUnread=0;else a.unread=0;render();focusSoon('#cb-in')},
 'chat-dock'(){st.pop=null;st.chat.dock=!st.chat.dock;render();toast(st.chat.dock?'Conversa encaixada na lateral':'Conversa solta no canto')},
 'chat-see'(){st.pop=null;render();const a=AG(st.chat.agent);toast(`${a.name} vê a página “${routeName(st.route)}” e usa o que está nela para responder.`)},
 'chat-call'(){openModal({k:'call',id:st.chat.agent})},
 callgo(){st.modal=null;render();toast('Ligação simulada. Na versão real, ela começa aqui.')},
 'chat-hist'(){st.pop=null;openModal({k:'chathist'})},
 'chat-tab'(el){st.chat.tab=el.dataset.v;render()},
 'chat-new'(){st.pop=null;const c=st.chat;c.tab='nova';c.ctx=null;st.convos[O().id+':'+c.agent]=[];c.draft='';render();focusSoon('#cb-in')},
 'chat-short'(el){st.chat.draft=el.dataset.t;chatSend()},
 'chat-react'(el){const k=String(el.dataset.i||'');if(/^(ts|cv):/.test(k)){st.pop=null;const e=el.dataset.e;emjUse(e);const fx=()=>{const b=[...document.querySelectorAll(`.rx-chip[data-i="${k}"]`)][0];if(b){b.classList.add('pop');}};if(k.startsWith('ts:')){const m=st.panel&&st.panel.msgs[+k.slice(3)];if(m)m.rx=m.rx===e?null:e;RVISTO.toca();const pp=document.getElementById('pop');if(pp)pp.remove();testPatch();return}else{const[,id,i]=k.split(':');const rx=(cvRx[id]=cvRx[id]||{});rx[i]=rx[i]===e?null:e}const fr=document.querySelector('.panel-b,#cvth'),top=fr?fr.scrollTop:0;render();const f2=document.querySelector('.panel-b,#cvth');if(f2)f2.scrollTop=top;fx();return}st.pop=null;const l=convo(st.chat.agent),m=l[+el.dataset.i];if(!m){chatPatch();return}const e=el.dataset.e;emjUse(e);m.rx=m.rx||{};m.rx.me=m.rx.me===e?null:e;l.forEach(x=>x.fresh=false);RVISTO.toca();chatPatch()},
 'chat-reply'(el){const c=st.chat;c.replyTo=+el.dataset.i;c.editing=null;chatPatch();focusSoon('#cb-in')},
 'chat-edit'(el){const c=st.chat,m=convo(c.agent)[+el.dataset.i];c.editing=+el.dataset.i;c.replyTo=null;c.draft=m.t;chatPatch();focusSoon('#cb-in',true)},
 'chat-ctxx'(){const c=st.chat;if(c.editing!=null)c.draft='';c.editing=null;c.replyTo=null;chatPatch();focusSoon('#cb-in')},
 'chat-attach'(){toast('No protótipo, anexos ficam para depois. Na versão real, abre seus arquivos.')},
 'chat-mic'(){toast('Fale e eu escrevo no campo. Você revisa antes de enviar.')},
 audio(el){const m=convo(st.chat.agent)[+el.dataset.i];m.playing=!m.playing;render()},
 fb(el){toast(el.dataset.v==='1'?'Obrigado. Isso ajuda a Iara a acertar mais.':'Anotado. Conte o que faltou, se quiser.')},
 'fb-copy'(el){const m=convo(st.chat.agent)[+el.dataset.i];navigator.clipboard?.writeText(m.t).then(()=>toast('Texto copiado'),()=>toast('Não deu para copiar'))},
 'see-prop'(){go('novo-iagente')},
 seechange(el){const id=el.dataset.id;if(st.route!=='agente-'+id)location.hash='agente-'+id;else render();jump('b-'+el.dataset.k)},
 undochange(el){const m=convo('iara').find(x=>x.id===el.dataset.c),f=changeRestore.get(el.dataset.c);if(f){f();changeRestore.delete(el.dataset.c)}if(m&&m.change)m.change.undone=true;render();toast('Mudança desfeita')},
 /* teste */
 test(el){if(!st.modal&&!st.panel)testeDe=quemAbriu(el);st.modal=null;st.panel=testes[O().id+el.dataset.id]||{id:el.dataset.id,msgs:[],draft:''};render();focusSoon('#ts-in')},
 /* a pergunta pronta some depois de enviada: o foco segue na caixa de mensagem */
 'test-sug'(el){st.panel.draft=el.dataset.t;testSend();focusSoon('#ts-in')},
 'test-reset'(){st.panel.msgs=[];render()},
 closepanel(){st.panel=null;render();voltaAoTeste()}
});
Object.assign(FORMS,{chat(){chatSend()},test(){testSend()}});

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');
 if(st.pop&&!e.target.closest('#pop')&&!(el&&el.dataset.act==='pop')){const era=st.pop.k;st.pop=null;if(!el){if(!e.target.closest('a[href]'))popR(era);return}if(SO_POP.includes(era))popR(era)}
 if(!el)return;const f=A[el.dataset.act];if(!f)return;
 if(el.tagName==='BUTTON'&&el.type!=='submit')e.preventDefault();
 hideTip();f(el,e);
});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const h=FORMS[f.dataset.form];if(h)h(f,e)});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset.bind){const [o,k]=t.dataset.bind.split('.');if(st[o])st[o][k]=t.value}
 if(t.dataset.actInput==='typecheck'){const ok=document.getElementById('cf-ok');if(ok)ok.disabled=t.value.trim().toLowerCase()!==String(st.modal.type).toLowerCase();return}
 if(t.dataset.actInput&&INPUTS[t.dataset.actInput]){INPUTS[t.dataset.actInput](t,e);return}
 if(t.id==='palin'){st.pq=t.value;st.psel=0;const tmp=document.createElement('div');tmp.innerHTML=paletteHtml();document.getElementById('palres').innerHTML=tmp.querySelector('#palres').innerHTML}
});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.actChange;if(k&&CHANGES[k])CHANGES[k](t,e)});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();A.palette();return}
 if(st.palette){
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=(st._pflat||[]).length;if(!n)return;st.psel=((st.psel||0)+(e.key==='ArrowDown'?1:-1)+n)%n;document.querySelectorAll('#palres a').forEach((a,i)=>a.setAttribute('aria-selected',i===st.psel));return}
  if(e.key==='Enter'){e.preventDefault();const r=(st._pflat||[])[st.psel||0];st.palette=false;if(r)go(r);else render();return}
 }
 if(e.key==='Enter'&&!e.shiftKey&&(e.target.id==='cb-in'||e.target.id==='ts-in')){e.preventDefault();e.target.closest('form').requestSubmit();return}
 /* 3.28.1.4 · Enter num campo de uma linha dentro de uma janela faz o botão principal dela */
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('.modal-b input.inp:not([type=checkbox]):not([type=radio])')){const md=e.target.closest('.modal');const b=md&&md.querySelector('.modal-f .btn.p:not([disabled]),.modal-f .btn.d:not([disabled])');if(b){e.preventDefault();b.click();return}}
 if(e.key==='Enter'&&e.target.matches('tr[data-act],.li[data-act]')){const f=A[e.target.dataset.act];if(f)f(e.target,e);return}
 if(e.key==='Escape'){hideTip();
  if(st.palette){st.palette=false;render();return}
  if(st.modal){A.closemodal();return}
  if(st.drawer){st.drawer=null;render();return}
  if(st.pop){const p=st.pop;st.pop=null;popR(p.k);popVolta(p);return}
  if(st.editing){if(/^team:/.test(st.editing)&&A['hm-cancel']){A['hm-cancel']();return}st.editing=null;render();return}
  if(st.panel){st.panel=null;render();voltaAoTeste();return}
  if(st.chat.open){st.chat.open=false;render();return}
 }
});
const tipEl=document.createElement('div');tipEl.id='tip';tipEl.setAttribute('role','tooltip');tipEl.hidden=true;document.body.appendChild(tipEl);
function showTip(el){const t=el.dataset.tip;if(!t)return hideTip();
 /* v3.11 com um menu aberto a dica some: nunca cobre o menu nem o botão que o abriu */
 if(el.getAttribute('aria-expanded')==='true'||(el.dataset.pop&&st.pop&&st.pop.k===el.dataset.pop)||document.querySelector('#root .pop'))return hideTip();const lb=el.querySelector('.lb');if(lb&&getComputedStyle(lb).display!=='none'&&!el.querySelector('.bn'))return hideTip();
 tipEl.textContent=t;tipEl.hidden=false;const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;
 /* a dica nunca fica por cima de um painel aberto (Iara, conversa de teste): tenta embaixo, em cima e ao lado */
 const panes=[...document.querySelectorAll('#root .cbp,#root .panel,#root .drawer,#root .pop')].filter(p=>!p.contains(el)).map(p=>p.getBoundingClientRect());
 const cx=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));
 const C=[[cx,r.bottom+8],[cx,r.top-h-8],[r.right+8,r.top+r.height/2-h/2],[r.left-w-8,r.top+r.height/2-h/2]];
 const fits=([x,y])=>x>=4&&y>=4&&x+w<=innerWidth-4&&y+h<=innerHeight-4&&!panes.some(q=>x<q.right&&x+w>q.left&&y<q.bottom&&y+h>q.top);
 const [x,y]=C.find(fits)||C.find(([x,y])=>y>=4&&y+h<=innerHeight-4)||C[0];
 tipEl.style.left=x+'px';tipEl.style.top=y+'px'}
function hideTip(){tipEl.hidden=true}
document.addEventListener('mouseover',e=>{const el=e.target.closest('[data-tip]');el?showTip(el):hideTip()});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');el&&el.matches(':focus-visible')?showTip(el):hideTip()});
document.addEventListener('focusout',hideTip);document.addEventListener('pointerdown',hideTip,true);addEventListener('scroll',hideTip,{passive:true});

/* ---------- rotas ---------- */
let pendingRoute=null;
function onRoute(force){
 /* a parte aberta vai junto no endereço (endereco.js); aqui interessa só a tela */
 const r=(window.END?END.rota(location.hash):location.hash.slice(1))||'inicio',antes=st.office+'|'+st.route;
 if(/^b-/.test(r))return;
 if(st.dirty&&st.route.startsWith('config-')&&r!==st.route){pendingRoute=location.hash.slice(1)||'inicio';history.replaceState(null,'','#'+st.route);st.modal={k:'leave',what:st.route==='config-perfil'?'o seu perfil':'as configurações'};render();return}
 if(st.route!==r){st.editing=null;st.pop=null;st.draft=null;st.dirty=false}
 st.route=r;st.drawer=null;if(st.modal&&st.modal.k!=='leave')st.modal=null;
 if(force!==true&&window.END)END.chega();
 hideTip();if(antes!==st.office+'|'+st.route||force===true)window.scrollTo(0,0);render();
}
addEventListener('hashchange',()=>onRoute());
setInterval(()=>{const s=document.getElementById('savedind');if(s&&s.dataset.ts&&!window.hoVale)s.lastChild.textContent=' Salvo '+rel(+s.dataset.ts)},30000);
/* 3.24.1: o estado guardado entre aberturas envelhecia com o relógio ("Salvo há 9 dias"). Ao reabrir, todas as datas andam junto com o tempo que passou, e o protótipo parece sempre de hoje */
/* prazo é dia, não hora: due e ini andam em dias inteiros do calendário, guardados como número ou como dd/mm/aaaa */
const andaDia=(v,n)=>{const m=typeof v==='string'&&/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v),x=m?new Date(+m[3],m[2]-1,+m[1],12):new Date(v);x.setDate(x.getDate()+n);return m?fData(x):+x};
function shiftTimes(o,d,seen,n){if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);for(const k of Object.keys(o)){const v=o[k];if((k==='due'||k==='ini')&&(typeof v==='number'&&v>1.6e12&&v<2.2e12||typeof v==='string'&&/^\d{2}\/\d{2}\/\d{4}$/.test(v)))o[k]=andaDia(v,n);else if(typeof v==='number'&&v>1.6e12&&v<2.2e12)o[k]=v+d;else if(v instanceof Date)o[k]=new Date(v.getTime()+d);else if(v&&typeof v==='object')shiftTimes(v,d,seen,n)}}
function boot(data){if(data&&data.st&&data.st.v===st.v){st=data.st;st.toasts=[];const now=Date.now(),base=st.t0||st.bootAt;if(base&&now-base>3600000){const d=now-base,z=x=>new Date(new Date(x).toDateString());shiftTimes(st,d,new Set(),Math.round((z(now)-z(base))/864e5));st.t0=now}else if(!st.t0)st.t0=now}const r=window.END?END.rota(location.hash):location.hash.slice(1);st.route=r&&!/^b-/.test(r)?r:(st.route||'inicio');if(window.END)END.chega(!!(window.hoGuarda&&hoGuarda.mesmo));render()}
/* v3.11 celular: segurar a mensagem abre a fileira de reações (como no WhatsApp) */
(()=>{let t=null,on=null;const sel='.cv-bw';const close=()=>{if(on){on.classList.remove('rx-open');on=null}};
document.addEventListener('touchstart',e=>{const m=e.target.closest&&e.target.closest(sel);if(e.target.closest&&e.target.closest('.cb-hov,.rx-hov'))return;close();if(!m)return;t=setTimeout(()=>{on=m;m.classList.add('rx-open');if(navigator.vibrate)navigator.vibrate(8)},420)},{passive:true});
['touchend','touchmove','touchcancel'].forEach(k=>document.addEventListener(k,()=>clearTimeout(t),{passive:true}));
document.addEventListener('contextmenu',e=>{if(matchMedia('(hover:none)').matches&&e.target.closest&&e.target.closest(sel))e.preventDefault()});})();
/* v3.11 camada do fundo vivo, fora do #root para não reiniciar a cada render; pausa com a aba escondida */
(()=>{const d=document.createElement('div');d.id='ho-aura';d.setAttribute('aria-hidden','true');d.innerHTML='<i class="a1"></i><i class="a2"></i><i class="a3"></i><i class="a4"></i>';document.body.prepend(d);
document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('aura-paused',document.hidden));})();
/* 3.28.1.2 · o fundo vivo anda devagar (cerca de 1 px por décimo de segundo), então muda de lugar 10 vezes por segundo em vez de a cada quadro.
   O movimento é o mesmo, no mesmo relógio, mas os painéis de vidro por cima deixam de ser redesfocados 60 ou 120 vezes por segundo. */
(()=>{const H=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)');
 const anims=()=>{const a=document.getElementById('ho-aura'),l=document.querySelector('.lg-aura');return [...(a?a.getAnimations({subtree:true}):[]),...(l?l.getAnimations({subtree:true}):[])]};
 const tick=()=>{if(document.hidden||!H.classList.contains('lg')||RM.matches)return;const now=document.timeline.currentTime;const off=H.classList.contains('aura-off');
  for(const x of anims()){if(x.__b===undefined){if(x.currentTime==null)continue;x.__b=now-x.currentTime}if(x.playState==='running')x.pause();if(!off)x.currentTime=now-x.__b}};
 setInterval(tick,100);tick()})();
