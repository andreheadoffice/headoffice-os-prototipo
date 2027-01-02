/* 3.29 Conversa em tela cheia com a Iara (#iara) e com cada IAgente (#chat-gui, #chat-luna…).
   Rostos do time à esquerda, histórico, conversa no centro e, à direita, o que a pessoa escolhida está fazendo.
   O que cada um conta fica em js/pages/chat-iagentes.js. Aqui mora a tela, igual para todos. Dados fictícios.
   Dentro da tela, só muda no desenho o que mudou de verdade (paint + morph): a rolagem, o foco, o áudio e os rostos vivos continuam onde estavam. */
(function(){
const $=id=>document.getElementById(id),H=document.documentElement;
const mq=q=>!!(window.matchMedia&&matchMedia(q).matches);
const MOB=()=>mq('(max-width:767px)'),NARROW=()=>mq('(max-width:1000px)'),MID=()=>mq('(max-width:1180px)');
const RM=()=>mq('(prefers-reduced-motion: reduce)')||H.classList.contains('a11y-rm');
const E=s=>esc(String(s==null?'':s)).replace(/R\$ /g,'R$\u00a0');/* R$ e o valor nunca se separam */
const art=a=>a.pron==='ela'?'a':'o',ele=a=>a.pron==='ela'?'ela':'ele',com=a=>`com ${art(a)} ${a.name}`;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

/* ---------- rota e estado ---------- */
const isIx=r=>r==='iara'||/^chat-/.test(r||'');
const rid=()=>st.route==='iara'?'iara':isIx(st.route)?st.route.slice(5).split('/')[0]:null;
const rota=id=>id==='iara'?'iara':'chat-'+id;
const S=()=>st.cj||(st.cj={view:'conv',panel:true,side:false,from:'inicio',o:{}});
const G=a=>a.id==='iara'?{c:'var(--brand)',faz:'Cuido do escritório e passo cada pedido para quem resolve.',voz:'Iara, o que eu preciso resolver primeiro hoje?',P:{},R:[],now:()=>({t:'Cuidando do escritório',s:'de olho no seu time',p:50,st:[]}),
 sug:[['message-circle','O que precisa de mim?','Início'],['users','Conhecer meu time','IAgentes'],['list-checks','O que devo fazer primeiro?','Tarefas'],['rocket','Como publico um IAgente?','Publicar']]}:chatGente(a);
const casa=()=>CHAT_IARA[O().id]||CHAT_IARA.novo;
/* o que ficou guardado de cada IAgente neste escritório */
function B(id){const s=S(),k=O().id+':'+id;if(s.o[k])return s.o[k];
 const src=id==='iara'?casa():G(AG(id)),M=src.M();
 const list=[{id:'agora',t:'Conversa de agora',g:'Hoje'},...(src.L||[]).map(([i,t,g,h])=>({id:i,t,g:g==='Fixadas'?'Últimos 7 dias':g,h,pin:g==='Fixadas'}))];
 const msgs={};Object.keys(M).forEach(c=>{if(c!=='agora')msgs[c]=clone(M[c])});
 return s.o[k]={cur:'agora',list,msgs,pan:clone(src.P||{}),q:'',draft:'',att:[],queue:[],busy:null,open:{},file:null,ren:null}}
const ms=(id,c)=>c==='agora'?convo(id):B(id).msgs[c]||(B(id).msgs[c]=[]);
/* a conversa de agora é a mesma do balão: o começo dela vem do conteúdo de cada um */
const convo0=convo;
window.convo=convo=function(id){const k=O().id+':'+id;if(!st.convos[k]){const a=AG(id);let seed=null;
  if(id==='iara'){const c=casa();seed=c.agora?c.agora():null}else if(a){const m=G(a).M();seed=m&&m.agora}
  if(seed){st.convos[k]=clone(seed);return st.convos[k]}}
 return convo0(id)};

/* ---------- aplicativos, tarefas ---------- */
const arq=n=>{const f=CHAT_FILES[n];return typeof f==='function'?f():f};/* planilha com número de verdade é calculada na hora */
const seedPage=(k,pg)=>{if(!st.m[O().id+':'+k]&&PAGES[pg]){try{PAGES[pg]()}catch(_){}}return st.m[O().id+':'+k]};
const ACV={coral:1,violeta:2,ambar:3,menta:4,dourado:5};
function apps(id){const l=G(AG(id)||IARA).apps;if(!l||!l.length)return [];const s=seedPage('apps','apps');if(!s)return [];return l.map(([k,live])=>{const a=s.list.find(x=>x.id===k);return a&&{...a,live,col:`var(--area-${ACV[a.ac]||2})`}}).filter(Boolean)}
/* tudo o que espera a pessoa vem de Pra você (window.PV): o mesmo número da barra do celular, do Início e daqui */
let pvC=null;const pvs=()=>pvC||(window.PV?PV.items():[]);
const pvDe=id=>id==='iara'?pvs():pvs().filter(x=>x.ags.some(q=>q.id===id));
const COLN={afazer:'A fazer',fazendo:'Fazendo',voce:'Espera você',revisao:'Para aprovar',feita:'Concluída'};
/* as tarefas dessa pessoa; a que foi respondida agora continua à vista até o fim, para dar para ver que andou */
function tarefas(id){if(!window.TKX||id==='iara')return [];const lg=st.m[O().id+':pvlog'],ok=new Set((lg?lg.l:[]).map(x=>x.id));
 return TKX.S().list.filter(t=>!t.demo&&t.who&&t.who.t==='a'&&t.who.id===id&&(t.c!=='feita'||ok.has('n:'+t.needId)||ok.has('t:'+t.id))).slice(0,3)}

/* ---------- decisões ---------- */
const askSt=()=>store('chatAsks',()=>({mk:{}}));
function askState(k){const v=askSt()[k];return v!=null?v:pvs().some(x=>x.id===CHAT_ASKS[k].pv)?null:'fora'}
/* desfeito em qualquer lugar (aqui, em Pra você ou no Início): a pergunta volta, e o que foi dito por causa da resposta sai da conversa */
function sinc(){const v=askSt(),mk=v.mk||(v.mk={});
 Object.keys(CHAT_ASKS).forEach(k=>{const d=CHAT_ASKS[k];if(v[k]==null||!AG(d.a)||!pvs().some(x=>x.id===d.pv))return;para(d.a);tira(ms(d.a,'agora'),mk[k]||[]);delete v[k];delete mk[k];const p=B(d.a).pan.agora;if(p&&p.done)p.done=p.done.filter(x=>x[1]!==d.dn[1])});
 if(v.fix&&AG(v.fix)&&AG(v.fix).status==='erro'){const id=v.fix,c=crmDe(AG(id));para(id);tira(ms(id,'agora'),mk.fix||[]);if(c&&c.ok&&!c.pede)CNX.S().contas.forEach(z=>{if(z.id===c.id){z.uso=z.uso.filter(u=>u!==id);if(!(z.pede||[]).includes(id))z.pede=[...(z.pede||[]),id]}});delete v.fix;delete mk.fix;const p=B(id).pan.agora;if(p){p.done=[];p.files=[]}}}
/* as contas que essa pessoa usa: as de Conexões (window.CNX) */
const contas=a=>window.CNX&&a.id!=='iara'?CNX.S().contas.filter(c=>CNX.usa(c,a.id)||CNX.pede(c,a.id)).map(c=>CNX.pede(c,a.id)?{...c,ok:false,pede:1}:{...c,pede:0}):[];
/* responde em Pra você e deixa o Desfazer no aviso */
function decide(id,k,v){if(!PV.resolve(id,k,v))return false;const l=st.m[O().id+':pvlog'],m=l&&(l.l.find(x=>x.id===id)||{}).m;undo(m||'Resposta enviada',()=>{quieto=1;try{PV.undo(id)}finally{quieto=0}PV.badge()});return true}
const crmDe=a=>window.CNX?CNX.integ(a).find(z=>z.app==='crm'):null;
const jaUsam=()=>{const c=window.CNX&&CNX.S().contas.find(z=>z.app==='crm'),q=c?CNX.quem(c):[];return q.length?`${E(CNX.nomes(q))} já ${q.length>1?'usam':'usa'}. `:''};
/* o que falta para publicar: a mesma conta da página do IAgente */
function falta(a){if(window.PRONTO)return PRONTO.falta(a).map(x=>[x.k,x.f,x.k==='onde'?'plug':'send']);const b=a.b||{},m=[];((b.onde||{}).canais||[]).filter(c=>!c.ok).forEach(c=>m.push(['onde',`Conectar o ${c.n}`,'plug']));((b.sozinho||{}).rotinas||[]).filter(r=>!r.para).forEach(r=>m.push(['sozinho',`Dizer para quem vai o ${r.n}`,'send']));if(!((b.onde||{}).canais||[]).length)m.push(['onde','Escolher onde atender','message-circle']);return m}

/* ---------- arquivos ---------- */
const kindOf=n=>/\.pdf$/i.test(n)?'pdf':/\.(xlsx?|csv|numbers)$/i.test(n)?'xls':/\.(png|jpe?g|webp|gif|heic|svg)$/i.test(n)?'img':/\.(mp3|m4a|wav|ogg|opus)$/i.test(n)?'aud':'doc';
const KN={pdf:'PDF',xls:'Planilha',img:'Imagem',aud:'Áudio',doc:'Documento'};
const thumb=(k,u)=>k==='img'&&u?`<span class="ix-th img"><img src="${E(u)}" alt=""></span>`:k==='pdf'?'<span class="ix-th pdf"><i></i><i></i><i></i><b>PDF</b></span>':k==='xls'?'<span class="ix-th xls"><em></em><em></em><em></em><em></em><b>XLS</b></span>':`<span class="ix-th o">${ic(k==='img'?'image':k==='aud'?'file-audio':'file-text')}</span>`;
function fileCard(n,k,o){o=o||{};const f=arq(n);return `<button type="button" class="ix-file ${o.big?'big':''}" data-act="ix-file" data-n="${E(n)}" data-k="${k}"${o.u?` data-u="${E(o.u)}"`:''} aria-label="Abrir ${E(n)}">${thumb(k,o.u)}<span class="ix-fn">${E(n)}<small>${E(o.sz||(f&&(f.meta||f.s()))||KN[k])}</small></span>${ic('eye','s')}</button>`}

/* ---------- peças da mensagem ---------- */
function stepsHtml(m,key){const open=B(rid()).open[key];return `<div class="ix-steps ${open?'open':''}" data-key="st"><button type="button" class="ix-sb" data-act="ix-steps" data-k="${key}" aria-expanded="${!!open}">${ic('list-checks','s')}<span>Fiz ${m.steps.length} ${m.steps.length>1?'passos':'passo'}</span><small>${m.secs||4} s</small>${ic('chevron-down','s')}</button>${open?`<ol data-key="ol">${m.steps.map(([a,b])=>`<li><i>${ic('check','s')}</i><span>${E(a)}${b?`<small>${E(b)}</small>`:''}</span></li>`).join('')}</ol>`:''}</div>`}
const chartHtml=c=>{const mx=Math.max(...c.d.map(x=>x[1]))||1;return `<figure class="cj-ch"><figcaption>${E(c.t)}</figcaption><ul>${c.d.map(([n,v],i)=>`<li class="${c.hl===i||c.hl==null&&i===0?'hi':''}"><span>${E(n)}</span><i aria-hidden="true"><b style="width:${Math.max(3,v/mx*100).toFixed(1)}%"></b></i><strong class="num">${E(c.u||'')}${nfmt(v)}</strong></li>`).join('')}</ul></figure>`};
const tableHtml=t=>`<div class="cj-tb" tabindex="0" role="group" aria-label="Tabela"><table><thead><tr>${t.c.map(x=>`<th scope="col">${E(x)}</th>`).join('')}</tr></thead><tbody>${t.r.map((r,i)=>`<tr class="${t.hl===i?'hi':''}">${r.map((x,j)=>j?`<td>${E(x)}</td>`:`<th scope="row">${E(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function askHtml(k){const d=CHAT_ASKS[k],s=askState(k),done=s!==null;
 return `<div class="cj-ask ${done?'done':''}" data-key="ask"><div class="cj-ak">${ic(done?'circle-check':'message-circle','s')}<span>${done?'Respondido':'Preciso da sua resposta'}</span></div><b>${E(d.t)}</b>${d.s?`<p>${E(d.s)}</p>`:''}
 ${s==='fora'?`<p class="cj-fora">Você já respondeu em outra tela.</p>`:`<div class="cj-op ${d.yn?'yn':''}">${d.o.map(([t,sub],i)=>done?(s===i?`<span class="cj-pk" data-key="o${i}">${ic('check','s')}<span>${E(t)}</span></span>`:''):`<button type="button" class="${d.yn?`btn ${i?'s':'p'}`:'cj-ob'}" data-key="o${i}" data-act="ix-ask" data-k="${k}" data-i="${i}">${d.yn?E(t):`<span><b>${E(t)}</b><small>${E(sub)}</small></span>${ic('arrow-right','s')}`}</button>`).join('')}${done||!d.yn?'':`<button type="button" class="rq-w" data-key="w" data-act="rq-w" data-pv="${d.pv}">Escrever</button>`}</div>${done||d.yn?'':`<button type="button" class="rq-w so" data-key="w" data-act="rq-w" data-pv="${d.pv}">Escrever outra resposta</button>`}`}</div>`}
function cardHtml(m,a){const d=B(a.id),ed=can('editar');
 if(m.card==='fix'){const ok=a.status!=='erro',go=!!d.fix;return `<div class="cj-ask ${ok?'done':'falha'}" data-key="card"><div class="cj-ak">${ic(ok?'circle-check':'triangle-alert','s')}<span>${ok?'Acesso liberado':'Falta o meu acesso'}</span></div><b>CRM do escritório</b><p>${ok?`${ic('circle-check','s')}Lendo os contatos, sem mudar nenhum.`:`${jaUsam()}Para mim, basta ler: não mudo nenhum contato.`}</p>${ok?'':`<div class="cj-op yn">${go?`<button type="button" class="btn p" aria-disabled="true" data-key="rc">${ic('loader-circle','s cj-spin')}Liberando…</button>`:ed?`<button type="button" class="btn p" data-key="rc" data-act="ix-fix">${ic('key-round','s')}Dar acesso ao CRM</button>${pvDe(a.id).some(x=>x.kind==='falha')?`<button type="button" class="btn s" data-key="rp" data-act="ix-npausa">Pausar a rotina</button>`:''}`:lockBtn('Dar acesso ao CRM')}</div>`}</div>`}
 if(m.card==='pausa'){const ok=a.status!=='pausado';return `<div class="cj-ask ${ok?'done':''}" data-key="card"><div class="cj-ak">${ic(ok?'circle-check':'pause','s')}<span>${ok?'De volta ao trabalho':'Pausado há 3 semanas'}</span></div><b>${ok?`${E(a.name)} está no ar`:`Quer que ${art(a)} ${E(a.name)} volte?`}</b><p>${ok?'Ele fala com quem comprou, 30 minutos depois da entrega.':'Ele volta a escrever para quem comprou, 30 minutos depois da entrega.'}</p>${ok?'':`<div class="cj-op yn">${ed?`<button type="button" class="btn p" data-act="ix-volta">${ic('play','s')}Reativar</button>${m.fica?'':`<button type="button" class="btn s" data-act="ix-fica">Deixar pausado</button>`}`:lockBtn('Reativar')}</div>`}</div>`}
 if(m.card==='publicar'){const f=falta(a),no=a.status!=='rascunho';return `<div class="cj-ask ${no?'done':''}" data-key="card"><div class="cj-ak">${ic(no?'circle-check':'rocket','s')}<span>${no?'No ar':f.length?`${f.length>1?`Faltam ${f.length} coisas`:'Falta 1 coisa'}`:'Tudo pronto'}</span></div><b>${no?`${E(a.name)} já está atendendo`:f.length?'Para eu começar a atender':'Já posso começar a atender'}</b>
  ${no?'':f.length?`<div class="cj-ls">${f.map(([k,t,i])=>`<button type="button" class="cj-ob" data-act="ix-cfg" data-k="${k}">${ic(i,'s')}<span><b>${E(t)}</b></span>${ic('arrow-right','s')}</button>`).join('')}</div>`:`<div class="cj-op yn">${ed?`<button type="button" class="btn p" data-act="ag-publish" data-id="${a.id}">${ic('rocket','s')}Publicar ${art(a)} ${E(a.name)}</button>`:lockBtn('Publicar')}</div>`}</div>`}
 return ''}
function draftHtml(m,i){const d=m.draft,ok=d.done;return `<div class="ix-draft ${ok?'ok':''}" data-key="dr"><div class="ix-dh">${ic(/mail/i.test(d.ch)?'mail':/google/i.test(d.ch)?'star':'message-circle','s')}<b>Mensagem para ${E(d.to)}</b><span>${E(d.ch)} · ${E(d.nm||'em seu nome')}</span></div>
 ${d.ed!=null?`<label class="sr" for="ix-ed">Editar a mensagem</label><textarea class="cj-ed" id="ix-ed" data-i="${i}" data-key="ed" rows="3">${E(d.ed)}</textarea>`:`<p data-key="tx">${E(d.t)}${d.mod?'<span class="cj-mod">editada por você</span>':''}</p>`}
 <div class="ix-da" data-key="da">${ok?`<span class="ix-sent">${ic('check-check','s')}${E(d.ok||'Enviada')} às ${E(ok)}</span>`:d.ed!=null?`<button type="button" class="btn g sm" data-act="ix-edx" data-i="${i}">Cancelar</button><button type="button" class="btn p sm" data-act="ix-eds" data-i="${i}">${ic('check','s')}Salvar</button>`:can('responder')?`<button type="button" class="btn g sm" data-act="ix-edit" data-i="${i}">${ic('pencil','s')}Editar</button><button type="button" class="btn p sm" data-act="ix-senddraft" data-i="${i}">${ic('send','s')}${E(d.bt||'Enviar como Heitor')}</button>`:lockBtn('Enviar','Quem só lê não envia mensagens.')}</div></div>`}
const appChip=(k,a)=>{const p=apps(a.id).find(x=>x.id===k);return p?`<button type="button" class="cj-ac" style="--ac:${p.col}" data-act="ix-app" data-id="${p.id}"><span class="cj-ai">${ic(p.i,'s')}</span><span><b>${E(p.n)}</b><small>${E(p.live)}</small></span>${ic('arrow-right','s')}</button>`:''};
const FBW=['Não era isso','Está errado','Longo demais'];
/* cada mensagem tem a sua chave: dá para encaixar uma resposta no meio sem redesenhar as outras */
const uid=m=>m.k||(m.k='m'+(S().uid=(S().uid||0)+1));
function msgHtml(m,i,a,cur,last,eu){const key=`${a.id}:${cur}:${uid(m)}`,K=`data-key="${E(key)}"`;
 if(m.who==='sys')return `<div class="ix-day" ${K}>${E(m.t)}</div>`;
 const rx=m.rx||{},ra=RVISTO.selo(rx.ag,'ag',a.name),rm=RVISTO.selo(rx.me,'me','',`data-act="chat-react" data-i="ix:${i}" data-e="${rx.me}"`),mn=`<button type="button" class="rv-sr" data-act="rv-menu" data-i="${i}">Reagir e outras ações desta mensagem</button>`;
 if(m.who==='me')return `<div class="ix-u" ${K}>${(m.att||[]).length?`<span class="cj-ats">${m.att.map(f=>fileCard(f.n,f.k,{u:f.u,sz:f.sz})).join('')}${m.t||m.au?'':ra}</span>`:''}${m.au?`<div class="cj-bub au">${vpHtml('ixu-'+key.replace(/\W/g,'-'),m.au,{tr:E(m.t),who:'você'})}${ra}</div>`:m.t?`<div class="cj-bub">${E(m.t)}${ra}</div>`:''}
  <span class="rv-pe ${eu?'eu':''}" data-key="pe">${mn}<span class="ix-acts" data-key="ac" role="toolbar" aria-label="Ações da sua mensagem">${eu?'':`<span class="ix-tm" data-key="tm">${E(m.tm||'')}</span>`}${m.t?`<button type="button" data-act="ix-copy" data-i="${i}" aria-label="Copiar" data-tip="Copiar">${ic(m.cp?'check':'copy','s')}</button><button type="button" data-act="ix-again" data-i="${i}" aria-label="Editar e enviar de novo" data-tip="Editar e enviar de novo">${ic('pencil','s')}</button>`:''}</span>${eu?RVISTO.linha(faseDe(a.id,m),m.vs||m.tm):''}</span></div>`;
 const p=t=>String(t).split('\n').map(x=>`<p>${E(x)}</p>`).join(''),steps=m.steps&&m.steps.length?stepsHtml(m,key):'';
 return `<div class="ix-a" ${K}><span class="ix-av">${face(a,32)}</span><div class="ix-ab">${m.t2?'':steps}${m.audio?vpHtml('ixa-'+key.replace(/\W/g,'-'),m.audio===1?45:8,{tr:E(m.t),who:a.name}):p(m.t)}${m.t2?steps+p(m.t2):''}
 ${m.list?`<ol class="cj-li">${m.list.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`:''}${m.chart?chartHtml(m.chart):''}${m.table?tableHtml(m.table):''}${m.team?`<div class="cj-team">${O().agents.map(x=>`<a href="#chat-${x.id}" data-act="cj-go" data-id="${x.id}">${faceSt(x,36)}<span><b>${E(x.name)}</b><small>${E(x.role)}</small></span>${ic('arrow-right','s')}</a>`).join('')}</div>`:''}
 ${m.proposal?`<button type="button" class="cj-ob" data-act="see-prop">${face(m.proposal,40)}<span><b>${E(m.proposal.name)}</b><small>${E(m.proposal.role)}</small></span>${ic('arrow-right','s')}</button>`:''}${m.draft?draftHtml(m,i):''}${m.ask?askHtml(m.ask):''}${m.card?cardHtml(m,a):''}${window.RQ?RQ.html(m,a,cur):''}${m.app?appChip(m.app,a):''}${m.file?fileCard(m.file[0],m.file[1]):''}${m.link?`<a class="btn s sm ix-go" href="#${m.link[0]}" data-act="ix-link" data-r="${m.link[0]}">${E(m.link[1])}${ic('arrow-right','s')}</a>`:''}
 ${m.sug?`<div class="cj-sg">${G(a).sug.slice(0,3).map(s=>`<button type="button" class="chip" data-act="ix-sug" data-t="${E(s[1])}">${E(s[1])}</button>`).join('')}</div>`:''}
 ${m.tel?`<div class="rv-tel">${m.tel.map(([n,t])=>`<a class="btn s" href="tel:${n}">${ic('phone','s')}${E(t)}</a>`).join('')}</div>`:''}
 <div class="ix-acts ${last?'rv-ult':''}" data-key="ac" role="toolbar" aria-label="Ações da resposta">${rm||(m.tel?'':`<button type="button" data-key="re" data-act="rv-reagir" data-i="${i}" aria-haspopup="dialog" aria-label="Reagir" data-tip="Reagir">${ic('smile-plus','s')}</button>`)}<button type="button" data-act="ix-copy" data-i="${i}" aria-label="Copiar" data-tip="Copiar">${ic(m.cp?'check':'copy','s')}</button>${m.tel?'':`<button type="button" data-act="ix-fb" data-i="${i}" data-v="1" aria-pressed="${m.fb===1}" aria-label="Boa resposta" data-tip="Boa resposta">${ic('thumbs-up','s')}</button><button type="button" data-act="ix-fb" data-i="${i}" data-v="0" aria-pressed="${m.fb===0}" aria-label="Resposta ruim" data-tip="Resposta ruim">${ic('thumbs-down','s')}</button>`}${last&&m.re&&!m.tel?`<button type="button" data-act="ix-redo" data-i="${i}" aria-label="Responder de novo" data-tip="Responder de novo">${ic('refresh-cw','s')}</button>`:''}<span class="ix-tm">${E(m.tm||'')}</span></div>${mn}
 ${m.fb===0?`<div class="cj-why" data-key="why">${m.why?`<p>${ic('check','s')}Anotado: ${E(m.why.toLowerCase())}. ${E(a.name)} leva isso em conta.</p>`:`<span>O que faltou?</span>${FBW.map(w=>`<button type="button" class="chip" data-act="ix-why" data-i="${i}" data-v="${E(w)}">${E(w)}</button>`).join('')}`}</div>`:''}</div></div>`}
/* o que aparece embaixo da última mensagem da pessoa: enviada, visto, pensando, escrevendo */
const FS={};
function faseDe(id,m){const d=B(id),b=d.busy;if(b&&b.m&&b.m===m.k&&b.step>=0){const u=b.L.length-1;return {t:b.step>=u?'Escrevendo':b.step===0||/^Pensando/.test(b.L[b.step])?'Pensando':b.L[b.step],n:AG(id).name}}return FS[m.k]?'env':'vis'}
/* a borda de luz acompanha só a atenção: acende no Visto e apaga quando começa a escrever, para já ter sumido quando o texto chega */
const atende=d=>{const b=d.busy;return !!b&&!(b.m&&FS[b.m])&&b.step<b.L.length-1};
function liveHtml(a,d){const b=d.busy;if(!b||b.id!==d.cur||b.m)return '';
 if(b.papo)return `<div class="ix-a live" data-key="live"><span class="ix-av">${face(a,32)}</span><div class="ix-ab"><span class="rv-pts" role="img" aria-label="${E(a.name)} está escrevendo"><i></i><i></i><i></i></span></div></div>`;
 return `<div class="ix-a live" data-key="live"><span class="ix-av">${face(a,32)}</span><div class="ix-ab"><div class="ix-livebox" role="status" aria-label="${E(a.name)} está trabalhando">${b.L.map((s,k)=>`<span data-key="l${k}" class="${k<b.step?'ok':k===b.step?'run':''}">${k<b.step?ic('check','s'):k===b.step?ic('loader-circle','s'):'<i></i>'}${E(s)}</span>`).join('')}</div></div></div>`}

/* ---------- colunas ---------- */
const unread=a=>a.id==='iara'?(st.iaraUnread||0):(a.unread||0);
/* o que espera você nessa pessoa; fica no rosto até ser resolvido, mesmo com a conversa lida */
const espera=a=>pvDe(a.id).length;
function railHtml(id){const L=[IARA,...O().agents];return `<nav class="cj-rail" data-key="rail" aria-label="Com quem falar"><i class="cj-mark" data-key="mark" aria-hidden="true"></i>${L.map(a=>{const w=espera(a),u=w||(a.id===id?0:unread(a)),bs=B(a.id).busy;return `<a class="cj-f ${a.id===id?'on':''} ${bs?'busy':''}" data-key="f-${a.id}" href="#${rota(a.id)}" data-act="cj-go" data-id="${a.id}" ${a.id===id?'aria-current="page"':''} aria-label="${E(a.name)}, ${E(a.role)}. ${STAT[a.status][1]}${w?`. ${w} ${w>1?'decisões esperam':'decisão espera'} você`:u?`. ${u} não lidas`:''}" data-tip="${E(a.role)} · ${STAT[a.status][1]}"><span class="cj-fa">${face(a,48)}<span class="sd ${a.status}" aria-hidden="true"></span>${u?`<span class="cj-un num" data-key="u${u}">${u>9?'9+':u}</span>`:''}</span><span class="cj-fn">${E(a.name)}</span></a>`}).join('')}</nav>`}
const mark=(t,q)=>{if(!q)return E(t);const i=norm(t).indexOf(norm(q));return i<0||norm(t).length!==t.length?E(t):E(t.slice(0,i))+'<mark>'+E(t.slice(i,i+q.length))+'</mark>'+E(t.slice(i+q.length))};
const textos=m=>[m.t,m.t2,m.draft&&m.draft.t,m.file&&m.file[0],...(m.list||[]),...(m.table?m.table.r.map(x=>x.join(' · ')):[]),...(m.att||[]).map(f=>f.n)].filter(Boolean);
function snip(id,c,q){const t=ms(id,c.id).flatMap(textos).find(x=>norm(x).includes(norm(q)));if(!t)return '';const i=norm(t).indexOf(norm(q)),s=Math.max(0,i-18);return (s?'…':'')+t.slice(s,s+60).trim()+(t.length>s+60?'…':'')}
function sideHtml(a,d){const q=(d.q||'').trim(),gr={},order=['Fixadas','Hoje','Ontem','Últimos 7 dias','Antes da pausa'];
 d.list.forEach(c=>{const hit=!q||norm(c.t).includes(norm(q)),sn=q&&!hit?snip(a.id,c,q):'';if(!hit&&!sn)return;const g=c.pin?'Fixadas':c.g;(gr[g]=gr[g]||[]).push([c,sn])});
 return `<aside class="ix-side" data-key="side" aria-label="Conversas ${com(a)}"><div class="ix-sh" data-key="sh"><h2>Conversas<small>${com(a)}</small></h2>${MOB()?`<button type="button" class="iconbtn" data-act="ix-exit" aria-label="Sair da tela cheia">${ic('x','s')}</button>`:NARROW()?`<button type="button" class="iconbtn" data-act="ix-list" aria-label="Fechar as conversas">${ic('x','s')}</button>`:''}</div>
 <button type="button" class="ix-new" data-key="new" data-act="ix-new">${ic('square-pen','s')}Nova conversa</button><div class="search ix-q" data-key="q">${ic('search','s')}<input class="inp" id="ix-q" placeholder="Buscar nas conversas" value="${E(d.q||'')}" autocomplete="off" aria-label="Buscar nas conversas ${com(a)}">${q?`<button type="button" class="cj-qx" data-key="qx" data-act="ix-qx" aria-label="Limpar a busca">${ic('x','s')}</button>`:''}</div>
 <div class="cj-list" data-key="list">${order.filter(g=>gr[g]).map(g=>`<div class="ix-grp" data-key="g-${g}"><span class="ix-gh">${g}</span>${gr[g].map(([c,sn])=>{const bs=d.busy&&d.busy.id===c.id;
  return d.ren===c.id?`<div class="cj-it" data-key="r-${c.id}"><input class="inp cj-rn" id="ix-rn" value="${E(c.t)}" maxlength="60" aria-label="Novo nome da conversa"></div>`:`<div class="cj-it ${c.id===d.cur?'on':''}" data-key="c-${c.id}"><button type="button" class="ix-ci" data-act="ix-open" data-id="${c.id}" ${c.id===d.cur?'aria-current="true"':''}><span class="cj-tt">${mark(c.t,q)}${sn?`<small>${mark(sn,q)}</small>`:''}</span>${bs?'<i class="ix-run" aria-label="Trabalhando"></i>':c.h?`<small class="cj-h num">${c.h}</small>`:''}</button>${c.id==='agora'?'':`<button type="button" class="cj-im" data-act="pop" data-pop="ix-conv" data-id="${c.id}" aria-label="Opções de ${E(c.t)}">${ic('ellipsis','s')}</button>`}</div>`}).join('')}</div>`).join('')||`<p class="ix-none">Nada com “${E(q)}” nas conversas ${com(a)}.</p>`}</div>
 <div class="ix-me" data-key="me">${st.myPhoto?`<img class="ini" src="${st.myPhoto}" alt="" style="object-fit:cover">`:`<span class="ini">${E(euIni())}</span>`}<span>${E(euNome())}<small>${E(O().name)}</small></span></div></aside>`}
/* o cartão "Agora": o que a pessoa está fazendo, conforme a situação dela */
function agora(a,d){const b=d.busy&&d.busy.id===d.cur?d.busy:null,g=G(a);
 if(b)return {t:'Respondendo você',s:'agora',p:Math.round((b.step+1)/b.L.length*100),st:b.L.map((x,k)=>[k<b.step?'ok':k===b.step?'run':'wait',x]),run:1};
 if(d.cur!=='agora')return (d.pan[d.cur]||{}).now?{...d.pan[d.cur].now,run:1}:null;
 if(a.id==='iara'){const L=pvs(),n=L.length,A0=O().agents,w=A0.filter(x=>x.status==='noar').length;return {t:'Cuidando do escritório',s:n?`${PV.nTx(n)} ${n>1?'esperam':'espera'} você`:'nada espera você agora',p:A0.length?Math.round(w/A0.length*100):0,st:[...L.slice(0,n>5?4:5).map(x=>['you',`${x.who}: ${x.s[0].toLowerCase()+x.s.slice(1).replace(/\?$/,'')}`]),...(n>5?[['wait',`E mais ${n-4} em Pra você`]]:[]),...(A0.length?[['ok',`${w} de ${A0.length} IAgentes no ar`]]:[])],bt:n?['ix-pv','Responder em Pra você']:null}}
 if(a.status==='precisa'){const p=pvDe(a.id).filter(x=>x.kind!=='grupo');return {t:'Esperando a sua resposta',s:p.length>1?`${p.length} decisões`:'1 decisão',p:45,you:1,st:[...(g.feito?[['ok',g.feito]]:[]),...p.map(x=>['you',x.s.replace(/\?$/,'')]),['wait','Continuar o trabalho']],bt:p.length?['ix-ver','Ver a pergunta']:null}}
 if(a.status==='erro')return {t:'Parada por falta de acesso',s:'falta liberar o CRM',p:60,err:1,st:[['ok','Vendas somadas'],['you','Dar acesso ao CRM'],['wait','Terminar o relatório de leads']],bt:['ix-ver','Ver como resolver']};
 if(a.status==='rascunho'){const f=falta(a);return {t:'Em preparação',s:f.length?`${f.length>1?`faltam ${f.length} coisas`:'falta 1 coisa'} para atender`:'pronto para publicar',p:window.PRONTO?Math.round((4-f.length)/4*100):Math.round((5-Math.min(4,f.length))/5*100),st:[['ok','Jeito de falar definido'],['ok','Conteúdos lidos'],...f.map(x=>['you',x[1]])]}}
 if(a.status==='pausado')return {t:'Em pausa',s:'sem falar com clientes',p:0,off:1,st:[]};
 return {...g.now(),run:1}}
function panelHtml2(a,d,sheet){const p=d.pan[d.cur]||{},n=agora(a,d),ap=apps(a.id),aqui=new Set(ms(a.id,'agora').map(m=>m.ask?CHAT_ASKS[m.ask].pv:'')),mais=d.cur==='agora'&&a.id!=='iara'?pvDe(a.id).filter(x=>!aqui.has(x.id)&&x.kind!=='falha'):[],tk=d.cur==='agora'?tarefas(a.id).filter(t=>!mais.some(x=>x.id==='t:'+t.id)):[],ct=contas(a),up=[];ms(a.id,d.cur).forEach(m=>(m.att||[]).forEach(f=>up.push(f)));
 const fl=[...(p.files||[]).map(([n,k])=>({n,k})),...up],read=(p.read||[]).map(r=>r[2]==='sem acesso'&&(crmDe(a)?crmDe(a).ok:a.status!=='erro')?[r[0],r[1],'CRM']:r);const sec=(k,t,h)=>`<section class="ix-pc" data-key="p-${k}"><h3 class="ix-pl">${t}</h3>${h}</section>`;
 return `<aside class="ix-panel ${sheet?'sheet':''}" data-key="panel" aria-label="O que ${art(a)} ${E(a.name)} está fazendo">${sheet?'<span class="ix-grab" data-key="grab"></span>':''}<div class="ix-ph" data-key="ph"><b>O que ${ele(a)} está fazendo</b><button type="button" class="iconbtn" data-act="ix-panel" aria-label="Fechar o painel" data-tip="Fechar">${ic('x','s')}</button></div>
 <div class="cj-pb" data-key="pb">${n?`<section class="ix-pc now ${n.you?'you':n.err?'falha':n.off?'off':''}" data-key="p-now-${a.id}"><h3 class="ix-pl">Agora</h3><div class="ix-task">${n.run?'<i class="ix-run"></i>':ic(n.err?'triangle-alert':n.you?'message-circle':n.off?'pause':'circle-dot','s')}<span>${E(n.t)}<small>${E(n.s)}</small></span></div>${n.off?'':`<div class="ix-prog" role="progressbar" aria-label="Andamento" aria-valuenow="${n.p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${n.p}%"></i></div>`}${n.st.length?`<ol class="ix-pst">${n.st.map(([s,t],k)=>`<li class="${s}" data-key="s${k}">${s==='ok'?ic('check','s'):s==='run'?ic('loader-circle','s'):s==='you'?ic('circle-alert','s'):'<i></i>'}<span>${E(t)}</span></li>`).join('')}</ol>`:''}${n.bt?`<button type="button" class="btn s sm cj-vb" data-act="${n.bt[0]}">${n.bt[1]}</button>`:''}</section>`:`<section class="ix-pc now off" data-key="p-idle"><h3 class="ix-pl">Agora</h3><p class="ix-idle">${ic('circle-check','s')}Nada em andamento nesta conversa.</p></section>`}
 ${mais.length?sec('mais',aqui.size>1||a.status==='erro'?'Também espera você':'Espera você',`<div class="cj-tk">${mais.map(x=>`<a data-key="m-${E(x.id)}" href="#pra-voce" data-act="ix-pvo" data-id="${E(x.id)}"><span>${E(x.q)}</span><small class="voce">${x.kind==='revisao'||x.kind==='aprov'?'Aprovar':'Responder'}</small></a>`).join('')}</div>`):''}
 ${ap.length?sec('app',ap.length>1?'Aplicativos':'Aplicativo',`<div class="cj-apl">${ap.map(x=>appChip(x.id,a)).join('')}</div>`):''}
 ${ct.length?sec('ct',ct.length>1?'Contas que usa':'Conta que usa',`<div class="cj-ct">${ct.map(c=>`<a data-key="c-${E(c.id)}" href="#conexoes" data-act="ix-link" data-r="conexoes">${CNX.logo(c,28)}<span>${E(c.n)}</span><small class="${c.ok?'':'cai'}" data-key="${c.ok?'ok':'no'}">${c.ok?'':c.pede?'Pede acesso':'Desconectada'}</small></a>`).join('')}</div>`):''}
 ${tk.length?sec('tk','Tarefas',`<div class="cj-tk">${tk.map(t=>`<a data-key="t${t.id}" href="#tarefa-${t.id}" data-act="ix-link" data-r="tarefa-${t.id}"><span>${E(t.t)}</span><small class="${t.c}" data-key="${t.c}">${COLN[t.c]||''}</small></a>`).join('')}</div>`):''}
 ${fl.length?sec('fl','Arquivos desta conversa',`<div class="ix-files">${fl.map(f=>fileCard(f.n,f.k,{big:1,u:f.u,sz:f.sz})).join('')}</div>`):sec('fl','Arquivos desta conversa',`<p class="ix-idle">O que ${ele(a)} criar ou receber aparece aqui.</p>`)}
 ${read.length?sec('rd',`O que ${ele(a)} leu`,`<ul class="ix-src">${read.map(([i,t,s])=>`<li>${ic(i,'s')}<span>${E(t)}</span><small>${E(s)}</small></li>`).join('')}</ul>`):''}
 ${(p.done||[]).length?sec('dn','Feito nesta conversa',`<ul class="ix-done">${p.done.map(([i,t])=>`<li data-key="d-${E(t)}">${ic(i,'s')}${E(t)}</li>`).join('')}</ul>`):''}</div></aside>`}
const attHtml=d=>d.att.length?`<div class="ix-att" data-key="att">${d.att.map((f,i)=>`<span class="cj-at" data-key="at-${E(f.n)}">${f.u&&f.k==='img'?`<img src="${E(f.u)}" alt="">`:ic(f.k==='pdf'||f.k==='doc'?'file-text':f.k==='xls'?'file-spreadsheet':f.k==='aud'?'file-audio':'image','s')}<span>${E(f.n)}<small>${E(f.sz||KN[f.k])}</small></span><button type="button" data-act="ix-unatt" data-i="${i}" aria-label="Tirar ${E(f.n)}">${ic('x','s')}</button></span>`).join('')}</div>`:'';
const recT=t=>{const s=Math.max(0,Math.floor((Date.now()-t)/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function composer(a,d,home){const b=d.busy,stop=b&&!(d.draft||'').trim()&&!d.att.length;
 return `<div class="cj-dock" data-key="dock">${d.queue.length?`<div class="cj-qu" data-key="qu">${d.queue.map((x,i)=>`<span data-key="q-${i}-${E(x.t)}">${ic('clock','s')}<span><b>Depois desta:</b> ${E(x.t||'arquivos')}</span><button type="button" data-act="ix-unq" data-i="${i}" aria-label="Tirar da fila">${ic('x','s')}</button></span>`).join('')}</div>`:''}<form class="ix-cmp ${d.rec?'rec':''}" data-form="ix-send" data-key="cmp">${attHtml(d)}
 ${d.rec?`<div class="cj-rec" data-key="rec" role="status" aria-label="Gravando"><button type="button" class="iconbtn" data-act="ix-recx" aria-label="Descartar o áudio" data-tip="Descartar">${ic('trash-2','s')}</button><i class="cj-dot"></i><span class="num" id="ix-rt">${recT(d.rec)}</span><span class="cj-wv" aria-hidden="true">${Array.from({length:42},(_,i)=>`<i style="--d:${(i*37%100)/100}s"></i>`).join('')}</span><button type="button" class="ix-send" data-act="ix-recok" aria-label="Enviar o áudio" data-tip="Enviar o áudio">${ic('arrow-up','s')}</button></div>`
 :`<label class="sr" for="ix-in" data-key="lb">Mensagem para ${art(a)} ${E(a.name)}</label><textarea class="ix-in" id="ix-in" data-key="in" rows="${home?2:1}" placeholder="${home?`Peça algo ${a.pron==='ela'?'à':'ao'} ${E(a.name)}`:`${window.RQ&&RQ.campo(a.id)||`Mensagem para ${art(a)} ${E(a.name)}`}`}">${E(d.draft||'')}</textarea><div class="ix-cr" data-key="cr"><button type="button" class="iconbtn" data-act="pop" data-pop="ix-add" data-id="add" aria-label="Anexar" data-tip="Anexar">${ic('plus','s')}</button><button type="button" class="iconbtn" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="ix-in" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile','s')}</button><span style="flex:1"></span><button type="button" class="iconbtn" data-act="ix-mic" aria-label="Gravar um áudio" data-tip="Gravar áudio">${ic('mic','s')}</button>${stop?`<button type="button" class="ix-send stop" data-key="stop" data-act="ix-stop" aria-label="Parar a resposta" data-tip="Parar">${ic('square','s')}</button>`:`<button class="ix-send" data-key="send" type="submit" aria-label="Enviar" data-tip="${b?'Enviar depois desta':'Enviar · Enter'}">${ic('arrow-up','s')}</button>`}</div>`}</form>${home?'':`<p class="ix-foot" data-key="foot">${E(a.name)} pede o seu ok antes de enviar algo em seu nome.</p>`}</div>`}
function homeHtml(a,d){const h=new Date().getHours(),sal=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite',g=G(a);
 return `<div class="ix-home" data-key="home-${a.id}"><div class="ix-hello"><span class="cj-big">${face(a,88)}</span><h2>${a.id==='iara'?`${sal}, ${E(euNome().split(' ')[0])}.`:`Fale ${com(a)}`}</h2><p>${E(a.id==='iara'?'O que eu faço por você agora?':g.faz)}</p></div><div class="ix-col">${composer(a,d,1)}</div><div class="ix-col ix-sug">${g.sug.map(([i,t,s])=>`<button type="button" class="ix-sc" data-act="ix-sug" data-t="${E(t)}">${ic(i,'s')}<span>${E(t)}<small>${E(s)}</small></span></button>`).join('')}</div></div>`}
/* folha do arquivo */
function sheetHtml(a,d){const [n,k,u]=d.file,f=arq(n);
 return `<aside class="ix-fsheet" data-key="file" aria-label="Arquivo ${E(n)}"><div class="ix-ph"><b>${E(n)}</b><span style="flex:1"></span>${f||u?`<button type="button" class="iconbtn" data-act="ix-dl" aria-label="Baixar" data-tip="Baixar">${ic('download','s')}</button>`:''}<button type="button" class="iconbtn" data-act="ix-fclose" aria-label="Fechar" data-tip="Fechar · Esc">${ic('x','s')}</button></div><div class="ix-doc" data-key="doc-${E(n)}">${f?`<div class="pg"><h4>${E(f.h)}</h4><p class="muted-s">${E(f.s())}</p><table><thead><tr>${f.c.map(x=>`<th scope="col">${E(x)}</th>`).join('')}</tr></thead><tbody>${f.r.map((r,i)=>`<tr class="${f.hl===i?'hlr':''}">${r.map(x=>`<td>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>${f.n?`<p class="muted-s">${E(f.n)}</p>`:''}<span class="hl">${E(a.name)} usou a linha marcada na resposta</span></div>`:u&&k==='img'?`<img class="cj-im-b" src="${E(u)}" alt="${E(n)}">`:`<div class="cj-nf">${thumb(k)}<b>${E(n)}</b><p>${d.file[3]?'Este arquivo é da Biblioteca. Abra por lá para ver o conteúdo.':'O arquivo ficou só no seu navegador. No protótipo, o conteúdo não é aberto.'}</p>${d.file[3]?`<a class="btn s sm" href="#biblioteca" data-act="ix-link" data-r="biblioteca">Abrir a Biblioteca${ic('arrow-right','s')}</a>`:''}</div>`}</div></aside>`}

/* ---------- a tela ---------- */
const outro=()=>`<div class="ix cj" id="ix"><div class="cj-nf">${ic('bot')}<b>Este IAgente não está mais aqui</b><p>Ele pode ter sido excluído. As conversas dos outros continuam no lugar.</p><div class="cj-op yn"><a class="btn p" href="#iara">Falar com a Iara</a><a class="btn s" href="#inicio">Abrir o Início</a></div></div></div>`;
function screen(id){if(!AG(id))return outro();pvC=window.PV?PV.items():[];try{sinc();return tela(id)}finally{pvC=null;visS=marcas(id)}}
/* o que pode mudar sem ninguém clicar aqui: tarefa que anda, decisão nova, conta que cai */
let visS='';const marcas=id=>[st.office,id,...O().agents.map(a=>a.status),...pvs().map(x=>x.id+(x.wait||'')),...tarefas(id).map(t=>t.id+t.c),...(AG(id)?contas(AG(id)).map(c=>c.id+c.ok):[])].join();
setInterval(()=>{if(!isIx(st.route)||document.hidden||st.pop||st.modal||st.drawer||st.palette||!$('ix')||!AG(rid()))return;if(marcas(rid())!==visS)paint()},400);
function tela(id){const a=AG(id);const s=S(),d=B(id),mob=MOB();
 if(d.busy&&!T[d.busy.k]){d.busy=null}
 if(d.rec&&!recTm)d.rec=null;
 const list=ms(id,d.cur),eu=list.reduce((n,m,i)=>m.who==='me'?i:n,-1),empty=!list.length&&!d.busy,c=d.list.find(x=>x.id===d.cur),ap=apps(id),over=MID()&&!mob,busy=d.busy&&d.busy.id===d.cur,ct=mob||MID()?[]:contas(a);
 const cls=['ix','cj',mob?'mob':'',mob&&s.view==='list'?'v-list':'',NARROW()&&!mob&&s.side?'side-on':''].filter(Boolean).join(' '),root=x=>`<div class="${cls}" id="ix" data-ag="${id}" data-k="${E(O().id+':'+id+':'+d.cur)}" style="--cj:${G(a).c}">${x}</div>`;
 if(mob&&s.view==='list')return root(railHtml(id)+sideHtml(a,d));
 const sel=`<span class="cj-st ${busy?'busy':a.status}">${busy?d.busy.papo?'Respondendo':'Trabalhando':mob&&a.status==='precisa'?'Espera você':STAT[a.status][1]}</span>`;
 const head=`<header class="ix-hd" data-key="hd">${mob?`<button type="button" class="iconbtn" data-act="ix-list" aria-label="Conversas e IAgentes">${ic('arrow-left','s')}</button>`:NARROW()?`<button type="button" class="iconbtn" data-act="ix-list" aria-label="Conversas" aria-expanded="${!!s.side}" data-tip="Conversas">${ic('panel-left','s')}</button>`:''}
 <span class="cj-who ${busy?'busy':''} ${busy&&atende(d)?'atende':''}" data-key="who-${id}">${face(a,38)}</span><div class="ix-ht" data-key="ht"><b>${E(a.name)}${sel}</b><small>${mob?E(empty?'Nova conversa':d.cur!=='agora'&&c?c.t:a.role):`${E(a.role)}<span class="cj-dt" aria-hidden="true">·</span>${E(empty||!c?'Nova conversa':c.t)}`}</small></div><span style="flex:1"></span>
 ${ap.length?`<div class="cj-aps" data-key="aps" role="group" aria-label="Aplicativos ${a.pron==='ela'?'da':'do'} ${E(a.name)}">${ap.map(x=>`<button type="button" class="cj-app" data-key="a-${x.id}" style="--ac:${x.col}" data-act="ix-app" data-id="${x.id}" aria-label="Abrir ${E(x.n)}" data-tip="${E(x.n)}">${ic(x.i,'s')}${ap.length===1?`<span>${E(x.n)}</span>`:''}</button>`).join('')}</div>`:''}
 ${ct.length?`<button type="button" class="cj-lg" data-key="lg-${id}" data-act="ix-link" data-r="conexoes" aria-label="${E(`Contas que ${ele(a)} usa: ${ct.map(c=>c.n+(c.ok?'':c.pede?', falta o acesso':', desconectada')).join(', ')}`)}" data-tip="${E(ct.map(c=>c.n).join(', '))}">${ct.slice(0,3).map(c=>`<span class="${c.ok?'':'cai'}">${CNX.logo(c,24)}</span>`).join('')}${ct.length>3?`<b class="num">+${ct.length-3}</b>`:''}</button>`:''}
 ${(!s.panel||over||mob)&&!empty?`<button type="button" class="iconbtn" data-key="bp" data-act="ix-panel" aria-label="O que ${ele(a)} está fazendo" data-tip="O que ${ele(a)} está fazendo">${ic('list-checks','s')}</button>`:''}<button type="button" class="iconbtn" data-key="bm" data-act="pop" data-pop="ix-more" data-id="${id}" aria-label="Mais opções" data-tip="Mais opções">${ic('ellipsis','s')}</button>${mob?'':`<button type="button" class="iconbtn" data-key="bx" data-act="ix-exit" aria-label="Voltar ao tamanho menor" data-tip="Tamanho menor · Esc">${ic('minimize-2','s')}</button>`}</header>`;
 const main=`<section class="ix-main" data-key="main" aria-label="Conversa ${com(a)}">${head}${empty?homeHtml(a,d):`<div class="ix-scroll" id="ixs" data-key="sc-${E(id+d.cur)}" tabindex="-1"><div class="ix-thread" aria-live="polite"${d.mh?` style="min-height:${d.mh}px"`:''}><p class="cj-note" data-key="note">${ic('users','s')}Conversa da equipe. Seus clientes não veem.</p>${list.map((m,i)=>msgHtml(m,i,a,d.cur,i===list.length-1,i===eu)+(d.busy&&d.busy.at===m.k?liveHtml(a,d):'')).join('')}${d.busy&&d.busy.at?'':liveHtml(a,d)}</div></div>${composer(a,d)}`}<div class="cj-drop" data-key="drop" aria-hidden="true">${ic('paperclip')}<b>Solte para anexar</b></div></section>`;
 const showP=!empty&&!d.file&&(mob?s.view==='panel':over?s.over:s.panel);
 return root((mob?'':railHtml(id)+sideHtml(a,d))+main+(d.file?sheetHtml(a,d):'')+(showP&&(mob||over)?`<div class="ix-dim" data-key="dim" data-act="ix-panel"></div>`:'')+(showP?panelHtml2(a,d,mob):'')+(NARROW()&&!mob&&s.side?'<div class="ix-dim l" data-key="diml" data-act="ix-list"></div>':''))}
/* o endereço sempre aponta para a conversa aberta: recarregar ou copiar o link volta para ela */
function endereco(id){const d=B(id),c=d.cur!=='agora'&&id!=='iara'&&d.list.some(x=>x.id===d.cur)?'/'+d.cur:'',h='#'+rota(id)+c;if(isIx(st.route)&&location.hash!==h&&location.hash.slice(1).split('/')[0]===rota(id))try{history.replaceState(null,'',h)}catch(_){}}
function page(){let r=st.route;const id=rid(),sub=r.split('/')[1];
 if(sub!==undefined){const a=AG(id);if(a&&id!=='iara'){const d=B(id);if(d.list.some(c=>c.id===sub))d.cur=sub}st.route=rota(id)}
 if(AG(id))endereco(id);
 st.chat.open=false;if(AG(id))visto(id);return screen(id)}
function visto(id){if(id==='iara')st.iaraUnread=0;else{const a=AG(id);if(a)a.unread=0}}
PAGES['iara']=page;PAGES['chat-']=page;
TITLES['iara']='Iara';TITLES['chat-']=id=>{const a=AG(id);return a?`Conversa ${com(a)}`:'Conversa'};

/* ---------- desenhar só o que mudou ---------- */
const keyOf=n=>n.nodeType===1?(n.getAttribute('data-key')||n.id||''):'';
function morph(o,n,ins,rootEl){
 if(o.nodeType===3){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
 if(o.nodeType!==1)return;
 const h=n.outerHTML;if(o.__h===h)return;
 if(o.localName==='iagente-vivo'&&o.getAttribute('quem')===n.getAttribute('quem')){const a=o.querySelector('img'),b=n.querySelector('img');if(a&&b&&a.width===b.width){o.__h=h;return}}
 for(const at of [...n.attributes])if(o.getAttribute(at.name)!==at.value)o.setAttribute(at.name,at.value);
 for(const at of [...o.attributes])if(!n.hasAttribute(at.name)&&!(rootEl&&at.name==='style')&&!(at.name==='style'&&o.localName==='textarea')&&at.name!=='vivo')o.removeAttribute(at.name);
 if(o.localName==='textarea'||o.localName==='input'){o.__h=h;return}
 const old=new Map();for(const c of o.childNodes){const k=keyOf(c);if(k)old.set(k,c)}
 let cur=o.firstChild;
 for(const c of [...n.childNodes]){const k=keyOf(c);
  if(k&&old.has(k)){const m=old.get(k);old.delete(k);if(m===cur)cur=cur.nextSibling;else o.insertBefore(m,cur);
   if(m.nodeName===c.nodeName)morph(m,c,ins);else{m.replaceWith(c);ins.push(c)}continue}
  if(!k&&cur&&!keyOf(cur)&&cur.nodeType===c.nodeType&&cur.nodeName===c.nodeName){const m=cur;cur=cur.nextSibling;morph(m,c,ins);continue}
  o.insertBefore(c,cur);if(c.nodeType===1){ins.push(c);const l=c.querySelectorAll('*');if(l.length<240){c.__h=c.outerHTML;l.forEach(e=>{e.__h=e.outerHTML})}}}
 while(cur){const x=cur.nextSibling;const k=keyOf(cur);if(!k||old.has(k)){cur.remove()}cur=x}
 old.forEach(x=>x.remove());o.__h=h}
const an=(el,kf,o)=>{if(el&&el.animate&&!RM()){try{return el.animate(kf,{easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards',...o})}catch(_){}}};
const up=(el,y,d,delay)=>an(el,[{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],{duration:d||320,delay:delay||0});
/* a reação pousa com uma mola curta, saindo do canto do balão */
const MOLA=[{transform:'translateY(7px) scale(.2)',opacity:0,offset:0},{transform:'translateY(-2px) scale(1.18)',opacity:1,offset:.42},{transform:'translateY(.5px) scale(.94)',offset:.66},{transform:'translateY(0) scale(1.03)',offset:.84},{transform:'none',offset:1}];
function nasce(el){const c=el.classList;if(!c)return;
 if(c.contains('cm2')){if(!c.contains('in'))up(el,8,260);return}
 if(c.contains('msg')){up(el,8,260);return}
 if(c.contains('rv-rx')){an(el,MOLA,{duration:460,easing:'ease-out'});return}
 if(c.contains('rv-t')){an(el,[{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240});return}
 if(c.contains('rv-ln')||c.contains('rv-pe')||c.contains('ix-acts')&&!c.contains('rv-ult')||el.closest('.rv-pe'))return;
 if(c.contains('ix-u')||c.contains('ix-a')||c.contains('ix-day')){an(el,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320});el.querySelectorAll('.cj-ch b').forEach((b,i)=>an(b,[{transform:'scaleX(0)'},{transform:'none'}],{duration:620,delay:160+i*70}))}
 else if(c.contains('ix-fsheet')||c.contains('ix-panel')&&!c.contains('sheet'))an(el,[{opacity:0,transform:'translateX(28px)'},{opacity:1,transform:'none'}],{duration:300});
 else if(c.contains('sheet'))an(el,[{transform:'translateY(100%)'},{transform:'none'}],{duration:340,easing:'cubic-bezier(.32,.72,0,1)'});
 else if(c.contains('ix-dim'))an(el,[{opacity:0},{opacity:1}],{duration:200});
 else if(c.contains('cj-rail')||c.contains('ix-main')||c.contains('ix-side'))an(el,[{opacity:0},{opacity:1}],{duration:200});
 else if(el.localName==='ol'&&el.parentNode.classList.contains('ix-steps')){const h=el.offsetHeight;an(el,[{height:0,opacity:0,overflow:'hidden'},{height:h+'px',opacity:1,overflow:'hidden'}],{duration:260})}
 else if(c.contains('cj-un')||c.contains('cj-at')||c.contains('ix-send'))an(el,[{transform:'scale(.6)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.6},{transform:'none'}],{duration:300});
 else if(el.nodeType===1&&!el.closest('svg')&&el.localName!=='svg')up(el,6,220)}
/* a marca que desliza até o rosto escolhido */
function marca(x,jump){const r=x.querySelector('.cj-rail'),m=r&&r.querySelector('.cj-mark'),f=r&&r.querySelector('.cj-f.on');if(!m||!f)return;
 if(jump)m.style.transition='none';m.style.transform=`translate(${f.offsetLeft}px,${f.offsetTop}px)`;m.style.width=f.offsetWidth+'px';m.style.height=f.offsetHeight+'px';if(jump){void m.offsetWidth;m.style.transition=''}
 if(r.scrollWidth>r.clientWidth+1&&(f.offsetLeft<r.scrollLeft||f.offsetLeft+f.offsetWidth>r.scrollLeft+r.clientWidth))r.scrollTo({left:f.offsetLeft-24,behavior:jump||RM()?'auto':'smooth'});
 if(r.scrollHeight>r.clientHeight+1&&(f.offsetTop<r.scrollTop||f.offsetTop+f.offsetHeight>r.scrollTop+r.clientHeight))r.scrollTo({top:f.offsetTop-24,behavior:jump||RM()?'auto':'smooth'})}
function campo(){const d=rid()&&AG(rid())?B(rid()):null;if(!d)return;const t=$('ix-in');if(t&&t.value!==(d.draft||''))t.value=d.draft||'';const q=$('ix-q');if(q&&q.value!==(d.q||''))q.value=d.q||'';if(t)alto(t);const e=$('ix-ed');if(e)alto(e)}
/* medir o campo encolhe ele por um instante, a conversa cresce, e o navegador corta a rolagem de quem está no fim: guarda e devolve */
function alto(t){if(!t.scrollHeight)return;const s=$('ixs'),y=s?s.scrollTop:0,pe=s&&t.id!=='ix-ed'&&s.scrollHeight-y-s.clientHeight<4;t.style.height='auto';t.style.height=Math.min(t.id==='ix-ed'?320:180,t.scrollHeight)+'px';volta(s,pe?s.scrollHeight:y)}
function volta(s,y){if(s&&Math.abs(s.scrollTop-y)>.5){s.style.scrollBehavior='auto';s.scrollTop=y;s.style.scrollBehavior=''}}
function fim(smooth){const s=$('ixs');if(!s)return;s.style.scrollBehavior=smooth&&!RM()?'smooth':'auto';s.scrollTop=s.scrollHeight;if(!smooth)s.style.scrollBehavior=''}
/* ao abrir uma conversa: vai para a primeira pergunta que espera resposta; sem pergunta, para a última mensagem */
function abre(){const s=$('ixs');if(!s)return;fim();const q=s.querySelector('.cj-ask:not(.done),.rq:not(.rq-p,.rq-c)'),m=q&&q.closest('.ix-a');if(!m)return;const y=m.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-20;if(y<s.scrollTop){s.style.scrollBehavior='auto';s.scrollTop=y;s.style.scrollBehavior=''}}
/* o.end: desce até a última mensagem; o.novo: trocou de conversa ou de IAgente */
function paint(o){o=o||{};const x=$('ix');
 if(!x||!isIx(st.route)||st.pop||st.modal||st.drawer||st.palette||!AG(rid())){render();if(o.end)fim();return}
 const ps=$('pop');if(ps)ps.remove();
 const k0=x.dataset.k,ag0=x.dataset.ag,act=document.activeElement,had=x.contains(act)&&act!==document.body;
 const t=document.createElement('template');t.innerHTML=screen(rid());const n=t.content.firstElementChild,ins=[];
 const s0=$('ixs'),y0=s0?s0.scrollTop:0;morph(x,n,ins,true);x.style.setProperty('--cj',G(AG(rid())).c);
 endereco(rid());
 const novo=x.dataset.k!==k0,troca=x.dataset.ag!==ag0;
 if(window.a11yFix)a11yFix(x);fit();campo();marca(x);
 if(!novo&&s0&&s0===$('ixs'))volta(s0,y0);
 if(novo){abre();const m=x.querySelector('.ix-thread,.ix-home');if(m)up(m,14,300);x.querySelectorAll('.cj-ch b').forEach((b,i)=>an(b,[{transform:'scaleX(0)'},{transform:'none'}],{duration:620,delay:160+i*70}));
  const pb=x.querySelector('.cj-pb');if(pb)up(pb,8,280,60);if(troca){const l=x.querySelector('.cj-list');if(l)an(l,[{opacity:0,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],{duration:260});an(x.querySelector('.cj-aps'),[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:260,delay:80})}
  ins.forEach(e=>{if(/\b(ix-fsheet|ix-panel|ix-dim)\b/.test(e.className))nasce(e)})}
 else{ins.forEach(nasce);if(o.end)fim(true)}
 if(had&&!document.contains(act)&&!mq('(pointer:coarse)')){const f=$('ix-ed')||$('ix-rn')||$('ix-in');if(f)f.focus({preventScroll:true})}
}
/* altura: ocupa a moldura inteira, sem a moldura rolar; no celular, desconta a barra de baixo */
function fit(){const f=document.querySelector('.frame'),x=$('ix');if(!f||!x||!isIx(st.route))return;let nb=0;
 if(MOB()){const n=document.querySelector('.bnav,.mnav,nav.bottom,#bnav');if(n)nb=n.getBoundingClientRect().height}
 const fr=f.getBoundingClientRect(),xt=x.getBoundingClientRect().top+f.scrollTop,cp=x.closest('.content'),pb=cp?parseFloat(getComputedStyle(cp).paddingBottom)||0:0,room=fr.top+f.clientTop+f.clientHeight-xt-pb;x.style.height=Math.max(320,Math.min(room,innerHeight-nb-xt-6))+'px'}
const r0=window.render;
let quieto=0;/* o Desfazer de Pra você pede para redesenhar tudo; aqui basta o que mudou, sem piscar os rostos */
window.render=render=function(){if(quieto&&$('ix')&&isIx(st.route))return;
 const x=$('ix'),sv=x&&{k:x.dataset.k,s:['ixs'].map(i=>{const e=$(i);return e?[e.scrollTop,e.scrollHeight-e.scrollTop-e.clientHeight<4]:null})[0],l:['.cj-list','.cj-pb','.cj-rail','.ix-doc'].map(q=>{const e=x.querySelector(q);return e?[e.scrollTop,e.scrollLeft]:null}),f:document.activeElement&&x.contains(document.activeElement)?document.activeElement.id:''};
 if(!isIx(st.route)&&!st.loading)S().from=st.route;
 /* o endereço de um IAgente de outro escritório abre o escritório dele */
 else if(isIx(st.route)&&!st.loading&&!AG(rid())){const id=rid(),o=st.offices.find(q=>q.agents.some(a=>a.id===id));if(o){st.office=o.id;st.chat.agent='iara';setTimeout(()=>toast(`${AG(id)?AG(id).name:''} trabalha no escritório ${o.name}. Abrimos ele para você.`),0)}}
 const out=r0.apply(this,arguments),on=isIx(st.route);document.body.classList.toggle('ix-on',on);const y=on&&$('ix');if(!y)return out;
 fit();campo();marca(y,true);
 if(sv&&sv.k===y.dataset.k){const s=$('ixs');if(s&&sv.s){s.style.scrollBehavior='auto';s.scrollTop=sv.s[0];s.style.scrollBehavior=''}['.cj-list','.cj-pb','.cj-rail','.ix-doc'].forEach((q,i)=>{const e=y.querySelector(q);if(e&&sv.l[i]){e.scrollTop=sv.l[i][0];e.scrollLeft=sv.l[i][1]}});
  if(sv.f&&!st.pop&&!st.modal&&!st.drawer&&!st.palette){const f=$(sv.f);if(f&&document.activeElement!==f)f.focus({preventScroll:true})}}
 else{abre();if(!sv){const th=y.querySelector('.ix-thread,.ix-home,.cj-nf');if(th)up(th,16,360);y.querySelectorAll('.cj-f').forEach((e,i)=>an(e,[{opacity:0,transform:MOB()?'translateY(10px)':'translateX(-12px)'},{opacity:1,transform:'none'}],{duration:320,delay:i*34}));const pn=y.querySelector('.cj-pb');if(pn)up(pn,12,360,80);y.querySelectorAll('.cj-ch b').forEach((b,i)=>an(b,[{transform:'scaleX(0)'},{transform:'none'}],{duration:620,delay:240+i*70}))}}
 return out};
let rz=0;addEventListener('resize',()=>{if(!isIx(st.route))return;fit();cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{if($('ix')&&!st.pop&&!st.modal&&!st.drawer&&!st.palette&&!d0().rec)paint();const x=$('ix');if(x)marca(x,true)})});
const d0=()=>AG(rid())?B(rid()):{};

/* ---------- conversar ---------- */
const T={};let tn=0;
function responde(id,texto,extra){const a=AG(id),g=G(a),x=extra||{},t=(texto||'').trim();
 const cur=x.lista||[],ult=cur.slice().reverse().find(m=>m.who==='ag')||{},l=x.lido||RVISTO.le(t,{id,ult}),aberta=ult.ask&&askState(ult.ask)===null||ult.qr&&ult.qa==null;
 /* resposta escrita a uma pergunta aberta: quem perguntou ouve, mas nada é feito sem um sim num botão. Cuidado com a pessoa vem antes */
 if(window.RQ&&t&&!(l&&l.care)){const q=RQ.ouve(id,t);if(q)return q}
 if(x.att&&x.att.length&&!t){const n=x.att.length;return {t:n>1?`Recebi os ${n} arquivos. O que você quer que eu faça com eles?`:`Recebi “${x.att[0].n}”. O que você quer que eu faça com ele?`}}
 if(l&&aberta&&/^(ok|sim|nao)$/.test(l.tipo))return {t:'Para eu seguir, escolha uma das opções aqui em cima.',papo:1};
 /* decisões abertas em botões: um sim, um ok ou um aprovado por escrito não decide nenhuma */
 if((l&&/^(ok|sim)$/.test(l.tipo)||/^(pode )?(aprov|recus)[a-z]{1,5}( tud[oa]| todas?| todos?)?[.!]*$/i.test(t))&&(ult.lote||ult.pv1)&&window.PV&&PV.items().length)return {t:'Para não aprovar nada sem querer, toque na resposta de cada uma aqui em cima.',papo:1};
 /* montando um processo por escrito: o que a pessoa escreve é parte do processo */
 if(a.id==='iara'&&st.prAsk&&st.prAsk.of===O().id&&!(l&&l.care))return resI(iaraReply(t,null));
 /* a Iara acabou de perguntar algo do trabalho: a resposta da pessoa vai primeiro para quem perguntou */
 if(l&&l.t&&!l.so&&!l.tel&&!l.serio&&a.id==='iara'&&/\?\s*$/.test(ult.t||'')&&!ult.papo&&!ult.link){const r=iaraReply(t,null);if(!/protótipo eu respondo só/.test(r.t))return resI(r)}
 if(l&&l.t)return {t:l.t,papo:1,so:l.so,rx:l.rx,tel:l.tel,care:l.care,serio:l.serio||l.care||/^(cuidado|luto|desabafo|reclamacao)$/.test(l.tipo)?1:0};
 if(l&&l.ola)return {t:`Oi, ${euNome().split(' ')[0]}! ${/tudo (bem|bom|certo|joia)|como (voce )?(vai|esta)/.test(RVISTO.canon(t))?'Tudo certo por aqui. ':''}${a.id==='iara'?'Por onde a gente começa?':g.faz}`,sug:1,papo:1};
 if(l&&l.sim)return ult.link?{t:'Vamos lá. É só tocar aqui:',link:ult.link,papo:1}:ult.draft&&!ult.draft.done?{t:'A mensagem está pronta aqui em cima. Ela só sai quando você tocar em enviar.',papo:1}:ult.papo?{t:'Pode falar, estou lendo.',papo:1}:{t:'Certo. Por onde você quer começar?',sug:1,papo:1};
 const cor=o=>{if(l&&l.rx&&!o.rx)o.rx=l.rx;return o},nada=()=>cor(l&&l.ruim?{...RVISTO.ruim(id),serio:1}:l&&l.solto?{t:RVISTO.solto(id),papo:1}:{t:`Isso eu ainda não faço neste protótipo. ${a.id==='iara'?'Estes pedidos':'Estes aqui'} funcionam:`,sug:1,papo:1});
 if(a.id==='iara'){const r=iaraReply(t,null);return /protótipo eu respondo só/.test(r.t)?nada():cor(resI(r))}
 for(const [re,r] of g.R)if(re.test(t)){{const e=typeof r==='function'?r():r;if(e.erro&&a.status==='erro')return {t:e.erro,card:'fix'}}const o={...clone(typeof r==='function'?r():r)};delete o.erro;return cor(o)}
 if(/fazendo|trabalhando|andamento/i.test(t)){const n=agora(a,{...B(id),cur:'agora',busy:null});return {t:`${n.t}: ${n.s}.`,steps:[['Olhei as minhas tarefas','']]}}
 return nada()}
/* o que a Iara respondeu; "Fiz 1 passo" só aparece quando ela olhou ou mudou alguma coisa de verdade */
function resI(r){const o={t:r.t};if(r.id)o.id=r.id;['link','team','change','proposal','qr','lote','pv1','pr','sug','qd'].forEach(k=>{if(r[k])o[k]=r[k]});if(r.link||r.team||r.change||r.proposal||r.lote||r.pv1||r.pr)o.steps=[['Olhei o que está aberto no escritório',`${O().agents.length} IAgentes`]];else o.papo=1;return o}
/* faz a pessoa trabalhar um pouco e responder; serve para mensagens, decisões e consertos */
function trabalha(id,cur,r,o){o=o||{};const d=B(id),list=ms(id,cur),k='t'+(++tn),a=AG(id),of=O().id,ap=r.app&&apps(id).find(x=>x.id===r.app);
 const m0=o.m,t0=m0?(r.rx?1350:950):0,papo=r.papo||!r.steps;
 d.busy={id:cur,step:m0?-1:0,k,at:o.at,m:m0&&m0.k,papo:!o.at&&papo?1:0,L:o.live||(papo&&!ap)&&['Pensando na resposta','Escrevendo a resposta']||['Lendo a sua mensagem',ap?`Abrindo ${ap.n}`:id==='iara'?'Olhando o escritório':r.steps&&r.steps.length>1?'Procurando a resposta':'Pensando na resposta','Escrevendo a resposta']};
 const v=RM()?.4:1,vis=()=>O().id===of&&rid()===id,draw=e=>{if(vis())paint({end:e&&!o.at});else if(isIx(st.route)&&O().id===of)paint();else if(st.chat.open&&O().id===of&&st.chat.agent===id&&cur==='agora')chatPatch()};
 const bot=()=>{const s=$('ixs');return !s||s.scrollHeight-s.scrollTop-s.clientHeight<160};
 T[k]=[setTimeout(()=>{if(d.busy&&d.busy.k===k){d.busy.step=1;draw(bot())}},(t0+650)*v),setTimeout(()=>{if(d.busy&&d.busy.k===k&&d.busy.L.length>2){d.busy.step=2;draw(bot())}},(t0+1450)*v),...(m0?[setTimeout(()=>{if(d.busy&&d.busy.k===k&&d.busy.step<0){d.busy.step=0;draw(bot())}},t0*v)]:[]),setTimeout(()=>{if(!d.busy||d.busy.k!==k)return;const b=bot();
  {const nm={...r,who:'ag',tm:now(),...(o.re?{re:1}:{})};['rx','so','care','serio'].forEach(q=>delete nm[q]);const ix=o.at?list.findIndex(x=>x.k===o.at):-1;ix<0?list.push(nm):list.splice(ix+1,0,nm);uid(nm);if(o.mine)o.mine.push(nm.k)}d.busy=null;delete T[k];
  const p=d.pan[cur]||(d.pan[cur]={});p.done=p.done||[];const dn=o.dn||(o.re&&!papo?['message-circle','Respondeu você']:null);if(dn&&!p.done.some(x=>x[1]===dn[1]))p.done.push(dn);
  if(r.file&&!(p.files||[]).some(f=>f[0]===r.file[0]))p.files=[...(p.files||[]),r.file];
  if(o.fim)o.fim();if(!vis()&&O().id===of){if(id==='iara')st.iaraUnread=(st.iaraUnread||0)+1;else a.unread=(a.unread||0)+1}
  draw(b);if(vis()){const f=document.querySelector('.cj-who iagente-vivo');if(f&&f.gesto&&!r.serio)f.gesto('sorriso',1100)}
  const nx=d.queue.shift();if(nx)setTimeout(()=>{if(O().id===of)manda(id,cur,nx)},420*v)},(t0+(papo?1100+Math.min(1100,(r.t||'').length*9):2300+Math.min(700,(r.t||'').length*3)))*v)];
 draw(true)}
function manda(id,cur,x){const d=B(id),list=ms(id,cur),t=(x.t||'').trim();
 if(cur!=='agora'&&!d.list.some(c=>c.id===cur))d.list.splice(1,0,{id:cur,t:t?(t.length>42?t.slice(0,40).trim()+'…':t):(x.att||[{n:'Áudio'}])[0].n,g:'Hoje',h:now()});
 const m={who:'me',t,tm:now()};if(x.att&&x.att.length)m.att=x.att;if(x.au)m.au=x.au;list.push(m);delete d.mh;
 uid(m);const antes=list.filter(q=>q.who==='me'),ult=list.slice().reverse().find(q=>q.who==='ag')||{},l=x.au||x.att&&!t?null:RVISTO.le(t,{id,ult,antes:antes.slice(0,-1),care:d.care&&d.care.n>0?d.care.c:0});
 if(d.care&&d.care.n>0)d.care.n--;if(l&&l.care)d.care={c:l.care,n:3};
 const r=responde(id,t,{...x,lista:list.slice(0,-1),lido:l||undefined}),a=AG(id),of=O().id,v=RM()?.4:1,aqui=()=>O().id===of&&rid()===id&&d.cur===cur,pinta=()=>{if(aqui())paint();else if(st.chat.open&&O().id===of&&st.chat.agent===id&&cur==='agora')chatPatch()};
 /* enviada → visto → a reação pousa → pensando → escrevendo. Cada passo troca no mesmo lugar */
 FS[m.k]=setTimeout(()=>{delete FS[m.k];m.vs=now();RVISTO.diz(`${a.name} viu a sua mensagem`);pinta()},480*v);
 if(r.rx)setTimeout(()=>{m.rx={...(m.rx||{}),ag:r.rx};RVISTO.diz(`${a.name} reagiu com ${RVISTO.nome(r.rx)}`);RVISTO.toca();pinta();if(!r.serio&&aqui()){const f=document.querySelector('.cj-who iagente-vivo');if(f&&f.gesto)f.gesto('sorriso',900)}},900*v);
 if(r.so){paint({end:1});return}
 trabalha(id,cur,r,{re:1,m})}
/* a pessoa reagiu a uma mensagem do IAgente: ele percebe quando faz sentido. Um joinha nunca aprova nem envia nada */
const PB={};
function percebe(id,cur,m,e){clearTimeout(PB[m.k]);const list=ms(id,cur),d=B(id),fim_=list[list.length-1]===m,f=document.querySelector('.cj-who iagente-vivo');
 if(e==='👎'){m.fb=0;delete m.why}else if(m.fb===0&&!m.why)delete m.fb;
 if(!e||m.who!=='ag'||!/^(👎|😢|😭|😡|😠|💔)$/.test(e)&&f&&f.gesto&&f.gesto('sorriso',900))return;
 if(!fim_||d.busy||m.ask||m.card||m.draft)return;
 const sim=/^(👍|❤️|👌|✅|🙌|🎉)$/.test(e)&&/\?/.test(m.t2||m.t||'')&&m.link,mal=/^(😢|😭|😡|😠|💔)$/.test(e);if(!sim&&!mal)return;
 const of=O().id;PB[m.k]=setTimeout(()=>{if(O().id!==of||d.busy||!m.rx||m.rx.me!==e||list[list.length-1]!==m)return;trabalha(id,cur,sim?{t:'Vamos lá. É só tocar aqui:',link:m.link,papo:1}:{t:'Não era o que você esperava? Me conta o que mudar.',papo:1,serio:1})},1200)}
function enviar(txt,extra){const id=rid(),d=B(id),t=(txt==null?d.draft:txt||'').trim(),x={t,...(extra||{})};
 if(txt==null||extra){if(d.att.length&&!(extra&&extra.au))x.att=d.att}
 if(!x.t&&!(x.att&&x.att.length)){const c=document.querySelector('.ix-cmp');an(c,[{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:220});$('ix-in')&&$('ix-in').focus({preventScroll:true});return}
 if(txt==null){d.draft='';d.att=[]}
 if(d.busy){d.queue.push(x);paint();return}
 manda(id,d.cur,x)}
const para=id=>{const d=B(id);if(d.busy){(T[d.busy.k]||[]).forEach(clearTimeout);delete T[d.busy.k];d.busy=null}d.queue=[]};
/* desfazer: volta o estado e desenha sem piscar */
const undo=(t,f)=>{const g=()=>{f();if(isIx(st.route))paint();else if(st.chat.open)chatPatch();else render()};g.soft=true;toast(t,g)};

/* ---------- ir de um para outro ---------- */
function vai(id,conv,draft){const s=S(),d=AG(id)?B(id):null;if(d){if(conv)d.cur=conv;if(draft)d.draft=draft;d.file=null;d.ren=null;delete d.mh}s.view='conv';s.side=false;s.over=false;recPara();
 if($('ix')&&isIx(st.route)&&d&&!st.pop&&!st.modal&&!st.drawer&&!st.palette){visto(id);if(rid()!==id){st.route=rota(id);try{history.pushState(null,'','#'+st.route)}catch(_){location.hash=st.route}}paint()}
 else{st.pop=null;st.modal=null;st.drawer=null;st.palette=false;go(rota(id))}
 if(!mq('(pointer:coarse)'))focusSoon('#ix-in',true)}
window.chatCheio=vai;

/* ---------- gravação de áudio (simulada, sem ligar o microfone) ---------- */
let recTm=0;
function recPara(){clearInterval(recTm);recTm=0;Object.values(S().o).forEach(d=>{d.rec=null})}

/* ---------- arquivos da pessoa ---------- */
const kb=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
function anexa(files){const d=d0();if(!d.att)return;[...files].slice(0,6).forEach((f,i)=>{let n=f.name||'Imagem colada.png';if(d.att.some(x=>x.n===n))n=n.replace(/(\.\w+)?$/,` ${d.att.length+1+i}$1`);const k=/^image\//.test(f.type)?'img':kindOf(n);let u='';if(k==='img')try{u=URL.createObjectURL(f)}catch(_){}d.att.push({n,k,sz:kb(f.size||0),u})});paint();const t=$('ix-in');if(t&&!mq('(pointer:coarse)'))t.focus({preventScroll:true})}
const fi=document.createElement('input');fi.type='file';fi.multiple=true;fi.id='ix-fi';fi.hidden=true;fi.setAttribute('aria-hidden','true');fi.tabIndex=-1;document.body.appendChild(fi);
fi.addEventListener('change',()=>{if(fi.files.length)anexa(fi.files);fi.value=''});
const zona=e=>isIx(st.route)&&e.target.closest&&e.target.closest('#ix')&&e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files');let dt=0;
document.addEventListener('dragover',e=>{if(!zona(e))return;e.preventDefault();$('ix').classList.add('drag');clearTimeout(dt);dt=setTimeout(()=>{const x=$('ix');if(x)x.classList.remove('drag')},220)});
document.addEventListener('drop',e=>{if(!zona(e))return;e.preventDefault();$('ix').classList.remove('drag');anexa(e.dataTransfer.files)});
document.addEventListener('paste',e=>{if(e.target.id==='ix-in'&&e.clipboardData&&e.clipboardData.files&&e.clipboardData.files.length){e.preventDefault();anexa(e.clipboardData.files)}});
/* baixar: a planilha sai como .csv e o documento como .pdf, feitos aqui mesmo */
function pdf(f,n){const W=s=>String(s).replace(/[\u2013\u2014]/g,'-').replace(/[^\x20-\xff]/g,'').replace(/([\\()])/g,'\\$1'),L=[];let y=780;const tx=(s,x,z,b)=>L.push(`BT /F${b?2:1} ${z} Tf ${x} ${y} Td (${W(s)}) Tj ET`);
 tx(f.h,50,20,1);y-=22;tx(f.s(),50,10);y-=34;const w=[230,150,120];const row=(r,b)=>{let x=50;r.forEach((c,i)=>{tx(c,x,11,b);x+=w[i]||120});y-=8;L.push(`0.85 G 50 ${y} m 545 ${y} l S`);y-=18};row(f.c,1);f.r.forEach(r=>row(r));if(f.n){y-=8;tx(f.n,50,11)}
 const s=L.join('\n'),ob=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R/F2 6 0 R>>>>>>',`<</Length ${s.length}>>stream\n${s}\nendstream`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'];
 let o='%PDF-1.4\n';const at=[];ob.forEach((b,i)=>{at.push(o.length);o+=`${i+1} 0 obj${b}endobj\n`});const xr=o.length;o+=`xref\n0 7\n0000000000 65535 f \n${at.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size 7/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
 return new Blob([Uint8Array.from(o,c=>c.charCodeAt(0))],{type:'application/pdf'})}
function baixa(){const [n,k,u]=d0().file,f=arq(n);let url=u,nome=n;if(f){const csv=k!=='pdf',q=x=>`"${String(x).replace(/"/g,'""')}"`;nome=csv?n.replace(/\.\w+$/,'.csv'):n;url=URL.createObjectURL(csv?new Blob(['\ufeff'+[f.c,...f.r].map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}):pdf(f,n));setTimeout(()=>URL.revokeObjectURL(url),4000)}
 if(!url)return;const l=document.createElement('a');l.href=url;l.download=nome;document.body.appendChild(l);l.click();l.remove();toast(`${nome} baixado`)}

/* ---------- menus ---------- */
POPS['ix-more']=p=>{const a=AG(p.id);if(!a)return '';if(a.id==='iara')return `<button class="pi" data-act="ix-new">${ic('square-pen')}Nova conversa</button><button class="pi" data-act="ag-call" data-id="iara">${ic('phone')}Ligar para a Iara</button><hr><button class="pi" data-act="ix-exit">${ic('minimize-2')}Voltar ao tamanho menor</button>`;
 const crm=window.CRM_PIPE&&CRM_PIPE.has(a.id);return `<a class="pi" href="#agente-${a.id}" data-act="closepop">${ic('settings')}Configurar ${art(a)} ${E(a.name)}</a><button class="pi" data-act="ix-client">${ic('user-round')}<span>Testar conversa<span class="sub">Fale com ${ele(a)} como se fosse um cliente</span></span></button><button class="pi" data-act="ag-call" data-id="${a.id}">${ic('phone')}Ligar para ${art(a)} ${E(a.name)}</button>${crm?`<button class="pi" data-act="crm-side" data-id="${a.id}">${ic('kanban')}<span>CRM ${a.pron==='ela'?'da':'do'} ${E(a.name)}<span class="sub">${E(CRM_PIPE.name(a.id))} · ${CRM_PIPE.count(a.id)} leads</span></span></button>`:''}<hr><button class="pi" data-act="ix-exit">${ic('minimize-2')}Voltar ao tamanho menor</button>`};
POPS['ix-conv']=p=>{const c=d0().list.find(x=>x.id===p.id);if(!c)return '';return `<button class="pi" data-act="ix-pin" data-id="${c.id}">${ic(c.pin?'pin-off':'pin')}${c.pin?'Tirar das fixadas':'Fixar no topo'}</button><button class="pi" data-act="ix-ren" data-id="${c.id}">${ic('pencil')}Mudar o nome</button><hr><button class="pi danger" data-act="ix-del" data-id="${c.id}">${ic('trash-2')}Apagar conversa</button>`};
POPS['ix-add']=()=>{const l=seedPage('lib','biblioteca');return `<button class="pi" data-act="ix-pick">${ic('paperclip')}<span>Do seu aparelho<span class="sub">Ou arraste o arquivo para a conversa</span></span></button>${l&&l.files.length?`<button class="pi" data-act="ix-lib">${ic('folder')}<span>Da Biblioteca<span class="sub">${l.files.length} arquivos do escritório</span></span></button>`:''}`};
const LK={pdf:'pdf',planilha:'xls',doc:'doc',imagem:'img',audio:'aud'};
DRAWERS['ix-lib']=()=>{const l=seedPage('lib','biblioteca'),d=d0();return {t:'Anexar da Biblioteca',icon:'folder',b:`<div class="cj-lib">${l.files.map((f,i)=>{const on=(d.att||[]).some(x=>x.n===f.n);return `<button type="button" class="cj-ob ${on?'on':''}" aria-pressed="${on}" data-act="ix-libadd" data-i="${i}">${ic({pdf:'file-text',xls:'file-spreadsheet',img:'image',aud:'file-audio'}[LK[f.k]]||'file-text','s')}<span><b>${E(f.n)}</b><small>${E(f.f)} · ${E(f.sz)}</small></span>${ic(on?'check':'plus','s')}</button>`}).join('')}</div>`,f:`<button class="btn p" data-act="closedrawer">Pronto</button>`}};
/* o aplicativo, com a tela dele de verdade */
DRAWERS['ix-app']=q=>{const a=AG(rid())||IARA,p=apps(a.id).find(x=>x.id===q.id);if(!p)return null;let pv='';try{const t=document.createElement('template');t.innerHTML=PAGES['app-'](p.id);const e=t.content.querySelector('.ap-pv.l,.ap-pv');if(e)pv=e.outerHTML}catch(_){}
 return {t:p.n,icon:p.i,b:`<div class="cj-apd" style="--ac:${p.col}"><div class="cj-apv">${pv}</div><p>${E(p.d)}</p><div class="cj-apw">${face(a,36)}<span><b>${E(a.name)} usa este aplicativo</b><small>${E(p.live)}</small></span></div></div>`,f:`<button class="btn g" data-act="ix-appchg" data-id="${p.id}">${ic('sparkles','s')}Pedir mudança à Iara</button><a class="btn p" href="#app-${p.id}" data-act="ix-link" data-r="app-${p.id}">Abrir em Apps${ic('arrow-right','s')}</a>`}};

/* responder um cartão não mexe na rolagem: a resposta entra logo abaixo dele, e a tela fica exatamente onde estava */
const parada=d=>{const s=$('ixs');if(s)d.mh=Math.ceil(s.scrollTop+s.clientHeight)};
const cartao=(el,l)=>{const h=el&&el.closest&&el.closest('.ix-a'),k=h?h.dataset.key.split(':').pop():'';return l.some(m=>m.k===k)?k:undefined};
const tira=(l,mine)=>{for(let i=l.length-1;i>=0;i--)if(mine.includes(l[i].k))l.splice(i,1)};
/* ---------- ações ---------- */
const M=el=>ms(rid(),d0().cur)[+el.dataset.i];
Object.assign(A,{
 'chat-full'(){const id=st.chat.agent||'iara',dr=st.chat.draft;st.chat.draft='';window.__semMoldura=1;setTimeout(()=>{window.__semMoldura=0},800);vai(id,'agora',dr)},
 'cj-go'(el,e){if(e&&(e.metaKey||e.ctrlKey||e.shiftKey))return;e&&e.preventDefault();if(el.dataset.id===rid()&&!MOB())return;vai(el.dataset.id)},
 'ix-exit'(){recPara();const id=rid(),d=B(id),s=S();s.over=false;st.pop=null;st.chat.open=true;st.chat.agent=id;st.chat.tab='atual';st.chat.draft=d.draft||'';d.draft='';d.file=null;go(s.from&&!isIx(s.from)?s.from:'inicio');/* o foco volta para o botão de tela cheia da conversa pequena */const vf=n=>{const b=document.querySelector('.cbp [data-act="chat-full"]');if(b&&b.getClientRects().length)b.focus({preventScroll:true});else if(n)setTimeout(vf,120,n-1)};setTimeout(vf,60,4)},
 'ix-open'(el){const d=d0(),s=S();if(d.cur===el.dataset.id&&!MOB()&&!s.side)return;recPara();d.cur=el.dataset.id;delete d.mh;s.view='conv';s.side=false;d.file=null;paint()},
 'ix-new'(){const d=d0(),s=S();recPara();const had=st.pop;st.pop=null;d.cur='n'+Date.now();delete d.mh;s.view='conv';s.side=false;d.file=null;d.q='';had?render():paint();focusSoon('#ix-in')},
 'ix-list'(){const s=S();if(MOB())s.view='list';else s.side=!s.side;paint()},
 'ix-panel'(){const s=S();if(MOB())s.view=s.view==='panel'?'conv':'panel';else if(MID())s.over=!s.over;else s.panel=!s.panel;d0().file=null;paint()},
 'ix-steps'(el){const d=d0(),k=el.dataset.k;d.open[k]=!d.open[k];paint()},
 'ix-file'(el){const n=el.dataset.n,l=st.m[O().id+':lib'];d0().file=[n,el.dataset.k,el.dataset.u||'',!!(l&&l.files.some(f=>f.n===n))];const s=S();s.over=false;if(MOB())s.view='conv';paint()},
 'ix-fclose'(){d0().file=null;paint()},
 'ix-dl'(){baixa()},
 'ix-sug'(el){enviar(el.dataset.t)},
 'ix-copy'(el){const m=M(el),t=[m.t,m.t2,...(m.list||[]),m.draft&&m.draft.t].filter(Boolean).join('\n'),ok=()=>{m.cp=1;paint();setTimeout(()=>{delete m.cp;if(isIx(st.route)&&!st.pop&&!st.drawer&&!st.modal)paint()},1600)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>toast('O navegador não deixou copiar'));else toast('O navegador não deixou copiar')},
 'ix-again'(el){const d=d0();d.draft=M(el).t;paint();focusSoon('#ix-in',true)},
 'ix-fb'(el){const m=M(el),v=+el.dataset.v;if(m.fb===v)delete m.fb;else m.fb=v;delete m.why;paint();const b=document.querySelector(`[data-act="ix-fb"][data-i="${el.dataset.i}"][data-v="${v}"] svg`);if(m.fb===v)an(b,[{transform:'none'},{transform:`scale(1.35) rotate(${v?-12:12}deg)`},{transform:'none'}],{duration:360})},
 'ix-why'(el){M(el).why=el.dataset.v;paint()},
 'ix-redo'(el){const id=rid(),d=d0(),l=ms(id,d.cur),i=+el.dataset.i;if(d.busy)return;const q=l.slice(0,i).reverse().find(m=>m.who==='me');if(!q)return;l.splice(i,1);const rr=responde(id,q.t,{...q,lista:l.slice(0,l.indexOf(q))});if(rr.so)rr.so=0;trabalha(id,d.cur,rr,{re:1})},
 'ix-edit'(el){const l=ms(rid(),d0().cur);l.forEach(m=>{if(m.draft)delete m.draft.ed});M(el).draft.ed=M(el).draft.t;paint();focusSoon('#ix-ed',true)},
 'ix-edx'(el){delete M(el).draft.ed;paint()},
 'ix-eds'(el){const r=M(el).draft,t=(r.ed||'').trim();if(t&&t!==r.t){r.t=t;r.mod=1}delete r.ed;paint()},
 'ix-senddraft'(el){const d=d0(),m=M(el),r=m.draft,p=d.pan[d.cur]||(d.pan[d.cur]={}),dn=['send',`Mensagem para ${r.to}`];r.done=now();p.done=[...(p.done||[]),dn];paint();undo(`${r.ok||`Enviada para ${r.to}`}. No protótipo, nada sai de verdade.`,()=>{delete r.done;p.done=p.done.filter(x=>x!==dn&&x[1]!==dn[1])})},
 'ix-link'(el,e){e&&e.preventDefault();const r=el.dataset.r;st.pop=null;st.drawer=null;if(isIx(r)){vai(r==='iara'?'iara':r.slice(5));return}st.chat.agent=rid()||'iara';go(r)},
 'ix-ask'(el){const k=el.dataset.k,i=+el.dataset.i,df=CHAT_ASKS[k],id=df.a,a=AG(id),d=B(id),bal=!isIx(st.route),cur=bal?'agora':d.cur,l=ms(id,cur),v=askSt(),wait=df.keep&&i===1;if(d.busy){toast(`${a.name} ainda está respondendo. Já já termina.`);return}
  if(!can('responder')){toast('Leitores só veem. Peça a um admin para mudar seu papel.');return}
  const mine=[];let at=bal?el.dataset.m:cartao(el,l),rs=null;parada(d);
  if(wait){rs=PV.answerNeed(df.pv.slice(2),'later');const m={who:'me',t:df.o[i][0],tm:now()},ix=l.findIndex(x=>x.k===at);uid(m);mine.push(m.k);ix<0?l.push(m):l.splice(ix+1,0,m);at=m.k}
  else{v[k]=i;v.mk=v.mk||{};v.mk[k]=mine;if(!decide(df.pv,df.k[i],df.o[i][0])){delete v[k];paint();return}}
  const fez=i===0||!df.yn;
  trabalha(id,cur,{t:df.d[i],...(fez?{steps:df.st.map(x=>[x,'']),secs:3}:{})},{live:['Anotando a sua resposta',fez?df.st[0]:'Guardando para depois','Escrevendo a resposta'],dn:fez?df.dn:null,at,mine});
  /* o Desfazer da resposta é o de Pra você; o de esperar é daqui */
  if(wait)undo(`${a.name} vai esperar`,()=>{para(id);tira(l,mine);if(rs)rs.u()})},
 'ix-pv'(){go('pra-voce')},
 'ix-pvo'(el,e){e&&e.preventDefault();const x=pvs().find(q=>q.id===el.dataset.id);if(x)PV.openSrc(x)},
 'ix-fix'(el){const bal=!isIx(st.route),id=bal?st.chat.agent:rid(),a=AG(id),d=B(id),cur=bal?'agora':d.cur,mine=[],at=bal?el.dataset.m:cartao(el,ms(id,cur)),paint=bal?chatPatch:window.CHATV.paint;if(d.fix||d.busy)return;d.fix=1;parada(d);paint();
  setTimeout(()=>{d.fix=0;if(a.status!=='erro'){paint();return}const c=crmDe(a),v=askSt(),x=pvDe(id).find(q=>q.kind==='falha');v.fix=id;v.mk=v.mk||{};v.mk.fix=mine;if(c)c.ok=true;
   if(x)decide(x.id,'acesso');else{a.status='noar';undo('Acesso ao CRM liberado',()=>{if(c)c.ok=false;a.status='erro'})}
   trabalha(id,cur,clone(G(a).FIX()),{live:['Abrindo o CRM','Lendo os contatos do mês','Montando o gráfico'],dn:['contact','CRM liberado'],at,mine})},RM()?300:1300)},
 'ix-npausa'(el){const bal=!isIx(st.route),id=bal?st.chat.agent:rid(),a=AG(id),d=B(id),cur=bal?'agora':d.cur,l=ms(id,cur),x=pvDe(id).find(q=>q.kind==='falha'),mine=[],at=bal?el.dataset.m:cartao(el,l);if(!x||d.busy)return;parada(d);PV.resolve(x.id,'pausar');
  trabalha(id,cur,{t:'Certo, pausei a rotina. O relatório não sai até você me dar o acesso.'},{live:['Pausando a rotina','Guardando o que já fiz','Escrevendo para você'],at,mine});undo('Rotina pausada',()=>{para(id);tira(l,mine);window.CHATV.desfaz(x.id)})},
 'ix-fica'(el){const bal=!isIx(st.route),id=bal?st.chat.agent:rid(),a=AG(id),d=B(id),cur=bal?'agora':d.cur,l=ms(id,cur),mine=[],at=bal?el.dataset.m:cartao(el,l),m=l.find(q=>q.k===at);if(!m||d.busy)return;parada(d);m.fica=1;trabalha(id,cur,{t:'Tudo bem, continuo pausado. Quando quiser, é só tocar em Reativar.'},{at,mine});undo(`${a.name} continua pausado`,()=>{para(id);tira(l,mine);delete m.fica})},
 'ix-volta'(el){const bal=!isIx(st.route),id=bal?st.chat.agent:rid(),a=AG(id),d=B(id),cur=bal?'agora':d.cur,l=ms(id,cur),mine=[],at=bal?el.dataset.m:cartao(el,l);if(d.busy)return;parada(d);a.status='noar';trabalha(id,cur,{t:'Voltei! Começo pela Vera Lúcia, que ainda não contou o que achou da cesta. Agora só pergunto 30 minutos depois da entrega.',steps:[['Olhei as entregas de hoje','3 clientes'],['Preparei as perguntas','30 minutos depois de cada entrega']],secs:4},{live:['Voltando ao trabalho','Olhando as entregas de hoje','Escrevendo para você'],dn:['play','Voltou ao ar'],at,mine});undo(`${a.name} voltou ao ar`,()=>{para(id);tira(l,mine);a.status='pausado'})},
 'ix-cfg'(el){const id=rid(),k=el.dataset.k;go('agente-'+id);setTimeout(()=>{try{A['ag-jump']({dataset:{to:'b-'+k}})}catch(_){}},90)},
 'ix-client'(){const id=rid();st.pop=null;go('agente-'+id);setTimeout(()=>A.test({dataset:{id}}),60)},
 'ix-ver'(){const s=S();if(MOB())s.view='conv';s.over=false;paint();const c=[...document.querySelectorAll('#ixs .cj-ask:not(.done)')][0];if(c){c.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'});an(c,[{boxShadow:'0 0 0 0 transparent'},{boxShadow:'0 0 0 4px color-mix(in srgb,var(--cj) 45%,transparent)'},{boxShadow:'0 0 0 0 transparent'}],{duration:1100,delay:250});const b=c.querySelector('button');if(b)b.focus({preventScroll:true})}},
 'ix-stop'(){const id=rid(),d=d0();para(id);ms(id,d.cur).push({who:'sys',t:'Você parou a resposta'});paint({end:1})},
 'ix-unq'(el){d0().queue.splice(+el.dataset.i,1);paint()},
 'ix-qx'(){d0().q='';paint();focusSoon('#ix-q')},
 'ix-pin'(el){const c=d0().list.find(x=>x.id===el.dataset.id);c.pin=!c.pin;st.pop=null;render();toast(c.pin?'Conversa fixada no topo':'Conversa tirada das fixadas')},
 'ix-ren'(el){d0().ren=el.dataset.id;st.pop=null;render();setTimeout(()=>{const i=$('ix-rn');if(i){i.focus();i.select()}},30)},
 'ix-del'(el){const d=d0(),i=d.list.findIndex(x=>x.id===el.dataset.id),c=d.list[i],was=d.cur;if(!c)return;d.list.splice(i,1);if(d.cur===c.id)d.cur='agora';st.pop=null;render();undo('Conversa apagada',()=>{d.list.splice(i,0,c);d.cur=was})},
 'ix-pick'(){st.pop=null;render();fi.click()},
 'ix-lib'(){openDrawer({k:'ix-lib'})},
 'ix-libadd'(el){const d=d0(),f=seedPage('lib','biblioteca').files[+el.dataset.i],i=d.att.findIndex(x=>x.n===f.n);i>=0?d.att.splice(i,1):d.att.push({n:f.n,k:LK[f.k]||'doc',sz:f.sz});render()},
 'ix-unatt'(el){d0().att.splice(+el.dataset.i,1);paint()},
 'ix-mic'(){const d=d0();d.rec=Date.now();clearInterval(recTm);recTm=setInterval(()=>{const t=$('ix-rt');if(t&&d.rec)t.textContent=recT(d.rec)},250);paint();const b=document.querySelector('[data-act=ix-recok]');if(b)b.focus({preventScroll:true})},
 'ix-recx'(){recPara();paint()},
 'ix-recok'(){const d=d0(),s=Math.max(2,Math.round((Date.now()-d.rec)/1000));recPara();enviar(G(AG(rid())).voz,{au:s});toast('Áudio de exemplo enviado. No protótipo, o microfone não liga.')},
 'ix-app'(el){openDrawer({k:'ix-app',id:el.dataset.id})},
 'ix-appchg'(el){const p=apps(rid()).find(x=>x.id===el.dataset.id);st.drawer=null;vai('iara','agora',`No aplicativo ${p?p.n:''}, quero `)}
});
FORMS['ix-send']=()=>enviar(null);
/* reagir a uma mensagem daqui usa o mesmo seletor de emojis do resto da plataforma */
const react0=A['chat-react'];A['chat-react']=function(el){const k=String(el.dataset.i||'');if(!/^ix:/.test(k))return react0.apply(this,arguments);const m=ms(rid(),d0().cur)[+k.slice(3)],e=el.dataset.e,p=st.pop;st.pop=null;if(m){emjUse(e);m.rx=m.rx||{};m.rx.me=m.rx.me===e?null:e;uid(m);RVISTO.toca();percebe(rid(),d0().cur,m,m.rx.me)}if(p){const x=$('pop');if(x)x.remove()}paint()};
document.addEventListener('input',e=>{const t=e.target,d=isIx(st.route)&&d0();if(!d||!d.list)return;
 if(t.id==='ix-in'){const v=!!(d.draft||'').trim();d.draft=t.value;alto(t);if(d.busy&&v!==!!t.value.trim())paint()}
 else if(t.id==='ix-q'){d.q=t.value;paint()}
 else if(t.id==='ix-ed'){const m=ms(rid(),d.cur)[+t.dataset.i];if(m&&m.draft)m.draft.ed=t.value;alto(t)}});
function nome(ok){const d=d0(),i=$('ix-rn');if(!d.ren)return;const c=d.list.find(x=>x.id===d.ren),v=i?i.value.trim():'';if(ok&&c&&v)c.t=v;d.ren=null;paint()}
document.addEventListener('focusout',e=>{if(e.target.id==='ix-rn'&&d0().ren&&document.contains(e.target))setTimeout(()=>nome(true),0)});
/* teclado: Enter envia, Shift Enter pula linha, Esc fecha o que estiver aberto e depois volta ao tamanho menor */
document.addEventListener('keydown',e=>{if(!isIx(st.route)||st.modal||st.drawer||st.palette||!AG(rid()))return;const t=e.target;
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){if(t.id==='ix-in'){if(mq('(pointer:coarse)'))return;e.preventDefault();enviar(null);return}if(t.id==='ix-rn'){e.preventDefault();e.stopPropagation();nome(true);return}if(t.id==='ix-ed'&&(e.ctrlKey||e.metaKey)){e.preventDefault();A['ix-eds'](t);return}}
 if((e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='ArrowLeft'||e.key==='ArrowRight')&&t.classList&&t.classList.contains('cj-f')){const L=[...document.querySelectorAll('.cj-f')],n=L[L.indexOf(t)+(/Down|Right/.test(e.key)?1:-1)];if(n){e.preventDefault();n.focus()}return}
 if(e.key!=='Escape'||st.pop)return;e.stopPropagation();const d=d0(),s=S();
 if(d.ren){nome(false);return}if(t.id==='ix-ed'){A['ix-edx'](t);return}if(d.rec){A['ix-recx']();return}if(t.id==='ix-q'&&d.q){A['ix-qx']();return}if(d.file){A['ix-fclose']();return}if(MOB()&&s.view==='panel'||s.over){A['ix-panel']();return}if(s.side){A['ix-list']();return}
 A['ix-exit']()},true);
/* toque longo no celular (ou toque duplo) e o botão Reagir no computador: a mesma folhinha de reações */
function menuDe(i,alvo,op){const d=d0(),l=ms(rid(),d.cur),m=l[i];if(!m||m.who==='sys')return;const el={dataset:{i:String(i)}},eu=m.who==='me',k='ix:'+i,a=(n,x)=>A[n]({dataset:{i:String(i),...(x||{})}});
 RVISTO.menu({alvo,lado:eu?'d':'e',on:m.rx&&m.rx.me,volta:op&&op.volta,foco:op&&op.foco,
  reage:eu||m.tel?null:e=>a('chat-react',{i:k,e}),mais:b=>{b.dataset={pop:'chat-emoji',id:k};A.pop(b)},
  acoes:op&&op.so?[]:[...(m.t?[['copy','Copiar',()=>a('ix-copy')]]:[]),...(eu?m.t?[['pencil','Editar e enviar de novo',()=>a('ix-again')]]:[]:m.tel?[]:[['thumbs-up','Boa resposta',()=>a('ix-fb',{v:'1'})],['thumbs-down','Resposta ruim',()=>a('ix-fb',{v:'0'})],...(i===l.length-1&&m.re?[['refresh-cw','Responder de novo',()=>a('ix-redo')]]:[])])]})}
const idx=el=>{const b=el.querySelector('[data-act="rv-menu"]');return b?+b.dataset.i:-1};
/* balão e Testar conversa: a mesma folhinha */
RVISTO.longo('.cbp .cm2',el=>{const i=+el.dataset.i,l=convo(st.chat.agent),m=l[i],b=el.querySelector('.bub');if(!m||!b)return;const go=(n,x)=>A[n]({dataset:{i:String(i),...(x||{})}});
 RVISTO.menu({alvo:b,lado:m.who==='me'?'d':'e',on:m.rx&&m.rx.me,reage:m.who==='me'||m.tel?null:e=>go('chat-react',{e}),mais:q=>{q.dataset={pop:'chat-emoji',id:String(i)};A.pop(q)},acoes:[['reply','Responder',()=>go('chat-reply')],m.who==='me'?['pencil','Editar',()=>go('chat-edit')]:['copy','Copiar',()=>go('fb-copy')]]})});
RVISTO.longo('.panel .msg:not(.me):not(.sys)[data-i]',el=>{const i=+el.dataset.i,m=st.panel&&st.panel.msgs[i];if(!m)return;RVISTO.menu({alvo:el,lado:'e',on:m.rx,reage:e=>A['chat-react']({dataset:{i:'ts:'+i,e}}),mais:q=>{q.dataset={pop:'chat-emoji',id:'ts:'+i};A.pop(q)}})});
RVISTO.longo('.cj .ix-u',el=>menuDe(idx(el),el.querySelector('.cj-bub,.cj-ats')||el));
RVISTO.longo('.cj .ix-a:not(.live)>.ix-ab',el=>menuDe(idx(el),el.querySelector(':scope>p,:scope>.vp')||el));
A['rv-menu']=el=>{const h=el.closest('.ix-u,.ix-a');menuDe(+el.dataset.i,h.querySelector('.cj-bub,.cj-ats,.ix-ab>p')||h,{volta:el,foco:1})};
A['rv-reagir']=el=>menuDe(+el.dataset.i,el,{so:1,volta:el,foco:!!window.__kbd});
window.CHATV={morph,nasce,isIx,rid,B,S,vai,paint,responde,apps,askState,G,ms,uid,trabalha,para,tira,parada,cartao,sinc,decide,pvs,
 desfaz(id){quieto=1;try{PV.undo(id)}finally{quieto=0}PV.badge();if(isIx(st.route))paint()}};
})();
