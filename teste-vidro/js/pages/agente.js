/* Página do IAgente: página única com rolagem, retrato em destaque, Essencial aberto e Avançado recolhido.
   Cobre todos os controles do OS atual , redesenhados pelo Design system (seção 9). */
{
const css=document.createElement('style');css.textContent=`
.ag-top{position:sticky;top:101px;z-index:30;margin:-32px -40px 0;padding:16px 40px;background:rgba(9,9,11,.9);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center}
.ag-who{display:flex;gap:16px;align-items:center;flex:1}
.ag-who .ph{position:relative}
.ag-who .ph img,.ag-who .ph .ini{width:72px!important;height:72px!important;border-radius:var(--r3)!important;object-fit:cover}
.ag-who h1{font-size:26px;letter-spacing:-.02em}
.ag-sub{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;color:var(--t2);font-size:14px;margin-top:4px}
.ag-sub a{color:var(--t2)}
.ag-acts{display:flex;gap:8px;align-items:center}
.ag-hero{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;margin:28px 0 8px}
.ag-portrait{border-radius:var(--r3);overflow:hidden;aspect-ratio:4/5;background:var(--s2);border:1px solid var(--line);position:relative}
.ag-portrait img{width:100%;height:100%;object-fit:cover}
.ag-portrait .ini{width:100%!important;height:100%!important;border-radius:0!important;font-size:64px!important}
.ag-portrait .btn{position:absolute;left:10px;bottom:10px;background:rgba(9,9,11,.78);backdrop-filter:blur(6px)}
.ag-ready{padding:18px 20px}
.ag-ready ul{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.ag-ready li a{display:flex;gap:10px;align-items:center;text-decoration:none;color:var(--t1);padding:8px 10px;border-radius:var(--r2);background:var(--warn-soft);font-size:14px}
.ag-ready li a svg{color:var(--warn-ink)}
.ag-ready li a:hover{background:rgba(245,165,36,.2)}
.ag-lay{display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;margin-top:28px;align-items:start}
.ag-nav{position:sticky;top:230px;display:flex;flex-direction:column;gap:1px}
.ag-nav a{display:flex;gap:9px;align-items:center;padding:7px 10px;border-radius:var(--r2);color:var(--t2);text-decoration:none;font-size:14px;font-weight:500}
.ag-nav a:hover{background:var(--s2);color:var(--t1)}
.ag-nav .st{margin-left:auto;width:8px;height:8px;border-radius:50%}
.ag-nav .st.ok{background:var(--brand)}.ag-nav .st.no{background:var(--warn)}.ag-nav .st.na{background:var(--s4)}
.ag-nav .sep{font-size:12px;color:var(--t3);padding:14px 10px 4px}
.ag-b{background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);margin-bottom:16px;scroll-margin-top:240px}
.ag-bh{display:flex;gap:12px;align-items:center;padding:16px 20px;border-bottom:1px solid var(--line)}
.ag-bh h2{font-size:17px;flex:1;display:flex;gap:10px;align-items:center}
.ag-bh h2 svg{color:var(--t2)}
.ag-bb{padding:6px 20px 18px}
.ag-why{color:var(--t2);font-size:14px;margin:10px 0 6px}
.ag-sec{padding:14px 0;border-top:1px solid var(--line)}
.ag-sec:first-of-type{border-top:0}
.ag-sec h3{font-size:13px;color:var(--t2);font-weight:500;margin-bottom:8px;display:flex;gap:6px;align-items:center;justify-content:space-between}
.ag-row{display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line)}
.ag-row:first-child{border-top:0}
.ag-row .tx{flex:1;min-width:0}
.ag-row .tx b{display:block;font-weight:500;font-size:14px}
.ag-row .tx span{font-size:13px;color:var(--t2)}
.ag-steps{counter-reset:s;list-style:none;padding:0;margin:6px 0 0}
.ag-steps li{counter-increment:s;display:flex;gap:10px;align-items:flex-start;padding:4px 0;font-size:14px}
.ag-steps li::before{content:counter(s);width:20px;height:20px;border-radius:50%;background:var(--s3);font-size:12px;display:grid;place-items:center;flex:none;margin-top:1px}
.ag-ask{display:flex;flex-direction:column;gap:8px;margin-top:6px;padding-top:14px;border-top:1px solid var(--line)}
.ag-ask .row .inp{flex:1;min-width:200px}
.ag-stat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border-radius:var(--r2);overflow:hidden;border:1px solid var(--line)}
.ag-stat > div{background:var(--s1);padding:12px 14px}
.ag-stat b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em}
.ag-stat span{font-size:13px;color:var(--t2)}
.ag-traits{display:flex;gap:6px;flex-wrap:wrap}
@media(max-width:1140px){.ag-lay{grid-template-columns:1fr}.ag-nav{display:none}}
@media(max-width:1023px){.ag-top{margin:-28px -24px 0;padding:14px 24px}}
@media(max-width:767px){.ag-top{margin:-20px -16px 0;padding:12px 16px;top:56px}.ag-who .ph img,.ag-who .ph .ini{width:48px!important;height:48px!important}.ag-who h1{font-size:20px}.ag-acts{width:100%}.ag-acts .btn{flex:1}.ag-hero{grid-template-columns:1fr}.ag-portrait{max-width:240px;aspect-ratio:1/1}.ag-stat{grid-template-columns:1fr 1fr}.ag-bh,.ag-bb{padding-left:16px;padding-right:16px}}
`;document.head.appendChild(css);

const art=a=>a.pron==='ela'?'a':'o',do_=a=>a.pron==='ela'?'da':'do',ele=a=>a.pron==='ela'?'ela':'ele';
const BL=[['quem','Identidade','user','Nome, cargo, jeito de falar e voz.'],['faz','Instruções','list-checks','As tarefas, regras, processos e respostas prontas, em linguagem simples.'],['sabe','Conhecimento','book-open','Arquivos, site, bases de dados, memória e as perguntas de configuração.'],['onde','Canais','message-circle','Os canais onde conversa com clientes e a mensagem de boas-vindas.'],['sozinho','Rotinas e relatórios','clock','Rotinas e relatórios, com dia, hora e para quem vai, e o que aprende sozinho.']];
const ADV=[['integ','Integrações','plug'],['voz','Voz e ligações','audio-lines'],['treino','Treinamento','graduation-cap'],['limites','Limites e segurança','shield'],['qual','Qualidade','award'],['perm','Permissões e dados','key-round'],['custo','Custos','wallet']];
const CH={wa:['message-circle','WhatsApp'],site:['globe','Chat do site'],mail:['mail','E-mail'],tel:['phone','Telefone']};

const cxB=(a,x)=>window.CNX?CNX.bind(a,x):x;
function X(a){if(a.x)return cxB(a,a.x);
 a.x={traits:a.pron==='ela'?['Simpática','Paciente','Direta']:['Simpático','Paciente','Direto'],
  proc:[{n:'Anotar uma encomenda',p:['Pergunta o que, quanto e o dia de retirada','Confere no cardápio se o item existe','Resume o pedido e pede confirmação ao cliente','Passa para a loja confirmar']}],
  resp:[{q:'Vocês entregam?',r:'Entregamos de segunda a sábado, das 7h às 18h. No domingo, só retirada na loja.'},{q:'Aceitam cartão?',r:'Sim: crédito, débito e Pix.'}],
  bases:[{n:'Cardápio',l:'Só lê'},{n:'Clientes',l:'Lê e escreve'},{n:'Pedidos',l:'Lê e escreve'}],
  setup:[['Qual o horário da loja?','Segunda a sábado, 7h às 20h; domingo até 13h'],['Faz entrega?','Não, só retirada'],['Quem resolve reclamações?','Carla Mendes'],['Qual o pedido mínimo de encomenda?','20 unidades'],['Aceita Pix?','Sim'],['Pode dar desconto?','Não, sem falar com a Carla']],
  aprende:false,sug:'4 clientes perguntaram esta semana se aceitamos vale-refeição. Quer que eu crie uma resposta pronta?',
  follow:[['Lembrar a Juliana de retirar a encomenda',1,'09:00'],['Mandar o cardápio novo para quem pediu',2,'10:00'],['Perguntar à Bia se gostou do bolo',3,'16:00']],
  plano:fData(plusDays(-3)),
  vozes:[{n:'Voz do Marcos',s:'Gravação não aceita'}],modeloVoz:'Padrão HeadOffice (recomendado)',
  treino:[{t:'Cliente pede bolo para amanhã cedo'},{t:'Cliente reclama do troco errado'}],
  proib:['Preço de concorrente','Dados de cartão'],tent:'3',limite:'Sem limite',tec:[],
  integ:[{n:'Google Agenda',i:'calendar',ok:true},{n:'CRM do escritório',i:'users',ok:false}],
  boasCh:{},tel:false,pub:'headoffice.ai/c/'+a.id};
 if(window.GENTE)GENTE.x(a,a.x);
 return cxB(a,a.x)}
function ready(a){if(window.PRONTO)return PRONTO.ready(a);/* a conta de verdade fica em pronto.js */const b=a.b,miss=[];
 const ok={quem:!!(a.name&&a.role&&b.quem.tom),faz:b.faz.tarefas.length>0,sabe:b.sabe.itens.length>0,onde:b.onde.canais.length>0&&b.onde.canais.every(c=>c.ok),sozinho:b.sozinho.rotinas.every(r=>r.para)};
 if(!ok.quem)miss.push(['quem','Diga quem ele é: nome, cargo e jeito de falar']);
 if(!ok.faz)miss.push(['faz','Escreva ao menos uma tarefa']);
 if(!ok.sabe)miss.push(['sabe','Dê um arquivo ou site para consultar']);
 b.onde.canais.filter(c=>!c.ok).forEach(c=>miss.push(['onde',`Conecte o ${c.n}`]));
 b.sozinho.rotinas.filter(r=>!r.para).forEach(r=>miss.push(['sozinho',`Escolha quem recebe: ${r.n}`]));
 return {ok,miss,n:Object.values(ok).filter(Boolean).length}}

function page(id){
 const a=O().agents.find(x=>x.id===id);
 if(!a)return emptyState('bot','Este IAgente não está neste escritório','Ele pode ter sido excluído ou ser de outro escritório.',`<a class="btn p" href="#inicio">Ir para o Início</a>`);
 const x=X(a),R=ready(a),ed=can('editar'),t=TEAM(a.team);
 const top=`<div class="ag-top"><div class="ag-who"><span class="ph">${face(a,72,'16px')}</span><div><h1>${esc(a.name)}</h1><div class="ag-sub"><span>${esc(a.role)}</span><span>·</span><a href="#inicio">time ${esc(t?t.name:'')}</a>${badge(a.status)}<span id="savedind" data-ts="${a.saved}" class="row" style="gap:4px">${ic('circle-check','s')}<span> Salvo ${rel(a.saved)}</span></span></div></div></div>
  <div class="ag-acts"><button class="btn s" data-act="test" data-id="${a.id}">${ic('play','s')}<span>Testar<span class="tx-x"> conversa</span></span></button>
  ${a.status==='noar'?'':ed?`<button class="btn p" data-act="ag-publish" data-id="${a.id}">${ic('rocket','s')}Publicar</button>`:lockBtn('Publicar',LOCK_EDIT,'s')}
  <button class="iconbtn" data-act="pop" data-pop="agentpage" data-id="${a.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div></div>`;
 const live=a.status==='noar';
 const indo=`<section class="ag-b" id="b-indo"><div class="ag-bh"><h2>${ic('activity')}Como está indo</h2><span class="small">últimos 7 dias</span></div><div class="ag-bb">
  ${live?`${(W=>`<div class="ag-stat" style="margin-top:12px"><div><b class="num">${W.conv}</b><span>conversas</span></div><div><b class="num">${W.res}%</b><span>resolvidas sem ajuda</span></div><div><b class="num">${W.pass}</b><span>passadas para a equipe</span></div><div><b class="num">${W.nota}</b><span>nota de qualidade</span></div></div>`)(agWeek(a))}`
  :`<p class="ag-why">${ic('info','s')} Ainda sem dados: os números aparecem depois da primeira semana no ar.</p>`}
  <div class="ag-sec"><h3>${ic('calendar-check','s')}Próximos acompanhamentos</h3>${x.follow.map(([f,d,h])=>`<div class="ag-row">${ic('repeat','s')}<div class="tx"><b>${esc(f)}</b><span>${fData(plusDays(d))} às ${h}</span></div></div>`).join('')}</div>
  <p class="small">${ic('mail-check','s')} Plano de configuração enviado por e-mail em ${x.plano}.</p></div></section>`;
 const band=live?`<div class="card ag-ready"><div class="spread"><b>${ic('circle-check','s')} ${esc(a.name)} está no ar${a.pub?` desde ${a.pub}`:''}</b><span class="small">Mudanças salvas valem na hora.</span></div></div>`
  :`<div class="card ag-ready"><div class="spread"><b>Pronto para publicar: <span class="num">${R.n} de 5</span></b><span class="small">${R.miss.length?'Cada item leva ao lugar certo.':'Tudo pronto. Teste uma conversa antes, se quiser.'}</span></div><div class="progress" style="margin-top:12px"><i style="width:${R.n*20}%"></i></div>
  ${R.miss.length?`<ul>${R.miss.map(m=>`<li><a href="#b-${m[0]}" data-act="ag-jump" data-to="b-${m[0]}">${ic('circle-alert','s')}${esc(m[1])}${ic('arrow-right','s')}</a></li>`).join('')}</ul>`:''}</div>`;
 const hero=`<div class="ag-hero"><div class="ag-portrait">${face(a,260,'0')}${ed?`<button class="btn s sm" data-act="ag-photo" data-id="${a.id}">${ic('image','s')}Trocar foto</button>`:''}</div><div>${band}<div style="margin-top:16px">${indo}</div></div></div>`;
 const nav=`<nav class="ag-nav" aria-label="Partes ${do_(a)} ${esc(a.name)}"><a href="#b-indo" data-act="ag-jump" data-to="b-indo">${ic('activity','s')}Como está indo</a>${BL.map(([k,l,i])=>`<a href="#b-${k}" data-act="ag-jump" data-to="b-${k}">${ic(i,'s')}${l}<span class="st ${R.ok[k]?'ok':'no'}" aria-label="${R.ok[k]?'completo':'falta algo'}"></span></a>`).join('')}
  <div class="sep">Avançado</div>${ADV.map(([k,l,i])=>`<a href="#b-${k}" data-act="ag-adv-jump" data-to="b-${k}">${ic(i,'s')}${l}</a>`).join('')}<a href="#b-risco" data-act="ag-jump" data-to="b-risco" style="margin-top:8px">${ic('triangle-alert','s')}Zona de risco</a></nav>`;
 const ess=BL.map(([k,l,i,why])=>block(a,k,l,i,why,R.ok[k],ed)).join('');
 const adv=`<div class="spread" style="margin:36px 0 14px"><h2 style="font-size:17px" class="row">${ic('sliders-horizontal')}Avançado</h2><div class="seg" role="group" aria-label="Mostrar opções avançadas"><button aria-pressed="${!st.agAdv}" data-act="ag-adv" data-v="0">Esconder</button><button aria-pressed="${!!st.agAdv}" data-act="ag-adv" data-v="1">Mostrar</button></div></div>
  ${st.agAdv?ADV.map(([k,l,i])=>advBlock(a,k,l,i,ed)).join(''):`<p class="muted" style="font-size:14px">${ADV.map(x=>x[1]).join(', ')}. Ninguém precisa mexer aqui para publicar ${art(a)} ${esc(a.name)}.</p>`}`;
 const risk=`<section class="risk" id="b-risco"><h3>${ic('triangle-alert','s')}Zona de risco</h3><p>Ações que mudam o que ${art(a)} ${esc(a.name)} faz para clientes.</p>
  <div class="ritem"><div><b>${a.status==='pausado'?'Reativar':'Pausar'} ${esc(a.name)}</b><p class="small">${a.status==='pausado'?`${a.pron==='ela'?'Ela':'Ele'} volta a responder nos canais conectados.`:'Para de responder em todos os canais. Dá para reativar quando quiser.'}</p></div>${ed?(a.status==='pausado'?`<button class="btn s" data-act="ag-resume" data-id="${a.id}">${ic('play','s')}Reativar</button>`:`<button class="btn ds" data-act="ag-pause" data-id="${a.id}">${ic('pause','s')}Pausar</button>`):lockBtn('Pausar',LOCK_EDIT,'ds')}</div>
  <div class="ritem"><div><b>Excluir ${esc(a.name)}</b><p class="small">Apaga o IAgente e o que ${ele(a)} aprendeu. As conversas antigas ficam em Conversas.</p></div>${ed?`<button class="btn ds" data-act="ag-del" data-id="${a.id}">${ic('trash-2','s')}Excluir</button>`:lockBtn('Excluir',LOCK_EDIT,'ds')}</div></section>`;
 return `${top}${hero}<div class="ag-lay">${nav}<div>${ess}${adv}${risk}</div></div>`
}
function askBox(a,k,label,sug){return `<div class="ag-ask v2"><label class="sr" for="ask-${k}">Pedir à Iara uma mudança em ${esc(label)}</label><div class="aq-bar">${ic('sparkles','s')}<input id="ask-${k}" placeholder="Peça à Iara uma mudança aqui" autocomplete="off"><button class="btn s sm" data-act="ag-ask" data-id="${a.id}" data-k="${k}">Pedir</button></div><p class="aq-note">Ela mostra o que mudou e você pode desfazer.${sug.length?' Exemplos:':''}</p>${sug.length?`<div class="aq-chips">${sug.map(s=>`<button class="chip" data-act="ag-askchip" data-id="${a.id}" data-k="${k}" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}</div>`}
function block(a,k,l,i,why,ok,ed){
 const b=a.b,x=X(a),editing=st.editing===`${a.id}:${k}`;let v='',f='';
 if(k==='quem'){
  v=`<div class="ag-sec"><dl class="kv"><dt>Nome</dt><dd>${esc(a.name)}</dd><dt>Cargo</dt><dd>${esc(a.role)}</dd><dt>Tratar como</dt><dd>${a.pron==='ela'?'Ela':a.pron==='ele'?'Ele':'Neutro'}</dd><dt>Jeito de falar</dt><dd>${esc(b.quem.tom)}<div class="ag-traits" style="margin-top:6px">${x.traits.map(t=>`<span class="badge b-neu">${esc(t)}</span>`).join('')}</div></dd><dt>Voz</dt><dd class="row">${esc(b.quem.voz)}<button class="btn g sm" data-act="ag-listen">${ic('volume-2','s')}Ouvir exemplo</button></dd></dl></div>
  ${ed?`<div class="ag-sec"><div class="spread"><span class="small">Escreve de novo o jeito de falar a partir do cargo. Você vê antes e depois e pode desfazer.</span><button class="btn s sm" data-act="ag-regen" data-id="${a.id}">${ic('wand-sparkles','s')}Reescrever perfil a partir do cargo</button></div></div>`:''}`;
  f=`<div class="grid2"><div class="field"><label for="f-nome">Nome</label><input class="inp" id="f-nome" name="name" value="${esc(a.name)}"></div><div class="field"><label for="f-cargo">Cargo</label><input class="inp" id="f-cargo" name="role" value="${esc(a.role)}"></div></div>
  <div class="field"><span class="lbl">Tratar como</span><div class="row">${['ele','ela','neutro'].map(p=>`<label class="choice" style="padding:9px 14px"><input type="radio" name="pron" value="${p}" ${a.pron===p?'checked':''}>${p==='neutro'?'Neutro':p==='ele'?'Ele':'Ela'}</label>`).join('')}</div></div>
  <div class="field"><label for="f-tom">Jeito de falar</label><textarea class="inp" id="f-tom" name="tom">${esc(b.quem.tom)}</textarea><span class="help">Exemplo: “Simpático, usa frases curtas, nunca usa gírias.”</span></div>
  <div class="field"><label for="f-tr">Traços, separados por vírgula</label><input class="inp" id="f-tr" name="traits" value="${esc(x.traits.join(', '))}"></div>
  <div class="field"><label for="f-voz">Voz nas ligações</label><select class="inp" id="f-voz" name="voz">${['Voz calma, português do Brasil','Voz animada, português do Brasil','Voz séria, português do Brasil'].map(o=>`<option ${o===b.quem.voz?'selected':''}>${o}</option>`).join('')}</select></div>`;
 }
 if(k==='faz'){
  v=`<div class="ag-sec"><h3>${ic('list-checks','s')}Tarefas</h3>${b.faz.tarefas.length?`<ul class="lst">${b.faz.tarefas.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:'<p class="small">Nenhuma tarefa ainda.</p>'}</div>
  <div class="ag-sec"><h3>${ic('ban','s')}Regras</h3>${b.faz.regras.length?`<ul class="lst">${b.faz.regras.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:'<p class="small">Nenhuma regra ainda.</p>'}</div>
  <div class="ag-sec"><h3>${ic('workflow','s')}Processos passo a passo</h3>${x.proc.map(p=>`<b style="font-weight:500">${esc(p.n)}</b><ol class="ag-steps">${p.p.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`).join('')}</div>
  <div class="ag-sec"><h3>${ic('message-square','s')}Respostas prontas <span class="small">Sempre responde igual a estas perguntas</span></h3>${x.resp.map((r,i)=>`<div class="ag-row">${ic('message-circle-question','s')}<div class="tx"><b>${esc(r.q)}</b><span>${esc(r.r)}</span></div>${ed?`<button class="iconbtn" data-act="ag-rmresp" data-id="${a.id}" data-i="${i}" aria-label="Tirar resposta pronta" data-tip="Tirar">${ic('x','s')}</button>`:''}</div>`).join('')}
   ${ed?`<form class="row" data-form="ag-addresp" data-id="${a.id}" style="margin-top:8px"><label class="sr" for="rq">Pergunta</label><input class="inp" id="rq" placeholder="Pergunta do cliente" style="flex:1;min-width:160px"><label class="sr" for="rr">Resposta</label><input class="inp" id="rr" placeholder="Resposta" style="flex:2;min-width:200px"><button class="btn s" type="submit">${ic('plus','s')}Adicionar</button></form>`:''}</div>`;
  f=`<div class="field"><label for="f-tar">Tarefas, uma por linha</label><textarea class="inp" id="f-tar" name="tarefas" rows="4">${esc(b.faz.tarefas.join('\n'))}</textarea></div><div class="field"><label for="f-reg">Regras, uma por linha</label><textarea class="inp" id="f-reg" name="regras" rows="3">${esc(b.faz.regras.join('\n'))}</textarea><span class="help">Exemplo: “Não promete prazo de entrega.”</span></div><div class="field"><label for="f-proc">Passos do processo “${esc(x.proc[0].n)}”, um por linha</label><textarea class="inp" id="f-proc" name="proc" rows="4">${esc(x.proc[0].p.join('\n'))}</textarea></div>`;
 }
 if(k==='sabe'){
  v=`<div class="ag-sec"><h3>${ic('file-text','s')}Arquivos e sites</h3>${b.sabe.itens.length?b.sabe.itens.map((it,i)=>{const old=/9 dias|Desatual/.test(it.f||'');return `<div class="ag-row">${ic(it.t||'file-text','s')}<div class="tx"><b>${esc(it.n)}</b><span>${old?`<span style="color:var(--warn-ink)">Desatualizado: ${esc(it.f)}</span>`:esc(it.f||'Adicionado agora')}</span></div>${ed&&old?`<button class="btn g sm" data-act="ag-refresh" data-id="${a.id}" data-i="${i}">${ic('refresh-cw','s')}Atualizar</button>`:''}</div>`}).join(''):'<p class="small">Nada ainda. Sem isso ele responde só com o que você escreveu nos outros blocos.</p>'}</div>
  <div class="ag-sec"><h3>${ic('database','s')}Bases de dados que usa</h3>${x.bases.map(d=>`<div class="ag-row">${ic('table','s')}<div class="tx"><b>${esc(d.n)}</b><span>${esc(d.l)}</span></div><a class="btn g sm" href="#dados">Ver na Base</a></div>`).join('')}</div>
  <div class="ag-sec"><label class="row" style="gap:12px"><span class="switch"><input type="checkbox" data-act-change="ag-mem" data-id="${a.id}" ${b.sabe.memoria?'checked':''} ${ed?'':'disabled'}><span></span></span><span><b style="font-weight:500">Lembrar das conversas anteriores de cada cliente</b><br><span class="small">Assim ${ele(a)} sabe, por exemplo, o que a pessoa pediu da última vez.</span></span></label></div>
  <div class="ag-sec"><h3>${ic('clipboard-list','s')}Perguntas de configuração <span class="badge b-noar num">${x.setup.length} de ${x.setup.length} respondidas</span></h3><dl class="kv">${x.setup.map(([q,r])=>`<dt>${esc(q)}</dt><dd>${esc(r)}</dd>`).join('')}</dl></div>`;
  f=`${b.sabe.itens.map((it,i)=>`<div class="ag-row">${ic(it.t||'file-text','s')}<div class="tx"><b>${esc(it.n)}</b></div><button type="button" class="btn g sm" data-act="ag-rmitem" data-i="${i}" data-id="${a.id}">Tirar</button></div>`).join('')}
  <div class="field" style="margin-top:12px"><label for="f-add">Adicionar arquivo ou endereço de site</label><div class="row"><input class="inp" id="f-add" placeholder="Exemplo: Tabela de preços de janeiro" style="flex:1"><button type="button" class="btn s" data-act="ag-additem" data-id="${a.id}">${ic('plus','s')}Adicionar</button></div></div>
  ${x.setup.map(([q,r],i)=>`<div class="field"><label for="sq-${i}">${esc(q)}</label><input class="inp" id="sq-${i}" name="sq-${i}" value="${esc(r)}"></div>`).join('')}`;
 }
 if(k==='onde'){
  const chans=b.onde.canais.slice();['wa','site','mail','tel'].forEach(c=>{if(!chans.find(z=>z.id===c))chans.push({id:c,n:CH[c][1],ok:false,off:true})});
  v=`<div class="ag-sec">${chans.map(c=>`<div class="ag-row">${brand(CHB(c.n)||c.id,32)}<div class="tx"><b>${esc(c.n)}</b><span>${c.ok?(c.num?`Conectado ao número ${esc(c.num)}`:'Conectado'):c.off?'Não usado. Ligue se quiser que ele atenda aqui.':'Ainda não conectado. Sem isso ele não atende por aqui.'}</span></div>${c.ok?`<span class="badge b-noar">${ic('check','s')}Conectado</span>`:ed?`<button class="btn ${c.off?'g':'s'} sm" data-act="ag-connect" data-id="${a.id}" data-c="${c.id}">${ic('plug','s')}Conectar</button>`:lockBtn('Conectar',LOCK_EDIT,'s sm')}</div>`).join('')}</div>
  <div class="ag-sec"><h3>${ic('message-circle','s')}Mensagem de boas-vindas</h3><p style="font-size:14px">“${esc(b.onde.boas)}”</p></div>
  <div class="ag-sec"><h3>${ic('link','s')}Link para conversar</h3><div class="row"><code class="small" style="flex:1">${esc(x.pub)}</code><button class="btn s sm" data-act="ag-copypub" data-id="${a.id}">${ic('copy','s')}Copiar link</button></div><p class="small" style="margin-top:6px">Quem abrir conversa com ${art(a)} ${esc(a.name)} como cliente.</p></div>`;
  f=`<div class="field"><label for="f-boas">Mensagem de boas-vindas</label><textarea class="inp" id="f-boas" name="boas">${esc(b.onde.boas)}</textarea><span class="help">É a primeira mensagem que o cliente recebe em qualquer canal.</span></div>`;
 }
 if(k==='sozinho'){
  const people=O().members.map(m=>m.n);
  v=`<div class="ag-sec"><h3>${ic('calendar-clock','s')}Rotinas e relatórios</h3>${b.sozinho.rotinas.length?b.sozinho.rotinas.map((r,i)=>`<div class="ag-row" style="flex-wrap:wrap">${ic('repeat','s')}<div class="tx"><b>${esc(r.n)}</b><span>${esc(r.q)}</span></div><div style="min-width:210px"><label class="tiny" for="para-${i}">Para quem vai</label>${ed?`<select class="inp" id="para-${i}" data-act-change="ag-para" data-id="${a.id}" data-i="${i}"><option value="" ${r.para?'':'selected'}>Escolha uma pessoa</option>${people.map(p=>`<option ${p===r.para?'selected':''}>${esc(p)}</option>`).join('')}</select>`:`<div>${esc(r.para||'Ninguém ainda')}</div>`}</div></div>`).join(''):'<p class="small">Nenhuma rotina ainda.</p>'}
   ${ed?`<button class="btn g sm" style="margin-top:8px" data-act="ag-addrot" data-id="${a.id}">${ic('plus','s')}Nova rotina</button>`:''}</div>
  <div class="ag-sec"><label class="row" style="gap:12px;align-items:flex-start"><span class="switch"><input type="checkbox" data-act-change="ag-learn" data-id="${a.id}" ${x.aprende?'checked':''} ${ed?'':'disabled'}><span></span></span><span><b style="font-weight:500">Aprende sozinho</b><br><span class="small">${ele(a)[0].toUpperCase()+ele(a).slice(1)} sugere melhorias a partir das conversas. Nada muda sem sua aprovação.</span></span></label>
   ${x.aprende&&x.sug?`<div class="consq" style="margin-top:12px">${ic('lightbulb','s')} ${esc(x.sug)}<div class="row" style="margin-top:10px"><button class="btn s sm" data-act="ag-sug" data-id="${a.id}" data-v="1">Aceitar</button><button class="btn g sm" data-act="ag-sug" data-id="${a.id}" data-v="0">Recusar</button></div></div>`:''}</div>`;
 }
 const sug={quem:['Deixe o tom mais formal','Use o nome do cliente na resposta'],faz:[`Faça ${art(a)} ${a.name} responder só em horário comercial`,window.GENTE&&GENTE.de(a).pede||'Ofereça o bolo do dia quando falarem de encomenda'],sabe:['Use a tabela de preços nova'],onde:['Deixe a mensagem de boas-vindas mais curta'],sozinho:['Mande um resumo toda sexta às 17h para a Carla']}[k];
 const canEdit=ed&&k!=='sozinho';
 return `<section class="ag-b" id="b-${k}"><div class="ag-bh"><h2>${ic(i)}${l}</h2>${ok?`<span class="badge b-noar">${ic('check','s')}Completo</span>`:`<span class="badge b-prec">${ic('circle-alert','s')}Falta algo</span>`}
  ${editing?'':canEdit?`<button class="btn s sm" data-act="ag-edit" data-id="${a.id}" data-k="${k}">${ic('pencil','s')}Editar</button>`:!ed?`<span class="lockline" style="margin:0" data-tip="${LOCK_EDIT}">${ic('lock','s')}Só ver</span>`:''}</div>
  <div class="ag-bb"><p class="ag-why">${why}</p>${editing?`<form data-form="ag-block" data-id="${a.id}" data-k="${k}">${f}<div class="row" style="justify-content:flex-end;margin-top:6px"><button type="button" class="btn g" data-act="ag-cancel">Cancelar</button><button type="submit" class="btn p">Salvar ${l.toLowerCase()}</button></div></form>`:v}
  ${ed&&!editing?askBox(a,k,l,sug):''}${!ed?`<p class="lockline">${ic('lock','s')}Só donos e admins podem mudar o IAgente.</p>`:''}</div></section>`
}
function advBlock(a,k,l,i,ed){
 const x=X(a);let v='';
 if(k==='integ')v=`${x.integ.map(g=>`<div class="ag-row"><span class="ic-tile">${ic(g.i)}</span><div class="tx"><b>${g.n}</b><span>${g.ok?'Conectado':'Não conectado'}</span></div>${g.ok?`<span class="badge b-noar">${ic('check','s')}Conectado</span>`:ed?`<button class="btn s sm" data-act="ag-askint" data-n="${g.n}" data-id="${a.id}">${ic('sparkles','s')}Pedir à Iara para conectar</button>`:lockBtn('Conectar',LOCK_EDIT,'s sm')}</div>`).join('')}
  <div class="ag-sec"><h3>${ic('plug','s')}Conexões técnicas <span class="small">Para quem configura sistemas próprios</span></h3>${x.tec.length?x.tec.map(t=>`<div class="ag-row">${ic('link','s')}<div class="tx"><b>${esc(t)}</b><span>Conectado agora</span></div></div>`).join(''):'<p class="small">Nenhuma. A maioria das empresas não precisa disto.</p>'}${ed?`<button class="btn g sm" style="margin-top:6px" data-act="ag-addtec" data-id="${a.id}">${ic('plus','s')}Adicionar conexão técnica</button>`:''}</div>`;
 if(k==='voz')v=`<div class="ag-sec"><h3>${ic('audio-lines','s')}Vozes clonadas</h3>${x.vozes.map(z=>`<div class="ag-row">${ic('mic','s')}<div class="tx"><b>${esc(z.n)}</b><span style="color:var(--warn-ink)">${esc(z.s)}: o áudio tinha muito barulho de fundo.</span></div>${ed?`<button class="btn s sm" data-act="soon">Gravar de novo</button>`:''}</div>`).join('')}${ed?`<button class="btn g sm" style="margin-top:6px" data-act="soon">${ic('plus','s')}Clonar nova voz</button>`:''}</div>
  <div class="ag-sec"><dl class="kv"><dt>Modelo de voz</dt><dd>${esc(x.modeloVoz)}</dd><dt>Ligações</dt><dd><label class="row" style="gap:10px"><span class="switch"><input type="checkbox" data-act-change="ag-tel" data-id="${a.id}" ${x.tel?'checked':''} ${ed?'':'disabled'}><span></span></span>Atender ligações de clientes</label></dd></dl></div>`;
 if(k==='treino')v=`<p class="ag-why">Conversas de exemplo ensinam como ${ele(a)} deve responder em casos difíceis.</p>${x.treino.map(z=>`<div class="ag-row">${ic('graduation-cap','s')}<div class="tx"><b>${esc(z.t)}</b><span>Exemplo revisado</span></div></div>`).join('')}${ed?`<form class="row" data-form="ag-addtreino" data-id="${a.id}" style="margin-top:8px"><label class="sr" for="tr-in">Nova situação</label><input class="inp" id="tr-in" placeholder="Descreva a situação" style="flex:1"><button class="btn s" type="submit">${ic('plus','s')}Adicionar exemplo</button></form>`:''}`;
 if(k==='limites')v=`<div class="ag-sec"><h3>${ic('ban','s')}Nunca fala sobre</h3><div class="chips">${x.proib.map(p=>`<span class="chip">${esc(p)}</span>`).join('')}</div></div><div class="ag-sec"><div class="field" style="max-width:360px;margin:0"><label for="ag-tent">Passa para uma pessoa depois de</label><select class="inp" id="ag-tent" data-act-change="ag-tent" data-id="${a.id}" ${ed?'':'disabled'}>${['2','3','5'].map(n=>`<option value="${n}" ${x.tent===n?'selected':''}>${n} tentativas sem resolver</option>`).join('')}</select></div></div>`;
 if(k==='qual')v=`<p class="ag-why">${a.status==='noar'&&!agFresh(a)?`Nota da semana: ${agWeek(a).nota}. O que mais derruba a nota: respostas longas demais.`:'Ainda não calculado. A nota aparece depois das primeiras 20 conversas.'}</p><ul class="lst" style="font-size:14px"><li>Respondeu no tom da marca</li><li>Resolveu sem passar para a equipe</li><li>Não prometeu o que a loja não faz</li></ul><a class="btn g sm" href="#qualidade" style="margin-top:8px">${ic('arrow-right','s')}Ver em Qualidade</a>`;
 if(k==='perm'){const t=TEAM(a.team);v=`<dl class="kv"><dt>Pode ver dados de</dt><dd>${t&&t.reach==='rede'?'Toda a rede (Matriz)':'Só esta unidade'} <span class="small">Vem do time ${esc(t?t.name:'')}.</span></dd><dt>Bases</dt><dd>${x.bases.map(d=>`${esc(d.n)}: ${d.l.toLowerCase()}`).join(' · ')}</dd><dt>Quem pode mudar</dt><dd>Donos, admins e gestores do time</dd></dl>`}
 if(k==='custo')v=`<p class="ag-why">${a.status==='noar'?(([,v],d)=>`Gastou ${nfmt(v)} créditos desde ${fData(new Date(CRX.ciclos()[0].ini))}, cerca de ${nfmt(Math.round(v/d))} por dia.`)(HN.creditos().find(x=>x[0].id===a.id)||[0,0],CRX.dias(CRX.ciclos()[0].ini,Date.now())+1):'Ainda sem dados. A estimativa aparece depois da primeira semana no ar.'}</p><div class="field" style="max-width:360px"><label for="ag-lim">Limite mensal de créditos</label><select class="inp" id="ag-lim" data-act-change="ag-lim" data-id="${a.id}" ${ed?'':'disabled'}>${['Sem limite','10.000 créditos','20.000 créditos','40.000 créditos'].map(n=>`<option ${x.limite===n?'selected':''}>${n}</option>`).join('')}</select><span class="help">Ao chegar perto do limite, você recebe um aviso no Início.</span></div>`;
 return `<section class="ag-b" id="b-${k}"><div class="ag-bh"><h2>${ic(i)}${l}</h2></div><div class="ag-bb">${v}</div></section>`
}
/* Estrutura do OS atual: banner, faixa de números, acesso de pessoas, aprendizado
   e as 15 seções do menu de pontos, na mesma ordem e com os mesmos nomes e cores. */
const OSG=[['Quem ele é','var(--area-1)'],['O que ele sabe','var(--area-2)'],['Como ele trabalha','var(--area-3)'],['Com quem ele fala','var(--area-4)'],['Qualidade','var(--area-5)']];
const OSN=[['identidade','Identidade','id-card',0],['personalidade','Personalidade','smile',0],['voz','Voz','audio-lines',0],['conhecimento','Conhecimento','book-open',1],['memoria','Memória','brain',1],['instrucoes','Instruções','list-checks',1],['skills','Skills','wand-sparkles',1],['roteamento','Roteamento & Colaboração','route',2],['processos','Processos','workflow',2],['rotinas','Rotinas e relatórios','calendar-clock',2],['canais','Canais','radio-tower',3],['mensagens','Mensagens iniciais','message-square-text',3],['interacoes','Interações','history',3],['crm','CRM','contact',3],['qc','QC','shield-check',4]].map(x=>[x[0],x[1],x[2],OSG[x[3]][1],x[3]]);
const NAVID={identidade:'quem',conhecimento:'sabe',instrucoes:'faz',rotinas:'sozinho',canais:'onde'};
const BANNERS=['#335A97','#DD3E96','#7C3AED','#0F766E','#F97316','#1E293B'];
window.XO=a=>XO(a);
const SKD={luna:[['Montar o relatório de leads','Junta os leads da semana e manda pronto na segunda.',1],['Avisar queda de vendas','Olha o caixa todo dia e avisa quando cair mais de 10%.',1],['Comparar períodos','Compara mês, semana ou loja quando alguém pergunta.',1],['Fazer gráficos','Transforma os números em gráfico para a reunião.',0]],
 gui:[['Comparar fornecedores','Pede preço a três fornecedores e mostra o melhor.',1],['Fazer pedido de compra','Monta o pedido e espera a aprovação acima do limite.',1],['Conferir o estoque','Vê o que está acabando antes de comprar.',1]],
 rita:[['Montar proposta','Monta a proposta com itens, preço e prazo.',1],['Consultar cardápio','Busca preço e disponibilidade na base Cardápio.',1],['Agendar retirada','Marca horário na agenda da loja.',1],['Enviar Pix','Gera a cobrança e manda o código ao cliente.',1],['Cobrar resposta','Lembra o cliente da proposta parada.',0]],
 otto:[['Pedir avaliação','Pergunta como foi o pedido e guarda a nota.',1],['Responder avaliações','Sugere respostas às avaliações do Google.',1],['Oferecer de novo','Chama de volta quem não compra há 30 dias.',0]],
 clara:[['Marcar consulta','Mostra os horários livres e marca.',1],['Explicar convênios','Diz quais convênios a clínica atende.',1],['Remarcar consulta','Troca o horário sem passar pela recepção.',1]],
 davi:[['Confirmar consulta','Confirma na véspera e avisa quem não respondeu.',1],['Remarcar consulta','Troca o horário sem passar pela recepção.',1]],
 iris:[['Organizar briefing','Faz as perguntas do projeto e monta o resumo.',1],['Cobrar material','Lembra o cliente do que falta mandar.',0]]};
const skIni=a=>SKD[a.id]?SKD[a.id].map(([n,d,on])=>({n,d,on:!!on})):null;
function XO(a){const x=X(a);if(x.os)return window.CNX?CNX.bindOs(a,x.os):x.os;
 x.os={banner:'#2DDD00',ptab:'identidade',
  pers:{identidade:`${a.name} é ${a.pron==='ela'?'a':'o'} ${a.role.toLowerCase()} da ${O().name}. Conhece o cardápio de cor e trata cada cliente como vizinho.`,tracos:x.traits.join(', ')+(a.pron==='ela'?', Organizada':', Organizado'),tom:a.b.quem.tom||'Simpático e direto',humor:'Leve. Faz uma brincadeira curta quando o cliente brinca primeiro.',motivacoes:'Que ninguém saia sem resposta e que toda encomenda chegue certa.'},
  skills:skIni(a)||[{n:'Anotar encomendas',d:'Pergunta item, quantidade e dia, e confirma o resumo.',on:true},{n:'Consultar cardápio',d:'Busca preço e disponibilidade na base Cardápio.',on:true},{n:'Agendar retirada',d:'Marca horário na agenda da loja.',on:true},{n:'Enviar Pix',d:'Gera a cobrança e manda o código ao cliente.',on:false}],
  esc:{quem:'Carla Mendes',quando:['Cliente pede para falar com uma pessoa','Reclamação ou pedido de reembolso','Pedido acima de 100 unidades'],colegas:['Rita (Vendas)','Otto (Pós-venda)']},
  mems:[{t:'Juliana Prado prefere retirar depois das 17h',q:'Juliana Prado',d:-2},{t:'Escola Pequeno Saber encomenda todo mês para aniversariantes',q:'Escola Pequeno Saber',d:-6},{t:'Rodrigo Melo é alérgico a amendoim',q:'Rodrigo Melo',d:-9}],
  aprov:a.status==='precisa'?[{t:'Dar 10% de desconto para a Escola Pequeno Saber',w:'Pedido de 80 salgados para sexta'},{t:'Aceitar encomenda para domingo à tarde',w:'Fora do horário da loja'}]:[],
  campos:[['Nome',true],['Telefone',true],['E-mail',false],['Aniversário',true],['Bairro',true],['Como conheceu a loja',false]],
  etapas:['Novo contato','Pediu orçamento','Encomenda confirmada','Retirou','Voltou a comprar'],
  crit:[['Respondeu o que foi perguntado',30],['Confirmou o pedido antes de fechar',30],['Tom simpático',20],['Passou para a equipe quando devia',20]],
  agendas:[{n:'Agenda da loja',c:'Google Agenda',ok:true},{n:'Agenda da Carla',c:'Google Agenda',ok:false}],
  rel:[{n:'Resumo do dia',q:'Todo dia, 19h'},{n:'Encomendas da semana',q:'Toda segunda, 8h'}],
  iniciais:[`Oi! Sou ${a.pron==='ela'?'a':'o'} ${a.name}, da ${O().name}. Quer fazer uma encomenda ou tirar uma dúvida?`,'Hoje temos pão de queijo saindo do forno a cada 30 minutos.'],
  hist:[['Carla Mendes','trocou a mensagem de boas-vindas',-1],['Heitor Saraiva','ligou a skill Agendar retirada',-4]],
  canais:[['message-circle','WhatsApp','Conectado ao (31) 90000-1003',true],['globe','Balão no site','Instalado em headoffice.ai',true],['mail','E-mail','Não conectado',false],['phone','Telefone','Precisa de um número',false],['send','Telegram','Não conectado',false],['hash','Slack','Não conectado',false],['video','Reuniões','Entra em chamadas do Google Meet',false]],
  mcp:[{n:'Sistema de pedidos da loja',u:'mcp.headoffice.ai',ok:true}],
  pessoas:[['Carla Mendes','Responsável','Edita'],['Heitor Saraiva','Admin','Edita'],['Paula Nunes','Equipe','Só vê']],
  qc:{nota:agWeek(a).nota,amostra:42,top:'Respostas longas demais'}};
 if(window.GENTE)GENTE.os(a,x.os);
 return window.CNX?CNX.bindOs(a,x.os):x.os}
function osHead(c,l,i,hl,desc,right=''){return `<div class="ag-bh">${ic(i)}<h2 style="flex:1">${l}</h2>${right}</div><div class="os-hl"><p class="os-hlt">${hl}</p><p class="small">${desc}</p></div>`}
const HL=(a,b,c)=>`${a} ${b}${c?' '+c:''}`;
/* v3.10d números da semana por IAgente, coerentes com o estado (rascunho sem números, pausado sem semana nova) */
/* 3.28.1.4 · quem acabou de ir ao ar ainda não tem números da semana. 3.29 · números da fonte única (HN) */
const agFresh=a=>!!(a.pubAt&&Date.now()-a.pubAt<6*36e5);
/* rascunho ou recém-publicado: ainda não falou com nenhum cliente, então nada de atendimento, toque ou envio */
const semUso=a=>a.status==='rascunho'||agFresh(a);window.agSemUso=semUso;
function agWeek(a){const w=HN.semana(a),q=HN.nota(a);
  const paused=a.status==='pausado',draft=a.status==='rascunho';const days=a.saved?Math.max(1,Math.round((Date.now()-a.saved)/864e5)):1;
  /* 3.29 · a nota vem da Qualidade (QLX); recém-publicado ou sem nota ainda não mostra número */
  const fr=agFresh(a),ql=window.QLX?QLX.agQ(QLX.Q(),a.id):null,tem=!!(ql&&ql.nota!=null)&&!draft,novo=fr||(!draft&&!paused&&!!a.pub&&!tem);
  const nt=tem?QLX.n1(ql.nota):novo||draft?'':q?q.v.toLocaleString('pt-BR',{minimumFractionDigits:1}):'—';
  return {conv:novo?0:w.conv,res:novo?0:w.res,pass:novo?0:w.pass,nota:nt,tem:tem||!(novo||draft),resp:w.resp,gain:w.gain,paused,draft,novo,days,fresh:fr}}
function railNear(inst){/* v3.10 no computador a rolagem do menu começa num título de grupo, com o item aberto inteiro; no celular só traz o item para perto */
 const r=document.querySelector('.os-rail'),a=r&&r.querySelector('[aria-current=page]');if(!a)return;const horiz=r.scrollWidth>r.clientWidth+4&&r.scrollHeight<=r.clientHeight+4;
 if(horiz){const rr=r.getBoundingClientRect(),ar=a.getBoundingClientRect();/* fora do esmaecido das pontas (48px): a parte marcada vai para o meio da fileira */if(ar.right>rr.right-56||ar.left<rr.left+56)r.scrollBy({left:ar.left-rr.left-(rr.width-ar.width)/2,behavior:inst||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 let g=a.previousElementSibling;while(g&&!g.classList.contains('os-rg'))g=g.previousElementSibling;
 const R0=r.getBoundingClientRect().top-r.scrollTop,ot=el=>el.getBoundingClientRect().top-R0;/* posição dentro do menu, seja qual for o pai posicionado */
 const aTop=ot(a),aBot=aTop+a.offsetHeight;let t=g?ot(g)-8:aTop-8;if(aBot-t>r.clientHeight-8)t=aBot-r.clientHeight+12;const mx=r.scrollHeight-r.clientHeight;if(t>mx){const tops=[...r.children].map(c=>ot(c)-8).filter(v=>v<=mx);const sn=tops.length?Math.max(...tops):0;t=(aBot-sn>r.clientHeight-4)?mx:sn}t=Math.max(0,t);if(Math.abs(r.scrollTop-t)>2)r.scrollTo({top:t,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function osSec(id,col,body){return `<section class="ag-b os-b" id="b-${id}" style="--sc:${col}">${body}</section>`}
function osRow(icn,t,s,right=''){return `<div class="ag-row">${icn&&icn.startsWith('<')?icn:ic(icn,'s')}<div class="tx"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>${right}</div>`}
function osSw(act,id,i,on,ed,label){return `<label class="switch" aria-label="${esc(label)}"><input type="checkbox" data-act-change="${act}" data-id="${id}" data-i="${i}" ${on?'checked':''} ${ed?'':'disabled'}><span></span></label>`}

/* 3.26 · Página do IAgente com tudo em sequência (escolhida na revisão de 28/12/2026).
   Rolagem normal, sem prender. Cada parte com faixa de título que fica presa enquanto se lê (achado da Wikimedia),
   grupos como divisórias, Zona de risco por último e separada. O menu acompanha (sqSpy, mais abaixo).
   Estudo: reuniao-2026-12-28/teste-passagem/estudo-passagem.md */
function sqPane(a,ovG,risk,S,SUM){const o=[];const pr=t=>a.pron==='ela'?t.replace(' ele ',' ela '):t;
 const band=(k,l,i,c,st,sm='')=>`<div class="sq-t" id="sqt-${k}" tabindex="-1" style="--c:${c}"><span class="os-ni">${ic(i,'s')}</span>${window.AGX?AGX.titulo(a,k,l,sm):`<h2>${l}</h2>`}${st}${window.AGX?AGX.seta(k):''}</div>`,cf=k=>window.AGX&&AGX.fech(a,k)?' sq-f':'';
 o.push(`<section class="sq-p sq-geral" data-k="geral" aria-labelledby="sqt-geral" style="--c:var(--t1)">${band('geral','Visão geral','layout-grid','var(--t1)','')}${ovG}</section>`);
 OSN.forEach(([k,l,i,c,g],n)=>{const id=NAVID[k]||k,ok=SUM[k][1];const h=S.find(x=>x.includes('id="b-'+id+'"'));if(!h)return;
  if(n===0||OSN[n-1][4]!==g){const gd=`<div class="sq-g" style="--c:${c};--ci:${c.replace(')','-ink)')}" aria-hidden="true"><span>${pr(OSG[g][0])}</span></div>`;o.push(n===0&&window.AGX?`<div class="sq-gt">${gd}${AGX.tudo()}</div>`:gd)}
  o.push(`<section class="sq-p${cf(id)}" data-k="${id}" aria-labelledby="sqt-${id}" style="--c:${c}">${band(id,l,i,c,ok?'':`<span class="sq-st">${ic('circle-alert','s')}Falta algo</span>`,SUM[k][0])}${h}</section>`)});
 o.push(`<div class="sq-dzs" aria-hidden="true"></div><section class="sq-p sq-risco${cf('risco')}" data-k="risco" aria-labelledby="sqt-risco" style="--c:var(--danger-ink)">${band('risco','Zona de risco','triangle-alert','var(--danger-ink)','','Pausar ou excluir')}${risk}</section>`);
 return o.join('')}
/* os números do resumo acompanham a resposta sem redesenhar a página (chamado por pra-voce.js) */
const agPed=(s2,n)=>s2?(n?` e <b>${n} ${n>1?'pedidos esperam':'pedido espera'}</b> você.`:'.'):(n?` <b>${n} ${n>1?'pedidos esperam':'pedido espera'}</b> você.`:' Nada espera você agora.'),agEsp=n=>n?n===1?'1 coisa espera você':n+' coisas esperam você':'Tudo respondido';
window.agPv=()=>{if(!(st.route||'').startsWith('agente-'))return;const a=AG(st.route.slice(7)),p=document.getElementById('ag-ped'),e=document.getElementById('ag-esp');if(!a)return;const n=PV.byAgent(a.id).filter(z=>!(a.status==='erro'&&z.kind==='falha')).length;if(p)p.innerHTML=agPed(a.status==='erro'?1:a.status==='pausado'?1:0,n);if(e)e.textContent=agEsp(n+(+e.dataset.x||0));const b=document.querySelector('.os-agh .os-id .badge');if(b)b.outerHTML=badge(a.status)};
function agPage(id){
 const a=O().agents.find(x=>x.id===id);
 if(!a)return emptyState('bot','Este IAgente não está neste escritório','Ele pode ter sido excluído ou ser de outro escritório.',`<a class="btn p" href="#inicio">Ir para o Início</a>`);
 const x=X(a),o=XO(a),R=ready(a),ed=can('editar'),t=TEAM(a.team),live=a.status!=='rascunho';
 const col=Object.fromEntries(OSN.map(s=>[s[0],s[3]]));
 /* Banner do IAgente, como o HeroBanner do OS */
 const hero=`<header class="os-agh" style="--bn:${o.banner}"><i class="os-agbg" aria-hidden="true"></i>${a.photo?`<i class="lg-ph" aria-hidden="true" style="background-image:url(${a.photo})"></i>`:''}
   <div class="os-av">${face(a,72,'20px')}${ed?`<button class="iconbtn os-avbtn" data-act="ag-avatar" data-id="${a.id}" aria-label="Gerar ou trocar foto" data-tip="Gerar ou trocar foto">${ic('wand-sparkles','s')}</button>`:''}</div>
   <div class="os-id"><div class="row" style="gap:10px;flex-wrap:wrap"><h1>${esc(a.name)}</h1>${badge(a.status)}${!live&&window.PRONTO?PRONTO.pilula(a):''}</div>
    <div class="ag-sub"><span>${esc(a.role)}</span><span class="os-dot">·</span>${ed?`<button class="os-team" data-act="ag-move" data-id="${a.id}">${ic('users','s')}Time ${esc(t?t.name:'')}${ic('chevron-down','s')}</button>`:`<span>Time ${esc(t?t.name:'')}</span>`}<span id="savedind" data-ts="${a.saved}" class="row" style="gap:4px">${ic('circle-check','s')}<span>${window.hoVale?hoVale.tx(a):' Salvo '+rel(a.saved)}</span></span></div></div>
   <div class="ag-acts">${ed?`<button class="iconbtn os-bnbtn" data-act="pop" data-pop="ag-banner" data-id="${a.id}" aria-label="Mudar a cor do cabeçalho" data-tip="Mudar a cor do cabeçalho">${ic('palette','s')}</button>`:''}<button class="btn s" data-act="test" data-id="${a.id}">${ic('play','s')}<span>Testar<span class="tx-x"> conversa</span></span></button>
    ${live?'':ed?`<button class="btn ${R.miss.length?'s':'p'}" data-act="ag-publish" data-id="${a.id}">${ic('rocket','s')}Publicar</button>`:lockBtn('Publicar',LOCK_EDIT,'s')}
    <button class="iconbtn" data-act="pop" data-pop="agentpage" data-id="${a.id}" aria-label="Mais ações" data-tip="Mais ações">${ic('ellipsis')}</button></div>
  </header>`;
 /* v3.8 a Visão geral conta o estado de verdade: rascunho mostra o que falta para publicar; com erro, o erro e como resolver; precisa de você, o que espera; pausado, como retomar */
 const ERR={luna:['parou de gerar o relatório de leads','Ela ainda não tem acesso ao CRM do escritório. Continua respondendo no chat, mas o relatório de segunda não sai.','Dar acesso ao CRM','Falta o acesso ao CRM','A Luna agora lê o CRM e voltou ao relatório.']};
 const er=ERR[a.id]||['tem um canal com problema','Um canal parou de receber mensagens. Os clientes desse canal estão sem resposta.','Ver o canal','Um canal parou de receber mensagens'];
 const stBand=a.status==='erro'?`<div class="card ag-state err" style="margin-top:16px"><span class="ags-i">${ic('triangle-alert')}</span><div class="ags-t"><b>${esc(a.name)} ${er[0]}</b><p class="small">${er[1]}</p></div><div class="ags-a"><button class="btn g sm" data-act="ag-jump" data-to="b-onde">Ver o que falhou</button>${ed?`<button class="btn p sm" data-act="ag-fix" data-id="${a.id}">${ic('refresh-cw','s')}${er[2]}</button>`:''}</div></div>`
  :a.status==='precisa'?`<div class="card ag-state need" style="margin-top:16px"><div class="ags-h"><span class="ags-i">${ic('hand')}</span><b>${o.aprov.length?`${o.aprov.length===1?'1 pedido espera':o.aprov.length+' pedidos esperam'} a sua decisão`:'Nada esperando você agora'}</b></div>${o.aprov.map((q,i)=>`<div class="ags-row"><div class="ags-t"><b>${esc(q.t)}</b><p class="small">${esc(q.w)}</p></div><div class="ags-a"><button class="btn g sm" data-act="ag-aprov" data-id="${a.id}" data-i="${i}" data-ok="0">Recusar</button><button class="btn p sm" data-act="ag-aprov" data-id="${a.id}" data-i="${i}" data-ok="1">Aprovar</button></div></div>`).join('')}</div>`
  :a.status==='pausado'?`<div class="card ag-state pause" style="margin-top:16px"><span class="ags-i">${ic('pause')}</span><div class="ags-t"><b>${esc(a.name)} está pausad${art(a)} desde ${fData(new Date(a.saved))}</b><p class="small">Quem escreve recebe a mensagem de ausência. As conversas antigas continuam em Conversas.</p></div><div class="ags-a">${ed?`<button class="btn p sm" data-act="ag-resume" data-id="${a.id}">${ic('play','s')}Retomar</button>`:''}</div></div>`:'';
 const band=live?stBand:`<div class="card ag-ready" style="margin-top:16px"><div class="spread"><b>Pronto para publicar: <span class="num">${R.n} de 5</span></b><span class="small">${R.miss.length?'Cada item leva ao lugar certo.':'Tudo pronto. Teste uma conversa antes, se quiser.'}</span></div><div class="progress" style="margin-top:12px"><i style="width:${R.n*20}%"></i></div>
  ${R.miss.length?`<ul>${R.miss.map(m=>`<li><a href="#b-${m[0]}" data-act="ag-jump" data-to="b-${m[0]}">${ic('circle-alert','s')}${esc(m[1])}${ic('arrow-right','s')}</a></li>`).join('')}</ul>`:''}</div>`;
 /* Faixa de números, acesso de pessoas e aprendizado */
 const stats=!live?`<div class="os-empty"><span class="os-emi">${ic('chart-line','s')}</span><div><b>Os números aparecem depois que ${ele(a)} for publicad${art(a)}</b><p class="small">Conversas, resolvidas sem ajuda, nota de qualidade e créditos, semana a semana.</p></div><button class="btn s sm" data-act="test" data-id="${a.id}">${ic('play','s')}Testar uma conversa</button></div>`:`<div class="os-strip">${(W=>[['message-circle',String(W.conv),'conversas em 7 dias'],['circle-check',W.paused?'—':W.res+'%','resolvidas sem ajuda'],['hand',String(W.pass),'passadas para a equipe'],['star',W.nota,W.paused?'nota antes da pausa':'nota de qualidade'],['wallet',W.paused?'1.090':'18.240','créditos no mês']])(agWeek(a)).map(([i,v,l])=>`<div>${ic(i,'s')}<b class="num">${v}</b><span>${l}</span></div>`).join('')}</div>`;
 const people=`<div class="card pad os-mini"><div class="spread"><b class="row" style="gap:8px">${ic('users','s')}Quem acessa</b>${ed?`<button class="btn g sm" data-act="invite">${ic('user-plus','s')}Convidar</button>`:''}</div><div class="os-ppl">${o.pessoas.map(([n,r,p])=>`<div class="row" style="gap:10px">${face({name:n},28)}<span style="flex:1;min-width:0"><b>${esc(n)}</b><span class="small"> · ${r}</span></span><span class="badge b-neu">${p}</span></div>`).join('')}</div></div>`;
 const learn=`<div class="card pad os-mini"><div class="spread"><b class="row" style="gap:8px">${ic('graduation-cap','s')}Aprendizado sozinho</b>${osSw('ag-learn',a.id,0,x.aprende,ed,'Aprender sozinho')}</div><p class="small" style="margin-top:8px">${x.aprende?`Ligado. Aprendeu 3 coisas nesta semana. ${esc(x.sug||'')}`:'Desligado. Quando ligado, sugere respostas novas a partir das conversas e você aprova antes.'}</p><button class="btn g sm" style="margin-top:8px" data-act="ag-trainhist" data-id="${a.id}">${ic('history','s')}Histórico de treino</button></div>`;
 const top=`${band}${stats}<div class="os-g2">${people}${learn}</div>`;

 /* Navegação por pontos (SectionDotsNav) */
 const chOk=CNT.filter(([k])=>k!=='apps'&&cnTabOn(a,CN(a),k)).length;
 const pl=(n,a,b)=>n+' '+(n===1?a:b);
 const SUM={identidade:[esc(a.role),R.ok.quem],personalidade:[x.traits.slice(0,2).join(', '),true],voz:[window.AGD?'Voz '+esc(AGD.V(a).sel):esc((a.b.quem.voz||'Voz calma').split(',')[0]),true],conhecimento:[pl(a.b.sabe.itens.length,'arquivo ou site','arquivos e sites'),R.ok.sabe],memoria:[pl(o.mems.length,'lembrança','lembranças')+(o.aprov.length?' · '+o.aprov.length+' para aprovar':''),!o.aprov.length],instrucoes:[pl(a.b.faz.tarefas.length,'tarefa','tarefas')+' · '+pl(a.b.faz.regras.length,'regra','regras'),R.ok.faz],skills:[o.skills.filter(z=>z.on).length+' de '+o.skills.length+' ligadas',true],roteamento:['Passa para '+esc(o.esc.quem),true],interacoes:[semUso(a)?'Só testes e mudanças':'4 nesta semana',true],mensagens:[pl(o.iniciais.length,'mensagem','mensagens'),true],crm:[pl(o.campos.filter(z=>z[1]).length,'dado coletado','dados coletados'),true],rotinas:[pl(a.b.sozinho.rotinas.length,'rotina','rotinas'),R.ok.sozinho],processos:[pl(x.proc.length,'processo','processos'),true],canais:[chOk===1?'1 ligado':chOk+' ligados',R.ok.onde],qc:[live&&agWeek(a).tem?'Nota '+agWeek(a).nota:'Sem nota ainda',true]};
 const done=OSN.filter(z=>SUM[z[0]][1]).length;
 const over=`<section class="os-over"><div class="os-ovh"><div class="os-ring" style="--p:${Math.round(done/OSN.length*100)}"><b class="num">${done}<small>/${OSN.length}</small></b></div><div><h2>Configuração ${do_(a)} ${esc(a.name)}</h2><p class="small">${done===OSN.length?(a.status==='erro'?a.id==='luna'?'Tudo configurado. Falta só o acesso ao CRM.':'Tudo configurado, mas uma conexão caiu. Veja o aviso acima.':'Tudo configurado.'):`${OSN.length-done===1?'Falta 1 parte':'Faltam '+(OSN.length-done)+' partes'}. ${TQ()} em uma para abrir.`}</p></div></div>
  <div class="os-tiles">${OSN.map(([k,l,i,c])=>{const id=NAVID[k]||k,[sm,ok]=SUM[k];return `<a class="os-tile" href="#b-${id}" data-act="ag-jump" data-to="b-${id}" style="--c:${c}"><span class="os-ti">${ic(i,'s')}</span><span class="os-tt"><b>${l}</b><span>${sm}</span></span><span class="os-ts ${ok?'ok':'no'}" aria-label="${ok?'completo':'falta algo'}">${ic(ok?'check':'circle-alert','s')}</span></a>`}).join('')}</div></section>`;
 const nav=`<nav class="ag-nav os-dots" aria-label="Seções ${do_(a)} ${esc(a.name)}">${OSN.map(([k,l,i,c])=>{k=NAVID[k]||k;return `<a href="#b-${k}" data-act="ag-jump" data-to="b-${k}" style="--c:${c}"><span class="os-ni">${ic(i,'s')}</span>${l}</a>`}).join('')}<a href="#b-risco" data-act="ag-jump" data-to="b-risco" class="dz">${ic('triangle-alert','s')}Zona de risco</a></nav>`;

 /* Seções na ordem do OS. As que já existiam (quem, faz, sabe, onde, sozinho) mantêm o modo editar. */
 const S=[];
 if(st.editing===a.id+':quem'){S.push(block(a,'quem','Identidade','user',`<span class="os-hl1">${HL('Quem é','o seu IAgente','',col.identidade)}</span>Nome, cargo, como tratar e o time onde trabalha.`,R.ok.quem,ed).replace('id="b-quem"','id="b-quem" style="--sc:'+col.identidade+'"'))}
 else S.push(osSec('quem',col.identidade,osHead('','Identidade','user',HL('Quem é','o seu IAgente','',col.identidade),'Como ele se apresenta para os clientes.',`<span class="badge ${R.ok.quem?'b-noar':'b-prec'}">${ic(R.ok.quem?'check':'circle-alert','s')}${R.ok.quem?'Completo':'Falta algo'}</span>${ed?`<button class="btn s sm" data-act="ag-edit" data-id="${a.id}" data-k="quem">${ic('pencil','s')}Editar</button>`:''}`)+`<div class="ag-bb">
  <div class="os-idc"><div class="os-idp">${face(a,132,'24px')}</div><div class="os-idi">
   <div class="os-chips"><span>${ic('briefcase','s')}${esc(a.role)}</span><span>${ic('user','s')}Tratar como ${a.pron==='ela'?'ela':a.pron==='ele'?'ele':'neutro'}</span><span>${ic('users','s')}Time ${esc(t?t.name:'')}</span><button class="os-vchip" data-act="ag-listen">${ic('play','s')}${esc((a.b.quem.voz||'Voz calma').split(',')[0])}</button></div>
   <div class="os-say"><span class="os-say-l">${ic('message-circle','s')}Jeito de falar</span>“${esc(a.b.quem.tom||'Ainda não definido')}”</div>
   <div class="os-tr">${x.traits.map(z=>`<span>${ic('sparkle','s')}${esc(z)}</span>`).join('')}</div>
  </div></div>
  <div class="os-g2b"><div class="os-catv"><span class="os-lbl">${ic('id-card','s')}Como aparece no catálogo</span><div class="os-catc">${face(a,56,'14px')}<div><b>${esc(a.name)}</b><span>${esc(a.role)}</span></div>${badge(a.status)}</div>${ed?`<button class="btn g sm" data-act="ag-edit" data-id="${a.id}" data-k="quem">${ic('pencil','s')}Editar cartão</button>`:''}</div>
   <div class="os-inh"><span class="os-lbl">${ic('git-branch','s')}Vem do time ${esc(t?t.name:'')}</span><div class="os-inhl"><span>${ic('ban','s')}Regras</span><span>${ic('clock','s')}Horário da loja</span><span>${ic('palette','s')}Tom da marca</span></div><p class="small">Mudar aqui vale só para ${art(a)} ${esc(a.name)}.</p></div></div>
  ${ed?askBox(a,'quem','Identidade',['Deixe o tom mais formal','Use o nome do cliente na resposta']):''}</div>`));
 const P=o.pers,PT=[['identidade','Identidade'],['tracos','Traços'],['tom','Tom'],['humor','Humor'],['motivacoes','Motivações']];
 const SL=o.sl||(o.sl={formal:35,detalhe:40,humor:60}),SLD=[['formal','Descontraído','Formal'],['detalhe','Direto ao ponto','Explica tudo'],['humor','Sério','Bem-humorado']];
 const GP=window.GENTE?GENTE.de(a).perg:'',sample=(SL.formal>60?`Boa tarde! Aqui é ${art(a)} ${a.name}, da ${O().name}. Em que posso ajudar?`:`Oi! Sou ${art(a)} ${a.name}${SL.humor>60?' 😊':'.'} Me conta o que você precisa?`)+(SL.detalhe>60?' Posso te explicar o passo a passo e já deixo tudo anotado.':'');
 S.push(osSec('personalidade',col.personalidade,osHead('','Personalidade','sparkles',HL('Molde a','personalidade','do seu IAgente',col.personalidade),'Arraste para ajustar. A prévia ao lado muda na hora.')+`<div class="ag-bb"><div class="os-pers"><div class="os-sls">${SLD.map(([k,l,r])=>`<div class="os-sl"><div class="spread"><span>${l}</span><span>${r}</span></div><input type="range" min="0" max="100" step="5" value="${SL[k]}" style="--v:${SL[k]}%" aria-label="${l} ou ${r}" data-act-change="ag-sl" data-act-input="ag-sli" data-id="${a.id}" data-k="${k}" ${ed?'':'disabled'}></div>`).join('')}
  <div class="os-tr">${x.traits.map(z=>`<span>${ic('sparkle','s')}${esc(z)}</span>`).join('')}${ed?`<button class="os-addt" data-act="ag-edit" data-id="${a.id}" data-k="quem">${ic('plus','s')}Traço</button>`:''}</div></div>
  <div class="os-prev"><span class="os-lbl">${ic('eye','s')}Prévia: como ${ele(a)} responde</span><div class="os-bub os-bub-c">${esc(GP||'Oi, vocês fazem encomenda para sábado?')}</div><div class="os-bub os-bub-a">${face(a,28)}<span>${esc(sample)}</span></div></div></div>
  <details class="os-det" ${o.det?'open':''}><summary>${ic('pencil-line','s')}Escrever com detalhes: identidade, traços, tom, humor e motivações</summary><div class="tabs" role="tablist" style="margin:12px 0">${PT.map(([k,l])=>`<button role="tab" aria-selected="${o.ptab===k}" data-act="ag-ptab" data-id="${a.id}" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="field"><label class="sr" for="pt-in">${PT.find(z=>z[0]===o.ptab)[1]}</label><textarea class="inp" id="pt-in" rows="3" ${ed?'':'disabled'} data-act-input="ag-pers" data-id="${a.id}">${esc(P[o.ptab])}</textarea><span class="help">Salva sozinho enquanto você escreve.</span></div>
  ${ed?`<button class="btn s sm" data-act="ag-regen" data-id="${a.id}">${ic('wand-sparkles','s')}Regenerar perfil a partir do cargo</button>`:''}</details></div>`));
 S.push(b1Voz(a,ed,col.voz,x));
 if(window.AGD&&st.editing!==a.id+':sabe')S.push(AGD.sabe(a,ed,col.conhecimento,x));else S.push(block(a,'sabe','Conhecimento','book-open',`<span class="os-hl1">${HL('Treine a sua','base de conhecimento','com arquivos e links',col.conhecimento)}</span>Envie arquivos e links para o IAgente aprender com o seu conteúdo.`,R.ok.sabe,ed).replace('id="b-sabe"','id="b-sabe" style="--sc:'+col.conhecimento+'"'));
 S.push(osSec('memoria',col.memoria,osHead('','Memória','brain',HL('O que','lembra','de cada cliente',col.memoria),'Lembrar das conversas anteriores, o que já guardou e o que espera a sua aprovação.')+`<div class="ag-bb">
  <div class="ag-sec">${osRow('brain','Lembrar das conversas anteriores de cada cliente',`Assim ${ele(a)} sabe o que a pessoa pediu da última vez.`,osSw('ag-mem',a.id,0,a.b.sabe.memoria,ed,'Memória'))}</div>
  <div class="ag-sec"><h3>${ic('search','s')}O que já guardou · <span class="num">${o.mems.length}</span></h3>${o.mems.map((m,i)=>osRow('bookmark',esc(m.t),`${esc(m.q)} · ${fData(plusDays(m.d))}`,ed?`<button class="iconbtn" data-act="ag-memdel" data-id="${a.id}" data-i="${i}" aria-label="Esquecer: ${esc(m.t)}" data-tip="Esquecer">${ic('trash-2','s')}</button>`:'')).join('')||'<p class="small">Nada guardado.</p>'}</div>
  <div class="ag-sec"><h3>${ic('hand','s')}Esperando aprovação · <span class="num">${o.aprov.length}</span></h3>${o.aprov.map((p,i)=>osRow('circle-help',esc(p.t),esc(p.w),ed?`<span class="row" style="gap:6px"><button class="btn g sm" data-act="ag-apr" data-id="${a.id}" data-i="${i}" data-v="0">Recusar</button><button class="btn s sm" data-act="ag-apr" data-id="${a.id}" data-i="${i}" data-v="1">Aprovar</button></span>`:'')).join('')||'<p class="small">Nada esperando você.</p>'}</div>
  <div class="ag-sec"><h3>${ic('database','s')}Dados e automações</h3>${x.bases.map(d=>osRow('table',esc(d.n),esc(d.l),`<a class="btn g sm" href="#dados">Ver na Base</a>`)).join('')}</div></div>`));
 S.push(block(a,'faz','Instruções','scroll-text',`<span class="os-hl1">${HL('O que','faz','e como se comporta',col.instrucoes)}</span>Tarefas, regras, respostas prontas e o que nunca deve fazer.`,R.ok.faz,ed).replace('id="b-faz"','id="b-faz" style="--sc:'+col.instrucoes+'"')
  .replace('</div></section>',`<div class="ag-sec"><h3>${ic('ban','s')}Comportamento: nunca fala sobre</h3><div class="chips">${x.proib.map(p=>`<span class="chip">${esc(p)}</span>`).join('')}</div></div></div></section>`));
 if(window.AGD)S.push(AGD.skills(a,ed,col.skills,o));else S.push(osSec('skills',col.skills,osHead('','Skills','zap',HL('Habilidades que','ele usa','nas conversas',col.skills),'Cada skill é uma ação que o IAgente sabe fazer. Desligue as que ele não deve usar.',ed?`<button class="btn s sm" data-act="go-loja" data-id="${a.id}">${ic('store','s')}Explorar a Loja</button>`:'')+`<div class="ag-bb">${o.skills.map((s,i)=>osRow('zap',esc(s.n),esc(s.d),osSw('ag-skill',a.id,i,s.on,ed,s.n))).join('')}</div>`));
 S.push(b1Rot(a,ed,col.roteamento));
 S.push(osSec('interacoes',col.interacoes,osHead('','Interações','history',HL('Tudo o que','aconteceu','com este IAgente',col.interacoes),'Conversas, mudanças e entregas, da mais nova para a mais antiga.')+`<div class="ag-bb">${[...(semUso(a)?(z=>z?[['badge-check',z.ok===z.p?`Passou nos ${z.p} testes`:`Passou em ${z.ok} de ${z.p} testes`,'com clientes de mentira',z.d]]:[])((b1D(a).qc.hist||[])[0]):window.GENTE&&GENTE.de(a).inter||[['message-circle','Atendeu Juliana Prado no WhatsApp','passou para a equipe',0],['file-text','Entregou o Resumo do dia para Carla Mendes','',-1]]),['pencil',o.hist[0][0]+' '+o.hist[0][1],'',o.hist[0][2]],['zap',o.hist[1][0]+' '+o.hist[1][1],'',o.hist[1][2]]].map(([i,t,s,d])=>osRow(i,esc(t),`${fData(plusDays(d))}${s?' · '+s:''}`)).join('')}<div class="row" style="margin-top:10px"><button class="btn g sm" data-act="ag-history" data-id="${a.id}">${ic('history','s')}Histórico de versões</button><button class="btn g sm" data-act="ad-entregas" data-id="${a.id}">${ic('files','s')}Entregas</button></div></div>`));
 S.push(b1Ini(a,ed,col.mensagens));
 S.push(osSec('crm',col.crm,osHead('','CRM','database',HL('Como configurar o seu','CRM e banco de dados de usuários','',col.crm),'Escolha que dados o IAgente deve coletar de cada lead.')+`<div class="ag-bb">
  <div class="ag-sec"><h3>${ic('list-checks','s')}Dados que coleta</h3><div class="os-fields">${o.campos.map(([n,on],i)=>`<label class="choice"><input type="checkbox" ${on?'checked':''} ${ed?'':'disabled'} data-act-change="ag-campo" data-id="${a.id}" data-i="${i}">${n}</label>`).join('')}</div></div>
  <div class="ag-sec"><h3>${ic('kanban','s')}Etapas do funil${window.CRM_PIPE?(CRM_PIPE.has(a.id)?`<span class="os-stn">${esc(CRM_PIPE.name(a.id))} · ${CRM_PIPE.count(a.id)} leads</span><button class="btn s sm os-sto" data-act="crm-open" data-id="${a.id}">${ic('arrow-right','s')}Abrir o funil no CRM</button>`:`<span class="os-stn">Usa Todos os funis · ainda sem leads ${art(a)==='a'?'dela':'dele'}</span><button class="btn s sm os-sto" data-act="crm-open" data-id="all">${ic('arrow-right','s')}Abrir o funil no CRM</button>`):''}</h3><div class="os-stages">${(window.CRM_PIPE?(CRM_PIPE.has(a.id)?CRM_PIPE.stages(a.id):CRM_PIPE.stages('all')):o.etapas).map((e,i)=>`<span>${i?ic('chevron-right','s'):''}<b>${esc(e)}</b></span>`).join('')}</div></div>
  <div class="ag-sec"><h3>${ic('gauge','s')}Critérios de pontuação</h3>${o.crit.map(([n,p])=>`<div class="os-crit"><span>${esc(n)}</span><div class="progress"><i style="width:${p*2.5}%"></i></div><b class="num">${p} pts</b></div>`).join('')}</div>
  <div class="ag-sec"><h3>${ic('repeat','s')}Acompanhamentos</h3>${osRow('repeat','Follow-ups automáticos','Sequências com espera, canal e hora certa. Ficam logo abaixo.',`<button class="btn g sm" data-act="b1-tofol">Ver${ic('arrow-down','s')}</button>`)}</div></div>`));
 S[S.length-1]+=b1Fol(a,ed,col.crm);
 S.push(block(a,'sozinho','Rotinas e relatórios','calendar-clock',`<span class="os-hl1">${HL('Como criar','rotinas automatizadas e relatórios inteligentes','',col.rotinas)}</span>Tarefas que repetem sozinhas, com dia, hora e para quem vai.`,R.ok.sozinho,ed).replace('id="b-sozinho"','id="b-sozinho" style="--sc:'+col.rotinas+'"')
  .replace('</div></section>',`<div class="ag-sec"><h3>${ic('calendar','s')}Agendas conectadas</h3>${o.agendas.map(g=>osRow('calendar',esc(g.n),g.c+(g.ok?' · conectada':' · não conectada'),g.ok?`<span class="badge b-noar">${ic('check','s')}Conectada</span>`:ed?`<button class="btn s sm" data-act="cnx-novo" data-app="googlecalendar" data-para="${a.id}">Conectar</button>`:'')).join('')}</div><div class="ag-sec"><h3>${ic('file-chart-column','s')}Relatórios</h3>${o.rel.map(r=>{/* 3.28.1.4 · o mesmo relatório tem um horário só: o da rotina */const rt=((a.b.sozinho||{}).rotinas||[]).find(z=>z.n===r.n);return osRow('file-text',esc(r.n),esc(rt?rt.q:r.q))}).join('')}</div></div></section>`));
 S.push(osSec('processos',col.processos,osHead('','Processos','workflow',HL('O passo a passo','de cada atendimento','',col.processos),'Programa de configuração e fluxos que o IAgente segue.')+`<div class="ag-bb">
  <div class="ag-sec"><h3>${ic('clipboard-list','s')}Programa de configuração · <span class="num">${x.setup.length} de ${x.setup.length}</span></h3><div class="progress"><i style="width:100%"></i></div><p class="small" style="margin-top:8px">${ic('mail-check','s')} Plano enviado por e-mail em ${x.plano}.</p></div>
  ${x.proc.map(p=>`<div class="ag-sec"><h3>${ic('workflow','s')}${esc(p.n)}</h3><ol class="ag-steps">${p.p.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')}
  ${ed?`<button class="btn g sm" data-act="ad-processo" data-id="${a.id}">${ic('plus','s')}Novo processo</button>`:''}</div>`));
 S.push(cnSection(a,o,x,ed)); /* v3.12 Canais: abas Portal, Bolha no site e os outros canais (cnSection, no fim do arquivo) */
 S.push(b1Qc(a,ed,col.qc,live,o));
 const risk=`<section class="risk" id="b-risco"><h3>${ic('triangle-alert','s')}Zona de risco</h3><p>Ações que mudam o que ${art(a)} ${esc(a.name)} faz para clientes.</p>
  <div class="ritem"><div><b>${a.status==='pausado'?'Retomar':'Pausar'} ${esc(a.name)}</b><p class="small">${a.status==='pausado'?`${a.pron==='ela'?'Ela':'Ele'} volta a responder nos canais conectados.`:'Para de responder em todos os canais. Dá para reativar quando quiser.'}</p></div>${ed?(a.status==='pausado'?`<button class="btn s" data-act="ag-resume" data-id="${a.id}">${ic('play','s')}Retomar</button>`:`<button class="btn s" data-act="ag-pause" data-id="${a.id}">${ic('pause','s')}Pausar</button>`):lockBtn('Pausar',LOCK_EDIT,'s')}</div>
  <div class="ritem"><div><b>Transferir para outro escritório</b><p class="small">Leva ${art(a)} ${esc(a.name)} com tudo o que sabe.</p></div>${ed?`<button class="btn s" data-act="ad-transf" data-id="${a.id}">${ic('arrow-right-left','s')}Transferir</button>`:''}</div>
  <div class="ritem"><div><b>Excluir ${esc(a.name)}</b><p class="small">Apaga o IAgente e o que ${ele(a)} aprendeu. As conversas antigas ficam em Conversas.</p></div>${ed?`<button class="btn ds" data-act="ag-del" data-id="${a.id}">${ic('trash-2','s')}Excluir</button>`:lockBtn('Excluir',LOCK_EDIT,'ds')}</div></section>`;

 /* v3.9 Visão geral com vidro líquido (chave no topo do protótipo): resumo da Iara, o que espera você, números e o que falta configurar */
 const ovG=(()=>{const ags=O().agents,ix=Math.max(0,ags.indexOf(a)),cred=(HN.creditos().find(x=>x[0].id===a.id)||[0,0])[1];
  const items=[];
  if(!live&&a.imp)items.push({c:'var(--area-2)',i:'import',t:`Veio do ${esc(a.imp)}: revise e teste antes de publicar`,w:`A Iara trouxe o jeito de falar, as instruções e o que ${ele(a)} sabe. Teste com as perguntas que seus clientes fazem e compare com o que ${ele(a)} respondia lá.`,b:`<button class="btn s sm" data-act="test" data-id="${a.id}">${ic('play','s')}Testar conversa</button>`});
  if(!live&&!window.PRONTO)R.miss.forEach(m=>items.push({c:'var(--warn)',i:'circle-alert',t:m[1],w:'Falta para publicar. Leva ao lugar certo.',b:`<button class="btn s sm" data-act="ag-jump" data-to="b-${m[0]}">Abrir${ic('arrow-right','s')}</button>`}));
  if(a.status==='erro')items.push({c:'var(--danger)',i:'plug',t:er[2],w:`${esc(a.name)} ${er[0]}. ${er[1]}`,b:`<button class="btn g sm" data-act="ad-canal" data-id="${a.id}" data-k="apps">Ver o que falhou</button>${ed?`<button class="btn p sm" data-act="ag-fix" data-id="${a.id}">${a.id==='luna'?'Dar acesso':ic('refresh-cw','s')+'Reconectar'}</button>`:''}`});
  if(a.status==='pausado')items.push({c:'var(--t3)',i:'pause',t:`${esc(a.name)} está pausad${art(a)} desde ${fData(new Date(a.saved))}`,w:'Retome para voltar a responder nos canais conectados.',b:ed?`<button class="btn p sm" data-act="ag-resume" data-id="${a.id}">${ic('play','s')}Retomar</button>`:''});
  const pvN=live&&window.PV?PV.byAgent(a.id).filter(z=>!(a.status==='erro'&&z.kind==='falha')).length:0,pvL=live&&window.PV&&PV.doIAgente?PV.doIAgente(a):'';
  if(live&&!window.PV)o.aprov.forEach((q,i)=>items.push({c:'var(--area-2)',i:'hand',t:esc(q.t),w:esc(q.w),b:`<button class="btn g sm" data-act="ag-aprov" data-id="${a.id}" data-i="${i}" data-ok="0">Recusar</button><button class="btn s sm lg-ok" data-act="ag-aprov" data-id="${a.id}" data-i="${i}" data-ok="1">Aprovar</button>`}));
  const waitN=items.length+pvN,pedN=window.PV?pvN:o.aprov.length,nm=esc(a.name),A=a.pron==='ela'?'A':'O',WK=agWeek(a);
  const st2=a.status==='erro'?a.id==='luna'?' Falta o acesso ao CRM':' Uma conexão caiu':a.status==='pausado'?` ${A==='A'?'Ela':'Ele'} está pausad${art(a)}`:'';
  const brief=!live?`${A} ${nm} ainda é rascunho. ${R.miss.length?`Falta${R.miss.length>1?'m':''} <b>${R.miss.length} ${R.miss.length>1?'coisas':'coisa'}</b> para publicar.`:'<b>Está tudo pronto</b> para publicar.'}`
   :WK.novo?`${A} ${nm} acabou de ir ao ar. <b>Os números aparecem</b> com as primeiras conversas.`
   :WK.paused?`${A} ${nm} está pausad${art(a)} há <b>${WK.days} dias</b>. Quem escreve recebe a mensagem de ausência.`:WK.fresh?`${A} ${nm} acabou de entrar no ar. As primeiras conversas aparecem aqui assim que chegarem.`:`${A} ${nm} atendeu <b>${WK.conv} conversas</b>${window.QLX&&QLX.com(a)?' com '+QLX.com(a):''} nesta semana e resolveu <b>${WK.res}% sozinh${art(a)}</b>.${st2}<span id="ag-ped">${agPed(st2,pedN)}</span>`;
  const pvH=pvL?`<div class="lg-need lg-glass ag-pv">${pvL}</div>`:'',list=(a.status==='erro'?'':pvH)+(items.length?`<div class="lg-need lg-glass">${items.map(z=>`<div class="lg-nd" style="--c:${z.c}"><span class="lg-ico">${ic(z.i)}</span><div class="lg-tx"><b>${z.t}</b><span>${z.w}</span></div><div class="lg-ac">${z.b}</div></div>`).join('')}</div>`
   :pvL?'':`<div class="lg-need lg-glass lg-calm"><span class="lg-ico" style="--c:var(--ok)">${ic('circle-check')}</span><div class="lg-tx"><b>Tudo em dia</b><span>Quando algo precisar de você, aparece aqui.</span></div></div>`)+(a.status==='erro'?pvH:'');
  const todo=!live&&window.PRONTO?[]:OSN.filter(z=>!SUM[z[0]][1]).slice(0,4);
  const WK2=agWeek(a),credX=WK2.paused?Math.round(cred*.06):cred;const vit=live&&!WK2.novo?(WK2.paused?[['var(--area-5)','Nota antes da pausa',`${WK2.nota}<small>de 10</small>`],['var(--t3)','Recebidas na pausa',`${Math.max(3,Math.round(WK2.days*1.8))}<small>conversas</small>`],['var(--t3)','Créditos no mês',nfmt(credX)]]:WK2.fresh?[['var(--area-5)','Nota da qualidade',`—<small>depois das primeiras conversas</small>`],['var(--area-4)','Primeira resposta',`—<small>ainda sem conversas</small>`],['var(--t3)','Créditos no mês',nfmt(credX)]]:[['var(--area-5)','Nota da qualidade',`${WK2.nota}<small>de 10</small>`],['var(--area-4)','Primeira resposta',`${WK2.resp} s<small>${WK2.gain>0?WK2.gain+' s mais rápida':WK2.gain<0?(-WK2.gain)+' s mais lenta':'igual à semana passada'}</small>`],['var(--t3)','Créditos no mês',nfmt(credX)]]):null;
  const vits=vit?vit.map(([c,k,v])=>`<div class="lg-vt"><div class="lg-k"><span class="lg-dot" style="background:${c}"></span>${k}</div><div class="lg-v num">${v}</div></div>`).join('')
   :`<div class="lg-vt"><div class="lg-k"><span class="lg-dot" style="background:var(--t3)"></span>Números</div><p class="small" style="margin-top:6px">${live?'Aparecem com as primeiras conversas.':`Aparecem depois que ${ele(a)} for publicad${art(a)}.`}</p><button class="btn s sm" style="margin-top:10px" data-act="test" data-id="${a.id}">${ic('play','s')}Testar uma conversa</button></div>`;
  const errL=a.status==='erro'?`<a href="#b-onde" data-act="ad-canal" data-id="${a.id}" data-k="apps" style="--c:var(--risk)" class="lg-err"><span class="lg-dot" style="background:var(--risk)"></span>${er[3]}${ic('chevron-right','s')}</a>`:'';
  const tds=(todo.length||errL)?`<div class="lg-todo"><div class="lg-k" style="margin-bottom:4px">${todo.length?'Falta configurar':'Para resolver'}</div>${errL}${todo.map(([k,l,i,c])=>{const id=NAVID[k]||k;return `<a href="#b-${id}" data-act="ag-sec" data-id="${a.id}" data-k="${id}" style="--c:${c}"><span class="lg-dot" style="background:${c}"></span>${l}<span class="lg-sm">${SUM[k][0]}</span>${ic('chevron-right','s')}</a>`}).join('')}</div>`:`<div class="lg-todo"><div class="lg-k">Configuração</div><p class="small" style="margin-top:6px">${ic('circle-check','s')} Todas as partes configuradas.</p></div>`;
  if(!live&&window.PRONTO)return `<div class="os-pg lg-ov"><div class="lg-main pr-main">${items.length?list:''}${PRONTO.cartao(a,ed)}${window.AGD?AGD.usa(a,ed,o):''}</div><div class="os-g2 lg-low">${people}${learn}</div></div>`;
  return `<div class="os-pg lg-ov"><div class="lg-gw"><div class="lg-main"><div class="lg-eyb">${ic('sparkles','s')}${a.status==='pausado'?'Resumo, pela Iara':'Resumo da semana, pela Iara'}</div><p class="lg-brief">${brief}</p>${waitN||pvL?`<div class="lg-eyb" id="ag-esp" style="margin-top:22px" data-x="${items.length}">${agEsp(waitN)}</div>`:''}${list}${window.AGD?AGD.usa(a,ed,o):''}</div><aside class="lg-vit">${vits}${tds}</aside></div>
   <div class="os-g2 lg-low">${people}${learn}</div>${window.AGD?'':over}</div>`})();
 const keys=OSN.map(z=>NAVID[z[0]]||z[0]);st.agSec=st.agSec||{};let cur=st.agSec[a.id]||'geral';if(cur!=='geral'&&cur!=='risco'&&!keys.includes(cur))cur='geral';
 const ed2=st.editing&&st.editing.startsWith(a.id+':')?st.editing.split(':')[1]:null;if(ed2&&keys.includes(ed2))cur=ed2;
 const pane=sqPane(a,ovG,risk,S,SUM);
 const rail=`<div class="sbar"><nav class="os-rail" aria-label="Partes ${do_(a)} ${esc(a.name)}"><a href="#b-geral" data-act="ag-sec" data-id="${a.id}" data-k="geral" aria-current="${cur==='geral'?'page':'false'}" style="--c:var(--t1)"><span class="os-ni">${ic('layout-grid','s')}</span><span class="tx">Visão geral</span></a><span class="os-rsep"></span>
  ${OSN.map(([k,l,i,c,g],n)=>{const id=NAVID[k]||k,ok=SUM[k][1];return `${n===0||OSN[n-1][4]!==g?`<span class="os-rg" style="--c:${c}">${a.pron==='ela'?OSG[g][0].replace(' ele ',' ela '):OSG[g][0]}</span>`:''}<a href="#b-${id}" data-act="ag-sec" data-id="${a.id}" data-k="${id}" aria-current="${cur===id?'page':'false'}" style="--c:${c}"><span class="os-ni">${ic(i,'s')}</span><span class="tx">${l}</span>${ok?'':'<i class="os-rdot" aria-label="falta algo"></i>'}</a>`}).join('')}
  <span class="os-rsep"></span><a href="#b-risco" data-act="ag-sec" data-id="${a.id}" data-k="risco" aria-current="${cur==='risco'?'page':'false'}" class="dz" style="--c:#F87171"><span class="os-ni">${ic('triangle-alert','s')}</span><span class="tx">Zona de risco</span></a></nav></div>`;
 return `<div class="os-agw">${hero}<div class="os-agb">${rail}<div class="os-pane" id="os-pane" data-k="seq" data-sq="${a.id}" role="region" aria-label="Configuração ${do_(a)} ${esc(a.name)}" tabindex="-1">${pane}</div></div></div>`
}
POPS['ag-banner']=p=>`<div class="os-swatch">${BANNERS.map(c=>`<button class="sw" style="background:${c}" data-act="ag-setbanner" data-id="${p.id}" data-c="${c}" aria-label="Cor ${c}"></button>`).join('')}</div><button class="pi" data-act="soon">${ic('image')}Usar imagem ou vídeo</button>`;
MODALS['ag-avatar']=m=>{const a=AG(m.id);const S=['real','3d','anime','aquarela','pixel','clay'];return {t:`Foto ${do_(a)} ${a.name}`,b:`<p class="small">Escolha um estilo e a Iara gera a foto. Você vê antes de trocar.</p><div class="os-styles">${['agent-r','style-pixar-3d','style-anime','style-aquarela','style-pixel','style-claymation'].map((s,i)=>`<button class="os-st ${i===(m.s||0)?'on':''}" data-act="ag-style" data-i="${i}"><img src="${i?'img/styles/'+s+'.webp':a.photo}" alt="" onerror="this.style.visibility='hidden'"><span>${['Realista','3D','Anime','Aquarela','Pixel','Massinha'][i]}</span></button>`).join('')}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn s" data-act="ag-photo" data-id="${a.id}">${ic('upload','s')}Enviar foto</button><button class="btn p" data-act="ag-gen" data-id="${a.id}">${ic('wand-sparkles','s')}Gerar foto</button>`}};
DRAWERS['ag-train']=d=>{const a=AG(d.id),x=X(a);return {t:`Histórico de treino ${do_(a)} ${a.name}`,icon:'graduation-cap',b:x.treino.map((z,i)=>`<div class="ag-row">${ic('graduation-cap','s')}<div class="tx"><b>${esc(z.t)}</b><span>${fData(plusDays(-i*3-1))} · resposta ideal aprovada</span></div></div>`).join('')}};
Object.assign(A,{
 'ag-sec'(el,e){e&&e.preventDefault();if(st.editing){st.editing=null;render()}sqGo(el.dataset.id,el.dataset.k,true)},
 'ag-jump'(el,e){e&&e.preventDefault();const to=(el.dataset.to||'').replace(/^b-/,'');const id=(st.route||'').startsWith('agente-')?st.route.slice(7):null;if(el.dataset.close){st.modal=null;render()}if(id&&to&&document.querySelector('.sq-p[data-k="'+to+'"]')){sqGo(id,to,true)}else{if(!el.dataset.close)render();sqReveal(document.getElementById(el.dataset.to));jump(el.dataset.to)}},
 'ag-ptab'(el){const oo=XO(AG(el.dataset.id));oo.det=true;oo.ptab=el.dataset.k;render();focusSoon('#pt-in')},
 'ag-setbanner'(el){const o=XO(AG(el.dataset.id)),old=o.banner;const put=c=>{o.banner=c;const h=document.querySelector('.os-agh');if(h)h.style.setProperty('--bn',c);else render()};put(el.dataset.c);st.pop=null;document.getElementById('pop')?.remove();const u=()=>put(old);u.soft=1;toast('Banner trocado',u)},
 'ag-avatar'(el){openModal({k:'ag-avatar',id:el.dataset.id,s:0})},
 'ag-style'(el){st.modal.s=+el.dataset.i;render()},
 'ag-gen'(el){st.modal=null;render();toast('Foto gerada (simulado). A atual fica guardada no histórico.')},
 'ag-memdel'(el){const o=XO(AG(el.dataset.id)),i=+el.dataset.i,m=o.mems.splice(i,1)[0];render();toast('Esquecido',()=>{o.mems.splice(i,0,m);render()})},
 'ag-apr'(el){const o=XO(AG(el.dataset.id)),i=+el.dataset.i,p=o.aprov.splice(i,1)[0];render();toast(el.dataset.v==='1'?'Aprovado. Ele já pode seguir.':'Recusado. Ele avisa o cliente.',()=>{o.aprov.splice(i,0,p);render()})},
 'ag-trainhist'(el){openDrawer({k:'ag-train',id:el.dataset.id})}
});
Object.assign(CHANGES,{
 'ag-sl'(el){const o=XO(AG(el.dataset.id));o.sl[el.dataset.k]=+el.value;render();toast('Personalidade salva')},
 'ag-skill'(el){const s=XO(AG(el.dataset.id)).skills[+el.dataset.i];s.on=el.checked;toast(`${s.n} ${el.checked?'ligada':'desligada'}. Salvo.`)},
 'ag-campo'(el){const c=XO(AG(el.dataset.id)).campos[+el.dataset.i];c[1]=el.checked;toast('Salvo')},
 'ag-voice'(el){const a=AG(el.dataset.id);a.b.quem.voz=el.value;a.saved=Date.now();toast('Voz salva')}
});
Object.assign(INPUTS,{
 'ag-sli'(el){el.style.setProperty('--v',el.value+'%')},
 'ag-pers'(el){const o=XO(AG(el.dataset.id));o.pers[o.ptab]=el.value},
 'ag-ini'(el){XO(AG(el.dataset.id)).iniciais[+el.dataset.i]=el.value}
});
PAGES['agente-']=agPage;
/* Enter em "Peça à Iara" faz o mesmo que o botão Pedir */
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||!/^ask-/.test(e.target.id||''))return;const b=e.target.parentElement.querySelector('[data-act="ag-ask"]');if(b&&!b.disabled){e.preventDefault();b.click()}});

TITLES['agente-']=id=>{const a=O().agents.find(x=>x.id===id);return a?`Página ${do_(a)} ${a.name}`:'IAgente'};
/* todas as partes do menu e cada canal, cada um com o próprio endereço */
window.agPartes=['geral',...OSN.map(z=>NAVID[z[0]]||z[0]),'risco'];window.agNome={geral:'Visão geral',risco:'Zona de risco',...Object.fromEntries(OSN.map(z=>[NAVID[z[0]]||z[0],z[1]]))};
SEARCH.push(()=>O().agents.flatMap(a=>[...OSN.map(z=>[`agente-${a.id}/${END.parte(NAVID[z[0]]||z[0])}`,`${a.name} › ${z[1]}`,z[2],'Partes dos IAgentes']),...CNT.map(([k,l])=>[`agente-${a.id}/canais/${END.canal(k)}`,`${a.name} › Canais › ${l}`,'radio-tower','Partes dos IAgentes']),[`agente-${a.id}/zona-de-risco`,`${a.name} › Zona de risco`,'triangle-alert','Partes dos IAgentes']]));

/* menus */
function agMenu(a,card){
 const ed=can('editar');
 return `${card?`<a class="pi" href="#agente-${a.id}" data-act="closepop">${ic('settings')}Configurar</a><button class="pi" data-act="ag-chat" data-id="${a.id}">${ic('message-circle')}Conversar</button>${window.CRM_PIPE&&CRM_PIPE.has(a.id)?`<button class="pi" data-act="crm-side" data-id="${a.id}">${ic('kanban')}<span>CRM ${a.pron==='ela'?'da':'do'} ${esc(a.name)}<span class="sub">${esc(CRM_PIPE.name(a.id))} · ${CRM_PIPE.count(a.id)} leads</span></span></button>`:''}${(window.agLigado?agLigado(a.id):[]).map(x=>`<button class="pi" data-act="at-open" data-id="a:${a.id}" data-k="${x.k}">${ic(x.i)}<span>${x.full?`App ${esc(x.full)}`:`Painel ${a.pron==='ela'?'da':'do'} ${esc(a.name)}`}</span></button>`).join('')}<hr>`:''}
 ${card?'':`<button class="pi" data-act="ag-history" data-id="${a.id}">${ic('history')}Histórico de versões</button>
 <button class="pi" data-act="ag-copypub" data-id="${a.id}">${ic('link')}Copiar link para conversar</button>`}
 <button class="pi" data-act="ag-call" data-id="${a.id}">${ic('phone')}Ligar para testar</button>
 ${ed?`<button class="pi" data-act="ag-dup" data-id="${a.id}">${ic('copy')}Duplicar</button><button class="pi" data-act="ag-move" data-id="${a.id}">${ic('move')}Mover para outro time</button>${card?'':`<button class="pi" data-act="ag-look" data-id="${a.id}">${ic('palette')}Aparência do chat do site</button>`}<hr>
 ${a.status==='pausado'?`<button class="pi" data-act="ag-resume" data-id="${a.id}">${ic('play')}Reativar</button>`:`<button class="pi danger" data-act="ag-pause" data-id="${a.id}">${ic('pause')}Pausar</button>`}`
 :`<button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Duplicar, mover e pausar<span class="sub">${LOCK_EDIT}</span></span></button>`}`}
POPS['agent']=p=>{const a=AG(p.id);return a?agMenu(a,true):''};
POPS['agentpage']=p=>{const a=AG(p.id);return a?agMenu(a,false):''};

DRAWERS['history']=d=>{const a=AG(d.id);const V=[...(window.GENTE&&GENTE.de(a).x&&a.b.faz.regras.length?[[((TEAM(a.team)||{}).gest||['Você'])[0],'Instruções','escreveu a regra “'+a.b.faz.regras[0]+'”',0,a.b.faz.regras.slice(1).concat(a.b.faz.regras.length>1?[]:['Sem regra']),a.b.faz.regras]]:[['Carla Mendes','Instruções','tirou a regra “Dá desconto de 5% para pedidos grandes”',0,['Não promete prazo de entrega','Dá desconto de 5% para pedidos grandes'],['Não promete prazo de entrega','Não dá desconto sem falar com a Carla']]]),['Você','Canais','conectou '+(((a.b.onde.canais.find(c=>c.ok)||{}).id)==='mail'?'o e-mail':((a.b.onde.canais.find(c=>c.ok)||{}).id)==='wa'?'o WhatsApp':'o chat do site'),1],['A Iara','Instruções','criou as três tarefas que você pediu',4],['A Iara','Identidade','montou a primeira versão',4]];
 return {t:`Histórico ${do_(a)} ${a.name}`,icon:'history',b:V.map(([w,bl,x,dd,bef,aft],i)=>`<div style="padding:14px 0;border-top:${i?'1px solid var(--line)':'0'}"><div class="spread"><b style="font-weight:500">${bl}</b><span class="small num">${fData(plusDays(-dd))}</span></div><p class="muted" style="font-size:14px;margin:4px 0">${w} ${x}.</p>
  ${bef?`<div class="grid2" style="margin-top:8px"><div class="consq" style="margin:0"><span class="tiny">Antes</span><ul class="lst">${bef.map(s=>`<li>${s}</li>`).join('')}</ul></div><div class="consq" style="margin:0"><span class="tiny">Agora</span><ul class="lst">${aft.map(s=>`<li>${s}</li>`).join('')}</ul></div></div>`:''}
  ${i>0&&i<3&&can('editar')?`<button class="btn g sm" data-act="ag-restore" style="margin-top:6px">${ic('undo-2','s')}Restaurar esta versão</button>`:''}</div>`).join('')+`<p class="small" style="margin-top:10px">${ic('info','s')} Restaurar publica o conteúdo antigo como uma versão nova. Nada do histórico se perde.</p>`,f:`<button class="btn s" data-act="closedrawer">Fechar</button>`}};

MODALS['ag-publish']=m=>{const a=AG(m.id),R=ready(a);if(window.PRONTO&&R.miss.length)return PRONTO.janela(a);
 if(R.miss.length)return {t:`Falta pouco para publicar ${art(a)} ${a.name}`,b:`<p>Resolva estes itens e o Publicar já funciona. Cada um leva ao lugar certo.</p><div class="list">${R.miss.map(x=>`<a href="#b-${x[0]}" class="li click" style="text-decoration:none" data-act="ag-jump" data-to="b-${x[0]}" data-close="1">${ic('circle-alert')}<div style="flex:1"><b style="font-weight:500">${esc(x[1])}</b><div class="small">Em ${BL.find(y=>y[0]===x[0])[1]}</div></div>${ic('chevron-right','s')}</a>`).join('')}</div>`,f:`<button class="btn s" data-act="closemodal">Entendi</button>`};
 /* 3.28.1.4 · cita só os canais ligados de verdade (o balão do site só conta quando está instalado) */const on=a.b.onde.canais.filter(c=>c.ok&&(c.id!=='site'||CN(a).b.installed));const ch=window.PRONTO?PRONTO.ligados(a).map(k=>PRONTO.nomes[k]).join(' e '):on.map(c=>c.n).join(' e ');
 return {t:`Publicar ${art(a)} ${a.name}?`,b:`<div class="consq">${on.length||window.PRONTO?`${esc(a.name)} começa a responder clientes reais no ${esc(ch)} <b>agora</b>.`:`${esc(a.name)} fica no ar e começa a responder assim que um canal estiver ligado.`} Você pode pausar quando quiser, aqui ou no Início.</div><p class="small">${window.PRONTO&&PRONTO.teste(a)?PRONTO.txTeste(a)+'.':'Dica: veja antes como '+(a.pron==='ela'?'ela':'ele')+' se sai em três situações difíceis.'}</p>`,f:`<button class="btn g" data-act="closemodal">Agora não</button><button class="btn s" data-act="${window.PRONTO?'en-abre':'test'}" data-id="${a.id}">${ic('play','s')}Testar antes</button><button class="btn p" data-act="ag-dopublish" data-id="${a.id}">${ic('rocket','s')}Publicar agora</button>`}};
MODALS['ag-connect']=m=>{const a=AG(m.id),nm=CH[m.c][1];
 if(m.busy)return {t:`Conectar ${nm}`,b:`<p>Conectando ${esc(m.num||'')}…</p><div class="progress"><i style="width:${m.busy}%"></i></div><p class="small" style="margin-top:10px">Leva alguns segundos. Não feche esta janela.</p>`};
 const tel=m.c==='wa'||m.c==='tel',lbl=tel?'Número com DDD':m.c==='mail'?'Endereço de e-mail':'Endereço do site';
 return {t:`Conectar ${nm}`,b:`<p>${esc(a.name)} vai atender clientes por aqui.${m.c==='wa'?' Use um WhatsApp Business que a loja já tenha.':''}</p><div class="field"><label for="cn-v">${lbl}</label><input class="inp ${m.err?'bad':''}" id="cn-v" value="${esc(m.num||'')}" placeholder="${tel?'(31) 90000-0004':m.c==='mail'?'atendimento@sualoja.com.br':'www.sualoja.com.br'}" ${tel?'inputmode="tel"':''}>${m.err?`<span class="err">${ic('circle-alert','s')}${tel?'Confira o número: use DDD e 8 ou 9 dígitos.':'Confira o endereço.'}</span>`:''}</div><p class="small">No protótipo, qualquer valor no formato certo funciona.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="ag-doconnect">${ic('plug','s')}Conectar</button>`}};
MODALS['ag-move']=m=>{const a=AG(m.id);return {t:`Mover ${art(a)} ${a.name} para outro time`,b:O().teams.map(t=>`<label class="choice" style="margin-bottom:8px"><input type="radio" name="ag-mvt" value="${t.id}" ${t.id===a.team?'checked':''}><span><b>${esc(t.name)}</b><span>${t.reach==='rede'?'Vê dados de toda a rede':'Vê dados só desta unidade'}</span></span></label>`).join('')+`<p class="small">Ao mudar de time, ${ele(a)} passa a ver os dados que o time novo vê.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="ag-domove" data-id="${a.id}">Mover</button>`}};
MODALS['ag-regen']=m=>{const a=AG(m.id);return {t:'Reescrever o perfil a partir do cargo',b:`<p>A Iara reescreveu o jeito de falar ${do_(a)} ${esc(a.name)} para combinar com “${esc(a.role)}”. Confira antes de trocar.</p><div class="grid2"><div class="consq" style="margin:0"><span class="tiny">Hoje</span><br>${esc(a.b.quem.tom)}</div><div class="consq" style="margin:0;border-color:var(--brand)"><span class="tiny">Proposta</span><br>${esc(m.novo)}</div></div>`,f:`<button class="btn g" data-act="closemodal">Manter o de hoje</button><button class="btn p" data-act="ag-doregen" data-id="${a.id}">Usar a proposta</button>`}};
MODALS['ag-look']=m=>{const a=AG(m.id);return {t:'Aparência do chat do site',b:`<div class="field"><span class="lbl">Cor do botão</span><div class="row">${['Cor do escritório','Verde HeadOffice','Neutro escuro'].map((c,i)=>`<label class="choice" style="padding:9px 14px"><input type="radio" name="ag-lk" ${i===0?'checked':''}>${c}</label>`).join('')}</div></div><div class="field"><span class="lbl">Posição</span><div class="row">${['Canto direito','Canto esquerdo'].map((c,i)=>`<label class="choice" style="padding:9px 14px"><input type="radio" name="ag-ps" ${i===0?'checked':''}>${c}</label>`).join('')}</div></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="ag-savelook">Salvar</button>`}};

/* a Iara muda blocos */
IARA_RULES.push((text,ctx,base)=>{
 const id=ctx&&ctx.kind==='bloco'?ctx.agent:(st.route.startsWith('agente-')?st.route.slice(7):null);
 const a=id&&O().agents.find(x=>x.id===id);
 if(!a||!can('editar'))return null;
 if(!(ctx&&ctx.kind==='bloco')&&!/hor[aá]rio|regra|formal|resumo|boas-vindas|curta|\bnome\b|renome|chamar|se chama/i.test(text))return null;
 /* 3.28.1.2 · trocar o nome: muda o nome de verdade; sem o nome novo na frase, pergunta qual é */
 if(/\bnome\b|renome|chamar|se chama/i.test(text)&&!/nome do cliente/i.test(text)){const m=text.match(/(?:para|pra|de|como|chamar|chama|é)\s+["“'‘]?([A-ZÀ-Ýa-zà-ÿ][A-Za-zÀ-ÿ'-]{1,23})["”'’]?\s*[.!?]?\s*$/);const nw=m&&m[1]&&!/^(o|a|ele|ela|nome|outro|outra)$/i.test(m[1])?m[1].charAt(0).toUpperCase()+m[1].slice(1):null;
  if(!nw)return {...base,t:`Claro. Qual nome você quer dar ${art(a)==='a'?'para a':'para o'} ${a.name}?`};
  const snap2=clone({name:a.name,b:a.b});const old=a.name;a.name=nw;/* 3.28.1.4 · o nome novo vale em todo texto do IAgente: boas-vindas, apresentação, regras */const re=new RegExp('(^|[^A-Za-zÀ-ÿ])'+old.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-zÀ-ÿ])','g');const tr=o=>{if(typeof o==='string')return o.replace(re,(x,p1)=>p1+nw);if(Array.isArray(o))return o.map(tr);if(o&&typeof o==='object'){for(const k in o)o[k]=tr(o[k]);return o}return o};a.b=tr(a.b);const xx=X(a);let snx=null;try{snx=clone(xx);for(const k in xx)xx[k]=tr(xx[k])}catch(e){snx=null}a.saved=Date.now();changeRestore.set(base.id,()=>{a.name=snap2.name;a.b=snap2.b;if(snx){for(const k in xx)delete xx[k];Object.assign(xx,snx)}a.saved=Date.now()});
  return {...base,t:`Pronto. ${old} agora se chama ${nw}. Já está salvo.`,change:{where:'Identidade › Nome',before:old,after:nw,agent:a.id,k:'quem'}}}
 const k=ctx&&ctx.k,snap=clone({b:a.b,x:X(a)});let where,b4,af,kk=k||'faz';
 if(/hor[aá]rio/i.test(text)){kk='faz';const r='Responde das 8h às 20h. Fora disso, avisa a que horas volta.';a.b.faz.regras.push(r);where='Instruções › Regras';b4='Sem regra de horário';af=r}
 else if(/formal|tom|nome do cliente/i.test(text)||k==='quem'){kk='quem';b4=a.b.quem.tom;a.b.quem.tom=/formal/i.test(text)?'Educado e formal. Trata o cliente por senhor ou senhora.':(/Usa o nome do cliente\./.test(a.b.quem.tom)?a.b.quem.tom:a.b.quem.tom+' Usa o nome do cliente.');where='Identidade › Jeito de falar';af=a.b.quem.tom}
 else if(/boas-vindas|curta/i.test(text)||k==='onde'){kk='onde';b4=a.b.onde.boas;a.b.onde.boas=`Oi! Sou ${art(a)} ${a.name}. Em que posso ajudar?`;where='Canais › Boas-vindas';af=a.b.onde.boas}
 else if(/resumo|sexta/i.test(text)||k==='sozinho'){kk='sozinho';a.b.sozinho.rotinas.push({n:'Resumo da semana',q:'Toda sexta, 17h',para:((TEAM(a.team)||{}).gest||['Carla Mendes'])[0]});where='Rotinas e relatórios';b4='Sem rotina de sexta';af='Resumo da semana, toda sexta às 17h, para Carla Mendes'}
 else if(/pre[cç]o/i.test(text)||k==='sabe'){kk='sabe';a.b.sabe.itens.push({t:'file-spreadsheet',n:'Tabela de preços de janeiro',f:'Adicionado agora'});where='Conhecimento › Arquivos';b4='Sem tabela de preços';af='Tabela de preços de janeiro'}
 else {kk='faz';const r=text.charAt(0).toUpperCase()+text.slice(1).replace(/\.$/,'');a.b.faz.regras.push(r);where='Instruções › Regras';b4='(regra nova)';af=r}
 a.saved=Date.now();changeRestore.set(base.id,()=>{a.b=snap.b;a.x=snap.x;a.saved=Date.now()});
 return {...base,t:`Pronto. Mudei ${where.split(' › ')[0]} ${do_(a)} ${a.name}. Já está salvo.`,change:{where,before:b4,after:af,agent:a.id,k:kk}}
});

function act(id){return AG(id)}
Object.assign(A,{
 'ag-adv-jump'(el,e){e.preventDefault();if(!st.agAdv){st.agAdv=true;render()}jump(el.dataset.to)},
 'ag-adv'(el){st.agAdv=el.dataset.v==='1';render()},
 'ag-edit'(el){st.editing=`${el.dataset.id}:${el.dataset.k}`;render();focusSoon(`#b-${el.dataset.k} .inp`)},
 'ag-cancel'(){st.editing=null;render()},
 'ag-publish'(el){openModal({k:'ag-publish',id:el.dataset.id})},
 'ag-fix'(el){const a=act(el.dataset.id),pd=window.CNX&&CNX.S().contas.find(c=>CNX.pede(c,a.id));if(pd){CNX.libera(pd,a);return}const old=a.status;a.status='noar';if(a.id==='luna'){const g=X(a).integ.find(z=>z.n==='CRM do escritório');if(g)g.ok=true}render();toast(a.id==='luna'?'CRM reconectado. A Luna voltou a gerar o relatório de leads':`Canal reconectado. ${a.name} voltou a atender`,()=>{a.status=old;render()})},
 'ag-aprov'(el){const a=act(el.dataset.id),o=XO(a),i=+el.dataset.i,q=o.aprov[i],old=a.status;o.aprov.splice(i,1);if(!o.aprov.length&&a.status==='precisa')a.status='noar';render();toast(el.dataset.ok==='1'?`Aprovado: ${q.t}`:`Recusado: ${q.t}`,()=>{o.aprov.splice(i,0,q);a.status=old;render()})},
 'ag-dopublish'(el){const a=act(el.dataset.id);a.status='noar';a.pub=`${fData(new Date())}, ${now()}`;a.pubAt=Date.now();a.saved=Date.now();st.modal=null;render();window.scrollTo(0,0);toast(`${a.name} está no ar`,()=>{a.status='rascunho';a.pub=null;a.pubAt=null;render()})},
 'ag-connect'(el){openModal({k:'ag-connect',id:el.dataset.id,c:el.dataset.c});focusSoon('#cn-v')},
 'ag-doconnect'(){const m=st.modal,v=document.getElementById('cn-v').value.trim();m.num=v;const tel=m.c==='wa'||m.c==='tel';
  const okv=tel?v.replace(/\D/g,'').length>=10:m.c==='mail'?/\S+@\S+\.\S+/.test(v):/\S+\.\S+/.test(v);if(!okv){m.err=1;render();focusSoon('#cn-v');return}
  m.err=0;m.busy=10;render();const t=setInterval(()=>{m.busy+=30;if(m.busy>=100){clearInterval(t);const a=act(m.id);let c=a.b.onde.canais.find(x=>x.id===m.c);if(!c){c={id:m.c,n:CH[m.c][1]};a.b.onde.canais.push(c)}const dg=v.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,'');c.ok=true;c.num=tel&&(dg.length===10||dg.length===11)?`(${dg.slice(0,2)}) ${dg.slice(2,-4)}-${dg.slice(-4)}`:v;a.saved=Date.now();st.modal=null;render();/* 3.28.1.4 · a tela fica onde estava: nada de pular para o topo da parte nem contorno de destaque */toast(a.status==='noar'?`${a.name} já atende no ${CH[m.c][1]}.`:a.status==='pausado'?`${CH[m.c][1]} conectado. ${a.pron==='ela'?'A':'O'} ${a.name} volta a atender quando você reativar.`:`${CH[m.c][1]} conectado. ${a.pron==='ela'?'A':'O'} ${a.name} começa a atender quando você publicar.`)}else render()},350)},
 'ag-ask'(el){const a=act(el.dataset.id),k=el.dataset.k,v=document.getElementById('ask-'+k).value.trim();if(!v){focusSoon('#ask-'+k);return}openIara(v,{kind:'bloco',agent:a.id,k})},
 'ag-askchip'(el){openIara(el.dataset.t,{kind:'bloco',agent:el.dataset.id,k:el.dataset.k})},
 'cn-appfix'(el){const a=act(el.dataset.id),x=X(a),g=x.integ.find(z=>z.n===el.dataset.n);if(!g)return;if(g.pede){CNX.libera(CNX.conta(g.id),a);return}const old=a.status;g.ok=true;if(a.id==='luna'&&a.status==='erro')a.status='noar';render();toast(`${g.n} reconectado. ${a.pron==="ela"?"A":"O"} ${a.name} já pode usar de novo`,()=>{g.ok=false;a.status=old;render()})},
 'ag-askint'(el){const a=act(el.dataset.id);openIara(`Conecte o ${el.dataset.n} ${do_(a)} ${a.name} para `)},
 'ag-photo'(el){const a=act(el.dataset.id),P=['bento','luna','gui','rita','otto','clara','davi','iris','mel','teo'].map(k=>'img/iagentes/'+k+'/foto.webp'),old=a.photo;a.photo=P[(P.indexOf(a.photo)+1)%P.length];a.saved=Date.now();render();toast('Foto trocada. Na versão real, você escolhe um arquivo ou pede à Iara.',()=>{a.photo=old;render()})},
 'ag-listen'(){toast('Tocando um exemplo da voz (simulado)')},
 'ag-regen'(el){const a=act(el.dataset.id);openModal({k:'ag-regen',id:a.id,novo:`Atencioso e prático, como ${a.pron==='ela'?'uma boa':'um bom'} ${a.role.toLowerCase()}: explica em frases curtas e confirma o que entendeu.`})},
 'ag-doregen'(el){const a=act(el.dataset.id),old=a.b.quem.tom;a.b.quem.tom=st.modal.novo;a.saved=Date.now();st.modal=null;render();toast('Perfil reescrito',()=>{a.b.quem.tom=old;render()})},
 'ag-rmresp'(el){const a=act(el.dataset.id),x=X(a),i=+el.dataset.i,r=x.resp.splice(i,1)[0];a.saved=Date.now();render();toast('Resposta pronta tirada',()=>{x.resp.splice(i,0,r);render()})},
 'ag-refresh'(el){const a=act(el.dataset.id),it=a.b.sabe.itens[+el.dataset.i];it.f='Atualizado agora';a.saved=Date.now();render();toast(`${it.n} atualizado`)},
 'ag-rmitem'(el){const a=act(el.dataset.id);a.b.sabe.itens.splice(+el.dataset.i,1);render();focusSoon('#f-add')},
 'ag-additem'(el){const a=act(el.dataset.id),v=document.getElementById('f-add').value.trim();if(!v){focusSoon('#f-add');toast('Escreva o nome do arquivo ou o endereço.');return}a.b.sabe.itens.push({t:/\.|www|http/i.test(v)?'globe':'file-text',n:v,f:'Adicionado agora'});render();focusSoon('#f-add')},
 'ag-copypub'(el){st.pop=null;const a=act(el.dataset.id);navigator.clipboard?.writeText('https://'+X(a).pub).then(()=>toast('Link copiado. Quem abrir conversa como cliente.'),()=>toast('Não deu para copiar. O link é '+X(a).pub));render()},
 'ag-call'(el){st.pop=null;openModal({k:'call',id:el.dataset.id})},
 'ag-chat'(el){openChat(el.dataset.id)},
 'ag-history'(el){openDrawer({k:'history',id:el.dataset.id})},
 'ag-restore'(){st.drawer=null;render();toast('Versão restaurada como uma versão nova')},
 'ag-dup'(el){const a=act(el.dataset.id),n=a.name+' 2';const b=clone(a.b);const id=window.hoNewAgent?window.hoNewAgent({team:a.team,name:n,role:a.role,pron:a.pron,photo:a.photo,b}):null;st.pop=null;render();toast(`Cópia criada: ${n}, como rascunho`,id?()=>{const o=O();o.agents=o.agents.filter(x=>x.id!==id);render()}:null)},
 'ag-move'(el){openModal({k:'ag-move',id:el.dataset.id})},
 'ag-domove'(el){const a=act(el.dataset.id),v=document.querySelector('input[name=ag-mvt]:checked').value,old=a.team;a.team=v;st.modal=null;render();toast(`${a.name} agora está no time ${TEAM(v).name}`,()=>{a.team=old;render()})},
 'ag-look'(el){openModal({k:'ag-look',id:el.dataset.id})},
 'ag-savelook'(){st.modal=null;render();toast('Aparência do chat salva')},
 'ag-pause'(el){const a=act(el.dataset.id);st.pop=null;const ch=a.b.onde.canais.filter(c=>c.ok).map(c=>c.n).join(' e ')||'nenhum canal ainda';
  confirmBox({t:`Pausar ${art(a)} ${a.name}?`,body:`${esc(a.name)} para de responder agora em: ${esc(ch)}. Quem escrever recebe “Já te respondemos, um momento” e a conversa vai para a equipe. Você pode reativar quando quiser.`,ok:'Pausar agora',danger:1},()=>{const old=a.status;a.status='pausado';toast(`${a.name} pausado`,()=>{a.status=old;render()})})},
 'ag-resume'(el){const a=act(el.dataset.id);a.status='noar';st.pop=null;render();toast(`${a.name} voltou ao ar`,()=>{a.status='pausado';render()})},
 'ag-del'(el){const a=act(el.dataset.id);confirmBox({t:`Excluir ${art(a)} ${a.name}?`,body:`Apaga o IAgente, as tarefas e o que ${ele(a)} aprendeu. As conversas antigas continuam em Conversas.`,type:a.name,ok:'Excluir',danger:1},()=>{const o=O(),i=o.agents.indexOf(a);o.agents.splice(i,1);go('inicio');toast(`${a.name} ${a.pron==='ela'?'excluída':'excluído'}`,()=>{o.agents.splice(i,0,a);render()})})},
 'ag-addrot'(el){const a=act(el.dataset.id);a.b.sozinho.rotinas.push({n:'Nova rotina',q:'Toda segunda, 9h',para:''});a.saved=Date.now();render();toast('Rotina criada. Escolha quem recebe.')},
 'ag-sug'(el){const a=act(el.dataset.id),x=X(a);if(el.dataset.v==='1'){x.resp.push({q:'Aceitam vale-refeição?',r:'Ainda não aceitamos vale-refeição. Aceitamos cartão e Pix.'});toast('Resposta pronta criada em Instruções')}else toast('Sugestão recusada');x.sug=null;render()},
 'ag-addtec'(el){const a=act(el.dataset.id);openIara(`Quero adicionar uma conexão técnica ${do_(a)} ${a.name} com o sistema `)}
});
Object.assign(CHANGES,{
 'ag-para'(el){const a=act(el.dataset.id),r=a.b.sozinho.rotinas[+el.dataset.i],old=r.para;r.para=el.value;a.saved=Date.now();render();toast(el.value?`${r.n} vai para ${el.value}`:'Destinatário tirado',()=>{r.para=old;render()});focusSoon('#'+el.id)},
 'ag-mem'(el){const a=act(el.dataset.id);a.b.sabe.memoria=el.checked;a.saved=Date.now();toast(el.checked?'Memória ligada. Salvo.':'Memória desligada. Salvo.')},
 'ag-learn'(el){const a=act(el.dataset.id);X(a).aprende=el.checked;if(el.checked&&!X(a).sug)X(a).sug='4 clientes perguntaram esta semana se aceitamos vale-refeição. Quer que eu crie uma resposta pronta?';render();toast(el.checked?'Aprende sozinho ligado. Nada muda sem sua aprovação.':'Aprende sozinho desligado.')},
 'ag-tel'(el){X(act(el.dataset.id)).tel=el.checked;toast(el.checked?'Ligações ligadas. Salvo.':'Ligações desligadas. Salvo.')},
 'ag-tent'(el){X(act(el.dataset.id)).tent=el.value;toast('Salvo')},
 'ag-lim'(el){X(act(el.dataset.id)).limite=el.value;toast('Limite salvo')}
});
Object.assign(FORMS,{
 'ag-block'(f){const a=act(f.dataset.id),b=a.b,x=X(a),fd=new FormData(f),k=f.dataset.k,prev=clone({b,x,name:a.name,role:a.role,pron:a.pron});
  if(k==='quem'){const n=(fd.get('name')||'').trim();if(!n){toast('O IAgente precisa de um nome.');focusSoon('#f-nome');return}
   if(O().agents.some(z=>z!==a&&z.name.toLowerCase()===n.toLowerCase())){toast(`Já existe um ${n} neste escritório.`);focusSoon('#f-nome');return}
   if(!(fd.get('role')||'').trim()){toast('Diga o cargo.');focusSoon('#f-cargo');return}
   a.name=n;a.role=fd.get('role').trim();a.pron=fd.get('pron')||a.pron;b.quem.tom=(fd.get('tom')||'').trim();b.quem.voz=fd.get('voz');x.traits=(fd.get('traits')||'').split(',').map(s=>s.trim()).filter(Boolean)}
  if(k==='faz'){b.faz.tarefas=fd.get('tarefas').split('\n').map(s=>s.trim()).filter(Boolean);b.faz.regras=fd.get('regras').split('\n').map(s=>s.trim()).filter(Boolean);x.proc[0].p=fd.get('proc').split('\n').map(s=>s.trim()).filter(Boolean)}
  if(k==='sabe'){x.setup=x.setup.map(([q,r],i)=>[q,(fd.get('sq-'+i)||r).trim()])}
  if(k==='onde'){b.onde.boas=(fd.get('boas')||'').trim()||b.onde.boas}
  a.saved=Date.now();st.editing=null;render();toast(`${BL.find(z=>z[0]===k)[1]} salvo`,()=>{Object.assign(a,{name:prev.name,role:prev.role,pron:prev.pron});a.b=prev.b;a.x=prev.x;render()});jump('b-'+k)},
 'ag-addresp'(f){const a=act(f.dataset.id),q=f.querySelector('#rq').value.trim(),r=f.querySelector('#rr').value.trim();if(!q){focusSoon('#rq');toast('Escreva a pergunta.');return}if(!r){focusSoon('#rr');toast('Escreva a resposta.');return}X(a).resp.push({q,r});a.saved=Date.now();render();toast('Resposta pronta adicionada');jump('b-faz')},
 'ag-addtreino'(f){const a=act(f.dataset.id),v=f.querySelector('#tr-in').value.trim();if(!v){focusSoon('#tr-in');return}X(a).treino.push({t:v});render();toast('Exemplo adicionado. A Iara escreve a resposta ideal para você revisar.')}
});
/* ================= v3.12 Canais: Portal do IAgente (Vitrine, com roteiro curto na primeira vez) e Bolha no site (Editor com prévia, modelos e arrastar) =================
   Tudo em memória. Nada é publicado: copiar, baixar e conferir só dão retorno na tela. */
const CNT=[['portal','Portal'],['bolha','Chat do site'],['wa','WhatsApp'],['mail','E-mail'],['tel','Telefone'],['tg','Telegram'],['slack','Slack'],['meet','Reuniões'],['apps','Apps e MCP']];
const CN_SITES={
 sabor:{n:'HeadOffice',da:'da',d:'headoffice.ai',h:'Pão quentinho todo dia, desde 1998.',s:'Encomende bolos, salgados e cestas para retirar na loja.',cta:'Ver cardápio',nav:['Cardápio','Encomendas','Contato'],
  items:[['croissant','Croissant','R$ 9'],['cake-slice','Bolo de cenoura','R$ 64'],['coffee','Café coado','R$ 7']],msg:'Posso ajudar com a sua encomenda?',
  q:'Vocês abrem domingo? Queria um bolo para retirar.',r:'Abrimos sim, das 8h às 13h. O bolo de cenoura com chocolate sai a R$ 64 e fica pronto em 24 horas.',r2:'Quer que eu reserve para domingo às 10h?',
  rh:'Abrimos de segunda a sábado, das 7h às 20h, e no domingo das 8h às 13h.',ro:'Anoto sim. Me diga o que quer, a quantidade e o dia da retirada, que eu confirmo com a loja.',rp:'O bolo de cenoura sai a R$ 64, o croissant a R$ 9 e o cento de salgados a R$ 95.',rhelp:'Posso ver horários, o cardápio ou anotar uma encomenda.',rx:'Posso te ajudar com encomendas, horários e o cardápio. Se preferir, passo para alguém da loja.',
  chips:['Fazer encomenda','Horário de domingo','Ver cardápio'],tests:[['clock','Pergunte o horário','Vocês abrem domingo?'],['cake-slice','Peça uma encomenda','Quero encomendar um bolo para sábado'],['hand','Peça para falar com alguém','Quero falar com uma pessoa']]},
 viva:{n:'Clínica Viva',da:'da',d:'clinicaviva.com.br',h:'Cuidado de perto, no seu horário.',s:'Consultas, exames e retornos com hora marcada.',cta:'Marcar consulta',nav:['Especialidades','Convênios','Contato'],
  items:[['stethoscope','Clínico geral','Seg a sáb'],['heart-pulse','Cardiologia','Com hora marcada'],['calendar-check','Exames','Resultado online']],msg:'Quer marcar uma consulta?',
  q:'Tem horário amanhã de manhã?',r:'Tenho às 9h e às 10h30 com a Dra. Ana, clínica geral.',r2:'Quer que eu reserve às 9h?',
  rh:'Atendemos de segunda a sexta, das 7h às 19h, e no sábado até as 12h.',ro:'Marco sim. Me diga a especialidade e o melhor dia, que eu vejo os horários livres.',rp:'A consulta particular sai a R$ 280. Também atendemos os principais convênios.',rhelp:'Posso marcar consultas, ver convênios ou passar o endereço.',rx:'Posso marcar consultas e tirar dúvidas sobre convênios. Se preferir, passo para a recepção.',
  chips:['Marcar consulta','Convênios','Endereço'],tests:[['clock','Pergunte o horário','Vocês abrem sábado?'],['calendar-check','Peça uma consulta','Quero marcar uma consulta para quinta'],['hand','Peça para falar com alguém','Quero falar com a recepção']]},
 norte:{n:'Studio Norte',da:'do',d:'studionorte.com.br',h:'Fotos que contam a sua história.',s:'Ensaios, álbuns e vídeos para famílias e marcas.',cta:'Ver pacotes',nav:['Ensaios','Álbuns','Contato'],
  items:[['camera','Ensaios','A partir de R$ 450'],['image','Álbuns','Entrega em 10 dias'],['video','Vídeos','Eventos e marcas']],msg:'Quer ver os pacotes de ensaio?',
  q:'Quanto custa um ensaio de família?',r:'O ensaio de família começa em R$ 450, com 30 fotos tratadas e 1 hora de estúdio.',r2:'Quer ver as datas livres em janeiro?',
  rh:'O estúdio abre de terça a sábado, das 9h às 18h.',ro:'Reservo sim. Me diga o tipo de ensaio e a data que prefere.',rp:'O ensaio de família começa em R$ 450 e o de marca em R$ 900.',rhelp:'Posso mostrar pacotes, datas livres ou o endereço.',rx:'Posso te ajudar com pacotes, datas e valores. Se preferir, passo para a equipe.',
  chips:['Ver pacotes','Datas livres','Onde fica'],tests:[['clock','Pergunte o horário','Que dias vocês abrem?'],['camera','Peça um ensaio','Quero marcar um ensaio de família'],['hand','Peça para falar com alguém','Quero falar com o fotógrafo']]}};
const cnSlug=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
function cnSite(){const s=CN_SITES[st.office];if(s)return s;const n=O().name;return Object.assign({},CN_SITES.sabor,{n,da:'da',d:cnSlug(n).replace(/-/g,'')+'.com.br',h:`Bem-vindo à ${n}.`,s:'Tire dúvidas e fale com a gente a qualquer hora.',cta:'Fale com a gente',nav:['Início','Serviços','Contato'],items:[['star','Destaques','Os mais pedidos'],['clock','Horários','Seg a sáb'],['map-pin','Onde estamos','Veja o mapa']],msg:'Posso ajudar?',q:'Qual o horário de vocês?',r:'Atendemos de segunda a sábado, das 8h às 18h.',r2:'Quer que eu marque um horário para você?',chips:['Horários','Falar com a equipe']})}
const CN_ACC=[['#F5F5F5','Branco'],['#FB9B79','Coral'],['#ECA758','Âmbar'],['#4FD1AE','Menta'],['#C4A5FB','Violeta'],['#D4B54F','Dourado']];
const CN_BCOL=[['#FFFFFF','Branca'],['#1A1A1A','Preta'],['#9C5F2E','Caramelo'],['#FB9B79','Coral'],['#4FD1AE','Menta'],['#C4A5FB','Violeta']];
const CN_MOD=[['foto','Foto','Rosto que acolhe. Bom para lojas e serviços.'],['icone','Ícone','Pequeno, para sites cheios.'],['pilula','Pílula','Mostra quem atende antes do clique.'],['janela','Janela aberta','Já abre a conversa. Bom para venda.']];
const CN_PLAT=[['wp','WordPress','WP',['No painel, abra Aparência e depois Editor de tema.','Abra o arquivo do rodapé (footer.php).','Cole o código logo antes de </body> e salve.']],['wix','Wix','Wx',['No painel, abra Configurações e depois Código personalizado.','Toque em Adicionar código e cole.','Escolha Todas as páginas, Corpo, fim. Salve.']],['shop','Shopify','S',['Abra Loja virtual, Temas e Editar código.','Abra o arquivo theme.liquid.','Cole o código logo antes de </body> e salve.']],['out','Outro site','',['Peça para quem cuida do site, ou abra o código da página.','Cole o código antes de </body>, em todas as páginas.','Salve e publique o site.']]];
const cnDay=n=>{const d=new Date();d.setDate(d.getDate()+n);return new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long'}).format(d)};
const CN_UNTIL=[7,14,30];
function cnLum(h){const n=parseInt(h.slice(1),16),c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const cnInk=h=>cnLum(h)>.32?'#141414':'#FFFFFF';
function cnRatio(a,b){const x=cnLum(a)+.05,y=cnLum(b)+.05;return Math.max(x,y)/Math.min(x,y)}
const cnRatioTxt=h=>{const r=cnRatio(h,cnInk(h));return `${r>=10?Math.round(r):r.toFixed(1).replace('.',',')}:1 · ${r>=7?'ótimo':r>=4.5?'bom':'fraco'}`};
function CN(a){const x=X(a);if(x.cn)return x.cn;const S=cnSite(),live=a.status!=='rascunho',wa=a.b.onde.canais.find(z=>z.id==='wa');const slug=cnSlug(a.name+'-'+S.n);
 x.cn={tab:'home',
  p:{first:!live,step:0,on:true,slug,edit:false,title:`Converse com ${art(a)} ${a.name}`,acc:cnPX().b,access:'todos',pass:'',until:7,reply:'texto',prev:'cel',adv:false,sites:[S.d],ident:false,priv:S.d+'/privacidade',
   seoT:`Converse com ${art(a)} ${a.name}, ${S.da} ${S.n}`,seoD:`Tire dúvidas, veja horários e fale com ${art(a)} ${a.name}, que atende ${S.da} ${S.n} a qualquer hora.`,google:false,emb:'M',chat:[],typing:false,born:false},
  b:{step:0,model:'foto',msg:S.msg,side:'r',color:'#FFFFFF',swap:false,wa:!!(wa&&wa.ok),pages:'todas',dev:'pc',plat:'wp',installed:live,chk:0,chat:[],typing:false}};
 x.pub='os.headoffice.ai/'+slug;return x.cn}
function cnA(){const id=(st.route||'').startsWith('agente-')?st.route.slice(7):null;return id?AG(id):null}
window.cnSet=o=>{const a=cnA()||AG('luna');if(!a)return;const c=CN(a);if(o.tab)c.tab=o.tab;if('pfirst' in o)c.p.first=o.pfirst;if('pstep' in o)c.p.step=o.pstep;if('bstep' in o)c.b.step=o.bstep;if(o.drawer)openDrawer({k:'cn-way',id:a.id,w:o.drawer});if(o.model)c.b.model=o.model;if(o.bchat){const S=cnSite();c.b.chat=[{u:1,t:S.tests[0][2]},{u:0,t:cnReply(a,S.tests[0][2])}]}};
let cnLast='';
const cnRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function cnAv(a,sz,cls=''){return a.photo?`<img class="cn-av ${cls}" src="${a.photo}" alt="" style="width:${sz}px;height:${sz}px">`:`<span class="cn-av cn-ini ${cls}" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.38)}px;background:${a.tint||'#2C2C2C'}">${esc(initials(a.name))}</span>`}
const CNAP={slack:'slack',tg:'telegram',meet:'googlemeet'};
function cnTabOn(a,c,k){const ch=a.b.onde.canais.find(z=>z.id===k);if(window.CNX&&k==='tel'){const t=CNX.telDe(a);return !!(t.recebe.length||t.liga.length)}if(window.CNX&&CNAP[k])return CNX.S().contas.some(c=>c.app===CNAP[k]&&c.ok&&CNX.usa(c,a.id));if(k==='portal')return !c.p.first&&c.p.on;if(k==='bolha')return c.b.installed;if(k==='apps')return X(a).integ.some(g=>g.ok);return !!(ch&&ch.ok)}
function cnWeek(a){const W=agWeek(a),conv=Math.round(W.conv*.62);return {conv,vis:Math.round(conv*3.2),hoje:Math.round(conv/7),res:W.res,enc:Math.round(conv*.27)}}

/* ---------- v3.12.2 Página pública do IAgente (Portal): marca da loja, IAgente presente, atalhos em cartões, conversa de exemplo e compositor leve ---------- */
const CN_PX={
 sabor:{b:'#ECA758',pd:'Anota encomendas, mostra o cardápio e tira dúvidas.',ra:'Ficamos na Rua das Acácias, 120, no Centro. Tem vaga para carro na porta.',
  sug:[['cake-slice','Fazer uma encomenda','Bolos, salgados e cestas','Quero encomendar um bolo para sábado'],['book-open','Ver o cardápio','Preços de hoje','Quero ver o cardápio com os preços'],['clock','Horário de domingo','Quando a loja abre','Vocês abrem domingo?'],['hand','Falar com uma pessoa','Alguém da loja responde aqui','Quero falar com uma pessoa']],
  card:['cake-slice','Bolo de cenoura com chocolate','Pronto em 24 horas · retirada na loja','R$ 64','Reservar para domingo','Quero reservar o bolo para domingo às 10h','Pronto, reservei o bolo de cenoura com chocolate para domingo às 10h. É só dizer o seu nome no balcão.']},
 viva:{b:'#4FD1AE',pd:'Marca consultas, explica convênios e tira dúvidas.',ra:'Ficamos na Av. das Palmeiras, 455, sala 12. O prédio tem estacionamento para pacientes.',rc:'Atendemos os principais convênios. Me diga o seu, que eu confirmo a cobertura antes de marcar.',
  sug:[['calendar-check','Marcar uma consulta','Especialidades e horários','Quero marcar uma consulta'],['shield-check','Convênios','Quais a clínica atende','Quais convênios vocês aceitam?'],['map-pin','Como chegar','Endereço e estacionamento','Onde fica a clínica?'],['hand','Falar com a recepção','Uma pessoa responde aqui','Quero falar com a recepção']],
  card:['stethoscope','Clínico geral · Dra. Ana','Amanhã às 9h ou às 10h30','R$ 280','Reservar às 9h','Quero reservar a consulta às 9h','Pronto, reservei amanhã às 9h com a Dra. Ana. Chegue 10 minutos antes, com um documento.']},
 norte:{b:'#C4A5FB',pd:'Mostra os pacotes, vê datas livres e tira dúvidas.',ra:'O estúdio fica na Rua do Farol, 88, no segundo andar. Tem estacionamento ao lado.',rd:'Em janeiro tenho livres os sábados 10 e 24, pela manhã. Quer que eu reserve um deles?',
  sug:[['camera','Ver os pacotes','Família, marca e eventos','Quero ver os pacotes de ensaio'],['calendar','Datas livres','Janeiro e fevereiro','Quais datas vocês têm livres em janeiro?'],['map-pin','Onde fica o estúdio','Endereço e horários','Onde fica o estúdio?'],['hand','Falar com o fotógrafo','Uma pessoa responde aqui','Quero falar com o fotógrafo']],
  card:['camera','Ensaio de família','30 fotos tratadas · 1 hora de estúdio','R$ 450','Ver datas livres','Quais datas vocês têm livres em janeiro?',null]},
 gen:{b:'#D4B54F',pd:'Tira dúvidas e passa para a equipe quando precisa.',ra:'O endereço completo está no rodapé do nosso site. Quer que eu passe para alguém da equipe confirmar?',
  sug:[['star','Destaques','O que mais pedem','Quais são os destaques?'],['clock','Horários','Quando atendemos','Qual o horário de vocês?'],['map-pin','Onde estamos','Endereço e como chegar','Onde vocês ficam?'],['hand','Falar com a equipe','Uma pessoa responde aqui','Quero falar com a equipe']],card:null}};
function cnPX(){const k=CN_SITES[st.office]?st.office:'gen',x=CN_PX[k];if(k!=='gen')return x;const oc=String(O().color||'').toUpperCase(),grey=/^#([0-9A-F]{2})\1\1$/.test(oc);return Object.assign({},x,{b:grey||!/^#[0-9A-F]{6}$/.test(oc)?x.b:oc})}
const cnPDemo=S=>[{u:1,t:S.q},{u:0,t:S.r,card:1,t2:S.r2}];
const cnNb=t=>esc(t).replace(/R\$ /g,'R$\u00a0');
const cnPNew=m=>m&&m.at&&Date.now()-m.at<900;
function cnPCard(K,live,w){const k=K.card;if(!k)return '';const [i,t,m,pr,cta,q]=k;
 const go=live?`<button type="button" class="cnp-cta" data-act="cn-say" data-w="${w}" data-t="${esc(q)}"><span>${esc(cta)}</span>${ic('arrow-right','s')}</button>`:`<span class="cnp-cta"><span>${esc(cta)}</span>${ic('arrow-right','s')}</span>`;
 return `<div class="cnp-card"><div class="cnp-ch"><span class="cnp-ci" aria-hidden="true">${ic(i,'s')}</span><span class="cnp-ct"><b>${esc(t)}</b><span>${esc(m)}</span></span><b class="cnp-pr num">${esc(pr)}</b></div>${go}</div>`}
function cnPMsgs(a,c,S,K,o){const p=c.p,w=o.w||'p',audio=p.reply==='audio',list=o.live?p.chat:cnPDemo(S);
 let h=`<div class="cnp-day"><span>Hoje</span></div>`,prevA=false,firstA=true;
 list.forEach((m,i)=>{const nw=o.live&&cnPNew(m)?' cnp-in':'';
  if(m.u){h+=`<div class="cnp-u${nw}"><p>${cnNb(m.t)}</p></div>`;prevA=false;return}
  const au=audio&&firstA;firstA=false;
  h+=`<div class="cnp-a${prevA?' cont':''}${nw}">${prevA?'<span class="cnp-aav" aria-hidden="true"></span>':cnAv(a,28,'cnp-aav')}<div class="cnp-ab">${prevA?'':`<span class="cnp-who">${esc(a.name)}</span>`}${au?vpHtml('cn-p'+(o.live?'l':'s')+i,14,{size:'s',who:a.name}):''}<p>${cnNb(m.t)}</p>${m.card?cnPCard(K,o.live,w):''}${m.t2?`<p>${cnNb(m.t2)}</p>`:''}</div></div>`;prevA=true});
 if(o.live&&p.typing)h+=`<div class="cnp-a cnp-in${prevA?' cont':''}">${prevA?'<span class="cnp-aav" aria-hidden="true"></span>':cnAv(a,28,'cnp-aav')}<div class="cnp-ab">${prevA?'':`<span class="cnp-who">${esc(a.name)}</span>`}<span class="cnp-dots" role="status" aria-label="${esc(a.name)} está escrevendo"><i></i><i></i><i></i></span></div></div>`;
 return h}
function cnPortal(a,c,S,o){const p=c.p,K=cnPX(),n=esc(a.name),w=o.w||'p',acc=cnSafeAcc(p.acc),live=!!o.live,empty=live&&!p.chat.length&&!p.typing;
 const sty=`--b:${K.b};--bi:${cnInk(K.b)};--acc:${acc};--acci:${cnInk(acc)}`;
 const sb=o.phone?CN_SB:'',hm=o.phone?'<div class="cnc-hm"><i></i></div>':'';
 const foot=`<div class="cnp-ft">${art(a).toUpperCase()} ${n} é uma IA ${S.da} ${esc(S.n)} · feito com HeadOffice · <u>Privacidade</u></div>`;
 const top=(nw)=>`<div class="cnp-top"><span class="cnp-mono" aria-hidden="true">${esc(initials(S.n))}</span><b class="cnp-bn">${esc(S.n)}</b><span class="sp"></span>${nw?(live?`<button type="button" class="cnp-new" data-act="cn-preset" ${p.chat.length||p.typing?'':'disabled'} data-tip="Começar do zero">${ic('square-pen','s')}<span>Nova conversa</span></button>`:`<span class="cnp-new ico" aria-hidden="true">${ic('square-pen','s')}</span>`):''}</div>`;
 const cls=`cnp ${o.phone?'ph':''} ${live?'live':''}`;
 if(!p.on||a.status==='pausado')return `<div class="${cls}" style="${sty}">${sb}${top(0)}<div class="cnp-closed">${cnAv(a,64,'dim')}<b>Este atendimento está fechado agora</b><span>Volte mais tarde. Se for urgente, fale com a loja pelo telefone.</span></div>${foot}${hm}</div>`;
 const hero=`<div class="cnp-hero${empty||(p.access==='senha'&&!o.unlocked)?'':' sm'}"><span class="cnp-avw">${cnAv(a,72)}<i class="cnp-on" aria-hidden="true"></i></span><div class="cnp-ht"><div class="cnp-h" data-cn-live="title">${esc(p.title)}</div><p>${esc(K.pd)}</p><span class="cnp-stt${a.status==='pausado'||a.status==='rascunho'?' off':''}"><i aria-hidden="true"></i>${a.status==='pausado'?'Pausado · não responde agora':a.status==='rascunho'?'Rascunho · ainda não está no ar':'Online · responde em segundos'}</span>${p.access==='data'?`<span class="cnp-until">${ic('calendar','s')}Aberto até ${cnDay(p.until)}</span>`:''}</div></div>`;
 if(p.access==='senha'&&!o.unlocked)return `<div class="${cls}" style="${sty}">${sb}${top(0)}<div class="cnp-scroll cnp-empty"><div class="cnp-col">${hero}<div class="cnp-gate"><span class="cnp-gi" aria-hidden="true">${ic('lock','s')}</span><b>Esta conversa pede uma senha</b><span>A loja passou a senha para você.</span><div class="f" aria-hidden="true">${'•'.repeat(Math.max(4,Math.min(10,(p.pass||'').length||6)))}</div><span class="go">Entrar</span></div></div></div>${foot}${hm}</div>`;
 const body=empty?`<div class="cnp-sug" role="group" aria-label="Atalhos para começar">${K.sug.map(([i,t,s_,q],k)=>`<button type="button" class="cnp-s" style="--k:${k}" data-act="cn-say" data-w="${w}" data-t="${esc(q)}"><span class="cnp-si" aria-hidden="true">${ic(i,'s')}</span><span class="cnp-st"><b>${esc(t)}</b><span>${esc(s_)}</span></span><span class="cnp-sa" aria-hidden="true">${ic('arrow-right','s')}</span></button>`).join('')}</div>`:`<div class="cnp-thread">${cnPMsgs(a,c,S,K,o)}</div>`;
 const ph=`Escreva para ${art(a)} ${n}`;
 const cmp=live?`<form class="cnp-cmp" data-form="cn-chat" data-w="${w}"><button type="button" class="cnp-ib" data-act="cn-pattach" aria-label="Anexar foto ou arquivo" data-tip="Anexar">${ic('paperclip','s')}</button><label class="sr" for="cn-in-${w}">Mensagem para ${art(a)} ${n}</label><input id="cn-in-${w}" autocomplete="off" placeholder="${ph}"><button type="button" class="cnp-ib" data-act="cn-pmic" aria-label="Gravar um áudio" data-tip="Gravar áudio">${ic('mic','s')}</button><button class="cnp-snd" type="submit" aria-label="Enviar">${ic('arrow-up','s')}</button></form>`
  :`<div class="cnp-cmp" aria-hidden="true"><span class="cnp-ib">${ic('paperclip','s')}</span><span class="ph">${ph}</span><span class="cnp-ib">${ic('mic','s')}</span><span class="cnp-snd">${ic('arrow-up','s')}</span></div>`;
 if(live&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{const e=document.getElementById('cnb-'+w);if(e)e.scrollTop=empty?0:e.scrollHeight});
 return `<div class="${cls}" style="${sty}">${sb}${top(1)}<div class="cnp-scroll${empty?' cnp-empty':''}" ${live?`id="cnb-${w}"`:''}><div class="cnp-col">${hero}${body}</div></div><div class="cnp-dock">${cmp}${foot}</div>${hm}</div>`}

/* ---------- chat no estilo Claude (portal, janela da bolha e prévia no celular) ---------- */
const CN_SB=`<div class="cnc-sb">9:41<span class="sp"></span><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12" aria-hidden="true"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" stroke-opacity=".5"/><rect x="2" y="2" width="16" height="8" rx="2"/><rect x="23.5" y="4" width="1.8" height="4" rx="1" fill-opacity=".5"/></svg></div>`;
const cnSafeAcc=h=>cnLum(h)<.06?'#F5F5F5':h;
/* amostra parada do áudio, para dentro de botões de opção (um player de verdade ali vira botão dentro de botão) */
function cnWaveMini(){const H=[.35,.6,.9,.5,.75,1,.55,.8,.4,.65,.95,.5,.7,.35,.6,.85,.45,.3];return `<span class="cnc-wave"><span class="pl">${ic('play','s')}</span><span class="bars">${H.map(h=>`<i style="height:${Math.round(h*18)}px"></i>`).join('')}</span><span class="ts num">0:14</span></span>`}
function cnWave(k){return vpHtml('cn-'+(k||'a'),14,{size:'s'})}
function cnMsgs(a,c,S,L,o){const audio=o.kind!=='win'&&c.p.reply==='audio';
 const amsg=(t,first)=>`<div class="cnc-a${first&&audio?' au':''}">${first&&audio?cnWave('f'):''}<p>${esc(t)}</p></div>`;
 let h='';
 if(o.kind==='win')h+=`<div class="cnc-a"><div class="who">${cnAv(a,20)}${esc(a.name)}</div><p>Oi! Sou ${art(a)} ${esc(a.name)}, ${S.da} ${esc(S.n)}. ${esc(S.rhelp)}</p></div>`;
 if(!L.chat.length&&!o.live){h+=`<div class="cnc-u">${esc(S.q)}</div>${amsg(S.r,1)}<div class="cnc-a"><p class="cnc-fade">${esc(S.r2)}<span class="cnc-caret"></span></p></div>`;return h}
 if(!L.chat.length&&o.kind==='win')h+=`<div class="cnc-chips">${S.chips.map(t=>`<button type="button" data-act="cn-say" data-w="${o.w}" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
 if(!L.chat.length&&o.kind==='portal')h+=`<div class="cnc-chips">${S.chips.map(t=>`<button type="button" data-act="cn-say" data-w="${o.w}" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
 L.chat.forEach((m,i)=>{h+=m.u?`<div class="cnc-u cnc-in">${esc(m.t)}</div>`:`<div class="cnc-a cnc-in">${i===1&&audio?cnWave('c'+i):''}<p>${esc(m.t)}</p></div>`});
 if(L.typing)h+=`<div class="cnc-a cnc-in"><span class="cnc-dots" aria-label="${esc(a.name)} está escrevendo"><i></i><i></i><i></i></span></div>`;
 return h}
function cnCmp(a,o,acc){const n=esc(a.name);
 if(o.live)return `<form class="cnc-cmp" data-form="cn-chat" data-w="${o.w}"><label class="sr" for="cn-in-${o.w}">Mensagem para ${art(a)} ${n}</label><input id="cn-in-${o.w}" autocomplete="off" placeholder="Responder ${a.pron==='ela'?'à':'ao'} ${n}"><div class="rw"><span class="c" aria-hidden="true">${ic('plus','s')}</span><span class="sp"></span><span class="mic" aria-hidden="true">${ic('mic','s')}</span><button class="snd" type="submit" aria-label="Enviar" style="--acc:${acc};color:${cnInk(acc)}">${ic('arrow-up','s')}</button></div></form>`;
 return `<div class="cnc-cmp" aria-hidden="true"><div class="ph">Responder ${a.pron==='ela'?'à':'ao'} ${n}</div><div class="rw"><span class="c">${ic('plus','s')}</span><span class="sp"></span><span class="mic">${ic('mic','s')}</span><span class="snd" style="--acc:${acc};color:${cnInk(acc)}">${ic('arrow-up','s')}</span></div></div>`}
function cnChat(a,c,S,o){if(o.kind==='portal')return cnPortal(a,c,S,o);const p=c.p,acc=cnSafeAcc(o.kind==='win'?c.b.color:p.acc),L=o.kind==='win'?c.b:p,n=esc(a.name);
 const foot=`<div class="cnc-ft">${art(a).toUpperCase()} ${n} é uma IA ${S.da} ${esc(S.n)} · feito com HeadOffice · Privacidade</div>`;
 if(o.kind==='portal'&&(!p.on||a.status==='pausado'))return `<div class="cnc ${o.phone?'ph':''}">${o.phone?CN_SB:''}<div class="cnc-closed"><span class="lg">${esc(S.n)}</span>${cnAv(a,64,'dim')}<b>Este atendimento está fechado agora</b><span>Volte mais tarde. Se for urgente, fale com a loja pelo telefone.</span></div>${foot}${o.phone?'<div class="cnc-hm"><i></i></div>':''}</div>`;
 const brand=o.kind==='portal'?`<div class="cnc-brand"><span class="lg">${esc(S.n)}</span>${cnAv(a,64)}<b data-cn-live="title">${esc(p.title)}</b><span>Atendimento ${S.da} ${esc(S.n)} · responde em segundos</span>${p.access==='data'?`<em>Aberto até ${cnDay(p.until)}</em>`:''}</div>`:'';
 if(o.kind==='portal'&&p.access==='senha'&&!o.unlocked)return `<div class="cnc ${o.phone?'ph':''}">${o.phone?CN_SB:''}<div class="cnc-body">${brand}<div class="cnc-gate">${ic('lock','s')}<b>Esta conversa pede uma senha</b><span>A loja passou a senha para você.</span><div class="f" aria-hidden="true">${'•'.repeat(Math.max(4,Math.min(10,(p.pass||'').length||6)))}</div><span class="go" style="--acc:${acc};color:${cnInk(acc)}">Entrar</span></div></div>${foot}${o.phone?'<div class="cnc-hm"><i></i></div>':''}</div>`;
 const nav=o.kind==='win'?`<div class="cnc-nav"><div class="md"><span class="nm">${cnAv(a,26)}${n}</span><small${a.status==='pausado'||a.status==='rascunho'?' class="off"':''}><i></i>${a.status==='pausado'?'Pausado':a.status==='rascunho'?'Rascunho, ainda fora do ar':'Responde em segundos'}</small></div><button type="button" class="bk" data-act="cn-bstep" data-v="0" aria-label="Fechar a conversa de teste">${ic('x','s')}</button></div>`:'';
 return `<div class="cnc ${o.phone?'ph':''} ${o.kind==='win'?'win':''}">${o.phone?CN_SB:''}${nav}<div class="cnc-body" ${o.live?`id="cnb-${o.w}"`:''}>${brand}${cnMsgs(a,c,S,L,o)}</div>${cnCmp(a,o,acc)}${foot}${o.phone?'<div class="cnc-hm"><i></i></div>':''}</div>`}
function cnPhone(inner,lbl){return `<div class="cn-iph" role="img" aria-label="${esc(lbl||'Prévia no celular')}"><div class="scr"><span class="isl"></span>${inner}</div></div>`}
function cnWa(a,c,S){const p=c.p;return `<div class="cnw">${CN_SB}<div class="cnw-top">${ic('chevron-left','s')}<span class="jp">JP</span><div><b>Juliana Prado</b><small>online</small></div></div><div class="cnw-body"><span class="cnw-day">Hoje</span>
 <div class="cnw-m me"><div class="cnw-lp"><div class="cv" style="--acc:${cnSafeAcc(p.acc)}">${cnAv(a,54)}</div><div class="tx"><b data-cn-live="seoT">${esc(p.seoT)}</b><span data-cn-live="seoD">${esc(p.seoD)}</span><small>os.headoffice.ai</small></div></div><p>Oi, Juliana! Para encomendar é só falar com ${art(a)} ${esc(a.name)} por aqui: <u>os.headoffice.ai/<span data-cn-live="slug">${esc(p.slug)}</span></u></p><time>10:42</time></div>
 <div class="cnw-m"><p>Que prático, vou pedir agora!</p><time>10:43</time></div></div><div class="cnw-in"><span>Mensagem</span><i>${ic('mic','s')}</i></div><div class="cnc-hm"><i></i></div></div>`}

/* ---------- Portal ---------- */
function cnQr(sz){let s='',h=11;const n=25;for(let y=0;y<n;y++)for(let x=0;x<n;x++){h=(h*1103515245+12345)&0x7fffffff;const f=(x<7&&y<7)||(x>n-8&&y<7)||(x<7&&y>n-8);let on;if(f){const fx=x>n-8?x-(n-7):x,fy=y>n-8?y-(n-7):y;on=fx===0||fx===6||fy===0||fy===6||(fx>1&&fx<5&&fy>1&&fy<5)}else on=(h>>9)%2===0;if(on)s+=`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`}return `<svg viewBox="-2 -2 29 29" width="${sz}" height="${sz}" aria-hidden="true"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="#0A0A0A">${s}</g></svg>`}
function cnPreview(a,c,S,opts={}){const p=c.p;const ph=p.prev==='wa'?cnWa(a,c,S):cnChat(a,c,S,{kind:'portal',phone:1});
 return `<div class="cn-prev">${cnPhone(ph,p.prev==='wa'?'Prévia: o link compartilhado no WhatsApp':'Prévia: a página no celular do cliente')}${opts.noseg?'':`<div class="cn-seg" role="group" aria-label="Prévia"><button data-act="cn-pprev" data-v="cel" aria-pressed="${p.prev!=='wa'}">${ic('smartphone','s')}Celular</button><button data-act="cn-pprev" data-v="wa" aria-pressed="${p.prev==='wa'}">${ic('message-circle','s')}No WhatsApp</button></div>`}</div>`}
function cnUrl(a,c,ed){const p=c.p;
 if(p.edit)return `<div class="cn-url ed"><label class="pre" for="cn-slug">os.headoffice.ai/</label><input id="cn-slug" value="${esc(p.slugDraft??p.slug)}" maxlength="60" autocomplete="off" spellcheck="false" data-act-input="cn-slug"><button class="btn g sm" data-act="cn-slug" data-v="0">Cancelar</button><button class="btn s sm" data-act="cn-slug" data-v="1">${ic('check','s')}Salvar</button></div><p class="cn-help" id="cn-slughelp">Só letras minúsculas, números e hífen. Quem já tem o QR impresso cai numa página que mostra o endereço novo.</p>`;
 return `<div class="cn-url"><span class="pre">os.headoffice.ai/</span><span class="sl" data-cn-live="slug">${esc(p.slug)}</span>${ed?`<button class="btn g sm" data-act="cn-slug" data-v="e">${ic('pencil','s')}Editar</button>`:''}</div>`}
function cnAccess(a,c,big,ed){const p=c.p,O3=[['todos','globe','Todo mundo','Qualquer pessoa com o link ou o QR conversa.'],['senha','lock','Só com senha','Bom para um evento ou um grupo de clientes.'],['data','calendar-clock','Até uma data','Para uma promoção. Depois, o link mostra “encerrado”.']];
 const det=p.access==='senha'?`<div class="cn-det"><label for="cn-pass">Senha para entrar</label><div class="cn-inrow"><input class="inp" id="cn-pass" value="${esc(p.pass)}" placeholder="Ex.: encomenda10" maxlength="24" autocomplete="off" data-act-input="cn-pass" ${ed?'':'disabled'}><span class="cn-help">${p.pass?`${p.pass.length} letras`:'Escreva a senha que você vai passar aos clientes'}</span></div><p class="cn-note">${ic('info','s')}Com senha, a bolha do site também pede a senha antes de conversar.</p></div>`
  :p.access==='data'?`<div class="cn-det"><span class="lbl">Aberto até</span><div class="cn-seg" role="group" aria-label="Aberto até">${CN_UNTIL.map(n=>`<button data-act="cn-until" data-v="${n}" aria-pressed="${p.until===n}">${cnDay(n)}</button>`).join('')}</div><p class="cn-note">${ic('info','s')}Depois dessa data, quem abrir o link vê “Esta conversa foi encerrada”. Nada é apagado.</p></div>`:'';
 return `<div class="cn-opts ${big?'big':''}" role="radiogroup" aria-label="Quem pode conversar">${O3.map(([k,i,b,s])=>`<button role="radio" aria-checked="${p.access===k}" class="cn-opt" data-act="cn-access" data-v="${k}" ${ed?'':'disabled'}><span class="oi">${ic(i,'s')}</span><span class="ot"><b>${b}</b><span>${s}</span></span><span class="rad" aria-hidden="true"></span></button>`).join('')}</div>${det}`}
function cnWizard(a,c,S,ed){const p=c.p,s=p.step,n=esc(a.name);
 const T=[[`Como a página ${do_(a)} ${n} vai se chamar?`,'O cliente vê este título quando abre o link. A foto e o nome vêm da Identidade.'],[`Quem pode conversar com ${art(a)} ${n}?`,'Dá para mudar depois, a qualquer hora.'],['Tudo certo? Revise e coloque no ar','Depois você copia o link, baixa o QR ou coloca no seu site.']][s];
 let body='';
 if(s===0)body=`<div class="cn-f"><label for="cn-title">Título da página <em id="cn-tcount">${p.title.length}/70</em></label><input class="inp cn-big" id="cn-title" value="${esc(p.title)}" maxlength="70" data-act-input="cn-title" autocomplete="off"></div>
  <div class="cn-f"><span class="lbl">Cor de destaque <em>no botão de enviar</em></span><div class="cn-sws" role="radiogroup" aria-label="Cor de destaque">${CN_ACC.map(([h,l])=>`<button role="radio" aria-checked="${p.acc===h}" aria-label="${l}" data-tip="${l}" data-act="cn-acc" data-v="${h}" style="--c:${h}"></button>`).join('')}</div></div>
  <div class="cn-who">${cnAv(a,40)}<span><b>${n}</b><span>${esc(a.role)} · foto e nome vêm da Identidade</span></span><button class="btn g sm" data-act="ag-sec" data-id="${a.id}" data-k="quem">Trocar</button></div>`;
 if(s===1)body=cnAccess(a,c,1,ed);
 if(s===2){const acc=CN_ACC.find(z=>z[0]===p.acc);body=`${cnUrl(a,c,ed)}<div class="cn-sum">${[['type','Título',esc(p.title),0],['palette','Cor de destaque',acc?acc[1]:'Própria',0],[p.access==='senha'?'lock':p.access==='data'?'calendar-clock':'globe','Quem pode conversar',p.access==='senha'?'Só com senha':p.access==='data'?`Até ${cnDay(p.until)}`:'Todo mundo',1]].map(([i,l,v,st_])=>`<div class="r"><span class="oi">${ic(i,'s')}</span><span class="ot"><span>${l}</span><b>${v}</b></span><button class="btn g sm" data-act="cn-wstep" data-v="${st_}">Mudar</button></div>`).join('')}</div>`}
 const prog=`<div class="cn-prog" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>`;
 return `<div class="cn-card cn-wiz"><div class="cn-wl"><div class="cn-wtop"><span class="cn-eyb">${ic('link','s')}<span>Página ${do_(a)} ${n}<span class="x"> · primeira vez</span></span></span><span class="sp"></span><button class="cn-skip" data-act="cn-skip">Pular o roteiro</button></div>${prog}<span class="cn-k">Passo ${s+1} de 3</span>
  <div class="cn-wbody" data-step="${s}"><h3>${T[0]}</h3><p class="cn-sub">${T[1]}</p>${body}</div>
  <div class="cn-foot">${s?`<button class="btn g" data-act="cn-wstep" data-v="${s-1}">${ic('arrow-left','s')}Voltar</button>`:''}<span class="sp"></span>${ed?`<button class="btn p" data-act="${s<2?'cn-wstep':'cn-wdone'}" data-v="${s+1}">${s<2?`Continuar${ic('arrow-right','s')}`:`${ic('rocket','s')}Colocar no ar`}</button>`:lockBtn('Colocar no ar',LOCK_EDIT,'p')}</div></div>
  <div class="cn-wr">${cnPreview(a,c,S,{noseg:1})}<span class="cn-cap">${ic('eye','s')}Assim o cliente vê</span></div></div>`}
function cnWays(a,c,S){const W=[['link','Link e QR','Mande o link ou imprima o QR para o balcão.'],['site','No seu site','Uma janela de conversa dentro da página. P, M ou G.'],['btn','Botões e links diretos','Abrir conversa ou ligação a partir de um botão.'],['seo','Google e redes','Título, descrição e como o link aparece.']];
 const ill={link:`<span class="il-qr">${cnQr(44)}</span><span class="il-ln"><i></i><i></i></span>`,site:`<span class="il-br"><i class="b"></i><i class="w"></i></span>`,btn:`<span class="il-bt"><i>Encomendar</i><b>${ic('mouse-pointer-click','s')}</b></span>`,seo:`<span class="il-lp"><i class="cv"></i><i class="l1"></i><i class="l2"></i></span>`};
 return `<div class="cn-sh"><h3>Jeitos de espalhar</h3><span>Cada um abre com prévia e o que copiar.</span></div><div class="cn-ways">${W.map(([k,b,s])=>`<button class="cn-way" data-act="cn-drawer" data-k="${k}"><span class="ill" aria-hidden="true">${ill[k]}</span><b>${b}</b><span class="ds">${s}</span><span class="go" aria-hidden="true">${ic('chevron-right','s')}</span></button>`).join('')}</div>`}
function cnVitrine(a,c,S,ed){const p=c.p,n=esc(a.name),W=cnWeek(a),draft=a.status==='rascunho';
 const stt=!p.on?`<span class="cn-st off"><i></i>Desligado · quem abrir vê “atendimento fechado”</span>`:a.status==='pausado'?`<span class="cn-st off"><i></i>${esc(a.name)} está pausad${art(a)} · quem abrir vê “atendimento fechado”</span>`:draft?`<span class="cn-st wait"><i></i>Pronta · entra no ar quando você publicar ${art(a)} ${n}</span>`:`<span class="cn-st"><i></i>No ar · ${W.hoje} ${W.hoje===1?'conversa':'conversas'} hoje</span>`;
 const nums=draft||!W.conv?`<div class="cn-nums empty">${ic('chart-line','s')}<span>Os números aparecem quando alguém abrir o link.</span></div>`
  :`<div class="cn-nums"><div><b class="num">${W.vis}</b><span>visitas na semana</span></div><div><b class="num">${W.conv}</b><span>conversas</span></div><div><b class="num">${W.res}%</b><span>sem ajuda</span></div><div class="src"><span class="lb">De onde vieram</span><span class="bar" aria-hidden="true"><i style="width:58%"></i><i style="width:27%"></i><i style="width:15%"></i></span><span class="lg"><em><i></i>Link 58%</em><em><i></i>QR 27%</em><em><i></i>Site 15%</em></span></div></div>`;
 const hero=`<div class="cn-card cn-vit solo ${p.born?'born':''}"><div class="cn-vl"><div class="cn-vtop">${stt}<span class="sp"></span><label class="cn-sw"><span class="sr">Página ${do_(a)} ${n} no ar</span><span class="tx" aria-hidden="true">${p.on?'Ligada':'Desligada'}</span><input type="checkbox" role="switch" data-act-change="cn-on" ${p.on?'checked':''} ${ed?'':'disabled'}><span class="tr" aria-hidden="true"></span></label><button class="iconbtn" data-act="pop" data-pop="cn-pmore" data-id="${a.id}" aria-label="Mais opções do portal" data-tip="Mais opções">${ic('ellipsis')}</button></div>
  <div class="cn-vh"><h2>Página ${do_(a)} ${n}</h2><p>Quem abre o link conversa com ${art(a)} ${n}, sem baixar nada e sem cadastro.</p></div>
  ${cnUrl(a,c,ed)}
  <div class="cn-acts"><button class="btn p" data-act="cn-copy" data-k="link">${ic('copy','s')}<span>Copiar link</span></button><button class="btn s" data-act="cn-qr">${ic('qr-code','s')}<span>Baixar QR</span></button><button class="btn s" data-act="cn-open" data-id="${a.id}">${ic('external-link','s')}<span>Ver a página</span></button></div>
  <div class="cn-quick"><span class="cn-k">Mensagem pronta para</span>${[['q-wa','whatsapp','WhatsApp'],['q-ig','instagram','Bio do Instagram'],['q-mail','gmail','E-mail']].map(([k,b,l])=>`<button data-act="cn-copy" data-k="${k}">${brand(b,18,1)}<span class="lb">${l}</span></button>`).join('')}</div>
  <span class="sp"></span>${nums}</div></div>`;
 const how=`<div class="cn-sh"><h3>Como ${art(a)} ${n} responde no portal</h3></div><div class="cn-opts two" role="radiogroup" aria-label="Como responde">${[['texto','Texto primeiro','Mais rápido de ler.',`<span class="mini-b">${esc(S.rh.split(',')[0])}.</span>`],['audio','Áudio primeiro, com o texto embaixo','Parece mais gente. Bom para quem prefere ouvir.',cnWaveMini()]].map(([k,b,s,m])=>`<button role="radio" aria-checked="${p.reply===k}" class="cn-opt col" data-act="cn-reply" data-v="${k}" ${ed?'':'disabled'}><span class="oh"><span class="ot"><b>${b}</b><span>${s}</span></span><span class="rad" aria-hidden="true"></span></span><span class="om" aria-hidden="true">${m}</span></button>`).join('')}</div>`;
 const adv=`<div class="cn-card cn-adv ${p.adv?'open':''}"><button class="cn-advh" data-act="cn-adv" aria-expanded="${!!p.adv}">${ic('sliders-horizontal','s')}<span><b>Avançado</b><span>Para quem cuida do site: sites autorizados, identidade do visitante, privacidade e versões</span></span>${ic('chevron-down','s')}</button>
  ${p.adv?`<div class="cn-advb">
   <div class="cn-row"><span class="oi">${ic('globe','s')}</span><div class="tx"><b>Sites autorizados</b><span>A janela de conversa só abre dentro destes endereços.</span><div class="cn-tags">${p.sites.map((s_,i)=>`<span class="cn-tag">${esc(s_)}<button data-act="cn-siterm" data-i="${i}" aria-label="Tirar ${esc(s_)}">${ic('x','s')}</button></span>`).join('')}<form data-form="cn-siteadd" class="cn-tagadd"><label class="sr" for="cn-site">Adicionar site</label><input class="inp" id="cn-site" placeholder="outrosite.com.br" autocomplete="off"><button class="btn s sm" type="submit">${ic('plus','s')}Adicionar</button></form></div></div></div>
   <div class="cn-row"><span class="oi">${ic('id-card','s')}</span><div class="tx"><b>Identidade do visitante</b><span>Quando o cliente já entrou no seu site, ${art(a)} ${n} sabe quem é sem perguntar o nome.</span></div><label class="cn-sw"><span class="sr">Identidade do visitante</span><input type="checkbox" role="switch" data-act-change="cn-ident" ${p.ident?'checked':''}><span class="tr" aria-hidden="true"></span></label></div>
   <div class="cn-row"><span class="oi">${ic('shield-check','s')}</span><div class="tx"><b>Rodapé de privacidade</b><span>Link para a política de privacidade da loja.</span><div class="cn-inrow"><label class="sr" for="cn-priv">Endereço da política</label><input class="inp" id="cn-priv" value="${esc(p.priv)}" data-act-input="cn-priv" autocomplete="off"></div></div></div>
   <div class="cn-row"><span class="oi">${ic('history','s')}</span><div class="tx"><b>Versões salvas</b><span>Toda mudança vira uma versão. Voltar cria uma versão nova.</span><div class="cn-vers">${[['Agora','Esta versão',0],[rel(a.saved||Date.now()-864e5*3),'Título e cor',1],['há 9 dias','Primeira versão',1]].map(([w,t,r],i)=>`<div><span>${esc(w)}</span><b>${t}</b>${r?`<button class="btn g sm" data-act="cn-ver" data-i="${i}">${ic('undo-2','s')}Voltar para esta</button>`:'<em>no ar</em>'}</div>`).join('')}</div></div></div>
   ${b1PExtra(a,c,ed,cnSafeAcc(c.p.acc))}
  </div>`:''}</div>`;
 /* 3.28.1 · a prévia fica numa coluna ao lado de tudo e acompanha a rolagem até o fim do Portal, porque "Como responde" e o resto mudam o que ela mostra */
 return `<div class="cn-pt"><div class="cn-ptm">${hero}${cnWays(a,c,S)}<div class="cn-sh"><h3>Quem pode conversar</h3></div>${cnAccess(a,c,0,ed)}${how}${adv}</div><aside class="cn-ptp cn-card" aria-label="Prévia da página"><div class="cn-vr">${cnPreview(a,c,S)}</div></aside></div>`}

/* ---------- Bolha no site ---------- */
function cnShop(S,cel){return `<div class="cn-shop"><div class="nav"><b>${esc(S.n)}</b>${cel?`<span class="mn" aria-hidden="true"><i></i><i></i></span>`:S.nav.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="hero"><div><h4>${esc(S.h)}</h4><p>${esc(S.s)}</p><span class="cta">${esc(S.cta)}</span></div><div class="pic" aria-hidden="true">${ic(S.items[0][0])}</div></div><div class="cards">${S.items.map(([i,t,v])=>`<div><span class="th">${ic(i,'s')}</span><b>${esc(t)}</b><span>${esc(v)}</span></div>`).join('')}</div></div>`}
function cnBub(a,c,S,mode){const b=c.b,fg=cnInk(b.color),open=mode==='test',cls=`cn-wb m-${b.model} ${b.side==='l'?'l':''} ${open?'open':''}`;const sty=`--bc:${b.color};--bf:${fg}`;
 const msg=`<span class="msg" data-cn-live="msg">${esc(b.msg)}</span>`;
 const drag=mode==='edit'?` data-cn-drag tabindex="-1"`:'';
 if(open)return `<div class="${cls}" style="${sty}"><span class="fab" aria-hidden="true">${ic('x')}</span></div>`;
 if(b.model==='icone')return `<div class="${cls}" style="${sty}"${drag}>${msg}<span class="fab ic">${ic('message-circle')}</span></div>`;
 if(b.model==='pilula')return `<div class="${cls}" style="${sty}"${drag}><span class="pill">${cnAv(a,34)}<span data-cn-live="msg">${esc(b.msg)}</span></span></div>`;
 if(b.model==='janela')return `<div class="${cls}" style="${sty}"${drag}><span class="mini"><span class="mh">${cnAv(a,22)}<b>${esc(a.name)}</b><i></i></span><span class="mm" data-cn-live="msg">${esc(b.msg)}</span><span class="mi">Escreva aqui</span></span><span class="fab">${cnAv(a,52)}</span></div>`;
 return `<div class="${cls}" style="${sty}"${drag}>${msg}<span class="fab">${cnAv(a,56)}</span></div>`}
function cnStage(a,c,S,mode){const b=c.b,cel=b.dev==='cel';
 const win=mode==='test'?`<div class="cn-win ${b.side==='l'?'l':''}">${cnChat(a,c,S,{kind:'win',live:1,w:'b'})}</div>`:'';
 return `<div class="cn-stage"><div class="cn-stbar"><div class="cn-seg" role="group" aria-label="Ver a prévia no"><button data-act="cn-dev" data-v="pc" aria-pressed="${!cel}">${ic('monitor','s')}Computador</button><button data-act="cn-dev" data-v="cel" aria-pressed="${cel}">${ic('smartphone','s')}Celular</button></div><span class="sp"></span>${mode==='edit'?`<span class="cn-read"><span>Tamanho<b>${b.model==='icone'?56:b.model==='pilula'?50:b.model==='janela'?52:60} px</b></span><span>Contraste<b id="cn-ratio">${cnRatioTxt(b.color)}</b></span></span>`:`<span class="cn-hint">${ic('eye','s')}Converse como cliente. Nada vai para o site.</span>`}</div>
  <div class="cn-sitewrap ${cel?'cel':''}"><div class="cn-site ${mode}" aria-label="Prévia do site ${esc(S.d)}">${mode==='edit'?`<span class="cn-ghost l" aria-hidden="true"></span><span class="cn-ghost r" aria-hidden="true"></span><span class="cn-tip ${b.side==='l'?'r':'l'}" aria-hidden="true">${ic(b.side==='l'?'arrow-right':'arrow-left','s')}Arraste a bolha para cá</span><span class="cn-drop" aria-hidden="true">${ic('move','s')}Solte deste lado</span>`:''}${cnShop(S,cel)}${win}${cnBub(a,c,S,mode)}</div></div>
  </div>`}
function cnMini(a,k){a=(!a.photo&&a.name&&PHOTOS[a.name])?Object.assign({},a,{photo:PHOTOS[a.name]}):a;const ph=a.photo?`<img src="${a.photo}" alt="">`:`<span class="ini">${esc(initials(a.name))}</span>`;
 const m={foto:`<span class="mb">Posso ajudar?</span><span class="mf">${ph}</span>`,icone:`<span class="mf ic">${ic('message-circle','s')}</span>`,pilula:`<span class="mp">${ph}<span>Fale com ${art(a)} ${esc(a.name)}</span></span>`,janela:`<span class="mw"><i></i><i></i><i></i></span>`}[k];
 return `<span class="cn-mini" aria-hidden="true"><i class="l1"></i><i class="l2"></i><i class="l3"></i>${m}</span>`}
function cnBEdit(a,c,S,ed){const b=c.b,wa=a.b.onde.canais.find(z=>z.id==='wa'),waOk=!!(wa&&wa.ok),dis=ed?'':'disabled';
 return `<div class="cn-lp">
  <div class="cn-f"><span class="lbl">Modelo</span><div class="cn-models" role="radiogroup" aria-label="Modelo da bolha">${CN_MOD.map(([k,l,s])=>`<button role="radio" aria-checked="${b.model===k}" data-act="cn-model" data-v="${k}" ${dis}>${cnMini(a,k)}<b>${l}</b><span>${s}</span></button>`).join('')}</div></div>
  <div class="cn-f"><label for="cn-msg">${b.model==='pilula'?'Texto da pílula':b.model==='janela'?'Primeira frase da janela':'Mensagem do balão'} <em id="cn-mcount">${b.msg.length}/40</em></label><input class="inp" id="cn-msg" value="${esc(b.msg)}" maxlength="40" data-act-input="cn-msg" autocomplete="off" ${dis}></div>
  <div class="cn-f"><span class="lbl">Lado da tela <em>ou arraste na prévia</em></span><div class="cn-lr" role="group" aria-label="Lado da tela"><button data-act="cn-side" data-v="l" aria-pressed="${b.side==='l'}" ${dis}><span class="pv l" aria-hidden="true"><i></i></span>Esquerda</button><button data-act="cn-side" data-v="r" aria-pressed="${b.side!=='l'}" ${dis}><span class="pv" aria-hidden="true"><i></i></span>Direita</button></div></div>
  <div class="cn-f"><span class="lbl">Cor</span><div class="cn-sws" role="radiogroup" aria-label="Cor da bolha">${CN_BCOL.map(([h,l])=>`<button role="radio" aria-checked="${b.color===h}" aria-label="Cor ${l.toLowerCase()}" data-tip="${l}" data-act="cn-color" data-v="${h}" style="--c:${h}" ${dis}></button>`).join('')}</div></div>
  <div class="cn-rows">
   <div class="cn-row"><span class="oi">${ic('repeat','s')}</span><div class="tx"><b>Deixar trocar de IAgente do time</b><span>O cliente escolhe com quem falar.</span></div><label class="cn-sw"><span class="sr">Deixar trocar de IAgente do time</span><input type="checkbox" role="switch" data-act-change="cn-swap" ${b.swap?'checked':''} ${dis}><span class="tr" aria-hidden="true"></span></label></div>
   <div class="cn-row"><span class="oi">${brand('whatsapp',20,1)}</span><div class="tx"><b>Levar para o WhatsApp</b><span>${waOk?`Mostra um botão para continuar no ${esc(wa.num||'WhatsApp')}.`:`Conecte o WhatsApp antes. <button class="cn-lnk" data-act="cn-tab" data-k="wa">Conectar</button>`}</span></div><label class="cn-sw"><span class="sr">Levar para o WhatsApp</span><input type="checkbox" role="switch" data-act-change="cn-wa" ${b.wa&&waOk?'checked':''} ${waOk&&ed?'':'disabled'}><span class="tr" aria-hidden="true"></span></label></div>
   <div class="cn-row col"><div class="cn-rh"><span class="oi">${ic('layout-template','s')}</span><div class="tx"><b>Em que páginas aparece</b></div></div><div class="cn-seg full" role="group" aria-label="Em que páginas aparece"><button data-act="cn-pages" data-v="todas" aria-pressed="${b.pages==='todas'}" ${dis}>Todas as páginas</button><button data-act="cn-pages" data-v="enc" aria-pressed="${b.pages!=='todas'}" ${dis}>Só em ${esc(S.nav[1])}</button></div></div>
   ${b1BWin(a,c,ed)}
  </div></div>`}
function cnBTest(a,c,S){return `<div class="cn-lp"><div class="cn-f"><span class="lbl">O que testar</span><p class="cn-sub">Toque num teste ou escreva na janela, como um cliente faria.</p></div><div class="cn-tests">${S.tests.map(([i,b,t])=>`<button data-act="cn-say" data-w="b" data-t="${esc(t)}"><span class="oi">${ic(i,'s')}</span><span class="ot"><b>${b}</b><span>“${esc(t)}”</span></span>${ic('arrow-up','s')}</button>`).join('')}</div>
  ${c.b.chat.length?`<button class="btn g sm cn-reset" data-act="cn-breset">${ic('rotate-ccw','s')}Recomeçar a conversa</button>`:''}<p class="cn-note">${ic('info','s')}As conversas de teste não contam nos números nem vão para Conversas.</p></div>`}
function cnBInstall(a,c,S){const b=c.b,P=CN_PLAT.find(z=>z[0]===b.plat)||CN_PLAT[0];
 const chk=b.chk===1?`<div class="cn-chk run" role="status">${ic('loader-circle','s')}<span>Procurando a bolha em <b>${esc(S.d)}</b>…</span></div>`:b.chk===2?`<div class="cn-chk ok" role="status">${ic('circle-check','s')}<span>Encontramos a bolha em <b>${esc(S.d)}</b> agora há pouco. Está funcionando.</span></div>`:'';
 return `<div class="cn-card cn-inst"><div class="cn-ih"><h3>Onde fica o seu site?</h3><p class="cn-sub">Escolha e siga os passos. Leva uns 2 minutos, e só precisa fazer uma vez.</p></div>
  <div class="cn-plats" role="radiogroup" aria-label="Plataforma do site">${CN_PLAT.map(([k,l,m])=>`<button role="radio" aria-checked="${b.plat===k}" data-act="cn-plat" data-v="${k}"><span class="mk" aria-hidden="true">${m?esc(m):ic('globe','s')}</span><b>${l}</b><span class="rad" aria-hidden="true"></span></button>`).join('')}</div>
  <div class="cn-igrid"><ol class="cn-isteps">${P[3].map((t,i)=>`<li><b>${i+1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
  <div class="cn-codebox"><div class="cn-codeh"><span>Código para colar</span><span class="sp"></span><span class="cn-k">1 linha · não muda quando você troca a aparência</span></div><code class="cn-code">&lt;script src="https://os.headoffice.ai/bolha.js" data-iagente="${esc(c.p.slug)}" async&gt;&lt;/script&gt;</code></div></div>
  <div class="cn-acts"><button class="btn p" data-act="cn-copy" data-k="bolha">${ic('copy','s')}<span>Copiar código</span></button><button class="btn s" data-act="cn-copy" data-k="instr">${ic('send','s')}<span>Copiar instruções para quem cuida do site</span></button><span class="sp"></span><button class="btn s" data-act="cn-check" ${b.chk===1?'disabled':''}>${ic('check-check','s')}<span>Conferir instalação</span></button></div>${chk}
  <p class="cn-note">${ic('info','s')}Mudou a cor, o texto ou o lado? O site atualiza sozinho. Não precisa colar de novo.</p></div>`}
function cnBolha(a,c,S,ed){const b=c.b,s=b.step;
 const head=`<div class="cn-card cn-bh"><b class="t">Chat do site</b><ol class="cn-steps" aria-label="Passos">${['Aparência','Testar','Instalar'].map((l,i)=>`<li><button data-act="cn-bstep" data-v="${i}" class="${i===s?'on':i<s?'ok':''}" aria-current="${i===s?'step':'false'}"><b>${i<s?ic('check','s'):i+1}</b><span>${l}</span></button></li>`).join('<li class="ln" aria-hidden="true"></li>')}</ol><span class="sp"></span>${b.installed?`<span class="cn-st"><i></i>Ativa em ${esc(S.d)}</span>`:`<span class="cn-st off"><i></i>Ainda não está no site</span>`}${s<2?`<button class="btn p" data-act="cn-bstep" data-v="${s+1}"><span class="full">${s?'Próximo: instalar':'Próximo: testar'}</span><span class="short">${s?'Instalar':'Testar'}</span>${ic('arrow-right','s')}</button>`:''}</div>`;
 if(s===2)return head+cnBInstall(a,c,S);
 return `${head}<div class="cn-card cn-ed ${s?'test':''}">${s?cnBTest(a,c,S):cnBEdit(a,c,S,ed)}${cnStage(a,c,S,s?'test':'edit')}</div>`}

/* ---------- outros canais ---------- */
function cnOther(a,c,o,x,ed){const k=c.tab;
 if(window.AGD&&k==='tel')return AGD.telefone(a,ed);
 if(k==='apps')return window.AGD?AGD.apps(a,ed):cnApps(a,x,o,ed);
 const M={wa:['whatsapp','WhatsApp','wa',['Responde no número da loja, dia e noite.','Manda fotos do cardápio e confirma encomendas.','Passa para uma pessoa quando o cliente pedir.']],mail:['gmail','E-mail','mail',['Lê os e-mails que chegam e responde em minutos.','Separa o que é pedido, dúvida ou reclamação.','Você aprova as respostas antes, se quiser.']],tel:['','Telefone','tel',['Atende ligações com a voz escolhida em Voz.','Anota o recado quando a loja está fechada.','Transfere para uma pessoa quando precisa.']],tg:['telegram','Telegram','',['Responde no canal ou no grupo da loja.','Mesmas regras e respostas prontas do WhatsApp.']],slack:['slack','Slack','',['Responde a equipe dentro do Slack.','Bom para dúvidas internas e relatórios.']],meet:['googlemeet','Reuniões','',['Entra em chamadas do Google Meet para anotar.','Manda o resumo e as tarefas depois.']]}[k];
 const ch=a.b.onde.canais.find(z=>z.id===M[2]),ok=CNAP[k]?cnTabOn(a,c,k):!!(ch&&ch.ok);
 return `<div class="cn-card cn-oc"><div class="cn-och">${M[0]?brand(M[0],48):`<span class="oi big">${ic('phone')}</span>`}<div><h3>${M[1]}</h3><p class="cn-sub">${ok?(k==='wa'&&window.AGX?AGX.wa.sub(a,ch):ch.num?`Conectado ao ${esc(ch.num)}`:'Conectado'):`${art(a).toUpperCase()} ${esc(a.name)} ainda não atende por aqui.`}</p></div><span class="sp"></span>${ok?`<span class="badge b-noar">${ic('check','s')}Conectado</span>`:ed?'':lockBtn('Conectar',LOCK_EDIT,'s')}</div>
  ${ok?`${k==='wa'&&window.AGX?AGX.wa.linha(a,ch,ed):''}<ul class="cn-what">${M[3].map(t=>`<li>${ic('check','s')}<span>${esc(t)}</span></li>`).join('')}</ul>${k==='mail'&&window.emCanal?emCanal(a,ed):''}`:`<div class="cn-offv"><div class="cn-offart">${cnArt(a,k,cnSite())}</div><div class="cn-offt"><b>Como fica para o cliente</b><ul class="cn-what">${M[3].map(t=>`<li>${ic('check','s')}<span>${esc(t)}</span></li>`).join('')}</ul>${ed?`<button class="btn p" data-act="${M[2]?'ag-connect':'cnx-novo'}" data-id="${a.id}" data-c="${M[2]}" data-app="${CNAP[k]||''}" data-para="${a.id}">${ic('plug','s')}Conectar ${M[1]}</button>`:''}</div></div>`}</div>`}


/* 3.25b · Entrada de Canais (revisão de 28/12): antes da configuração, botões grandes com a IMAGEM do canal final,
   como o cliente vê, e não a tela de configuração. Clica e entra; "Canais" volta. O título fica com o nome do canal
   (Portal continua Portal) e uma frase explica o que é. Refs: Intercom Omnichannel (conversa na cara de cada app),
   Shopify Sales channels (agrupar por onde o cliente está, logo oficial), Zapier (catálogo de apps). estudo/grupo-a.md */
/* 3.25.2 · Apps e MCP, a tela mais visual de Canais (revisão de 27/12).
   Cada app é um cartão com a logo grande, o que o IAgente faz com ele e quanto usou hoje. App caído fica vermelho, com o conserto ali mesmo.
   Refs: Zapier (apps com logo e o que cada um faz), Shopify Canais de venda (estado de cada canal no cartão), Linear Integrações (grade de logos para adicionar). */
const APPI={'Google Agenda':{b:'googlecalendar',faz:['Vê os horários livres','Marca horários'],u:12,fail:'Sem ele, ninguém marca horário pelo chat'},'CRM do escritório':{faz:['Lê leads e vendas','Registra contatos novos'],u:0,fail:'Sem ele, o relatório de leads de segunda não sai'},'Sistema de pedidos da loja':{faz:['Consulta pedidos','Muda o status do pedido'],u:31,fail:'Sem ele, ninguém consulta pedidos pelo chat'}};
function cnApps(a,x,o,ed){
 const nm=esc(a.name),A=art(a),L=[...x.integ.map(g=>({...g,t:'app'})),...o.mcp.map(m=>({n:m.n,u:m.u,ok:m.ok!==false,t:'mcp'}))];
 const on=L.filter(g=>g.ok),tot=on.reduce((s,g)=>s+((APPI[g.n]||{}).u||0),0),off=L.filter(g=>!g.ok);
 const bars=u=>`<span class="cap-sp" aria-hidden="true">${[3,5,2,6,4,7,5,8,6,9].map((v,i)=>`<i style="height:${u?Math.max(4,Math.round(v*2.4)):3}px"></i>`).join('')}</span>`;
 const logo=g=>{const b=(APPI[g.n]||{}).b;return b?brand(b,44):`<span class="cap-lg">${ic(g.t==='mcp'?'server':g.i||'plug')}</span>`};
 const tile=(g,i)=>{const f=(APPI[g.n]||{}).faz||['Consulta dados','Registra o que acontece'],u=(APPI[g.n]||{}).u||0;
  return `<article class="cap ${g.ok?'on':'off'}"><div class="cap-h">${logo(g)}<div class="cap-t"><b>${esc(g.n)}</b>${g.ok?`<span class="cap-st ok">${ic('check','s')}Conectado${g.t==='mcp'?` · MCP`:''}</span>`:`<span class="cap-st bad">${ic('triangle-alert','s')}Desconectado</span>`}</div></div>
   <ul class="cap-faz">${f.map(z=>`<li>${ic('arrow-right','s')}${z}</li>`).join('')}</ul>
   <div class="cap-f">${g.ok?`${bars(u)}<span class="cap-u"><b class="num">${u}</b> ${u===1?'uso':'usos'} hoje</span>`:`<span class="cap-why">${(APPI[g.n]||{}).fail||'Sem ele, parte do trabalho para'}</span>`}
   ${!g.ok&&ed?`<button class="btn p sm" data-act="cn-appfix" data-id="${a.id}" data-n="${esc(g.n)}">${ic('refresh-cw','s')}Reconectar</button>`:''}</div></article>`};
 const pop=['googlecalendar','hubspot','slack','gmail','whatsapp','meta'];
 return `<div class="cn-card cn-oc cap-wrap"><div class="cn-och"><span class="oi big">${ic('plug')}</span><div><h3>Apps e servidores MCP</h3><p class="cn-sub">Sistemas que ${A} ${nm} usa para consultar e registrar coisas durante a conversa.</p></div></div>
  <div class="cap-sum"><div><b class="num">${on.length}</b><span>${on.length===1?'app ligado':'apps ligados'}</span></div><div><b class="num">${tot}</b><span>usos hoje</span></div><div class="${off.length?'bad':''}"><b class="num">${off.length}</b><span>para resolver</span></div></div>
  <div class="cap-grid">${[...off,...on].map(tile).join('')}
   <article class="cap add"><div class="cap-logos" aria-hidden="true">${pop.map(b=>brand(b,30)).join('')}</div><b>Conectar outro app</b><span>Mais de 40 apps prontos em Conexões, ou um servidor MCP seu.</span><div class="cap-add-a"><a class="btn s sm" href="#conexoes">${ic('plug','s')}Ver em Conexões</a>${ed?`<button class="btn g sm" data-act="ag-addtec" data-id="${a.id}">${ic('plus','s')}MCP próprio</button>`:''}</div></article>
  </div>
  <div class="cn-rows cap-exp"><div class="cn-row"><span class="oi">${ic('download','s')}</span><div class="tx"><b>Exportar conversas</b><span>Planilha com todas as conversas deste IAgente.</span></div><button class="btn g sm" data-act="cv-export">Exportar</button></div></div></div>`;
}
const TXCN={tit:a=>`Canais ${do_(a)} ${a.name}`,sub:a=>`Escolha onde ${art(a)} ${a.name} atende. Cada cartão mostra o que o cliente vê.`,
 grupos:{cli:'Onde seus clientes conversam',eq:'Onde sua equipe usa',fer:'Ferramentas que usa'},
 on:'Ligado',off:'Desligado',ligar:'Conectar',abrir:'Abrir',hoje:n=>`${n} conversas hoje`,voltar:'Canais',
 c:{portal:['Portal','Uma página só para conversar. O cliente abre o link ou o QR e fala, sem baixar nada.'],
  bolha:['Chat do site','Um balão no canto do seu site. O cliente clica e conversa ali mesmo.'],
  wa:['WhatsApp','Responde no seu número, com fotos, áudios e confirmação.'],
  mail:['E-mail','Lê os e-mails que chegam e responde em minutos, do seu endereço.'],
  tel:['Telefone','Atende ligações com a voz que você escolheu e anota recados.'],
  slack:['Slack','Responde a equipe no canal e avisa quando algo precisa de alguém.'],
  tg:['Telegram','Atende no grupo ou no canal da equipe no Telegram.'],
  meet:['Reuniões','Entra na chamada, anota tudo e manda o resumo depois.'],
  apps:['Apps e MCP','Usa a agenda, o CRM e outros apps para resolver sozinho.']},
 loja:['Quer outro IAgente para outro canal?','Na Loja há IAgentes prontos para vendas, agenda e cobrança.','Ver a Loja']};
function cnArt(a,k,S){const n=esc(a.name),av=s=>cnAv(a,s),AR=Object.assign({portal:['Oi! Quer ver o cardápio de hoje?','Quero sim','Aqui está 🍰'],wa:['Vocês fazem bolo para sábado?','Fazemos! Para quantas pessoas? ✓✓','Umas 30'],mail:['Juliana','Orçamento de festa','Pedro','Horário de sábado','Ana','Encomenda 1043'],slack:['Alguém viu o pedido 1043?','Saiu às 10h, chega às 14h.'],tg:['Tem pão de queijo hoje?','Tem! Sai do forno às 16h.'],apps:['Tem horário amanhã?','Tenho às 10h e às 15h. Reservo?']},window.GENTE&&GENTE.de(a).arte||{});
 const M={
 portal:`<div class="cna-ph"><div class="cna-pt"><span class="u">os.headoffice.ai</span></div><div class="cna-hd">${av(18)}<b>${n}</b></div><i class="b in">${AR.portal[0]}</i><i class="b out">${AR.portal[1]}</i><i class="b in">${AR.portal[2]}</i><span class="cna-in">Mensagem</span></div>`,
 bolha:`<div class="cna-site"><div class="bar"><i></i><i></i><i></i><span>${esc(S.d)}</span></div><div class="pg"><i style="width:62%"></i><i style="width:84%"></i><i style="width:46%"></i><i class="bt"></i></div><div class="cna-pp">Posso ajudar?</div><span class="cna-dt">${av(30)}</span></div>`,
 wa:`<div class="cna-wa"><div class="hd">${av(18)}<b>${esc(S.n)}</b><span>online</span></div><i class="b in">${AR.wa[0]}</i><i class="b out">${AR.wa[1]}</i><i class="b in">${AR.wa[2]}</i></div>`,
 mail:`<div class="cna-mail"><div class="r"><b>${AR.mail[0]}</b><span>${AR.mail[1]}</span></div><div class="r on"><b>${n}</b><span>Re: ${AR.mail[1]}</span></div><div class="r"><b>${AR.mail[2]}</b><span>${AR.mail[3]}</span></div><div class="r"><b>${AR.mail[4]}</b><span>${AR.mail[5]}</span></div></div>`,
 tel:`<div class="cna-tel"><span class="av">${av(46)}</span><b>${n}</b><span class="t">em ligação · 00:42</span><div class="w">${Array.from({length:14},(_,i)=>`<i style="height:${4+((i*7)%11)*1.4}px"></i>`).join('')}</div><span class="end">${ic('phone','s')}</span></div>`,
 slack:`<div class="cna-sl"><div class="sb"><i></i><i></i><i></i></div><div class="mn"><b># atendimento</b><div class="m"><span class="a">P</span><span><b>Paula</b> ${AR.slack[0]}</span></div><div class="m">${av(18)}<span><b>${n} <em>app</em></b> ${AR.slack[1]}</span></div></div></div>`,
 tg:`<div class="cna-tg"><div class="hd">${brand('telegram',16,true)}<b>Grupo da equipe</b></div><i class="b in">${AR.tg[0]}</i><i class="b out">${AR.tg[1]}</i></div>`,
 meet:`<div class="cna-meet"><span class="t"><i>JS</i></span><span class="t"><i>MC</i></span><span class="t me">${av(30)}<em>${n} anotando</em></span><span class="t"><i>AL</i></span></div>`,
 apps:`<div class="cna-apps"><i class="b out">${AR.apps[0]}</i><i class="b in"><span class="ap">${AR.apn?ic('database','s'):brand('googlecalendar',12,true)} ${AR.apn||'Agenda'}</span>${AR.apps[1]}</i><div class="lg">${brand('googlecalendar',22)}${brand('gmail',22)}${brand('hubspot',22)}${brand('slack',22)}</div></div>`};
 return `<div class="cna k-${k}" aria-hidden="true">${M[k]||''}</div>`}
function cnHome(a,c,S,ed){const h=[...a.id].reduce((x,ch)=>x+ch.charCodeAt(0),0);
 const card=(k,i)=>{const on=cnTabOn(a,c,k),[t,f]=TXCN.c[k],lg={wa:'whatsapp',mail:'gmail',slack:'slack',tg:'telegram',meet:'googlemeet'}[k];
  return `<button class="cnh-card ${on?'on':''}" data-act="cn-tab" data-k="${k}" aria-label="${esc(t)}. ${esc(f)} ${on?TXCN.on:TXCN.off}">${cnArt(a,k,S)}
   <span class="cnh-tx"><span class="cnh-t">${lg?brand(lg,20):`<span class="cnh-ic">${ic({portal:'qr-code',bolha:'message-circle',tel:'phone',apps:'blocks'}[k]||'circle','s')}</span>`}<b>${esc(t)}</b></span><span class="cnh-f">${esc(f)}</span>
   <span class="cnh-st">${on&&k==='apps'&&X(a).integ.some(g=>!g.ok)?`<i class="d bad"></i>${X(a).integ.filter(g=>!g.ok).length} para resolver`:on?`<i class="d on"></i>${k==='apps'||k==='meet'||a.status!=='noar'||agFresh(a)?TXCN.on:TXCN.hoje(2+(h+i*5)%17)}`:`<i class="d"></i>${TXCN.off}<span class="cnh-go">${TXCN.ligar}${ic('arrow-right','s')}</span>`}</span></span></button>`};
 const grp=(g,ks,cls='')=>`<section class="cnh-g ${cls}"><h3>${TXCN.grupos[g]}</h3><div class="cnh-grid">${ks.map(card).join('')}</div></section>`;
 const lf=['bento','rita','gui'].map(id=>AG(id)).filter(Boolean);
 return `<div class="cnh">
  <header class="cnh-h"><div><h2>${esc(TXCN.tit(a))}</h2><p>${esc(TXCN.sub(a))}</p></div></header>
  ${grp('cli',['portal','bolha','wa','mail','tel'])}${grp('eq',['slack','tg','meet'])}${grp('fer',['apps'],'cnh-one')}
  <a class="cnh-loja" href="#loja-iagentes"><span class="fc">${lf.map(x=>face(x,34)).join('')}</span><span class="tx"><b>${TXCN.loja[0]}</b><span>${TXCN.loja[1]}</span></span><span class="btn s sm">${TXCN.loja[2]}${ic('arrow-right','s')}</span></a></div>`}

function cnSection(a,o,x,ed){const c=CN(a),S=cnSite();
 if(c.tab==='home'){const enter2=cnLast!==a.id+':home';cnLast=a.id+':home';return `<section class="cn cn-home" id="b-onde" data-tab="home"><div class="cn-body${enter2?' cn-enter':''}">${cnHome(a,c,S,ed)}</div></section>`}
 const key=a.id+':'+c.tab+':'+(c.tab==='portal'?(c.p.first?'w'+c.p.step:'v'):c.tab==='bolha'?c.b.step:'');const enter=key!==cnLast;cnLast=key;if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>document.querySelectorAll('.cnc-body[id]').forEach(e=>{e.scrollTop=e.scrollHeight}));
 const tabs=`<div class="cn-chw"><button class="cn-back" data-act="cn-tab" data-k="home">${ic('arrow-left','s')}${TXCN.voltar}</button><nav class="cn-chans" aria-label="Canais ${do_(a)} ${esc(a.name)}">${CNT.map(([k,l])=>`<button data-act="cn-tab" data-k="${k}" aria-current="${c.tab===k?'page':'false'}"><i class="d ${cnTabOn(a,c,k)?'on':''}" aria-hidden="true"></i>${l}</button>`).join('')}</nav></div>`;
 const body=c.tab==='portal'?(c.p.first?cnWizard(a,c,S,ed):cnVitrine(a,c,S,ed)):c.tab==='bolha'?cnBolha(a,c,S,ed):cnOther(a,c,o,x,ed);
 return `<section class="cn" id="b-onde" data-tab="${c.tab}">${tabs}<div class="cn-body${enter?' cn-enter':''}">${body}</div></section>`}

/* ---------- camadas: abrir o portal, gavetas de espalhar e menu ---------- */
MODALS['cn-open']=m=>{const a=AG(m.id),c=CN(a),S=cnSite();m.t0=m.t0||Date.now();const first=Date.now()-m.t0<500;return {wide:true,t:`Prévia da página ${do_(a)} ${a.name}`,b:`<div class="cnp-shell ${first?'first':''}"><div class="cnp-bar"><span class="cnp-url">${ic('lock','s')}<span>os.headoffice.ai/<b>${esc(c.p.slug)}</b></span></span><span class="cnp-note">${ic('info','s')}<span class="lt">Prévia de teste. As mensagens daqui não vão para Conversas.</span><span class="st">Prévia de teste: nada vai para Conversas.</span></span></div><div class="cnp-stage">${cnChat(a,c,S,{kind:'portal',live:1,w:'p',unlocked:1})}</div></div>`}};
DRAWERS['cn-way']=d=>{const a=AG(d.id),c=CN(a),p=c.p,S=cnSite(),n=esc(a.name),url='https://os.headoffice.ai/'+esc(p.slug);
 if(d.w==='link')return {t:'Link e QR',icon:'qr-code',b:`<div class="cn-dr"><div class="cn-qrbig">${cnQr(196)}<b>Aponte a câmera para falar com ${art(a)} ${n}</b><span>${esc(S.n)}</span></div><p class="cn-sub">O QR baixa em 1024 px, com margem branca e a frase embaixo. Ele nunca vence: se você desligar o portal, quem escanear vê uma página de aviso.</p>${cnUrl(a,c,can('editar'))}<div class="cn-acts"><button class="btn p" data-act="cn-qr">${ic('download','s')}<span>Baixar QR</span></button><button class="btn s" data-act="cn-copy" data-k="link">${ic('copy','s')}<span>Copiar link</span></button></div></div>`};
 if(d.w==='site'){const SZ={P:[360,540],M:[480,720],G:[640,860]},[w,h]=SZ[p.emb];return {t:'No seu site',icon:'app-window',b:`<div class="cn-dr"><p class="cn-sub">Uma janela de conversa fixa dentro de uma página do seu site, como a de encomendas. Escolha o tamanho.</p><div class="cn-seg full" role="group" aria-label="Tamanho da janela">${Object.keys(SZ).map(k=>`<button data-act="cn-emb" data-v="${k}" aria-pressed="${p.emb===k}">${k} · ${SZ[k][0]} × ${SZ[k][1]}</button>`).join('')}</div>
  <div class="cn-mini-site sz-${p.emb}" aria-hidden="true"><div class="bar"><i></i><i></i><i></i><span>${esc(S.d)}/${cnSlug(S.nav[1])}</span></div><div class="pg"><div class="tx"><i style="width:80%"></i><i style="width:62%"></i><i style="width:70%"></i><i class="bt"></i></div><div class="emb"><span class="h">${cnAv(a,18)}${n}</span><span class="m">${esc(S.rhelp)}</span><span class="i"></span></div></div></div>
  <div class="cn-codebox"><div class="cn-codeh"><span>Código para colar na página</span></div><code class="cn-code">&lt;iframe src="${url.replace('os.headoffice.ai/','os.headoffice.ai/e/')}" width="${w}" height="${h}" style="border:0;border-radius:14px"&gt;&lt;/iframe&gt;</code></div>
  <div class="cn-acts"><button class="btn p" data-act="cn-copy" data-k="emb">${ic('copy','s')}<span>Copiar código</span></button></div><p class="cn-note">${ic('info','s')}<span>Funciona em WordPress, Wix, Shopify e qualquer página que aceite HTML. Quer o botão flutuante no canto? Use a <button class="cn-lnk" data-act="cn-tobolha">Bolha no site</button>.</span></p></div>`}}
 if(d.w==='btn')return {t:'Botões e links diretos',icon:'mouse-pointer-click',b:`<div class="cn-dr"><p class="cn-sub">Use em um botão que você já tem no site, no Instagram ou no cardápio digital.</p><div class="cn-rows">${[['message-circle','Abrir a conversa',url+'?abrir=1','btn-chat'],['phone-call','Ligar para '+(a.pron==='ela'?'a ':'o ')+a.name,url+'?ligar=1','btn-call'],['mouse-pointer-click','Transformar um botão do site','data-headoffice="abrir"','btn-trig']].map(([i,b,v,k])=>`<div class="cn-row"><span class="oi">${ic(i,'s')}</span><div class="tx"><b>${esc(b)}</b><code class="cn-code sm">${v}</code></div><button class="btn s sm" data-act="cn-copy" data-k="${k}">${ic('copy','s')}<span>Copiar</span></button></div>`).join('')}</div><p class="cn-note">${ic('info','s')}O terceiro é para quem cuida do site: qualquer botão com essa marca abre a conversa.</p></div>`};
 return {t:'Google e redes',icon:'share-2',b:`<div class="cn-dr"><p class="cn-sub">Como o link aparece quando alguém compartilha ou busca no Google.</p>
  <div class="cn-lpv" aria-hidden="true"><div class="cv" style="--acc:${cnSafeAcc(p.acc)}">${cnAv(a,56)}</div><div class="tx"><b data-cn-live="seoT">${esc(p.seoT)}</b><span data-cn-live="seoD">${esc(p.seoD)}</span><small>os.headoffice.ai</small></div></div>
  <div class="cn-f"><label for="cn-seoT">Título <em id="cn-seoTc">${p.seoT.length}/70</em></label><input class="inp" id="cn-seoT" value="${esc(p.seoT)}" maxlength="70" data-act-input="cn-seoT" autocomplete="off"></div>
  <div class="cn-f"><label for="cn-seoD">Descrição <em id="cn-seoDc">${p.seoD.length}/160</em></label><textarea class="inp" id="cn-seoD" rows="3" maxlength="160" data-act-input="cn-seoD">${esc(p.seoD)}</textarea></div>
  <div class="cn-row"><span class="oi">${ic('search','s')}</span><div class="tx"><b>Mostrar no Google</b><span>Desligado, só entra quem tem o link.</span></div><label class="cn-sw"><span class="sr">Mostrar no Google</span><input type="checkbox" role="switch" data-act-change="cn-google" ${p.google?'checked':''}><span class="tr" aria-hidden="true"></span></label></div></div>`}};
POPS['cn-pmore']=p=>{const a=AG(p.id);return a?`<button class="pi" data-act="cn-redo" data-id="${a.id}">${ic('rotate-ccw')}Refazer o roteiro do começo</button><button class="pi" data-act="cn-open" data-id="${a.id}">${ic('eye')}Ver como o cliente vê</button><button class="pi" data-act="cn-drawer" data-k="seo">${ic('share-2')}Google e redes</button>`:''};

/* ---------- retorno visível ---------- */
function cnCopyTxt(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{})}else{const e=document.createElement('textarea');e.value=t;document.body.appendChild(e);e.select();document.execCommand&&document.execCommand('copy');e.remove()}}catch(e){}}
function cnDone(el,txt,icn){if(!el||!el.isConnected)return;const sp=el.querySelector('.lb')||el.querySelector(':scope>span'),sv=el.querySelector(':scope>svg');if(!sp)return;if(!el.dataset.l0)el.dataset.l0=sp.textContent;clearTimeout(el._t);el.classList.add('cn-ok');sp.textContent=txt;if(sv)sv.outerHTML=ic(icn||'check','s');el._t=setTimeout(()=>{if(!el.isConnected)return;el.classList.remove('cn-ok');const s2=el.querySelector('.lb')||el.querySelector(':scope>span');if(s2)s2.textContent=el.dataset.l0},1800)}
function cnQrFile(a){const c=CN(a),S=cnSite();try{const cv=document.createElement('canvas');cv.width=1024;cv.height=1200;const g=cv.getContext&&cv.getContext('2d');if(!g)return false;g.fillStyle='#fff';g.fillRect(0,0,1024,1200);
 const tmp=document.createElement('div');tmp.innerHTML=cnQr(10);const rs=tmp.querySelectorAll('g rect');const u=(1024-160)/25;g.fillStyle='#0A0A0A';rs.forEach(r=>g.fillRect(80+(+r.getAttribute('x'))*u,80+(+r.getAttribute('y'))*u,u+.5,u+.5));
 g.font='600 44px Inter, sans-serif';g.textAlign='center';g.fillText(`Aponte a câmera para falar com ${art(a)} ${a.name}`,512,1040);g.font='400 32px Inter, sans-serif';g.fillStyle='#555';g.fillText(`${S.n} · os.headoffice.ai/${c.p.slug}`,512,1100);
 cv.toBlob&&cv.toBlob(bl=>{if(!bl)return;const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download=`qr-${c.p.slug}.png`;document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove()},400)},'image/png');return true}catch(e){return false}}
function cnScroll(w){const f=()=>{const e=document.getElementById('cnb-'+w);if(e&&!e.classList.contains('cnp-empty')){e.scrollTop=e.scrollHeight}};f();requestAnimationFrame(f)}
function cnReply(a,t){const S=cnSite(),K=cnPX();t=t.toLowerCase();if(K.card&&K.card[6]&&t===K.card[5].toLowerCase())return K.card[6];if(/endere[cç]o|chegar|onde (fica|voc[eê]s ficam)|estaciona/.test(t))return K.ra;if(K.rc&&/conv[eê]nio/.test(t))return K.rc;if(K.rd&&/datas?|livres?/.test(t))return K.rd;if(/pessoa|atendente|algu[eé]m|humano|recep|fot[oó]grafo|equipe/.test(t))return `Claro. Já chamei alguém ${S.da} ${S.n}, que responde aqui mesmo em poucos minutos.`;if(/domingo|s[aá]bado|hor[aá]rio|abre|aberto|fecha|que dias/.test(t))return S.rh;if(/pre[cç]o|quanto|valor|custa|card[aá]pio|pacotes?\b/.test(t))return S.rp;if(/encomend|reserv|pedido|marcar|consulta|ensaio|pacote|bolo/.test(t))return S.ro;if(/^(oi|ol[aá]|bom dia|boa tarde|boa noite)/.test(t))return `Oi! Sou ${art(a)} ${a.name}, ${S.da} ${S.n}. ${S.rhelp}`;return S.rx}
function cnSay(a,w,t){t=(t||'').trim();if(!t)return;const c=CN(a),L=w==='b'?c.b:c.p;if(L.typing)return;L.chat.push({u:1,t,at:Date.now()});L.typing=Date.now();render();cnScroll(w);
 setTimeout(()=>{L.typing=false;L.chat.push({u:0,t:cnReply(a,t),at:Date.now()});render();cnScroll(w);focusSoon('#cn-in-'+w)},cnRM()?250:1100)}
function cnSetSide(a,side,el){const c=CN(a);if(c.b.side===side&&!el)return;const old=c.b.side;c.b.side=side;a.saved=Date.now();
 const bub=el||document.querySelector('.cn-site [data-cn-drag]');
 if(bub){const r0=bub.getBoundingClientRect();bub.style.transition='none';bub.style.transform='';bub.classList.toggle('l',side==='l');const r1=bub.getBoundingClientRect();
  if(!cnRM()){bub.style.transform=`translate(${r0.left-r1.left}px,${r0.top-r1.top}px)`;void bub.offsetWidth;bub.style.transition='transform .46s cubic-bezier(.2,.8,.2,1)';bub.style.transform='';setTimeout(()=>{bub.style.transition=''},500)}else bub.style.transition=''}
 document.querySelectorAll('.cn-lr button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===side)));const tp=document.querySelector('.cn-site .cn-tip');if(tp){tp.className='cn-tip '+(side==='l'?'r':'l');tp.innerHTML=ic(side==='l'?'arrow-right':'arrow-left','s')+'Arraste a bolha para cá'}
 toast(`Bolha ${side==='l'?'à esquerda':'à direita'}. Salvo.`,()=>{cnSetSide(a,old)})}
let cnDrag=null;
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('[data-cn-drag]');if(!el||e.button>0||!can('editar'))return;const site=el.closest('.cn-site');if(!site)return;e.preventDefault();cnDrag={el,site,x0:e.clientX,y0:e.clientY,moved:false};try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('drag')});
document.addEventListener('pointermove',e=>{const d=cnDrag;if(!d)return;const dx=e.clientX-d.x0,dy=e.clientY-d.y0;if(!d.moved&&Math.abs(dx)+Math.abs(dy)>5){d.moved=true;d.site.classList.add('dragging')}if(!d.moved)return;d.el.style.transition='none';d.el.style.transform=`translate(${dx}px,${dy}px) scale(1.04)`;const sr=d.site.getBoundingClientRect(),left=e.clientX-sr.left<sr.width/2;d.site.classList.toggle('to-l',left);d.site.classList.toggle('to-r',!left)});
const cnUp=e=>{const d=cnDrag;if(!d)return;cnDrag=null;d.el.classList.remove('drag');d.site.classList.remove('dragging','to-l','to-r');if(!d.moved){d.el.style.transform='';d.el.style.transition='';return}const sr=d.site.getBoundingClientRect(),side=(e.clientX-sr.left)<sr.width/2?'l':'r';const a=cnA();if(a)cnSetSide(a,side,d.el)};
document.addEventListener('pointerup',cnUp);document.addEventListener('pointercancel',cnUp);
function cnPatch(k,v){document.querySelectorAll(`[data-cn-live="${k}"]`).forEach(e=>{e.textContent=v})}

Object.assign(A,{
 'cn-tab'(el){const a=cnA();if(!a)return;const c=CN(a);const from=c.tab;
 /* 3.28.1.2 · com tudo em sequência, trocar de canal deixa a fileira de canais exatamente onde estava: nada sobe nem desce */
 if(document.querySelector('#os-pane[data-sq]')){const n0=document.querySelector('.cn-chans');const y0=n0?n0.getBoundingClientRect().top:null;const sl0=n0?n0.scrollLeft:0;c.tab=el.dataset.k;st.pop=null;const pane=sqSc&&sqSc();const st0=pane?pane.scrollTop:0;
  const keep=()=>{const n1=document.querySelector('.cn-chans');if(!n1||y0==null||!pane)return;const d=n1.getBoundingClientRect().top-y0;if(Math.abs(d)>.5)pane.scrollTop+=d};
  if(pane)pane.style.overflowAnchor='none';render();const p2=sqSc&&sqSc();if(p2&&p2!==pane){}if(pane&&pane.isConnected&&Math.abs(pane.scrollTop-st0)>.5)pane.scrollTop=st0;keep();requestAnimationFrame(keep);
  const n2=document.querySelector('.cn-chans');if(n2){n2.scrollLeft=sl0;const cur=n2.querySelector('[aria-current=page]');if(cur){const r=n2.getBoundingClientRect(),q=cur.getBoundingClientRect();if(q.right>r.right-24)n2.scrollLeft+=q.right-r.right+40;else if(q.left<r.left+24)n2.scrollLeft-=r.left-q.left+40}}return}
const SCs=()=>[document.getElementById('os-pane'),document.querySelector('.frame'),document.scrollingElement].find(e=>e&&e.scrollHeight>e.clientHeight+2);if(from==='home'&&el.dataset.k!=='home'){const z=SCs();c.homeY=z?z.scrollTop:0}c.tab=el.dataset.k;st.pop=null;const nv=document.querySelector('.cn-chans'),sl=nv?nv.scrollLeft:0;render();if(from!=='home'&&c.tab==='home'&&c.homeY!=null){const z=SCs();if(z)z.scrollTop=c.homeY}else if((from==='home')!==(c.tab==='home')){/* 3.25.2: trocar entre a entrada e um canal abre a tela nova no começo da seção, sem mexer na rolagem dentro do mesmo canal */const sec=document.querySelector('.cn');const sc=[document.getElementById('os-pane'),document.querySelector('.frame'),document.scrollingElement].find(e=>e&&e.scrollHeight>e.clientHeight+2&&e.scrollTop>0);if(sec&&sc){const r=sec.getBoundingClientRect();let b=sc===document.scrollingElement?0:sc.getBoundingClientRect().top;document.querySelectorAll('.os-rail,.os-agh').forEach(e=>{const cs=getComputedStyle(e);if(cs.position==='sticky'||cs.position==='fixed'){const q=e.getBoundingClientRect();if(q.top<=b+4+q.height&&q.bottom>b)b=Math.max(b,q.bottom)}});const d=r.top-b-12;if(d<0)sc.scrollTop+=d}}const n2=document.querySelector('.cn-chans');if(n2){n2.scrollLeft=sl;const cur=n2.querySelector('[aria-current=page]');if(cur){const r=n2.getBoundingClientRect(),q=cur.getBoundingClientRect();if(q.right>r.right-24)n2.scrollLeft+=q.right-r.right+40;else if(q.left<r.left+24)n2.scrollLeft-=r.left-q.left+40}}},
 'cn-wstep'(el){const a=cnA(),c=CN(a),v=+el.dataset.v;if(c.p.step===0&&v>0&&!c.p.title.trim()){toast('Dê um título para a página.');focusSoon('#cn-title');return}if(c.p.step===1&&v>1&&c.p.access==='senha'&&!c.p.pass.trim()){toast('Escreva a senha que os clientes vão usar.');focusSoon('#cn-pass');return}c.p.edit=false;c.p.step=Math.max(0,Math.min(2,v));render()},
 'cn-wdone'(){const a=cnA(),c=CN(a);c.p.first=false;c.p.on=true;c.p.born=true;a.saved=Date.now();render();setTimeout(()=>{c.p.born=false},1600);toast(`A página ${do_(a)} ${a.name} está pronta. Copie o link ou baixe o QR.`,()=>{c.p.first=true;c.p.step=2;render()})},
 'cn-skip'(){const a=cnA(),c=CN(a);c.p.first=false;c.p.edit=false;render();toast('Roteiro pulado. Dá para refazer no menu da página.',()=>{c.p.first=true;render()})},
 'cn-redo'(el){const a=AG(el.dataset.id),c=CN(a);st.pop=null;c.p.first=true;c.p.step=0;c.p.edit=false;render()},
 'cn-acc'(el){const a=cnA(),c=CN(a),l=(CN_ACC.find(z=>z[0]===el.dataset.v)||[0,'Própria'])[1];c.p.acc=el.dataset.v;a.saved=Date.now();render();toast(`Cor de destaque: ${l}. Salvo.`)},
 'cn-access'(el){const a=cnA(),c=CN(a),v=el.dataset.v,old=c.p.access;if(v===old)return;c.p.access=v;a.saved=Date.now();render();if(v==='senha')focusSoon('#cn-pass');toast(v==='todos'?'Aberto a todo mundo. Salvo.':v==='senha'?'Agora pede senha. Escreva a senha abaixo.':`Aberto até ${cnDay(c.p.until)}. Salvo.`,()=>{c.p.access=old;render()})},
 'cn-until'(el){const a=cnA(),c=CN(a);c.p.until=+el.dataset.v;render();toast(`Aberto até ${cnDay(c.p.until)}. Salvo.`)},
 'cn-reply'(el){const a=cnA(),c=CN(a),v=el.dataset.v;if(c.p.reply===v)return;c.p.reply=v;c.p.prev='cel';render();toast(v==='audio'?'Responde com áudio primeiro, e o texto embaixo. Salvo.':'Responde com texto primeiro. Salvo.')},
 'cn-pprev'(el){const a=cnA(),c=CN(a);c.p.prev=el.dataset.v;render()},
 'cn-slug'(el){const a=cnA(),c=CN(a),p=c.p,v=el.dataset.v;
  if(v==='e'){p.edit=true;p.slugDraft=p.slug;render();focusSoon('#cn-slug',1);return}
  if(v==='0'){p.edit=false;p.slugDraft=null;render();return}
  const nv=cnSlug(document.getElementById('cn-slug')?.value||'');if(nv.length<3){const h=document.getElementById('cn-slughelp');if(h){h.classList.add('bad');h.textContent='Use pelo menos 3 letras ou números.'}focusSoon('#cn-slug');return}
  const old=p.slug;p.slug=nv;p.edit=false;p.slugDraft=null;X(a).pub='os.headoffice.ai/'+nv;a.saved=Date.now();render();toast(old===nv?'Endereço mantido.':'Endereço novo salvo. O antigo mostra um aviso com o novo.',old===nv?null:()=>{p.slug=old;X(a).pub='os.headoffice.ai/'+old;render()})},
 'cn-copy'(el){const a=cnA(),c=CN(a),S=cnSite(),url='https://os.headoffice.ai/'+c.p.slug,k=el.dataset.k;
  const T={link:[url,'Link copiado. É só colar no WhatsApp, no Instagram ou onde quiser.'],emb:[`<iframe src="https://os.headoffice.ai/e/${c.p.slug}" width="480" height="720" style="border:0;border-radius:14px"></iframe>`,'Código copiado. Cole na página do seu site.'],bolha:[`<script src="https://os.headoffice.ai/bolha.js" data-iagente="${c.p.slug}" async></script>`,'Código copiado. Cole antes de </body> no seu site.'],
   instr:[`Para colocar a bolha ${do_(a)} ${a.name} no site ${S.d}:\n1. Abra o código do site.\n2. Cole esta linha antes de </body>, em todas as páginas:\n<script src="https://os.headoffice.ai/bolha.js" data-iagente="${c.p.slug}" async></script>\n3. Salve e publique.`,'Instruções copiadas. Cole numa mensagem para quem cuida do site.'],
   'q-wa':[`Oi! Agora dá para falar com ${art(a)} ${a.name}, ${S.da} ${S.n}, a qualquer hora: ${url}`,'Mensagem para o WhatsApp copiada. É só colar e mandar.'],'q-ig':[`Encomendas e dúvidas com ${art(a)} ${a.name}: ${url}`,'Texto para a bio do Instagram copiado.'],'q-mail':[`Olá! Para tirar dúvidas ou fazer uma encomenda, fale com ${art(a)} ${a.name}, que atende ${S.da} ${S.n} a qualquer hora:\n${url}`,'Texto para e-mail copiado.'],
   'btn-chat':[url+'?abrir=1','Link de conversa copiado.'],'btn-call':[url+'?ligar=1','Link de ligação copiado.'],'btn-trig':['data-headoffice="abrir"','Marca do botão copiada.']}[k]||[url,'Copiado.'];
  cnCopyTxt(T[0]);cnDone(el,'Copiado');toast(T[1])},
 'cn-qr'(el){const a=cnA();cnQrFile(a);cnDone(el,'Baixado','download');toast(`QR baixado em 1024 px: qr-${CN(a).p.slug}.png`)},
 'cn-open'(el){st.pop=null;const a=AG(el.dataset.id)||cnA(),c=CN(a);if(!c.p.chat.length&&!c.p.typing){const S=cnSite();c.p.chat=cnPDemo(S)}openModal({k:'cn-open',id:a.id});cnScroll('p');if(!matchMedia('(pointer:coarse)').matches)focusSoon('#cn-in-p')},
 'cn-preset'(){const a=cnA(),c=CN(a);if(!c.p.chat.length&&!c.p.typing)return;const old=c.p.chat;c.p.chat=[];c.p.typing=false;render();toast('Conversa nova. Toque num atalho ou escreva.',()=>{c.p.chat=old;render();cnScroll('p')})},
 'cn-pattach'(el){el.classList.remove('cnp-tap');void el.offsetWidth;el.classList.add('cnp-tap');toast('Na página real, o cliente anexa uma foto ou um arquivo aqui.')},
 'cn-pmic'(el){el.classList.remove('cnp-tap');void el.offsetWidth;el.classList.add('cnp-tap');toast('Na página real, o cliente grava um áudio aqui e '+(art(cnA()))+' '+cnA().name+' responde.')},
 'cn-drawer'(el){const a=cnA();st.pop=null;openDrawer({k:'cn-way',id:a.id,w:el.dataset.k})},
 'cn-emb'(el){const a=cnA(),c=CN(a);c.p.emb=el.dataset.v;render()},
 'cn-tobolha'(){const a=cnA(),c=CN(a);st.drawer=null;c.tab='bolha';render()},
 'cn-adv'(){const a=cnA(),c=CN(a);c.p.adv=!c.p.adv;render()},
 'cn-siterm'(el){const a=cnA(),c=CN(a),i=+el.dataset.i,s=c.p.sites.splice(i,1)[0];render();toast(`${s} tirado dos sites autorizados.`,()=>{c.p.sites.splice(i,0,s);render()})},
 'cn-ver'(el){const a=cnA();a.saved=Date.now();render();toast('Versão restaurada como uma versão nova.')},
 'cn-bstep'(el){const a=cnA(),c=CN(a),v=+el.dataset.v;if(c.b.step===v)return;c.b.step=v;render();if(v===1){cnScroll('b');if(!matchMedia('(pointer:coarse)').matches)focusSoon('#cn-in-b')}},
 'cn-model'(el){const a=cnA(),c=CN(a),v=el.dataset.v;if(c.b.model===v)return;const old=c.b.model;c.b.model=v;a.saved=Date.now();render();const bub=document.querySelector('.cn-site .cn-wb');if(bub&&!cnRM()){bub.classList.add('cn-pop')}toast(`Modelo ${CN_MOD.find(z=>z[0]===v)[1]}. Salvo.`,()=>{c.b.model=old;render()})},
 'cn-side'(el){const a=cnA();cnSetSide(a,el.dataset.v)},
 'cn-color'(el){const a=cnA(),c=CN(a),v=el.dataset.v,l=CN_BCOL.find(z=>z[0]===v)[1];if(c.b.color===v)return;c.b.color=v;a.saved=Date.now();render();toast(`Cor ${l.toLowerCase()}. Contraste ${cnRatioTxt(v)}.`)},
 'cn-dev'(el){const a=cnA(),c=CN(a);c.b.dev=el.dataset.v;render();if(c.b.step===1)cnScroll('b')},
 'cn-pages'(el){const a=cnA(),c=CN(a);c.b.pages=el.dataset.v;render();toast(c.b.pages==='todas'?'Aparece em todas as páginas. Salvo.':`Aparece só em ${cnSite().nav[1]}. Salvo.`)},
 'cn-plat'(el){const a=cnA(),c=CN(a);c.b.plat=el.dataset.v;render()},
 'cn-check'(el){const a=cnA(),c=CN(a);c.b.chk=1;render();setTimeout(()=>{c.b.chk=2;c.b.installed=true;render();toast(`Bolha encontrada em ${cnSite().d}. Está funcionando.`)},cnRM()?300:1400)},
 'cn-say'(el){const a=cnA();cnSay(a,el.dataset.w,el.dataset.t)},
 'cn-breset'(){const a=cnA(),c=CN(a);c.b.chat=[];c.b.typing=false;render();toast('Conversa de teste apagada.')}
});
Object.assign(FORMS,{
 'cn-chat'(f){const a=cnA(),w=f.dataset.w,i=f.querySelector('input'),t=i.value.trim();if(!t){i.focus();return}i.value='';cnSay(a,w,t)},
 'cn-siteadd'(f){const a=cnA(),c=CN(a),i=f.querySelector('#cn-site'),v=i.value.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/\/.*$/,'');if(!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(v)){toast('Escreva só o endereço, como outrosite.com.br.');focusSoon('#cn-site');return}if(c.p.sites.includes(v)){toast(`${v} já está na lista.`);return}c.p.sites.push(v);render();toast(`${v} autorizado.`);focusSoon('#cn-site')}
});
Object.assign(CHANGES,{
 'cn-on'(el){const a=cnA(),c=CN(a),on=el.checked;c.p.on=on;a.saved=Date.now();const t=el.closest('.cn-sw')?.querySelector('.tx');if(t)t.textContent=on?'Ligada':'Desligada';setTimeout(render,cnRM()?0:260);toast(on?`Página ${do_(a)} ${a.name} ligada.`:'Página desligada. Quem abrir o link vê “atendimento fechado”. Nada foi apagado.',()=>{c.p.on=!on;render()})},
 'cn-ident'(el){const a=cnA(),c=CN(a);c.p.ident=el.checked;toast(el.checked?'Identidade do visitante ligada. Salvo.':'Identidade do visitante desligada. Salvo.')},
 'cn-google'(el){const a=cnA(),c=CN(a);c.p.google=el.checked;toast(el.checked?'A página pode aparecer no Google. Salvo.':'Fora do Google. Só entra quem tem o link.')},
 'cn-swap'(el){const a=cnA(),c=CN(a);c.b.swap=el.checked;toast(el.checked?'O cliente pode trocar de IAgente. Salvo.':'Sem troca de IAgente. Salvo.')},
 'cn-wa'(el){const a=cnA(),c=CN(a);c.b.wa=el.checked;toast(el.checked?'Botão do WhatsApp ligado. Salvo.':'Botão do WhatsApp desligado. Salvo.')}
});
Object.assign(INPUTS,{
 'cn-title'(el){const a=cnA(),c=CN(a);c.p.title=el.value;cnPatch('title',el.value||' ');const k=document.getElementById('cn-tcount');if(k)k.textContent=el.value.length+'/70'},
 'cn-msg'(el){const a=cnA(),c=CN(a);c.b.msg=el.value;cnPatch('msg',el.value||' ');const k=document.getElementById('cn-mcount');if(k)k.textContent=el.value.length+'/40'},
 'cn-pass'(el){const a=cnA(),c=CN(a);c.p.pass=el.value.trim();const h=el.parentNode.querySelector('.cn-help');if(h)h.textContent=c.p.pass?`${c.p.pass.length} letras`:'Escreva a senha que você vai passar aos clientes'},
 'cn-slug'(el){const a=cnA(),c=CN(a),v=cnSlug(el.value);c.p.slugDraft=el.value;const h=document.getElementById('cn-slughelp');if(h){h.classList.remove('bad');h.textContent=v&&v!==el.value?`Vai ficar assim: os.headoffice.ai/${v}`:'Só letras minúsculas, números e hífen. Quem já tem o QR impresso cai numa página que mostra o endereço novo.'}},
 'cn-seoT'(el){const a=cnA(),c=CN(a);c.p.seoT=el.value;cnPatch('seoT',el.value);const k=document.getElementById('cn-seoTc');if(k)k.textContent=el.value.length+'/70'},
 'cn-seoD'(el){const a=cnA(),c=CN(a);c.p.seoD=el.value;cnPatch('seoD',el.value);const k=document.getElementById('cn-seoDc');if(k)k.textContent=el.value.length+'/160'},
 'cn-priv'(el){const a=cnA(),c=CN(a);c.p.priv=el.value}
});

/* 3.26 · Rolagem em sequência: ir até a parte, menu que acompanha sem piscar, ponto exato guardado por IAgente */
const RMq=()=>document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const sqPaneEl=()=>document.querySelector('#os-pane[data-sq]');
function sqSc(){const p=sqPaneEl();if(!p)return null;let e=p;while(e&&e!==document.body){const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+2)return e;e=e.parentElement}return document.scrollingElement}
/* quanto do alto do que rola fica coberto por coisas presas (no celular, o topo e a fileira de partes) */
/* com vidro no celular a folha passa por baixo da barra do topo: o respiro de cima do rolo conta como parte presa */
function sqTop(sc){const p=sqPaneEl();if(!p)return 0;const pd=sc!==document.scrollingElement&&sc.classList.contains('frame')?Math.round(parseFloat(getComputedStyle(sc).paddingTop)||0):0;if(sc.contains(p)&&sc===p)return 0;const r=document.querySelector('.sbar')||document.querySelector('.os-rail');if(r&&getComputedStyle(r).position==='sticky')return pd+Math.round((parseFloat(getComputedStyle(r).top)||0)+r.offsetHeight);return pd}
function sqY(sc,el){const t=sc===document.scrollingElement?0:sc.getBoundingClientRect().top;return el.getBoundingClientRect().top-t+sc.scrollTop}
const SQ={lock:0,t:0,cur:null};
function sqMark(k,fromSpy,inst){const p=sqPaneEl();if(!p)return;const id=p.dataset.sq;st.agSec=st.agSec||{};st.agSec[id]=k;if(window.END)END.sinc(!fromSpy&&!inst);if(SQ.cur===k)return;SQ.cur=k;
 document.querySelectorAll('.os-rail a[data-k]').forEach(x=>x.setAttribute('aria-current',x.dataset.k===k?'page':'false'));
 /* 3.28.1.2 · a marca vai no título da parte, não na parte inteira: mudar a parte toda obrigava o navegador a refazer o estilo de milhares de elementos */
 document.querySelectorAll('.sq-p>.sq-t').forEach(x=>x.classList.toggle('on',x.parentElement.dataset.k===k));
 try{railNear(inst)}catch(e){}}
function sqSpy(){const p=sqPaneEl(),sc=sqSc();if(!p||!sc)return;const parts=[...p.querySelectorAll(':scope>.sq-p')];if(!parts.length)return;
 /* parte curta perto do fim: enquanto a pessoa não rolar, vale a parte que ela pediu, não a que aparece mais embaixo */
 if(SQ.pin&&SQ.pin[0]===p.dataset.sq&&Math.abs(sc.scrollTop-SQ.pin[2])<3){sqMark(SQ.pin[1],true);return}SQ.pin=null;
 const top=sqTop(sc),vis=(sc===document.scrollingElement?innerHeight:sc.clientHeight)-top;const line=sc.scrollTop+top+vis/3;
 let k=parts[0].dataset.k;for(const x of parts){if(sqY(sc,x)<=line)k=x.dataset.k}
 if(sc.scrollTop+ (sc===document.scrollingElement?innerHeight:sc.clientHeight)>=sc.scrollHeight-4)k=parts[parts.length-1].dataset.k;/* no fim, a última parte, mesmo curta */
 sqMark(k,true)}
function sqGo(id,k,focus,inst){const p=sqPaneEl();if(!p||p.dataset.sq!==id){st.agSec=st.agSec||{};st.agSec[id]=k;st.sqGo=k;return}
 const el=p.querySelector(`:scope>.sq-p[data-k="${k}"]`);const sc=sqSc();if(!el||!sc)return;if(window.AGX)AGX.abre(el);
 const y=Math.max(0,Math.min(sc.scrollHeight-(sc===document.scrollingElement?innerHeight:sc.clientHeight),Math.round(sqY(sc,el)-sqTop(sc)-(k==='geral'?0:6))));sqMark(k,false,inst);SQ.lock=Date.now()+1500;SQ.max=Date.now()+5000;SQ.to=y;SQ.pin=[id,k,y];
 /* chegando de outra tela vai direto, sem deslizar pelo caminho */const smooth=!inst&&!RMq()&&Math.abs(sc.scrollTop-y)<6000;sc.scrollTo({top:y,behavior:smooth?'smooth':'auto'});
 if(focus){const t=document.getElementById('sqt-'+k);if(t)setTimeout(()=>t.focus({preventScroll:true}),smooth?420:0)}
 if(!smooth)SQ.lock=Date.now()+120}
/* rolar: guarda o ponto e acende a parte quando a rolagem assenta (120 ms parada), para o menu não piscar ao passar rápido */
document.addEventListener('scroll',e=>{const p=sqPaneEl();if(!p)return;const sc=sqSc();const tg=e.target===document?document.scrollingElement:e.target;if(tg!==sc)return;
 st.sqY=st.sqY||{};st.sqY[p.dataset.sq]=sc.scrollTop;
 /* o fundo do vidro já anda em passos de 0,1 s (core.js), então não precisa parar durante a rolagem */
 /* indo até uma parte pelo menu: o menu fica no item clicado até chegar, sem acender os do meio */
 if(Date.now()<SQ.lock){/* aparelho lento: enquanto ainda desliza até a parte, segura o menu um pouco mais (até 5 s) */SQ.lock=Math.min(SQ.max||0,Math.max(SQ.lock,Date.now()+300));clearTimeout(SQ.t);if(Math.abs(sc.scrollTop-SQ.to)<2){SQ.t=setTimeout(()=>{SQ.lock=0;sqSpy()},120)}else SQ.t=setTimeout(()=>{if(Date.now()>=SQ.lock){SQ.lock=0;sqSpy()}},SQ.lock-Date.now()+20);return}
 clearTimeout(SQ.t);SQ.t=setTimeout(sqSpy,120)},true);
/* partes longas: o essencial à vista e o resto abre no lugar. Nunca dobra parte com erro, com algo faltando ou em edição.
   O que fica escondido sai também do teclado (inert); o botão diz o nome do que está guardado. */
const SQF='.b1-card,.ag-sec,.b1-rule,.os-tile,.b1-node,.b1-btn,.b1-msg,.ritem,.os-crit,.b1-fli';
function sqTitle(e){const h=e.querySelector('h3,h4,.b1-ct,b,strong');let t=(h?h.textContent:e.textContent||'').replace(/\s+/g,' ').trim();t=t.replace(/\s*·.*$/,'');return t.length>34?t.slice(0,32)+'…':t}
function sqFold(p){const vh=innerHeight,mob=matchMedia('(max-width:767px)').matches,clip=Math.round(vh*(mob?1.35:.85));
 p.querySelectorAll(':scope>.sq-p').forEach(w=>{const k=w.dataset.k,id=p.dataset.sq;if(['risco','onde','geral'].includes(k)||(window.AGD&&['voz','sabe','skills','qc'].includes(k)))return;
  if(w.querySelector('.sq-st,.os-ed,[data-editing],.cap.off,.err,.ag-edit-on')||(st.editing&&st.editing===id+':'+k))return;
  const cards=[...w.children].filter(e=>!e.classList.contains('sq-t'));if(!cards.length)return;const full=w.offsetHeight;if(full<clip*1.55)return;
  const open=st.sqOpen&&st.sqOpen[id+':'+k];const t0=w.getBoundingClientRect().top;
  /* o corte cai entre blocos, nunca no meio de um texto */
  const tops=[...w.querySelectorAll(SQF)].map(e=>Math.round(e.getBoundingClientRect().top-t0)).filter(v=>v>clip*.6&&v<clip*1.15).sort((a,b)=>a-b);const cut=tops.length?tops[0]-6:clip;
  const hid=[...w.querySelectorAll(SQF)].filter(e=>e.getBoundingClientRect().top-t0>=cut-2&&!e.parentElement.closest(SQF));
  const top2=[...w.querySelectorAll('.ag-sec,.b1-card,.b1-rule')].filter(e=>e.getBoundingClientRect().top-t0>=cut-2&&!e.parentElement.closest('.ag-sec,.b1-card'));const names=[...new Set((top2.length?top2:hid).map(sqTitle).filter(Boolean))];if(!names.length)return;
  const L=w.querySelector(':scope>.sq-t h2').textContent;
  const btn=document.createElement('button');btn.type='button';btn.className='sq-more';btn.setAttribute('aria-expanded',open?'true':'false');
  const ls=names.slice(0,3).join(', ')+(names.length>3?` e mais ${names.length-3}`:'');
  btn.innerHTML=`${ic('chevron-down','s')}<span class="tx"><b>${open?`Mostrar menos de ${L}`:`Ver tudo de ${L}`}</b><span class="ls">${open?'':esc(ls)}</span></span>`;
  w.appendChild(btn);w.classList.add('sq-cl');
  if(open)return;
  w.classList.add('sq-fold');
  cards.forEach(c=>{const r=c.getBoundingClientRect(),ct=r.top-t0;if(ct>=cut-2){c.classList.add('sq-hid');c.inert=true}else if(ct+r.height>cut){c.classList.add('sq-clip');c.style.setProperty('--cc',Math.round(cut-ct)+'px');/* o que cai no esmaecido do corte (110px) também sai do teclado: só aparece como prévia, e o botão abre */c.querySelectorAll(SQF+',button,a[href],input,select,textarea,[tabindex]').forEach(e=>{if(e.getBoundingClientRect().bottom-t0>cut-110)e.inert=true})}})
 })}
document.addEventListener('click',e=>{let b=e.target.closest&&e.target.closest('.sq-more');
 /* controles do trecho esmaecido não respondem sozinhos: tocar ali abre a parte inteira */
 if(!b){const c=e.target.closest&&e.target.closest('.sq-fold>.sq-clip');if(c&&c.getBoundingClientRect().bottom-e.clientY<112){b=c.parentElement.querySelector(':scope>.sq-more');if(b){e.preventDefault();e.stopPropagation()}}}
 if(!b)return;const p=sqPaneEl(),w=b.closest('.sq-p');if(!p||!w)return;const id=p.dataset.sq,k=w.dataset.k;
 st.sqOpen=st.sqOpen||{};const open=!st.sqOpen[id+':'+k];st.sqOpen[id+':'+k]=open;const y0=b.getBoundingClientRect().top;
 if(open){w.classList.remove('sq-fold');w.querySelectorAll('.sq-hid,.sq-clip,[inert]').forEach(x=>{x.classList.remove('sq-hid','sq-clip');x.inert=false});b.setAttribute('aria-expanded','true');b.querySelector('b').textContent='Mostrar menos de '+w.querySelector('.sq-t h2').textContent;b.querySelector('.ls').textContent=''}
 else{render();queueMicrotask(()=>{const nb=document.querySelector(`.sq-p[data-k="${k}"]>.sq-more`),sc2=sqSc();if(nb&&sc2){const d=nb.getBoundingClientRect().top-y0;sc2.style.scrollBehavior='auto';sc2.scrollTop+=d;sc2.style.scrollBehavior='';st.sqY=st.sqY||{};st.sqY[id]=sc2.scrollTop;nb.focus({preventScroll:true})}})}},true);
/* ir até algo que está dentro de uma parte dobrada abre a parte antes */
window.sqReveal=el=>{if(el&&window.AGX)AGX.abre(el);const w=el&&el.closest&&el.closest('.sq-p.sq-fold');if(!w)return;const b=w.querySelector(':scope>.sq-more');if(b)b.click()};
/* 3.28.1.2 · antes de redesenhar a página do IAgente, guarda qual parte está no meio da tela e a que altura; depois do desenho (e das partes dobradas), essa parte volta para o mesmo lugar: clicar não mexe na rolagem */
{const r1=render;window.render=render=function(){SQ.anc=null;if(window.sqAnota)sqAnota();try{const p=sqPaneEl(),sc=p&&sqSc();if(p&&sc){const top=sc===document.scrollingElement?0:sc.getBoundingClientRect().top,h=sc===document.scrollingElement?innerHeight:sc.clientHeight,mid=top+h*.4;const parts=[...p.querySelectorAll(':scope>.sq-p')];let best=null;for(const x of parts){const q=x.getBoundingClientRect();if(q.top<=mid&&q.bottom>mid){best=x;break}}if(!best)best=parts.find(x=>x.getBoundingClientRect().bottom>top);if(best)SQ.anc={w:p.offsetWidth,id:p.dataset.sq,k:best.dataset.k,off:best.getBoundingClientRect().top-top}}}catch(e){}return r1.apply(this,arguments)}}
/* cada vez que a página do IAgente é desenhada: volta ao ponto exato (mesmo vindo de outra tela) ou vai até a parte pedida */
(()=>{let last=null;const init=()=>{const p=document.querySelector('#os-pane[data-sq]:not([data-sqi])');if(!p)return;p.dataset.sqi='1';const id=p.dataset.sq,sc=sqSc();if(!sc)return;SQ.cur=null;
  const t=sqTop(sc);p.style.setProperty('--sqtop',t+'px');if(window.AGX)AGX.monta(p);try{sqFold(p)}catch(e){console.error(e)}sc.style.scrollPaddingTop=(t+16)+'px';
  let go=st.sqGo;st.sqGo=null;let y=st.sqY&&st.sqY[id];
  /* do começo: a página inteira volta ao alto, com o nome e a foto */if(go==='topo'){go=null;SQ.anc=null;SQ.pin=null;SQ.lock=0;st.sqY=st.sqY||{};y=st.sqY[id]=0}
  /* 3.28.1.2 · redesenho do mesmo IAgente: a rolagem já foi devolvida ao ponto de agora; o ponto guardado pode estar atrasado (a última rolagem ainda não avisou) e puxaria a tela */
  if(!go&&last===id&&SQ.anc&&SQ.anc.id===id){const A0=SQ.anc;SQ.anc=null;/* largura nova: quem repõe é o cuidado de largura, logo abaixo */const fix=()=>{if(p.offsetWidth!==A0.w)return;const el=p.isConnected&&p.querySelector(`:scope>.sq-p[data-k="${A0.k}"]`);if(!el)return;const t2=Math.round(sqY(sc,el)-A0.off);if(Math.abs(sc.scrollTop-t2)>1){const sb=sc.style.scrollBehavior;sc.style.scrollBehavior='auto';sc.scrollTop=t2;sc.style.scrollBehavior=sb}st.sqY=st.sqY||{};st.sqY[id]=sc.scrollTop};fix();requestAnimationFrame(fix);y=null}
  if(go){sqGo(id,go,false,true);requestAnimationFrame(()=>sqGo(id,go,false,true))}
  else if(y!=null){const put=()=>{if(Math.abs(sc.scrollTop-y)>2){const sb=sc.style.scrollBehavior;sc.style.scrollBehavior='auto';sc.scrollTop=y;sc.style.scrollBehavior=sb}};put();/* fontes e fotos podem mudar a altura logo depois: confere de novo, se a pessoa não rolou */requestAnimationFrame(()=>requestAnimationFrame(()=>{if(st.sqY[id]===y||Math.abs(st.sqY[id]-y)<40)put()}))}
  else if(y==null&&last!==id&&sc.scrollTop){/* primeira vez neste IAgente: começa no topo */}
  last=id;requestAnimationFrame(sqSpy)};
 new MutationObserver(init).observe(document.documentElement,{childList:true,subtree:true})})();
/* a largura mudou (abrir ou fechar o teste, a Iara ao lado, girar o celular): os textos quebram em outras linhas e tudo muda de altura.
   O trecho que a pessoa lia volta para o mesmo lugar na hora, sem deslizar. Enquanto a página está escondida atrás do teste, no celular, só espera */
(()=>{let W=0,V=null,muda=0,alvo=null;const larg=()=>{const p=sqPaneEl();return p?p.offsetWidth:0},boa=w=>w>=240;
 const alto=sc=>(sc===document.scrollingElement?0:sc.getBoundingClientRect().top)+sqTop(sc);
 const anota=()=>{const p=sqPaneEl(),sc=sqSc();if(!p||!sc||!boa(p.offsetWidth)||muda)return;const t=alto(sc),L=[...p.querySelectorAll(':scope>.sq-p')];const e=L.find(x=>x.getBoundingClientRect().bottom>t+40)||L[L.length-1];if(!e)return;
  /* o primeiro bloco à vista dentro da parte dá o ponto fino; a parte e a fração dela são a reserva */
  const F=[...e.querySelectorAll(SQF+',.cnh-card,.cn-card,h3,h4')],i=F.findIndex(x=>{const r=x.getBoundingClientRect();return r.height&&r.top>=t-4});const r=e.getBoundingClientRect(),f=F[i];
  V={id:p.dataset.sq,k:e.dataset.k,sec:(st.agSec||{})[p.dataset.sq],y0:sc.scrollTop<4,n:F.length,i:f&&f.getBoundingClientRect().top<t+innerHeight*.6?i:-1,d:f?f.getBoundingClientRect().top-t:0,q:(t-r.top)/Math.max(1,r.height),a:r.top-t};W=p.offsetWidth};
 const repoe=()=>{const p=sqPaneEl(),sc=sqSc(),v=alvo;if(!p||!sc||!v||p.dataset.sq!==v.id||!boa(p.offsetWidth))return;const e=p.querySelector(`:scope>.sq-p[data-k="${v.k}"]`);if(!e)return;const t=alto(sc);
  const F=v.i>=0?[...e.querySelectorAll(SQF+',.cnh-card,.cn-card,h3,h4')]:[],f=F.length===v.n&&F[v.i]&&F[v.i].getClientRects().length?F[v.i]:null,r=e.getBoundingClientRect();
  const d=v.y0?-1e6:v.a>=-8?r.top-t-v.a:f?f.getBoundingClientRect().top-t-v.d:r.top-t+v.q*r.height;
  const b=sc.style.scrollBehavior;sc.style.scrollBehavior='auto';sc.scrollTop=v.y0?0:sc.scrollTop+d;sc.style.scrollBehavior=b;st.sqY=st.sqY||{};st.sqY[v.id]=sc.scrollTop;SQ.lock=Date.now()+350;SQ.max=Date.now()+350;SQ.to=sc.scrollTop;if(v.sec){SQ.pin=[v.id,v.sec,sc.scrollTop];sqMark(v.sec,true)}};
 let fT=0;const mudou=()=>{const w=larg();if(!w||!V||w===W)return;if(!muda){muda=1;alvo=V}W=w;repoe();clearTimeout(fT);const fim=()=>{if(!boa(larg())){fT=setTimeout(fim,400);return}repoe();muda=0;alvo=null;anota()};fT=setTimeout(fim,420)};
 let ro=null,visto=null;new MutationObserver(()=>{const p=sqPaneEl();if(p===visto)return;visto=p;if(ro)ro.disconnect();if(!p){V=null;W=0;return}if(V&&V.id!==p.dataset.sq){V=null;muda=0}ro=new ResizeObserver(mudou);ro.observe(p);if(V)mudou();else requestAnimationFrame(anota)}).observe(document.documentElement,{childList:true,subtree:true});
 let aT=0;document.addEventListener('scroll',()=>{if(muda||!sqPaneEl())return;clearTimeout(aT);aT=setTimeout(anota,90)},true);
 window.sqAnota=anota})();
/* abrir ou fechar algo acima do que se lê não empurra a leitura: o ponto lido fica no mesmo lugar */
window.sqKeep=fn=>{const p=sqPaneEl(),sc=p&&sqSc();if(!sc){fn();return}const top=sqTop(sc);const ref=[...p.querySelectorAll('.sq-p')].find(x=>x.getBoundingClientRect().bottom>top+(sc===document.scrollingElement?0:sc.getBoundingClientRect().top)+10);const y0=ref&&ref.getBoundingClientRect().top;fn();if(ref&&document.contains(ref)){const d=ref.getBoundingClientRect().top-y0;if(Math.abs(d)>1){const sb=sc.style.scrollBehavior;sc.style.scrollBehavior='auto';sc.scrollTop+=d;sc.style.scrollBehavior=sb}}};

}

/* 3.25.2: a aba do canal aberto fica sempre à vista na fileira, também quando a tela é redesenhada sem clique (voltar para a página, trocar de tema) */
(()=>{const fit=()=>document.querySelectorAll('.cn-chans:not([data-fit])').forEach(n=>{n.dataset.fit='1';const cur=n.querySelector('[aria-current=page]');if(!cur)return;const r=n.getBoundingClientRect(),q=cur.getBoundingClientRect();if(q.right>r.right-8)n.scrollLeft+=q.right-r.right+40;else if(q.left<r.left+8)n.scrollLeft-=r.left-q.left+40});
 new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true})})();
