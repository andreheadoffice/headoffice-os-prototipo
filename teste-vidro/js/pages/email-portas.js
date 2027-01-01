/* As outras portas do editor de e-mail: Marketing (Criativos), CRM (página do lead), canal E-mail do IAgente e Configurações > E-mails dos IAgentes.
   O editor é o mesmo (js/pages/email.js). Aqui só se diz de onde vêm as variáveis, o que o botão principal faz e para onde volta.
   Tudo fictício: nenhum e-mail sai de verdade. */
(function(){
const $=(s,r)=>(r||document).querySelector(s);
const T=(n,cols,rows)=>({id:'v',n,cols:cols.map(c=>[].concat(c,'texto').slice(0,2)),rows});
const art=a=>a.pron==='ela'?'a':'o',do_=a=>a.pron==='ela'?'da':'do';
const pri=n=>String(n||'').trim().split(/\s+/)[0];
const ass=E=>EM.texto(E.subj,E,null,null);
/* volta para uma rota e só então avisa: o aviso nasce na tela certa */
const ir=(r,fn)=>{const f=()=>setTimeout(fn||(()=>{}),0);if(location.hash==='#'+r||(window.END&&END.rota(location.hash)===r)){render();f()}else{addEventListener('hashchange',f,{once:true});go(r)}};
/* ver um e-mail pronto, sem editar */
const ver=(t,E,o,f)=>EM.dlg({t,cls:'em-vd',b:`<div class="em-vb1">${EM.mini(E,{...o,cel:1})}</div>`,f:f||`<button class="btn s" data-act="em-dx">Fechar</button>`});

/* ================= Marketing: a peça de e-mail é um e-mail de verdade ================= */
const TOM=[0,4,3,2];/* cor da peça → combinação do editor */
const pecaE=p=>{if(p.E)return p.E;const E=EM.tpl('oi',null);E.subj=p.t;E.pre=p.s||'Responda este e-mail e a gente combina.';const th=clone(E.th);E.b=E.b.filter(b=>b.k!=='esp');
 const C=E.b.find(b=>b.k==='capa'),Ti=E.b.find(b=>b.k==='tit'),X=E.b.find(b=>b.k==='txt'),B=E.b.find(b=>b.k==='btn');if(C)C.ph=p.ph||'cafe';if(Ti){Ti.t=esc(p.t);delete Ti.sz}
 if(X)X.t='Pão de queijo, bolo do dia e café coado, servidos na sua copa. Você escolhe o dia e a gente chega antes da equipe.';if(B)B.t='Pedir uma prova';E.th=th;return p.E=E};
if(window.mkPiece){const p0=window.mkPiece;
 window.mkPiece=(p,o)=>{o=o||{};if((o.f||p.f)!=='mail'||p.f!=='mail'||o.mini===0||p.id==null)return p0(p,o);const E=pecaE(p);
  return `<span class="pc f-mail em-pc" data-a11y-skip role="img" aria-label="E-mail: ${esc(ass(E))}"><span class="em-pcs" aria-hidden="true">${EM.mini(E,{ag:(O().agents[0]||{}).id})}</span></span>`};
 const CT=()=>{const b=DBX.BS('sys-crm');return b?{b:'sys-crm',t:'contatos',to:'{{E-mail}}'}:{}};
 const abrePeca=(p,novo)=>{EM.abrir({...CT(),ag:((O().agents.find(a=>a.id==='rita')||O().agents[0])||{}).id,E:novo?null:pecaE(p),peca:p,novo,tpls:['oi','boas','convite','texto'],ret:'peca',from:'marketing-criativos',tx:{volta:novo?'Nova peça de e-mail':'Criativos',ic:'megaphone',dados:'os seus contatos',ok:[novo?'Guardar':'Salvar',' peça'],sairT:'Sair sem salvar?',sairB:'Esta peça mudou. Se sair agora, a mudança se perde.'}})};
 EM.ret.peca=(E,e)=>{const s=mkP();s.est=null;s.fil='tudo';let old=null,p=null;if(E){p=e.novo?{...e.peca,f:'mail',st:'pronta'}:s.pecas.find(x=>x.id===e.peca.id);if(!p)p={...e.peca};old=clone(p);p.E=E;p.t=ass(E).slice(0,60)||'E-mail sem assunto';if(p.st==='rasc')p.st='pronta';if(!s.pecas.includes(p))s.pecas.unshift(p)}
  ir('marketing-criativos',()=>{if(!E)return;const n=$(`:is(.wt,.mk-wt)[data-id="${p.id}"]`);n&&!mkRM()&&n.animate([{transform:'scale(.9)',opacity:.3},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.9,.25,1)'});toast(e.novo?'Peça guardada. Já dá para marcar no calendário.':'Peça salva',()=>{if(e.novo)s.pecas=s.pecas.filter(x=>x!==p);else{Object.keys(p).forEach(k=>delete p[k]);Object.assign(p,old)}render()})})};
 const ab=A['mk-pabrir'];A['mk-pabrir']=function(el){const p=mkP().pecas.find(x=>x.id===el.dataset.id);if(p&&p.f==='mail'&&can('editar')){abrePeca(p);return}return ab.apply(this,arguments)};
 /* escolher o formato E-mail no estúdio leva para o editor de e-mail */
 const pf=A['mk-pf2'];A['mk-pf2']=function(el){if(el.dataset.k==='f'&&el.dataset.v==='mail'){const e=clone(mkP().est),nova=!mkP().pecas.some(p=>p.id===e.id);delete e.E;e.f='mail';e.id=nova?e.id:'p'+Date.now();abrePeca(e,1);return}return pf.apply(this,arguments)};
}

/* ================= CRM: escrever para o lead ================= */
const temMail=l=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.mail||'');
const leadT=l=>T('Lead',[['Nome'],['Empresa'],['Pedido'],['Valor','valor'],['Próxima ação'],['Telefone','tel']],[[l.n,l.emp,l.want==='Ainda não anotado'?'':l.want,l.v?Number(l.v).toLocaleString('pt-BR',{minimumFractionDigits:2}):'',l.next||'',l.tel==='Não informado'?'':l.tel]]);
const LD=id=>store('crm').leads.find(l=>l.id===id);
window.emLeadBtn=l=>can('responder')?`<button class="btn s" data-act="em-lead" data-id="${l.id}">${ic('mail','s')}${l.rasc?'Continuar e-mail':'E-mail'}</button>`:lockBtn('E-mail',LOCK_EDIT,'s');
window.emTl=(e,l)=>e.em?`<button class="em-tl" data-act="em-tlv" data-id="${l.id}" data-ts="${e.ts}" aria-label="Ver o e-mail ${esc(EM.texto(e.em.subj,e.em,leadT(l).rows[0],leadT(l)))}">${EM.mini(e.em,{row:leadT(l).rows[0],t:leadT(l),ag:l.ag})}<span>Ver o e-mail</span></button>`:'';
Object.assign(A,{
 'em-lead'(el){const l=LD(el.dataset.id);if(!temMail(l)){EM.dlg({t:`Qual é o e-mail de ${esc(l.n)}?`,b:`<label class="sr" for="em-lm">E-mail</label><input class="inp" id="em-lm" type="email" placeholder="nome@empresa.exemplo" autocomplete="off"><span class="err" id="em-lme" hidden>${ic('circle-alert','s')}Escreva um e-mail, como nome@empresa.exemplo</span>`,f:`<button class="btn g" data-act="em-dx">Cancelar</button><button class="btn p" data-act="em-lms" data-id="${l.id}">Escrever o e-mail</button>`});return}
  const t=leadT(l),n=pri(l.n);EM.abrir({tb:t,to:l.mail,ag:l.ag||(O().agents[0]||{}).id,lead:l.id,E:l.rasc||null,tpls:['proposta','oi','texto'],ret:'lead',from:'lead-'+l.id,tx:{um:1,volta:`E-mail para ${n}`,dados:`os dados de ${n}`,de:'do lead',traz:'Trazer do lead',ok:['Enviar',` para ${n}`],guarda:'Guardar rascunho',sairT:'Guardar este rascunho?',sairB:`Nada foi enviado para ${esc(l.n)}.`,conf:[`Enviar para ${esc(l.n)}?`,`O e-mail vai para <b>${esc(l.mail)}</b>.`,'Enviar agora']}})},
 'em-lms'(el){const l=LD(el.dataset.id),i=$('#em-lm'),v=i.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){i.classList.add('bad');$('#em-lme').hidden=false;i.focus();return}l.mail=v;EM.dlgX();A['em-lead'](el)},
 'em-tlv'(el){const l=LD(el.dataset.id),e=l.tl.find(x=>String(x.ts)===el.dataset.ts),t=leadT(l);ver(esc(EM.texto(e.em.subj,e.em,t.rows[0],t)),e.em,{row:t.rows[0],t,ag:l.ag})}
});
EM.ret.lead=(E,e,modo)=>{const l=LD(e.lead);let f=null,m='';if(E&&modo==='guarda'){const a=l.rasc;l.rasc=E;m='Rascunho guardado. Nada foi enviado.';f=()=>{l.rasc=a;render()}}
 else if(E){const a=l.rasc,t=leadT(l),x={ts:Date.now(),who:'me',t:`Você mandou o e-mail "${EM.texto(E.subj,E,t.rows[0],t)}"`,em:E};l.tl.unshift(x);delete l.rasc;m=`Envio simulado para ${l.mail}`;f=()=>{l.tl=l.tl.filter(z=>z!==x);l.rasc=E;render()}}
 ir('lead-'+l.id,()=>{if(m)toast(m,f)})};

/* ================= Canal E-mail do IAgente: o visual das respostas ================= */
const RESP=()=>T('Conversa',[['Nome'],['Assunto'],['Resposta do IAgente']],[['Juliana Prado','Orçamento de festa','Fazemos sim! Para 50 pessoas, o kit Festa em família sai por R$ 349 e já vem com bolo, salgados e pão de queijo. Quer que eu separe a data?'],['Pedro Lima','Horário de sábado','Aos sábados a gente abre às 7h e fecha às 18h. O pão de queijo sai do forno de hora em hora.'],['Ana Souza','Encomenda 1043','Sua encomenda saiu às 10h e chega até as 14h. Se ninguém estiver em casa, deixo na portaria.']]);
const canalE=a=>a.mailE||(a.mailE=EM.tpl('resposta',RESP()));
window.emCanal=(a,ed)=>{const t=RESP();return `<div class="em-can"><button class="em-canm" data-act="${ed?'em-canal':'locked'}" data-why="${esc(LOCK_EDIT)}" data-id="${a.id}" aria-label="Editar o visual dos e-mails ${do_(a)} ${esc(a.name)}">${EM.mini(canalE(a),{row:t.rows[0],t,ag:a.id,cel:1})}</button><div><h4>Como o cliente recebe</h4><p>${art(a).toUpperCase()} ${esc(a.name)} escreve a resposta. O logo, a letra e a assinatura são sempre estes.</p>${ed?`<button class="btn s" data-act="em-canal" data-id="${a.id}">${ic('pencil','s')}Editar visual</button>`:lockBtn('Editar visual',LOCK_EDIT,'s')}</div></div>`};
A['em-canal']=el=>{const a=AG(el.dataset.id);EM.abrir({tb:RESP(),to:'juliana@email.exemplo',ag:a.id,E:canalE(a),must:'Resposta do IAgente',ret:'canal',from:'agente-'+a.id,tx:{volta:`E-mails ${do_(a)} ${a.name}`,de:'da conversa',traz:'Trazer da conversa',ok:['Salvar',' visual'],sairT:'Sair sem salvar?',sairB:'O visual mudou. Se sair agora, a mudança se perde.'}})};
EM.ret.canal=(E,e)=>{const a=AG(e.ag),ant=a.mailE;if(E)a.mailE=E;st.agSec=st.agSec||{};st.agSec[a.id]='onde';st.sqGo='onde';ir('agente-'+a.id,()=>{if(E)toast(`${art(a).toUpperCase()} ${a.name} já responde com este visual`,()=>{a.mailE=ant;render()})})};

/* ================= Configurações: os e-mails que a equipe recebe ================= */
const CFG={
 perg:['perg','Pergunta de um IAgente','Pergunta',()=>T('Aviso',[['IAgente'],['Pergunta'],['Contexto']],[['Rita','Posso dar 10% de desconto para o Colégio Monte Verde?','O pedido é de R$ 9.600 no semestre. Com 10%, a margem fica em 31%, acima do mínimo que você definiu.'],['Guilherme','Compro 500 caixas com o fornecedor novo?','Sai R$ 180 mais barato que o atual e entrega em 3 dias. É a primeira compra com eles.']])],
 falha:['falha','Falha de um IAgente','O que parou',()=>T('Aviso',[['IAgente'],['O que parou'],['O que fazer'],['Desde'],['Afeta']],[['Luna','O relatório de leads não saiu','O acesso ao Google Workspace expirou. Entre de novo e o relatório sai na hora.','Hoje, 8h00','Relatório de segunda'],['Bento','O WhatsApp da loja desconectou','O celular da loja ficou sem internet. Ligue o Wi-Fi e leia o QR de novo.','Ontem, 18h20','Atendimento da loja']])],
 resumo:['resumo','Resumo da semana','Conversas',()=>T('Semana',[['Semana'],['Conversas'],['Vendas'],['Horas poupadas'],['Tarefas feitas'],['Para você'],['Destaque']],[['Semana movimentada','214','R$ 8.420','31 horas','46','2 decisões','Rita'],['Semana calma','88','R$ 2.150','12 horas','19','Nada','Bento']])]};
const cfgE=k=>{const s=store('emcfg',()=>({}));return s[k]||(s[k]=EM.tpl(CFG[k][0],CFG[k][3]()))};
const quemAss=k=>({perg:'rita',falha:'luna',resumo:'rita'}[k]);
const agc=k=>(AG(quemAss(k))||O().agents[0]||{}).id;
window.emCfgBtn=(k,ed)=>{if(!CFG[k])return '';const t=CFG[k][3]();return `<button class="em-cfb" data-act="em-cfg" data-k="${k}" data-ed="${ed?1:''}" aria-label="${ed?'Editar':'Ver'} o e-mail: ${CFG[k][1]}">${EM.mini(cfgE(k),{row:t.rows[0],t,ag:agc(k)})}<span>${ic(ed?'pencil':'eye','s')}${ed?'Editar':'Ver'}</span></button>`};
A['em-cfg']=el=>{const k=el.dataset.k,c=CFG[k],t=c[3]();if(!el.dataset.ed){ver(c[1],cfgE(k),{row:t.rows[0],t,ag:agc(k)});return}
 EM.abrir({tb:t,to:'heitor@sabormineiro.exemplo',ag:agc(k),E:cfgE(k),must:c[2],cfg:k,ret:'cfg',from:'config-emails',tx:{volta:c[1],de:'do aviso',traz:'Trazer do aviso',ok:['Salvar',' e-mail'],sairT:'Sair sem salvar?',sairB:'Este e-mail mudou. Se sair agora, a mudança se perde.'}})};
EM.ret.cfg=(E,e)=>{const s=store('emcfg',()=>({})),ant=s[e.cfg];if(E)s[e.cfg]=E;ir('config-emails',()=>{if(E)toast(`"${CFG[e.cfg][1]}" salvo para todo o escritório`,()=>{s[e.cfg]=ant;render()})})};
})();
