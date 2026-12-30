/* v3.16 Loja: skills para os IAgentes e IAgentes prontos. Abre pela página do IAgente (Skills) e pelo Novo IAgente. Dados fictícios. */
{
const css=document.createElement('style');css.textContent=`
.lj-for{display:flex;align-items:center;gap:12px;background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:10px 14px;margin-bottom:16px;font-size:14px}
.lj-for b{font-weight:600}
.lj-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:18px}
.lj-bar .search{flex:1;min-width:220px;max-width:360px}
.lj-hero{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px;margin-bottom:22px}
.lj-ft{position:relative;overflow:hidden;border-radius:var(--r4);padding:26px 28px;display:flex;gap:22px;align-items:center;min-height:200px;background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--c) 30%,transparent),transparent 60%),radial-gradient(90% 120% at 100% 100%,color-mix(in srgb,var(--c) 16%,transparent),transparent 60%),var(--s1);border:1px solid var(--line)}
.lj-ft .lj-big{width:96px;height:96px;flex:none;border-radius:26px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 22%,var(--s2));color:var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 18px 40px -18px color-mix(in srgb,var(--c) 70%,transparent)}
.lj-ft .lj-big svg{width:46px;height:46px}
.lj-ft .lj-ey{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--c)}
.lj-ft h2{font-size:24px;font-weight:600;letter-spacing:-.02em;margin:4px 0 6px}
.lj-ft p{color:var(--t2);font-size:14.5px;line-height:1.5;max-width:46ch}
.lj-ft .lj-acts{margin-top:14px;gap:10px}
.lj-top{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px 18px;display:flex;flex-direction:column}
.lj-top h3{font-size:13px;font-weight:600;color:var(--t2);margin-bottom:6px}
.lj-mini{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:12px;align-items:center;padding:9px 6px;border-radius:var(--r2)}
.lj-mini:hover{background:var(--s2)}
.lj-mini:focus-visible{outline:2px solid var(--brand)}
.lj-mini .lj-n{font-size:13px;color:var(--t3);width:14px;font-variant-numeric:tabular-nums}
.lj-mini b{display:block;font-weight:500;font-size:14px}.lj-mini span.lj-s{font-size:12.5px;color:var(--t3)}
.lj-ic{width:44px;height:44px;flex:none;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 18%,var(--s2));color:var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.lj-ic.sm{width:36px;height:36px;border-radius:11px}
.lj-ic svg{width:22px;height:22px}.lj-ic.sm svg{width:18px;height:18px}
.lj-h2{font-size:15px;font-weight:600;margin:0 0 12px;display:flex;align-items:center;gap:8px}
.lj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px;margin-bottom:24px}
.lj-c{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px;display:flex;flex-direction:column;gap:10px;transition:border-color .15s,transform .2s cubic-bezier(.2,.8,.2,1);cursor:pointer;position:relative}
.lj-c:hover{border-color:var(--line2);transform:translateY(-2px)}
.lj-c:focus-within{border-color:var(--line2)}
.lj-c .lj-tp{display:flex;gap:12px;align-items:flex-start}
.lj-c .lj-tp>div{flex:1;min-width:0}
.lj-c b{display:block;font-size:15px;font-weight:600}
.lj-c .lj-by{font-size:12.5px;color:var(--t3);margin-top:2px}
.lj-c p{font-size:13.5px;color:var(--t2);line-height:1.45;flex:1}
.lj-c .lj-fb{display:flex;align-items:flex-end;gap:10px;justify-content:space-between;font-size:12.5px;color:var(--t2);min-height:32px}
.lj-c .lj-fb .lj-need{display:inline-flex;gap:5px;align-items:flex-start;min-width:0;line-height:1.35;flex:1}
.lj-c .lj-fb .lj-need svg{flex:none;margin-top:1px}
.lj-c .lj-open{position:absolute;inset:0;border-radius:inherit;z-index:0;background:none;border:0;cursor:pointer}
.lj-c .lj-open:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.lj-c .btn{position:relative;z-index:1}
.btn.done{background:var(--brand-soft)!important;color:var(--brand-ink)!important;border-color:transparent!important}
.lj-ag{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s,transform .2s cubic-bezier(.2,.8,.2,1)}
.lj-ag:hover{border-color:var(--line2);transform:translateY(-2px)}
.lj-ag .lj-ph{aspect-ratio:16/10;position:relative;background:color-mix(in srgb,var(--c) 22%,var(--s2));overflow:hidden}
.lj-ag .lj-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 22%}
.lj-ag .lj-ph .lj-tag{position:absolute;left:12px;bottom:12px;display:inline-flex;gap:6px;align-items:center;font-size:12px;font-weight:500;padding:4px 9px;border-radius:999px;background:rgba(16,16,16,.72);color:#F5F5F5;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.lj-ag .lj-ph .lj-tag svg{width:13px;height:13px;color:var(--c)}
.lj-ag .lj-bd{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px;flex:1}
.lj-ag b{font-size:16px;font-weight:600}
.lj-ag .lj-rl{font-size:13px;color:var(--t2)}
.lj-ag ul{list-style:none;margin:2px 0 4px;padding:0;display:flex;flex-direction:column;gap:5px;flex:1}
.lj-ag li{font-size:13px;color:var(--t2);display:flex;gap:7px;align-items:flex-start;line-height:1.4}
.lj-ag li svg{width:14px;height:14px;flex:none;margin-top:2px;color:var(--c)}
.lj-ag .lj-acts{gap:8px}
.lj-ex{display:flex;flex-direction:column;gap:6px;background:var(--s2);border-radius:var(--r3);padding:14px;margin:14px 0 18px}
.lj-ex .lj-bb{max-width:85%;padding:8px 12px;border-radius:14px;font-size:13.5px;line-height:1.45;background:var(--s3)}
.lj-ex .lj-bb.me{align-self:flex-end;background:var(--brand-soft)}
.lj-dl{list-style:none;padding:0;margin:0 0 16px;display:flex;flex-direction:column;gap:8px}
.lj-dl li{display:flex;gap:8px;font-size:14px;line-height:1.45}.lj-dl li svg{flex:none;margin-top:3px;color:var(--brand-ink)}
@media(max-width:1023px){.lj-hero{grid-template-columns:1fr}}
@media(max-width:767px){.lj-ft{flex-direction:column;align-items:flex-start;padding:20px;gap:14px;min-height:0}.lj-ft .lj-big{width:64px;height:64px;border-radius:18px}.lj-ft .lj-big svg{width:30px;height:30px}.lj-ft h2{font-size:20px}.lj-grid{grid-template-columns:1fr}.lj-bar .search{max-width:none;flex-basis:100%}.lj-bar .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:2px}.lj-bar .chip{flex:none}}
html.lg :is(.lj-for,.lj-ft,.lj-top,.lj-c,.lj-ag){background-color:rgba(24,24,26,.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
html.lg :is(.lj-c,.lj-top,.lj-for,.lj-ag){background-image:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%)!important}
html.lg :is(.lj-ex,.lj-mini:hover){background:rgba(255,255,255,.05)!important}
`;document.head.appendChild(css);

const AC=['var(--area-1)','var(--area-2)','var(--area-3)','var(--area-4)','var(--area-5)'];
const CAT=[['todas','Todas'],['vendas','Vendas'],['atend','Atendimento'],['fin','Financeiro'],['oper','Operação'],['mkt','Marketing']];
const SK=[
 ['pix','Cobrar com Pix','vendas','wallet',3,'Gera a cobrança, manda o código e avisa quando o cliente pagou.',4.8,'Conta Pix do escritório',['Gera o Pix com valor e descrição','Avisa no chat quando o pagamento cai','Lembra o cliente se não pagar em 1 hora'],['Pode mandar o Pix dos 2 bolos?','Claro! Aqui está o Pix de R$ 180,00. Assim que cair eu confirmo a encomenda.']],
 ['agenda','Agendar horário','atend','calendar-check',3,'Mostra os horários livres e marca na agenda, sem conflito.',3.1,'Google Agenda',['Mostra só horários livres','Confirma um dia antes','Remarca quando o cliente pede'],['Tem horário amanhã à tarde?','Tenho às 14h e às 16h30. Qual fica melhor?']],
 ['orc','Orçamento em PDF','vendas','file-text',0,'Monta o orçamento com itens e valores e manda em PDF com a marca.',2.4,'',['Usa os preços da sua base','Coloca a marca do escritório','Guarda o orçamento no contato'],['Quanto fica para 100 salgados?','Montei o orçamento: 100 salgados sortidos por R$ 145,00. Mandei o PDF aqui.']],
 ['aval','Responder avaliações','atend','star',4,'Lê as avaliações do Google e sugere respostas no tom da marca.',1.7,'Perfil da Empresa no Google',['Avisa avaliação nova na hora','Sugere a resposta para você aprovar','Nunca responde nota baixa sozinho'],['Nova avaliação: 5 estrelas da Juliana','Sugestão: "Obrigada, Juliana! Volte sempre."']],
 ['rastr','Rastrear entrega','atend','truck',2,'Responde "cadê meu pedido?" com o status da entrega.',1.2,'Transportadora ou app de entrega',['Busca pelo número do pedido','Avisa atraso antes do cliente perguntar'],['Cadê meu pedido?','Saiu para entrega às 10h12 e chega até as 12h.']],
 ['satisf','Pesquisa de satisfação','atend','smile',1,'Pergunta como foi depois do atendimento e junta as notas no painel.',2.9,'',['Uma pergunta só, de 1 a 5','Avisa você quando a nota é baixa'],['De 1 a 5, como foi seu atendimento?','5! Super rápido.']],
 ['bol','Lembrar contas a vencer','fin','receipt',4,'Avisa o cliente 3 dias antes do vencimento e no dia.',1.9,'Planilha ou sistema financeiro',['Mensagem educada e curta','Para de avisar quando o pagamento entra'],['Oi, Carlos! Sua mensalidade vence sexta (27/12).','Obrigado, já paguei agora.']],
 ['nf','Emitir nota fiscal','fin','badge-check',4,'Emite a nota depois do pagamento e manda para o cliente.',0.8,'Sistema de notas da prefeitura',['Pede seu ok antes de emitir','Manda a nota por e-mail e WhatsApp'],['Preciso da nota, por favor','Emiti agora. Mandei para o seu e-mail.']],
 ['estq','Controlar estoque','oper','boxes',2,'Dá baixa no que foi vendido e avisa quando algo está acabando.',1.4,'Base de dados de estoque',['Avisa quando passa do mínimo','Sugere a quantidade para pedir'],['Farinha: restam 8 kg, abaixo do mínimo de 20 kg.','Pode pedir 50 kg.']],
 ['forn','Pedir a fornecedor','oper','package',2,'Compara 3 fornecedores e prepara o pedido para você aprovar.',0.9,'',['Compara preço e prazo','Nunca compra sem sua aprovação'],['Preciso de 500 caixas','Caixa Forte tem o melhor preço: R$ 0,92 cada, entrega em 2 dias.']],
 ['post','Post da semana','mkt','megaphone',0,'Escreve o post e a legenda com base no que mais vendeu.',2.2,'',['Sugere foto da Biblioteca','Você aprova antes de publicar'],['Faz o post do bolo de pote?','Aqui vai: "O queridinho da semana voltou!" Quer ajustar?']],
 ['niver','Aniversariantes do mês','mkt','gift',1,'Manda parabéns com um cupom para os clientes que fazem aniversário.',1.1,'',['Usa a data do contato no CRM','Cupom com validade de 7 dias'],['Parabéns, Neide! Tem 10% de presente até domingo.','Que fofos, obrigada!']]
];
const AGS=[
 ['vivi','Vivi','Atendente de encomendas','ela',0,'atend',['Anota item, quantidade e dia','Cobra o sinal com Pix','Lembra o cliente na véspera'],['pix','agenda']],
 ['cadu','Cadu','Vendas para empresas','ele',2,'vendas',['Qualifica pedidos grandes','Manda orçamento em PDF','Agenda a visita'],['orc','agenda']],
 ['mara','Mara','Financeiro e cobrança','ela',4,'fin',['Lembra contas a vencer','Confere pagamentos','Emite a nota'],['bol','nf']],
 ['nina','Nina','Agenda e confirmações','ela',3,'atend',['Marca e remarca horários','Confirma um dia antes','Libera o horário de quem falta'],['agenda']],
 ['gus','Gus','Pós-venda','ele',1,'atend',['Pergunta como foi','Responde avaliações','Resolve troca e devolução'],['satisf','aval']],
 ['nolo','Nolo','Estoque e compras','ele',2,'oper',['Avisa o que está acabando','Compara fornecedores','Prepara o pedido'],['estq','forn']],
 ['pulo','Pulo','Redes sociais','ele',0,'mkt',['Escreve o post da semana','Responde comentários','Lembra datas especiais'],['post','niver']],
 ['sera','Sera','Recepcionista virtual','ela',3,'atend',['Recebe quem chega pelo site','Tira dúvidas de horário e endereço','Passa para a pessoa certa'],['agenda','rastr']]
];
const S=id=>SK.find(s=>s[0]===id);
const L=()=>store('loja',()=>({q:'',cat:'todas',tab:'skills',for:''}));
const uses=k=>k>=1?`${String(k).replace('.',',')} mil escritórios`:`${Math.round(k*1000)} escritórios`;
const hasSk=(a,s)=>a&&window.XO&&XO(a).skills.some(z=>z.n===s[1]);
const tgt=()=>{const f=L().for;return f?AG(f):null};

const tabs=cur=>`<nav class="tabs" aria-label="Seções da Loja">${[['loja','Skills'],['loja-iagentes','IAgentes prontos']].map(([r,l])=>`<a href="#${r}" ${cur===r?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`;
const top=cur=>{const a=tgt(),crumbs=a?[[`agente-${a.id}`,a.name],[cur,'Loja']]:null;
 return pageHead('store','Loja','Skills para seus IAgentes aprenderem coisas novas, e IAgentes prontos para começar em minutos.','',crumbs)+tabs(cur)
 +(a&&cur==='loja'?`<div class="lj-for">${face(a,28)}<span style="flex:1">Escolhendo skills para <b>${esc(a.name)}</b>. Cada uma entra desligada até você revisar.</span><button class="btn g sm" data-act="lj-for0">Para outro IAgente</button><a class="btn s sm" href="#agente-${a.id}">${ic('arrow-left','s')}Voltar ${do_(a)} ${esc(a.name)}</a></div>`:'')
 +`<div class="lj-bar"><div class="search">${ic('search','s')}<input class="inp" id="lj-q" placeholder="${cur==='loja'?'Buscar skill, como Pix ou agenda':'Buscar IAgente pronto'}" value="${esc(L().q)}" data-act-input="lj-q" aria-label="Buscar na Loja"></div><div class="chips" role="group" aria-label="Categorias">${CAT.map(([k,l])=>`<button class="chip" aria-pressed="${L().cat===k}" data-act="lj-cat" data-k="${k}">${l}</button>`).join('')}</div></div>`};
const do_=a=>a.pron==='ela'?'da':'do';
const addBtn=(s,sm)=>{const a=tgt(),has=hasSk(a,s);return has?`<button class="btn s ${sm?'sm':''} done" data-act="lj-un" data-k="${s[0]}" aria-label="Tirar ${esc(s[1])} ${do_(a)} ${esc(a.name)}">${ic('check','s')}Adicionada</button>`:a?`<button class="btn ${sm?'s sm':'p'}" data-act="lj-add" data-k="${s[0]}">${ic('plus','s')}Adicionar</button>`:`<button class="btn ${sm?'s sm':'p'}" data-act="pop" data-pop="lj-pick" data-id="${s[0]}" aria-haspopup="menu">${ic('plus','s')}Adicionar</button>`};
const match=(n,d,c)=>{const x=L();return (x.cat==='todas'||x.cat===c)&&(n+' '+d).toLowerCase().includes(x.q.toLowerCase())};

PAGES['loja']=()=>{const x=L();const list=SK.filter(s=>match(s[1],s[5],s[2]));const plain=!x.q&&x.cat==='todas';const f=S('pix'),best=[...SK].sort((a,b)=>b[6]-a[6]).slice(0,4);
 return top('loja')+(plain?`<div class="lj-hero"><section class="lj-ft" style="--c:${AC[f[4]]}"><span class="lj-big">${ic(f[3])}</span><div><span class="lj-ey">Em destaque</span><h2>${esc(f[1])}</h2><p>${esc(f[5])} Quem usa recebe, em média, 2 dias antes.</p><div class="row lj-acts">${addBtn(f)}<button class="btn g" data-act="lj-open" data-k="pix">Ver como funciona</button></div></div></section>
  <section class="lj-top"><h3>Mais usadas</h3>${best.map((s,i)=>`<button class="lj-mini" data-act="lj-open" data-k="${s[0]}"><span class="lj-n">${i+1}</span><span class="lj-ic sm" style="--c:${AC[s[4]]}">${ic(s[3])}</span><span style="min-width:0"><b>${esc(s[1])}</b><span class="lj-s">${uses(s[6])}</span></span></button>`).join('')}</section></div>`:'')
 +(list.length?`<h2 class="lj-h2">${plain?'Todas as skills':`${list.length} ${list.length===1?'skill':'skills'}`}</h2><div class="lj-grid">${list.map(s=>`<article class="lj-c" style="--c:${AC[s[4]]}"><button class="lj-open" data-act="lj-open" data-k="${s[0]}" aria-label="Ver ${esc(s[1])}"></button><div class="lj-tp"><span class="lj-ic">${ic(s[3])}</span><div><b>${esc(s[1])}</b><div class="lj-by">${CAT.find(c=>c[0]===s[2])[1]} · ${uses(s[6])}</div></div></div><p>${esc(s[5])}</p><div class="lj-fb"><span class="lj-need">${s[7]?`${ic('plug','s')}Usa ${esc(s[7])}`:`${ic('circle-check','s')}Funciona sem conectar nada`}</span>${addBtn(s,1)}</div></article>`).join('')}</div>`:emptyState('search','Nenhuma skill com esse nome','Tente outra palavra ou peça para a Iara criar uma skill nova.',`<button class="btn s" data-act="lj-iara">${ic('sparkles','s')}Pedir à Iara</button>`))};
PAGES['loja-iagentes']=()=>{const list=AGS.filter(a=>match(a[1]+' '+a[2],a[6].join(' '),a[5]));
 return top('loja-iagentes')+(list.length?`<div class="lj-grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${list.map(g=>`<article class="lj-ag" style="--c:${AC[g[4]]}"><div class="lj-ph"><img src="img/ag/store-${g[0]}.jpg" alt="" loading="lazy"><span class="lj-tag">${ic('sparkles','s')}${CAT.find(c=>c[0]===g[5])[1]}</span></div><div class="lj-bd"><div><b>${g[1]}</b><div class="lj-rl">${g[2]}</div></div><ul>${g[6].map(t=>`<li>${ic('check')}${esc(t)}</li>`).join('')}</ul><div class="small">${ic('zap','s')} Vem com ${g[7].map(k=>S(k)[1]).join(' e ')}</div><div class="row lj-acts"><button class="btn p sm" data-act="lj-hire" data-k="${g[0]}">${ic('plus','s')}Colocar no time</button><button class="btn g sm" data-act="lj-try" data-k="${g[0]}">Conversar antes</button></div></div></article>`).join('')}</div>`:emptyState('search','Nenhum IAgente pronto com esse nome','Tente outra palavra ou monte um do zero com a Iara.',`<button class="btn s" data-act="lj-iara">${ic('sparkles','s')}Montar com a Iara</button>`))
 +`<p class="small">${ic('info','s')} O IAgente entra como rascunho, com as tarefas e skills prontas. Você revisa e põe no ar quando quiser.</p>`};
DRAWERS['lj']=d=>{const s=S(d.k);if(!s)return null;const a=tgt();return {t:s[1],icon:s[3],b:`<div style="--c:${AC[s[4]]}"><div class="row" style="gap:12px;margin-bottom:12px"><span class="lj-ic">${ic(s[3])}</span><div><b>${esc(s[1])}</b><div class="small">${CAT.find(c=>c[0]===s[2])[1]} · usada por ${uses(s[6])}</div></div></div>
 <p>${esc(s[5])}</p><div class="lj-ex" aria-label="Exemplo de conversa"><div class="lj-bb">${esc(s[9][0])}</div><div class="lj-bb me">${esc(s[9][1])}</div></div>
 <h3 class="sec-title" style="margin-bottom:8px">O que ela faz</h3><ul class="lj-dl">${s[8].map(t=>`<li>${ic('check','s')}${esc(t)}</li>`).join('')}</ul>
 <dl class="kv"><dt>Precisa de</dt><dd>${s[7]?esc(s[7]):'Nada. Funciona com o que o IAgente já tem.'}</dd><dt>Quando usa</dt><dd>Só quando a conversa pede. Não pesa nas instruções.</dd>${a?`<dt>Vai para</dt><dd><span class="row" style="gap:8px">${face(a,22)}${esc(a.name)}</span></dd>`:''}</dl></div>`,f:`<button class="btn g" data-act="closedrawer">Fechar</button><span style="flex:1"></span>${addBtn(s)}`}};
POPS['lj-pick']=p=>{const s=S(p.id);return `<div class="small" style="padding:4px 6px">Adicionar ${esc(s[1])} a</div>${O().agents.map(a=>`<button class="pi" data-act="lj-addto" data-k="${p.id}" data-id="${a.id}" ${hasSk(a,s)?'disabled':''}>${face(a,22)}${esc(a.name)}${hasSk(a,s)?' · já tem':''}</button>`).join('')}`};
MODALS['lj-hire']=m=>{const g=AGS.find(x=>x[0]===m.k),o=O();return {t:`Colocar ${g[3]==='ela'?'a':'o'} ${g[1]} no time`,b:`<div class="row" style="gap:14px;margin-bottom:16px"><img src="img/ag/store-${g[0]}.jpg" alt="" style="width:56px;height:56px;border-radius:50%;object-fit:cover"><div><b>${g[1]}</b><div class="small">${g[2]}</div></div></div>
 <div class="field"><label for="lj-tm">Em qual time</label><select class="inp" id="lj-tm">${o.teams.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></div>
 <div class="field"><label for="lj-nm">Nome</label><input class="inp" id="lj-nm" value="${g[1]}"><span class="small" style="margin-top:6px;display:block">Pode trocar. A foto e o jeito de falar você ajusta depois.</span></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="lj-dohire" data-k="${g[0]}">Criar rascunho</button>`}};

const addTo=(a,s)=>{const sk=XO(a).skills;sk.push({n:s[1],d:s[5],on:false});return ()=>{const i=sk.findIndex(z=>z.n===s[1]);if(i>=0)sk.splice(i,1)}};
Object.assign(A,{
 'lj-cat'(el){L().cat=el.dataset.k;render()},
 'lj-open'(el){openDrawer({k:'lj',kid:el.dataset.k})},
 'lj-add'(el){const s=S(el.dataset.k),a=tgt();if(!a)return;const u=addTo(a,s);render();toast(`${s[1]} entrou ${a.pron==='ela'?'na':'no'} ${a.name}, desligada até você revisar`,()=>{u();render()})},
 'lj-addto'(el){const s=S(el.dataset.k),a=AG(el.dataset.id);const u=addTo(a,s);st.pop=null;render();toast(`${s[1]} entrou ${a.pron==='ela'?'na':'no'} ${a.name}. Ligue em Skills quando quiser.`,()=>{u();render()})},
 'lj-un'(el){const s=S(el.dataset.k),a=tgt();const sk=XO(a).skills,i=sk.findIndex(z=>z.n===s[1]),old=sk[i];sk.splice(i,1);render();toast(`${s[1]} saiu ${do_(a)} ${a.name}`,()=>{sk.splice(i,0,old);render()})},
 'lj-for0'(){L().for='';render()},
 'lj-iara'(){openIara(L().tab==='ia'?'Quero um IAgente que ':'Quero uma skill que ',{page:'Loja'})},
 'lj-hire'(el){openModal({k:'lj-hire',k2:el.dataset.k})},
 'lj-dohire'(el){const g=AGS.find(x=>x[0]===el.dataset.k),n=(document.getElementById('lj-nm').value||g[1]).trim()||g[1],tm=document.getElementById('lj-tm').value;
  if(O().agents.some(a=>a.name.toLowerCase()===n.toLowerCase())){toast(`Já existe ${g[3]==='ela'?'uma':'um'} ${n} no escritório. Troque o nome.`);return}
  const id=hoNewAgent({team:tm,name:n,role:g[2],pron:g[3],photo:`img/ag/store-${g[0]}.jpg`,b:agentBlocks({faz:{tarefas:g[6].slice(),regras:['Passa para uma pessoa quando o cliente reclamar']},onde:{canais:[{id:'site',n:'Chat do site',ok:false}],boas:`Oi! Aqui é ${g[3]==='ela'?'a':'o'} ${n}. Como posso ajudar?`}})});
  const a=AG(id);g[7].forEach(k=>addTo(a,S(k)));st.modal=null;go('agente-'+id);toast(`Rascunho ${do_(a)} ${n} criado com ${g[7].length} skills. Revise e ponha no ar.`)},
 'lj-try'(el){const g=AGS.find(x=>x[0]===el.dataset.k);openIara(`Quero ver como ${g[3]==='ela'?'a':'o'} ${g[1]} (${g[2].toLowerCase()}) responderia um cliente. Simule uma conversa curta.`,{page:'Loja'})},
 'go-loja'(el){L().for=el.dataset.id||'';L().q='';L().cat='todas';go('loja')}
});
/* o drawer usa d.kid */
const DR=DRAWERS['lj'];DRAWERS['lj']=d=>DR({k:d.kid});
const MH=MODALS['lj-hire'];MODALS['lj-hire']=m=>MH({k:m.k2});
Object.assign(INPUTS,{'lj-q'(el){L().q=el.value;const p=el.selectionStart;render();const i=document.getElementById('lj-q');if(i){i.focus();i.setSelectionRange(p,p)}}});
Object.assign(TITLES,{'loja':'Loja de skills','loja-iagentes':'IAgentes prontos'});
SEARCH.push(()=>[...SK.map(s=>['loja',`Skill: ${s[1]}`,'store','Loja']),...AGS.map(g=>['loja-iagentes',`${g[1]}, ${g[2]}`,'store','Loja'])]);
}
