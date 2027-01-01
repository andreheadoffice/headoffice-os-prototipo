/* Início: saudação que muda com o dia da pessoa, a decisão mais urgente respondida ali, primeiros passos, meta e etapa, times com atalhos, criação de IAgente e proposta da Iara.
   O vídeo de boas-vindas saiu (pedido do André, 29/12). Cópia guardada em ui-ux/reuniao-2026-12-28/3.28.2-video-guardado/ */
{
const css=document.createElement('style');css.textContent=`
.hm-top{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r3);overflow:hidden;margin-bottom:36px}
.hm-top > div{background:var(--s1);padding:20px 22px}
.hm-lbl{font-size:13px;color:var(--t2);display:flex;gap:6px;align-items:center;margin-bottom:8px}
.hm-goal{font-size:18px;font-weight:600;letter-spacing:-.01em;margin-bottom:12px}
.hm-steps{display:flex;gap:0;margin-top:4px}
.hm-steps span{flex:1;display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--t3)}
.hm-steps span i{display:block;height:4px;border-radius:999px;background:var(--s3);margin-right:4px}
.hm-steps span.done{color:var(--t2)}.hm-steps span.done i{background:var(--brand)}
.hm-steps span.cur{color:var(--t1);font-weight:500}.hm-steps span.cur i{background:linear-gradient(90deg,var(--brand) 40%,var(--s3) 40%)}
.nd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:16px;align-items:flex-start;padding:16px 18px}
.nd .avs{display:flex}.nd .avs > *{margin-left:-10px;border:2px solid var(--s1);border-radius:50%}.nd .avs > :first-child{margin-left:0}
.nd h3{font-size:15px;font-weight:600;margin:2px 0 3px}
.nd p{color:var(--t2);font-size:14px}
.nd .warn{color:var(--warn-ink);display:flex;gap:6px;align-items:center;font-size:13px;margin-top:6px}
.nd .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;align-self:center}
.nd.urg{box-shadow:inset 3px 0 0 var(--warn)}
.nd.err{box-shadow:inset 3px 0 0 var(--danger)}
section.tm{margin-bottom:20px;background:var(--s1);border:1px solid var(--line);border-radius:var(--r3)}
.tm-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:12px 14px 12px 18px;border-bottom:1px solid var(--line)}
.tm-h h3{font-size:16px}
.tm-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.tm-meta button{display:inline-flex;gap:6px;align-items:center;height:30px;padding:0 10px;border-radius:var(--r1);border:1px solid var(--line2);background:transparent;color:var(--t2);font-size:13px;cursor:pointer}
.tm-meta button b{color:var(--t1);font-weight:500}
.tm-meta button:hover{background:var(--s2);color:var(--t1)}
.tm-ags{display:grid;grid-template-columns:repeat(auto-fill,minmax(196px,1fr));gap:14px;padding:18px}
.ac{background:var(--s2);border:1px solid var(--line);border-radius:var(--r3);overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s,transform .15s}
.ac:hover{border-color:var(--line2)}
.ac .pic{position:relative;aspect-ratio:1/1;background:var(--s3);overflow:hidden}
.ac .pic img{width:100%;height:100%;object-fit:cover;display:block}
.ac .pic .ini{width:100%!important;height:100%!important;border-radius:0!important;font-size:42px!important}
.ac .pic .badge{position:absolute;left:10px;bottom:10px;background:rgba(9,9,11,.78);backdrop-filter:blur(6px)}
.ac .pic .iconbtn{position:absolute;right:8px;top:8px;background:rgba(9,9,11,.7);color:var(--t1)}
.ac .bd{padding:12px 14px 14px}
.ac h4{font-size:16px}
.ac .rl{color:var(--t2);font-size:13px}
.ac .bt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px}
.addc{border:1px dashed var(--line2);border-radius:var(--r3);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:250px;background:transparent;cursor:pointer;color:var(--t2);font-size:14px;font-weight:500;padding:16px;text-align:center}
.addc:hover{border-color:var(--brand);color:var(--t1)}
.addc .plus{width:44px;height:44px;border-radius:50%;background:var(--s2);display:grid;place-items:center}
.addc.locked{cursor:not-allowed}.addc.locked:hover{border-color:var(--line2);color:var(--t2)}
.vid{position:relative;aspect-ratio:16/9;border-radius:var(--r3);overflow:hidden;background:#000}
.vid img{width:100%;height:100%;object-fit:cover;opacity:.85}
.vid .pl{position:absolute;inset:0;display:grid;place-items:center}
.vid .pl span{width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.9);color:#111111;display:grid;place-items:center}
.vid .tag{position:absolute;left:12px;top:12px}
.pp{display:grid;grid-template-columns:150px minmax(0,1fr);gap:24px;align-items:center}
.pp img{width:150px;height:150px;border-radius:var(--r3);object-fit:cover}
.pblocks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r3);overflow:hidden}
.pblocks > div{background:var(--s1);padding:16px 18px}
.pblocks h3{font-size:15px;display:flex;gap:8px;align-items:center;margin-bottom:4px}
.pblocks p{color:var(--t2);font-size:14px}
@media(max-width:767px){.hm-top{grid-template-columns:1fr}.nd{grid-template-columns:minmax(0,1fr)}.nd .avs{display:none}.nd .acts{justify-content:flex-start}.tm-ags{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px;gap:10px}.ac .bt{grid-template-columns:1fr}.pp{grid-template-columns:1fr}.pblocks{grid-template-columns:1fr}}
`;document.head.appendChild(css);

const STAGES=['Lançado','Primeiras conversas','Criando apps','Crescendo'];
const NEXT=['Falta ter conversas reais com clientes.','Falta criar o primeiro app para o time.','Falta publicar um app que o time use toda semana.','Agora é levar os IAgentes para outras unidades.'];
const art=a=>a.pron==='ela'?'a':'o';

function goalState(g){const [d,m,y]=(g.prazo||'').split('/').map(Number);if(!y)return 'ok';const due=new Date(y,m-1,d);return due<new Date()&&g.p<100?'late':'ok'}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function hello(){const h=new Date().getHours();return (h>=5&&h<12?'Bom dia':h>=12&&h<18?'Boa tarde':'Boa noite')+', '+euNome().split(' ')[0]}
function draftAg(){return O().agents.find(a=>a.status==='rascunho')}

/* ---------- primeiros passos: três ações, cada uma leva direto ao que faz. Escritório novo tem os passos de quem começa do zero ---------- */
function STP(){const o=O();if(!o.stp)o.stp={set:o.seg!==undefined||!o.agents.length?'novo':'time',done:{},hide:0,dr:''};return o.stp}
function steps(){const o=O(),s=STP(),ed=can('editar'),d=draftAg(),pub=(s.dr&&AG(s.dr))||o.agents.find(x=>x.pubAt&&x.status!=='rascunho'),nome=a=>`${art(a)} ${a.name}`;
 if(s.set==='novo'){const a=o.agents[0];return [
  {k:'criar',i:'sparkles',n:'Criar o primeiro IAgente',d:'Conte o que ele vai fazer e a Iara monta.',b:'Criar',on:!!a},
  {k:'pub',i:'rocket',n:a?`Colocar ${nome(a)} no ar`:'Colocar no ar',d:a?(window.PRONTO&&a.status==='rascunho'?PRONTO.linha(a)+'.':'Revise o rascunho e publique.'):'Libera depois do primeiro passo.',b:'Revisar',off:!a,on:o.agents.some(x=>x.status==='noar')},
  {k:'gente',i:'user-plus',n:'Convidar a equipe',d:'Quem vai responder clientes com você.',b:'Convidar',on:o.members.length>1||!!s.done.gente}]}
 return [{k:'time',i:'users',n:'Conhecer o seu time',d:'Quem está em cada time e o que cada IAgente faz.',b:'Ver o time',on:!!s.done.time},
  {k:'iara',i:'message-circle',n:'Falar com a Iara',d:'Peça qualquer coisa com as suas palavras.',b:'Conversar',on:!!s.done.iara},
  !ed?{k:'pv',i:'hand',n:'Responder o que espera você',d:'Tudo num lugar só, com um toque.',b:'Responder',on:!!s.done.pv}
  :pub||d?{k:'pub',i:'rocket',n:`Publicar ${nome(pub||d)}`,d:d&&window.PRONTO?PRONTO.linha(d)+'.':'Revise o rascunho e coloque no ar.',b:'Revisar',on:!!(pub&&pub.status!=='rascunho')}
  :{k:'mais',i:'plus',n:'Criar mais um IAgente',d:'Conte o que ele vai fazer e a Iara monta.',b:'Criar',on:!!s.done.mais}]}
function stepsHtml(fx){const s=STP(),L=steps(),n=L.filter(x=>x.on).length,cur=L.findIndex(x=>!x.on&&!x.off);if(s.hide&&!fx)return '';
 return `<section class="in-st" id="in-st" aria-label="Primeiros passos"><div class="in-sh"><h2>Primeiros passos do escritório</h2><span class="num">${n} de 3</span>${fx?'':`<button class="iconbtn" data-act="in-sthide" aria-label="Esconder os primeiros passos" data-tip="Esconder">${ic('x','s')}</button>`}</div>
 <ol>${L.map((x,i)=>`<li class="${x.on?'on':''} ${i===cur?'cur':''} ${s.fresh===x.k?'new':''}"><button data-act="in-step" data-k="${x.k}" ${x.off?'aria-disabled="true"':''} aria-label="${esc(x.n)}${x.on?', feito':''}"><span class="in-c" aria-hidden="true">${x.on?`<svg viewBox="0 0 24 24"><path d="M5 12.5l4.4 4.4L19 7.3"/></svg>`:ic(x.i,'s')}</span><span class="in-t"><b>${esc(x.n)}</b><span>${x.on?'Feito':esc(x.d)}</span></span>${x.on||x.off?'':`<span class="in-go" aria-hidden="true">${esc(x.b)}${ic('arrow-right','s')}</span>`}</button></li>`).join('')}</ol></section>`}

/* ---------- a frase do topo responde ao estado real: quem espera, o que falta publicar, ou tudo em dia ---------- */
function line(){const o=O(),L=window.PV?PV.items():[],f=L[0],n=L.length,a=f&&f.ags[0],d=draftAg(),up=s=>s.charAt(0).toUpperCase()+s.slice(1);
 if(f&&!f.wait){const h=f.kind==='parado'?`${up(art(a))} ${a.name} espera você${f.age.startsWith('há')?' '+f.age:''}.`:f.kind==='falha'?`${up(art(a))} ${a.name} parou e precisa de você.`:f.kind==='grupo'?`${f.ags.length} IAgentes têm a mesma pergunta.`:f.kind==='aprov'?'Um pedido espera a sua aprovação.':f.kind==='revisao'?'Um texto está pronto para você aprovar.':f.cli?`${f.who.split(' ')[0]} quer falar com uma pessoa.`:`${PV.nTx(n)} ${n===1?'espera':'esperam'} você.`;
  return {h,n}}
 if(!o.agents.length)return {h:'Vamos montar o seu escritório?',d:'São três passos curtos, e a Iara ajuda em cada um.',b:can('editar')?['in-step','criar','Criar o primeiro IAgente']:null,n};
 if(d&&can('editar'))return {h:`Falta pouco para ${art(d)} ${d.name} começar.`,d:window.PRONTO?PRONTO.frase(d):'O rascunho está pronto. Revise e coloque no ar.',b:['in-step','pub',`Revisar ${art(d)} ${d.name}`],n};
 return {h:'Está tudo em dia.',d:'Quando um IAgente ou um cliente precisar de você, aparece aqui.',n}}
function hiHtml(){const L=line();return `<h1 class="in-h" id="in-h"><span>${hello()}.</span> ${esc(L.h)}</h1>${L.d?`<p class="in-d">${esc(L.d)}</p>`:''}${L.b?`<button class="btn p in-cta" data-act="${L.b[0]}" data-k="${L.b[1]}">${esc(L.b[2])}${ic('arrow-right','s')}</button>`:''}`}
const moreHtml=()=>{const n=window.PV?PV.count():0;return n>(matchMedia('(max-width:767px)').matches?1:3)?`<a class="in-more" href="#pra-voce">Ver as ${n} decisões${ic('arrow-right','s')}</a>`:''};

/* ---------- meta e etapa: uma leitura, sem cartões ---------- */
function goalHtml(){const o=O(),g=o.goal,ed=can('editar');if(!g)return `<section class="in-mt" aria-label="Meta"><div class="in-sh"><h2>Meta</h2></div><p class="in-gt">Sem meta ainda</p>${ed?`<button class="btn s sm" data-act="hm-goal">Definir uma meta</button>`:`<p class="lockline">${ic('lock','s')}Só donos e admins definem a meta.</p>`}</section>`;
 const alvo=Math.min(100,+(/(\d+)\s*%/.exec(g.t)||[0,100])[1]),falta=alvo-g.p;
 return `<section class="in-mt" aria-label="Meta"><div class="in-sh"><h2>Meta</h2>${ed?`<button class="in-lk" data-act="hm-goal">Editar</button>`:''}</div><p class="in-gt">${esc(g.t)}</p>
 <div class="in-bar" role="img" aria-label="Hoje em ${g.p}%, meta de ${alvo}%"><i style="width:${g.p}%"></i>${alvo<100?`<b style="left:${alvo}%"></b>`:''}</div>
 <p class="in-gs"><b class="num">${g.p}% hoje</b><span>${falta>0?`faltam ${falta} pontos`:'meta batida'} · ${g.prazo&&g.prazo!=='sem prazo'?`até ${esc(g.prazo)}`:'sem prazo'}${goalState(g)==='late'?' · <em>atrasada</em>':''}</span></p></section>`}
function stageHtml(){const o=O();return `<section class="in-et" aria-label="Etapa do escritório"><div class="in-sh"><h2>Etapa</h2><a class="in-lk" href="#painel">Ver painel</a></div><p class="in-gt">${STAGES[o.stage]} <span class="num">${o.stage+1} de ${STAGES.length}</span></p><span class="in-seg" aria-hidden="true">${STAGES.map((x,i)=>`<i class="${i<=o.stage?'on':''}"></i>`).join('')}</span><p class="in-gs"><span>${NEXT[o.stage]}</span></p></section>`}

/* 3.29.1.1 · o banner com o vídeo da Iara volta por escolha: a pessoa vê o banner ou o resumo do dia, e os primeiros passos abrem junto do vídeo */
function vidHtml(){const iara=AG('iara')||IARA;
 return `<section class="in in-v" id="in" aria-label="Boas-vindas da Iara"><button class="btn s sm in-vt" data-act="hm-vid">${ic('calendar','s')}Ver o meu dia</button>
 <div class="in-vl"><div class="in-vw"><span class="in-va">${face(iara,40)}</span><span class="in-vn"><b>Iara</b><span>Gerente do escritório · 4 min</span></span></div>
 <h1 class="in-h"><span>${hello()}.</span> Vamos montar o seu escritório?</h1>
 <div class="in-vv"><video id="in-video" controls playsinline preload="none" poster="img/iara-video.jpg" aria-label="Vídeo de boas-vindas da Iara"><source src="media/iara-boas-vindas.mp4" type="video/mp4"></video></div>${avW()}</div>
 <aside class="in-r">${stepsHtml(1)}</aside></section>`}
/* p2 · respostas de formulário que chegaram para a pessoa */
const avW=()=>window.FM&&FM.avisoHtml?`<div class="fm-avw">${FM.avisoHtml()}</div>`:'',avR=()=>{const n=window.FM&&FM.avN?FM.avN():0;return n?` <a href="#pra-voce">${n===1?'1 resposta nova':n+' respostas novas'}</a>`:''};
function hero(){if(st.hmVid)return vidHtml();const o=O(),min=!!st.hmPanelMin,n=window.PV?PV.count():0,stp=stepsHtml();
 const vb=`<button class="btn s sm in-vt" data-act="hm-vid" aria-label="Ver vídeo da Iara" data-tip="Ver vídeo da Iara">${ic('play','s')}Ver vídeo da Iara</button>`;
 const tg=`<button class="iconbtn in-min" data-act="hm-panel-min" aria-expanded="${!min}" aria-label="${min?'Mostrar':'Recolher'} o resumo do dia" data-tip="${min?'Mostrar':'Recolher'}">${ic(min?'chevron-down':'chevron-up')}</button>`;
 if(min)return `<section class="in in-m" id="in" aria-label="Seu dia">${vb}${tg}<p><b>${hello()}.</b> ${n?`<a href="#pra-voce">${PV.nTx(n)} ${n===1?'espera':'esperam'} você</a>`:'Está tudo em dia.'}${avR()}</p></section>`;
 return `<section class="in" id="in" aria-label="Seu dia">${vb}${tg}<div class="in-l"><div id="in-hi">${hiHtml()}</div>${avW()}${n?`<div class="pv-l in-pv" id="in-pv">${PV.list(matchMedia('(max-width:767px)').matches?1:3)}</div>`:''}<div id="in-more">${moreHtml()}</div></div>
 <aside class="in-r">${stp}${goalHtml()}${stageHtml()}</aside></section>`}
/* a resposta dada ali muda só o que mudou: frase, ligação e cartões dos IAgentes */
window.hmPv=()=>{const h=document.getElementById('in-hi');if(!h)return;h.innerHTML=hiHtml();document.getElementById('in-more').innerHTML=moreHtml();cardsPatch()};
function cardsPatch(){document.querySelectorAll('article.tc2[data-ac]').forEach(e=>{const a=AG(e.dataset.ac);if(!a)return;const t=document.createElement('div');t.innerHTML=card(a);const n=t.firstElementChild;if(n.dataset.sg!==e.dataset.sg){e.replaceWith(n);if(window.a11yFix)a11yFix(n)}})}

/* v3.12 Apps do time: widgets com um dado vivo até 6 apps; acima disso, lista compacta. Dados fictícios. */
const AC={coral:'#FB9B79',violeta:'#C4A5FB',ambar:'#ECA758',menta:'#4FD1AE',dourado:'#D4B54F'};
const APPX={
 'Encomendas do dia':{i:'cake-slice',c:'coral',n:12,l:'encomendas para hoje',w:['Paula Nunes','Marina Costa','Tiago Reis'],a:'há 12 min',d:[8,11,9,14,10,16,12]},
 'Retiradas':{i:'package',c:'menta',n:7,l:'para retirar hoje',w:['Marina Costa','Tiago Reis'],a:'há 40 min',d:[5,6,4,9,7,8,7]},
 'Bolos de festa':{i:'gift',c:'violeta',n:3,l:'festas marcadas',w:['Paula Nunes'],a:'ontem',d:[1,2,2,1,3,4,3]},
 'Avaliações':{i:'star',c:'dourado',n:'4,8',l:'nota da semana',w:['Carla Mendes'],a:'há 2 h',d:[4.6,4.7,4.5,4.8,4.9,4.7,4.8]},
 'Pedidos de atacado':{i:'truck',c:'ambar',n:5,l:'pedidos abertos',w:['Rafael Souza','Jorge Lima'],a:'há 25 min',d:[3,4,6,5,4,7,5]},
 'Orçamentos de festa':{i:'receipt',c:'coral',n:9,l:'esperando resposta',w:['Paula Nunes'],a:'há 1 h',d:[6,7,9,8,10,9,9]},
 'Empresas clientes':{i:'building-2',c:'violeta',n:23,l:'empresas ativas',w:['Rafael Souza'],a:'há 3 h',d:[20,20,21,22,22,23,23]},
 'Meta da semana':{i:'target',c:'menta',n:'68%',l:'da meta de vendas',w:['Rafael Souza','Jorge Lima'],a:'há 2 h',d:[12,25,33,41,52,60,68]},
 'Tabela de preços':{i:'tag',c:'dourado',n:142,l:'produtos com preço',w:['Jorge Lima'],a:'ontem',d:[140,140,141,141,142,142,142]},
 'Visitas comerciais':{i:'map-pin',c:'coral',n:4,l:'visitas amanhã',w:['Jorge Lima'],a:'ontem',d:[2,3,1,4,2,3,4]},
 'Cupons ativos':{i:'percent',c:'ambar',n:6,l:'cupons no ar',w:['Paula Nunes'],a:'há 2 dias',d:[4,4,5,5,6,6,6]},
 'Retorno de clientes':{i:'repeat',c:'violeta',n:11,l:'para ligar hoje',w:['Paula Nunes','Rafael Souza'],a:'há 4 h',d:[9,12,8,10,13,9,11]}
};
const TPLS=[['Escala da semana','calendar-days','menta','Quem trabalha em cada turno, com as trocas pedidas pelo time.'],
 ['Checklist de abertura','list-checks','ambar','Passo a passo para abrir a loja, com quem fez cada item.'],
 ['Controle de estoque','boxes','violeta','Entradas, saídas e aviso quando um item está acabando.'],
 ['Pedidos a fornecedor','truck','dourado','O que pedir, de quem e quando chega.'],
 ['Encomendas do dia','cake-slice','coral','Encomendas de hoje por horário de retirada.']];
function ensureApps(o){if(o.id!=='sabor'||o.hmApps)return;o.hmApps=1;const at=o.teams.find(t=>t.id==='atend'),cm=o.teams.find(t=>t.id==='com');
 if(at&&at.apps.length<=1&&(!at.apps.length||at.apps[0]==='Encomendas do dia'))at.apps=['Encomendas do dia','Retiradas','Bolos de festa','Avaliações'];
 if(cm&&!cm.apps.length)cm.apps=['Pedidos de atacado','Orçamentos de festa','Empresas clientes','Meta da semana','Tabela de preços','Visitas comerciais','Cupons ativos','Retorno de clientes']}
function appMeta(n){const m=APPX[n];if(m)return m;const tp=TPLS.find(x=>x[0]===n);const h=[...n].reduce((x,c)=>x+c.charCodeAt(0),0);
 return {i:tp?tp[1]:'layout-template',c:tp?tp[2]:Object.keys(AC)[h%5],n:null,l:'pronto para o time usar',w:['Você'],a:'criado agora',d:null,fresh:1}}
let hmBorn='',hmOpened='';
const whoTxt=w=>{const f=w.map(x=>x.split(' ')[0]);return f.length>2?f[0]+' e mais '+(f.length-1):f.join(' e ')};
const faces3=w=>`<span class="ta-avs" aria-hidden="true">${w.slice(0,3).map(n=>face({name:n},20)).join('')}</span>`;
function widget(t,n,i,wide,ed){const m=appMeta(n),col=AC[m.c];const lbl=m.n!=null?`${m.n} ${m.l}`:m.l;
 const mx=m.d?Math.max(...m.d):1,mn=m.d?Math.min(...m.d):0;
 return `<article class="ta-w ${wide?'ta-wide':''} ${hmBorn===n?'ta-born':''}" style="--ac:${col}">
  <button class="ta-open" data-act="hm-app" data-id="${t.id}:${i}" aria-label="Abrir ${esc(n)}: ${esc(lbl)}"></button>
  <span class="ta-ic" aria-hidden="true">${ic(m.i)}</span>
  <b class="ta-nm" title="${esc(n)}">${esc(n)}</b>
  <span class="ta-v">${m.n!=null?`<span class="ta-n num">${m.n}</span>`:`<span class="ta-new">Novo</span>`}<span class="ta-l">${esc(m.l)}</span></span>
  ${wide&&m.d?`<span class="ta-bars" aria-hidden="true">${m.d.map((x,k)=>`<i style="--h:${(.25+.75*(x-mn)/((mx-mn)||1)).toFixed(2)};--k:${k}" class="${k===6?'td':''}"></i>`).join('')}</span>`:''}
  ${wide?`<span class="ta-ft">${faces3(m.w)}<span>${esc(whoTxt(m.w))} · ${esc(m.a)}</span></span>`:''}
  <button class="ta-mn" data-act="pop" data-pop="hm-app" data-id="${t.id}:${i}" aria-label="Mais ações de ${esc(n)}" data-tip="Mais ações">${ic('ellipsis','s')}</button>
 </article>`}
function appRow(t,n,i){const m=appMeta(n),col=AC[m.c];
 return `<li class="ta-r ${i===0?'sug':''} ${hmBorn===n||(hmOpened===t.id&&i>=5)?'ta-born':''}" style="--ac:${col}"><button class="ta-open" data-act="hm-app" data-id="${t.id}:${i}" aria-label="Abrir ${esc(n)}: ${m.n!=null?esc(m.n+' '+m.l):esc(m.l)}"></button>
  <span class="ta-ic sm" aria-hidden="true">${ic(m.i,'s')}</span><span class="ta-rt"><b title="${esc(n)}">${esc(n)}</b><span>${esc(m.l)} · ${esc(m.a)}</span></span>
  ${m.n!=null?`<span class="ta-rn num">${m.n}</span>`:`<span class="ta-new">Novo</span>`}
  <button class="ta-mn" data-act="pop" data-pop="hm-app" data-id="${t.id}:${i}" aria-label="Mais ações de ${esc(n)}" data-tip="Mais ações">${ic('ellipsis','s')}</button></li>`}
function newAppCard(t,wide){return `<button class="ta-add ${wide?'ta-wide':''}" data-act="hm-newapp" data-id="${t.id}">
  <span class="ta-fan" aria-hidden="true"><i style="--ac:${AC.menta}">${ic('calendar-days','s')}</i><i style="--ac:${AC.ambar}">${ic('list-checks','s')}</i><i style="--ac:${AC.violeta}">${ic('boxes','s')}</i></span>
  <b>Criar um app</b><span class="ta-ex" aria-hidden="true"><span><span>Escala</span><span>Checklist</span><span>Compras</span><span>Escala</span></span></span><span class="sr">Exemplos: escala de turnos, checklist diário, lista de compras</span></button>`}
function appsCol(t,ed){const L=t.apps||[],n=L.length;
 const head=`<div class="ta-h"><h4>${ic('layout-grid','s')}Apps do time</h4>${n?`<span class="ta-cn num" aria-label="${n} apps">${n}</span>`:''}</div>`;
 if(!n){const g=TPLS.slice(0,3);
  return `<div class="tm-apps ta-col">${head}<div class="ta-empty"><ul class="ta-ghosts">${g.map(([nm,i,c])=>`<li><button class="ta-gh" ${ed?`data-act="hm-apptpl" data-id="${t.id}" data-n="${esc(nm)}"`:'disabled'} style="--ac:${AC[c]}" aria-label="${ed?'Usar o modelo '+esc(nm):esc(nm)+', exemplo de app'}"><span class="ta-ic sm" aria-hidden="true">${ic(i,'s')}</span><span class="ta-gt"><b>${esc(nm)}</b><i class="ta-sk"></i></span>${ed?`<span class="ta-use">Usar${ic('arrow-right','s')}</span>`:''}</button></li>`).join('')}</ul>
   <p class="ta-ep">Apps são telas simples para o time usar no dia a dia, como uma escala ou um checklist.</p>
   ${ed?`<button class="btn p ta-first" data-act="hm-newapp" data-id="${t.id}">${ic('plus','s')}Criar o primeiro app</button><button class="hx-link ta-ia" data-act="hm-appiara" data-id="${t.id}">ou peça à Iara</button>`:`<p class="lockline">${ic('lock','s')}Só donos e admins criam apps.</p>`}</div></div>`}
 if(n<=6){const alone=(n+1)%2===0;
  return `<div class="tm-apps ta-col">${head}<div class="ta-g">${L.map((x,i)=>widget(t,x,i,i===0,ed)).join('')}${ed?newAppCard(t,alone):''}</div></div>`}
 const open=(st.hmAppsOpen||{})[t.id],SH=5,more=n-SH;
 return `<div class="tm-apps ta-col ta-lst">${head}<p class="ta-sg">${ic('sparkle','s')}Sugerido agora</p><ul class="ta-list">${L.slice(0,open?n:SH).map((x,i)=>appRow(t,x,i)).join('')}</ul>${more>0?`<button class="ta-more" data-act="hm-appsmore" data-id="${t.id}" aria-expanded="${open?'true':'false'}">${open?'Mostrar menos':`Ver mais ${more} ${more===1?'app':'apps'}`}${ic(open?'chevron-up':'chevron-down','s')}</button>`:''}${ed?`<button class="ta-addr" data-act="hm-newapp" data-id="${t.id}">${ic('plus','s')}Criar app</button>`:''}</div>`}
const APP=id=>{const [tid,i]=String(id).split(':');const t=TEAM(tid);return t?{t,i:+i,n:(t.apps||[])[+i]}:{}};
function page(){
 const o=O();ensureApps(o);
 const teams=o.teams.length?o.teams.map(teamHtml).join(''):`<div class="empty"><div class="eic">${ic('users')}</div><h3>Crie o primeiro time</h3><p>Um time junta pessoas e IAgentes que cuidam da mesma área, como Atendimento ou Compras.</p>${can('editar')?`<button class="btn p" data-act="hm-newteam">${ic('plus','s')}Criar time</button>`:''}</div>`;
 if(window.ACHA&&ACHA.on())return hero()+ACHA.html(teamHtml);
 return `${hero()}
 <div class="hx-th"><h2>Time</h2>${o.teams.length?(can('editar')?`<button class="btn p" data-act="hm-newteam">Criar novo time</button>`:lockBtn('Criar novo time',LOCK_EDIT,'s')):''}</div>
 ${teams}`
}
const soft=f=>(f.soft=1,f);
/* edição no lugar: troca só o cabeçalho do time, sem repintar a página (não pisca, não mexe na rolagem) */
function tmPatch(id){document.getElementById('pop')?.remove();hideTip&&hideTip();const el=document.getElementById('team-'+id),t=TEAM(id);if(!el||!t){render();return}
 const f=document.querySelector('.frame'),sc=f&&getComputedStyle(f).overflowY==='auto'?f:document.scrollingElement,y=sc.scrollTop;const tmp=document.createElement('div');tmp.innerHTML=teamHtml(t);const nh=tmp.querySelector('.tm-h'),oh=el.querySelector('.tm-h');if(!nh||!oh){render();return}oh.replaceWith(nh);/* o cabeçalho muda de altura: a rolagem fica onde estava */if(sc.scrollTop!==y){sc.style.scrollBehavior='auto';sc.scrollTop=y;sc.style.scrollBehavior=''}el.setAttribute('aria-label','Time '+t.name);if(window.a11yFix)window.a11yFix(nh)}
/* mover time: muda os cartões de lugar, sem repintar. O time movido fica parado onde a pessoa está olhando
   (a rolagem compensa na hora) e só o vizinho desliza; nada de rolagem suave passando por área vazia. */
function tmOrder(focusId){document.getElementById('pop')?.remove();const els=O().teams.map(t=>document.getElementById('team-'+t.id));if(els.some(e=>!e)){render();return Promise.resolve()}
 const f=document.querySelector('.frame'),sc=f&&getComputedStyle(f).overflowY==='auto'?f:document.scrollingElement;
 const par=els[0].parentNode;let anchor=par.querySelector(':scope>section.tm').previousElementSibling;const tops=new Map(els.map(e=>[e,e.getBoundingClientRect().top]));
 const me=document.getElementById('team-'+focusId);
 els.forEach(e=>{anchor?anchor.after(e):par.prepend(e);anchor=e});
 if(me){const d=me.getBoundingClientRect().top-tops.get(me);if(Math.abs(d)>1){const hb=sc.style.scrollBehavior;sc.style.scrollBehavior='auto';sc.scrollTop+=d;sc.style.scrollBehavior=hb}
  me.classList.remove('hl');void me.offsetWidth;me.classList.add('hl')}
 const an=[];if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))els.forEach(e=>{if(e===me)return;const d=tops.get(e)-e.getBoundingClientRect().top;if(Math.abs(d)>2&&e.animate)an.push(e.animate([{transform:`translateY(${d}px)`,opacity:.6},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'}).finished.catch(()=>0))});return Promise.all(an)}
function teamHtml(t){
 const o=O(),ags=o.agents.filter(a=>a.team===t.id),ed=can('editar');
 const need=ags.filter(a=>['precisa','erro'].includes(a.status)).length;
 const editing=st.editing==='team:'+t.id;
 const name=editing?`<form class="row tm-ren" data-form="hm-rename" data-id="${t.id}" style="gap:4px"><label class="sr" for="tn-${t.id}">Nome do time</label><input class="inp" id="tn-${t.id}" value="${esc(t.name)}" maxlength="40" autocomplete="off"><button class="iconbtn" type="submit" aria-label="Salvar nome" data-tip="Salvar · Enter">${ic('check')}</button><button class="iconbtn" type="button" data-act="hm-cancel" aria-label="Cancelar" data-tip="Cancelar · Esc">${ic('x')}</button></form>`
  :`<h3>${esc(t.name)}</h3>${ed?`<button class="iconbtn" data-act="hm-rename" data-id="${t.id}" aria-label="Renomear ${esc(t.name)}" data-tip="Renomear">${ic('pencil','s')}</button>`:''}`;
 const mt=!t.min&&window.ACHA&&ACHA.on()?ACHA.time(t,ags):null;/* muitos IAgentes: uma fileira por time, ver js/achar.js */
 const body=mt?`<div class="tm-b"><div class="ac-w ${mt[2]}"><div class="tm-ags">${mt[0].map(card).join('')}</div>${mt[1]}</div>${appsCol(t,ed)}</div>`:t.min?`<div class="row" style="padding:14px 18px"><span class="muted">${ags.length} IAgentes${need?` · <b style="color:var(--warn-ink)">${need} ${need===1?'precisa':'precisam'} de você</b>`:''}</span><button class="btn g sm" data-act="hm-min" data-id="${t.id}">${ic('eye','s')}Mostrar</button></div>`
 :`<div class="tm-b"><div class="tm-ags">${ags.map(card).join('')}
  ${ed?`<button class="tc-new" data-act="hm-newagent" data-team="${t.id}"><span class="tc-nring"><span class="tc-np">${ic('plus')}</span></span><b>Novo IAgente</b><span>Conte o que ele vai fazer e a Iara monta com você</span></button>`:`<div class="tc-new locked" aria-disabled="true"><span class="tc-nring"><span class="tc-np">${ic('lock')}</span></span><b>Novo IAgente</b><span>Só donos e admins podem criar IAgentes.</span></div>`}</div>
  ${appsCol(t,ed)}</div>`;
 return `<section class="tm" id="team-${t.id}" aria-label="Time ${esc(t.name)}"><div class="tm-h">${name}
  <div class="tm-meta">
   <button data-act="pop" data-pop="hm-gest" data-id="${t.id}">${ic('user-round-check','s')}Gestores <b>${t.gest.length}</b></button>
   <button data-act="pop" data-pop="hm-users" data-id="${t.id}">${ic('users','s')}Pessoas <b>${t.users.length||'nenhuma'}</b></button>
   <button data-act="pop" data-pop="hm-reach" data-id="${t.id}">${ic('building-2','s')}Vê dados de <b>${t.reach==='rede'?'toda a rede':'só esta unidade'}</b></button>
  </div><span style="margin-left:auto"></span>${tmShort(t)}<button class="iconbtn" data-act="pop" data-pop="hm-team" data-id="${t.id}" aria-label="Mais ações do time ${esc(t.name)}" data-tip="Mais ações">${ic('ellipsis')}</button></div>${body}</section>`
}
/* 3.25a · cartões limpos (revisão de 28/12): parado, só a foto e o nome; selo só para erro e pedido pendente.
   Detalhes e as 3 ações sobem numa placa no hover (computador) e ficam numa fileira fora da foto no toque.
   Refs: Apple Leadership (foto limpa e nome), Pagedone no Dribbble (detalhe só no hover), Material 3 Badges (selo fixo no canto). */
const PEND=a=>window.PV?PV.byAgent(a.id).find(x=>x.src==='need'):null;
const TXC={estado:{noar:'No ar',rascunho:'Rascunho',pausado:'Suspenso',precisa:'Precisa de você',erro:'Com erro'},
 agora:{noar:n=>`${n} conversas hoje`,rascunho:()=>'Falta publicar',pausado:()=>'Fora do ar',precisa:n=>`${n} ${n>1?'pedidos':'pedido'} para você`,erro:()=>'Parou com um erro'},
 abrir:(a,e)=>`Abrir ${a.name}, ${a.role}, ${e}`,desde:d=>`desde ${d}`,
 /* 3.25.1: uma linha só por cartão. Com selo à vista, a linha diz o que é, sem repetir o estado. */
 motivo:{},
 linha:(a,n,d)=>({noar:`No ar · ${(typeof agFresh==='function'&&agFresh(a))?'acabou de entrar':n+' conversas hoje'}`,rascunho:window.PRONTO?PRONTO.linha(a):'Rascunho, falta publicar',pausado:`Suspenso desde ${d}`,erro:a.motivo||(PEND(a)||{}).s||'Parou com um erro',precisa:a.motivo||(n===1&&(PEND(a)||{}).s)||`${n} ${n>1?'pedidos esperam':'pedido espera'} sua resposta`})[a.status]||''};
const np0=a=>window.PV?PV.byAgent(a.id).filter(x=>x.src==='need'&&!x.wait).length:0;
const STC={noar:'#4ADE80',rascunho:'#A3A3A3',pausado:'#B0B0B0',precisa:'#FBBF24',erro:'#F87171'};
/* o estado em uma linha, para as listas de js/achar.js: [texto, cor, pede atenção] */
window.HMX={estado(a){const n=a.status==='noar'?HN.semana(a).hoje:(np0(a)||a.unread||1);return [TXC.linha(a,n,fData(new Date(a.saved||Date.now()-864e5*2)).slice(0,5)),STC[a.status]||'#A3A3A3',/^(erro|precisa)$/.test(a.status)]}};
function card(a){const u=a.unread||0,dn=a.pron==='ela'?'a':'o',dd=a.pron==='ela'?'da':'do';
 const h=[...a.id].reduce((x,c)=>x+c.charCodeAt(0),0),cv=HN.semana(a).hoje;
 const SC=STC[a.status]||'#A3A3A3';
 const est=TXC.estado[a.status]||'',n=a.status==='noar'?cv:(np0(a)||u||1),agora=(TXC.agora[a.status]||(()=>''))(n);
 const ico={noar:'message-circle',rascunho:'pencil',pausado:'pause',precisa:'hand',erro:'triangle-alert'}[a.status]||'circle';
 const pend=window.PV?PV.byAgent(a.id).filter(x=>!x.wait):[],np=pend.length;const alerta=a.status==='erro'||a.status==='precisa';
 const bd=a.status==='rascunho'&&window.PRONTO?PRONTO.selo(a):alerta?`<span class="tc-bd tc-bd-${a.status}" aria-hidden="true">${ic(ico,'s')}<span>${a.status==='erro'?est:(np0(a)>1?`${np0(a)} pedidos`:'1 pedido')}</span></span>`:'';
 const pausado=a.status==='pausado'&&can('editar');
 const ax=pausado?`<div class="tc-ax tc-axs"><button class="tcx tcx-r" data-act="ag-resume" data-id="${a.id}" aria-label="Reativar ${dn} ${esc(a.name)}">${ic('play','s')}<span>Reativar</span></button><a class="tcx tcx-c" href="#agente-${a.id}" aria-label="Configurar ${dn} ${esc(a.name)}" data-tip="Configurar">${ic('settings','s')}</a></div>`:
 `<div class="tc-ax" role="group" aria-label="Ações rápidas ${dd} ${esc(a.name)}">
    <button class="tcx tcx-g" data-act="ag-call" data-id="${a.id}" aria-label="Ligar para ${dn} ${esc(a.name)}" data-tip="Ligar">${ic('phone','s')}</button>
    <button class="tcx tcx-p" data-act="hm-chat" data-id="${a.id}" aria-label="Conversar com ${dn} ${esc(a.name)}" data-tip="Conversar">${ic('message-circle','s')}${u&&a.status!=='precisa'?`<b class="tc-ub num" aria-label="${u} não lidas">${u}</b>`:''}</button>
    <a class="tcx tcx-c" href="#agente-${a.id}" aria-label="Configurar ${dn} ${esc(a.name)}" data-tip="Configurar">${ic('settings','s')}</a>
   </div>`;
 const sd=a.status==='pausado'?` <span class="tc-sd">${TXC.desde(fData(new Date(a.saved||Date.now()-864e5*2)).slice(0,5))}</span>`:'';
 const sc=agShort(a);
 return `<article data-vivo-area class="tc tc2 tc-${a.status} ${sc?'has-sc':''}" data-ac="${a.id}" data-sg="${a.status}:${np}:${u}:${a.status==='rascunho'&&window.PRONTO?PRONTO.falta(a).length:''}" style="--sc:${SC}">
  <div class="tc-fr">
   <a class="tc-ph" href="#agente-${a.id}" aria-label="${esc(TXC.abrir(a,est))}">${window.AGX&&!AGX.temFoto(a)?AGX.semFoto(a):face(a,320,'0')}</a>
   <span class="tc-nm" aria-hidden="true">${esc(a.name)}</span>${bd}
   <button class="tc-mn" data-act="pop" data-pop="agent" data-id="${a.id}" aria-label="Mais ações ${dd} ${esc(a.name)}" data-tip="Mais ações">${ic('ellipsis')}</button>
  </div>
  <div class="tc-in"><h4>${esc(a.name)} <span class="tc-rl">${esc(a.role)}</span></h4><span class="tc-now${alerta?' tc-al':''}">${alerta?ic(ico,'s'):'<i></i>'}<span class="tc-l">${TXC.linha(a,n,fData(new Date(a.saved||Date.now()-864e5*2)).slice(0,5))}</span></span>${ax}${sc}</div>
 </article>`
}


/* v3.23 Excluir time mostrando o que some e o que fica (refs: padrões de excluir do Primer, do GitHub; excluir time no Linear e no Atlassian) */
function hmDelBody(t,dest){const o=O(),ag=o.agents.filter(a=>a.team===t.id),ppl=[...new Set([...(t.gest||[]),...(t.users||[])])],apps=t.apps||[],others=o.teams.filter(x=>x!==t);window.__hmDel={dest};
 const row=(i,h,s,extra='')=>`<div class="hd-row"><span class="hd-i">${ic(i,'s')}</span><div class="hd-t"><b>${h}</b><span>${s}</span>${extra}</div></div>`;
 const faces=ag.length?`<span class="hd-faces">${ag.slice(0,6).map(a=>face(a,24)).join('')}</span>`:'';
 return `<p style="margin:0 0 12px">Veja o que muda antes de excluir. Dá para desfazer logo depois.</p>
 <div class="hd-box">
  ${row('bot',`${ag.length} ${ag.length===1?'IAgente':'IAgentes'}${ag.length?': '+ag.map(a=>esc(a.name)).join(', '):''}`,dest?`Vão para o time ${esc((TEAM(dest)||{}).name||'')} e continuam atendendo.`:'Ficam suspensos, sem time, até você colocá-los em outro.',faces)}
  ${ag.length&&others.length?`<div class="hd-dest" role="group" aria-label="Para onde vão os IAgentes">${others.map(x=>`<button type="button" class="chip" aria-pressed="${dest===x.id}" data-act="hm-deldest" data-v="${x.id}">${ic('arrow-right','s')}${esc(x.name)}</button>`).join('')}<button type="button" class="chip" aria-pressed="${!dest}" data-act="hm-deldest" data-v="">${ic('pause','s')}Deixar suspensos</button></div>`:''}
  ${row('users',`${ppl.length} ${ppl.length===1?'pessoa':'pessoas'}`,'Deixam de receber as conversas e os avisos deste time. Continuam no escritório.')}
  ${row('layout-grid',`${apps.length} ${apps.length===1?'app do time':'apps do time'}`,apps.length?'Saem do time e continuam em Apps.':'Nenhum app ligado a este time.')}
 </div>
 <div class="hd-keep">${ic('shield-check','s')}<span>Não some: as conversas, as tarefas, as bases de dados e o que cada IAgente aprendeu.</span></div>`}
window.hmDelBody=hmDelBody;
PAGES['inicio']=page;

/* popovers dos times */
POPS['hm-gest']=p=>{const t=TEAM(p.id),q=(st.hmq||'').toLowerCase(),ed=can('editar');const people=O().members.filter(m=>m.n.toLowerCase().includes(q));
 return `<div class="ph">Gestores do ${esc(t.name)}</div><div class="pin"><div class="search">${ic('search','s')}<input class="inp" id="hm-q" placeholder="Buscar pessoa" data-act-input="hm-q" value="${esc(st.hmq||'')}" aria-label="Buscar pessoa"></div></div>
 <div class="pl">${people.map(m=>`<label class="pi"><input type="checkbox" data-act-change="hm-gest" data-id="${t.id}" data-n="${esc(m.n)}" ${t.gest.includes(m.n)?'checked':''} ${ed?'':'disabled'} style="accent-color:var(--brand)">${face({name:m.n},26)}<span>${esc(m.n)}<span class="sub">${esc(m.c)}</span></span></label>`).join('')}</div>
 <div class="txt">${ed?'Gestores ajustam os IAgentes do time e recebem os avisos dele. Cada marcação já fica salva.':LOCK_EDIT}</div>`};
POPS['hm-users']=p=>{const t=TEAM(p.id),ed=can('editar');return `<div class="ph">Pessoas no ${esc(t.name)}</div><div class="txt">Conversam com os IAgentes do time e recebem as conversas que eles passam para a equipe.</div>
 <div class="pl">${O().members.map(m=>{const g=t.gest.includes(m.n);return `<label class="pi ${g?'dis':''}"><input type="checkbox" data-act-change="hm-user" data-id="${t.id}" data-n="${esc(m.n)}" ${t.users.includes(m.n)||g?'checked':''} ${g||!ed?'disabled':''} style="accent-color:var(--brand)">${face({name:m.n},26)}<span>${esc(m.n)}<span class="sub">${g?'Já é gestor deste time':esc(m.c)}</span></span></label>`}).join('')}</div>`};
POPS['hm-reach']=p=>{const t=TEAM(p.id),ed=can('editar');return `<div class="ph">O que os IAgentes do ${esc(t.name)} veem</div>
 ${[['rede','Toda a rede','Dados de todas as unidades, como vendas e clientes de cada loja.'],['unidade','Só esta unidade','Só os dados da unidade onde o time está.']].map(([v,n,d])=>`<button class="pi ${ed?'':'dis'}" data-act="${ed?'hm-reach':'locked'}" data-id="${t.id}" data-v="${v}" data-why="${LOCK_EDIT}">${ic(v==='rede'?'building-2':'building','s')}<span>${n}<span class="sub">${d}</span></span>${t.reach===v?`<span class="ck">${ic('check')}</span>`:''}</button>`).join('')}
 ${t.reach==='rede'&&O().id==='sabor'?`<hr><div class="txt" style="color:var(--warn-ink)">${ic('triangle-alert','s')} A Loja Pampulha ainda não tem cadastro de unidade, então “Só esta unidade” não vale para ela.</div><a class="pi" href="#config-geral" data-act="closepop">${ic('arrow-right','s')}Completar o cadastro da unidade</a>`:''}
 <div class="txt">A mudança vale na hora para todos os IAgentes do time.</div>`};
POPS['hm-team']=p=>{const t=TEAM(p.id),o=O(),i=o.teams.indexOf(t);
 if(!can('editar'))return `<button class="pi" data-act="hm-min" data-id="${t.id}">${ic(t.min?'eye':'eye-off')}${t.min?'Mostrar IAgentes':'Esconder IAgentes'}</button><button class="pi dis" data-act="locked" data-why="${LOCK_EDIT}">${ic('lock')}<span>Renomear, mover e excluir<span class="sub">${LOCK_EDIT}</span></span></button>`;
 return `<button class="pi" data-act="hm-rename" data-id="${t.id}">${ic('pencil')}Renomear</button>
 <button class="pi" data-act="hm-move" data-id="${t.id}" data-d="-1" ${i===0?'disabled':''}>${ic('chevron-up')}Mover para cima</button>
 <button class="pi" data-act="hm-move" data-id="${t.id}" data-d="1" ${i===o.teams.length-1?'disabled':''}>${ic('chevron-down')}Mover para baixo</button>
 <button class="pi" data-act="hm-min" data-id="${t.id}">${ic(t.min?'eye':'eye-off')}${t.min?'Mostrar IAgentes':'Esconder IAgentes'}</button><hr>
 <button class="pi danger" data-act="hm-delteam" data-id="${t.id}">${ic('trash-2')}Excluir time</button>`};
Object.assign(INPUTS,{'hm-q'(el){st.hmq=el.value;const p=document.getElementById('pop');if(p){p.innerHTML=POPS['hm-gest'](st.pop);const i=document.getElementById('hm-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}});
Object.assign(CHANGES,{
 'hm-gest'(el){const t=TEAM(el.dataset.id),n=el.dataset.n;t.gest=el.checked?[...t.gest,n]:t.gest.filter(x=>x!==n);if(!t.gest.length){t.gest=[n];el.checked=true;toast('O time precisa de ao menos um gestor.');return}toast(`${n} ${el.checked?'agora é':'deixou de ser'} gestor do ${t.name}. Salvo.`)},
 'hm-user'(el){const t=TEAM(el.dataset.id),n=el.dataset.n;t.users=el.checked?[...t.users,n]:t.users.filter(x=>x!==n);toast(`${n} ${el.checked?'entrou no':'saiu do'} ${t.name}. Salvo.`)}
});

/* gavetas */
DRAWERS['hm-need']=d=>{const n=O().needs.find(x=>x.id===d.id);if(!n)return null;const a=AG(n.ag[0]);
 if(n.kind==='parado')return {t:`Pergunta ${a.pron==='ela'?'da':'do'} ${a.name}`,icon:'message-circle',b:`<div class="row" style="gap:12px;margin-bottom:16px">${face(a,48)}<div><b>${esc(a.name)}</b><div class="small">${esc(a.role)} · perguntou ${window.PV?PV.items().find(i=>i.id==='n:'+n.id)?.age||'hoje':'hoje'}</div></div></div><div class="consq">${esc(n.text)}</div>
  <fieldset style="border:0;padding:0;margin:0 0 14px"><legend class="small" style="margin-bottom:8px">Sua resposta</legend>${n.opts.map((x,i)=>`<label class="choice" style="margin-bottom:8px"><input type="radio" name="hm-opt" value="${esc(x)}"><b>${esc(x)}</b></label>`).join('')}</fieldset>
  <div class="field"><label for="hm-nt">Quer explicar algo? (opcional)</label><textarea class="inp" id="hm-nt" placeholder="Exemplo: priorize o prazo, a festa é dia 10"></textarea></div><p class="err" id="hm-er" role="alert" hidden></p><p class="small">${ic('info','s')} Depois de responder, ${a.pron==='ela'?'ela':'ele'} volta ao trabalho e o aviso sai do Início.</p>`,
  f:`<button class="btn g" data-act="closedrawer">Agora não</button><button class="btn p" data-act="hm-answer" data-id="${n.id}">Enviar resposta</button>`};
 if(n.kind==='falha')return {t:'Relatório de leads da Luna',icon:'triangle-alert',b:`<dl class="kv" style="margin-bottom:16px"><dt>O que aconteceu</dt><dd>A Luna tentou ler os leads da semana e o CRM recusou o acesso.</dd><dt>O impacto</dt><dd>O relatório de segunda não sai.</dd><dt>Como resolver</dt><dd>Dar à Luna acesso de leitura ao CRM, ou pausar esta rotina.</dd></dl><details><summary class="small" style="cursor:pointer">Ver registro técnico</summary><pre class="small" style="white-space:pre-wrap;background:var(--s2);padding:12px;border-radius:var(--r2);margin-top:8px">leitura do CRM negada · rotina relatório de leads · ${fData(new Date())} 06:00</pre></details>`,
  f:`<button class="btn g" data-act="hm-pauseroutine" data-id="${n.id}">Pausar rotina</button><button class="btn p" data-act="hm-access" data-id="${n.id}">Dar acesso ao CRM</button>`};
 return {t:'Roteiro de boas-vindas',icon:'users',b:`<div class="row" style="gap:6px;margin-bottom:14px">${n.ag.map(i=>face(i,40)).join('')}</div><p class="muted" style="margin-bottom:14px">${esc(n.text)}</p><fieldset style="border:0;padding:0;margin:0"><legend class="small" style="margin-bottom:8px">Escolha o arquivo na Biblioteca</legend>${['Roteiro de boas-vindas 2027','Roteiro de boas-vindas (antigo)','Manual da loja'].map((x,i)=>`<label class="choice" style="margin-bottom:8px"><input type="radio" name="hm-arq" value="${x}">${ic('file-text','s')}<b>${x}</b></label>`).join('')}</fieldset><p class="err" id="hm-er" role="alert" hidden></p>`,
  f:`<button class="btn g" data-act="closedrawer">Agora não</button><button class="btn p" data-act="hm-answer" data-id="${n.id}">Enviar aos ${n.ag.length}</button>`};
};
DRAWERS['hm-goal']=()=>{const g=O().goal||{t:'',p:0,prazo:''};return {t:'Meta do escritório',icon:'target',b:`<div class="field"><label for="gl-t">Meta</label><input class="inp" id="gl-t" value="${esc(g.t)}" placeholder="Exemplo: responder 90% dos clientes em até 5 minutos"></div><div class="field"><label for="gl-p">Prazo</label><input class="inp" id="gl-p" value="${esc(g.prazo)}" placeholder="dd/mm/aaaa"></div><p class="small">O progresso é calculado pelo sistema a partir das conversas. Se o prazo passar antes de 100%, a meta aparece como atrasada.</p>`,f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="hm-savegoal">Salvar meta</button>`}};

/* modais */
MODALS['hm-newteam']=m=>({t:'Novo time',b:`<div class="field"><label for="nt-n">Nome do time</label><input class="inp ${m.err?'bad':''}" id="nt-n" placeholder="Exemplo: Compras">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao time.</span>`:''}</div><p class="small">Você entra como gestor. Depois coloque pessoas e IAgentes nele.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="hm-createteam">Criar time</button>`});
MODALS['hm-newagent']=m=>{const tm=TEAM(m.team);
 if(!m.manual)return {t:`Novo IAgente no time ${tm.name}`,b:`<p>Escolha como começar. Nada é criado antes de você revisar.</p>
  <button class="choice" style="width:100%;text-align:left;margin-bottom:10px" data-act="hm-viaiara">${face(IARA,44)}<span><b>Montar com a Iara (recomendado)</b><span>Conte com suas palavras o que você precisa. Ela monta uma proposta para você revisar e ajustar.</span></span></button>
  <button class="choice" style="width:100%;text-align:left" data-act="hm-manual"><span class="ic-tile" style="width:44px;height:44px;border-radius:50%">${ic('square-pen')}</span><span><b>Começar do zero</b><span>Escolha um modelo e preencha nome e cargo. O resto você configura depois.</span></span></button>
  <button class="choice" style="width:100%;text-align:left;margin-top:10px" data-act="hm-store"><span class="ic-tile" style="width:44px;height:44px;border-radius:50%">${ic('store')}</span><span><b>Escolher um IAgente pronto</b><span>Já vem com tarefas e skills. Você só ajusta o nome e o jeito de falar.</span></span></button>
  <button class="choice" style="width:100%;text-align:left;margin-top:10px" data-act="hm-import"><span class="ic-tile" style="width:44px;height:44px;border-radius:50%">${ic('import')}</span><span><b>Trazer de outra plataforma</b><span>Já tem um GPT, um bot no Blip, no Typebot ou no Wati? Cole as instruções e envie os arquivos. A Iara monta o rascunho.</span></span></button>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button>`};
 const arch=[['atend','Atendimento','Responde clientes e tira dúvidas','headphones'],['vendas','Vendas','Qualifica contatos e agenda conversas','handshake'],['suporte','Suporte','Resolve problemas e abre chamados','life-buoy'],['oper','Operações','Faz pedidos, compras e controles','package'],['branco','Em branco','Você define tudo','square-pen']];
 return {wide:1,t:`Novo IAgente no time ${tm.name}`,b:`<fieldset style="border:0;padding:0;margin:0 0 16px"><legend class="small" style="margin-bottom:8px">Modelo</legend><div class="grid2">${arch.map(([k,n,d,i])=>`<label class="choice"><input type="radio" name="hm-arch" value="${k}" ${(m.arch||'atend')===k?'checked':''}><span><b>${ic(i,'s')} ${n}</b><span>${d}</span></span></label>`).join('')}</div></fieldset>
  <div class="grid2"><div class="field"><label for="na-n">Nome</label><input class="inp ${m.err==='n'||m.err==='dup'?'bad':''}" id="na-n" value="${esc(m.n||'')}" placeholder="Exemplo: Bento">${m.err==='n'?`<span class="err">${ic('circle-alert','s')}Dê um nome ao IAgente. Exemplo: Bento.</span>`:m.err==='dup'?`<span class="err">${ic('circle-alert','s')}Já existe um ${esc(m.n)} neste escritório. Escolha outro nome.</span>`:''}</div>
  <div class="field"><label for="na-c">Cargo</label><input class="inp ${m.err==='c'?'bad':''}" id="na-c" value="${esc(m.c||'')}" placeholder="Exemplo: Atendente de WhatsApp">${m.err==='c'?`<span class="err">${ic('circle-alert','s')}Diga o cargo. Ajuda a equipe a saber o que ele faz.</span>`:''}</div></div>
  <div class="field"><span class="lbl">Como tratar o IAgente</span><div class="row">${[['ele','Ele'],['ela','Ela'],['neutro','Neutro']].map(([v,l])=>`<label class="choice" style="padding:9px 14px"><input type="radio" name="hm-pr" value="${v}" ${(m.pr||'ele')===v?'checked':''}>${l}</label>`).join('')}</div></div>`,
  f:`<button class="btn g" data-act="hm-back">Voltar</button><button class="btn p" data-act="hm-createmanual">Criar rascunho</button>`}
};

/* proposta da Iara */
IARA_RULES.push((text,ctx,base)=>{
 let c=ctx;
 if(!(c&&c.kind==='criar')&&/(crie|criar|novo|nova|quero um)/i.test(text)&&/(iagente|agente)/i.test(text)&&O().teams.length)c={kind:'criar',team:O().teams[0].id};
 if(!(c&&c.kind==='criar'))return null;
 const tm=TEAM(c.team);
 st.proposal={team:c.team,name:'Mel',role:'Atendente de encomendas',pron:'ela',photo:'img/iagentes/mel/foto.webp',from:text};
 return {...base,t:`Montei uma proposta para o time ${tm?tm.name:''} a partir do que você escreveu. Ainda não criei nada: revise e ajuste antes.`,proposal:st.proposal}
});
TITLES['novo-iagente']='Proposta de IAgente';
PAGES['novo-iagente']=()=>{const p=st.proposal;
 if(!p)return emptyState('sparkles','Nenhuma proposta aberta','Peça à Iara para montar um IAgente a partir de um time no Início.',`<a class="btn p" href="#inicio">Ir para o Início</a>`);
 const t=TEAM(p.team);
 const B=[['user','Identidade','Simpática, fala de um jeito leve e trata o cliente por você.'],['list-checks','Instruções','Anota encomendas de bolos e salgados, confirma dia e horário de retirada e avisa a loja.'],['book-open','O que sabe','Cardápio de 2027 e as perguntas frequentes que já estão na Biblioteca.'],['message-circle','Onde atende','WhatsApp da loja (precisa conectar) e chat do site.'],['clock','O que faz sozinho','Lista de encomendas do dia seguinte, toda tarde às 17h. Falta dizer para quem vai.'],['message-square','Você pediu',`“${esc(p.from)}”`]];
 return `${pageHead('sparkles','Proposta de IAgente','A Iara montou isto a partir do que você escreveu. Nada foi criado ainda.','',[['inicio','Início'],['novo-iagente','Proposta']])}
 <div class="hm-steps" style="max-width:640px;margin-bottom:28px">${['Conversar','Revisar a proposta','Testar','Publicar'].map((s,i)=>`<span class="${i<1?'done':i===1?'cur':''}"><i></i>${s}</span>`).join('')}</div>
 <section class="card pad pp"><img src="${p.photo}" alt="">
  <div><div class="grid2"><div class="field"><label for="pp-n">Nome</label><input class="inp" id="pp-n" data-bind="proposal.name" value="${esc(p.name)}"></div><div class="field"><label for="pp-c">Cargo</label><input class="inp" id="pp-c" data-bind="proposal.role" value="${esc(p.role)}"></div></div>
  <p class="small">${ic('info','s')} Vai entrar no time <b style="color:var(--t1)">${esc(t?t.name:'')}</b> como rascunho. Ninguém de fora vê até você publicar.</p></div></section>
 <div class="sec-title">O que a Iara propôs</div>
 <div class="pblocks">${B.map(([i,h,d])=>`<div><h3>${ic(i,'s')}${h}</h3><p>${d}</p></div>`).join('')}</div>
 <div class="row" style="justify-content:flex-end;margin-top:24px"><button class="btn g" data-act="hm-discardprop">Descartar proposta</button><button class="btn p" data-act="hm-createprop">${ic('check','s')}Criar rascunho</button></div>`};
SEARCH.push(()=>O().teams.map(t=>['inicio',`Time ${t.name}`,'users','Times']));

function newAgent(o){const id=(o.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')||'iagente')+Date.now().toString(36).slice(-3);
 O().agents.push({id,team:o.team,name:o.name,role:o.role,pron:o.pron,status:'rascunho',saved:Date.now(),photo:o.photo||'',unread:0,tint:'#383838',b:o.b||agentBlocks({faz:{tarefas:[],regras:[]},sabe:{itens:[],memoria:false},onde:{canais:[{id:'site',n:'Chat do site',ok:false}],boas:'Oi! Como posso ajudar?'},sozinho:{rotinas:[]}})});return id}
window.hoNewAgent=newAgent;

Object.assign(A,{
 'hm-need'(el){openDrawer({k:'hm-need',id:el.dataset.id})},
 'hm-answer'(el){const n=O().needs.find(x=>x.id===el.dataset.id);if(!n)return;const g=n.kind==='grupo',r=document.querySelector('.drawer input[name='+(g?'hm-arq':'hm-opt')+']:checked'),tx=(document.getElementById('hm-nt')||{}).value||'';
  if(!r&&!tx.trim()){const e=document.getElementById('hm-er');if(e){e.hidden=false;e.textContent=g?'Escolha um arquivo.':'Escolha uma opção ou escreva a sua resposta.'}return}
  st.drawer=null;render();PV.resolve('n:'+n.id,g?'arq':r?(/^Espere/.test(r.value)?'later':'opt'):'texto',r?r.value:tx.trim())},
 'hm-access'(el){st.drawer=null;render();PV.resolve('n:'+el.dataset.id,'acesso')},
 'hm-pauseroutine'(el){st.drawer=null;render();PV.resolve('n:'+el.dataset.id,'pausar')},
 'hm-goal'(){if(!can('editar')){toast(LOCK_EDIT);return}openDrawer({k:'hm-goal'});focusSoon('#gl-t')},
 'hm-savegoal'(){const o=O(),t=document.getElementById('gl-t').value.trim(),p=document.getElementById('gl-p').value.trim();if(!t){toast('Escreva a meta antes de salvar.');focusSoon('#gl-t');return}
  if(p&&!(window.TKX?TKX.parseD(p):/^\d{2}\/\d{2}\/\d{4}$/.test(p))){const i=document.getElementById('gl-p');i.classList.add('bad');let e=document.getElementById('gl-er');if(!e){e=document.createElement('span');e.id='gl-er';e.className='err';e.setAttribute('role','alert');i.after(e)}e.textContent='Esta data não existe. Use dd/mm/aaaa, por exemplo '+fData(plusDays(30))+'.';i.focus();return}
  const old=o.goal;o.goal={t,p:old?old.p:0,prazo:p||'sem prazo'};st.drawer=null;toast('Meta salva',()=>{o.goal=old;render()});render()},
 'hm-panel-min'(){st.hmPanelMin=!st.hmPanelMin;render()},
 'hm-vid'(){const v=document.getElementById('in-video');if(v){try{v.pause()}catch(e){}}const on=!st.hmVid;st.hmVid=on;render();
  const e=document.getElementById('in');if(e&&!RM())e.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
  const b=e&&e.querySelector('.in-vt');if(b)b.focus({preventScroll:true});
  if(on){const nv=document.getElementById('in-video');if(nv){const pr=nv.play();if(pr&&pr.catch)pr.catch(()=>{})}}},
 'hm-rename'(el){st.pop=null;st.editing='team:'+el.dataset.id;tmPatch(el.dataset.id);setTimeout(()=>{const i=document.getElementById('tn-'+el.dataset.id);if(i){i.focus({preventScroll:true});const n=i.value.length;i.setSelectionRange(n,n)}},30)},
 'hm-cancel'(){const id=String(st.editing||'').replace(/^team:/,'');st.editing=null;tmPatch(id)},
 'hm-min'(el){const t=TEAM(el.dataset.id);t.min=!t.min;st.pop=null;render()},
 'hm-move'(el){const o=O(),t=TEAM(el.dataset.id),i=o.teams.indexOf(t),j=i+ +el.dataset.d;if(j<0||j>=o.teams.length)return;o.teams.splice(i,1);o.teams.splice(j,0,t);st.pop=null;tmOrder(t.id);toast(`Time ${t.name} movido para ${j<i?'cima':'baixo'}`,soft(()=>{o.teams.splice(j,1);o.teams.splice(i,0,t);tmOrder(t.id)}))},
 'hm-reach'(el){const t=TEAM(el.dataset.id),old=t.reach;t.reach=el.dataset.v;st.pop=null;render();toast(`Os IAgentes do ${t.name} agora veem ${t.reach==='rede'?'toda a rede':'só esta unidade'}.`,()=>{t.reach=old;render()})},
 'hm-delteam'(el){const t=TEAM(el.dataset.id),o=O();st.pop=null;const others=o.teams.filter(x=>x!==t);const dest=others[0]?others[0].id:'';
  confirmBox({t:`Excluir o time ${t.name}?`,body:hmDelBody(t,dest),dest,tid:t.id,type:t.name,ok:'Excluir time',danger:1},
  ()=>{const m=window.__hmDel||{},d=m.dest;const i=o.teams.indexOf(t);o.teams.splice(i,1);const ag=o.agents.filter(a=>a.team===t.id),prev=ag.map(a=>[a.status,a.team]);
   const to=d?TEAM(d):null;ag.forEach(a=>{if(to){a.team=to.id}else a.status='pausado'});
   toast(to?`Time ${t.name} excluído. ${ag.length} ${ag.length===1?'IAgente foi':'IAgentes foram'} para ${to.name}.`:`Time ${t.name} excluído. ${ag.length} ${ag.length===1?'IAgente ficou suspenso':'IAgentes ficaram suspensos'}.`,()=>{o.teams.splice(i,0,t);ag.forEach((a,k)=>{a.status=prev[k][0];a.team=prev[k][1]});render()})})},
 'hm-deldest'(el){const m=st.modal;if(!m||m.k!=='confirm')return;m.dest=el.dataset.v;window.__hmDel={dest:m.dest};const t=TEAM(m.tid);m.body=hmDelBody(t,m.dest);const inp=document.getElementById('cf-t'),v=inp?inp.value:'';render();const i2=document.getElementById('cf-t');if(i2&&v){i2.value=v;i2.dispatchEvent(new Event('input',{bubbles:true}))}},
 'hm-newteam'(){if(!can('editar')){toast(LOCK_EDIT);return}openModal({k:'hm-newteam'});focusSoon('#nt-n')},
 'hm-createteam'(){const n=document.getElementById('nt-n').value.trim();if(!n){st.modal.err=1;render();focusSoon('#nt-n');return}O().teams.push({id:'t'+Date.now().toString(36),name:n,gest:['Você'],users:[],reach:'unidade',min:false,apps:[]});st.modal=null;render();toast(`Time ${n} criado`)},
 'hm-chat'(el){openChat(el.dataset.id)},
 'hm-newagent'(el){openModal({k:'hm-newagent',team:el.dataset.team})},
 'hm-viaiara'(){const team=st.modal.team,tm=TEAM(team);st.modal=null;openIara(`Quero um IAgente para o time ${tm.name} que `,{kind:'criar',team})},
 'hm-store'(){st.modal=null;go('loja-iagentes')},
 'hm-manual'(){st.modal.manual=1;render();focusSoon('#na-n')},
 'hm-back'(){st.modal.manual=0;st.modal.err=0;render()},
 'hm-createmanual'(){const m=st.modal,n=document.getElementById('na-n').value.trim(),c=document.getElementById('na-c').value.trim();
  m.n=n;m.c=c;m.arch=document.querySelector('input[name=hm-arch]:checked')?.value;m.pr=document.querySelector('input[name=hm-pr]:checked')?.value;
  if(!n){m.err='n';render();focusSoon('#na-n');return}
  if(O().agents.some(a=>a.name.toLowerCase()===n.toLowerCase())){m.err='dup';render();focusSoon('#na-n');return}
  if(!c){m.err='c';render();focusSoon('#na-c');return}
  const id=newAgent({team:m.team,name:n,role:c,pron:m.pr||'ele'});st.modal=null;go('agente-'+id);toast(`Rascunho ${m.pr==='ela'?'da':'do'} ${n} criado no time ${TEAM(m.team).name}`)},
 'hm-discardprop'(){const p=st.proposal;st.proposal=null;go('inicio');toast('Proposta descartada',()=>{st.proposal=p;go('novo-iagente')})},
 'hm-createprop'(){const p=st.proposal,n=(p.name||'').trim();if(!n){toast('Dê um nome ao IAgente antes de criar.');focusSoon('#pp-n');return}
  if(O().agents.some(a=>a.name.toLowerCase()===n.toLowerCase())){toast(`Já existe um ${n} neste escritório. Escolha outro nome.`);focusSoon('#pp-n');return}
  const id=newAgent({team:p.team,name:n,role:p.role,pron:p.pron,photo:p.photo,b:agentBlocks({quem:{tom:'Simpática e leve. Trata o cliente por você.',voz:'Voz animada, português do Brasil'},faz:{tarefas:['Anotar encomendas de bolos e salgados','Confirmar dia e horário de retirada','Avisar a loja de cada encomenda'],regras:['Não promete entrega em domicílio']},sabe:{itens:[{t:'file-text',n:'Cardápio de 2027 (PDF)',f:'Atualizado há 3 dias'},{t:'book-open',n:'Perguntas frequentes (14)',f:'Atualizado há 9 dias'}],memoria:true},onde:{canais:[{id:'wa',n:'WhatsApp',ok:false},{id:'site',n:'Chat do site',ok:true}],boas:`Oi! Sou a ${n}, cuido das encomendas.`},sozinho:{rotinas:[{n:'Lista de encomendas de amanhã',q:'Todo dia, 17h',para:''}]}})});
  st.proposal=null;st.chat.ctx=null;go('agente-'+id);toast(`Rascunho da ${n} criado. Falta conectar o WhatsApp e dizer para quem vai a lista.`)}
});
Object.assign(FORMS,{'hm-rename'(f){const t=TEAM(f.dataset.id),v=f.querySelector('input').value.trim();if(!v){toast('O time precisa de um nome.');return}const old=t.name;t.name=v;st.editing=null;tmPatch(t.id);toast('Nome do time salvo',soft(()=>{t.name=old;tmPatch(t.id)}))}});

/* v3.12 apps do time: abrir, menu, criar a partir de modelo */
DRAWERS['hm-app']=d=>{const {t,n}=APP(d.id);if(!n)return null;const m=appMeta(n),col=AC[m.c];
 const mx=m.d?Math.max(...m.d):1,mn=m.d?Math.min(...m.d):0,DW=[6,5,4,3,2,1].map(k=>['dom','seg','ter','qua','qui','sex','sáb'][new Date(Date.now()-k*864e5).getDay()]).concat('hoje');
 return {t:n,icon:m.i,b:`<div class="ta-dv" style="--ac:${col}"><p class="small">App do time ${esc(t.name)} · ${esc(m.a)}</p>
  ${m.n!=null?`<p class="ta-dn"><span class="num">${m.n}</span> <span>${esc(m.l)}</span></p>
  <div class="ta-dbars" role="img" aria-label="Últimos 7 dias">${m.d.map((x,k)=>`<span><i style="--h:${(.2+.8*(x-mn)/((mx-mn)||1)).toFixed(2)};--k:${k}" class="${k===6?'td':''}"></i><em>${DW[k]}</em></span>`).join('')}</div>`
  :`<p class="ta-dn"><span>Ainda sem uso</span></p><p class="muted">O app está pronto. Quando o time começar a usar, o número de hoje aparece aqui e no cartão do Início.</p>`}
  <p class="hx-lb" style="margin-top:22px">Quem usa</p><div class="ta-dwho">${m.w.map(x=>`<span>${face({name:x},28)}${esc(x)}</span>`).join('')}</div></div>`,
 f:`<button class="btn g" data-act="hm-appchg" data-id="${d.id}">${ic('sparkles','s')}Pedir mudança à Iara</button><a class="btn p" href="#apps" data-act="closedrawer">Abrir em Apps${ic('arrow-right','s')}</a>`}};
POPS['hm-app']=p=>{const {t,i,n}=APP(p.id);if(!n)return '';const ed=can('editar'),L=t.apps.length;
 return `<div class="ph">${esc(n)}</div><button class="pi" data-act="hm-app" data-id="${p.id}">${ic('external-link')}Abrir</button>
 ${ed&&i>0?`<button class="pi" data-act="hm-apptop" data-id="${p.id}">${ic('pin')}${L>6?'Levar para o topo':'Pôr em destaque'}</button>`:''}
 <button class="pi" data-act="hm-appchg" data-id="${p.id}">${ic('sparkles')}Pedir mudança à Iara</button>
 ${ed?`<hr><button class="pi" data-act="hm-apprm" data-id="${p.id}">${ic('minus')}<span>Tirar do time<span class="sub">O app continua em Apps</span></span></button>`:''}`};
MODALS['hm-newapp']=m=>{const t=TEAM(m.team),have=new Set(t.apps||[]),list=TPLS.filter(x=>!have.has(x[0])).slice(0,4);
 return {wide:1,t:`Novo app para o ${t.name}`,b:`<p class="muted" style="margin-bottom:16px">Comece por um modelo. Ele entra no time na hora e você ajusta depois com a Iara.</p>
  <div class="ta-tps">${list.map(([nm,i,c,d])=>`<button class="ta-tp" data-act="hm-apptpl" data-id="${t.id}" data-n="${esc(nm)}" style="--ac:${AC[c]}"><span class="ta-ic" aria-hidden="true">${ic(i)}</span><b>${esc(nm)}</b><span>${esc(d)}</span><span class="ta-use">Usar este modelo${ic('arrow-right','s')}</span></button>`).join('')}</div>
  <div class="ta-or"><span>Prefere contar com suas palavras?</span><button class="btn s" data-act="hm-appiara" data-id="${t.id}">${face(AG('iara')||IARA,22)}Descrever para a Iara</button></div>`,
  f:`<button class="btn g" data-act="closemodal">Cancelar</button>`}};
const born=n=>{hmBorn=n;setTimeout(()=>{if(hmBorn===n)hmBorn=''},900)};
Object.assign(A,{
 'hm-app'(el){st.pop=null;openDrawer({k:'hm-app',id:el.dataset.id})},
 'hm-appsmore'(el){const m=st.hmAppsOpen=st.hmAppsOpen||{},id=el.dataset.id;m[id]=!m[id];hmOpened=m[id]?id:'';render();hmOpened=''},
 'hm-appchg'(el){const {t,n}=APP(el.dataset.id);st.pop=null;st.drawer=null;openIara(`No app ${n} do time ${t.name}, quero `)},
 'hm-apptop'(el){const {t,i,n}=APP(el.dataset.id);st.pop=null;t.apps.splice(i,1);t.apps.unshift(n);born(n);render();toast(`${n} em destaque`,()=>{const k=t.apps.indexOf(n);if(k>=0){t.apps.splice(k,1);t.apps.splice(i,0,n)}render()})},
 'hm-apprm'(el){const {t,i,n}=APP(el.dataset.id);st.pop=null;t.apps.splice(i,1);render();toast(`${n} saiu do time`,()=>{t.apps.splice(i,0,n);born(n);render()})},
 'hm-newapp'(el){if(!can('editar')){toast(LOCK_EDIT);return}openModal({k:'hm-newapp',team:el.dataset.id})},
 'hm-appiara'(el){const t=TEAM(el.dataset.id);st.modal=null;openIara(`Quero um app para o time ${t.name} que `)},
 'hm-apptpl'(el){if(!can('editar')){toast(LOCK_EDIT);return}const t=TEAM(el.dataset.id),n=el.dataset.n;if(t.apps.includes(n)){toast(`${n} já está no ${t.name}`);return}
  t.apps.push(n);st.modal=null;born(n);render();toast(`App ${n} criado`,()=>{const k=t.apps.indexOf(n);if(k>=0)t.apps.splice(k,1);render()})},
 /* primeiros passos */
 'in-sthide'(){const s=STP();s.hide=1;const e=document.getElementById('in-st');const z=()=>render();if(e&&!RM()){const h=e.offsetHeight;e.style.overflow='clip';e.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:240,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'}).onfinish=z}else z();
  toast('Primeiros passos escondidos',()=>{s.hide=0;render()})},
 'in-step'(el){const k=el.dataset.k,o=O(),s=STP();if(el.getAttribute('aria-disabled')==='true'){toast('Crie o primeiro IAgente e este passo libera.');return}
  if(k==='time'){s.done.time=1;s.fresh='time';if(window.ACHA)ACHA.zera();render();s.fresh='';if(o.teams.length)jump('team-'+o.teams[0].id)}
  else if(k==='iara'){s.done.iara=1;openIara('')}
  else if(k==='pv'){s.done.pv=1;go('pra-voce')}
  else if(k==='pub'){const a=(s.dr&&AG(s.dr))||draftAg()||o.agents[0];if(!a)return;s.dr=a.id;go('agente-'+a.id)}
  else if(k==='gente'){A.invite(el)}
  else if(!can('editar')){toast(LOCK_EDIT)}
  else if(!o.teams.length){A['hm-newteam'](el)}
  else{if(k==='mais')s.done.mais=1;openModal({k:'hm-newagent',team:o.teams[0].id})}}
});

/* ---------- atalhos do que cada IAgente e cada time tem ligado (pedido 6 do Marco): CRM, Painel, App, sempre nesta ordem.
   Só aparece o que existe. Abre na mesma gaveta dos apps, com troca rápida no alto. Quem não edita nem responde não vê o CRM. ---------- */
const AGAPP={bento:['pedidos','agenda'],gui:['estoque'],rita:['precos'],otto:['pesquisa']},AGPN={luna:'geral',rita:'vendas'},TMPN={atend:'geral',com:'vendas',rec:'geral'};
const crmOk=id=>!!(window.CRM_PIPE&&can('responder')&&CRM_PIPE.has(id));
const apList=()=>{const k=O().id+':apps';if(!st.m[k]&&PAGES.apps)PAGES.apps();return (st.m[k]||{list:[]}).list};
const pnBoard=id=>{const k=O().id+':painel';if(!st.m[k]&&PAGES.painel)PAGES.painel();return ((st.m[k]||{}).boards||[]).find(b=>b.id===id)};
function scOf(id){const [t,r]=id.split(':'),out=[];
 if(t==='a'){const a=AG(r);if(!a)return out;if(crmOk(r))out.push({k:'crm',i:'kanban',l:'CRM',n:CRM_PIPE.count(r)});if(AGPN[r]&&pnBoard(AGPN[r]))out.push({k:'pn',i:'gauge',l:'Painel'});
  (AGAPP[r]||[]).map(x=>apList().find(z=>z.id===x)).filter(x=>x&&x.st!=='rasc').forEach(x=>out.push({k:'ap-'+x.id,i:x.i,l:'App',full:x.n}))}
 else{const ags=O().agents.filter(a=>a.team===r&&crmOk(a.id));if(ags.length)out.push({k:'crm',i:'kanban',l:'CRM',n:ags.reduce((s,a)=>s+CRM_PIPE.count(a.id),0)});if(TMPN[r]&&pnBoard(TMPN[r]))out.push({k:'pn',i:'gauge',l:'Painel'})}
 return out}
/* no toque, CRM, Painel e App do IAgente ficam nos três pontos do cartão; o CRM já tem a linha dele no menu */
window.agLigado=id=>scOf('a:'+id).filter(x=>x.k!=='crm');
function agShort(a){const L=scOf('a:'+a.id);if(!L.length)return '';const seen=new Set(),S=L.filter(x=>{const g=x.k.slice(0,2);if(seen.has(g))return false;seen.add(g);return true});
 return `<div class="tc-sc" role="group" aria-label="O que ${art(a)} ${esc(a.name)} tem ligado">${S.map(x=>`<button data-act="at-open" data-id="a:${a.id}" data-k="${x.k}" aria-label="${x.full?`App ${esc(x.full)}`:x.l+(x.n!=null?`, ${x.n} ${x.n===1?'lead':'leads'}`:'')}, de ${esc(a.name)}"${x.full?` data-tip="${esc(x.full)}"`:''}>${ic(x.i,'s')}<span>${x.l}</span>${x.n!=null?`<b class="num">${x.n}</b>`:''}</button>`).join('')}</div>`}
function tmShort(t){const L=scOf('t:'+t.id);return L.length?`<div class="tm-sc" role="group" aria-label="Atalhos do time ${esc(t.name)}">${L.map(x=>`<button data-act="at-open" data-id="t:${t.id}" data-k="${x.k}">${ic(x.i,'s')}${x.l}${x.n!=null?` <b class="num">${x.n}</b>`:''}</button>`).join('')}</div>`:''}
const rs0=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
/* os números vêm do próprio Painel: PNX.resumo(id) quando a tela oferecer; até lá, os três primeiros blocos com número da página dele */
function pnRes(id){if(window.PNX&&PNX.resumo)return PNX.resumo(id);const b=pnBoard(id),S=st.m[O().id+':painel'];if(!b)return [];const cur=S.cur,d=document.createElement('div');try{d.innerHTML=PAGES['painel-'](id)}catch(e){}S.cur=cur;
 return [...d.querySelectorAll('.pn-b')].map(e=>{const v=e.querySelector('.pn-kv b.num,.pn-kv b');return v?{n:(e.querySelector('h3')||{}).textContent.trim(),v:v.textContent.trim(),d:((e.querySelector('.pn-dl')||{}).textContent||'').trim()}:null}).filter(Boolean).slice(0,3)}
DRAWERS['atalho']=d=>{const [t,r]=d.id.split(':'),L=scOf(d.id),cur=L.find(x=>x.k===d.tab)||L[0];if(!cur)return null;const own=t==='a'?AG(r):TEAM(r),de=t==='a'?`${own.pron==='ela'?'da':'do'} ${own.name}`:`do ${own.name}`;
 const sw=L.length>1?`<div class="at-sw" role="tablist" aria-label="Atalhos ${esc(de)}">${L.map(x=>`<button role="tab" aria-selected="${x===cur}" data-act="at-tab" data-k="${x.k}">${ic(x.i,'s')}${esc(x.full||x.l)}</button>`).join('')}</div>`:'';
 const bk=d.from?`<button class="in-lk at-bk" data-act="at-back">${ic('arrow-left','s')}Voltar ao time</button>`:'';
 if(cur.k==='crm'){if(t==='a'){const c=DRAWERS['crm-side']({id:r});return {t:`CRM ${de}`,icon:'kanban',b:bk+sw+c.b,f:c.f}}
  const ags=O().agents.filter(a=>a.team===r&&crmOk(a.id)),leads=(st.m[O().id+':crm']||{leads:[]}).leads,ab=l=>l.stage!=='fechado'&&l.stage!=='perdido',V=ags.map(a=>leads.filter(l=>l.ag===a.id)),tot=V.flat().filter(ab);
  return {t:`CRM ${de}`,icon:'kanban',b:`${sw}<p class="at-big"><b class="num">${rs0(tot.reduce((s,l)=>s+l.v,0))}</b><span>em aberto, em ${tot.length} ${tot.length===1?'lead':'leads'}</span></p><ul class="at-ls">${ags.map((a,i)=>{const op=V[i].filter(ab);return `<li><button data-act="at-ag" data-id="${a.id}">${face(a,40)}<span><b>${esc(a.name)}</b><span>${esc(CRM_PIPE.name(a.id))}</span></span><span class="at-v"><b class="num">${rs0(op.reduce((s,l)=>s+l.v,0))}</b><span class="num">${op.length} em aberto</span></span>${ic('chevron-right','s')}</button></li>`}).join('')}</ul>`,
   f:`<a class="btn p" href="#crm" data-act="closedrawer">Abrir o CRM${ic('arrow-right','s')}</a>`}}
 if(cur.k==='pn'){const id=t==='a'?AGPN[r]:TMPN[r],b=pnBoard(id),R=pnRes(id);return {t:`Painel ${de}`,icon:'gauge',b:`${bk}${sw}<p class="small" style="margin-bottom:6px">${esc(b.n)}, últimos 7 dias</p><dl class="at-pn">${R.map(x=>`<div><dt>${esc(x.n)}</dt><dd class="num">${esc(x.v)}${x.d?`<span>${esc(x.d)}</span>`:''}</dd></div>`).join('')}</dl>`,f:`<a class="btn p" href="#painel-${b.id}" data-act="closedrawer">Abrir o painel${ic('arrow-right','s')}</a>`}}
 const x=apList().find(z=>'ap-'+z.id===cur.k),mx=x.wk?Math.max(...x.wk):1;return {t:x.n,icon:x.i,b:`${bk}${sw}<p class="muted" style="margin-bottom:18px">${esc(x.d)}</p>${x.wk?`<p class="at-big"><b class="num">${x.wk[x.wk.length-1]}</b><span>usos hoje</span></p><div class="at-wk" role="img" aria-label="Usos nos últimos 7 dias: ${x.wk.join(', ')}">${x.wk.map((v,k)=>`<i class="${k===x.wk.length-1?'td':''}" style="--h:${(v/mx).toFixed(2)}"></i>`).join('')}</div>`:''}<p class="in-lb">Quem usa</p><div class="ta-dwho">${x.w.map(n=>`<span>${face({name:n},28)}${esc(n)}</span>`).join('')}</div>`,f:`<a class="btn p" href="#app-${x.id}" data-act="closedrawer">Abrir o app${ic('arrow-right','s')}</a>`}};
Object.assign(A,{
 'at-open'(el){openDrawer({k:'atalho',id:el.dataset.id,tab:el.dataset.k})},
 'at-tab'(el){st.drawer.tab=el.dataset.k;render();document.querySelector(`.at-sw [data-k="${el.dataset.k}"]`)?.focus()},
 'at-ag'(el){const f=st.drawer.id;st.drawer={k:'atalho',id:'a:'+el.dataset.id,tab:'crm',from:f};render()},
 'at-back'(){st.drawer={k:'atalho',id:st.drawer.from,tab:'crm'};render()}
});
/* dado vivo: na entrada do Início, os números contam até o valor */
let hmKey='';
function countIn(){if(RM())return;document.querySelectorAll('#main .ta-n,#main .ta-rn').forEach(el=>{const txt=el.textContent,m=txt.match(/^(\d+)(,\d+)?(%?)$/);if(!m)return;const tgt=parseFloat(m[1]+(m[2]?'.'+m[2].slice(1):'')),dec=m[2]?1:0,t0=performance.now(),D=600;
 /* 3.28.1.4 · o número final fica escrito; a contagem só roda por cima se o primeiro quadro vier logo e termina sozinha mesmo se a janela parar de desenhar */
 let a0=0;const fim=()=>{if(document.contains(el))el.textContent=txt};const sv=setTimeout(fim,D+300);
 const step=t=>{if(!document.contains(el)){clearTimeout(sv);return}if(!a0){if(t-t0>140){clearTimeout(sv);fim();return}a0=t}const p=Math.max(0,Math.min(1,(t-a0)/D)),e=1-Math.pow(1-p,3);el.textContent=(tgt*e).toFixed(dec).replace('.',',')+m[3];if(p<1)requestAnimationFrame(step);else{clearTimeout(sv);fim()}};requestAnimationFrame(step)})}
new MutationObserver(()=>{const k=st.route+'|'+st.office;
 if(k!==hmKey){hmKey=k;if(st.route==='inicio')requestAnimationFrame(countIn)}}).observe(document.getElementById('root')||document.body,{childList:true});
}
