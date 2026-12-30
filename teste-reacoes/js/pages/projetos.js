/* Projetos: uma lista só, em ordem de atenção, desenhada sobre a mesma régua de datas.
   Vem depois de js/pages/tarefas2.js, que guarda os dados (window.PJX). */
{
/* usa o que a tela de Tarefas oferece: window.PJX (3.28.1.3 com a troca) ou window.TKX2 (Tarefas nova). O que falta, faz aqui */
const K=window.PJX||window.TKX2,{X,PJ}=K,{S:TS,late,colN,parseD}=window.TKX;
const tasksOf=p=>TS().list.filter(t=>t.pj===p.id&&!t.demo),prog=p=>{const L=tasksOf(p),d=L.filter(t=>t.c==='feita').length;return {d:d+(p.xd||0),t:L.length+(p.xt||0)}};
const COLORS=[['var(--area-1)','Coral'],['var(--area-2)','Violeta'],['var(--area-3)','Âmbar'],['var(--area-4)','Menta'],['var(--area-5)','Dourado']],ICONS_=['folder-kanban','store','sparkles','globe','package','users'];
const days=d=>{const n=Math.round((dia(d)-hoje())/864e5);return n===0?'hoje':n===1?'amanhã':n===-1?'ontem':n<0?`há ${-n} dias`:`em ${n} dias`};
const head=()=>phx({k:'tarefas',tog:false,icon:'list-checks',title:'Tarefas',tabs:tkTabs('tarefas-projetos'),desc:'Cada projeto sobre a mesma linha do tempo. Quem precisa de você vem primeiro.',acts:can('responder')?`<button class="btn p" data-act="pj-new">${ic('plus','s')}Novo projeto</button>`:''});
const DIA=864e5,hoje=()=>new Date(new Date().toDateString()),dia=d=>new Date(new Date(d).toDateString()),dif=d=>Math.round((dia(d)-hoje())/DIA);
const INI={pj1:-14,pj2:-28,pj3:-7,pj4:-20};
const ini=p=>p.ini?dia(p.ini):dia(plusDays(O().id==='sabor'&&INI[p.id]||-10));
const pc=p=>{const g=prog(p);return g.t?Math.round(g.d/g.t*100):0};
const cor=p=>COLORS[p.c][0];
/* o resumo muda quando a pessoa responde uma tarefa do projeto (TKX2.up) */
const resumo=p=>K.up?K.up(p):p.up;
const nomeW=w=>w.t==='a'?(AG(w.id)||IARA).name:w.id==='Você'?'Você':w.id;
const rosto=(w,s)=>w.t==='a'?face(AG(w.id)||IARA,s):face({name:w.id==='Você'?((st.perfil||{}).nome||'Heitor Saraiva'):w.id},s);
/* "Atrasado" é só quando a data do projeto passou. Tarefa atrasada ou esperando você é aviso, com o motivo e o caminho */
function saude(p){const L=tasksOf(p),n=pc(p),d=dif(p.due),at=L.filter(late),vc=L.filter(window.TKX.needMe||(t=>t.c==='voce')),tt=t=>({id:t.id,t:t.t});
 if(n===100&&prog(p).t)return {k:'fim',s:'Pronto',m:'Todas as tarefas foram feitas.',o:3};
 if(d<0)return {k:'late',s:'Atrasado',m:`O prazo passou ${days(dia(p.due))}.`,t:(at[0]||vc[0])&&tt(at[0]||vc[0]),o:0};
 if(vc.length)return {k:'risk',s:'Espera você',m:vc.length===1?'1 tarefa espera você:':`${vc.length} tarefas esperam você:`,t:tt(vc[0]),o:1};
 if(at.length)return {k:'risk',s:'Em risco',m:at.length===1?'1 tarefa passou do prazo:':`${at.length} tarefas passaram do prazo:`,t:tt(at[0]),o:1};
 if(!prog(p).t)return {k:'ok',s:'Sem tarefas',m:'Ainda sem tarefas. Abra e crie a primeira.',o:2};
 return {k:'ok',s:'No prazo',m:resumo(p).split('. ')[0].replace(/\.$/,'')+'.',o:2}}
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
/* a régua vai do projeto que começou primeiro ao que termina por último, com a linha de hoje */
function regua(L){let a=Math.min(-7,...L.map(p=>Math.round((ini(p)-hoje())/DIA))),z=Math.max(14,...L.map(p=>dif(p.due)));const w=z-a;a-=w*.02;z+=w*.12;const x=d=>Math.max(0,Math.min(100,(d-a)/(z-a)*100));
 const tk=[];const pa=w>120?30:w>50?14:7;const d0=hoje();for(let i=Math.ceil(a);i<=z;i++){const d=new Date(+d0+i*DIA+36e5*3);if(pa===30?d.getDate()===1:pa===14?d.getDate()===1||d.getDate()===15:d.getDay()===1)if(Math.abs(x(i)-x(0))>5&&x(i)<97)tk.push([x(i),`${d.getDate()} ${MESES[d.getMonth()]}`])}
 return {x,tk}}
const barra=(p,R)=>{const i=Math.round((ini(p)-hoje())/DIA),d=dif(p.due),n=pc(p),l=R.x(i),r=R.x(d),el=Math.max(0,Math.min(100,(0-i)/Math.max(1,d-i)*100));
 return `<span class="pjr-t" style="--l:${l}%;--w:${Math.max(2.5,r-l)}%;--p:${n}%;--e:${el}%" role="img" aria-label="${n}% pronto. Começou em ${fData(ini(p)).slice(0,5)}, termina em ${fData(dia(p.due)).slice(0,5)}, ${days(dia(p.due))}"><span class="b"><i></i></span><span class="f"><b>${fData(dia(p.due)).slice(0,5)}</b> ${days(dia(p.due))}</span></span>`};
const FL=[['todos','Todos'],['at','Pedem atenção'],['ok','No ritmo']];
PAGES['tarefas-projetos']=()=>{const x=X(),ed=can('responder'),A_=x.pj.map(p=>[p,saude(p)]).sort((a,b)=>a[1].o-b[1].o||dia(a[0].due)-dia(b[0].due)),at=A_.filter(z=>z[1].o<2),ok=A_.filter(z=>z[1].o>=2),f=FL.some(z=>z[0]===x.pf)?x.pf:'todos',L=f==='at'?at:f==='ok'?ok:A_,arq=x.arq||[];
 const rod=arq.length?`<button class="lk pjr-arq" data-act="pj-arq">${x.verArq?'Esconder':'Ver'} ${arq.length===1?'1 projeto arquivado':arq.length+' projetos arquivados'}</button>${x.verArq?`<ul class="pjr-al">${arq.map(p=>`<li>${ic('archive','s')}<b>${esc(p.n)}</b><span class="small">${pc(p)}% pronto</span><button class="btn g sm" data-act="pj-volta" data-id="${p.id}">Trazer de volta</button></li>`).join('')}</ul>`:''}`:'';
 if(!x.pj.length)return head('tarefas-projetos')+emptyState('folder-kanban',arq.length?'Nenhum projeto ativo':'Nenhum projeto ainda','Junte tarefas de pessoas e IAgentes num objetivo só, com um prazo. Aqui você vê o andamento de todos na mesma régua.',ed?`<button class="btn p" data-act="pj-new">${ic('plus','s')}Criar o primeiro projeto</button>`:'')+rod;
 const R=regua(A_.map(z=>z[0]));
 const row=([p,h])=>{const g=prog(p),ppl=[p.lead,...tasksOf(p).map(t=>t.who)].filter((v,i,a)=>a.findIndex(z=>z.t===v.t&&z.id===v.id)===i),pu=ppl.slice(0,4);
  return `<li class="pjr k-${h.k} ${x.novo===p.id?'novo':''}" id="pjr-${p.id}" style="--c:${cor(p)}"><button class="pjr-o" data-act="pj-open" data-id="${p.id}" aria-label="Abrir o projeto ${esc(p.n)}. ${pc(p)}% pronto, prazo ${days(dia(p.due))}. ${esc(h.s)}."></button>
   <span class="pjr-i">${ic(ICONS_[p.i])}</span><span class="pjr-n"><b>${esc(p.n)}</b><span class="m">${h.k==='ok'||h.k==='fim'?'':`<i class="k-${h.k}"></i>`}<span>${esc(h.m)}${h.t?` <a href="#tarefa-${h.t.id}">${esc(h.t.t)}</a>`:''}</span></span></span>
   ${barra(p,R)}
   <span class="pjr-g"><b>${pc(p)}%</b><span>${g.d} de ${g.t}</span></span>
   <span class="pjr-p" data-tip="${esc(ppl.map(nomeW).join(', '))}">${pu.map(w=>rosto(w,26)).join('')}${ppl.length>4?`<span class="mais">+${ppl.length-4}</span>`:''}</span>${ic('chevron-right','s')}</li>`};
 const eixo=`<div class="pjr-e" aria-hidden="true"><span class="pjr-t">${R.tk.map(([l,t])=>`<em style="left:${l}%">${t}</em>`).join('')}<em class="h" style="left:${R.x(0)}%">hoje</em></span></div>`;
 const gr=(t,G)=>G.length?`<li class="pjr-gh" role="presentation"><h2>${t}</h2></li>${G.map(row).join('')}`:'';
 return head('tarefas-projetos')+`<div class="fq-bar pjr-bar" role="group" aria-label="Mostrar projetos"><span class="cx-st">${FL.map(([k,l])=>`<button data-act="pj-f" data-k="${k}" aria-pressed="${f===k}">${l}<b class="num">${k==='todos'?A_.length:k==='at'?at.length:ok.length}</b></button>`).join('')}</span><span class="sp"></span><span class="pjr-lg"><i></i>já feito<i class="v"></i>falta fazer</span></div>
 <div class="pjr-w" style="--h:${R.x(0)}%">${L.length?`${eixo}<ul class="pjr-l">${f==='todos'?gr('Pedem atenção',at)+gr('No ritmo',ok):L.map(row).join('')}</ul>`:`<p class="pjr-0">${f==='at'?'Nenhum projeto pede atenção agora.':'Nenhum projeto nesta lista.'} <button class="lk" data-act="pj-f" data-k="todos">Mostrar todos</button></p>`}</div>${rod}`};

DRAWERS['pj']=d=>{const p=PJ(d.id);if(!p)return null;const g=prog(p),h=saude(p),n=pc(p),L=tasksOf(p).slice().sort((a,b)=>(b.c==='voce')-(a.c==='voce')||(late(b)-late(a))),R=regua([p]),ed=can('responder');
 return {t:p.n,icon:ICONS_[p.i],b:`<div style="--c:${cor(p)};--h:${R.x(0)}%"><p class="pjd-m"><span class="pj-hl h-${h.k==='fim'?'ok':h.k}">${h.s}</span><span>${esc(p.d)}</span></p>
 <div class="pjd-r"><span class="pjr-g"><b>${n}%</b><span>${g.d} de ${g.t} tarefas</span></span><div class="pjr-w"><div class="pjr-e" aria-hidden="true"><span class="pjr-t"><em class="h" style="left:${R.x(0)}%">hoje</em></span></div>${barra(p,R)}</div></div>
 <div class="pj-up">${face(IARA,24)}<div><b style="font-size:13px;font-weight:500">Resumo da Iara</b><div>${esc(resumo(p))}</div></div></div>
 <dl class="kv" style="margin-bottom:18px"><dt>Responsável</dt><dd><span class="row" style="gap:8px">${rosto(p.lead,22)}${esc(nomeW(p.lead))}</span></dd><dt>Prazo</dt><dd>${fData(dia(p.due))}, ${days(dia(p.due))}</dd>${p.tags.length?`<dt>Áreas</dt><dd><div class="chips">${p.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></dd>`:''}</dl>
 <h3 class="sec-title" style="margin-bottom:10px">Tarefas abertas e recentes</h3><div class="pj-list">${L.map(t=>`<a href="#tarefa-${t.id}" data-act="closedrawer">${rosto(t.who,26)}<span class="tx"><b>${esc(t.t)}</b><span class="small">${colN(t.c)} · ${esc(nomeW(t.who))}</span></span><span class="small num ${late(t)?'tk-late':''}">${late(t)?'atrasada, ':''}${t.due.slice(0,5)}</span></a>`).join('')||'<p class="small">Nenhuma tarefa aberta. Crie a primeira.</p>'}</div>
 ${p.xd?`<p class="small" style="margin-top:10px">E mais ${p.xd} tarefas concluídas antes.</p>`:''}</div>`,
 f:ed?`<button class="btn g" data-act="pj-del" data-id="${p.id}">${ic('archive','s')}Arquivar</button><button class="btn g" data-act="pj-edit" data-id="${p.id}">${ic('pencil','s')}Editar</button><span style="flex:1"></span><button class="btn p" data-act="pj-task" data-id="${p.id}">${ic('plus','s')}Nova tarefa aqui</button>`:`<button class="btn s" data-act="closedrawer">Fechar</button>`}};

MODALS['pj-new']=m=>{const o=O(),opts=[['p:Você','Eu'],...o.members.filter(x=>!/^Você/.test(x.n)).map(x=>[`p:${x.n}`,x.n]),...o.agents.map(a=>[`a:${a.id}`,a.name+' (IAgente)'])],e=m.e||{},er=k=>e[k]?`<span class="err" id="pj-e${k}">${ic('circle-alert','s')}${esc(e[k])}</span>`:'';
 return {t:m.id?'Editar projeto':'Novo projeto',b:`<div data-semsalvo><div class="field"><label for="pj-n">Nome do projeto</label><input class="inp ${e.n?'bad':''}" id="pj-n" placeholder="ex.: Páscoa 2027" value="${esc(m.n||'')}" ${e.n?'aria-invalid="true" aria-describedby="pj-en"':''}>${er('n')}</div>
 <div class="field"><label for="pj-d">Para que serve (opcional)</label><input class="inp" id="pj-d" value="${esc(m.d||'')}" placeholder="ex.: Ovos, kits e encomendas da Páscoa"></div>
 <div class="grid2"><div class="field"><label for="pj-l">Responsável</label><select class="inp" id="pj-l">${opts.map(([v,l])=>`<option value="${esc(v)}" ${m.l===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="pj-p">Prazo</label><input class="inp ${e.p?'bad':''}" id="pj-p" inputmode="numeric" value="${esc(m.p==null?fData(plusDays(30)):m.p)}" ${e.p?'aria-invalid="true" aria-describedby="pj-ep"':''}>${er('p')}</div></div>
 <div class="field"><span class="lbl">Cor</span><div class="cl-dots" role="radiogroup" aria-label="Cor do projeto">${COLORS.map(([c,l],i)=>`<label style="--c:${c}" data-tip="${l}"><input type="radio" name="pj-c" value="${i}" ${i===(m.c==null?4:m.c)?'checked':''} aria-label="${l}"></label>`).join('')}</div></div></div>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pj-make">${m.id?'Salvar':'Criar projeto'}</button>`}};
const mostra=id=>{X().novo=id;setTimeout(()=>{const e=document.getElementById('pjr-'+id);if(e)e.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},60);setTimeout(()=>{if(X().novo===id)X().novo=''},1800)};
Object.assign(A,{
 'pj-f'(el){X().pf=el.dataset.k;render()},
 'pj-open'(el){openDrawer({k:'pj',id:el.dataset.id})},
 'pj-new'(){openModal({k:'pj-new'});focusSoon('#pj-n')},
 'pj-edit'(el){const p=PJ(el.dataset.id);st.drawer=null;openModal({k:'pj-new',id:p.id,n:p.n,d:p.d,l:p.lead.t+':'+p.lead.id,p:fData(dia(p.due)),c:p.c});focusSoon('#pj-n',1)},
 'pj-make'(){const m=st.modal,x=X(),g=i=>document.getElementById(i).value.trim();m.n=g('pj-n');m.d=g('pj-d');m.l=g('pj-l');m.p=g('pj-p');m.c=+(document.querySelector('input[name=pj-c]:checked')||{value:4}).value;
  const e={},q=CAMPO.aceita('data',m.p),old=m.id&&PJ(m.id);if(!m.n)e.n='Dê um nome ao projeto.';else if(x.pj.some(z=>z!==old&&hoNorm(z.n)===hoNorm(m.n)))e.n='Já existe um projeto com esse nome.';
  let due=null;if(!m.p)e.p='Escolha uma data para terminar.';else if(!q.ok)e.p=q.m;else{due=parseD(q.v);if(due<hoje()&&!(old&&+dia(old.due)===+due))e.p='Esse dia já passou.'}
  if(Object.keys(e).length){m.e=e;render();focusSoon(e.n?'#pj-n':'#pj-p',1);return}
  const [lt,lid]=m.l.split(/:(.+)/),lead={t:lt,id:lid};st.modal=null;
  if(old){const a={n:old.n,d:old.d,lead:old.lead,due:old.due,c:old.c};Object.assign(old,{n:m.n,d:m.d,lead,due,c:m.c});mostra(old.id);render();toast(`“${m.n}” atualizado`,()=>{Object.assign(old,a);render()});return}
  const p={id:'pj'+Date.now().toString(36),n:m.n,d:m.d||'Projeto novo.',c:m.c,i:0,lead,ini:new Date(),due,xd:0,xt:0,up:'Projeto criado agora. Adicione as primeiras tarefas e eu acompanho o andamento.',tags:[]};x.pj.push(p);x.pf='todos';mostra(p.id);if(st.route!=='tarefas-projetos')go('tarefas-projetos');else render();toast(`Projeto “${m.n}” criado`,()=>{x.pj=x.pj.filter(z=>z!==p);render()})},
 'pj-del'(el){const x=X(),p=PJ(el.dataset.id),i=x.pj.indexOf(p);x.arq=x.arq||[];x.pj.splice(i,1);x.arq.unshift(p);st.drawer=null;render();toast(`“${p.n}” foi para os arquivados`,()=>{x.arq=x.arq.filter(z=>z!==p);x.pj.splice(i,0,p);render()})},
 'pj-arq'(){const x=X();x.verArq=!x.verArq;render()},
 'pj-volta'(el){const x=X(),i=x.arq.findIndex(p=>p.id===el.dataset.id),p=x.arq.splice(i,1)[0];x.pj.push(p);mostra(p.id);render();toast(`“${p.n}” voltou para os ativos`,()=>{x.pj=x.pj.filter(z=>z!==p);x.arq.splice(i,0,p);render()})}
});
}
