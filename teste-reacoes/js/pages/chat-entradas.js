/* 3.29 Portas de entrada da conversa em tela cheia: cartão do Início, página do IAgente, balão e busca.
   Tudo por fora: nenhum arquivo dessas telas foi editado. Conversar é com a equipe; Testar conversa é como um cliente veria. */
(function(){
const C=window.CHATV,isIx=C.isIx,E=s=>esc(String(s==null?'':s)),art=a=>a.pron==='ela'?'a':'o';
/* balão: botão de tela cheia para todos, não só para a Iara */
const chat0=chatHtml;
window.chatHtml=chatHtml=function(){let h=chat0();const a=AG(st.chat.agent);if(!st.chat.open||!a||a.id==='iara')return h;
 const b=`<button class="iconbtn" data-act="chat-full" aria-label="Abrir a conversa ${E(a.name)} em tela cheia" data-tip="Tela cheia">${ic('maximize-2')}</button>`;
 return h.includes('data-act="chat-full"')?h:h.replace('<button class="iconbtn" data-act="pop" data-pop="chat-more"',b+'<button class="iconbtn" data-act="pop" data-pop="chat-more"')};
const more0=POPS['chat-more'];
POPS['chat-more']=function(p){const h=more0(p);return h.includes('data-act="chat-full"')?h:`<button class="pi" data-act="chat-full">${ic('maximize-2')}Abrir em tela cheia</button><hr>`+h};
/* no balão, o que pede botão, tabela ou arquivo vira um atalho para a conversa inteira */
const cm0=cmHtml;
window.cmHtml=cmHtml=function(m,a,i,l){if(m&&m.who==='ag'&&!m.link&&a&&String(i).indexOf(':')<0&&(m.card==='publicar'||m.draft||m.chart||m.table||m.file||m.app||m.list)&&l===convo(a.id)){const r=a.id==='iara'?'iara':'chat-'+a.id,open=m.card==='publicar'&&a.status==='rascunho';m={...m,link:[r,open?'Ver o que falta':m.file&&!m.chart&&!m.table?'Ver o arquivo':'Ver tudo']}}
 return cm0(m,a,i,l).replace(/R\$ (?=\d)/g,'R$\u00a0')};
/* as respostas curtas do balão são as mesmas da tela cheia */
const rep0=agentReply;
window.agentReply=agentReply=function(a,t){try{return C.responde(a.id,t).t}catch(_){return rep0(a,t)}};
/* no balão vem a resposta inteira, com os botões dela, e não só o texto */
window.agentMsg=(a,t)=>{try{return C.responde(a.id,t)}catch(_){return {t:rep0(a,t)}}};
/* quem já está na tela cheia continua nela quando outra parte pede para abrir a conversa */
const open0=openChat;
window.openChat=openChat=function(id,draft,ctx){if(isIx(st.route)&&!ctx&&AG(id)){C.vai(id,'agora',draft);return}
 if(isIx(st.route)){const f=C.S().from;st.pop=null;open0(id,draft,ctx);const k=st.chat;go(f&&!isIx(f)?f:'inicio');k.open=true;return}
 return open0(id,draft,ctx)};
/* Início e página do IAgente: Conversar abre a tela cheia */
A['hm-chat']=el=>C.vai(el.dataset.id,'agora');
A['ag-chat']=el=>C.vai(el.dataset.id,'agora');
const pg0=PAGES['agente-'];
PAGES['agente-']=function(id){const h=pg0.apply(this,arguments),a=AG(String(id).split('/')[0]);if(!a||typeof h!=='string'||h.includes('cj-talk'))return h;
 const b=`<button class="btn s cj-talk" data-act="ag-chat" data-id="${a.id}" data-tip="Só a sua equipe vê">${ic('message-circle','s')}Conversar</button>`;
 return h.replace(/(<div class="ag-acts"[^>]*>)/,'$1'+b)};
const ap0=POPS['agentpage'];
if(ap0)POPS['agentpage']=function(p){const a=AG(p.id);return a?`<button class="pi" data-act="ag-chat" data-id="${a.id}">${ic('message-circle')}<span>Conversar com ${art(a)} ${E(a.name)}<span class="sub">Só a sua equipe vê</span></span></button><hr>`+ap0(p):''};
/* busca: a conversa com cada um e o histórico pelo título */
SEARCH.push(()=>[IARA,...O().agents].flatMap(a=>{const r=a.id==='iara'?'iara':'chat-'+a.id;return [[r,`Conversar com ${art(a)} ${a.name}`,'message-circle','IAgentes'],...(a.id==='iara'?[]:C.B(a.id).list.filter(c=>c.id!=='agora').map(c=>[r+'/'+c.id,`${a.name} › ${c.t}`,'message-square','Conversas']))]}));
})();
