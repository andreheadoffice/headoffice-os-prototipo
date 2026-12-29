/* v3.12 Iara em tela cheia, como conversar com o Claude: conversas à esquerda, conversa no centro, o que ela está fazendo à direita. Dados fictícios. */
(function(){
const IA='img/iara.jpg';
const MOBQ=()=>matchMedia('(max-width:767px)').matches;
const D=()=>{if(st.ix)return st.ix;st.ix={cur:'agora',view:'conv',panel:true,q:'',draft:'',busy:null,open:{},list:[
 {id:'agora',t:'Conversa de agora',g:'Hoje',live:1},
 {id:'gui',t:'Resposta para o Guilherme sobre embalagens',g:'Hoje',h:'10:40'},
 {id:'vend',t:'Relatório de vendas de dezembro',g:'Hoje',h:'10:12'},
 {id:'esc',t:'Escala do fim de semana',g:'Hoje',h:'08:40'},
 {id:'kit',t:'Campanha do kit festa',g:'Ontem'},
 {id:'luna',t:'Treinar a Luna com o cardápio novo',g:'Ontem'},
 {id:'nat',t:'Pedidos de Natal: quem falta pagar',g:'Esta semana'},
 {id:'seg',t:'Rotina da segunda-feira',g:'Fixadas',pin:1}],
 msgs:{
 gui:[{who:'me',t:'Prepara uma resposta para o Guilherme sobre as embalagens e me mostra antes de enviar',tm:'10:31'},
  {who:'ag',tm:'10:32',t:'Li a conversa com o Guilherme e o orçamento da Embalagens Sul. Ele pergunta quando as caixas de bolo chegam e se dá para trocar o tamanho.',steps:[['Li a conversa com o Guilherme','12 mensagens, de seg a hoje'],['Abri o orçamento da Embalagens Sul','PDF, 2 páginas'],['Conferi o estoque de caixas','planilha Estoque · dezembro'],['Escrevi a resposta','no tom das suas mensagens']],secs:12,
   t2:'Pelo orçamento, a entrega é na sexta de manhã, e a caixa de 25 cm tem o mesmo preço. Escrevi assim:',draft:{to:'Guilherme',ch:'WhatsApp',t:'Oi, Guilherme! As caixas de bolo saem na quinta e chegam aí na sexta de manhã. Dá para trocar para a de 25 cm sem mudar o preço. Te mando a nota assim que sair.'},file:['Orçamento Embalagens Sul.pdf','pdf']},
  {who:'me',t:'Manda e cria uma tarefa para conferir a entrega na sexta',tm:'10:38',rx:'👍'},
  {who:'ag',tm:'10:40',sent:'Enviado para Guilherme às 10:39',t:'Pronto, a mensagem foi. Deixei a tarefa "Conferir entrega das embalagens" para você na sexta às 9h, e aviso se a transportadora mudar o horário.'}],
 vend:[{who:'me',t:'Fecha o relatório de vendas de dezembro até agora',tm:'10:05'},{who:'ag',tm:'10:12',t:'Dezembro está em R$ 86.400, 72% da meta de R$ 120.000, com 10 dias pela frente. O kit festa é o que mais vende: 31 pedidos a mais que na semana passada.',steps:[['Somei os pedidos do site e do WhatsApp','1.284 pedidos'],['Comparei com novembro','+14%'],['Montei a planilha','3 abas']],secs:8,file:['Vendas de dezembro.xlsx','xls']}],
 esc:[{who:'me',t:'Monta a escala do fim de semana com quem pode',tm:'08:31'},{who:'ag',tm:'08:40',t:'A escala está nas Tarefas: Paula e Carla no sábado, Rita no domingo de manhã. Ninguém passou de 8 horas no dia.'}],
 kit:[{who:'me',t:'Escreve a campanha do kit festa para o Instagram',tm:'ontem'},{who:'ag',tm:'ontem',t:'Fiz três versões curtas, todas com o preço e o link do pedido. Estão no Marketing, esperando seu ok para publicar.'}],
 luna:[{who:'me',t:'Ensina o cardápio novo para a Luna',tm:'ontem'},{who:'ag',tm:'ontem',t:'A Luna já sabe os 18 itens novos e os preços. Testei com 5 perguntas de cliente e ela acertou todas.'}],
 nat:[{who:'me',t:'Quem ainda não pagou os pedidos de Natal?',tm:'seg'},{who:'ag',tm:'seg',t:'Faltam 6 clientes, somando R$ 1.140. Posso mandar um lembrete gentil para cada um, mas só depois do seu ok.'}],
 seg:[{who:'ag',tm:'seg',t:'Toda segunda às 8h eu mando o resumo da semana: vendas, conversas que pedem você e o que os IAgentes fizeram.'}]},
 pan:{
 gui:{now:{t:'Conferir entrega das embalagens',s:'tarefa para sexta, 9h',p:66,st:[['ok','Mensagem enviada ao Guilherme'],['ok','Tarefa criada em Tarefas'],['run','Pedindo o rastreio à transportadora']]},files:[['Orçamento Embalagens Sul.pdf','pdf'],['Estoque · dezembro','xls']],read:[['message-circle','Conversa com Guilherme','WhatsApp'],['file-text','Orçamento Embalagens Sul','e-mail de 19/12'],['database','Estoque · dezembro','Dados']],done:[['send','1 mensagem enviada'],['list-checks','1 tarefa criada']]},
 vend:{files:[['Vendas de dezembro.xlsx','xls']],read:[['shopping-bag','Pedidos do site e do WhatsApp','Dados'],['target','Meta de dezembro','Negócio']],done:[['file-text','1 planilha criada']]}}};return st.ix};
const L=id=>{const d=D();if(id==='agora')return convo('iara');return d.msgs[id]||(d.msgs[id]=[])};
const esc2=s=>esc(String(s));
function fileCard(n,k,big){return `<button class="ix-file ${big?'big':''}" data-act="ix-file" data-n="${esc2(n)}" data-k="${k}"><span class="ix-th ${k}">${k==='pdf'?'<i></i><i></i><i></i><b>PDF</b>':'<em></em><em></em><em></em><em></em><b>XLS</b>'}</span><span class="ix-fn">${esc2(n)}<small>${k==='pdf'?'PDF · 2 páginas · 180 KB':'Planilha · 3 abas'}</small></span>${ic('download','s')}</button>`}
function stepsHtml(m,i){const d=D(),k=d.cur+':'+i,open=d.open[k];return `<div class="ix-steps ${open?'open':''}"><button class="ix-sb" data-act="ix-steps" data-k="${k}" aria-expanded="${!!open}">${ic('list-checks','s')}<span>Fiz ${m.steps.length} passos</span><small>${m.secs||4} s</small>${ic('chevron-down','s')}</button>${open?`<ol>${m.steps.map(([a,b])=>`<li><i>${ic('check','s')}</i><span>${esc2(a)}${b?`<small>${esc2(b)}</small>`:''}</span></li>`).join('')}</ol>`:''}</div>`}
function msgHtml(m,i){if(m.who==='sys')return `<div class="ix-day">${esc2(m.t)}</div>`;
 if(m.who==='me')return `<div class="ix-u ${m.fresh?'in':''}"><div>${esc2(m.t)}</div>${m.rx&&(m.rx.ag||typeof m.rx==='string')?`<span class="ix-rx">${typeof m.rx==='string'?m.rx:m.rx.ag}</span>`:''}</div>`;
 const link=m.link?`<button class="btn s sm ix-go" data-act="ix-link" data-r="${m.link[0]}">${esc2(m.link[1])}${ic('arrow-right','s')}</button>`:'';
 return `<div class="ix-a ${m.fresh?'in':''}"><img class="ix-av" src="${IA}" alt=""><div class="ix-ab">${m.sent?`<div class="ix-sent">${ic('check','s')}${esc2(m.sent)}</div>`:''}${m.audio?vpHtml('ixa-'+((st.ix&&st.ix.cur)||'agora')+'-'+i,m.audio===1?45:8,{tr:esc2(m.t),who:'Iara'}):`<p>${esc2(m.t)}</p>`}${m.steps?stepsHtml(m,i):''}${m.t2?`<p>${esc2(m.t2)}</p>`:''}${m.draft?`<div class="ix-draft"><div class="ix-dh">${ic('message-circle','s')}<b>Rascunho para ${esc2(m.draft.to)}</b><span>${esc2(m.draft.ch)} · em seu nome</span></div><p>${esc2(m.draft.t)}</p><div class="ix-da">${m.draft.done?`<span class="ix-sent">${ic('check','s')}Enviado</span>`:`<button class="btn g sm" data-act="ix-edit">${ic('pencil','s')}Editar</button><button class="btn p sm" data-act="ix-senddraft" data-i="${i}">${ic('send','s')}Enviar como Heitor</button>`}</div></div>`:''}${m.file?fileCard(m.file[0],m.file[1]):''}${link}
  <div class="ix-acts"><button data-act="ix-copy" data-i="${i}" aria-label="Copiar" data-tip="Copiar">${ic('copy','s')}</button><button data-act="ix-fb" data-v="1" aria-label="Boa resposta" data-tip="Boa resposta">${ic('thumbs-up','s')}</button><button data-act="ix-fb" data-v="0" aria-label="Resposta ruim" data-tip="Resposta ruim">${ic('thumbs-down','s')}</button><span class="ix-tm">${esc2(m.tm||'')}</span></div></div></div>`}
function liveHtml(){const b=D().busy;if(!b||b.id!==D().cur)return '';const S=['Lendo sua mensagem','Olhando o que está acontecendo no escritório','Escrevendo a resposta'];
 return `<div class="ix-a in"><img class="ix-av" src="${IA}" alt=""><div class="ix-ab"><div class="ix-livebox">${S.map((s,k)=>`<span class="${k<b.step?'ok':k===b.step?'run':''}">${k<b.step?ic('check','s'):k===b.step?ic('loader-circle','s'):'<i></i>'}${s}</span>`).join('')}</div></div></div>`}
function listHtml(){const d=D(),q=(d.q||'').toLowerCase();const groups={};d.list.filter(c=>!q||c.t.toLowerCase().includes(q)).forEach(c=>{(groups[c.g]=groups[c.g]||[]).push(c)});
 const order=['Fixadas','Hoje','Ontem','Esta semana'];
 return `<aside class="ix-side" aria-label="Conversas com a Iara"><div class="ix-sh"><span class="ix-brand"><img src="${IA}" alt="">Iara</span>${MOBQ()?`<button class="iconbtn" data-act="ix-exit" aria-label="Sair da tela cheia">${ic('x','s')}</button>`:''}</div>
 <button class="ix-new" data-act="ix-new">${ic('square-pen','s')}Nova conversa</button><div class="search ix-q">${ic('search','s')}<input class="inp" id="ix-q" placeholder="Buscar nas conversas" value="${esc2(d.q||'')}" data-act-input="ix-q" aria-label="Buscar nas conversas"></div>
 ${order.filter(g=>groups[g]).map(g=>`<div class="ix-grp"><span class="ix-gh">${g}</span>${groups[g].map(c=>`<button class="ix-ci ${c.id===d.cur?'on':''}" data-act="ix-open" data-id="${c.id}">${c.pin?ic('pin','s'):''}<span>${esc2(c.t)}</span>${(d.busy&&d.busy.id===c.id)?'<i class="ix-run" aria-label="Trabalhando"></i>':c.h?`<small>${c.h}</small>`:''}</button>`).join('')}</div>`).join('')||'<p class="ix-none">Nenhuma conversa com esse nome.</p>'}
 <div class="ix-me"><span class="ini">HS</span><span>Heitor Saraiva<small>${esc2(O().name)}</small></span></div></aside>`}
function panelHtml2(sheet){const d=D(),p=d.pan[d.cur]||{},b=d.busy&&d.busy.id===d.cur;
 const now=b?{t:'Respondendo você',s:'agora',p:Math.round((d.busy.step+1)/3*100),st:['Lendo sua mensagem','Olhando o escritório','Escrevendo a resposta'].map((x,k)=>[k<d.busy.step?'ok':k===d.busy.step?'run':'wait',x])}:p.now;
 const read=p.read||[['layout-dashboard',routeName(st.ixFrom||'inicio'),'a tela em que você estava']];
 return `<aside class="ix-panel ${sheet?'sheet':''}" aria-label="O que a Iara está fazendo">${sheet?'<span class="ix-grab"></span>':''}<div class="ix-ph"><b>O que a Iara está fazendo</b><button class="iconbtn" data-act="ix-panel" aria-label="Fechar painel">${ic('x','s')}</button></div>
 ${now?`<section class="ix-pc now"><span class="ix-pl">Agora</span><div class="ix-task"><i class="ix-run"></i><span>${esc2(now.t)}<small>${esc2(now.s)}</small></span></div><div class="ix-prog"><i style="width:${now.p}%"></i></div><ol class="ix-pst">${now.st.map(([s,t])=>`<li class="${s}">${s==='ok'?ic('check','s'):s==='run'?ic('loader-circle','s'):'<i></i>'}${esc2(t)}</li>`).join('')}</ol></section>`:`<section class="ix-pc idle"><span class="ix-pl">Agora</span><p class="ix-idle">${ic('circle-check','s')}Nada em andamento nesta conversa.</p></section>`}
 <section class="ix-pc"><span class="ix-pl">Arquivos desta conversa</span>${(p.files||[]).length?`<div class="ix-files">${p.files.map(([n,k])=>fileCard(n,k,1)).join('')}</div>`:'<p class="ix-idle">Os arquivos que a Iara criar ou ler aparecem aqui.</p>'}</section>
 <section class="ix-pc"><span class="ix-pl">O que ela leu</span><ul class="ix-src">${read.map(([i,t,s])=>`<li>${ic(i,'s')}<span>${esc2(t)}</span><small>${esc2(s)}</small></li>`).join('')}</ul></section>
 ${(p.done||[]).length?`<section class="ix-pc"><span class="ix-pl">Feito nesta conversa</span><ul class="ix-done">${p.done.map(([i,t])=>`<li>${ic(i,'s')}${esc2(t)}</li>`).join('')}</ul></section>`:''}</aside>`}
function composer(home){const d=D();return `<form class="ix-cmp" data-form="ix-send"><label class="sr" for="ix-in">Mensagem para a Iara</label><textarea class="ix-in" id="ix-in" rows="${home?2:1}" data-act-input="ix-draft" placeholder="${home?'Peça qualquer coisa ao seu time':'Responder à Iara'}">${esc2(d.draft||'')}</textarea><div class="ix-cr"><button type="button" class="iconbtn" data-act="chat-attach" aria-label="Anexar arquivo" data-tip="Anexar">${ic('plus','s')}</button><button type="button" class="iconbtn" data-act="pop" data-pop="chat-emoji" data-id="cmp" data-to="ix-in" aria-label="Inserir emoji" data-tip="Emoji">${ic('smile','s')}</button><span style="flex:1"></span><button type="button" class="iconbtn" data-act="chat-mic" aria-label="Falar em vez de digitar" data-tip="Falar">${ic('mic','s')}</button><button class="ix-send" type="submit" aria-label="Enviar" data-tip="Enviar · Enter">${ic('arrow-up','s')}</button></div></form><p class="ix-foot">A Iara pede seu ok antes de enviar algo em seu nome.</p>`}
function homeHtml(){const n=O().needs||[];const sug=[['message-circle','Responder quem está esperando',n.length?n.length+' coisas precisam de você':'nada esperando agora'],['target','Ver como estão as metas do mês','Negócio'],['list-checks','Organizar as tarefas de amanhã','Tarefas'],['sparkles','Escrever uma campanha para o fim de semana','Marketing']];
 const h=new Date().getHours(),sal=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 return `<div class="ix-home"><div class="ix-hello"><img src="${IA}" alt=""><h2>${sal}, Heitor.</h2><p>O que eu faço por você agora?</p></div><div class="ix-col">${composer(1)}</div><div class="ix-col ix-sug">${sug.map(([i,t,s])=>`<button class="ix-sc" data-act="ix-sug" data-t="${esc2(t)}">${ic(i,'s')}<span>${t}<small>${s}</small></span></button>`).join('')}</div></div>`}
PAGES['iara']=()=>{const d=D(),mob=MOBQ(),c=d.list.find(x=>x.id===d.cur)||{t:'Nova conversa'},msgs=L(d.cur),empty=!msgs.length;
 if(mob&&d.view==='list')return `<div class="ix" id="ix">${listHtml()}</div>`;
 const head=`<header class="ix-hd">${mob?`<button class="iconbtn" data-act="ix-list" aria-label="Conversas">${ic('arrow-left','s')}</button>`:''}<div class="ix-ht"><b>${esc2(empty?'Nova conversa':c.t)}</b><small>${d.busy&&d.busy.id===d.cur?'<i></i>Iara está trabalhando':'Iara · gerente do escritório'}</small></div><span style="flex:1"></span>${(!d.panel||mob)&&!empty?`<button class="iconbtn" data-act="ix-panel" aria-label="O que a Iara está fazendo" data-tip="O que ela está fazendo">${ic('list-checks','s')}</button>`:''}${mob?'':`<button class="iconbtn" data-act="ix-exit" aria-label="Sair da tela cheia" data-tip="Sair da tela cheia · Esc">${ic('minimize-2','s')}</button>`}</header>`;
 const main=`<section class="ix-main">${head}${empty?homeHtml():`<div class="ix-scroll" id="ixs"><div class="ix-thread">${msgs.map(msgHtml).join('')}${liveHtml()}</div></div>${composer()}`}</section>`;
 const side=mob?'':listHtml();const pan=!empty&&d.panel&&!mob?panelHtml2():'';const sheet=mob&&d.view==='panel'&&!empty?`<div class="ix-dim" data-act="ix-panel"></div>${panelHtml2(1)}`:'';
 const fs=d.file?`<aside class="ix-fsheet"><div class="ix-ph"><b>${esc2(d.file[0])}</b><span style="flex:1"></span><button class="iconbtn" data-act="ix-dl" aria-label="Baixar">${ic('download','s')}</button><button class="iconbtn" data-act="ix-fclose" aria-label="Fechar">${ic('x','s')}</button></div><div class="ix-doc"><div class="pg">${d.file[1]==='pdf'?`<h4>Embalagens Sul</h4><p class="muted-s">Orçamento nº 0412 · 19/12/2026</p><table><tr><th>Item</th><th>Qtd</th><th>Valor</th></tr><tr><td>Caixa de bolo 25 cm</td><td>300</td><td>R$ 540,00</td></tr><tr><td>Caixa de bolo 30 cm</td><td>200</td><td>R$ 420,00</td></tr><tr><td>Fita de cetim</td><td>20</td><td>R$ 96,00</td></tr></table><p class="muted-s">Entrega: sábado, 26/12, até 10h.</p><span class="hl">A Iara usou esta linha na resposta</span>`:`<h4>${esc2(d.file[0])}</h4><p class="muted-s">Planilha · 3 abas</p><table><tr><th>Semana</th><th>Pedidos</th><th>Total</th></tr><tr><td>1 a 7/12</td><td>402</td><td>R$ 27.300</td></tr><tr><td>8 a 14/12</td><td>431</td><td>R$ 29.100</td></tr><tr><td>15 a 21/12</td><td>451</td><td>R$ 30.000</td></tr></table>`}</div></div></aside>`:'';
 return `<div class="ix" id="ix">${side}${main}${fs||pan}${sheet}</div>`};
TITLES&&(TITLES['iara']='Iara');
/* ações */
function keepBottom(){requestAnimationFrame(()=>{const s=document.getElementById('ixs');if(s){s.scrollTop=s.scrollHeight}})}
function ixSend(text){const d=D(),id=d.cur;text=(text||'').trim();if(!text){focusSoon('#ix-in');return}if(d.busy){toast('A Iara ainda está respondendo. Já já ela termina.');return}
 if(id!=='agora'&&!d.list.some(x=>x.id===id)){d.list.unshift({id,t:text.length>42?text.slice(0,40)+'…':text,g:'Hoje',h:now()})}
 const list=L(id);list.forEach(m=>m.fresh=false);list.push({who:'me',t:text,tm:now(),fresh:true});d.draft='';d.busy={id,step:0};render();keepBottom();
 const T=matchMedia('(prefers-reduced-motion: reduce)').matches?.4:1;
 setTimeout(()=>{if(d.busy){d.busy.step=1;render();keepBottom()}},700*T);
 setTimeout(()=>{if(d.busy){d.busy.step=2;render();keepBottom()}},1500*T);
 setTimeout(()=>{const r=iaraReply(text,null);list.forEach(m=>m.fresh=false);list.push({who:'ag',t:r.t,tm:now(),link:r.link,fresh:true,steps:[['Li sua mensagem',''],['Olhei '+routeName(st.ixFrom||'inicio'),'e o que está aberto no escritório'],['Escrevi a resposta','']],secs:3});d.busy=null;
  const p=d.pan[id]||(d.pan[id]={});p.done=(p.done||[]).filter(x=>x[1]!=='Respondeu suas perguntas');p.done.push(['message-circle','Respondeu suas perguntas']);render();keepBottom()},2400*T)}
FORMS['ix-send']=()=>ixSend(D().draft);
INPUTS['ix-draft']=el=>{D().draft=el.value};
INPUTS['ix-q']=el=>{D().q=el.value;const pos=el.selectionStart;render();const n=document.getElementById('ix-q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}};
Object.assign(A,{
 'chat-full'(){st.pop=null;const d=D();d.cur='agora';d.view='conv';d.file=null;st.ixFrom=st.route==='iara'?(st.ixFrom||'inicio'):st.route;d.draft=st.chat.draft||'';st.chat.open=false;location.hash='iara'},
 'ix-exit'(){const back=st.ixFrom||'inicio';st.chat.open=true;st.chat.agent='iara';st.chat.draft=D().draft||'';location.hash=back},
 'ix-open'(el){const d=D();d.cur=el.dataset.id;d.view='conv';d.file=null;render();keepBottom()},
 'ix-new'(){const d=D();d.cur='n'+Date.now();d.view='conv';d.file=null;d.draft='';render();focusSoon('#ix-in')},
 'ix-list'(){D().view='list';render()},
 'ix-panel'(){const d=D();if(MOBQ()){d.view=d.view==='panel'?'conv':'panel'}else d.panel=!d.panel;render();keepBottom()},
 'ix-steps'(el){const d=D(),k=el.dataset.k;d.open[k]=!d.open[k];const s=document.getElementById('ixs'),y=s?s.scrollTop:0;render();const s2=document.getElementById('ixs');if(s2)s2.scrollTop=y},
 'ix-file'(el){const d=D();d.file=[el.dataset.n,el.dataset.k];const s=document.getElementById('ixs'),y=s?s.scrollTop:0;render();const s2=document.getElementById('ixs');if(s2)s2.scrollTop=y},
 'ix-fclose'(){D().file=null;render();keepBottom()},
 'ix-dl'(){toast('No protótipo, o arquivo não baixa. Na versão real, salva no seu computador.')},
 'ix-sug'(el){ixSend(el.dataset.t)},
 'ix-copy'(el){toast('Resposta copiada')},
 'ix-fb'(el){toast(el.dataset.v==='1'?'Obrigado. A Iara guarda o que funcionou.':'Anotado. Conte o que faltou na próxima mensagem.')},
 'ix-edit'(){toast('Abra o rascunho para editar antes de enviar.')},
 'ix-senddraft'(el){const m=L(D().cur)[+el.dataset.i];if(m&&m.draft){m.draft.done=true;render();toast('No protótipo, nada é enviado de verdade.')}},
 'ix-link'(el){st.chat.open=true;st.chat.agent='iara';location.hash=el.dataset.r}});
/* atalho: Esc sai da tela cheia quando nada mais está aberto */
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&st.route==='iara'&&!st.pop&&!st.modal&&!st.drawer&&!st.palette){e.stopPropagation();if(D().file){A['ix-fclose']();return}A['ix-exit']()}},true);
})();
/* altura: ocupa a moldura inteira, sem a moldura rolar; no celular, desconta a barra de baixo */
(function(){function fit(){if(st.route!=='iara')return;const f=document.querySelector('.frame'),x=document.getElementById('ix');if(!f||!x)return;let nb=0;if(matchMedia('(max-width:767px)').matches){const n=document.querySelector('.bnav,.mnav,nav.bottom,#bnav');const cand=n||[...document.querySelectorAll('body > *')].find(e=>{const cs=getComputedStyle(e),r=e.getBoundingClientRect();return cs.position==='fixed'&&r.bottom>=innerHeight-1&&r.height<120&&r.width>=innerWidth-2});if(cand)nb=cand.getBoundingClientRect().height}const fr=f.getBoundingClientRect();const xt=x.getBoundingClientRect().top+f.scrollTop,cp=x.closest('.content'),pb=cp?parseFloat(getComputedStyle(cp).paddingBottom)||0:0,room=fr.top+f.clientTop+f.clientHeight-xt-pb;x.style.height=Math.max(320,Math.min(room,innerHeight-nb-xt-6))+'px'}
const r0=window.render;window.render=render=function(){const o=r0.apply(this,arguments);fit();return o};addEventListener('resize',fit)})();
