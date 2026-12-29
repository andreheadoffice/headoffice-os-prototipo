/* Configurações: página com endereço, salvar fixo, permissões visíveis. Cobre A04 a A23, C02 e C04. */
{
const css=document.createElement('style');css.textContent=`
.cf-lay{display:grid;grid-template-columns:220px minmax(0,1fr);gap:40px;align-items:start}
.cf-nav{position:sticky;top:125px;display:flex;flex-direction:column;gap:1px}
.cf-nav .ch{font-size:12px;color:var(--t3);padding:14px 10px 4px;font-weight:500}
.cf-nav .ch:first-child{padding-top:0}
.cf-nav a{display:flex;gap:9px;align-items:center;padding:7px 10px;border-radius:var(--r2);color:var(--t2);text-decoration:none;font-weight:500;font-size:14px}
.cf-nav a:hover{background:var(--s2);color:var(--t1)}
.cf-nav a[aria-current=page]{background:var(--s3);color:var(--t1)}
.cf-nav a.lk{opacity:.55}.cf-nav a .lki{margin-left:auto}
.cf-sec{padding:24px 0;border-top:1px solid var(--line)}
.cf-sec:first-of-type{border-top:0;padding-top:0}
.cf-sec > h2{font-size:15px;margin-bottom:2px}
.cf-sec > p{color:var(--t2);font-size:14px;margin-bottom:16px}
.cf-save{position:sticky;top:110px;z-index:25;display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap;background:rgba(17,17,19,.95);backdrop-filter:blur(8px);border:1px solid var(--line2);border-radius:var(--r2);padding:8px 8px 8px 14px;margin-bottom:24px;font-size:14px}
.cf-save.dirty{border-color:rgba(245,165,36,.6)}
.cf-save.dirty > span{color:var(--warn-ink)}
.cf-lock{display:flex;gap:10px;align-items:center;background:var(--s1);border:1px solid var(--line2);border-radius:var(--r2);padding:12px 14px;margin-bottom:24px;color:var(--t2);font-size:14px}
.cf-reach{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cf-diag{display:flex;gap:5px;align-items:flex-end;margin-top:10px}
.cf-diag i{display:block;width:20px;height:20px;border-radius:var(--r1);background:var(--s3)}
.cf-diag i.hq{width:28px;height:28px}.cf-diag i.on{background:var(--brand-soft);box-shadow:inset 0 0 0 1px var(--brand)}
.cf-sw{display:flex;gap:10px;flex-wrap:wrap}
.cf-sw button{width:34px;height:34px;border-radius:50%;border:2px solid transparent;cursor:pointer}
.cf-sw button[aria-pressed=true]{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--t1)}
.cf-logo{width:64px;height:64px;border-radius:var(--r3);display:grid;place-items:center;font-weight:700;font-size:20px;color:#111111;flex:none}
.cf-prev{border:1px solid var(--line2);border-radius:var(--r3);overflow:hidden;max-width:420px}
.cf-prev .bar{display:flex;gap:8px;align-items:center;padding:10px 12px;border-bottom:2px solid var(--office);background:var(--s2);font-size:13px;font-weight:600}
.cf-prev .bd{padding:14px;font-size:13px;color:var(--t2);display:flex;justify-content:space-between;align-items:center}
.cf-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cf-plan{padding:16px;border:1px solid var(--line2);border-radius:var(--r3);background:var(--s1)}
.cf-plan.cur{border-color:var(--brand)}
.cf-plan h3{font-size:15px;display:flex;justify-content:space-between;align-items:center}
.cf-plan .pr{font-size:20px;font-weight:600;margin:8px 0 2px}
@media(max-width:1023px){.cf-lay{grid-template-columns:1fr;gap:20px}.cf-nav{position:static;flex-direction:row;overflow-x:auto;gap:4px;padding-bottom:4px}.cf-nav .ch{display:none}.cf-nav a{white-space:nowrap;flex:none}.cf-plans{grid-template-columns:1fr}}
@media(max-width:767px){.cf-reach{grid-template-columns:1fr}.cf-save{top:62px}}
`;document.head.appendChild(css);

const CFG=[
 ['Sua conta',[['perfil','Perfil','user'],['notificacoes','Notificações','bell'],['seguranca','Segurança','shield'],['acessibilidade','Acessibilidade','accessibility']]],
 ['Este escritório',[['geral','Geral','building-2',1],['marca','Marca','palette',1],['membros','Pessoas','users',1],['papeis','Papéis','key-round',1],['integracoes','Integrações','plug',1],['emails','E-mails dos IAgentes','mail',1],['faturamento','Plano e créditos','zap',1],['privacidade','Privacidade e dados','eye-off',1],['registro','Registro de atividades','scroll-text',1]]],
 ['Avançado',[['login','Login e SSO','fingerprint',1],['rede','Acesso por endereço','wifi',1]]]
];
CFG_ITEMS=()=>CFG.flatMap(([,it])=>it.map(x=>[x[0],x[1]]));
const nameOf=k=>{for(const [,it] of CFG)for(const x of it)if(x[0]===k)return x[1];return ''};
TITLES['config-']=k=>'Configurações › '+nameOf(k);
const RETD={'6 meses':183,'1 ano':365,'2 anos':730,'5 anos':1825,'Para sempre':99999};
const retLoss=(o,n)=>RETD[n]>=RETD[o]?0:({183:12400,365:7900,730:2100}[RETD[n]]||0);
const LOSE={admin:[],gestor:['mudar configurações do escritório','convidar e remover pessoas'],membro:['criar, editar e excluir IAgentes','mudar configurações do escritório','convidar e remover pessoas'],leitor:['criar, editar e excluir IAgentes','responder clientes','mudar configurações do escritório','convidar e remover pessoas']};
const PERMS=['Criar IAgente','Excluir IAgente','Editar Quem é','Editar O que faz','Editar O que sabe','Conectar canais','Publicar e pausar IAgentes','Criar e excluir times','Editar gestores do time','Mudar alcance de dados','Convidar pessoas','Remover pessoas','Mudar papéis','Conectar integrações','Exportar dados','Ver registro de atividades','Ver cobrança','Mudar plano'];
const S=()=>store('config',o=>({integ:{gw:'reauth',wa:'ok',rd:'off',hs:'off',rdag:[]},emails:{perg:true,resumo:true,falha:true,novid:false},budget:{},coupon:'',log:[],invLink:'k7Q2-'+o.id,ownerOnly:true,sso:{dominio:'',dois:false,exigir:false},roleF:'todos',mq:''}));

function page(sec){
 const o=O(),ed=can('editar'),dono=can('dono');
 if(!nameOf(sec))return notFound();
 const isOff=CFG[1][1].concat(CFG[2][1]).some(x=>x[0]===sec);
 const ownerOnly=['login'].includes(sec);
 const ro=(isOff&&!ed)||(ownerOnly&&!dono);
 const gi=CFG.findIndex(([,it])=>it.some(x=>x[0]===sec)),GC=['#B0B0B0','#4ADE80','#F5A524'],cur=CFG[gi][1].find(x=>x[0]===sec);
 const me=o.members.find(m=>m.n==='Você')||{c:'',r:o.role};const pf=(st.draft&&st.draft._perfil)||st.perfil||{};const myName=pf.nome||'Heitor Saraiva';
 const nav=`<aside class="cf-side"><a class="cf-me" href="#config-perfil"><span class="cf-meb" style="--p1:${(o.theme||{}).bg1||'#0B1220'};--p2:${(o.theme||{}).bg2||o.color}"></span>${st.myPhoto?`<img class="cf-mea" src="${st.myPhoto}" alt="">`:`<span class="cf-mea">${esc(myName.slice(0,1))}</span>`}<b>${esc(myName)}</b><span class="cf-mec">${esc(pf.cargo||me.c||'')}</span><span class="cf-meo"><i class="cf-od" style="background:${o.color}">${esc(o.ini)}</i>${esc(o.name)}</span></a>
 <div class="sbar"><nav class="cf-nav" aria-label="Configurações">${CFG.map(([g,it],j)=>`<div class="ch">${g}</div>`+it.map(([k,l,i,off])=>{const lk=off&&!ed;return `<a href="#config-${k}" style="--c:${GC[j]}" ${sec===k?'aria-current="page"':''} class="${lk?'lk':''}" ${lk?`data-tip="${LOCK_EDIT}"`:''}><span class="cf-ni">${ic(i,'s')}</span><span class="tx">${l}</span>${lk?`<span class="lki">${ic('lock','s')}</span>`:''}</a>`}).join('')).join('')}</nav></div></aside>`;
 const d=st.draft||o.settings,dis=ro?'disabled':'';
 const savable=['geral','rede','perfil'].includes(sec)&&!ro;
 const okChip=savable?`<span class="cf-ok ${st.dirty?'dirty':''}" role="status">${st.dirty?`${ic('circle-dot','s')}Alterações não salvas`:`${ic('circle-check','s')}Tudo salvo`}</span>`:'';
 const dock=savable?`<div class="cf-dock ${st.dirty?'on':''}" ${st.dirty?'':'aria-hidden="true"'}><span>${ic('circle-alert','s')}Você mudou ${sec==='perfil'?'o seu perfil':'as configurações'}.</span><button class="btn g sm" data-act="cf-discard" ${st.dirty?'':'tabindex="-1"'}>Descartar</button><button class="btn p sm" data-act="cf-save" ${st.dirty?'':'tabindex="-1"'}>${ic('check','s')}Salvar</button></div>`:'';
 const lock=ro?`<div class="cf-lock">${ic('lock')}<span>Você vê, mas não muda. ${ownerOnly&&ed?`Só o dono (${esc(o.owner)}) pode fazer isso.`:`${LOCK_EDIT} Fale com ${esc(o.owner)}.`}</span></div>`:'';
 const b=(BODY[sec]||(()=>''))({o,d,ed,dono,ro,dis});
 const head=`<div class="cf-ph" style="--c:${GC[gi]}"><span class="cf-pi">${ic(cur[2])}</span><div><span class="cf-pg">${CFG[gi][0]}${isOff?` · ${esc(o.name)}`:''}</span><h1>${nameOf(sec)}</h1></div>${okChip}</div>`;
 return `<div class="cf-w"><div class="cf-b">${nav}<div class="cf-pane os-pane" id="cf-pane" data-k="${sec}">${head}${lock}${b}${dock}</div></div></div>`
}
const sw=(attrs,on,dis)=>`<span class="switch"><input type="checkbox" ${attrs} ${on?'checked':''} ${dis?'disabled':''}><span></span></span>`;
const risk=(rows)=>`<section class="risk"><h3>${ic('triangle-alert','s')}Zona de risco</h3>${rows}</section>`;
const BODY={
 acessibilidade:()=>window.a11yBody?a11yBody():'',
 geral:({o,d,ro,dis,dono})=>`
 <section class="cf-sec"><h2>O escritório</h2><p>O nome aparece para toda a equipe, no topo de cada página.</p>
  <div class="grid2"><div class="field"><label for="g-n">Nome do escritório</label><input class="inp" id="g-n" data-act-input="cf-in" data-k="nome" value="${esc(d.nome)}" ${dis}></div>
  <div class="field"><label for="g-r">Onde os dados ficam</label><select class="inp" id="g-r" data-act-change="cf-sel" data-k="regiao" ${dis}>${['Brasil (São Paulo)','Estados Unidos (Virgínia)'].map(x=>`<option ${x===d.regiao?'selected':''}>${x}</option>`).join('')}</select></div>
  <div class="field"><span class="lbl">Fuso horário</span><input class="inp" value="Brasília (UTC−3)" disabled aria-label="Fuso horário"><span class="help">Todas as datas aparecem em dd/mm/aaaa e neste fuso.</span></div></div></section>
 <section class="cf-sec"><h2>O que os IAgentes podem ver</h2><p>Vale para todos os times, a não ser que o time escolha outra coisa.</p>
  <div class="cf-reach">${[['rede','Toda a rede (Matriz)','Os IAgentes veem dados de todas as unidades.',[1,1,1]],['unidade','Só a própria unidade','Cada IAgente vê apenas os dados da unidade dele.',[1,0,0]]].map(([v,t,x,on])=>`<label class="choice ${ro?'dis':''}"><input type="radio" name="cf-alc" value="${v}" data-act-change="cf-sel" data-k="alcance" ${d.alcance===v?'checked':''} ${dis}><span><b>${t}</b><span>${x}</span><span class="cf-diag" aria-hidden="true"><i class="hq ${on[0]?'on':''}"></i><i class="${on[1]?'on':''}"></i><i class="${on[2]?'on':''}"></i></span></span></label>`).join('')}</div></section>
 <section class="cf-sec"><h2>Por quanto tempo guardar conversas</h2><p>Conversas mais antigas que isso são apagadas para sempre.</p>
  <div class="field" style="max-width:300px"><label for="g-ret">Guardar por</label><select class="inp" id="g-ret" data-act-change="cf-sel" data-k="reten" ${dis}>${Object.keys(RETD).map(x=>`<option ${x===d.reten?'selected':''}>${x}</option>`).join('')}</select></div>
  ${retLoss(o.settings.reten,d.reten)?`<p class="err">${ic('triangle-alert','s')}Ao salvar, isso apaga ${nfmt(retLoss(o.settings.reten,d.reten))} conversas anteriores a ${fData(plusDays(-RETD[d.reten]))}. Não dá para recuperar.</p>`:''}</section>
 ${risk(`<p>Só ${dono?'você, como dono,':`o dono do escritório (${esc(o.owner)})`} pode fazer isto.</p>
  <div class="ritem"><div><b>Apagar todos os dados do escritório</b><p class="small">Conversas, arquivos e o que os IAgentes aprenderam. Você tem 30 dias para desistir.</p></div>${dono?`<button class="btn ds" data-act="cf-risk" data-k="apagar">${ic('trash-2','s')}Apagar dados</button>`:lockBtn('Apagar dados',`Só o dono (${o.owner}) pode fazer isso.`,'ds')}</div>
  <div class="ritem"><div><b>Desativar ${esc(o.name)}</b><p class="small">Todos os IAgentes param e ninguém entra mais. Dá para reativar em até 30 dias.</p></div>${dono?`<button class="btn ds" data-act="cf-risk" data-k="desativar">${ic('power','s')}Desativar escritório</button>`:lockBtn('Desativar',`Só o dono (${o.owner}) pode fazer isso.`,'ds')}</div>`)}`,
 marca:({o,ro})=>{const T=o.theme||{},PR=[['Noite azul','#0B1220','#1E3A8A'],['Floresta','#06201C','#0F766E'],['Ametista','#1A0B24','#6D28D9'],['Vinho','#1F0A10','#9F1239'],['Grafite','#0A0A0A','#3F3F46'],['Âmbar','#1C1206','#B45309']];
  const logo=officeLogo(o,'cf-wm');return `
 <section class="cf-sec"><h2>Logo do escritório</h2><p>Fica no centro do topo, em todas as páginas. Use a versão clara do logo, em PNG ou SVG com fundo transparente.</p>
  <div class="cf-wmbox">${logo}</div>
  <div class="row" style="margin-top:12px">${ro?'':`<button class="btn s sm" data-act="soon">${ic('upload','s')}Enviar logo</button>${T.logo?`<button class="btn g sm" data-act="cf-logotext">${ic('type','s')}Usar o nome escrito</button>`:''}`}</div></section>
 <section class="cf-sec"><h2>Fundo do escritório</h2><p>O degradê atrás da moldura. Cada escritório tem o seu, e assim a equipe sabe em qual está. O verde de ação e as cores de aviso e erro são do HeadOffice e não mudam.</p>
  <div class="cf-bgs" role="group" aria-label="Fundo do escritório">${PR.map(([n,a,b])=>`<button type="button" class="cf-bg" aria-pressed="${T.bg1===a&&T.bg2===b}" data-act="cf-bg" data-a="${a}" data-b="${b}" ${ro?'disabled':''}><span class="g" style="background:linear-gradient(118deg,${a} 0%,${b} 100%)"></span><span>${n}</span></button>`).join('')}</div>
  <div class="row" style="gap:16px;margin-top:14px;flex-wrap:wrap"><label class="field" style="margin:0"><span class="lbl">Cor de cima</span><input type="color" class="cf-pick" value="${T.bg1||'#0B1220'}" data-act-change="cf-bgc" data-k="bg1" ${ro?'disabled':''}></label><label class="field" style="margin:0"><span class="lbl">Cor de baixo</span><input type="color" class="cf-pick" value="${T.bg2||'#1E3A8A'}" data-act-change="cf-bgc" data-k="bg2" ${ro?'disabled':''}></label></div></section>
 <section class="cf-sec"><h2>Prévia</h2><p>Assim a equipe vê o topo das páginas.</p>
  <div class="cf-prev2" style="--p1:${T.bg1||'#0B1220'};--p2:${T.bg2||'#1E3A8A'}"><div class="pt"><span class="pi2">${ic('house','s')}${ic('list-checks','s')}${ic('messages-square','s')}${ic('users','s')}</span><span class="pl">${logo}</span><span class="pr">${esc(o.name)}</span></div><div class="pf"><b>Início</b><span class="btn p sm">Ação principal</span></div></div></section>`},
 membros:({o,ed})=>{const s=S(),q=s.mq.toLowerCase(),list=o.members.filter(m=>(s.roleF==='todos'||m.r===s.roleF)&&m.n.toLowerCase().includes(q));return `
 <section class="cf-sec"><div class="spread" style="margin-bottom:16px"><div><h2><span class="num">${o.members.length}</span> pessoas</h2><p class="small"><span class="num">${o.members.length} de ${o.seats}</span> vagas do plano usadas</p></div>${ed?`<button class="btn p" data-act="invite">${ic('user-plus','s')}Convidar pessoas</button>`:lockBtn('Convidar pessoas',LOCK_EDIT,'s')}</div>
  <div class="row" style="margin-bottom:14px"><div class="search" style="flex:1;min-width:200px">${ic('search','s')}<input class="inp" id="cf-mq" placeholder="Buscar pessoa" value="${esc(s.mq)}" data-act-input="cf-mq" aria-label="Buscar pessoa"></div><div class="chips">${['todos',...Object.keys(ROLES)].map(r=>`<button class="chip" aria-pressed="${s.roleF===r}" data-act="cf-rolef" data-v="${r}">${r==='todos'?'Todos':ROLES[r].n}</button>`).join('')}</div></div>
  <div class="tblwrap"><table class="tbl stack"><thead><tr><th>Pessoa</th><th>Papel</th><th>O que pode fazer</th></tr></thead><tbody>${list.map(m=>{const c=ed&&m.r!=='dono'&&m.n!=='Você';return `<tr class="${c?'click':''}" ${c?`data-act="cf-member" data-id="${m.id}" tabindex="0"`:''}><td><span class="row" style="gap:10px">${face({name:m.n},32)}<span><b style="font-weight:500">${esc(m.n)}</b><br><span class="small">${esc(m.c)}</span></span></span></td><td><span class="badge b-neu">${ROLES[m.r].n}</span></td><td class="small">${ROLES[m.r].d}</td></tr>`}).join('')||`<tr><td colspan="3" class="small">Ninguém com esse filtro.</td></tr>`}</tbody></table></div>
  ${ed?'<p class="small" style="margin-top:10px">Clique em uma pessoa para mudar o papel ou remover.</p>':''}</section>`},
 papeis:({o,ed})=>`<section class="cf-sec"><div class="spread" style="margin-bottom:16px"><div><h2>Papéis</h2><p class="small">Cada pessoa tem um papel. O papel diz o que ela pode fazer.</p></div>${ed?`<button class="btn s" data-act="cf-newrole">${ic('plus','s')}Novo papel</button>`:''}</div>
  <div class="tblwrap"><table class="tbl stack cf-roles"><thead><tr><th>Papel</th><th>O que pode fazer</th><th>Pessoas</th><th><span class="sr">Ações</span></th></tr></thead><tbody>${Object.entries(ROLES).map(([k,r])=>`<tr><td><b style="font-weight:500">${r.n}</b></td><td class="small">${r.d}</td><td class="num">${(n=>`${n}<span class="cf-pl"> ${n===1?'pessoa':'pessoas'}</span>`)(o.members.filter(m=>m.r===k).length)}</td><td style="text-align:right">${ed?`<button class="iconbtn" data-act="pop" data-pop="cf-role" data-id="${k}" aria-label="Ações do papel ${r.n}" data-tip="Ações">${ic('ellipsis')}</button>`:''}</td></tr>`).join('')}</tbody></table></div></section>`,
 integracoes:({ed})=>{const I=S().integ;const row=(k,n,i,desc,stt)=>`<div class="li"><span class="ic-tile">${ic(i)}</span><div style="flex:1"><b style="font-weight:500">${n}</b><div class="small">${desc}</div></div>${stt==='ok'?`<span class="badge b-noar">${ic('check','s')}Conectado</span>`:stt==='busy'?`<span class="small">${ic('refresh-cw','s')} Conectando…</span>`:stt==='reauth'?(ed?`<button class="btn p sm" data-act="cf-reauth">${ic('refresh-cw','s')}Reconectar</button>`:lockBtn('Reconectar',LOCK_EDIT,'s sm')):(ed?`<button class="btn s sm" data-act="cf-integ" data-k="${k}" data-n="${n}">${ic('plug','s')}Conectar</button>`:lockBtn('Conectar',LOCK_EDIT,'s sm'))}</div>`;
 return `<section class="cf-sec"><h2>Integrações do escritório</h2><p>Conecte uma vez aqui e escolha quais IAgentes usam cada sistema.</p><div class="list">
  ${row('gw','Google Workspace','mail',I.gw==='reauth'?'<span style="color:var(--warn-ink)">A conexão expirou. 9 IAgentes estão sem acesso à agenda e ao e-mail.</span>':'Usado por 9 IAgentes',I.gw)}
  ${row('wa','WhatsApp Business','message-circle','Usado por Rita e Otto',I.wa)}
  ${row('rd','RD Station','megaphone',I.rd==='ok'?`Usado por ${I.rdag.join(', ')||'nenhum IAgente ainda'}`:'CRM e automação de marketing',I.rd)}
  ${row('hs','HubSpot','users',I.hs==='ok'?'Conectado':'CRM',I.hs)}
  ${row('meta','Meta Ads','target','Anúncios no Instagram e no Facebook',I.meta)}</div></section>`},
 emails:({ed})=>{const e=S().emails;const R=[['perg','Perguntas e aprovações dos agentes','Quando um IAgente precisa de uma decisão sua.'],['falha','Falhas','Quando um IAgente para por um problema que você pode resolver.'],['resumo','Resumo da semana','Toda segunda, o que cada IAgente fez.'],['novid','Novidades do HeadOffice','Funções novas, uma vez por mês.']];
 return `<section class="cf-sec"><h2>E-mails que os IAgentes mandam</h2><p>Cada mudança vale para todo o escritório e é salva na hora.</p><div class="list">${R.map(([k,t,x])=>`<label class="li" style="cursor:pointer">${sw(`data-act-change="cf-email" data-k="${k}" aria-label="${t}"`,e[k],!ed)}<div style="flex:1"><b style="font-weight:500">${t}</b><div class="small">${x}</div></div></label>`).join('')}</div></section>`},
 faturamento:({o,dono})=>{const s=S(),use=o.agents.map((a,i)=>[a,Math.round(o.credits.used*[.38,.05,.2,.13,.24,.1,.1][i%7])]);const fix=o.credits.used-use.reduce((x,y)=>x+y[1],0);if(use.length)use[0][1]+=fix;const pct=Math.round(o.credits.used/o.credits.limit*100);
 return `${window.planosHtml?planosHtml(o,dono):''}<section class="cf-sec"><h2>Para onde vão os créditos</h2><p>Quanto cada IAgente usou neste mês. Dá para pôr um limite em cada um.</p>
  <div class="tblwrap" style="margin-top:14px"><table class="tbl"><thead><tr><th>IAgente</th><th style="text-align:right">Usou</th><th>Limite por mês</th></tr></thead><tbody>${use.map(([a,v])=>`<tr><td><span class="row" style="gap:8px">${face(a,26)}${esc(a.name)}</span></td><td class="num" style="text-align:right">${nfmt(v)}</td><td><select class="inp" style="min-height:30px;padding:3px 8px;max-width:180px" data-act-change="cf-budget" data-id="${a.id}" aria-label="Limite ${do_(a)} ${esc(a.name)}" ${can('editar')?'':'disabled'}>${['Sem limite','10.000','20.000','40.000'].map(n=>`<option ${(s.budget[a.id]||'Sem limite')===n?'selected':''}>${n}</option>`).join('')}</select></td></tr>`).join('')}<tr><td><b>Total</b></td><td class="num" style="text-align:right"><b>${nfmt(o.credits.used)}</b></td><td></td></tr></tbody></table></div></section>
 <section class="cf-sec"><h2>Faturas</h2><div class="tblwrap"><table class="tbl"><thead><tr><th>Data</th><th>Valor</th><th>Situação</th><th></th></tr></thead><tbody>${[1,2,3].map(i=>`<tr><td class="num">${fData(plusDays(-30*i+10))}</td><td class="num">${o.plan==='Negócio'?'R$ 1.490,00':'R$ 490,00'}</td><td><span class="badge b-noar">${ic('check','s')}Paga</span></td><td style="text-align:right"><button class="btn g sm" data-act="soon">${ic('download','s')}Baixar</button></td></tr>`).join('')}</tbody></table></div></section>`},
 privacidade:({ed})=>`<section class="cf-sec"><h2>Privacidade</h2><p>Como o HeadOffice usa os dados deste escritório. Salva na hora.</p><div class="list">${[['Usar dados anônimos para melhorar o produto',1],['Sugerir melhorias para os IAgentes com base nas conversas',1]].map(([t,v])=>`<label class="li" style="cursor:pointer">${sw('data-act-change="cf-pref"',v,!ed)}<span>${t}</span></label>`).join('')}</div></section>
 <section class="cf-sec"><h2>Seus dados</h2><p>Baixe uma cópia de tudo: conversas, arquivos e configurações.</p>${ed?`<button class="btn s" data-act="cf-export">${ic('download','s')}Exportar dados</button>`:lockBtn('Exportar dados',LOCK_EDIT,'s')}<p class="small" style="margin-top:14px">Apagar os dados do escritório fica na <a href="#config-geral">zona de risco, em Geral</a>, longe do exportar.</p></section>`,
 registro:()=>{const s=S(),L=[['Carla Mendes','mudou as Regras do Bento',0,'18:40','IAgentes',1],['Você','conectou o chat do site ao Bento',1,'10:12','IAgentes'],['Rafael Souza','pausou o Otto',3,'09:05','IAgentes'],['Helena Duarte','convidou Jorge Lima como Leitor',5,'15:30','Pessoas'],['Iara','criou o rascunho do Guilherme, a pedido da Carla',9,'11:47','IAgentes'],['Helena Duarte','mudou o tempo de guarda para 2 anos',12,'08:20','Escritório']];const f=s.logf||'Tudo';
 return `<section class="cf-sec"><h2>Registro de atividades</h2><p>Quem mudou o quê, e quando.</p><div class="chips" style="margin-bottom:14px">${['Tudo','IAgentes','Pessoas','Escritório'].map(x=>`<button class="chip" aria-pressed="${f===x}" data-act="cf-logf" data-v="${x}">${x}</button>`).join('')}</div>
  <div class="list">${L.filter(x=>f==='Tudo'||x[4]===f).map(([w,x,dd,h,,diff])=>`<div class="li">${face({name:w,photo:w==='Iara'?'img/iara.jpg':''},30)}<div style="flex:1"><b style="font-weight:500">${w}</b> ${x}<div class="small num">${fData(plusDays(-dd))} ${h}</div></div>${diff?`<button class="btn g sm" data-act="cf-diff">${ic('eye','s')}Ver mudança</button>`:''}</div>`).join('')}</div></section>`},
 rede:({d,ro})=>{const ips=d.ips||[],mine='189.40.12.77',has=ips.includes(mine);return `<section class="cf-sec"><h2>Acesso por endereço</h2><p>Para empresas que só querem deixar entrar a partir do escritório. A maioria não precisa disso.</p>
  <div class="field"><span class="lbl">Endereços liberados</span>${ips.length?`<div class="list">${ips.map(ip=>`<div class="li">${ic('wifi','s')}<b class="num" style="font-weight:500">${ip}</b><span class="small">${ip===mine?'Seu endereço atual':''}</span></div>`).join('')}</div>`:'<p class="small">Nenhum endereço ainda.</p>'}
  ${has||ro?'':`<button class="btn s" data-act="cf-addip" style="align-self:flex-start">${ic('plus','s')}Adicionar meu endereço atual (${mine})</button>`}</div>
  <label class="row" style="gap:12px;align-items:flex-start;padding-top:14px;border-top:1px solid var(--line)">${sw('data-act-change="cf-ipon"',d.ipOn,!has||ro)}<span><b style="font-weight:500">Só deixar entrar destes endereços</b><br><span class="small">${has?'Quem estiver fora destes endereços não entra, nem você.':'Adicione seu endereço atual primeiro, para não trancar você mesmo do lado de fora.'}</span></span></label></section>`},
 login:({o,ro})=>{const s=S().sso;return `<section class="cf-sec"><h2>Como a equipe entra</h2><p>Regras de entrada para todas as pessoas do ${esc(o.name)}.</p><div class="list">
  <label class="li">${sw('data-act-change="cf-sso" data-k="dois"',s.dois,ro)}<div style="flex:1"><b style="font-weight:500">Exigir verificação em duas etapas</b><div class="small">Todo mundo confirma a entrada com um código no celular.</div></div></label>
  <label class="li">${sw('data-act-change="cf-sso" data-k="exigir"',s.exigir,ro)}<div style="flex:1"><b style="font-weight:500">Entrar só com a conta da empresa</b><div class="small">A equipe usa o login do Google ou da Microsoft da empresa.</div></div></label></div>
  <div class="field" style="margin-top:16px;max-width:420px"><label for="cf-dom">Domínios permitidos</label><input class="inp" id="cf-dom" placeholder="saborminero.com.br" value="${esc(s.dominio)}" ${ro?'disabled':''}><span class="help">Só e-mails destes domínios podem ser convidados.</span></div>
  <details style="margin-top:6px"><summary class="small" style="cursor:pointer">Avançado: login único (SSO) para equipes de TI</summary><p class="small" style="margin:8px 0">SAML e OpenID são padrões de login único. A equipe de TI da empresa configura uma vez e todo mundo entra com a conta da empresa.</p><div class="row"><code class="small">https://os.headoffice.ai/sso/retorno</code><button class="btn g sm" data-act="cf-copysso" ${ro?'disabled':''}>${ic('copy','s')}Copiar endereço de retorno</button></div></details></section>`},
 perfil:({o})=>{const me=o.members.find(m=>m.n==='Você')||{c:'',r:o.role};const p=Object.assign({nome:'Heitor Saraiva',cargo:me.c||'',cel:'(31) 90000-0015',aniv:'07/05',lang:'Português (Brasil)'},st.perfil||{},(st.draft&&st.draft._perfil)||{});const T=o.theme||{};
  const av=st.upPhoto?`<span class="cf-pa up" style="--p:${st.upPhoto}%"><span>${st.upPhoto}%</span></span>`:st.myPhoto?`<img class="cf-pa" src="${st.myPhoto}" alt="Sua foto">`:`<span class="cf-pa">${esc((p.nome||'A').slice(0,1))}</span>`;
  const fld=(k,l,t,ph,hint)=>`<div class="field"><label for="p-${k}">${l}${hint?`<span class="cf-hint">${hint}</span>`:''}</label><input class="inp" id="p-${k}" type="${t}" value="${esc(p[k])}" data-act-input="cf-perfil" data-k="${k}" ${ph?`placeholder="${ph}"`:''}></div>`;
  return `<div class="cf-pf"><section class="cf-card cf-pfc">
   <div class="cf-pban" style="--p1:${T.bg1||'#0B1220'};--p2:${T.bg2||o.color}"><span class="cf-pbl">${officeLogo(o,'cf-pbw')}</span></div>
   <div class="cf-ptop"><div class="cf-pav">${av}<button class="cf-cam" data-act="cf-photo" aria-label="Trocar foto" data-tip="Trocar foto">${ic('camera','s')}</button></div>
    <div class="cf-pid"><h2>${esc(p.nome)}</h2><p>${esc(p.cargo)||'<span class="muted">Sem cargo ainda</span>'}</p><div class="cf-pch"><span class="badge b-neu">${ic('key-round','s')}${ROLES[me.r]?ROLES[me.r].n:'Membro'}</span><span class="badge b-neu">${ic('building-2','s')}${esc(o.name)}</span><span class="badge b-neu">${ic('map-pin','s')}Belo Horizonte · UTC−3</span></div></div></div>
   <div class="cf-pgrid">${fld('nome','Nome','text')}${fld('cargo','Cargo','text','Exemplo: Diretor de operações')}${fld('cel','Celular','tel','(00) 00000-0000','Só a equipe vê')}${fld('aniv','Aniversário','text','dd/mm','Dia e mês')}</div>
   <div class="field cf-lang"><span class="lbl">Idioma do HeadOffice<span class="cf-hint">Só para você, em todos os aparelhos</span></span><div class="cf-seg" role="radiogroup" aria-label="Idioma">${['Português (Brasil)','English','Español'].map(x=>`<button type="button" role="radio" aria-checked="${x===p.lang}" data-act="cf-lang" data-v="${x}">${x==='Português (Brasil)'?'Português':x}</button>`).join('')}</div></div>
  </section>
  <aside class="cf-card cf-see"><span class="cf-lb">${ic('eye','s')}Como o time te vê</span>
   <div class="cf-mini"><div class="cf-mban" style="--p1:${T.bg1||'#0B1220'};--p2:${T.bg2||o.color}"></div>${st.myPhoto?`<img class="cf-ma" src="${st.myPhoto}" alt="">`:`<span class="cf-ma">${esc((p.nome||'A').slice(0,1))}</span>`}<b>${esc(p.nome)}</b><span class="cf-mic">${esc(p.cargo)}</span><span class="cf-mr">${ROLES[me.r]?ROLES[me.r].n:''} · ${esc(o.name)}</span></div>
   <div class="cf-msg">${face(o.agents[0]||{name:'Iara'},28)}<div><b>${esc((o.agents[0]||{name:'Iara'}).name)}</b><p>${esc(p.nome.split(' ')[0])}, separei 3 pedidos para você aprovar hoje.</p></div></div>
   <ul class="cf-where"><li>${ic('list-checks','s')}Nas tarefas que pedem você</li><li>${ic('messages-square','s')}Quando você assume uma conversa</li><li>${ic('scroll-text','s')}No registro de atividades</li></ul></aside></div>
  ${risk(`<div class="ritem"><div><b>Excluir sua conta</b><p class="small">Você sai de todos os escritórios. Tem 30 dias para desistir.</p></div><button class="btn ds" data-act="cf-delacc">${ic('trash-2','s')}Excluir conta</button></div>`)}`},
 notificacoes:()=>{const ev=['Um IAgente precisa de você','Um IAgente parou ou deu erro','Cliente espera resposta de uma pessoa','Resumo da semana'];return `<section class="cf-sec"><h2>Notificações</h2><p>Cada mudança é salva na hora.</p><div class="tblwrap"><table class="tbl tbl-sw"><thead><tr><th>Quando</th><th>E-mail</th><th>No app</th><th>Celular</th></tr></thead><tbody>${ev.map((e,i)=>`<tr><td>${e}</td>${[0,1,2].map(j=>`<td>${sw(`data-act-change="cf-pref" aria-label="${e}: ${['e-mail','no app','celular'][j]}"`,i<2||j===1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`},
 seguranca:()=>`<section class="cf-sec"><h2>Senha</h2><p>Use pelo menos 10 caracteres.</p><div class="grid2"><div class="field"><label for="s-a">Senha atual</label><input class="inp" id="s-a" type="password" autocomplete="current-password"></div><div class="field"><label for="s-n">Nova senha</label><input class="inp" id="s-n" type="password" autocomplete="new-password"></div></div><button class="btn s" data-act="soon">Trocar senha</button></section>
 <section class="cf-sec"><h2>Verificação em duas etapas</h2><p>Hoje está <b style="color:var(--warn-ink)">desligada</b>. Recomendamos ligar: protege sua conta mesmo se alguém descobrir a senha.</p><button class="btn p" data-act="soon">${ic('shield-check','s')}Ligar verificação</button></section>
 <section class="cf-sec"><h2>Aparelhos conectados</h2><div class="list"><div class="li">${ic('monitor')}<div style="flex:1"><b style="font-weight:500">Este navegador</b><div class="small">Belo Horizonte · agora</div></div><span class="badge b-noar">Este aparelho</span></div><div class="li">${ic('smartphone')}<div style="flex:1"><b style="font-weight:500">iPhone</b><div class="small">Belo Horizonte · ontem</div></div><button class="btn g sm" data-act="soon">Sair</button></div></div></section>`
};
const do_=a=>a.pron==='ela'?'da':'do';
PAGES['config-']=page;

function ensure(){if(!st.draft)st.draft=clone(O().settings)}
function dirty(){if(!st.dirty){st.dirty=true;const k=document.querySelector('.cf-ok');if(k){k.classList.add('dirty');k.innerHTML=`${ic('circle-dot','s')}Alterações não salvas`}const dk=document.querySelector('.cf-dock');if(dk){dk.classList.add('on');dk.removeAttribute('aria-hidden');dk.querySelectorAll('button').forEach(b=>b.removeAttribute('tabindex'))}}}
window.saveCfg=function(silent){const o=O(),d=st.draft;if(!d){st.dirty=false;render();return}
 const loss=retLoss(o.settings.reten,d.reten);
 const commit=()=>{const old=o.settings,oldP=st.perfil;const {_perfil,...rest}=d;const onlyP=_perfil&&Object.keys(rest).every(k=>JSON.stringify(rest[k])===JSON.stringify(old[k]));o.settings=Object.assign({},old,rest);if(_perfil)st.perfil=Object.assign({},st.perfil,_perfil);if(d.nome&&d.nome!==o.name)o.name=d.nome;o.savedAt=Date.now();st.draft=null;st.dirty=false;render();toast(onlyP?'Perfil salvo. A equipe já vê a versão nova.':'Configurações salvas',loss?null:()=>{o.settings=old;o.name=old.nome;st.perfil=oldP;render()})};
 if(loss&&!silent){confirmBox({t:`Apagar ${nfmt(loss)} conversas antigas?`,body:`Guardar por ${esc(d.reten)} apaga para sempre as conversas anteriores a ${fData(plusDays(-RETD[d.reten]))}.`,type:o.name,ok:'Salvar e apagar',danger:1},commit);return}
 commit()};

/* modais, gavetas e popovers */
DRAWERS['cf-member']=dd=>{const o=O(),m=o.members.find(x=>x.id===dd.id);if(!m)return null;const nr=dd.nr||m.r;const loses=(LOSE[nr]||[]).filter(x=>!(LOSE[m.r]||[]).includes(x));
 return {t:m.n,icon:'user',b:`<p class="muted" style="margin-bottom:16px">${esc(m.c)}</p><fieldset style="border:0;padding:0;margin:0"><legend class="small" style="margin-bottom:8px">Papel</legend>${['admin','gestor','membro','leitor'].map(k=>`<label class="choice" style="margin-bottom:8px"><input type="radio" name="cf-nr" value="${k}" data-act-change="cf-nr" ${nr===k?'checked':''}><span><b>${ROLES[k].n}${m.r===k?' · papel atual':''}</b><span>${ROLES[k].d}</span></span></label>`).join('')}</fieldset>
 ${nr!==m.r&&loses.length?`<div class="consq" style="border-color:rgba(245,165,36,.5)"><b>${esc(m.n.split(' ')[0])} vai deixar de poder:</b><ul class="lst" style="margin-top:6px">${loses.map(x=>`<li>${x}</li>`).join('')}</ul><details style="margin-top:8px"><summary class="small" style="cursor:pointer">Ver a lista completa de permissões</summary><ul class="lst small">${PERMS.slice(0,loses.length*4).map(x=>`<li>${x}</li>`).join('')}</ul></details></div>`:''}
 <section class="risk" style="margin-top:28px"><h3>${ic('triangle-alert','s')}Zona de risco</h3><div class="ritem"><div><b>Remover do escritório</b><p class="small">Perde o acesso agora. As conversas continuam aqui.</p></div><button class="btn ds sm" data-act="cf-rmmember" data-id="${m.id}">Remover</button></div></section>`,
 f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="cf-saverole" data-id="${m.id}" ${nr===m.r?'disabled':''}>Salvar papel</button>`}};
MODALS.invite=m=>{const o=O(),free=o.seats-o.members.length,s=S();return {t:`Convidar pessoas para o ${o.name}`,b:`<div class="field"><label for="iv-e">E-mails</label><textarea class="inp ${m.err?'bad':''}" id="iv-e" placeholder="Um por linha">${esc(m.e||'')}</textarea>${m.err?`<span class="err">${ic('circle-alert','s')}Escreva ao menos um e-mail válido.</span>`:`<span class="help">Você ainda tem ${free} ${free===1?'vaga':'vagas'} no plano.</span>`}</div>
 <fieldset style="border:0;padding:0;margin:0 0 14px"><legend class="small" style="margin-bottom:8px">Papel</legend><div class="grid2">${['membro','gestor','leitor','admin'].map(k=>`<label class="choice"><input type="radio" name="cf-ivr" value="${k}" ${(m.r||'membro')===k?'checked':''}><span><b>${ROLES[k].n}</b><span>${ROLES[k].d}</span></span></label>`).join('')}</div></fieldset>
 <div class="field"><span class="lbl">Ou mande um link de convite</span><div class="row"><input class="inp" style="flex:1" value="headoffice.ai/convite/${s.invLink}" readonly aria-label="Link de convite"><button class="btn s" data-act="cf-copyinv">${ic('copy','s')}Copiar</button></div>
 ${m.regen?`<div class="consq" style="margin-top:10px">O link atual deixa de funcionar para quem ainda não entrou.<div class="row" style="margin-top:10px"><button class="btn g sm" data-act="cf-regen-no">Manter o link</button><button class="btn s sm" data-act="cf-regen-yes">Gerar novo link</button></div></div>`:`<button class="btn g sm" data-act="cf-regen" style="align-self:flex-start">${ic('refresh-cw','s')}Gerar novo link</button>`}</div>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cf-sendinv">${ic('send','s')}Enviar convites</button>`}};
MODALS['cf-newrole']=m=>({t:'Novo papel',b:`<div class="field"><label for="nr-b">Parecido com</label><select class="inp" id="nr-b">${Object.values(ROLES).map(r=>`<option>${r.n}</option>`).join('')}</select></div>
 <div class="field"><label for="nr-n">Nome do papel</label><input class="inp ${m.err?'bad':''}" id="nr-n" placeholder="Exemplo: Gerente de loja">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao papel.</span>`:''}</div>
 <div class="list">${['Pode criar e excluir IAgentes?','Pode exportar dados?','Pode convidar pessoas?','Pode ver a cobrança?'].map((q,i)=>`<label class="li">${sw('',i===2)}<span>${q}</span></label>`).join('')}</div>
 <details style="margin-top:12px"><summary class="small" style="cursor:pointer">Avançado: ver as permissões uma a uma</summary><p class="small" style="margin-top:8px">${PERMS.join(' · ')}</p></details>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cf-createrole">Criar papel</button>`});
MODALS['cf-integ']=m=>({t:`Conectar ${m.n}`,b:`<p>Quais IAgentes vão usar o ${esc(m.n)}? Dá para mudar depois.</p>${O().agents.map((a,i)=>`<label class="choice" style="margin-bottom:8px"><input type="checkbox" name="cf-ia" value="${esc(a.name)}" ${i<2?'checked':''}>${face(a,30)}<span><b>${esc(a.name)}</b><span>${esc(a.role)}</span></span></label>`).join('')}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="cf-dointeg" data-k="${m.key}">${ic('plug','s')}Conectar</button>`});
MODALS['cf-diff']=()=>({t:'Mudança nas Regras do Bento',b:`<p>Carla Mendes · ${fData(new Date())} 18:40</p><div class="grid2"><div class="consq" style="margin:0"><span class="tiny">Antes</span><ul class="lst"><li>Não promete prazo de entrega</li><li>Dá desconto de 5% para pedidos grandes</li></ul></div><div class="consq" style="margin:0"><span class="tiny">Agora</span><ul class="lst"><li>Não promete prazo de entrega</li><li>Não dá desconto sem falar com a Carla</li></ul></div></div>`,f:`<button class="btn s" data-act="closemodal">Fechar</button>`});
POPS['cf-role']=()=>`<button class="pi" data-act="soon">${ic('eye')}Ver permissões</button><button class="pi" data-act="cf-newrole">${ic('copy')}Criar papel parecido</button><hr><button class="pi dis" data-act="locked" data-why="Papéis do sistema não podem ser excluídos.">${ic('lock')}<span>Excluir<span class="sub">Papéis do sistema não podem ser excluídos.</span></span></button>`;

Object.assign(A,{
 'cf-save'(){saveCfg()},
 'cf-lang'(el){ensure();st.draft._perfil=st.draft._perfil||{};st.draft._perfil.lang=el.dataset.v;st.dirty=true;render()},
 'cf-photo'(){if(st.upPhoto)return;st.upPhoto=1;render();const t=setInterval(()=>{st.upPhoto=Math.min(100,st.upPhoto+Math.round(14+Math.random()*18));if(st.upPhoto>=100){clearInterval(t);st.upPhoto=0;const old=st.myPhoto;st.myPhoto='img/ag/'+'pedro.jpg';render();toast('Foto nova no seu perfil',()=>{st.myPhoto=old;render()})}else{const e=document.querySelector('.cf-pa.up');if(e){e.style.setProperty('--p',st.upPhoto+'%');e.firstElementChild.textContent=st.upPhoto+'%'}}},180)},
 'cf-discard'(){st.draft=null;st.dirty=false;render()},
 'cf-bg'(el){const o=O(),old=clone(o.theme||{});o.theme={...(o.theme||{}),bg1:el.dataset.a,bg2:el.dataset.b};render();toast('Fundo do escritório trocado',()=>{o.theme=old;render()})},
 'cf-logotext'(){const o=O(),old=clone(o.theme);delete o.theme.logo;o.theme.logoText=o.name;render();toast('Logo trocado pelo nome escrito',()=>{o.theme=old;render()})},
 'cf-color'(el){const o=O(),old=o.color;o.color=el.dataset.c;render();toast('Cor do escritório trocada',()=>{o.color=old;render()})},
 'cf-risk'(el){const o=O(),k=el.dataset.k;confirmBox({t:k==='apagar'?`Apagar todos os dados do ${o.name}?`:`Desativar o ${o.name}?`,body:k==='apagar'?'Apaga conversas, arquivos e o que os IAgentes aprenderam. Você tem 30 dias para desistir; depois disso, não dá para recuperar.':'Todos os IAgentes param e ninguém entra mais. Dá para reativar em até 30 dias.',type:o.name,ok:k==='apagar'?'Apagar dados':'Desativar',danger:1},()=>toast(k==='apagar'?'Pedido registrado. Os dados somem em 30 dias, a não ser que você desista.':'Escritório desativado (simulado). Dá para reativar em 30 dias.'))},
 'cf-rolef'(el){S().roleF=el.dataset.v;render()},
 'cf-member'(el){openDrawer({k:'cf-member',id:el.dataset.id})},
 'cf-saverole'(el){const m=O().members.find(x=>x.id===el.dataset.id),old=m.r;m.r=st.drawer.nr;st.drawer=null;render();toast(`${m.n} agora é ${ROLES[m.r].n}`,()=>{m.r=old;render()})},
 'cf-rmmember'(el){const o=O(),m=o.members.find(x=>x.id===el.dataset.id);confirmBox({t:`Remover ${m.n}?`,body:`${esc(m.n)} perde o acesso ao ${esc(o.name)} agora. As conversas e o histórico continuam aqui.`,ok:'Remover',danger:1},()=>{const i=o.members.indexOf(m);o.members.splice(i,1);st.drawer=null;toast(`${m.n} foi removido`,()=>{o.members.splice(i,0,m);render()})})},
 invite(){st.pop=null;if(!can('editar')){toast(LOCK_EDIT);render();return}openModal({k:'invite'});focusSoon('#iv-e')},
 'cf-copyinv'(){navigator.clipboard?.writeText('https://headoffice.ai/convite/'+S().invLink).then(()=>toast('Link copiado'),()=>toast('Não deu para copiar. Selecione o link e copie.'))},
 'cf-regen'(){st.modal.e=document.getElementById('iv-e').value;st.modal.regen=1;render()},
 'cf-regen-no'(){st.modal.regen=0;render()},
 'cf-regen-yes'(){st.modal.e=document.getElementById('iv-e').value;st.modal.regen=0;S().invLink='p9X4-'+O().id;render();toast('Novo link gerado. O antigo não funciona mais.')},
 'cf-sendinv'(){const raw=document.getElementById('iv-e').value,e=raw.split(/[\s,;]+/).filter(x=>/\S+@\S+\.\S+/.test(x));if(!e.length){st.modal.err=1;st.modal.e=raw;render();focusSoon('#iv-e');return}st.modal=null;render();toast(`Convite enviado para ${e.length} ${e.length===1?'pessoa':'pessoas'} (simulado)`)},
 'cf-newrole'(){openModal({k:'cf-newrole'});focusSoon('#nr-n')},
 'cf-createrole'(){if(!document.getElementById('nr-n').value.trim()){st.modal.err=1;render();focusSoon('#nr-n');return}st.modal=null;render();toast('Papel criado')},
 'cf-reauth'(){const I=S().integ;I.gw='busy';render();setTimeout(()=>{I.gw='ok';render();toast('Google Workspace reconectado nos 9 IAgentes')},1200)},
 'cf-integ'(el){openModal({k:'cf-integ',n:el.dataset.n,key:el.dataset.k})},
 'cf-dointeg'(el){const I=S().integ,k=el.dataset.k,n=st.modal.n;I[k]='ok';if(k==='rd')I.rdag=[...document.querySelectorAll('input[name=cf-ia]:checked')].map(x=>x.value);st.modal=null;render();toast(`${n} conectado`,()=>{I[k]='off';render()})},
 'cf-export'(){toast('Exportação começou. Você recebe um aviso aqui quando ficar pronta.')},
 'cf-logf'(el){S().logf=el.dataset.v;render()},
 'cf-diff'(){openModal({k:'cf-diff'})},
 'cf-addip'(){ensure();st.draft.ips=[...(st.draft.ips||[]),'189.40.12.77'];st.dirty=true;render()},
 'cf-copysso'(){navigator.clipboard?.writeText('https://os.headoffice.ai/sso/retorno').then(()=>toast('Endereço copiado'),()=>toast('Não deu para copiar'))},
 'cf-delacc'(){confirmBox({t:'Excluir sua conta?',body:'Você sai de todos os escritórios. Tem 30 dias para desistir; depois disso, não dá para recuperar.',type:'excluir',ok:'Excluir conta',danger:1},()=>toast('Pedido registrado (simulado). Você tem 30 dias para desistir.'))}
});
Object.assign(INPUTS,{
 'cf-in'(el){ensure();st.draft[el.dataset.k]=el.value;dirty()},
 'cf-perfil'(el){ensure();st.draft._perfil=st.draft._perfil||{nome:'Heitor Saraiva',cargo:'',cel:'',aniv:'',lang:'Português (Brasil)'};st.draft._perfil[el.dataset.k]=el.value;dirty();const k=el.dataset.k,v=el.value;const set=(sel,t)=>document.querySelectorAll(sel).forEach(x=>{x.textContent=t;x.classList.remove('fx-tick');void x.offsetWidth;x.classList.add('fx-tick')});if(k==='nome'){set('.cf-pid h2,.cf-mini b,.cf-me b',v||' ');document.querySelectorAll('.cf-pa:not(img),.cf-ma:not(img),.cf-mea:not(img)').forEach(x=>x.textContent=(v||'A').slice(0,1))}if(k==='cargo')set('.cf-pid p,.cf-mic,.cf-mec',v)},
 'cf-mq'(el){S().mq=el.value;const pos=el.selectionStart;render();const i=document.getElementById('cf-mq');if(i){i.focus();i.setSelectionRange(pos,pos)}}
});
Object.assign(CHANGES,{
 'cf-bgc'(el){const o=O();o.theme={...(o.theme||{}),[el.dataset.k]:el.value};render();toast('Fundo salvo')},
 'cf-sel'(el){ensure();st.draft[el.dataset.k]=el.value;st.dirty=true;render();if(el.id)focusSoon('#'+el.id)},
 'cf-nr'(el){st.drawer.nr=el.value;render()},
 'cf-pref'(el){const l=el.getAttribute('aria-label')||(el.closest('label')||{}).textContent||'';toast(`${el.checked?'Ligado':'Desligado'}: ${l.trim()}`)},
 'cf-email'(el){S().emails[el.dataset.k]=el.checked;toast(`E-mail "${el.getAttribute('aria-label')}" ${el.checked?'ligado':'desligado'} para todo o escritório`)},
 'cf-budget'(el){S().budget[el.dataset.id]=el.value;toast(`Limite ${el.value==='Sem limite'?'removido':'de '+el.value+' créditos'}. Você recebe um aviso no Início antes de chegar nele.`)},
 'cf-sso'(el){S().sso[el.dataset.k]=el.checked;toast(`${el.dataset.k==='dois'?'Verificação em duas etapas':'Entrada só com a conta da empresa'} ${el.checked?'exigida':'não é mais exigida'}`)},
 'cf-ipon'(el){if(el.checked){el.checked=false;confirmBox({t:'Só deixar entrar destes endereços?',body:'Você e sua equipe só vão conseguir entrar a partir de 1 endereço: 189.40.12.77. Quem estiver em outro lugar, inclusive no celular fora do escritório, não entra.',ok:'Ligar'},()=>{ensure();st.draft.ipOn=true;st.dirty=true})}else{ensure();st.draft.ipOn=false;st.dirty=true;render()}}
});
Object.assign(FORMS,{'cf-coupon'(f){const v=f.querySelector('input').value.trim();if(!v){focusSoon('#cf-cp');toast('Escreva o código do cupom.');return}toast(/^HO/i.test(v)?'Cupom aplicado: 10% na próxima fatura':'Esse cupom não existe ou já venceu. Confira as letras e tente de novo.')}});
}
