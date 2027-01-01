/* Pra você: tudo o que espera uma decisão da pessoa, num lugar só, respondido ali com um toque.
   Uma fonte só para a barra do celular, o Início, os cartões dos IAgentes e Tarefas: window.PV.
   Junta (sem contar duas vezes a mesma coisa): pedidos dos IAgentes (O().needs), tarefas em Precisa de você e Em revisão,
   processos que pararam numa aprovação (Execuções) e clientes que pediram para falar com uma pessoa.
   Refs e decisões em ui-ux/pacotes/celular-inicio-tarefas/LEIA.md */
(()=>{
const TX={
 /* pergunta curta, contexto e o que acontece se ninguém responder; quem não tem texto próprio usa o do pedido */
 n1:{q:'Embalabem ou Caixa Forte para as embalagens de janeiro?',x:'A Caixa Forte sai 8% mais barata, mas entrega em 10 dias.',s:'Escolher o fornecedor de embalagens',ex:'pode ser a Embalabem, se entregar até o dia 8'},
 n2:{q:'Posso ler o CRM para montar o relatório de leads?',x:'Só leitura: a Luna não muda nada lá. Sem isso, o relatório de dezembro não sai.',s:'Liberar a leitura do CRM'},
 n3:{q:'Qual roteiro de boas-vindas a gente usa com clientes novos?',x:'Você responde uma vez e vale para as duas.',s:'Escolher o roteiro de boas-vindas'},
 v1:{q:'Posso remarcar as consultas de sábado?',x:'A Dra. Lúcia não atende neste sábado. São 6 pacientes para avisar.',s:'Remarcar as consultas de sábado',ex:'ofereça só horários de manhã'}
};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const art=a=>a&&a.pron==='ela'?'a':'o';
const now_=()=>Date.now();
/* respondidos nesta sessão, por escritório: some da fila, fica à mão com Desfazer */
const LOG=()=>store('pvlog',()=>({l:[]}));
const undoOf=new Map();/* funções não vão para o estado salvo */

/* há quanto tempo pergunta: a mesma data que aparece em "O que aconteceu" da tarefa */
const askAge=(n)=>{const K=window.TKX,t=K&&K.S().list.find(z=>z.needId===n.id);if(t&&t.asked){const z=x=>{const d=new Date(x);d.setHours(0,0,0,0);return +d},k=Math.round((z(Date.now())-z(t.asked))/864e5);return k<1?rel(t.asked):k===1?'desde ontem':`há ${k} dias`}return n.kind==='parado'?'hoje':n.kind==='falha'?'desde ontem':'há 2 dias'};
function fromNeeds(o){return (o.needs||[]).map(n=>{/* quem ainda é rascunho ou está pausado não atende: não aparece como quem pergunta */const all=n.ag.map(AG).filter(Boolean),on=all.filter(z=>!['rascunho','pausado'].includes(z.status)),ags=on.length?on:all,a=ags[0]||IARA,t=TX[n.id]||{};
 const b=n.kind==='parado'?n.opts.map((x,i)=>({k:'opt',v:x,l:x,later:/^Espere/.test(x)})):n.kind==='falha'?[{k:'acesso',l:'Dar acesso ao CRM',p:1,i:'key-round'},{k:'pausar',l:'Pausar a rotina'}]:[{k:'arq',v:'Roteiro de boas-vindas 2027',l:'Usar o de 2027',p:1,i:'file-text'},{k:'abrir',l:'Escolher outro'}];
 return {id:'n:'+n.id,src:'need',ref:n.id,ags,a,who:ags.length>1?ags.map(x=>x.name).join(', ').replace(/, ([^,]*)$/,' e $1'):a.name,role:ags.length>1?`Mesma pergunta de ${ags.length}`:a.role,
  age:askAge(n),q:t.q||n.title,x:t.x||n.text,s:t.s||n.title,w:n.warn?n.warn.replace(/^Se ninguém responder, /,'Sem resposta, ').replace(/(\d\d\/\d\d)\/\d{4}/g,'$1'):'',kind:n.kind,
  urg:n.warn?0:n.kind==='falha'?1:3,b,free:n.kind==='parado',wait:n.wait}})}
function fromTasks(o){const K=window.TKX;if(!K)return [];const S=K.S(),open=new Set((o.needs||[]).map(n=>n.id));
 return S.list.filter(t=>!t.demo&&((t.c==='voce'&&!(t.needId&&open.has(t.needId)))||(t.c==='revisao'&&t.who.t==='a'))).map(t=>{const a=t.who.t==='a'?AG(t.who.id)||IARA:null,rev=t.c==='revisao';
  return {id:'t:'+t.id,src:'task',ref:t.id,ags:a?[a]:[],a:a||(t.who.id==='Você'?{name:euNome(),nophoto:1}:{name:t.who.id}),who:a?a.name:t.who.id,role:a?a.role:'Da equipe',age:t.asked?rel(t.asked):K.late(t)?'':`até ${t.due.slice(0,5)}`,q:rev?(t.rvq||`Pronto para você aprovar: ${t.t}`):t.t,x:rev&&t.resp?t.resp:rev?(t.rvx||'Leia e diga se pode seguir.'):(t.need||'Está em Precisa de você e só anda com a sua resposta.'),s:t.t,w:K.late(t)?`Atrasada: era para ${t.due.slice(0,5)}`:'',kind:rev?'revisao':'tarefa',
   urg:K.late(t)?1:2,b:rev?[{k:'aprovar',l:'Aprovar',p:1,i:'check'},{k:'ver',l:t.rv?'Ler o texto':'Ver a tarefa'}]:[a?{k:'seguir',l:'Pode seguir',p:1,i:'check'}:{k:'resolvi',l:'Já resolvi',p:1,i:'check'},{k:'ver',l:'Abrir a tarefa'}],free:rev||!!a,...(rev?{freeL:'Pedir mudança',freeP:'O que precisa mudar?'}:{})}})}
function fromRuns(){const X=window.TKX2;if(!X)return [];return X.X().ex.filter(e=>e.st==='need').map(e=>{const p=X.PR(e.pid),S_=X.SP(e),s=S_[e.at]||['Seguir'],ag=(S_.slice(0,e.at).reverse().find(z=>z[1].t==='a')||[])[1],a=(ag&&AG(ag.id))||IARA;
  return {id:'e:'+e.id,src:'run',ref:e.id,ags:[a],a,who:a.name,role:`Processo ${p.n}`,age:rel(e.t),q:e.q||`${s[0]}?`,x:e.x||e.note||'O processo parou aqui e espera você.',s:e.q||s[0],w:e.w||'',kind:'aprov',urg:1,b:/^aprovar/i.test(s[0])?[{k:'ok',l:'Aprovar',p:1,i:'check'},{k:'nao',l:'Recusar'}]:[{k:'ok',l:'Já fiz, seguir',p:1,i:'check'},{k:'nao',l:'Parar aqui'}]}})}
function fromClients(){const C=window.CVX;if(!C)return [];const o=O();
 return C.S().list.filter(c=>c.state==='espera'&&o.clients.includes(c.n)&&/pessoa/i.test(c.why||'')).sort((a,b)=>(a.wait||a.t)-(b.wait||b.t)).map(c=>{const a=AG(c.ag)||IARA,m=c.msgs.filter(x=>x.w==='c').slice(-1)[0];/* 3.29 · a última fala do cliente, a que explica o pedido */
  return {id:'c:'+c.id,src:'cli',ref:c.id,ags:[],a:{name:c.n},who:c.n,role:(C.CH[c.ch]||['Canal'])[0]+(['rascunho','pausado'].includes(a.status)?'':`, com ${art(a)} ${a.name}`),age:rel(c.t),q:'Pediu para falar com uma pessoa',x:m?`“${m.x}”`:'',s:c.n+' pediu uma pessoa',w:'',kind:'cliente',cli:1,urg:2,b:[{k:'atendo',l:'Eu atendo',p:1,i:'message-circle'},{k:'ver',l:'Ver a conversa'}]}})}
function items(){const o=O();const L=[...fromNeeds(o),...fromTasks(o),...fromRuns(),...fromClients()];return L.map((x,i)=>[x,i]).sort((a,b)=>(a[0].wait?9:a[0].urg)-(b[0].wait?9:b[0].urg)||a[1]-b[1]).map(x=>x[0])}
const count=()=>{try{return items().length}catch(e){return (O().needs||[]).length}};
const byAgent=id=>items().filter(x=>x.ags.some(a=>a.id===id));

/* ---------- responder: muda a origem de verdade e devolve o Desfazer ---------- */
/* o que cada decisão põe em marcha: o que dizer quando nada foi feito e o que acontece com o que já tinha sido feito */
const EFEITO={n1:{fez:/fazer o pedido/i,nada:'Nenhum pedido foi feito.',era:'Nenhum pedido tinha sido feito.',volta:'O pedido foi cancelado.'},v1:{fez:/oferecer/i,nada:'Nenhum paciente foi avisado.',era:'Nenhum paciente tinha sido avisado.',volta:'Os pacientes já avisados receberam a correção.'},n2:{nada:'O CRM continua fechado.'},n3:{nada:'Nenhum arquivo foi enviado.'}};
/* desfazer também é história: a linha fica na tarefa, com o que aconteceu com o que já tinha sido feito */
const desfez=(t,ts,oq,tx)=>{const K=window.TKX,h=(t.hist||[]).slice();K.stop(t);back(t,ts);t.hist=h;K.log(t,`${oq} ${tx}`.trim())};
const snapO=o=>structuredClone(o),back=(o,s)=>{Object.keys(o).forEach(k=>{if(!(k in s))delete o[k]});Object.assign(o,s)};
/* o que a tarefa era antes da decisão fica guardado nela: reabrir traz a pergunta de volta, mesmo depois de atualizar a página */
const CP=['need','steps','c','pick','rv','rv2','rvb','rvx','rvq','v','ask','dif','asked','end','beg'];
const guardaVt=(t,ts,id,k,x)=>{const s={};CP.forEach(z=>{if(z in ts)s[z]=structuredClone(ts[z])});t.vt={id,k,s,...x}};
function reabre(t){const z=t.vt,K=window.TKX,o=O(),L=LOG();if(!z)return null;const crm=v=>{const a=z.ag&&AG(z.ag[0][0]),c=a&&window.CNX&&CNX.integ(a).find(q=>q.app==='crm');if(c)c.ok=v};
 const ant={t:snapO(t),n:o.needs.slice(),g:(z.ag||[]).map(([i])=>AG(i)).filter(Boolean).map(g=>[g,g.status,g.unread]),l:L.l.slice()},ef=EFEITO[z.id.slice(2)]||{},feito=ef.fez&&K.steps(t).some(x=>x.st==='ok'&&ef.fez.test(x.t));
 K.stop(t);CP.forEach(k=>{if(k in z.s)t[k]=structuredClone(z.s[k]);else delete t[k]});delete t.vt;delete t.pz;delete t.fim;
 if(z.nd&&!o.needs.some(n=>n.id===z.nd.id))o.needs.splice(Math.min(z.i,o.needs.length),0,structuredClone(z.nd));(z.ag||[]).forEach(([i,s,u])=>{const g=AG(i);if(g){g.status=s;g.unread=u}});if(z.k==='acesso')crm(false);esquece([z.id]);
 K.log(t,`Você reabriu a tarefa. ${z.k==='opt'?(feito?ef.volta:ef.era||''):z.k==='acesso'?'O acesso ao CRM foi retirado.':''}`.trim());
 return {m:z.k==='aprovar'?'Tarefa reaberta. Falta o seu ok de novo.':z.k==='resolvi'?'Tarefa reaberta.':'Tarefa reaberta. A pergunta voltou.',u(){K.stop(t);back(t,ant.t);o.needs.splice(0,o.needs.length,...ant.n);ant.g.forEach(([g,s,u])=>{g.status=s;g.unread=u});L.l=ant.l;if(z.k==='acesso')crm(true)}}}
function answerNeed(id,k,v){const o=O(),n=o.needs.find(x=>x.id===id);if(!n)return null;const i=o.needs.indexOf(n),a=AG(n.ag[0])||IARA,prev=n.ag.map(x=>AG(x)).filter(Boolean).map(x=>[x,x.status,x.unread]);
 const K=window.TKX,t=K&&K.S().list.find(z=>z.needId===id&&z.c==='voce'),ts=t&&snapO(t);
 if(k==='later'){n.wait=1;return {m:`${cap(art(a))} ${a.name} espera. Continua aqui na fila.`,keep:1,u(){n.wait=0}}}
 o.needs.splice(i,1);n.ag.forEach(x=>{const g=AG(x);if(!g)return;if(g.status==='precisa'||(g.status==='erro'&&k==='acesso'))g.status='noar';if(g.unread)g.unread=Math.max(0,g.unread-1)});
 let m='',volta=null;
 const ef=EFEITO[id]||{nada:'Nada foi feito ainda.'};
 if(k==='opt'){m=`${v}. ${cap(art(a))} ${a.name} já segue com essa resposta.`;if(t)K.advance(t,`Você escolheu: ${v}.`,{pick:v})}
 /* resposta escrita é conversa, não ordem: quem perguntou entende e volta com isso. Nada acontece sem um sim num botão */
 else if(k==='texto'){m=`${a.name}: “Entendi, volto com isso.” ${ef.nada}`;if(t)K.pensa(t,v,ef.nada,structuredClone(n))}
 else if(k==='acesso'){/* o acesso vale também em Conexões e na página do IAgente */const c=window.CNX&&CNX.integ(a).find(z=>z.app==='crm'&&!z.ok);if(c){c.ok=true;volta=()=>{c.ok=false}}m=`${cap(art(a))} ${a.name} agora lê o CRM e voltou ao relatório.`;if(t)K.advance(t,`Você deu acesso de leitura ao CRM.`)}
 else if(k==='pausar'){m='Rotina pausada. O relatório não sai até você reativar.';if(t){t.c='afazer';t.need='';K.log(t,'Você pausou a rotina do relatório.')}}
 else if(k==='arq'){m=`Arquivo enviado para ${n.ag.map(x=>(AG(x)||{}).name).join(', ').replace(/, ([^,]*)$/,' e $1')}.`}
 if(t&&(k==='opt'||k==='acesso'))guardaVt(t,ts,'n:'+id,k,{nd:structuredClone(n),i,ag:prev.map(([g,s,u])=>[g.id,s,u])});
 return {m,u(){if(volta)volta();o.needs.splice(Math.min(i,o.needs.length),0,n);prev.forEach(([g,s,un])=>{g.status=s;g.unread=un});if(!t)return k==='texto'?'Resposta desfeita. A pergunta voltou.':'Escolha desfeita. A pergunta voltou.';
  const feito=ef.fez&&K.steps(t).some(x=>x.st==='ok'&&ef.fez.test(x.t)),tx=k==='texto'?'':k==='opt'?(feito?ef.volta:ef.era||''):k==='acesso'?'O acesso ao CRM foi retirado.':k==='pausar'?'A rotina voltou.':'';
  desfez(t,ts,k==='texto'?'Você retirou a resposta.':'Você desfez a escolha.',tx);return `${k==='texto'?'Resposta retirada.':'Escolha desfeita.'} ${tx||'A pergunta voltou.'}`}}}
function answer(id,k,v){const [s,...r]=id.split(':'),ref=r.join(':');
 if(s==='n')return answerNeed(ref,k,v);
 if(s==='t'){const K=window.TKX,t=K.T(ref);if(!t)return null;const ts=snapO(t);
  if(k==='aprovar'){t.c='feita';t.fim=now_();guardaVt(t,ts,id,k);K.log(t,'Você aprovou.');return {m:'Aprovado. A tarefa foi para Concluída.',u(){desfez(t,ts,'Você desfez a aprovação.','');return 'Aprovação desfeita. Falta o seu ok de novo.'}}}
  if(k==='seguir'){K.advance(t,'Você disse que pode seguir.');guardaVt(t,ts,id,k);return {m:`${K.whoName(t.who)} voltou ao trabalho.`,u(){desfez(t,ts,'Você desfez o “pode seguir”.','');return 'Desfeito. A tarefa espera você de novo.'}}}
  if(k==='texto'&&t.c==='voce'){K.pensa(t,v,'Nada foi feito ainda.');return {m:`${K.whoName(t.who)}: “Entendi, volto com isso.” Nada foi feito ainda.`,u(){desfez(t,ts,'Você retirou a resposta.','');return 'Resposta retirada. A pergunta voltou.'}}}
  if(k==='resolvi'){t.c='feita';t.fim=now_();t.need='';guardaVt(t,ts,id,k);K.log(t,'Você marcou como resolvida.');return {m:'Resolvido. A tarefa foi para Concluída.',u(){desfez(t,ts,'Você reabriu a tarefa.','');return 'Tarefa reaberta.'}}}
  if(k==='texto'){const R=K.entende(t,v),nm=K.whoName(t.who);
   /* segurar, comentar ou não dar para entender: quem escreveu responde, nada muda no texto e a tarefa continua esperando */
   if(R.r){t.resp=R.r;K.log(t,`Você escreveu: “${v}”`);K.log(t,`${nm} respondeu: “${R.r}”`);return {m:`${nm}: “${R.r}”`,tm:'Recado guardado. Nada foi enviado.',keep:1,u(){desfez(t,ts,'Você apagou o recado.','')}}}
   t.c='fazendo';K.log(t,`Você pediu uma mudança: “${v}”`);K.redo(t,v,R);return {m:`${K.whoName(t.who)} está mudando e avisa quando terminar.`,u(){desfez(t,ts,'Você retirou o pedido de mudança.',(t.v||1)>(ts.v||1)?'Vale a versão de antes.':'');return 'Pedido de mudança retirado.'}}}}
 if(s==='e'){const X=window.TKX2,e=X.X().ex.find(z=>z.id===ref);if(!e)return null;const es=snapO(e),p=X.PR(e.pid);
  if(k==='ok'){X.go(e);return {m:`Aprovado. “${p.n}” seguiu para o próximo passo.`,u(){X.halt(e);back(e,es);X.live(e);return `Aprovação desfeita. “${p.n}” parou e espera você.`}}}
  if(k==='nao'){e.st='err';e.hid=1;e.note='Você recusou. O processo parou aqui e nada foi enviado ao cliente.';X.live(e);return {m:`Recusado. “${p.n}” parou aqui.`,u(){back(e,es);X.live(e);return 'Recusa desfeita. A pergunta voltou.'}}}}
 if(s==='c'){const C=window.CVX,c=C.byId(ref);if(!c)return null;const cs=snapO(c),u=C.rmWait(c);
  if(k==='atendo'){c.state='eu';c.msgs.push({w:'s',x:'Você assumiu a conversa.',t:0});return {m:`${c.n.split(' ')[0]} está com você.`,go:['conversa-'+c.id,'Abrir a conversa'],u(){back(c,cs);u()}}}u()}
 return null}
function openSrc(it){if(it.src==='need'){openDrawer({k:'hm-need',id:it.ref});return}go(it.src==='task'?'tarefa-'+it.ref:it.src==='run'?'tarefas-execucoes':'conversa-'+it.ref)}

/* ---------- desenho ---------- */
const faces=it=>it.ags.length>1?`<span class="pv-fs" aria-hidden="true">${it.ags.slice(0,3).map(a=>face(a,30)).join('')}</span>`:`<span class="pv-f" aria-hidden="true">${face(it.a,44)}</span>`;
function row(it,cx){const ok=can('responder'),cur=st.pvTx===it.id,d=ok?'':`aria-disabled="true"`;
 return `<article class="pv-i ${it.wait?'pv-wt':''}" id="pv-${esc(it.id)}" data-pv="${esc(it.id)}" aria-label="${esc(it.who)}: ${esc(it.q)}">${faces(it)}<div class="pv-b">
  <p class="pv-m"><b>${esc(it.who)}</b><span>${esc(it.role)}</span>${cx==='tarefa'&&it.src==='task'?'':`${it.age?`<span class="pv-ag num">${esc(it.age)}</span>`:''}`}</p>
  <h3 class="pv-q">${esc(it.q)}</h3>${it.x?`<p class="pv-x">${esc(it.x)}</p>`:''}${it.wait?`<p class="pv-w wt">${ic('clock','s')}<span>Você pediu para esperar.</span></p>`:it.w?`<p class="pv-w">${ic('clock','s')}<span>${esc(it.w)}</span></p>`:''}
  <div class="pv-a">${it.b.filter(b=>!(it.wait&&b.later)&&!(cx==='tarefa'&&b.k==='ver')).map(b=>`<button type="button" class="pv-bt ${b.p?'p':''}" data-act="${ok||b.k==='ver'?'pv-do':'locked'}" ${ok?'':`data-why="Leitores só veem. Peça a um admin para mudar seu papel."`} data-id="${esc(it.id)}" data-k="${b.later?'later':b.k}" data-v="${esc(b.v||'')}" ${d}>${b.i?ic(b.i,'s'):''}<span>${esc(b.l)}</span></button>`).join('')}${it.free&&ok&&!cur?`<button type="button" class="pv-tx" data-act="pv-tx" data-id="${esc(it.id)}">${esc(it.freeL||'Escrever resposta')}</button>`:''}</div>
  ${cur&&ok?`<form class="pv-fm" data-form="pv-send" data-id="${esc(it.id)}"><label for="pv-in">${esc(it.freeP||'Sua resposta para '+it.who)}</label><textarea class="inp" id="pv-in" rows="2" placeholder="${esc('Ex.: '+(it.freeP?'tire a parte do orçamento e deixe mais curto':(TX[it.ref]||{}).ex||'pode seguir, mas me avise antes de enviar'))}"></textarea><div class="pv-fa"><button type="button" class="btn g sm" data-act="pv-txx">Cancelar</button><button type="submit" class="btn p sm">${ic('send','s')}Enviar</button></div></form>`:''}
 </div></article>`}
const doneRow=(d,fresh)=>`<div class="pv-ok ${fresh?'fresh':''}" id="pv-${esc(d.id)}" data-pvd="${esc(d.id)}" role="group" aria-label="${esc(d.s)}: respondido"><span class="pv-ck" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.4 4.4L19 7.3"/></svg></span><div class="pv-okt"><b>${esc(d.m)}</b><span>${esc(d.s)}</span></div>${d.go?`<a class="pv-un" href="#${d.go[0]}">${esc(d.go[1])}</a>`:''}${undoOf.has(d.id)?`<button type="button" class="pv-un" data-act="pv-undo" data-id="${esc(d.id)}" aria-label="Desfazer: ${esc(d.s)}">Desfazer</button>`:''}</div>`;
/* a lista guarda a ordem de quando a pessoa entrou: o que ela responde vira uma linha no mesmo lugar, nada embaralha */
let seq=null,seqK='',seqO=null;
function list(max){const k=st.office+'|'+st.route,L=items();if(seqK!==k||seqO!==O()){seqK=k;seqO=O();seq=null}/* Recomeçar troca o escritório inteiro: a ordem antiga não serve */
 const log=LOG().l;if(!seq)seq=L.map(x=>x.id);else L.forEach((x,i)=>{if(seq.includes(x.id))return;/* o que chega entra na ordem de urgência, não no fim */const nx=L.slice(i+1).find(y=>seq.includes(y.id));nx?seq.splice(seq.indexOf(nx.id),0,x.id):seq.push(x.id)});
 const out=[];for(const id of seq){const it=L.find(x=>x.id===id);if(it)out.push(row(it));else{const d=log.find(x=>x.id===id);if(d)out.push(doneRow(d))}if(max&&out.length>=max)break}
 return out.join('')}
/* a decisão ligada a uma tarefa, para a página dela: a pergunta aberta ou a linha do que acabou de ser respondido */
const forTask=t=>{const L=items(),ids=['n:'+t.needId,'t:'+t.id],it=L.find(x=>ids.includes(x.id));if(it)return row(it,'tarefa');const d=LOG().l.find(x=>ids.includes(x.id)&&undoOf.has(x.id));return d?doneRow(d):''};
const N=['Nada','Uma decisão','Duas decisões','Três decisões','Quatro decisões','Cinco decisões','Seis decisões','Sete decisões','Oito decisões','Nove decisões','Dez decisões'];
const nTx=n=>n<N.length?N[n]:n+' decisões';
function empty(){const ag=O().agents.filter(a=>a.status==='noar').slice(0,5),n=O().agents.filter(a=>a.status==='noar').length;
 return `<div class="pv-0">${ag.length?`<span class="pv-0f" aria-hidden="true">${ag.map(a=>face(a,56)).join('')}<i>${ic('check')}</i></span>`:`<span class="pv-0i" aria-hidden="true">${ic('check','l')}</span>`}<h2>Está tudo em dia</h2><p>${n?`${n===1?'Um IAgente segue':n+' IAgentes seguem'} trabalhando. Quando um deles precisar de você, a pergunta aparece aqui.`:'Quando um IAgente ou um cliente precisar de você, aparece aqui.'}</p></div>`}
/* p2 · respostas de formulário contam à parte: são novidade, não decisão */
const avN=()=>window.FM&&FM.avN?FM.avN():0,avT=()=>{const n=avN();return n?n===1?'1 resposta de formulário':n+' respostas de formulário':''};
function headTx(n,L){if(!n)return ['Nada espera você agora.',avT()];const u=L[0];const cl=L.filter(x=>x.cli).length,ia=n-cl;
 return [`${nTx(n)} ${n===1?'espera':'esperam'} você.`,[ia?`${ia} ${ia===1?'pergunta ou aprovação':'perguntas e aprovações'}`:'',cl?`${cl} ${cl===1?'cliente pediu':'clientes pediram'} uma pessoa`:'',avT()].filter(Boolean).join(' · ')]}
PAGES['pra-voce']=()=>{const L=items(),n=L.length,[h,s]=headTx(n,L),k=st.office+'|'+st.route;if(seqK!==k||seqO!==O()){seqK=k;seqO=O();seq=L.map(x=>x.id)}
 const log=LOG().l.filter(d=>!seq.includes(d.id));
 return `<div class="pv-pg"><header class="pv-h"><p class="pv-hk">Pra você</p><h1 id="pv-ht">${esc(h)}</h1><p class="pv-hs" id="pv-hs">${esc(s)}</p></header>
  <div class="fm-avw">${window.FM&&FM.avisoHtml?FM.avisoHtml():''}</div>
  <div class="pv-l" id="pv-l" role="feed" aria-label="Decisões que esperam você">${list()}</div>
  <div id="pv-e">${n?'':empty()}</div>
  ${log.length?`<details class="pv-log"><summary>Respondidas hoje <span class="num">${log.length}</span>${ic('chevron-down','s')}</summary>${log.map(d=>doneRow(d)).join('')}</details>`:''}
  <p class="sr" id="pv-live" aria-live="polite"></p></div>`};
TITLES['pra-voce']='Pra você';
SEARCH.push(()=>[['pra-voce','Pra você: o que espera sua decisão','hand','Páginas']]);

/* ---------- número da barra e do Início, sem refazer a tela ---------- */
function badge(){const n=count()+avN();document.querySelectorAll('.pv-bn').forEach(b=>{const o=+b.dataset.n||0;if(o===n)return;b.dataset.n=n;b.hidden=!n;b.innerHTML=`<i>${n}</i>`;b.classList.remove('dn','up');void b.offsetWidth;b.classList.add(n<o?'dn':'up')});
 document.querySelectorAll('[data-act-pv]').forEach(b=>b.setAttribute('aria-label',n?`Pra você, ${n} ${n===1?'item espera':'itens esperam'}`:'Pra você, tudo em dia'))}
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-rm');
/* a linha troca de tamanho na hora e quem vem embaixo desliza até o lugar: nada de caixa vazia encolhendo nem botão cortado */
function swap(el,html){const h0=el.offsetHeight,t=document.createElement('div');t.innerHTML=html;const nw=t.firstElementChild,mv=RM()||!nw.animate?[]:abaixo(el);el.replaceWith(nw);if(window.a11yFix)a11yFix(nw);
 if(RM()||!nw.animate)return nw;const d=h0-nw.offsetHeight;nw.animate([{opacity:0},{opacity:1}],{duration:160,easing:'ease-out'});
 if(d>1)mv.forEach(e=>e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:240,easing:'cubic-bezier(.32,.72,0,1)'}));return nw}
function abaixo(el){const o=[];for(let e=el,k=0;e&&k<4&&e.id!=='main';e=e.parentElement,k++){for(let n=e.nextElementSibling;n;n=n.nextElementSibling)if(n.getBoundingClientRect().top<innerHeight*1.5&&/relative|static/.test(getComputedStyle(n).position)&&n.offsetTop>=e.offsetTop+e.offsetHeight-2)o.push(n);if(/^tk-main|pv-pg/.test(e.parentElement&&e.parentElement.className||''))break}return o}
function patchHead(){const L=items(),n=L.length,h=document.getElementById('pv-ht');if(h){const [a,b]=headTx(n,L);h.textContent=a;document.getElementById('pv-hs').textContent=b;const e=document.getElementById('pv-e');if(e)e.innerHTML=n?'':empty()}
 badge();if(window.hmPv)hmPv();if(window.agPv)agPv()}
const CX=()=>st.route.startsWith('tarefa-')?'tarefa':'',sync=()=>{if(window.TKX&&/^tarefas?(-|$)/.test(st.route))TKX.paint(1)};
/* ninguém fica com o foco quando o pedaço da tela é trocado: ele vai para a pergunta (lida em voz alta), nunca para um botão que decide */
const solto=()=>!document.activeElement||document.activeElement===document.body;
const focaQ=n=>{const q=n&&n.querySelector('.pv-q');if(q){q.tabIndex=-1;q.style.outline=window.__kbd?'':'none';q.focus({preventScroll:true})}};
let guard=0;/* depois de responder, a linha de baixo sobe: um toque repetido sem querer não responde a próxima */
function settle(id,res,el){const it=el&&el.__it;if(!res)return;const S=res.s;
 if(res.keep){if(el){const nw=swap(el,row(items().find(x=>x.id===id),CX()));if(solto())focaQ(nw)}toast(el&&res.tm||res.m,()=>{res.u();render();setTimeout(()=>{if(solto())focaQ(document.querySelector(`#main [data-pv="${CSS.escape(id)}"]`))},60)});patchHead();sync();return}
 const L=LOG().l,i=L.findIndex(x=>x.id===id);if(i>=0)L.splice(i,1);const d={id,m:res.m,s:S,go:res.go||null,t:now_()};L.unshift(d);undoOf.set(id,res.u);if(L.length>30)L.pop();
 if(el){const nw=swap(el,doneRow(d,1));const u=nw.querySelector('.pv-un');if(u&&(window.__kbd||solto()))u.focus({preventScroll:true})}
 const lv=document.getElementById('pv-live');if(lv)lv.textContent=res.m;patchHead();sync();return d}
/* responde de qualquer tela; opt.toast mostra o aviso com Desfazer quando a lista não está à vista */
/* a fila de um IAgente, na página dele: as mesmas perguntas, as mesmas respostas e a linha de "respondido" no mesmo lugar */
let agSeq={k:'',L:[],o:null};
function doIAgente(a){const L=byAgent(a.id).filter(z=>!(a.status==='erro'&&z.kind==='falha')),k=a.id;if(agSeq.k!==k||agSeq.o!==O()||st.route!=='agente-'+k)agSeq={k,o:O(),L:L.map(x=>x.id)};L.forEach(x=>{if(!agSeq.L.includes(x.id))agSeq.L.push(x.id)});const log=LOG().l;
 return agSeq.L.map(id=>{const it=L.find(x=>x.id===id);if(it)return row(it);const d=log.find(x=>x.id===id);return d?doneRow(d):''}).join('')}
queueMicrotask(()=>{PV.doIAgente=doIAgente});
function resolve(id,k,v){const it=items().find(x=>x.id===id);if(!it)return false;const res=answer(id,k,v);if(!res)return false;res.s=it.s;const el=document.querySelector(`#main [data-pv="${CSS.escape(id)}"]`);const u=res.u;
 if(el)settle(id,res,el);else{settle(id,res,null);if(!res.keep)toast(res.m,()=>undo(id))}return true}
function undo(id){const f=undoOf.get(id);if(!f)return;undoOf.delete(id);const dz=f();if(typeof dz==='string')setTimeout(()=>toast(dz),0);const l=LOG();l.l=l.l.filter(x=>x.id!==id);const el=document.querySelector(`#main [data-pvd="${CSS.escape(id)}"]`),it=items().find(x=>x.id===id);
 if(el&&it&&!el.closest('.pv-log')){const n=swap(el,row(it,CX()));patchHead();sync();if(window.__kbd||solto())focaQ(n);const lv=document.getElementById('pv-live');if(lv)lv.textContent='Desfeito. '+it.s+' voltou para a fila.'}else{if(seq&&it&&!seq.includes(id))seq.unshift(id);render()}}
Object.assign(A,{
 'pv-do'(el){if(performance.now()<guard)return;const id=el.dataset.id,k=el.dataset.k,it=items().find(x=>x.id===id);if(!it)return;if(k==='ver'||k==='abrir'){openSrc(it);return}
  guard=performance.now()+420;resolve(id,k,el.dataset.v)},
 'pv-undo'(el){guard=performance.now()+300;undo(el.dataset.id)},
 'pv-tx'(el){const id=el.dataset.id,a=el.closest('[data-pv]'),it=items().find(x=>x.id===id);if(!a||!it)return;const old=st.pvTx;st.pvTx=id;if(old&&old!==id){const o=document.querySelector(`#main [data-pv="${CSS.escape(old)}"]`),oi=items().find(x=>x.id===old);if(o&&oi)swap(o,row(oi,CX()))}swap(a,row(it,CX()));document.getElementById('pv-in')?.focus()},
 'pv-txx'(el){const a=el.closest('[data-pv]'),it=items().find(x=>x.id===st.pvTx);st.pvTx=null;if(a&&it){const n=swap(a,row(it,CX()));n.querySelector('.pv-tx')?.focus()}}
});
FORMS['pv-send']=f=>{const i=f.querySelector('textarea'),v=i.value.trim();if(!v){i.classList.add('bad');i.setAttribute('aria-invalid','true');i.placeholder='Escreva algo antes de enviar';i.focus();return}st.pvTx=null;resolve(f.dataset.id,'texto',v)};
/* a pergunta voltou por outro caminho: a resposta de antes sai da lista das respondidas */
const esquece=L=>{const l=LOG();l.l=l.l.filter(x=>!L.includes(x.id));L.forEach(id=>undoOf.delete(id))};
window.PV={sub:()=>{const L=items();return headTx(L.length,L)[1]},focaQ,reabre,esquece,forTask,items,count,byAgent,resolve,undo,answerNeed,row,list,nTx,badge,openSrc};
})();
/* menu da setinha no celular: o esmaecer do fim some quando a pessoa chega na última linha */
document.addEventListener('scroll',e=>{const p=e.target;if(p.id==='pop'&&p.classList.contains('pop-profile'))p.classList.toggle('fim',p.scrollTop+p.clientHeight>=p.scrollHeight-6)},true);
new MutationObserver(()=>{const p=document.getElementById('pop');if(p&&p.classList.contains('pop-profile'))requestAnimationFrame(()=>p.classList.toggle('fim',p.scrollTop+p.clientHeight>=p.scrollHeight-6))}).observe(document.getElementById('root'),{childList:true});
/* no celular, o aviso com Desfazer sobe para cima do que estiver preso embaixo: caixa de escrever, rodapé de gaveta, barra de salvar */
(()=>{let q=0,novo=0,topo=null,ult='';const mob=()=>innerWidth<768;
const bar=e=>{for(;e&&e!==document.body;e=e.parentElement){if(e.matches('.toasts,.bnav,.frame,#main,#root,.drawer,.modal,.backdrop'))return null;if(e.matches('.drawer-f,.modal-f,.cx-lock,.cx-pede,.cv-comp')||(e.tagName==='FORM'&&e.querySelector('textarea')))return e;const p=getComputedStyle(e).position;if((p==='fixed'||p==='sticky')&&e.offsetHeight<innerHeight*.45)return e}return null};
const place=()=>{q=0;const t=document.querySelector('.toasts');if(!t)return;{const k=t.textContent;if(k!==ult){ult=k;novo=1;topo=null}}if(!mob()||!t.children.length){t.style.bottom='';return}
 t.style.bottom='';const h=t.offsetHeight,r=t.getBoundingClientRect(),X=[.03,.25,.5,.75,.97].map(k=>r.left+r.width*k),ds=t.style.pointerEvents;let y=r.bottom;t.style.pointerEvents='none';[...t.children].forEach(c=>c.style.pointerEvents='none');
 for(let n=0;n<4;n++){let top=y;X.forEach(x=>[y+6,y-1,y-h/2,y-h].forEach(v=>{if(v<0||v>=innerHeight)return;const b=bar(document.elementFromPoint(x,v));if(b)top=Math.min(top,b.getBoundingClientRect().top-10)}));if(top>=y)break;y=top}
 /* 3.29 · quando o aviso chega e taparia um botão da página, ele vai para um lugar vazio: logo abaixo do topo ou no vão mais perto.
    Só decide na chegada: rolando, ele fica parado */
 if(novo){novo=0;topo=null;const R=document.querySelector(document.querySelector('.modal')?'.modal':document.querySelector('.drawer')?'.drawer':'.frame'),hit=(q,b)=>q.bottom>b-h-6&&q.top<b+6&&q.right>r.left-4&&q.left<r.right+4,vis=e=>e.offsetWidth?e.getBoundingClientRect():null;
  if(R&&[...R.querySelectorAll(':is(.btn,button:not(.chip)):not([disabled])')].some(e=>{const q=e.offsetHeight<=60&&vis(e);return q&&hit(q,y)})){
   const C=[];R.querySelectorAll('button,input,textarea,select,img,svg').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&q.height<=innerHeight*.5&&q.bottom>0&&q.top<innerHeight)C.push(q)});
   const w=document.createTreeWalker(R,4),g=document.createRange();for(let n;n=w.nextNode();){if(!n.data.trim())continue;g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width&&q.bottom>0&&q.top<innerHeight)C.push(q)}
   const hd=document.querySelector('.top'),t0=Math.max(8,(hd?hd.getBoundingClientRect().bottom:0)+14)+h,free=b=>!C.some(q=>hit(q,b));
   let z=t0;if(!free(t0))for(let b=y-8;b>t0;b-=8)if(free(b)){z=b;break}topo=z}}
 if(topo!=null&&topo<y)y=topo;
 t.style.pointerEvents=ds;[...t.children].forEach(c=>c.style.pointerEvents='');if(y<r.bottom)t.style.bottom=Math.min(innerHeight-h-8,innerHeight-y)+'px'};
const ask=()=>{if(!q)q=requestAnimationFrame(place)};window.avisoLugar=ask;
new MutationObserver(ask).observe(document.getElementById('root'),{childList:true});let d=0;document.addEventListener('scroll',()=>{clearTimeout(d);d=setTimeout(ask,140)},true);addEventListener('resize',ask)})();
