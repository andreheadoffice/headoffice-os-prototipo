/* Decidir com um toque, no chat. Toda pergunta com resposta previsível vem com botões, na Iara, na tela cheia dos IAgentes
   e no balão, sempre com a saída de escrever. Escolher vira resposta visível, com Desfazer; escrever nunca executa sozinho.
   lote: lista curta das decisões de Pra você · pv1: uma decisão · qr: pergunta solta · pr: processo montado. Estilos em css/respostas.css */
(()=>{
const C=window.CHATV,E=s=>esc(String(s==null?'':s)),cap=s=>s.charAt(0).toUpperCase()+s.slice(1),art=a=>a&&a.pron==='ela'?'a':'o';
const ix=()=>C.isIx(st.route),quem=()=>ix()?C.rid():st.chat.agent,conv=id=>ix()?C.B(id).cur:'agora',pinta=()=>{if(ix())C.paint();else if(st.chat.open)chatPatch();else render()};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-rm');
const LEI='Leitores só veem. Peça a um admin para mudar seu papel.';

/* ---------- decisões que vivem em Pra você: a mesma origem, o mesmo Desfazer ---------- */
const itens=()=>{try{return PV.items()}catch(e){return []}},logPv=()=>((st.m[O().id+':pvlog']||{}).l)||[];
const curto={acesso:'Dar acesso',pausar:'Pausar',arq:'Usar o de 2027'};
function linha(id,it,solo){
 if(!it){const d=logPv().find(x=>x.id===id);if(!d)return '';return `<div class="rq-i ok" data-key="r-${E(id)}"><span class="rq-ck" aria-hidden="true">${ic('check','s')}</span><div class="rq-b"><b>${E(d.m)}</b><small>${E(d.s)}</small></div><button type="button" class="rq-un" data-act="rq-un" data-id="${E(id)}" aria-label="Desfazer: ${E(d.s)}">Desfazer</button></div>`}
 const ok=can('responder');
 return `<div class="rq-i ${it.wait?'es':''}" data-key="p-${E(id)}"><span class="rq-f" aria-hidden="true">${face(it.a,30)}</span><div class="rq-b"><div class="rq-t"><b>${E(it.q)}</b>${it.x?`<small>${it.cli?`${E(it.who)}: `:''}${E(it.x)}</small>`:''}${it.wait?`<small class="rq-es">${ic('clock','s')}Você pediu para esperar.</small>`:''}</div>
 <div class="rq-a">${it.b.filter(b=>!(it.wait&&b.later)).map((b,i)=>`<button type="button" class="rq-bt ${b.p?'p':''}" data-key="b${i}" data-act="${ok||b.k==='ver'?'rq-pv':'locked'}" ${ok?'':`data-why="${LEI}" aria-disabled="true"`} data-id="${E(id)}" data-k="${b.later?'later':b.k}" data-v="${E(b.v||'')}">${E(curto[b.k]||b.l)}</button>`).join('')}${ok?`<button type="button" class="rq-w" data-key="w" data-act="rq-w" data-pv="${E(id)}" ${solo?`>${E(it.freeL||'Escrever')}`:`aria-label="Escrever uma resposta" data-tip="Escrever">${ic('pencil','s')}`}</button>`:''}</div></div></div>`}
function loteHtml(m){const L=itens(),lg=new Set(logPv().map(x=>x.id));if(!m.ids)m.ids=L.map(x=>x.id);const V=m.ids.filter(id=>L.some(x=>x.id===id)||lg.has(id));if(!V.length)return '';
 const f=V.filter(id=>!L.some(x=>x.id===id)).length,n=m.mais?V.length:Math.min(V.length,V.length===4?4:3),re=V.length-n;
 return `<div class="rq" data-key="rq" role="group" aria-label="Decisões que esperam você"><div class="rq-h"><span>${f===V.length?'Tudo respondido':`${f} de ${V.length} respondidas`}</span><i aria-hidden="true"><b style="width:${f/V.length*100}%"></b></i></div>${V.slice(0,n).map(id=>linha(id,L.find(x=>x.id===id))).join('')}${re?`<button type="button" class="rq-m" data-key="mais" data-act="rq-mais" data-m="${C.uid(m)}">Mostrar ${re===1?'a outra':`as outras ${re}`}${ic('chevron-down','s')}</button>`:''}</div>`}

/* ---------- perguntas soltas: o que cada botão responde e o que ele faz ---------- */
const dizer=(t,x)=>()=>({m:{t,...(x||{})}});
const QR={
 hoje:{o:[{l:'Mostrar',f:'Mostra o que eles fizeram',faz:hojeFez},{l:'Agora não',faz:dizer('Tudo bem. Se algo precisar de você, eu aviso aqui.')}]},
 nat:{o:[{l:'Mandar os lembretes',p:1,faz:()=>({m:{t:'Enviei para os 6. Aviso aqui quando alguém pagar.',steps:[['Escrevi um lembrete para cada cliente','6 mensagens'],['Enviei pelo WhatsApp','']],secs:4},a:'6 lembretes enviados. No protótipo, nada sai de verdade.'})},{l:'Ver a mensagem antes',faz:dizer('É esta. Mude o que quiser antes de enviar.',{draft:{to:'6 clientes',ch:'WhatsApp',nm:'em nome da loja',bt:'Enviar aos 6',t:'Oi! Tudo bem? O pedido da Festa em família ficou pronto e falta só o pagamento. Se já pagou, pode desconsiderar. Qualquer dúvida, é só responder aqui.'}})},{l:'Agora não',faz:dizer('Certo, não mando nada. A lista continua aqui se você quiser depois.')}]},
 monte:{o:[{l:'Pedir ao Rafael',p:1,faz:()=>{const id=tkAdd({t:'Ligar para o Colégio Monte Verde sobre a proposta',who:{t:'p',id:'Rafael Souza'},client:'',due:fData(new Date()),pr:'alta',orig:'iara',desc:'A proposta de R$ 9.600 está parada há 2 dias. O Sérgio Antunes responde melhor por telefone.'});if(window.PV)PV.badge();return {m:{t:'Pedi ao Rafael. A tarefa é para hoje, com o valor da proposta e o nome de quem atende.',link:['tarefa-'+id,'Abrir a tarefa']},a:'Tarefa criada para Rafael Souza',u:()=>tkDel(id)}}},{l:'Mandar uma mensagem',faz:dizer('Escrevi para o Sérgio. Confira antes de eu enviar.',{draft:{to:'Sérgio Antunes',ch:'WhatsApp',t:'Oi, Sérgio! Conseguiu ver a proposta do lanche do semestre? Se quiser mudar a quantidade ou os itens, eu ajusto hoje mesmo.'}})},{l:'Esperar até amanhã',faz:dizer('Combinado. Se eles não responderem até amanhã às 10h, eu lembro você.')}]},
 aroma:{o:[{l:'Perguntar',p:1,f:'Pergunta para a Larissa',faz:dizer('Escrevi para a Larissa. Falta só o seu ok.',{draft:{to:'Larissa Neves',ch:'E-mail',t:'Oi, Larissa! Uma pergunta antes da apresentação: onde a marca do Café Aroma vai aparecer primeiro? Fachada, embalagem ou Instagram? Com isso a gente já começa pelo lugar certo.'}})},{l:'Deixar para a reunião',faz:dizer('Certo. Deixei a pergunta no topo da pauta, para ninguém esquecer.')}]},
 iris:{o:[{l:'Conectar agora',p:1,go:'agente-iris',to:'onde'},{l:'Depois',faz:dizer('Tudo bem. A Íris continua em rascunho, e você pode conectar quando quiser.')}]},
 novo:{o:[['Comida e bebida','Para quem vende comida, eu começaria com quem tira dúvidas do cardápio e anota encomendas no WhatsApp.'],['Loja','Para uma loja, eu começaria com quem responde sobre preço, estoque e entrega no WhatsApp.'],['Saúde','Para uma clínica, eu começaria com quem marca as consultas e confirma na véspera.'],['Serviços','Para quem presta serviço, eu começaria com quem recebe o pedido e monta o orçamento para você aprovar.']].map(([l,t])=>({l,faz:dizer(t,{link:['loja-iagentes','Ver IAgentes prontos']})}))},
 passos:{o:[{l:'Sugerir os passos',p:1,faz:()=>{const s=st.prAsk;st.prAsk=null;const q={n:(s&&s.n)||'Processo novo',trg:s&&s.trg,steps:PRX.sugere((s&&s.n)||'')};return monta(q,1)}},{l:'Deixar para depois',faz:()=>{st.prAsk=null;return {m:{t:'Tudo bem. Quando quiser, é só me contar.'}}}}]}
};
function hojeFez(){const L=window.TKX?TKX.S().list.filter(t=>t.c==='feita'&&t.who.t==='a').slice(0,4).map(t=>`${TKX.whoName(t.who)}: ${t.t.charAt(0).toLowerCase()+t.t.slice(1)}`):[];return {m:L.length?{t:'Isto já ficou pronto:',list:L,link:['tarefas','Abrir as Tarefas']}:{t:'Hoje ainda não terminou nenhuma tarefa. Quando terminar, aparece aqui.'}}}
/* os botões somem quando a pessoa já respondeu, tocando ou escrevendo */
const aberta=(m,l)=>m.qa==null&&!l.slice(l.indexOf(m)+1).some(x=>x.who==='me');
/* o Desfazer da escolha fica na conversa enquanto valer, não só no aviso que some */
const VOLTA=new Map();
function qrHtml(m,l){const q=QR[m.qr];if(q&&m.qa!=null&&VOLTA.has(C.uid(m)))return `<button type="button" class="rq-un so" data-key="qu" data-act="rq-qu" data-m="${C.uid(m)}">Desfazer a escolha</button>`;if(!q||!aberta(m,l))return '';const ok=can('responder');return `<div class="rq-a so" data-key="qr" role="group" aria-label="Respostas prontas">${q.o.map((o,i)=>`<button type="button" class="rq-bt ${o.p?'p':''}" data-key="q${i}" data-act="${ok?'rq-qr':'locked'}" ${ok?'':`data-why="${LEI}" aria-disabled="true"`} data-m="${C.uid(m)}" data-i="${i}">${E(o.l)}</button>`).join('')}${ok?`<button type="button" class="rq-w" data-key="w" data-act="rq-w" data-m="${C.uid(m)}">Escrever</button>`:''}</div>`}

/* ---------- o processo que a Iara montou, à vista, com os passos e quem faz ---------- */
function prHtml(m){const p=window.TKX2&&TKX2.PR(m.pr);if(!p)return `<p class="rq-x" data-key="pr">${ic('undo-2','s')}Processo desfeito</p>`;const n=p.steps.length;
 return `<div class="rq rq-p" data-key="pr"><div class="rq-pt"><b>${E(p.n)}</b><small>${ic(p.trg[0],'s')}${E(p.trg[1])}</small></div><ol>${p.steps.slice(0,5).map((s,i)=>`<li><i class="num">${i+1}</i><span>${E(s[0])}</span>${TKX.whoFace(s[1],22)}<span class="sr">${E(TKX.whoName(s[1]))}</span></li>`).join('')}</ol>${n>5?`<small class="rq-pm">e mais ${n-5} ${n-5===1?'passo':'passos'}</small>`:''}<div class="rq-a"><button type="button" class="rq-bt p" data-act="rq-pr" data-id="${p.id}">Ver e ajustar</button><button type="button" class="rq-bt" data-act="rq-prx" data-id="${p.id}">Desfazer</button></div></div>`}
function monta(q,sug){const p=PRX.cria(q),w=PRX.quemTx(p);return {m:{t:`${sug?'Sugeri um começo':'Pronto, montei'} com ${p.steps.length} ${p.steps.length===1?'passo':'passos'}. ${p.steps.length>1?`Quem faz: ${w}. `:''}Mude a ordem, o texto ou quem faz quando quiser.`,pr:p.id},u:()=>PRX.apaga(p)}}
IARA_RULES.unshift((text,ctx,base)=>{const t=text.trim(),pg=ctx&&ctx.page==='Processos',pd=st.prAsk&&st.prAsk.of===O().id?st.prAsk:null,f=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(!window.PRX||/\btarefa\b/.test(f)||ctx&&ctx.kind==='bloco')return null;
 const novo=/(mont|cri[ae]|criar|novo|nova|quero|preciso|ensin|faz)[^.:]{0,24}\b(processo|passo a passo)\b/.test(f);if(!pd&&!pg&&!novo)return null;
 if(!can('responder'))return {...base,t:'Seu papel aqui é de leitura. Peça a um admin para criar processos.'};
 if(pd&&/^(nao|deixa|esquece|cancela)/.test(f)){st.prAsk=null;return {...base,t:'Tudo bem, não criei nada.'}}
 const q=PRX.le(t);if(pd){st.prAsk=null;if(!novo){q.n=pd.n||q.n;q.trg=q.trg||pd.trg;if(!q.steps.length&&t.length>3)q.steps=[PRX.passo(t)]}}
 if(!q.steps.length){st.prAsk={n:q.n,trg:q.trg,of:O().id};return {...base,t:q.n?`“${q.n}”, boa. O que acontece primeiro, e depois? Pode escrever tudo de uma vez.`:'Claro. Me conte como é feito, do começo ao fim. Pode escrever tudo de uma vez.',...(q.n?{qr:'passos'}:{})}}
 const r=monta(q);return {...base,...r.m}});
/* "o que precisa de mim?": as decisões vêm prontas para responder ali */
IARA_RULES.unshift((text,ctx,base)=>{if(!/primeiro|precisa(m)? de mim|espera(m)? (por )?mim|decis[õo]es|pend[êe]nc/i.test(text))return null;const n=itens().length;return n?{...base,t:`${PV.nTx(n)} ${n===1?'espera':'esperam'} você. Dá para responder aqui mesmo.`,lote:1}:{...base,t:'Nada precisa de você agora. Quer ver o que os IAgentes fizeram hoje?',qr:'hoje'}});
IARA_RULES.unshift((text,ctx,base)=>{const q=ouve('iara',text);return q?{...base,...q}:null});

/* ---------- escrever em vez de tocar ---------- */
/* st.rq: a pergunta que a próxima mensagem responde */
const campo=id=>{const q=st.rq;return q&&q.a===id?q.ph:''};
const NADA={'n:n1':'Nenhum pedido foi feito.','n:v1':'Nenhum paciente foi avisado.','n:n3':'Nenhum arquivo foi enviado.'};
function ouve(id,t){const q=st.rq;if(!q||q.a!==id)return null;st.rq=null;if(/^(cancela|deixa|esquece)/i.test(t))return {t:'Tudo bem. A pergunta continua aberta.'};
 if(!q.pv)return {t:'Entendi. Vou por esse caminho e te mostro antes de enviar qualquer coisa.'};
 const it=itens().find(x=>x.id===q.pv);if(!it)return {t:'Anotado.'};const a=it.ags[0],eu=a&&a.id===id,nm=a?`${art(a)} ${a.name}`:it.who;
 /* pedido de mudança é um pedido de verdade: a versão nova volta para aprovar */
 if(it.kind==='revisao'){PV.resolve(q.pv,'texto',t);return {t:eu?'Vou mudar e te mostro a versão nova, com o que mudou marcado.':`Passei para ${nm}. A versão nova volta para você aprovar.`,link:['tarefa-'+it.ref,'Abrir a tarefa'],pvT:q.pv}}
 if(it.free){PV.resolve(q.pv,'texto',t);return {t:eu?`Entendi, volto com isso. ${NADA[q.pv]||'Nada foi feito ainda.'}`:`Passei para ${nm}, que volta com isso. ${NADA[q.pv]||'Nada foi feito ainda.'}`,pvT:q.pv}}
 return {t:eu?'Entendi. Não faço nada enquanto você não escolher. Os botões continuam ali em cima.':it.cli?`Anotei. ${it.who} continua esperando: toque em Eu atendo quando puder.`:`Passei para ${nm}. Nada anda enquanto você não escolher.`}}
/* desfeito em outro lugar: a fala que nasceu daquela resposta sai da conversa */
function limpa(id){const L=itens(),lg=new Set(logPv().map(x=>x.id)),l=convo(id);for(let i=l.length-1;i>=0;i--)if(l[i].pvT&&!lg.has(l[i].pvT)&&L.some(x=>x.id===l[i].pvT)&&l[i].pvV)l.splice(i,1);else if(l[i].pvT&&lg.has(l[i].pvT))l[i].pvV=1}

/* ---------- desenho ---------- */
const html=(m,a,cur,nb)=>{const l=C.ms(a.id,cur);return (m.lote?loteHtml(m):'')+(m.pv1?`<div class="rq um" data-key="pv1">${linha(m.pv1,itens().find(x=>x.id===m.pv1),1)}</div>`.replace(/<div class="rq um" data-key="pv1"><\/div>/,''):'')+(m.pr?prHtml(m):'')+(!nb&&m.change&&m.change.ln?criou(m):'')+(m.qr?qrHtml(m,l):'')};
/* o que a Iara criou, também na tela cheia */
const criou=m=>{const c=m.change;return `<div class="rq rq-c" data-key="ch"><div class="rq-h"><span>${E(c.h)}</span></div><dl>${c.ln.map(([l,v])=>`<div><dt>${E(l)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl><div class="rq-a">${c.undone?`<small class="rq-x">${ic('undo-2','s')}Desfeito</small>`:`<a class="rq-bt p" href="#${c.go}" data-act="ix-link" data-r="${c.go}">${E(c.goL)}</a><button type="button" class="rq-bt" data-act="undochange" data-c="${m.id}">Desfazer</button>`}</div></div>`};
/* no balão: as mesmas peças, e as perguntas e avisos de cada IAgente com os botões deles */
function bal(m,a,i,list){if(!m||m.who!=='ag'||!a||String(i).indexOf(':')>=0||list!==convo(a.id))return '';const k=C.uid(m),ok=can('responder');let h='';
 if(m.ask){const d=CHAT_ASKS[m.ask],s=C.askState(m.ask);h+=s===null?`<div class="rq um"><div class="rq-i so"><div class="rq-b"><b>${E(d.t)}</b>${d.s?`<small>${E(d.s)}</small>`:''}<div class="rq-a">${d.o.map(([t,sub],j)=>`<button type="button" class="rq-bt ${d.yn&&!j?'p':''}" data-act="${ok?'ix-ask':'locked'}" data-why="${LEI}" data-k="${m.ask}" data-i="${j}" data-m="${k}">${E(t)}</button>`).join('')}${ok?`<button type="button" class="rq-w" data-act="rq-w" data-pv="${d.pv}">Escrever</button>`:''}</div></div></div></div>`:`<p class="rq-x ok">${ic('check','s')}${s==='fora'?'Você já respondeu':E(d.o[s][0])}</p>`}
 if(m.card==='fix'){const go=C.B(a.id).fix;h+=a.status==='erro'?`<div class="rq-a so">${can('editar')?`<button type="button" class="rq-bt p" data-act="ix-fix" data-m="${k}" ${go?'aria-disabled="true"':''}>${go?'Liberando…':'Dar acesso ao CRM'}</button>${itens().some(x=>x.kind==='falha'&&x.ags.some(g=>g.id===a.id))?`<button type="button" class="rq-bt" data-act="ix-npausa" data-m="${k}">Pausar a rotina</button>`:''}`:''}</div>`:`<p class="rq-x ok">${ic('check','s')}Acesso liberado</p>`}
 if(m.card==='pausa')h+=a.status==='pausado'?`<div class="rq-a so">${can('editar')?`<button type="button" class="rq-bt p" data-act="ix-volta" data-m="${k}">Reativar</button>${m.fica?'':`<button type="button" class="rq-bt" data-act="ix-fica" data-m="${k}">Deixar pausado</button>`}`:''}</div>`:`<p class="rq-x ok">${ic('check','s')}De volta ao trabalho</p>`;
 if(m.sug&&!list.slice(i+1).some(x=>x.who==='me'))h+=`<div class="rq-a so">${C.G(a).sug.slice(0,3).map(s=>`<button type="button" class="rq-bt" data-act="chat-short" data-t="${E(s[1])}">${E(s[1])}</button>`).join('')}</div>`;
 return h+html(m,a,'agora',1)}
window.RQ={html,bal,ouve,campo,QR,monta};

/* balão: enquanto o IAgente responde a um botão, aparece digitando; e as sugestões soltas dão lugar aos botões da pergunta */
const ch0=chatHtml;window.chatHtml=chatHtml=function(){const c=st.chat;if(!c.open)return ch0();const a=AG(c.agent)||IARA,b=C.B(a.id).busy,t=c.typing;C.sinc();limpa(a.id);if(b&&b.id==='agora')c.typing=true;let h=ch0();c.typing=t;const p=campo(a.id);if(p)h=h.replace(/placeholder="Mensagem para [^"]*"/,`placeholder="${p}"`);
 const L=convo(a.id),u=L[L.length-1];if(u&&u.who==='ag'&&(u.lote||u.pv1||u.qr||u.card==='fix'||u.card==='pausa'||u.ask&&C.askState(u.ask)===null))h=h.replace(/<div class="cbp-sug"[\s\S]*?<\/div>/,'');return h};

/* ---------- ações ---------- */
let guarda=0;const toque=()=>{if(performance.now()<guarda)return 0;guarda=performance.now()+380;return 1};
const acha=k=>{const id=quem(),l=C.ms(id,conv(id));return [id,l,l.find(x=>x.k===k)]};
const foco=()=>{const i=document.getElementById(ix()?'ix-in':'cb-in');if(i){const p=campo(quem());if(p)i.placeholder=p.replace(/&[a-z]+;|&#\d+;/g,'');i.focus({preventScroll:true})}};
Object.assign(A,{
 'rq-pv'(el){if(!toque())return;const id=el.dataset.id,k=el.dataset.k,it=itens().find(x=>x.id===id);if(!it)return;if(k==='ver'||k==='abrir'){PV.openSrc(it);return}const s=document.getElementById('ixs'),d=ix()?C.B(C.rid()):null;if(s&&d)C.parada(d);
  if(k==='later'){PV.resolve(id,k,el.dataset.v);pinta()}else if(ix())C.decide(id,k,el.dataset.v);else PV.resolve(id,k,el.dataset.v);pinta();const u=document.querySelector(`[data-act="rq-un"][data-id="${CSS.escape(id)}"]`);if(u&&window.__kbd)u.focus({preventScroll:true});fim()},
 'rq-un'(el){if(!toque())return;C.desfaz(el.dataset.id);if(!ix())chatPatch()},
 'rq-mais'(el){const [,,m]=acha(el.dataset.m);if(m){m.mais=1;if(ix())C.parada(C.B(C.rid()));pinta()}},
 'rq-w'(el){const id=quem(),pv=el.dataset.pv,it=pv&&itens().find(x=>x.id===pv),a=it&&it.ags[0];st.rq={a:id,pv:pv||'',m:el.dataset.m||'',ph:it?(it.kind==='revisao'?'O que precisa mudar?':E(a&&a.id===id?`Escreva a sua resposta para ${art(a)} ${a.name}`:`Resposta para ${a?a.name:it.who}`)):'Escreva do seu jeito'};pinta();foco()},
 'rq-qr'(el){if(!toque())return;const [id,l,m]=acha(el.dataset.m);if(!m)return;const o=QR[m.qr].o[+el.dataset.i],cur=conv(id),d=C.B(id);if(d.busy)return;
  if(o.go){go(o.go);if(o.to)setTimeout(()=>{try{A['ag-jump']({dataset:{to:'b-'+o.to}})}catch(_){}},90);return}
  C.parada(d);m.qa=+el.dataset.i;const meu={who:'me',t:o.f||o.l,tm:now(),st:'read',rtm:now(),fresh:!ix()};C.uid(meu);const mine=[meu.k];l.splice(l.indexOf(m)+1,0,meu);const pa=st.prAsk,r=o.faz();
  C.trabalha(id,cur,r.m,{live:['Lendo a sua resposta',r.m.draft?'Escrevendo a mensagem':r.m.pr?'Separando os passos':'Fazendo o que você escolheu','Escrevendo para você'],at:meu.k,mine});
  const volta=()=>{VOLTA.delete(m.k);C.para(id);C.tira(l,mine);delete m.qa;st.prAsk=pa;if(r.u)r.u();pinta()};VOLTA.set(m.k,volta);pinta();toastSoft(r.a||'Resposta enviada',volta)},
 'rq-qu'(el){const f=VOLTA.get(el.dataset.m);if(f&&toque()){f();toast('Escolha desfeita')}},
 'rq-pr'(el){PRX.abre(el.dataset.id)},
 'rq-prx'(el){const p=TKX2.PR(el.dataset.id),x=TKX2.X(),i=x.pr.indexOf(p);if(i<0)return;x.pr.splice(i,1);pinta();toastSoft(`“${p.n}” desfeito`,()=>{x.pr.splice(i,0,p);pinta()})}
});
const toastSoft=(t,f)=>{f.soft=1;toast(t,f)};
/* respondeu a última da lista: a Iara fecha o assunto */
function fim(){if(quem()!=='iara'||itens().some(x=>!x.wait))return;const cur=conv('iara'),l=C.ms('iara',cur),m=[...l].reverse().find(x=>x.lote);if(!m||m.fim||!m.ids||m.ids.length<2)return;m.fim=1;C.trabalha('iara',cur,{t:'Pronto. Já passei cada resposta para quem perguntou.'},{live:['Passando as suas respostas','Conferindo se faltou alguma','Escrevendo para você']})}
})();
