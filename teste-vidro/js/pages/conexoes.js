/* Conexões: a página central onde o escritório conecta as contas uma vez e escolhe quais IAgentes usam cada uma,
   o telefone central (um IAgente recebe, vários podem ligar) e levar habilidades, arquivos e respostas de um IAgente para outro.
   Uma fonte só: a página do IAgente (Apps, Telefone, Voz, Visão geral), Configurações e Conversas leem daqui (window.CNX).
   Referências e decisões: LEIA.md do pacote. Tudo fictício e em memória. */
{
/* ---------- textos (separados para a versão em inglês) ---------- */
const TX={
 titulo:'Conexões',sub:'Conecte uma vez e escolha quais IAgentes usam.',
 abas:{contas:'Contas',telefone:'Telefone',levar:'Levar entre IAgentes'},
 conectar:'Conectar conta',novoNum:'Adicionar número',
 vazioT:'Conecte a primeira conta',vazioD:'Agenda, e-mail ou o sistema da loja. Você conecta uma vez aqui e escolhe quais IAgentes usam.',
 vazioTelT:'Dê um telefone aos seus IAgentes',vazioTelD:'Um IAgente atende o número. Os outros que você escolher podem ligar por ele.',
 semAg:'Crie um IAgente para ele usar esta conta.',
 so1:'Só um IAgente atende cada número. Escolha outro para trocar.',
 varios:'Quantos você quiser. O cliente vê sempre o mesmo número.'
};
/* o que cada app deixa o IAgente fazer, em português simples: ver, fazer e o que ele nunca faz */
const APPS={
 googlecalendar:{n:'Google Agenda',b:'googlecalendar',i:'calendar',ve:'Os horários livres e ocupados',faz:'Marca, muda e cancela compromissos',nao:'Não apaga a agenda nem convida gente de fora',curto:['Vê os horários livres','Marca horários'],para:'Ninguém marca horário pelo chat'},
 gmail:{n:'Gmail',b:'gmail',i:'mail',ve:'Os e-mails que chegam nesta caixa',faz:'Escreve e responde',nao:'Não apaga e-mails nem lê outras caixas',curto:['Lê os e-mails que chegam','Responde no mesmo endereço'],para:'Os e-mails desta caixa ficam sem resposta'},
 crm:{n:'CRM do escritório',i:'users',dentro:1,ve:'Leads, vendas e etapas do funil',faz:'Registra contatos e muda etapas',nao:'Não apaga contatos',curto:['Lê leads e vendas','Registra contatos novos'],para:'O relatório de leads de segunda não sai'},
 hubspot:{n:'HubSpot',b:'hubspot',i:'users',ve:'Empresas, contatos e negócios',faz:'Atualiza negócios e cria tarefas',nao:'Não muda as permissões da conta',curto:['Lê empresas e negócios','Atualiza a etapa da venda'],para:'As propostas deixam de ser atualizadas'},
 google:{n:'Avaliações do Google',b:'google',i:'star',ve:'As avaliações da loja',faz:'Sugere e publica respostas aprovadas',nao:'Não muda os dados da loja no Google',curto:['Lê as avaliações novas','Responde depois que você aprova'],para:'As avaliações novas ficam sem resposta'},
 slack:{n:'Slack',b:'slack',i:'hash',ve:'Só os canais que você escolher',faz:'Manda avisos e responde a equipe',nao:'Não lê mensagens diretas',curto:['Avisa a equipe no canal','Responde perguntas internas'],para:'A equipe deixa de receber os avisos'},
 instagram:{n:'Instagram',b:'instagram',i:'instagram',ve:'As mensagens e os comentários',faz:'Responde no direct',nao:'Não publica nada sem você aprovar',curto:['Lê o direct','Responde em minutos'],para:'O direct fica sem resposta'},
 meta:{n:'Meta Anúncios',b:'meta',i:'megaphone',ve:'O resultado das campanhas',faz:'Monta relatórios',nao:'Não gasta nem muda o orçamento',curto:['Lê o resultado dos anúncios','Compara campanhas'],para:'O relatório de anúncios para'},
 rdstation:{n:'RD Station',i:'target',ve:'Leads e listas de contatos',faz:'Cria lead e coloca na lista certa',nao:'Não apaga listas',curto:['Vê os leads','Cria lead novo'],para:'Os leads novos não chegam no RD Station'},
 telegram:{n:'Telegram',b:'telegram',i:'send',ve:'As mensagens do grupo ou canal',faz:'Responde no grupo da loja',nao:'Não fala com quem não escreveu antes',curto:['Lê o grupo da loja','Responde na hora'],para:'O grupo fica sem resposta'},
 googlemeet:{n:'Google Meet',b:'googlemeet',i:'video',ve:'As reuniões em que for convidado',faz:'Entra, anota e manda o resumo',nao:'Não grava sem avisar',curto:['Entra na chamada','Manda o resumo depois'],para:'As reuniões ficam sem resumo'},
 planilhas:{n:'Planilhas',i:'sheet',ve:'As planilhas que você escolher',faz:'Consulta e preenche linhas',nao:'Não apaga planilhas',curto:['Consulta preços e estoque','Preenche linhas novas'],para:'Preços e estoque param de atualizar'},
 sistema:{n:'Sistema próprio',i:'server',tec:1,ve:'Os dados que o sistema liberar',faz:'Usa só as ações que o sistema liberar',nao:'Não vê senhas do sistema',curto:['Consulta pedidos','Muda o status do pedido'],para:'Ninguém consulta pedidos pelo chat'}
};
const ORD=['googlecalendar','gmail','hubspot','google','instagram','slack','telegram','googlemeet','meta','rdstation','planilhas','crm','sistema'];

/* ---------- estado por escritório ---------- */
let seq=0;const nid=p=>p+Date.now().toString(36)+(++seq);
const dom=o=>String(o.name).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')+'.exemplo';
function seed(o){
 const d=dom(o),L=(app,n,c,uso,ok=true,ext)=>({id:app+'-'+(++seq),app,n,c,uso,todos:false,ok,quem:o.owner,d:-20-seq*3,...ext});
 if(o.id==='sabor')return {contas:[
   L('crm','CRM do escritório','Dados da HeadOffice',['bento','rita'],true,{d:-62,pede:['luna']}),
   L('googlecalendar','Agenda da loja','agenda@'+d,['bento','rita']),
   L('gmail','E-mail de compras','compras@'+d,['gui']),
   L('gmail','E-mail de eventos','eventos@'+d,['rita']),
   L('hubspot','Funil de empresas','eventos@'+d,['rita']),
   L('sistema','Sistema de pedidos da loja','pedidos.'+d,['bento','rita','otto']),
   L('google','Avaliações do Google','HeadOffice Savassi',['otto'])],
  tel:[{id:'tel1',num:'(31) 90000-1020',n:'Número da loja',recebe:'rita',ligam:['rita','otto'],fora:'recado',h1:'08:00',h2:'20:00',sem:'Seg a sáb'}],hist:[]};
 if(o.id==='viva')return {contas:[L('googlecalendar','Agenda da clínica','agenda@'+d,['clara','davi']),L('sistema','Prontuário da clínica','sistema.'+d,['clara'])],
  tel:[{id:'tel1',num:'(31) 90000-2010',n:'Recepção',recebe:'clara',ligam:['clara','davi'],fora:'pessoa',h1:'07:00',h2:'19:00',sem:'Seg a sex'}],hist:[]};
 return {contas:[],tel:[],hist:[]};
}
const S=()=>store('conexoes',o=>window.hoMuitos?hoMuitos.conexoes(o,seed(o)):seed(o));
const ui=()=>store('conexoesUi',()=>({num:0,de:null,sel:{},para:[]}));
const ags=()=>O().agents;
const usa=(c,id)=>c.todos||c.uso.includes(id);
const quem=c=>ags().filter(a=>usa(c,a.id));
const lista=L=>L.length<2?(L[0]||''):L.slice(0,-1).join(', ')+' e '+L[L.length-1];
const oa=a=>a.pron==='ela'?'a':'o',OA=a=>a.pron==='ela'?'A':'O',ele=a=>a.pron==='ela'?'ela':'ele',doa=a=>a.pron==='ela'?'da':'do',paraA=a=>a.pron==='ela'?'para a':'para o';
const nomes=L=>L.length>4&&window.GT?GT.nomes(L):lista(L.map(a=>a.name));/* até quatro por extenso, depois em número */
const muitos=()=>!!window.GT&&GT.muda(ags().length),cheio=()=>!!window.GT&&GT.cheio(ags().length);
const conta=id=>S().contas.find(c=>c.id===id);
const app=c=>APPS[c.app]||APPS.sistema;
const logo=(c,s)=>{const p=app(c);return p.b?brand(p.b,s):`<span class="cnx-lg" style="--s:${s}px" aria-hidden="true">${ic(p.i)}</span>`};
const live=a=>a.status!=='rascunho'&&a.status!=='pausado';
/* objetos que a página do IAgente já lê (integ e mcp): os mesmos da central, para o conserto valer nos dois lugares */
function integ(a){return S().contas.filter(c=>!app(c).tec&&(usa(c,a.id)||pede(c,a.id))).map(c=>pede(c,a.id)?vistaP(c,a):vista(c))}
/* a conta funciona, mas este IAgente ainda não tem acesso: ele pede, e quem edita libera aqui, no Início, em Pra você ou na conversa */
const pede=(c,id)=>(c.pede||[]).includes(id)&&!usa(c,id);
function vistaP(c,a){return {id:c.id,app:c.app,pede:1,get n(){return c.n},get c(){return c.c},get u(){return c.c},get i(){return app(c).i},get ok(){return c.ok&&usa(c,a.id)},set ok(x){c.uso=c.uso.filter(z=>z!==a.id);c.pede=(c.pede||[]).filter(z=>z!==a.id);(x?c.uso:c.pede).push(a.id)}}}
const pedidos=()=>S().contas.flatMap(c=>(c.pede||[]).map(AG).filter(a=>a&&pede(c,a.id)).map(a=>({c,a})));
function libera(c,a,foco){const it=window.PV&&can('responder')&&PV.items().find(x=>x.kind==='falha'&&x.ags.some(z=>z.id===a.id));if(it&&PV.resolve(it.id,'acesso')){keep(null,foco);return}
 const v=vistaP(c,a),old=a.status;v.ok=true;if(a.status==='erro')a.status='noar';keep(null,foco);toast(`${OA(a)} ${a.name} agora usa ${c.n}`,undo(()=>{v.ok=false;a.status=old}))}
function mcp(a){return S().contas.filter(c=>app(c).tec&&usa(c,a.id)).map(vista)}
const VW=new WeakMap();
function vista(c){let v=VW.get(c);if(!v){v={id:c.id,app:c.app,get n(){return c.n},get c(){return c.c},get u(){return c.c},get i(){return app(c).i},get ok(){return c.ok},set ok(x){c.ok=x}};VW.set(c,v)}return v}
/* liga um IAgente à central: a.x.integ e a.x.os.mcp deixam de ser cópias */
function bind(a,x){if(!x||x.__cnx)return x;Object.defineProperty(x,'__cnx',{value:1,enumerable:false});
 Object.defineProperty(x,'integ',{configurable:true,enumerable:false,get:()=>integ(a),set(){}});
 Object.defineProperty(x,'tel',{configurable:true,enumerable:false,get:()=>telDe(a).recebe.length>0,set(){}});return x}
function bindOs(a,o){if(!o||o.__cnx)return o;Object.defineProperty(o,'__cnx',{value:1,enumerable:false});Object.defineProperty(o,'mcp',{configurable:true,enumerable:false,get:()=>mcp(a),set(){}});return o}
function telDe(a){const T=S().tel;return {recebe:T.filter(t=>t.recebe===a.id),liga:T.filter(t=>t.ligam.includes(a.id))}}
function telTx(a){const t=telDe(a);if(t.recebe.length)return `Atende o ${t.recebe[0].num}`;if(t.liga.length)return `Liga pelo ${t.liga[0].num}`;return 'Sem número'}

/* ---------- desenhar sem mexer na rolagem nem perder o foco ---------- */
const SC=['.frame','#main','#os-pane','.drawer-b','.modal','.cnx-bw'];
function keep(fn,foco){const y=SC.map(q=>{const e=document.querySelector(q);return e?[e.scrollTop,e.scrollLeft]:null}),wy=scrollY;fn&&fn();render();
 SC.forEach((q,i)=>{const e=document.querySelector(q);if(e&&y[i]){const b=e.style.scrollBehavior;e.style.scrollBehavior='auto';e.scrollTop=y[i][0];e.scrollLeft=y[i][1];e.style.scrollBehavior=b}});if(scrollY!==wy)scrollTo(0,wy);
 if(st.modal||st.drawer)document.querySelectorAll('.modal,.drawer,.backdrop').forEach(e=>{e.style.animation='none'});
 if(foco){const e=document.querySelector(foco);if(e)e.focus({preventScroll:true})}}
const undo=f=>()=>{f();keep()};

/* ================= página ================= */
const SECS=['contas','telefone','levar'];
function page(sec){
 if(!SECS.includes(sec))sec='contas';const ed=can('editar'),s=S();
 const act=sec==='contas'?(s.contas.length?(ed?`<button type="button" class="btn ${s.contas.some(c=>!c.ok)?'s':'p'}" data-act="cnx-novo">${ic('plus','s')}${TX.conectar}</button>`:lockBtn(TX.conectar,LOCK_EDIT,'s')):'')
  :sec==='telefone'?(s.tel.length?(ed?`<button type="button" class="btn s" data-act="cnx-num">${ic('plus','s')}${TX.novoNum}</button>`:lockBtn(TX.novoNum,LOCK_EDIT,'s')):''):'';
 const bad=s.contas.filter(c=>!c.ok).length+pedidos().length;
 requestAnimationFrame(()=>{const n=document.querySelector('.cnx-tabs'),c=n&&n.querySelector('[aria-current=page]');if(c&&n.scrollWidth>n.clientWidth+1){const r=n.getBoundingClientRect(),k=c.getBoundingClientRect();if(k.right>r.right||k.left<r.left)n.scrollLeft+=k.right>r.right?k.right-r.right+2:k.left-r.left-2};const d=document.querySelector('.cnx-de'),e=d&&d.querySelector('[aria-checked=true],[aria-pressed=true],[aria-current]');if(e&&d.scrollWidth>d.clientWidth+1){const r=d.getBoundingClientRect(),k=e.getBoundingClientRect();if(k.right>r.right-16||k.left<r.left)d.scrollLeft+=k.left-r.left-16}});
 const tabs=`<nav class="cnx-tabs" aria-label="${TX.titulo}">${SECS.map(k=>`<a href="#conexoes${k==='contas'?'':'-'+k}" ${k===sec?'aria-current="page"':''}>${TX.abas[k]}${k==='contas'&&bad?`<span class="cnx-n" aria-label="${bad} para resolver">${bad}</span>`:''}</a>`).join('')}</nav>`;
 return `<div class="cnx" data-sec="${sec}"><header class="cnx-top"><div class="cnx-h"><div><h1>${TX.titulo}</h1><p>${TX.sub}</p></div><div class="acts">${act}</div></div>${tabs}</header>${{contas:pContas,telefone:pTel,levar:pLevar}[sec](ed)}</div>`}

/* ---------- 1. Contas: o quadro de ligações ---------- */
let pop=null,nasceu=null;/* a célula que acabou de mudar ganha a animação uma vez */
function pContas(ed){
 const s=S(),A0=ags(),bad=s.contas.filter(c=>!c.ok);
 if(!s.contas.length)return vazio(ed);
 const aviso=bad.length?`<div class="cnx-av" role="status">${ic('triangle-alert')}<div><b>${esc(bad[0].n)} caiu</b><span>${app(bad[0]).para}. ${quem(bad[0]).length?`Quem usa: ${esc(nomes(quem(bad[0])))}.`:''}</span></div>${ed?`<button type="button" class="btn p" data-act="cnx-fix" data-id="${bad[0].id}">${ic('refresh-cw','s')}Reconectar</button>`:lockBtn('Reconectar',LOCK_EDIT,'s')}</div>`:pedidos().slice(0,1).map(({c,a})=>`<div class="cnx-av pd" role="status">${ic('key-round')}<div><b>${OA(a)} ${esc(a.name)} pede acesso ao ${esc(c.n)}</b><span>${quem(c).length?`${esc(nomes(quem(c)))} já ${quem(c).length>1?'usam':'usa'}. `:''}Com o acesso, ${ele(a)} termina o relatório de leads.</span></div>${ed?`<button type="button" class="btn p" data-act="cnx-liga" data-id="${c.id}" data-ag="${a.id}">Dar acesso</button>`:lockBtn('Dar acesso',LOCK_EDIT,'s')}</div>`).join('');
 const L=[...bad,...s.contas.filter(c=>c.ok)];
 if(muitos())return aviso+quadro2(L,ed);
 const row=c=>{const on=A0.map(a=>usa(c,a.id)),last=on.lastIndexOf(true),q=quem(c);
  const cells=A0.map((a,i)=>{const v=on[i],nw=pop===c.id+':'+a.id,pd=pede(c,a.id);const lab=`${a.name} ${v?'usa':'não usa'} ${c.n}${pd?' e pede acesso':''}`;
   return `<td class="cnx-c${i<=last?' w':''}${i===last?' fim':''}"><button type="button" class="cnx-pt${v?' on':''}${v&&!c.ok?' bad':''}${pd?' pd':''}${nw?' nw':''}" role="switch" aria-checked="${v}" aria-label="${esc(lab)}" data-act="${ed?'cnx-liga':'locked'}" ${ed?`data-id="${c.id}" data-ag="${a.id}"`:`data-why="${LOCK_EDIT}"`} data-tip="${esc(ed?(v?`Tirar ${doa(a)} ${a.name}`:pd?`Dar acesso ${a.pron==='ela'?'à':'ao'} ${a.name}`:`Deixar ${oa(a)} ${a.name} usar`):LOCK_EDIT)}">${ic(v?(c.ok?'check':'triangle-alert'):'plus','s')}</button></td>`}).join('');
  return `<tr class="${c.ok?'':'off'}${nasceu===c.id?' novo':''}"><th scope="row"><button type="button" class="cnx-ct" data-act="cnx-conta" data-id="${c.id}">${logo(c,40)}<span class="tx"><b>${esc(c.n)}</b><span>${c.ok?esc(c.c):`<em>${ic('triangle-alert','s')}Desconectada</em>`}</span></span></button></th>${cells}
   <td class="cnx-m"><button type="button" class="cnx-qm" data-act="cnx-conta" data-id="${c.id}" aria-label="${q.length?`Usada por ${esc(nomes(q))}`:'Ninguém usa ainda'}. Abrir ${esc(c.n)}">${q.length?`<span class="cnx-fs">${q.slice(0,4).map(a=>face(a,30)).join('')}</span>${q.length>4?`<span class="mais">+${q.length-4}</span>`:''}`:'<span class="nin">Ninguém usa</span>'}${ic('chevron-right','s')}</button></td></tr>`};
 return `${aviso}<div class="cnx-bw" tabindex="0" role="region" aria-label="Quem usa cada conta"><table class="cnx-b" style="--n:${A0.length}"><caption class="sr">Contas nas linhas, IAgentes nas colunas. O botão no cruzamento liga ou desliga.</caption>
  <thead><tr><td class="cnx-k"><span>${s.contas.length===1?'1 conta':s.contas.length+' contas'}</span></td>${A0.map(a=>`<th scope="col"><a href="#agente-${a.id}" class="cnx-ag">${face(a,44)}<span>${esc(a.name)}</span></a></th>`).join('')}<td class="cnx-m"></td></tr></thead>
  <tbody>${L.map(row).join('')}</tbody></table></div>${A0.length?'':`<p class="cnx-no">${TX.semAg}</p>`}`}
/* muitos IAgentes: uma linha por conta. O fio que ligava as colunas vira o alcance: quanto do time usa.
   Escolhendo um IAgente no topo, cada linha ganha a chave dele, como na coluna de antes. */
function quadro2(L,ed){const A0=ags(),n=A0.length,u=ui(),um=u.um&&AG(u.um)?AG(u.um):null;u.um=um?um.id:'';const s=GT.S('cnx'),q=GT.limpo(s.q),X=(um?[...L.filter(c=>usa(c,um.id)||pede(c,um.id)),...L.filter(c=>!usa(c,um.id)&&!pede(c,um.id))]:L).filter(c=>!q||GT.limpo(c.n+' '+c.c+' '+app(c).n).includes(q)),p=GT.pagina('cnx',X,12);
 GT.QUEM.cnx=()=>({act:'cnx-um',on:u.um,antes:[['','Todos os IAgentes','users']]});
 const row=c=>{const U=quem(c),v=um&&usa(c,um.id),pd=um&&pede(c,um.id),T=new Set(U.map(a=>a.team)).size;
  return `<li class="${c.ok?'':'off'}${nasceu===c.id?' novo':''}"><button type="button" class="cnx-ct" data-act="cnx-conta" data-id="${c.id}">${logo(c,40)}<span class="tx"><b>${esc(c.n)}</b><span>${c.ok?esc(c.c):`<em>${ic('triangle-alert','s')}Desconectada</em>`}</span></span></button>
   <button type="button" class="cx2-q" data-act="cnx-conta" data-id="${c.id}" aria-label="${U.length?`${nfmt(U.length)} de ${nfmt(n)} IAgentes usam`:'Ninguém usa'} ${esc(c.n)}. Abrir">${U.length?`<span class="cnx-fs">${U.slice(0,3).map(a=>GT.parado(a,30)).join('')}</span><span class="tx"><b>${c.todos?'Todos usam':U.length<4?esc(nomes(U)):`<span class="num">${nfmt(U.length)}</span> IAgentes`}</b><span>${c.todos?'E os próximos também':U.length<4?'':`em ${T} ${T===1?'time':'times'}`}</span></span><span class="br" aria-hidden="true"><i style="width:${U.length/n*100}%"></i></span>`:'<span class="nin">Ninguém usa ainda</span>'}</button>
   ${um?`<span class="cx2-u"><button type="button" class="cnx-pt${v?' on':''}${v&&!c.ok?' bad':''}${pd?' pd':''}${pop===c.id+':'+um.id?' nw':''}" role="switch" aria-checked="${!!v}" aria-label="${esc(um.name)} ${v?'usa':'não usa'} ${esc(c.n)}${pd?' e pede acesso':''}" data-act="${ed?'cnx-liga':'locked'}" ${ed?`data-id="${c.id}" data-ag="${um.id}"`:`data-why="${LOCK_EDIT}"`} data-tip="${ed?(v?'Tirar o acesso':'Dar acesso'):LOCK_EDIT}">${ic(v?(c.ok?'check':'triangle-alert'):'plus','s')}</button></span>`:`<span class="cx2-c" aria-hidden="true">${ic('chevron-right','s')}</span>`}</li>`};
 return `${cheio()||L.length>12?`<div class="gt-br">${L.length>12?GT.busca('cnx','Buscar conta'):`<p class="cx2-k">${L.length} contas</p>`}<button type="button" class="btn s cx2-um" data-gtf="cnx-um" data-act="pop" data-pop="gt-quem" data-id="cnx" aria-haspopup="menu" aria-expanded="${st.pop?.k==='gt-quem'}">${um?GT.parado(um,22):ic('users','s')}<span>${um?esc(um.name):'Todos os IAgentes'}</span>${ic('chevron-down','s')}</button>${um?`<button type="button" class="btn g" data-act="cnx-um" data-v="">Limpar</button>`:''}</div>`:''}
 ${X.length?`<ul class="cx2" aria-label="${um?`O que ${oa(um)} ${esc(um.name)} usa`:'Quem usa cada conta'}">${p.L.map(row).join('')}</ul>${p.h}`:`<div class="gt-vz"><p>Nenhuma conta com “${esc(s.q)}”.</p><button type="button" class="btn s sm" data-act="gt-limpa" data-k="cnx">Ver todas</button></div>`}`}
/* na gaveta: "Todos" primeiro, depois um time por linha. O time abre para escolher um por um; a busca vai direto na pessoa */
function quem2(c,d,ed){const s=GT.S('cnxd'),A0=ags(),ab=s.ab||'',D=ed&&!c.todos?'':'disabled',U=quem(c).length,
 li=a=>`<label class="cnx-u">${GT.parado(a,32)}<span class="tx"><b>${esc(a.name)}</b><span>${pede(c,a.id)?'Pede acesso':esc(a.role)}</span></span><span class="switch"><input type="checkbox" ${usa(c,a.id)?'checked':''} ${D} data-gtf="u-${a.id}" data-act-change="cnx-dliga" data-id="${c.id}" data-ag="${a.id}" aria-label="${esc(a.name)} usa ${esc(c.n)}"><span></span></span></label>`;
 const R=s.q?GT.acha(A0,s.q):null,pg=R?GT.pagina('cnxd',R,8):null,Tm=O().teams.map(x=>[x,A0.filter(a=>a.team===x.id)]).filter(x=>x[1].length);
 return `<h3>Quem usa <span class="num">${c.todos?'· todos':`· ${nfmt(U)} de ${nfmt(A0.length)}`}</span></h3><label class="cnx-u todos"><span class="cnx-lg" style="--s:36px">${ic('users')}</span><span class="tx"><b>Todos, e os próximos também</b><span>IAgente novo já entra usando esta conta.</span></span><span class="switch"><input type="checkbox" ${c.todos?'checked':''} ${ed?'':'disabled'} data-act-change="cnx-todos" data-id="${c.id}" aria-label="Todos os IAgentes usam ${esc(c.n)}"><span></span></span></label>
 <div class="cx2-b">${GT.busca('cnxd','Buscar IAgente')}</div>
 ${R?R.length?`<div class="cnx-us">${pg.L.map(li).join('')}</div>${pg.h}`:`<p class="gt-nd">Ninguém com “${esc(s.q)}”.</p>`
 :`<div class="cx2-ts">${Tm.map(([x,L])=>{const on=L.filter(a=>usa(c,a.id)).length,op=ab===x.id,k='cnxt:'+x.id,z=op?GT.pagina(k,L.slice().sort((a,b)=>(L0(c,b)-L0(c,a))),8):null;return `<div class="cx2-t${op?' op':''}"><div class="hd"><button type="button" class="ab" data-gtf="tb-${x.id}" data-act="cnx-tabre" data-v="${x.id}" aria-expanded="${op}">${ic('chevron-right','s')}<span class="tx"><b>${esc(x.name)}</b><span class="num">${on===L.length?`Todos os ${L.length}`:on?`${on} de ${L.length}`:`Nenhum de ${L.length}`}</span></span></button><span class="switch${on&&on<L.length?' meio':''}"><input type="checkbox" ${on===L.length?'checked':''} ${D} data-gtf="tt-${x.id}" data-act-change="cnx-dtime" data-id="${c.id}" data-t="${x.id}" aria-label="Time ${esc(x.name)} usa ${esc(c.n)}"><span></span></span></div>${op?`<div class="cnx-us">${z.L.map(li).join('')}</div>${z.h}`:''}</div>`}).join('')}</div>`}`}
/* ordem da lista do time: quem já usava quando ela abriu fica no topo e ninguém pula ao ser ligado */
const L0=(c,a)=>{const s=GT.S('cnxd');if(s.oc!==c.id+(s.ab||'')){s.oc=c.id+(s.ab||'');s.os=quem(c).map(x=>x.id)}return s.os.includes(a.id)?1:0};
function vazio(ed){return `<section class="cnx-vz"><div class="cnx-vl" aria-hidden="true">${['googlecalendar','gmail','whatsapp','hubspot','slack'].map((b,i)=>`<i style="--k:${i}">${brand(b,52)}</i>`).join('')}</div><h2>${TX.vazioT}</h2><p>${TX.vazioD}</p>${ed?`<div class="cnx-vb"><button type="button" class="btn p lg" data-act="cnx-novo" data-app="googlecalendar">${ic('plug','s')}Conectar o Google Agenda</button><button type="button" class="btn g" data-act="cnx-novo">Ver outras contas</button></div>`:lockBtn(TX.conectar,LOCK_EDIT,'s')}</section>`}

/* gaveta de uma conta: quem usa, o que ela deixa fazer e o que para sem ela */
DRAWERS['cnx-conta']=d=>{const c=conta(d.id);if(!c)return null;const p=app(c),ed=can('editar'),q=quem(c);
 return {t:c.n,b:`<div class="cnx-dw">
  <div class="cnx-dh">${logo(c,56)}<div><b>${esc(p.n)}</b><span>${esc(c.c)}</span></div>${c.ok?`<span class="badge b-noar">${ic('check','s')}Conectada</span>`:`<span class="badge b-err">${ic('triangle-alert','s')}Desconectada</span>`}</div>
  ${c.ok?'':`<div class="cnx-av in">${ic('triangle-alert')}<div><b>Precisa entrar de novo</b><span>${p.para}.</span></div>${ed?`<button type="button" class="btn p" data-act="cnx-fix" data-id="${c.id}">${ic('refresh-cw','s')}Reconectar</button>`:''}</div>`}
  ${cheio()?`<section>${quem2(c,d,ed)}</section>`:`<section><h3>Quem usa</h3><div class="cnx-us">${ags().map(a=>`<label class="cnx-u">${face(a,36)}<span class="tx"><b>${esc(a.name)}</b><span>${pede(c,a.id)?'Pede acesso':esc(a.role)}</span></span><span class="switch"><input type="checkbox" ${usa(c,a.id)?'checked':''} ${ed&&!c.todos?'':'disabled'} data-act-change="cnx-dliga" data-id="${c.id}" data-ag="${a.id}" aria-label="${esc(a.name)} usa ${esc(c.n)}"><span></span></span></label>`).join('')||`<p class="small">${TX.semAg}</p>`}
   ${ags().length?`<label class="cnx-u todos"><span class="cnx-lg" style="--s:36px">${ic('users')}</span><span class="tx"><b>Todos, e os próximos também</b><span>IAgente novo já entra usando esta conta.</span></span><span class="switch"><input type="checkbox" ${c.todos?'checked':''} ${ed?'':'disabled'} data-act-change="cnx-todos" data-id="${c.id}" aria-label="Todos os IAgentes usam ${esc(c.n)}"><span></span></span></label>`:''}</div></section>`}
  <section><h3>O que ela deixa fazer</h3>${perms(p)}</section>
  <section><h3>Nome desta conta</h3><form class="cnx-rn" data-form="cnx-nome" data-id="${c.id}"><label class="sr" for="cnx-nm">Nome</label><input class="inp" id="cnx-nm" value="${esc(c.n)}" maxlength="40" autocomplete="off" ${ed?'':'disabled'}><button class="btn s" type="submit" ${ed?'':'disabled'}>Salvar</button></form><p class="small">Ajuda a separar duas contas do mesmo app.</p></section></div>`,
  f:ed?`<button type="button" class="btn ds" data-act="cnx-sair" data-id="${c.id}">Desconectar</button><button type="button" class="btn s" data-act="cnx-trocar" data-id="${c.id}">${ic('repeat','s')}Trocar de conta</button>`:lockBtn('Desconectar',LOCK_EDIT,'s')}};
const perms=p=>`<dl class="cnx-pm"><div><dt>${ic('eye','s')}Vê</dt><dd>${p.ve}</dd></div><div><dt>${ic('pencil','s')}Faz</dt><dd>${p.faz}</dd></div><div class="nao"><dt>${ic('ban','s')}Nunca</dt><dd>${p.nao}</dd></div></dl>`;

/* conectar: app, o que ele vai poder ver e fazer, quem usa */
MODALS['cnx-novo']=m=>{const s=m.s||'app';
 if(s==='app'){const q=(m.q||'').toLowerCase().trim(),L=ORD.filter(k=>!(k==='crm'&&S().contas.some(c=>c.app==='crm'))).filter(k=>!q||APPS[k].n.toLowerCase().includes(q));
  return {t:TX.conectar,b:`<div class="cnx-nv"><div class="search">${ic('search','s')}<input class="inp" id="cnx-q" type="search" placeholder="Buscar app" value="${esc(m.q||'')}" data-act-input="cnx-q" aria-label="Buscar app" autocomplete="off"></div>
   <div class="cnx-apps">${L.map(k=>`<button type="button" data-act="cnx-app" data-app="${k}">${logo({app:k},36)}<span class="tx"><b>${APPS[k].n}</b><span>${APPS[k].curto[0]}</span></span>${ic('chevron-right','s')}</button>`).join('')||`<p class="cnx-nada">Nenhum app com “${esc(m.q)}”.<button type="button" class="btn s sm" data-act="cnx-pedir">${ic('sparkles','s')}Pedir à Iara</button></p>`}</div></div>`}}
 const p=APPS[m.app],passo=`<ol class="cnx-ps" aria-label="Passos">${['Permissão','Quem usa'].map((t,i)=>`<li class="${(s==='perm'?0:1)>i?'ok':(s==='perm'?0:1)===i?'on':''}">${t}</li>`).join('')}</ol>`;
 if(s==='perm'||s==='busy'){const e=m.mail||(p.tec?'':'loja@'+dom(O()));
  return {t:`${m.troca?'Trocar de conta':'Conectar'}: ${p.n}`,b:`<div class="cnx-nv">${m.troca?'':passo}<div class="cnx-hs" aria-hidden="true">${logo({app:m.app},52)}<i class="${s==='busy'?'vai':''}"></i><img src="img/pwa-192.png" alt="" width="52" height="52"></div>
   ${perms(p)}<div class="field"><label for="cnx-em">${p.tec?'Endereço do sistema':'Qual conta?'}</label><input class="inp${m.err?' bad':''}" id="cnx-em" value="${esc(e)}" ${s==='busy'?'disabled':''} placeholder="${p.tec?'sistema.sualoja.exemplo':'conta@sualoja.exemplo'}" autocomplete="off">${m.err?`<span class="err">${ic('circle-alert','s')}${p.tec?'Escreva o endereço do sistema.':'Escreva o e-mail completo da conta.'}</span>`:''}</div></div>`,
   f:s==='busy'?`<button type="button" class="btn p" disabled>${ic('loader-circle','s')}Conectando…</button>`:`<button type="button" class="btn g" data-act="${m.troca?'closemodal':'cnx-volta'}">${m.troca?'Cancelar':'Voltar'}</button><button type="button" class="btn p" data-act="cnx-auth">${m.troca?'Usar esta conta':'Permitir'}</button>`}}
 const sel=m.sel||[];
 return {t:`Quem usa ${m.nome}?`,b:`<div class="cnx-nv">${passo}<div class="field"><label for="cnx-nn">Nome da conta</label><input class="inp" id="cnx-nn" value="${esc(m.nome)}" maxlength="40" data-act-input="cnx-nn" autocomplete="off"></div>
  ${ags().length?gr('novo',ags(),a=>sel.includes(a.id),a=>`<button type="button" class="cnx-pf${sel.includes(a.id)?' on':''}" aria-pressed="${sel.includes(a.id)}" data-act="cnx-psel" data-ag="${a.id}">${face(a,56)}<b>${esc(a.name)}</b><span class="ck">${ic('check','s')}</span></button>`,'<div class="cnx-pk" role="group" aria-label="IAgentes">',{lim:12}):`<p class="small">${TX.semAg}</p>`}</div>`,
  f:`<button type="button" class="btn g" data-act="cnx-fim" data-v="0">Escolher depois</button><button type="button" class="btn p" data-act="cnx-fim" data-v="1">${sel.length?`Deixar ${sel.length===1?`${esc(oa(AG(sel[0])))} ${esc(AG(sel[0]).name)}`:sel.length+' IAgentes'} usar`:'Concluir'}</button>`}};

/* grade de rostos: até 12 vem inteira, acima disso com busca e "Mostrar mais" */
const gr=(k,L,sel,item,abre,o)=>{if(!window.GT)return abre+L.map(item).join('')+'</div>';const g=GT.grade(k,L,sel,item,o);return g.topo?`<div class="gt-gr">${g.topo}${abre}${g.itens}</div>${g.pe}</div>`:`${abre}${g.itens}</div>`};
/* ---------- 2. Telefone central ---------- */
const FORA=[['recado','Anota o recado'],['pessoa','Passa para uma pessoa'],['cai','Toca até cair']];
function pTel(ed){const s=S(),u=ui();
 if(!s.tel.length)return `<section class="cnx-vz tel"><div class="cnx-vt" aria-hidden="true">${ic('phone')}</div><h2>${TX.vazioTelT}</h2><p>${TX.vazioTelD}</p>${ed?(ags().length?`<div class="cnx-vb"><button type="button" class="btn p lg" data-act="cnx-num">${ic('plus','s')}${TX.novoNum}</button></div>`:`<a class="btn p" href="#inicio">Criar um IAgente primeiro</a>`):lockBtn(TX.novoNum,LOCK_EDIT,'s')}</section>`;
 if(u.num>=s.tel.length)u.num=0;const t=s.tel[u.num],r=AG(t.recebe),D=ed?'':'disabled';
 const nums=s.tel.length>1?`<div class="cnx-nums" role="tablist" aria-label="Números">${s.tel.map((x,i)=>`<button type="button" role="tab" aria-selected="${i===u.num}" data-act="cnx-tnum" data-i="${i}"><b class="num">${esc(x.num)}</b><span>${esc(x.n)}</span></button>`).join('')}</div>`:'';
 const parado=r&&!live(r);
 const V=r&&window.b1D?b1D(r).voz:null,vel=V?V.vel:1,vid='cxt-'+t.id+'-'+(r?r.id:'x');if(window.VP&&r){VP.s[vid]=VP.s[vid]||{t:0,on:false,rate:vel,tr:false,heard:false};VP.s[vid].rate=vel}
 return `${nums}<section class="cnx-tel">
  <header class="cnx-tn"><div><span>${esc(t.n)}</span><h2 class="num">${esc(t.num)}</h2></div>${ed?`<button type="button" class="iconbtn" data-act="pop" data-pop="cnx-num" data-id="${t.id}" aria-label="Mais ações do número" data-tip="Mais ações">${ic('ellipsis')}</button>`:''}</header>
  <div class="cnx-ln rec"><div class="cnx-lt"><span class="cnx-ar" aria-hidden="true">${ic('arrow-down')}</span><h3>Quem atende</h3><p>${TX.so1}</p></div>
   ${gr('rec',ags(),a=>a.id===t.recebe,a=>{const on=a.id===t.recebe;return `<button type="button" role="radio" aria-checked="${on}" class="cnx-r${on?' on':''}${pop==='r:'+a.id?' nw':''}" data-act="cnx-recebe" data-ag="${a.id}" ${D}><span class="f">${face(a,on?104:64)}</span><b>${esc(a.name)}</b><span>${on?(live(a)?'Atende':a.status==='pausado'?'Pausad'+oa(a):'Rascunho'):''}</span></button>`},`<div class="cnx-rf" role="radiogroup" aria-label="Quem atende o ${esc(t.num)}">`,{lim:8,ch:t.recebe})}
   ${parado?`<p class="cnx-nt">${ic('circle-alert','s')}${esc(r.name)} ${r.status==='pausado'?`está pausad${oa(r)}`:'ainda é rascunho'}. ${t.fora==='pessoa'?'As ligações vão para uma pessoa':t.fora==='recado'?'As ligações viram recado':'As ligações não são atendidas'} até ${ele(r)} ir para o ar.</p>`:''}
   ${r?`<div class="cnx-ouv"><span>Como ${ele(r)} atende</span>${vpHtml(vid,9,{size:'s',who:r.name,tr:`${esc(O().name)}, bom dia. Aqui é ${oa(r)} ${esc(r.name)}. Como posso ajudar?`})}</div>`:`<p class="cnx-nt">${ic('circle-alert','s')}Ninguém atende este número ainda.</p>`}</div>
  <div class="cnx-ln lig"><div class="cnx-lt"><span class="cnx-ar up" aria-hidden="true">${ic('arrow-up')}</span><h3>Quem pode ligar</h3><p>${TX.varios}</p></div>
   ${gr('lig',ags(),a=>t.ligam.includes(a.id),a=>{const on=t.ligam.includes(a.id);return `<button type="button" class="cnx-l${on?' on':''}${pop==='l:'+a.id?' nw':''}" aria-pressed="${on}" data-act="cnx-ligam" data-ag="${a.id}" ${D}><span class="f">${face(a,56)}<i>${ic(on?'check':'plus','s')}</i></span><b>${esc(a.name)}</b><span>${on?'Pode ligar':'Não liga'}</span></button>`},`<div class="cnx-lf" role="group" aria-label="Quem pode ligar pelo ${esc(t.num)}">`,{lim:10,ch:t.id})}</div>
  <div class="cnx-ln fora"><div class="cnx-lt"><h3>Fora do horário</h3><p>Ou quando ${r?`${oa(r)} ${esc(r.name)}`:'ninguém'} não consegue atender.</p></div>
   <div class="cnx-fo"><div class="seg" role="group" aria-label="Fora do horário">${FORA.map(([k,l])=>`<button type="button" aria-pressed="${t.fora===k}" data-act="cnx-fora" data-v="${k}" ${D}>${l}</button>`).join('')}</div>
   <div class="cnx-hr"><label for="cnx-h1">Atende das</label><span class="cnx-sel"><select class="inp num" id="cnx-h1" data-act-change="cnx-hora" data-k="h1" ${D}>${HR(t.h1)}</select></span><label for="cnx-h2">às</label><span class="cnx-sel"><select class="inp num" id="cnx-h2" data-act-change="cnx-hora" data-k="h2" ${D}>${HR(t.h2)}</select></span><span class="cnx-sel"><label class="sr" for="cnx-sem">Dias</label><select class="inp" id="cnx-sem" data-act-change="cnx-hora" data-k="sem" ${D}>${['Seg a sex','Seg a sáb','Todos os dias'].map(x=>`<option ${x===t.sem?'selected':''}>${x}</option>`).join('')}</select></span></div><p class="cnx-he" id="cnx-he" role="alert"></p></div></div></section>`}
POPS['cnx-num']=p=>`<button class="pi" data-act="cnx-nren" data-id="${p.id}">${ic('pencil')}Mudar o nome</button><hr><button class="pi danger" data-act="cnx-ndel" data-id="${p.id}">${ic('trash-2')}Remover o número</button>`;
MODALS['cnx-nren']=m=>{const t=S().tel.find(x=>x.id===m.id);return {t:'Nome do número',b:`<form data-form="cnx-nren" data-id="${t.id}"><div class="field"><label for="cnx-nr">Como a equipe chama este número</label><input class="inp" id="cnx-nr" value="${esc(t.n)}" maxlength="30" autocomplete="off"></div></form>`,f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button><button type="button" class="btn p" data-act="cnx-nrenok" data-id="${t.id}">Salvar</button>`}};
const DDD=['31','11','21'],LIV={31:['(31) 90000-1031','(31) 90000-1047','(31) 90000-1088'],11:['(11) 90000-1012','(11) 90000-1035','(11) 90000-1064'],21:['(21) 90000-1009','(21) 90000-1026','(21) 90000-1071']};
MODALS['cnx-num']=m=>{const jeito=m.j||'novo',dd=m.dd||'31';
 return {t:TX.novoNum,b:`<div class="cnx-nv"><div class="seg full" role="group" aria-label="Tipo de número"><button type="button" aria-pressed="${jeito==='novo'}" data-act="cnx-nj" data-v="novo">Número novo</button><button type="button" aria-pressed="${jeito==='meu'}" data-act="cnx-nj" data-v="meu">O número que já tenho</button></div>
  ${jeito==='novo'?`<div class="cnx-dd"><span class="lbl" id="cnx-ddl">DDD</span><div class="chips" role="group" aria-labelledby="cnx-ddl">${DDD.map(d=>`<button type="button" class="chip num" aria-pressed="${d===dd}" data-act="cnx-ndd" data-v="${d}">${d}</button>`).join('')}</div></div><div class="cnx-liv" role="radiogroup" aria-label="Números livres">${LIV[dd].map(n=>{const tem=S().tel.some(t=>t.num===n);return `<button type="button" role="radio" aria-checked="${m.num===n}" ${tem?'disabled':''} data-act="cnx-nn2" data-v="${n}"><b class="num">${n}</b>${tem?'<span>Já é seu</span>':ic('check','s')}</button>`}).join('')}</div>`
  :`<div class="field"><label for="cnx-meu">Número com DDD</label><input class="inp num${m.err?' bad':''}" id="cnx-meu" inputmode="tel" placeholder="(31) 90000-0000" value="${esc(m.meu||'')}" data-act-input="cnx-meu" autocomplete="off">${m.err?`<span class="err">${ic('circle-alert','s')}Escreva o DDD e o número completo.</span>`:''}</div><p class="small">Ele continua na sua operadora. No fim, a Iara mostra como desviar as ligações para cá.</p>`}
  <span class="lbl" id="cnx-q1">Quem atende</span>${gr('num',ags(),a=>m.r===a.id,a=>`<button type="button" class="cnx-pf${m.r===a.id?' on':''}" role="radio" aria-checked="${m.r===a.id}" data-act="cnx-nr1" data-ag="${a.id}">${face(a,48)}<b>${esc(a.name)}</b><span class="ck">${ic('check','s')}</span></button>`,'<div class="cnx-pk um" role="radiogroup" aria-labelledby="cnx-q1">',{lim:8})}</div>`,
  f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button><button type="button" class="btn p" data-act="cnx-nok" ${(jeito==='novo'?m.num:(m.meu||'').replace(/\D/g,'').length>9)&&m.r?'':'disabled'} id="cnx-nok">Adicionar</button>`}};

/* ---------- 3. Levar entre IAgentes ---------- */
function itens(a){const o=XO(a),b=a.b;return [
 ['skills','Habilidades','zap',o.skills.map(s=>({k:'s:'+s.n,n:s.n,d:s.d}))],
 ['contas','Contas conectadas','plug',S().contas.filter(c=>usa(c,a.id)).map(c=>({k:'c:'+c.id,n:c.n,d:c.c,c}))],
 ['sabe','Arquivos e sites','file-text',b.sabe.itens.map(s=>({k:'f:'+s.n,n:s.n,d:s.f||''}))],
 ['resp','Respostas prontas','message-circle-question',(a.x&&a.x.resp||[]).map(r=>({k:'r:'+r.q,n:r.q,d:r.r}))]]}
function tem(a,k){const v=k.slice(2);return k[0]==='s'?XO(a).skills.some(s=>s.n===v):k[0]==='c'?(c=>!c||usa(c,a.id))(conta(v)):k[0]==='f'?a.b.sabe.itens.some(s=>s.n===v):(a.x&&a.x.resp||[]).some(r=>r.q===v)}
function pLevar(ed){const L=ags();
 if(L.length<2)return `<section class="cnx-vz"><div class="cnx-vt" aria-hidden="true">${ic('arrow-right-left')}</div><h2>Precisa de dois IAgentes</h2><p>Com o segundo no time, você leva habilidades, contas e arquivos de um para o outro em dois cliques.</p><a class="btn p" href="#inicio">Criar outro IAgente</a></section>`;
 const u=ui();if(!u.de||!AG(u.de))u.de=(L.find(a=>a.status==='noar')||L[0]).id;const a=AG(u.de),G=itens(a),all=G.flatMap(g=>g[3]);
 const sel=all.filter(x=>u.sel[x.k]);u.para=u.para.filter(id=>id!==a.id&&AG(id));
 const para=L.filter(x=>x.id!==a.id),novo=(x)=>sel.filter(z=>!tem(x,z.k)).length;
 const n=u.para.reduce((s,id)=>s+novo(AG(id)),0);
 const cta=!ed?lockBtn('Levar',LOCK_EDIT,'s'):`<button type="button" class="btn p" data-act="cnx-levar" ${n?'':'disabled'}>${ic('arrow-right','s')}${!sel.length||!u.para.length?'Levar':n?`Levar ${sel.length===1?'1 coisa':sel.length+' coisas'} ${u.para.length===1?paraA(AG(u.para[0]))+' '+esc(AG(u.para[0]).name):`para ${u.para.length} IAgentes`}`:'Eles já têm tudo isso'}</button>`;
 return `<section class="cnx-lv">${cheio()?(GT.QUEM.de=()=>({act:'cnx-de',on:a.id}),`<div class="cx2-de"><button type="button" class="cx2-db" data-gtf="cnx-deq" data-act="pop" data-pop="gt-quem" data-id="de" aria-haspopup="menu">${face(a,48)}<span class="tx"><b>${esc(a.name)}</b><span>${esc(a.role)}</span></span>${ic('chevrons-up-down','s')}</button></div>`):`<div class="cnx-de" role="radiogroup" aria-label="De quem">${L.map(x=>`<button type="button" role="radio" aria-checked="${x.id===a.id}" class="${x.id===a.id?'on':''}" data-act="cnx-de" data-ag="${x.id}">${face(x,40)}<span>${esc(x.name)}</span></button>`).join('')}</div>`}
  <div class="cnx-lg2"><div class="cnx-it"><h2>O que ${oa(a)} ${esc(a.name)} tem</h2>${G.filter(g=>g[3].length).map(([k,t,i,X])=>`<fieldset><legend>${ic(i,'s')}${t}</legend>${X.map(z=>`<label class="cnx-i"><input type="checkbox" data-act-change="cnx-pega" data-k="${esc(z.k)}" ${u.sel[z.k]?'checked':''} ${ed?'':'disabled'}><span class="bx">${ic('check','s')}</span>${z.c?logo(z.c,26):''}<span class="tx"><b>${esc(z.n)}</b><span>${esc(z.d)}</span></span></label>`).join('')}</fieldset>`).join('')}</div>
  <aside class="cnx-pa"><h2>Para quem</h2>${gr('para',para,x=>u.para.includes(x.id),x=>{const on=u.para.includes(x.id),f=novo(x),ja=sel.length-f;return `<button type="button" aria-pressed="${on}" class="${on?'on':''}" data-act="cnx-para" data-ag="${x.id}" ${ed?'':'disabled'}>${face(x,44)}<span class="tx"><b>${esc(x.name)}</b><span>${!sel.length?esc(x.role):!f?'Já tem tudo':ja?`${on?'Vai receber':'Pode receber'} ${f}, já tem ${ja}`:on?`Vai receber ${f}`:`Pode receber ${f}`}</span></span><span class="bx">${ic('check','s')}</span></button>`},'<div class="cnx-pas">',{lim:7,ch:u.de})}
  <p class="cnx-nt2">Vai uma cópia. Conta conectada é a mesma para todos.</p>${cta}
  ${S().hist.length?`<div class="cnx-hi"><h3>Últimos envios</h3>${S().hist.slice(0,3).map(h=>`<p>${esc(h.t)}<span>${rel(h.ts)}</span></p>`).join('')}</div>`:''}</aside></div></section>`}
function leva(de,ks,ids){const src=AG(de),G=itens(src).flatMap(g=>g[3]),undoL=[];let n=0;
 ids.forEach(id=>{const a=AG(id);ks.forEach(k=>{if(tem(a,k))return;const v=k.slice(2);n++;
  if(k[0]==='s'){const o=XO(src).skills.find(s=>s.n===v),x={n:o.n,d:o.d,on:true,de:src.id};const L=XO(a).skills;L.push(x);undoL.push(()=>L.splice(L.indexOf(x),1))}
  if(k[0]==='c'){const c=conta(v);c.uso.push(id);undoL.push(()=>{c.uso=c.uso.filter(z=>z!==id)})}
  if(k[0]==='f'){const o=src.b.sabe.itens.find(s=>s.n===v),x={...o,f:`Veio ${doa(src)} ${src.name} agora`};const L=a.b.sabe.itens;L.push(x);undoL.push(()=>L.splice(L.indexOf(x),1))}
  if(k[0]==='r'){const o=src.x.resp.find(r=>r.q===v),x={...o};const L=a.x.resp;L.push(x);undoL.push(()=>L.splice(L.indexOf(x),1))}
 });a.saved=Date.now()});
 return {n,undo:()=>undoL.reverse().forEach(f=>f())}}
/* levar uma habilidade só, da página do IAgente */
MODALS['cnx-skill']=m=>{const a=AG(m.id),s=XO(a).skills[m.i];if(!s)return null;const k='s:'+s.n,sel=m.sel||[];
 return {t:`Levar “${s.n}”`,b:`<div class="cnx-nv"><p>Quem mais vai saber fazer isto?</p>${gr('skill',ags().filter(x=>x!==a),x=>sel.includes(x.id),x=>{const t=tem(x,k);return `<button type="button" class="cnx-pf${sel.includes(x.id)?' on':''}" aria-pressed="${sel.includes(x.id)}" ${t?'disabled':''} data-act="cnx-psel" data-ag="${x.id}">${face(x,56)}<b>${esc(x.name)}</b>${t?'<span>Já tem</span>':''}<span class="ck">${ic('check','s')}</span></button>`},'<div class="cnx-pk">',{lim:12})}</div>`,
 f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button><button type="button" class="btn p" data-act="cnx-skok" ${sel.length?'':'disabled'}>Levar${sel.length?` ${sel.length===1?paraA(AG(sel[0]))+' '+esc(AG(sel[0]).name):`para ${sel.length} IAgentes`}`:''}</button>`}};
/* trazer habilidades dos outros para este */
MODALS['cnx-traz']=m=>{const a=AG(m.id),sel=m.sel||[],seen=new Set(XO(a).skills.map(s=>s.n)),L=[];ags().filter(x=>x!==a).forEach(x=>XO(x).skills.forEach(s=>{if(!seen.has(s.n)){seen.add(s.n);L.push([x,s])}}));
 return {t:`Trazer ${paraA(a)} ${a.name}`,b:`<div class="cnx-nv">${L.length?`<div class="cnx-tz">${L.map(([x,s])=>{const k=x.id+'|'+s.n;return `<label class="cnx-i"><input type="checkbox" data-act-change="cnx-tzs" data-k="${esc(k)}" ${sel.includes(k)?'checked':''}><span class="bx">${ic('check','s')}</span><span class="tx"><b>${esc(s.n)}</b><span>${esc(s.d)}</span></span><span class="cnx-dq">${face(x,24)}${esc(x.name)}</span></label>`}).join('')}</div>`:`<p>${OA(a)} ${esc(a.name)} já tem todas as habilidades do time. Na Loja há outras prontas.</p>`}</div>`,
 f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button>${L.length?`<button type="button" class="btn p" data-act="cnx-tzok" ${sel.length?'':'disabled'}>Trazer${sel.length?' '+sel.length:''}</button>`:`<a class="btn p" href="#loja">Abrir a Loja</a>`}`}};

/* ---------- oferta ao criar um IAgente ---------- */
MODALS['cnx-oferta']=m=>{const a=AG(m.id);if(!a)return null;const L=S().contas.filter(c=>!c.todos),sel=m.sel||[],T=S().tel[0];
 if(!L.length&&!T)return {t:`O que ${oa(a)} ${a.name} vai usar?`,b:`<div class="cnx-nv"><p>Com a agenda ou o e-mail conectado, ${ele(a)} resolve em vez de só responder.</p><div class="cnx-apps">${ORD.slice(0,4).map(k=>`<button type="button" data-act="cnx-app" data-app="${k}" data-para="${a.id}">${logo({app:k},36)}<span class="tx"><b>${APPS[k].n}</b><span>${APPS[k].curto[0]}</span></span>${ic('chevron-right','s')}</button>`).join('')}</div></div>`,f:`<button type="button" class="btn g" data-act="closemodal">Agora não</button>`};
 return {t:`O que ${oa(a)} ${a.name} vai usar?`,b:`<div class="cnx-nv"><p>Já está conectado no escritório. É só escolher.</p><div class="cnx-tz">${L.map(c=>`<label class="cnx-i"><input type="checkbox" data-act-change="cnx-ofs" data-k="${c.id}" ${sel.includes(c.id)?'checked':''}><span class="bx">${ic('check','s')}</span>${logo(c,32)}<span class="tx"><b>${esc(c.n)}</b><span>${c.ok?app(c).faz:'Desconectada agora'}</span></span></label>`).join('')}
  ${T?`<label class="cnx-i"><input type="checkbox" data-act-change="cnx-ofs" data-k="tel" ${sel.includes('tel')?'checked':''}><span class="bx">${ic('check','s')}</span><span class="cnx-lg" style="--s:32px">${ic('phone')}</span><span class="tx"><b>Ligar pelo ${esc(T.num)}</b><span>${T.recebe&&AG(T.recebe)?`Quem atende continua sendo ${oa(AG(T.recebe))} ${esc(AG(T.recebe).name)}`:'Ninguém atende ainda'}</span></span></label>`:''}</div>
  <button type="button" class="cnx-out" data-act="cnx-novo" data-para="${a.id}">${ic('plus','s')}Conectar outra conta</button></div>`,
  f:`<button type="button" class="btn g" data-act="closemodal">Agora não</button><button type="button" class="btn p" data-act="cnx-ofok" ${sel.length?'':'disabled'}>${sel.length?`Deixar usar ${sel.length}`:'Deixar usar'}</button>`}};
/* escolha inicial pelo cargo: quem atende ganha a agenda, quem compra ganha o e-mail */
function sugere(a){const r=(a.role+' '+a.b.faz.tarefas.join(' ')).toLowerCase(),L=S().contas.filter(c=>c.ok&&!c.todos);
 const q=/agenda|encomend|recep|consult|atend|hor[aá]rio/.test(r)?['googlecalendar','sistema']:/venda|lead|comercial/.test(r)?['hubspot','crm']:/relat|an[aá]li/.test(r)?['crm']:/compra|fornec/.test(r)?['gmail']:['sistema'];
 return q.map(k=>L.find(c=>c.app===k)).filter(Boolean).map(c=>c.id)}
/* de meia em meia hora, em 24 horas, igual às Configurações do atendimento: o campo do navegador mostrava AM e PM */
const HR=v=>[...new Set([...Array(37)].map((_,i)=>{const t=360+i*30;return String(t/60|0).padStart(2,'0')+':'+(t%60?'30':'00')}).concat(v))].sort().map(h=>`<option ${h===v?'selected':''}>${h}</option>`).join('');
function oferta(id){const a=AG(id);if(!a||!can('editar'))return;setTimeout(()=>{if(st.route!=='agente-'+id||st.modal)return;if(innerWidth<768)st.toasts=[];/* no celular o aviso cobriria os botões da janela */openModal({k:'cnx-oferta',id,sel:sugere(a)})},420)}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-act]');if(!el)return;const n0=ags().length,of=st.office;/* qualquer caminho que cria um IAgente: em branco, com a Iara, da Loja */
 setTimeout(()=>{if(st.office!==of||ags().length!==n0+1)return;const a=ags()[n0];if(a&&!a.imp&&!a.of&&st.route==='agente-'+a.id){a.of=1;oferta(a.id)}},60)},true);

/* ================= ações ================= */
Object.assign(A,{
 'cnx-liga'(el){const c=conta(el.dataset.id),a=AG(el.dataset.ag);if(!c||!a)return;const v=!usa(c,a.id);muda(c,a,v,`[data-act="cnx-liga"][data-id="${c.id}"][data-ag="${a.id}"]`)},
 'cnx-conta'(el){if(window.GT){const s=GT.S('cnxd');s.q='';s.ab='';s.oc='';s.pg=0}openDrawer({k:'cnx-conta',id:el.dataset.id})},
 'cnx-um'(el){keep(()=>{st.pop=null;ui().um=el.dataset.v||'';GT.S('cnx').pg=0},'[data-gtf="cnx-um"]')},
 'cnx-tabre'(el){GT.desenha(()=>{const s=GT.S('cnxd'),v=el.dataset.v;s.ab=s.ab===v?'':v;s.oc='';GT.S('cnxt:'+v).pg=0})},
 'cnx-fix'(el){const c=conta(el.dataset.id);if(!c)return;el.disabled=true;el.innerHTML=ic('loader-circle','s')+'Reconectando…';el.classList.add('cnx-bz');setTimeout(()=>{c.ok=true;const vol=ags().filter(a=>a.status==='erro'&&usa(c,a.id));vol.forEach(a=>{a.status='noar'});keep();toast(`${c.n} de volta${vol.length?`. ${OA(vol[0])} ${vol[0].name} voltou a trabalhar`:''}`,undo(()=>{c.ok=false;vol.forEach(a=>{a.status='erro'})}))},700)},
 'cnx-sair'(el){const c=conta(el.dataset.id),q=quem(c);confirmBox({t:`Desconectar ${c.n}?`,body:q.length?`${app(c).para}. Afeta ${esc(nomes(q))}.`:'Ninguém usa esta conta agora.',ok:'Desconectar',danger:1},()=>{const L=S().contas,i=L.indexOf(c);L.splice(i,1);st.drawer=null;render();toast(`${c.n} desconectada`,undo(()=>L.splice(i,0,c)))})},
 'cnx-trocar'(el){const c=conta(el.dataset.id);st.drawer=null;openModal({k:'cnx-novo',s:'perm',app:c.app,troca:c.id,mail:c.c});focusSoon('#cnx-em',true)},
 'cnx-novo'(el){const m={k:'cnx-novo',s:'app',para:el&&el.dataset.para};if(el&&el.dataset.app){m.s='perm';m.app=el.dataset.app}openModal(m);focusSoon(m.app?'#cnx-em':'#cnx-q')},
 'cnx-app'(el){const p=el.dataset.para||(st.modal&&st.modal.para);st.modal={k:'cnx-novo',s:'perm',app:el.dataset.app,para:p};keep();focusSoon('#cnx-em',true)},
 'cnx-volta'(){const m=st.modal;m.s='app';m.err=0;keep();focusSoon('#cnx-q')},
 'cnx-pedir'(){const q=st.modal.q;st.modal=null;openIara(`Quero conectar o ${q} aos meus IAgentes. `,{page:TX.titulo})},
 'cnx-auth'(){const m=st.modal,v=document.getElementById('cnx-em').value.trim(),p=APPS[m.app];m.mail=v;if(!(p.tec?/\S+\.\S+/.test(v):/\S+@\S+\.\S+/.test(v))){m.err=1;keep();focusSoon('#cnx-em');return}
  m.err=0;m.s='busy';keep();setTimeout(()=>{if(st.modal!==m)return;
   if(m.troca){const c=conta(m.troca),old=[c.c,c.ok];c.c=v;c.ok=true;st.modal=null;render();toast(`${c.n} agora usa ${v}`,undo(()=>{[c.c,c.ok]=old}));return}
   const igual=S().contas.filter(c=>c.app===m.app).length;m.nome=p.n+(igual?` ${igual+1}`:'');m.sel=m.para?[m.para]:(L=>L.length===1?[L[0].id]:[])(ags());m.s='quem';keep();focusSoon('#cnx-nn',true)},900)},
 'cnx-psel'(el){const m=st.modal,id=el.dataset.ag;m.sel=m.sel||[];m.sel=m.sel.includes(id)?m.sel.filter(x=>x!==id):[...m.sel,id];keep(null,`.modal [data-act="cnx-psel"][data-ag="${id}"]`)},
 'cnx-fim'(el){const m=st.modal,L=S().contas,sel=el.dataset.v==='1'?(m.sel||[]):(m.para?[m.para]:[]);const c={id:nid(m.app+'-'),app:m.app,n:(m.nome||'').trim()||APPS[m.app].n,c:m.mail,uso:sel.slice(),todos:false,ok:true,quem:'Você',d:0};L.push(c);nasceu=c.id;st.modal=null;
  keep();toast(`${c.n} conectada${sel.length?`. ${nomes(sel.map(AG))} já ${sel.length>1?'usam':'usa'}`:''}`,undo(()=>L.splice(L.indexOf(c),1)));setTimeout(()=>{nasceu=null},900)},
 /* telefone */
 'cnx-tnum'(el){keep(()=>{ui().num=+el.dataset.i},`[data-act="cnx-tnum"][data-i="${el.dataset.i}"]`)},
 'cnx-recebe'(el){const t=S().tel[ui().num],id=el.dataset.ag;recebe(t,id)},
 'cnx-ligam'(el){const t=S().tel[ui().num],a=AG(el.dataset.ag),on=t.ligam.includes(a.id),old=t.ligam.slice();ligam(t,a,!on,old)},
 'cnx-fora'(el){const t=S().tel[ui().num],o=t.fora;if(o===el.dataset.v)return;keep(()=>{t.fora=el.dataset.v},`[data-act="cnx-fora"][data-v="${el.dataset.v}"]`);toast(`Fora do horário: ${FORA.find(f=>f[0]===t.fora)[1].toLowerCase()}`,undo(()=>{t.fora=o}))},
 'cnx-num'(el){openModal({k:'cnx-num',r:el&&el.dataset.para})},
 'cnx-nj'(el){const m=st.modal;m.j=el.dataset.v;m.err=0;keep(null,`[data-act="cnx-nj"][data-v="${m.j}"]`)},
 'cnx-ndd'(el){const m=st.modal;m.dd=el.dataset.v;m.num=null;keep(null,`[data-act="cnx-ndd"][data-v="${m.dd}"]`)},
 'cnx-nn2'(el){st.modal.num=el.dataset.v;keep(null,`[data-act="cnx-nn2"][data-v="${el.dataset.v}"]`)},
 'cnx-nr1'(el){st.modal.r=el.dataset.ag;keep(null,`[data-act="cnx-nr1"][data-ag="${el.dataset.ag}"]`)},
 'cnx-nok'(){const m=st.modal,novo=(m.j||'novo')==='novo',num=novo?m.num:m.meu.trim();if(!novo&&num.replace(/\D/g,'').length<10){m.err=1;keep();focusSoon('#cnx-meu');return}
  const T=S().tel,t={id:nid('tel'),num,n:T.length?'Número '+(T.length+1):'Número da loja',recebe:m.r,ligam:[m.r],fora:'recado',h1:'08:00',h2:'18:00',sem:'Seg a sex'};T.push(t);const u=ui(),old=u.num;u.num=T.length-1;st.modal=null;if(st.route!=='conexoes-telefone')go('conexoes-telefone');else render();
  toast(`${num} é seu. ${OA(AG(m.r))} ${AG(m.r).name} atende.`,undo(()=>{T.splice(T.indexOf(t),1);u.num=old}))},
 'cnx-nren'(el){openModal({k:'cnx-nren',id:el.dataset.id});focusSoon('#cnx-nr',true)},
 'cnx-nrenok'(el){const f=document.querySelector('form[data-form="cnx-nren"]');if(f)FORMS['cnx-nren'](f)},
 'cnx-ndel'(el){const T=S().tel,t=T.find(x=>x.id===el.dataset.id),i=T.indexOf(t),r=AG(t.recebe);st.pop=null;confirmBox({t:`Remover o ${t.num}?`,body:`${r?`${OA(r)} ${esc(r.name)} para de atender`:'Ninguém atende'} e ${t.ligam.length===1?'1 IAgente perde':t.ligam.length+' IAgentes perdem'} o telefone para ligar.`,ok:'Remover',danger:1},()=>{T.splice(i,1);ui().num=0;toast(`${t.num} removido`,undo(()=>T.splice(i,0,t)))})},
 /* levar */
 'cnx-de'(el){const u=ui();keep(()=>{st.pop=null;u.de=el.dataset.ag;u.sel={};u.para=u.para.filter(x=>x!==u.de)},`[data-act="cnx-de"][data-ag="${el.dataset.ag}"]`)},
 'cnx-para'(el){const u=ui(),id=el.dataset.ag;keep(()=>{u.para=u.para.includes(id)?u.para.filter(x=>x!==id):[...u.para,id]},`[data-act="cnx-para"][data-ag="${id}"]`)},
 'cnx-levar'(){const u=ui(),de=u.de,ks=Object.keys(u.sel).filter(k=>u.sel[k]),ids=u.para.slice(),r=leva(de,ks,ids),H=S().hist,h={t:`${ks.length===1?'1 coisa':ks.length+' coisas'} ${doa(AG(de))} ${AG(de).name} para ${nomes(ids.map(AG))}`,ts:Date.now()};H.unshift(h);const sel=u.sel;u.sel={};u.para=[];keep();toast(`${nomes(ids.map(AG))} ${ids.length>1?'receberam':'recebeu'} ${ks.length===1?'1 coisa':ks.length+' coisas'}`,undo(()=>{r.undo();H.splice(H.indexOf(h),1);u.sel=sel;u.para=ids}))},
 'cnx-skill'(el){openModal({k:'cnx-skill',id:el.dataset.id,i:+el.dataset.i,sel:[]})},
 'cnx-skok'(){const m=st.modal,a=AG(m.id),s=XO(a).skills[m.i],r=leva(a.id,['s:'+s.n],m.sel),q=nomes(m.sel.map(AG)),v=m.sel.length>1;st.modal=null;keep();toast(`${q} ${v?'agora sabem':'agora sabe'} ${s.n.charAt(0).toLowerCase()+s.n.slice(1)}`,undo(r.undo))},
 'cnx-traz'(el){openModal({k:'cnx-traz',id:el.dataset.id,sel:[]})},
 'cnx-tzok'(){const m=st.modal,U=m.sel.map(k=>{const [d,...n]=k.split('|');return leva(d,['s:'+n.join('|')],[m.id])}),a=AG(m.id),n=m.sel.length;st.modal=null;keep();toast(`${a.name} ganhou ${n===1?'1 habilidade':n+' habilidades'}`,undo(()=>U.forEach(u=>u.undo())))},
 'cnx-ofok'(){const m=st.modal,a=AG(m.id),old=S().contas.map(c=>[c,c.uso.slice()]),T=S().tel[0],lg=T&&T.ligam.slice();m.sel.forEach(k=>{if(k==='tel'){if(!T.ligam.includes(a.id))T.ligam.push(a.id)}else{const c=conta(k);if(!usa(c,a.id))c.uso.push(a.id)}});const n=m.sel.length;st.modal=null;keep();toast(`${a.name} já usa ${n===1?'1 conta':n+' contas'} do escritório`,undo(()=>{old.forEach(([c,u])=>{c.uso=u});if(T)T.ligam=lg}))},
 'cnx-ir'(el){st.pop=null;st.modal=null;go('conexoes'+(el.dataset.k?'-'+el.dataset.k:''))},
 /* da página do IAgente: passar o número para ele ou deixar que ligue */
 'cnx-tag'(el){const t=S().tel.find(x=>x.id===el.dataset.t),a=AG(el.dataset.ag);recebe(t,a.id)}
});
function muda(c,a,v,foco){if(v&&pede(c,a.id)){pop=c.id+':'+a.id;libera(c,a,foco);pop=null;return}const old=c.uso.slice(),tod=c.todos;if(c.todos){c.uso=ags().map(x=>x.id);c.todos=false}if(v){if(!c.uso.includes(a.id))c.uso.push(a.id)}else c.uso=c.uso.filter(x=>x!==a.id);
 pop=c.id+':'+a.id;keep(null,foco);pop=null;toast(v?`${a.name} agora usa ${c.n}`:`${a.name} não usa mais ${c.n}`,undo(()=>{c.uso=old;c.todos=tod}))}
function recebe(t,id){if(!t||t.recebe===id)return;const old=[t.recebe,t.ligam.slice()],a=AG(id),b=AG(t.recebe);t.recebe=id;if(!t.ligam.includes(id))t.ligam.push(id);pop='r:'+id;keep(null,`[data-act="cnx-recebe"][data-ag="${id}"]`);pop=null;
 toast(`${a.name} atende o ${t.num}${b?`. ${b.name} ${old[1].includes(b.id)?'ainda pode ligar':'não atende mais'}`:''}`,undo(()=>{t.recebe=old[0];t.ligam=old[1]}))}
function ligam(t,a,v,old){t.ligam=v?[...t.ligam,a.id]:t.ligam.filter(x=>x!==a.id);pop='l:'+a.id;keep(null,`[data-act="cnx-ligam"][data-ag="${a.id}"]`);pop=null;toast(v?`${a.name} pode ligar pelo ${t.num}`:`${a.name} não liga mais pelo ${t.num}`,undo(()=>{t.ligam=old}))}
Object.assign(CHANGES,{
 'cnx-dliga'(el){const c=conta(el.dataset.id),a=AG(el.dataset.ag);muda(c,a,el.checked,`[data-act-change="cnx-dliga"][data-ag="${a.id}"]`)},
 'cnx-dtime'(el){const c=conta(el.dataset.id),L=ags().filter(a=>a.team===el.dataset.t),v=el.checked,old=c.uso.slice(),N=L.filter(a=>usa(c,a.id)!==v).length,tn=(O().teams.find(x=>x.id===el.dataset.t)||{}).name;if(v)L.filter(a=>pede(c,a.id)).forEach(a=>libera(c,a));keep(()=>{const I=new Set(L.map(a=>a.id));c.uso=v?[...new Set([...c.uso,...I])]:c.uso.filter(x=>!I.has(x))},`[data-gtf="tt-${el.dataset.t}"]`);toast(v?`Time ${tn} usa ${c.n}. ${N===1?'Entrou 1':'Entraram '+nfmt(N)}`:`Time ${tn} não usa mais ${c.n}`,undo(()=>{c.uso=old}))},
 'cnx-todos'(el){const c=conta(el.dataset.id),v=el.checked;if(v)pedidos().filter(x=>x.c===c).forEach(x=>libera(c,x.a));keep(()=>{c.todos=v},'[data-act-change="cnx-todos"]');toast(v?`Todos usam ${c.n}, inclusive os próximos`:`${c.n} volta a valer só para quem você escolher`,undo(()=>{c.todos=!v}))},
 'cnx-hora'(el){const t=S().tel[ui().num],k=el.dataset.k,o=t[k],v=el.value||o,h1=k==='h1'?v:t.h1,h2=k==='h2'?v:t.h2,er=document.getElementById('cnx-he');if(h2<=h1){if(er){er.innerHTML=ic('circle-alert','s')+'O fim precisa ser depois do começo. Continua valendo das '+t.h1+' às '+t.h2+'.'}el.classList.add('bad');el.setAttribute('aria-invalid','true');return}if(er)er.innerHTML='';document.querySelectorAll('#cnx-h1,#cnx-h2').forEach(i=>{i.classList.remove('bad');i.removeAttribute('aria-invalid')});t[k]=v;toast('Horário salvo',undo(()=>{t[k]=o}))},
 'cnx-pega'(el){const u=ui(),k=el.dataset.k;keep(()=>{if(el.checked)u.sel[k]=1;else delete u.sel[k]},`[data-act-change="cnx-pega"][data-k="${CSS.escape(k)}"]`)},
 'cnx-tzs'(el){const m=st.modal,k=el.dataset.k;m.sel=el.checked?[...m.sel,k]:m.sel.filter(x=>x!==k);keep(null,`[data-act-change="cnx-tzs"][data-k="${CSS.escape(k)}"]`)},
 'cnx-ofs'(el){const m=st.modal,k=el.dataset.k;m.sel=el.checked?[...(m.sel||[]),k]:m.sel.filter(x=>x!==k);keep(null,`[data-act-change="cnx-ofs"][data-k="${CSS.escape(k)}"]`)},
 'cnx-tagl'(el){const t=S().tel.find(x=>x.id===el.dataset.t),a=AG(el.dataset.ag);ligam(t,a,el.checked,t.ligam.slice())}
});
Object.assign(INPUTS,{
 'cnx-q'(el){const m=st.modal;m.q=el.value;const p=el.selectionStart;keep();const n=document.getElementById('cnx-q');if(n){n.focus({preventScroll:true});try{n.setSelectionRange(p,p)}catch(e){}}},
 'cnx-nn'(el){st.modal.nome=el.value},
 'cnx-meu'(el){const m=st.modal;m.meu=el.value;const b=document.getElementById('cnx-nok');if(b)b.disabled=!(el.value.replace(/\D/g,'').length>9&&m.r)}
});
Object.assign(FORMS,{
 'cnx-nome'(f){const c=conta(f.dataset.id),v=f.querySelector('input').value.trim(),o=c.n;if(!v){toast('Dê um nome à conta.');focusSoon('#cnx-nm');return}if(v===o)return;keep(()=>{c.n=v});toast(`Agora se chama ${v}`,undo(()=>{c.n=o}))},
 'cnx-nren'(f){const t=S().tel.find(x=>x.id===f.dataset.id),v=f.querySelector('input').value.trim(),o=t.n;if(!v)return;t.n=v;st.modal=null;keep();toast(`Número renomeado para ${v}`,undo(()=>{t.n=o}))}
});

PAGES['conexoes']=()=>page('contas');PAGES['conexoes-']=k=>page(k);TITLES['conexoes']=TX.titulo;TITLES['conexoes-']=TX.titulo;
SEARCH.push(()=>[['conexoes',TX.titulo,'plug','Escritório'],['conexoes-telefone','Conexões › Telefone','phone','Escritório'],['conexoes-levar','Conexões › Levar entre IAgentes','arrow-right-left','Escritório'],...S().contas.map(c=>['conexoes',`${c.n} · ${c.c}`,app(c).i,'Contas conectadas'])]);

/* resumo para outras telas (Configurações › Integrações usa este) */
function resumo(){const s=S(),ed=can('editar'),bad=s.contas.filter(c=>!c.ok),L=[...bad,...s.contas.filter(c=>c.ok)];if(!L.length&&!s.tel.length)return `<div class="cnx">${vazio(ed)}</div>`;
 return `<div class="cnx cnx-rs"><div class="cnx-rh"><p>Cada conta é conectada uma vez e vale para os IAgentes que você escolher.</p><a class="btn ${bad.length?'s':'p'}" href="#conexoes">Escolher quem usa${ic('arrow-right','s')}</a></div>
  <ul>${L.map(c=>{const q=quem(c);return `<li>${logo(c,40)}<span class="tx"><b>${esc(c.n)}</b><span>${c.ok?esc(c.c):`<em>${ic('triangle-alert','s')}Desconectada</em>`}</span></span>${q.length?`<span class="cnx-fs" title="${esc(nomes(q))}">${q.slice(0,4).map(a=>face(a,30)).join('')}</span>`:'<span class="nin">Ninguém usa</span>'}${!c.ok&&ed?`<button type="button" class="btn p" data-act="cnx-fix" data-id="${c.id}">${ic('refresh-cw','s')}Reconectar</button>`:`<button type="button" class="iconbtn" data-act="cnx-conta" data-id="${c.id}" aria-label="Abrir ${esc(c.n)}">${ic('chevron-right','s')}</button>`}</li>`}).join('')}
  ${s.tel.map(t=>`<li><span class="cnx-lg" style="--s:40px">${ic('phone')}</span><span class="tx"><b>${esc(t.num)}</b><span>${AG(t.recebe)?`${OA(AG(t.recebe))} ${esc(AG(t.recebe).name)} atende`:'Ninguém atende'}</span></span><span class="cnx-fs">${t.ligam.map(AG).filter(Boolean).slice(0,4).map(a=>face(a,30)).join('')}</span><a class="iconbtn" href="#conexoes-telefone" aria-label="Abrir o telefone ${esc(t.num)}">${ic('chevron-right','s')}</a></li>`).join('')}</ul>
  ${ed?`<button type="button" class="btn s" data-act="cnx-novo">${ic('plus','s')}Conectar conta</button>`:lockBtn('Conectar conta',LOCK_EDIT,'s')}</div>`}
window.CNX={S,TX,APPS,app,logo,usa,quem,nomes,pede,libera,integ,mcp,bind,bindOs,telDe,telTx,resumo,keep,conta,oferta,sugere,oa,OA,ele,doa,paraA,undo};
}
