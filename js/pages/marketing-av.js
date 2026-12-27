/* v3.24 Marketing › Avaliações: notas dos clientes por fonte, o que mais aparece, responder com a Iara.
   Refs: painel de avaliações do Google Perfil da Empresa, Birdeye, Podium e ReviewTrackers. Nomes e textos fictícios. */
(function(){
const css=document.createElement('style');css.textContent=`
.av-top{display:grid;grid-template-columns:280px minmax(0,1fr);gap:14px;margin-bottom:14px}
.av-score{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:18px;display:flex;flex-direction:column;gap:10px}
.av-score .big{font-size:44px;font-weight:600;line-height:1;color:var(--t1)}
.av-stars{display:inline-flex;gap:2px;color:#F5A524}.av-stars svg{width:16px;height:16px}.av-stars .off{color:var(--line2)}
.av-stars.f svg{fill:currentColor}
.av-dist{display:flex;flex-direction:column;gap:5px}
.av-dist div{display:grid;grid-template-columns:14px minmax(0,1fr) 34px;gap:8px;align-items:center;font-size:12.5px;color:var(--t2)}
.av-dist .bar{height:6px;border-radius:3px;background:var(--s3);overflow:hidden}.av-dist .bar i{display:block;height:100%;background:#F5A524;border-radius:3px}
.av-src{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.av-s{display:grid!important;grid-template-columns:auto 1fr;grid-template-areas:"h h" "n sub" "n tr";column-gap:12px;row-gap:2px;align-items:center}.av-s .h{grid-area:h;margin-bottom:6px}.av-s .n{grid-area:n}.av-s .sub{grid-area:sub}.av-s .tr{grid-area:tr}
.av-s{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:14px;display:flex;flex-direction:column;gap:8px;text-align:left;font:inherit;color:var(--t1);cursor:pointer}
.av-s[aria-pressed=true]{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
.av-s .h{display:flex;gap:8px;align-items:center;font-size:14px;font-weight:600}
.av-s .n{font-size:24px;font-weight:600}.av-s .sub{font-size:12.5px;color:var(--t2)}
.av-s .tr{font-size:12.5px;display:inline-flex;gap:4px;align-items:center}
.av-themes{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:14px;margin-bottom:14px}
.av-themes h3{font-size:14px;margin:0 0 10px;color:var(--t1);display:flex;gap:8px;align-items:center}
.av-th{display:flex;flex-wrap:wrap;gap:6px}
.av-th span{display:inline-flex;gap:6px;align-items:center;font-size:13px;padding:5px 10px;border-radius:999px;background:color-mix(in srgb,var(--c) 12%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 30%,transparent)}
.av-th span b{font-weight:600}
.av-list{display:flex;flex-direction:column;gap:10px}
.av-r{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:14px 16px;display:flex;flex-direction:column;gap:8px}
.av-r .hd{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.av-r .ini{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--s3);font-size:13px;font-weight:600;color:var(--t1);flex:none}
.av-r .who{flex:1;min-width:0}.av-r .who b{display:block;font-size:14px;color:var(--t1);font-weight:600}.av-r .who span{font-size:12.5px;color:var(--t2)}
.av-r p{margin:0;font-size:14px;line-height:1.45;color:var(--t1)}
.av-rep{border-left:2px solid var(--brand);padding:8px 12px;background:var(--s2);border-radius:0 var(--r2) var(--r2) 0;font-size:13.5px;line-height:1.45;color:var(--t1)}
.av-rep small{display:block;font-size:12px;color:var(--t2);margin-bottom:3px}
.av-draft textarea{width:100%;min-height:90px}
.av-acts{display:flex;gap:8px;flex-wrap:wrap}
.av-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.av-bar .chip{min-height:32px;height:auto}.av-sep{width:1px;height:20px;background:var(--line2);flex:none}
.av-bar .chip[aria-pressed=true]{background:color-mix(in srgb,var(--brand) 16%,transparent);box-shadow:inset 0 0 0 1.5px var(--brand);font-weight:600;border-color:transparent}
html.lg .av-score,html.lg .av-s,html.lg .av-themes,html.lg .av-r{background:rgba(255,255,255,.05);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:rgba(255,255,255,.12)}
@media(max-width:1023px){.av-top{grid-template-columns:1fr}.av-src{grid-template-columns:1fr 1fr}}
@media(max-width:767px){.av-bar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:2px}.av-bar .chip{flex:none}}
html.a11y-big .av-src{grid-template-columns:1fr}
`;document.head.appendChild(css);
const SRC={google:['Google','google'],insta:['Instagram','instagram'],face:['Facebook','facebook'],wa:['Pesquisa no WhatsApp','whatsapp']};
function seed(o){const full=o.id==='sabor';return {f:'todas',only:false,dr:null,
 src:full?[['google',4.8,212,'+0,1'],['insta',4.9,64,'0'],['face',4.6,41,'-0,1'],['wa',4.7,138,'+0,2']]:[],
 dist:[[5,84],[4,11],[3,3],[2,1],[1,1]],
 th:[['Entrega no horário',41,'#4ADE80'],['Pão de queijo',33,'#4ADE80'],['Atendimento pelo WhatsApp',27,'#4ADE80'],['Embalagem bonita',12,'#4ADE80'],['Demora no fim de semana',6,'#F87171'],['Preço do frete',4,'#F5A524']],
 rv:full?[
  {id:1,nm:'Carolina M.',src:'google',st:5,d:-1,tx:'Encomendei o kit festa para o aniversário do meu filho e chegou no horário certinho, tudo quentinho. O pão de queijo acabou em 10 minutos!',rep:null},
  {id:2,nm:'Rafael T.',src:'google',st:2,d:-1,tx:'Pedi para sábado às 9h e chegou quase 10h30. A comida estava boa, mas atrasou o café da manhã da equipe.',rep:null},
  {id:3,nm:'Bruna L.',src:'wa',st:5,d:-2,tx:'Atendimento pelo WhatsApp muito rápido, resolveram tudo em minutos.',rep:'Que bom ler isso, Bruna! A equipe vai adorar saber. Até o próximo pedido!'},
  {id:4,nm:'Marcos P.',src:'insta',st:5,d:-3,tx:'Melhor bolo de cenoura da cidade, e a embalagem é linda.',rep:null},
  {id:5,nm:'Lúcia R.',src:'face',st:3,d:-4,tx:'Gostei dos salgados, mas achei o frete caro para o meu bairro.',rep:null},
  {id:6,nm:'Diego A.',src:'google',st:4,d:-6,tx:'Tudo muito gostoso. Só faltou um guardanapo a mais no kit.',rep:'Obrigado pelo toque, Diego! Já colocamos mais guardanapos nos kits.'}
 ]:[]}}
const S=()=>store('mkav',seed);
const stars=(n,f)=>`<span class="av-stars${f?' f':''}" aria-label="${n} de 5 estrelas">${[1,2,3,4,5].map(i=>`<span class="${i<=n?'':'off'}" style="display:inline-flex">${ic('star','s')}</span>`).join('')}</span>`;
const DRAFT={5:n=>`Que alegria ler isso, ${n}! Obrigado por escolher a gente. Esperamos você no próximo pedido.`,4:n=>`Obrigado, ${n}! Anotamos a sua dica e já estamos ajustando. Volte sempre!`,3:n=>`Obrigado pela sinceridade, ${n}. Vamos olhar o frete para o seu bairro e te chamamos no WhatsApp com uma opção melhor.`,2:n=>`${n}, sentimos muito pelo atraso. Não é o que a gente promete. Vamos te chamar no WhatsApp para compensar no próximo pedido.`,1:n=>`${n}, sentimos muito. Queremos entender o que aconteceu: vamos te chamar no WhatsApp hoje.`};
function aval(){const s=S();
 if(!s.src.length)return emptyState('star','Nenhuma avaliação ligada ainda','Ligue o Google, o Instagram ou a pesquisa depois da compra no WhatsApp. Aí você vê todas as notas num lugar só e responde com a ajuda da Iara.',`<a class="btn p" href="#config-integracoes">${ic('plus','s')}Ligar uma fonte</a>`);
 const tot=s.src.reduce((a,x)=>a+x[2],0),avg=(s.src.reduce((a,x)=>a+x[1]*x[2],0)/tot);
 const list=s.rv.filter(r=>(s.f==='todas'||r.src===s.f)&&(!s.only||!r.rep)).sort((a,b)=>(!!a.rep-!!b.rep)||a.st-b.st);
 const pend=s.rv.filter(r=>!r.rep).length;
 return `<div class="mk-uses">${ic('bot','s')}<span>Os IAgentes leem o que os clientes elogiam e reclamam, e usam isso nas conversas. Respostas públicas só saem quando você confirma.</span></div>
 <div class="av-top"><div class="av-score"><span class="muted small">Nota geral</span><div style="display:flex;gap:10px;align-items:baseline"><span class="big num">${avg.toFixed(1).replace('.',',')}</span>${stars(Math.round(avg),1)}</div><span class="muted small">${tot} avaliações em 4 fontes</span>
  <div class="av-dist">${s.dist.map(([k,v])=>`<div><span class="num">${k}</span><span class="bar"><i style="width:${v}%"></i></span><span class="num">${v}%</span></div>`).join('')}</div></div>
  <div class="av-src" role="group" aria-label="Filtrar por fonte">${s.src.map(([k,n,c,t])=>`<button class="av-s" aria-pressed="${s.f===k}" data-act="av-f" data-v="${k}"><span class="h">${brand(SRC[k][1],24)}${SRC[k][0]}</span><span class="n num">${String(n).replace('.',',')}</span><span class="sub">${c} avaliações</span><span class="tr" style="color:${t.startsWith('+')?'var(--ok-ink)':t.startsWith('-')?'var(--danger-ink)':'var(--t2)'}">${ic(t==='0'?'minus':t.startsWith('-')?'trending-down':'trending-up','s')}${t==='0'?'igual':t} no mês</span></button>`).join('')}</div></div>
 <section class="av-themes"><h3>${ic('sparkles','s')}O que mais aparece nas avaliações do mês</h3><div class="av-th">${s.th.map(([l,n,c])=>`<span style="--c:${c}">${ic(c==='#4ADE80'?'thumbs-up':'thumbs-down','s')}${l}<b class="num">${n}</b></span>`).join('')}</div></section>
 <div class="av-bar" role="group" aria-label="Filtrar avaliações"><span class="muted small" style="flex:none">Mostrar:</span><button class="chip" aria-pressed="${s.f==='todas'}" data-act="av-f" data-v="todas">Todas as fontes</button>${s.src.map(([k])=>`<button class="chip" aria-pressed="${s.f===k}" data-act="av-f" data-v="${k}">${brand(SRC[k][1],26,1)}${SRC[k][0].replace('Pesquisa no ','')}</button>`).join('')}<span class="av-sep" aria-hidden="true"></span><button class="chip" aria-pressed="${s.only}" data-act="av-only">${ic('message-circle','s')}Sem resposta <b class="num">${pend}</b></button></div>
 <div class="av-list">${list.length?list.map(r=>`<article class="av-r" id="av-${r.id}"><div class="hd"><span class="ini" aria-hidden="true">${esc(r.nm[0])}</span><div class="who"><b>${esc(r.nm)}</b><span>${SRC[r.src][0]} · ${fData(plusDays(r.d))}</span></div>${stars(r.st,1)}</div><p>${esc(r.tx)}</p>
  ${r.rep?`<div class="av-rep"><small>Sua resposta</small>${esc(r.rep)}</div>`:s.dr&&s.dr.id===r.id?`<div class="av-draft"><label class="small muted" for="av-t-${r.id}">Resposta escrita pela Iara no tom da marca. Edite se quiser.</label><textarea class="inp" id="av-t-${r.id}" data-act-input="av-t">${esc(s.dr.tx)}</textarea><div class="av-acts" style="margin-top:8px"><button class="btn p sm" data-act="av-pub" data-id="${r.id}">${ic('send','s')}Publicar no ${SRC[r.src][0].replace('Pesquisa no ','')}</button><button class="btn g sm" data-act="av-cx">Cancelar</button></div></div>`:`<div class="av-acts"><button class="btn s sm" data-act="av-dr" data-id="${r.id}">${ic('sparkles','s')}Responder com a Iara</button>${r.st<=3?`<button class="btn g sm" data-act="av-task" data-id="${r.id}">${ic('list-checks','s')}${r.tk?`Ver tarefa T-${r.tk}`:'Virar tarefa'}</button>`:''}</div>`}</article>`).join(''):`<div class="empty"><div class="eic">${ic('circle-check')}</div><h3>Tudo respondido aqui</h3><p>Troque o filtro para ver as outras avaliações.</p></div>`}</div>`}
window.mkAval=aval;
const keepY=fn=>{const c=document.querySelector('.content'),y=c?c.scrollTop:0,wy=scrollY;fn();requestAnimationFrame(()=>{const c2=document.querySelector('.content');if(c2)c2.scrollTop=y;scrollTo(0,wy)})};
const R=()=>keepY(render);
Object.assign(INPUTS,{'av-t'(el){const d=S().dr;if(d)d.tx=el.value}});
Object.assign(A,{
 'av-f'(el){const s=S();s.f=s.f===el.dataset.v&&el.dataset.v!=='todas'?'todas':el.dataset.v;R()},
 'av-only'(){const s=S();s.only=!s.only;R()},
 'av-dr'(el){const s=S(),r=s.rv.find(x=>x.id==el.dataset.id);s.dr={id:r.id,tx:DRAFT[r.st](r.nm.split(' ')[0])};R();focusSoon('#av-t-'+r.id)},
 'av-cx'(){S().dr=null;R()},
 'av-pub'(el){const s=S(),r=s.rv.find(x=>x.id==el.dataset.id),ta=document.getElementById('av-t-'+r.id);r.rep=(ta?ta.value:s.dr.tx).trim();s.dr=null;R();toast(`Resposta publicada para ${r.nm}`,()=>{r.rep=null;R()})},
 'av-task'(el){const r=S().rv.find(x=>x.id==el.dataset.id);if(r.tk){location.hash='#tarefa-'+r.tk;return}const id=window.tkAdd?window.tkAdd({t:`Falar com ${r.nm} sobre a avaliação de ${r.st} estrela${r.st>1?'s':''}`,desc:`Avaliação no ${SRC[r.src][0]}: "${r.tx}"`,pr:r.st<=2?'alta':'media',orig:'site'}):null;r.tk=id;R();toast(id?`Tarefa T-${id} criada`:'Tarefa criada',()=>{if(window.tkDel)window.tkDel(id);r.tk=null;R()})}
});
SEARCH.push(()=>[['marketing-avaliacoes','Marketing: Avaliações dos clientes','star','Marketing']]);
})();
