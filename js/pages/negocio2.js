/* v3.19 Negócio: abas Retorno (ROI), Unidades e Hierarquia, que faltavam frente ao OS. Dados fictícios. */
{
const {TABS,B}=window.NGX;
TABS.splice(2,0,['retorno','Retorno','trending-up'],['unidades','Unidades','map-pin'],['hierarquia','Hierarquia','network']);
const css=document.createElement('style');css.textContent=`
.rt-hero{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;margin-bottom:16px}
.rt-big{background:radial-gradient(120% 120% at 0% 0%,color-mix(in srgb,var(--area-4) 22%,transparent),transparent 60%),var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:24px 26px}
.rt-big .k{font-size:13px;color:var(--t2)}
.rt-big b{display:block;font-size:44px;font-weight:600;letter-spacing:-.03em;line-height:1.05;margin:8px 0 6px;font-variant-numeric:tabular-nums}
.rt-big b i{font-style:normal;font-size:18px;color:var(--t2);font-weight:500;letter-spacing:0}
.rt-big p{color:var(--t2);font-size:14px;line-height:1.5;max-width:52ch}
.rt-vs{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:20px 22px;display:flex;flex-direction:column;gap:14px}
.rt-vs .row{justify-content:space-between;font-size:14px}
.rt-vs .row b{font-variant-numeric:tabular-nums;font-weight:600}
.rt-st{height:14px;border-radius:999px;overflow:hidden;display:flex;background:var(--s3)}
.rt-st i{display:block;height:100%}
.rt-lg{display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;color:var(--t2)}.rt-lg span{display:inline-flex;gap:6px;align-items:center}.rt-lg i{width:10px;height:10px;border-radius:3px;display:inline-block}
.rt-tb{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:6px 10px;overflow-x:auto}
.rt-tb table{width:100%;border-collapse:collapse;font-size:14px}
.rt-tb th{font-weight:500;font-size:12.5px;color:var(--t3);text-align:left;padding:10px;border-bottom:1px solid var(--line)}
.rt-tb td{padding:12px 10px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.rt-tb tr:last-child td{border-bottom:0}
.rt-x{font-weight:600;color:var(--brand-ink)}
.rt-how{margin-top:14px;font-size:13.5px;color:var(--t2);display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.rt-how .inp{width:110px;min-height:34px}
.un-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.un-c{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);overflow:hidden;display:flex;flex-direction:column}
.un-map{height:120px;position:relative;background:color-mix(in srgb,var(--c) 10%,var(--s2));overflow:hidden}
.un-map svg{position:absolute;inset:0;width:100%;height:100%}
.un-pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);width:34px;height:34px;border-radius:50% 50% 50% 0;rotate:-45deg;background:var(--c);display:grid;place-items:center;box-shadow:0 8px 20px -6px rgba(0,0,0,.5)}
.un-pin svg{rotate:45deg;width:16px;height:16px;color:#161616;position:static}
.un-bd{padding:16px 18px;display:flex;flex-direction:column;gap:10px;flex:1}
.un-bd .top_{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
.un-bd b{font-size:16px;font-weight:600;display:block}
.un-bd .ad{font-size:13px;color:var(--t3)}
.un-kv{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;font-size:13px}
.un-kv span{color:var(--t3);display:block;font-size:12px}
.un-kv b{font-size:14px;font-weight:500}
.un-ft{display:flex;gap:8px;align-items:center;border-top:1px solid var(--line);padding-top:12px;margin-top:auto}
.un-ft .stk{display:flex;flex:1}.un-ft .stk>*{margin-left:-6px;box-shadow:0 0 0 2px var(--s1);border-radius:50%}.un-ft .stk>*:first-child{margin-left:0}
.un-new{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px dashed var(--line2);border-radius:var(--r4);min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--t2);text-align:center;padding:20px}
.un-new:hover,.un-new:focus-visible{border-color:var(--brand);color:var(--t1)}
.un-res{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.un-res label{display:flex;gap:12px;align-items:center;padding:10px 12px;border:1px solid var(--line2);border-radius:var(--r2);cursor:pointer}
.un-res label:has(input:checked){border-color:var(--brand);background:var(--brand-soft)}
.un-res b{display:block;font-weight:500;font-size:14px}.un-res span{font-size:12.5px;color:var(--t3)}
.hq{overflow-x:auto;padding:8px 2px 18px}
.hq-tree{display:flex;flex-direction:column;align-items:center;min-width:max-content;gap:0}
.hq-n{display:flex;gap:10px;align-items:center;background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:10px 14px 10px 10px;min-width:200px;position:relative;cursor:pointer;transition:border-color .15s,transform .15s}
.hq-n:hover{border-color:var(--line2);transform:translateY(-1px)}
.hq-n:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.hq-n b{display:block;font-size:14px;font-weight:500}.hq-n span.r{font-size:12.5px;color:var(--t3)}
.hq-n.ag{border-style:dashed}
.hq-n .tag{position:absolute;top:-9px;right:10px;font-size:11px;font-weight:600;padding:1px 7px;border-radius:999px;background:var(--c,var(--s3));color:#161616}
.hq-v{width:1.5px;height:22px;background:var(--line2)}
.hq-row{display:flex;gap:28px;position:relative;padding-top:22px}
.hq-row::before{content:"";position:absolute;top:0;left:var(--l,0);right:var(--r,0);height:1.5px;background:var(--line2)}
.hq-col{display:flex;flex-direction:column;align-items:center;position:relative}
.hq-col::before{content:"";position:absolute;top:-22px;left:50%;width:1.5px;height:22px;background:var(--line2)}
.hq-team{border:1px solid var(--line);border-radius:var(--r4);padding:14px;display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb,var(--c) 5%,transparent);margin-top:22px;position:relative}
.hq-team::before{content:"";position:absolute;top:-22px;left:50%;width:1.5px;height:22px;background:var(--line2)}
.hq-team h4{font-size:12.5px;font-weight:600;color:var(--c);text-transform:uppercase;letter-spacing:.05em;display:flex;gap:6px;align-items:center}
.hq-team .hq-n{min-width:220px}
.hq-lg{display:flex;gap:16px;font-size:12.5px;color:var(--t3);margin-top:6px;flex-wrap:wrap}
@media(max-width:1023px){.rt-hero{grid-template-columns:1fr}}
@media(max-width:767px){.nx-bar{flex-direction:column;align-items:stretch;gap:10px}.nx-bar>.row{flex-wrap:wrap}.nx-bar>.row>.btn{flex:1 1 auto}.nx-bar>.seg{align-self:flex-start}.hq-tree{min-width:0;align-items:stretch}.hq-row{flex-direction:column;gap:14px;padding-top:14px}.hq-row::before,.hq-col::before,.hq-team::before{display:none}.hq-col{align-items:stretch}.hq-n,.hq-team .hq-n{min-width:0;width:100%}.hq-v{align-self:center;height:14px}.hq-tree>.hq-n{align-self:stretch}.rt-big b{font-size:34px}.un-grid{grid-template-columns:1fr}.rt-tb thead{display:none}.rt-tb table,.rt-tb tbody,.rt-tb tr,.rt-tb td{display:block}.rt-tb tr{padding:10px 0;border-bottom:1px solid var(--line)}.rt-tb td{border:0;padding:2px 0}.rt-tb td:first-child{font-weight:500}}
html.lg :is(.rt-big,.rt-vs,.rt-tb,.un-c,.hq-n,.hq-team){-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
html.lg :is(.rt-vs,.rt-tb,.un-c,.hq-n){background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%),rgba(24,24,26,.5)!important}
html.lg .rt-big{background:radial-gradient(120% 120% at 0% 0%,color-mix(in srgb,var(--area-4) 22%,transparent),transparent 60%),rgba(24,24,26,.5)!important}
`;document.head.appendChild(css);

const AC=['var(--area-1)','var(--area-2)','var(--area-3)','var(--area-4)','var(--area-5)'];
function seed(o){const isHO=o.id==='sabor';
 return {per:30,hora:25,
  un:isHO?[
   {id:'u1',n:'Matriz · Funcionários',ad:'Rua Fictícia das Flores, 120',hr:'Seg a sáb, 8h às 19h',g:4.7,rv:312,ped:540,c:3,ags:['bento','rita'],st:'aberta'},
   {id:'u2',n:'Loja Savassi',ad:'Av. Exemplo do Sol, 845',hr:'Seg a sáb, 9h às 20h',g:4.6,rv:188,ped:410,c:1,ags:['bento'],st:'aberta',resp:'Paula Nunes'},
   {id:'u3',n:'Loja Pampulha',ad:'Rua Modelo da Lagoa, 33',hr:'Ter a dom, 9h às 18h',g:4.8,rv:97,ped:220,c:4,ags:[],st:'aberta',resp:'Marina Costa'},
   {id:'u4',n:'Loja Centro',ad:'Praça de Teste, 10',hr:'Abre em fevereiro',g:null,rv:0,ped:0,c:2,ags:[],st:'obra'}]
  :[{id:'u1',n:o.unit||'Matriz',ad:'Endereço ainda não informado',hr:'Horário não informado',g:null,rv:0,ped:0,c:3,ags:o.agents.slice(0,1).map(a=>a.id),st:'aberta'}],
  sel:[]}}
const X=()=>store('neg2',seed);
const ROI=a=>{const i=O().agents.indexOf(a),on=a.status!=='rascunho';const conv=(on?[640,0,120,310,90,40][i%6]:0)*(X().per/30),horas=Math.round(conv*4/60),vend=(on?[18400,0,0,26900,3200,0][i%6]:0)*(X().per/30),cred=(on?[3900,600,1100,2600,900,300][i%6]:40)*(X().per/30);return {conv:Math.round(conv),horas,vend,cred,custo:cred*0.25}};

B.retorno=()=>{const x=X(),A=O().agents,R=A.map(a=>[a,ROI(a)]);const tot=R.reduce((s,[,r])=>({h:s.h+r.horas,v:s.v+r.vend,c:s.c+r.custo,cv:s.cv+r.conv}),{h:0,v:0,c:0,cv:0});
 const tempo=tot.h*x.hora,vale=tempo+tot.v*0.3,mult=tot.c?vale/tot.c:0;
 if(!A.length)return emptyState('trending-up','Ainda não há retorno para mostrar','O retorno aparece quando o primeiro IAgente começar a atender.','');
 return `<div class="nx-bar"><p class="nx-small">Quanto os IAgentes devolveram em tempo e vendas, comparado com o que custaram em créditos.</p><div class="seg" role="group" aria-label="Período">${[30,90].map(p=>`<button aria-pressed="${x.per===p}" data-act="rt-per" data-v="${p}">Últimos ${p} dias</button>`).join('')}</div></div>
 <div class="rt-hero"><section class="rt-big"><span class="k">Para cada R$ 1 em créditos</span><b>R$ ${mult.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}<i> de volta</i></b><p>Somando ${nfmt(tot.h)} horas que a equipe não precisou gastar e a margem das vendas que passaram pelos IAgentes, nos últimos ${x.per} dias.</p></section>
 <section class="rt-vs"><div class="row"><span>Custo em créditos</span><b>${money(tot.c)}</b></div><div class="row"><span>Tempo devolvido à equipe</span><b>${money(tempo)}</b></div><div class="row"><span>Margem das vendas</span><b>${money(tot.v*0.3)}</b></div><div class="rt-st" aria-hidden="true"><i style="width:${tot.c/(vale+tot.c)*100}%;background:var(--area-1)"></i><i style="width:${tempo/(vale+tot.c)*100}%;background:var(--area-4)"></i><i style="width:${tot.v*0.3/(vale+tot.c)*100}%;background:var(--area-5)"></i></div><div class="rt-lg"><span><i style="background:var(--area-1)"></i>Custo</span><span><i style="background:var(--area-4)"></i>Tempo</span><span><i style="background:var(--area-5)"></i>Vendas</span></div></section></div>
 <div class="rt-tb"><table><thead><tr><th>IAgente</th><th>Conversas</th><th>Horas poupadas</th><th>Vendas que passaram por ele</th><th>Custo</th><th>Retorno</th></tr></thead><tbody>${R.map(([a,r])=>{const v=r.horas*x.hora+r.vend*0.3,m=r.custo?v/r.custo:0;return `<tr><td><span class="row" style="gap:8px">${face(a,24)}${esc(a.name)}</span></td><td>${nfmt(r.conv)}</td><td>${nfmt(r.horas)} h</td><td>${r.vend?money(r.vend):`<span class="small">${a.status==='rascunho'?'Ainda em rascunho':'Não vende'}</span>`}</td><td>${money(r.custo)}</td><td class="${m>=1?'rt-x':''}">${r.conv?`${m.toLocaleString('pt-BR',{maximumFractionDigits:1})}x`:'<span class="small">Ainda não atende</span>'}</td></tr>`}).join('')}</tbody></table></div>
 <div class="rt-how">${ic('info','s')}<span>Como calculamos: cada conversa poupa 4 min da equipe; a hora da equipe vale</span><label class="sr" for="rt-h">Valor da hora da equipe</label><input class="inp num" id="rt-h" inputmode="numeric" value="R$ ${x.hora}" data-act-change="rt-hora"><span>; a margem das vendas é 30%; cada crédito custa R$ 0,25.</span></div>`};

const mapSvg=i=>`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="rgba(255,255,255,.09)" stroke-width="10" fill="none" stroke-linecap="round">${[[0,30+i*7,300,60-i*5],[40+i*20,0,110+i*10,120],[180-i*9,0,260,120],[0,100,300,85+i*3]].map(([a,b,c,d])=>`<path d="M${a} ${b} L${c} ${d}"/>`).join('')}</g><g stroke="rgba(255,255,255,.05)" stroke-width="3">${[...Array(6)].map((_,k)=>`<path d="M${k*55+i*6} 0 L${k*55-30+i*6} 120"/>`).join('')}</g></svg>`;
B.unidades=()=>{const x=X(),o=O();
 return `<div class="nx-bar"><p class="nx-small">Cada lugar onde o ${esc(o.name)} atende, com horário, avaliações e quem responde por ele.</p><div class="row" style="gap:8px"><button class="btn s" data-act="un-csv">${ic('upload','s')}Importar planilha</button><button class="btn p" data-act="un-new">${ic('plus','s')}Adicionar unidade</button></div></div>
 <div class="un-grid">${x.un.map((u,i)=>`<article class="un-c" style="--c:${AC[u.c]}" aria-label="${esc(u.n)}"><div class="un-map">${mapSvg(i)}<span class="un-pin">${ic(u.st==='obra'?'hammer':'store')}</span></div><div class="un-bd"><div class="top_"><div><b>${esc(u.n)}</b><span class="ad">${esc(u.ad)}</span></div>${u.st==='obra'?'<span class="badge b-prec">Em obra</span>':'<span class="badge b-noar">Aberta</span>'}</div>
  <div class="un-kv"><div><span>Horário</span><b>${esc(u.hr)}</b></div><div><span>Google</span><b>${u.g?`${String(u.g).replace('.',',')} ★ · ${u.rv}`:'Sem avaliações'}</b></div><div><span>Pedidos no mês</span><b class="num">${u.ped||'—'}</b></div><div><span>Responsável</span><b>${esc(u.resp||o.members[0]?.n||'Você')}</b></div></div>
  <div class="un-ft"><span class="stk" data-tip="${u.ags.map(id=>(AG(id)||{}).name).filter(Boolean).join(', ')||'Nenhum IAgente'}">${u.ags.map(id=>AG(id)).filter(Boolean).map(a=>face(a,24)).join('')||'<span class="small">Nenhum IAgente atende aqui</span>'}</span>${u.st==='obra'?'':`<button class="btn g sm" data-act="un-rev" data-id="${u.id}">${ic('star','s')}Ver avaliações</button>`}</div></div></article>`).join('')}
 <button class="un-new" data-act="un-new"><span class="pj-ic" style="--c:var(--brand);width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--brand-soft);color:var(--brand-ink)">${ic('plus')}</span><b style="color:var(--t1)">Adicionar unidade</b><span class="small">Busque no Google ou importe uma planilha.</span></button></div>`};
const RES=()=>{const n=O().name;return [[n+' · Lourdes','Rua de Teste, 410',4.5,61],[n+' · Buritis','Av. Modelo, 1200',4.4,37],[n+' Café','Rua Exemplo, 77',4.9,12]]};
MODALS['un-new']=m=>{const R=RES().map(([n,a,g,r])=>[n,a,`${String(g).replace('.',',')} ★ · ${r}`]);
 return {wide:1,t:'Adicionar unidade',b:`<div class="field"><label for="un-q">Buscar no Google</label><div class="search">${ic('search','s')}<input class="inp" id="un-q" placeholder="Nome da empresa ou endereço" value="${esc(m.q||'')}"></div></div><button class="btn s sm" data-act="un-find">${ic('search','s')}Buscar</button>
 ${m.found?`<p class="small" style="margin-top:14px">Resultados (simulados no protótipo). Escolha os que são seus:</p><div class="un-res">${R.map(([n,a,g],i)=>`<label><input type="checkbox" name="un-r" value="${i}" class="sr">${ic('map-pin','s')}<span style="flex:1"><b>${n}</b><span>${a} · ${g}</span></span></label>`).join('')}</div>`:'<p class="small" style="margin-top:12px">Também dá para escrever o endereço à mão depois.</p>'}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="un-add" ${m.found?'':'disabled'}>Adicionar as escolhidas</button>`}};
DRAWERS['un-rev']=d=>{const u=X().un.find(z=>z.id===d.id);if(!u)return null;return {t:`Avaliações · ${u.n}`,icon:'star',b:`<div class="row" style="gap:14px;margin-bottom:16px"><b style="font-size:34px;font-weight:600">${String(u.g).replace('.',',')}</b><span class="small">${u.rv} avaliações no Google<br>Atualizado hoje às 7h</span></div>
 <div class="qt-list">${[['Juliana Prado',5,'Bolo maravilhoso e o atendimento pelo WhatsApp foi rapidíssimo.',2],['Pedro Henrique',4,'Gostei, mas a retirada demorou 15 minutos.',5],['Ana Clara Lopes',5,'Melhor coxinha da cidade!',9]].map(([n,s,t,d])=>`<div class="qt-li" style="align-items:flex-start"><span class="qt-dot">${ic('user')}</span><span class="tx"><b>${n} · ${'★'.repeat(s)}</b><span style="color:var(--t2);font-size:13.5px">${t}</span><span>há ${d} dias</span></span></div>`).join('')}</div><p class="small" style="margin-top:14px">Com a skill "Responder avaliações", um IAgente sugere a resposta e você aprova.</p>`,f:`<a class="btn s" href="#loja" data-act="closedrawer">${ic('store','s')}Ver a skill na Loja</a>`}};

B.hierarquia=()=>{const o=O(),M=o.members,dono=M.find(m=>m.r==='dono')||M[0];const T=o.teams;
 const pnode=(m,tag,c)=>`<button class="hq-n" data-act="hq-open" data-k="p" data-id="${esc(m.n)}" ${c?`style="--c:${c}"`:''}>${tag?`<span class="tag">${tag}</span>`:''}${m.n==='Você'?'<span class="ini" style="width:34px;height:34px;font-size:12px">HS</span>':face({name:m.n},34)}<span><b>${esc(m.n==='Você'?'Você (Heitor)':m.n)}</b><span class="r">${esc(m.c||'')}</span></span></button>`;
 const anode=a=>`<button class="hq-n ag" data-act="hq-open" data-k="a" data-id="${a.id}">${face(a,34)}<span><b>${esc(a.name)} <span class="cg-ia" style="font-size:10.5px;font-weight:600;padding:0 5px;border-radius:5px;background:var(--brand-soft);color:var(--brand-ink)">IA</span></b><span class="r">${esc(a.role)}</span></span></button>`;
 const mOf=n=>M.find(m=>m.n===n)||{n,c:''};
 const adm=M.filter(m=>m.r==='admin'&&!T.some(t=>t.gest.includes(m.n)));
 return `<div class="nx-bar"><p class="nx-small">Quem responde a quem. Pessoas e IAgentes no mesmo desenho, por time.</p><button class="btn s" data-act="hq-iara">${ic('sparkles','s')}Pedir à Iara para reorganizar</button></div>
 <div class="hq"><div class="hq-tree">${pnode(dono,'Dona','var(--area-5)')}<div class="hq-v"></div>${adm.length?`<div class="hq-row" style="--l:calc(50% - ${(adm.length-1)*126}px);--r:calc(50% - ${(adm.length-1)*126}px)">${adm.map(m=>`<div class="hq-col">${pnode(m,'Admin','var(--area-2)')}</div>`).join('')}</div><div class="hq-v"></div>`:''}
 <div class="hq-row" style="--l:calc(${100/(T.length*2)}%);--r:calc(${100/(T.length*2)}%)">${T.map((t,i)=>`<div class="hq-col"><div class="hq-team" style="--c:${AC[i%5]};margin-top:0"><h4>${ic('users','s')}${esc(t.name)}</h4>${t.gest.map(n=>pnode(mOf(n),'Gestor',AC[i%5])).join('')}${t.users.filter(n=>!t.gest.includes(n)).map(n=>pnode(mOf(n))).join('')}${o.agents.filter(a=>a.team===t.id).map(anode).join('')}</div></div>`).join('')}</div></div></div>
 <div class="hq-lg"><span>Linha cheia: pessoa</span><span>Linha tracejada: IAgente</span><span>Clique em alguém para ver o papel e o que pode fazer</span></div>`};
DRAWERS['hq']=d=>{const o=O();if(d.kk==='a'){const a=AG(d.id),t=TEAM(a.team);return {t:a.name,icon:'bot',b:`<div class="row" style="gap:12px;margin-bottom:14px">${face(a,48)}<div><b>${esc(a.name)}</b><div class="small">${esc(a.role)} · time ${esc(t?t.name:'')}</div></div></div><dl class="kv"><dt>Responde a</dt><dd>${esc((t&&t.gest[0])||'Você')}</dd><dt>Situação</dt><dd>${badge(a.status)}</dd></dl>`,f:`<a class="btn s" href="#agente-${a.id}" data-act="closedrawer">Abrir ${a.pron==='ela'?'a':'o'} ${esc(a.name)}</a>`}}
 const m=o.members.find(z=>z.n===d.id)||{n:d.id,c:'',r:'membro'};const teams=o.teams.filter(t=>t.gest.includes(m.n)||t.users.includes(m.n));
 return {t:m.n==='Você'?'Você (Heitor)':m.n,icon:'user',b:`<div class="row" style="gap:12px;margin-bottom:14px">${face({name:m.n},48)}<div><b>${esc(m.n)}</b><div class="small">${esc(m.c||'')}</div></div></div><dl class="kv"><dt>Papel</dt><dd>${ROLES[m.r]?ROLES[m.r].n:m.r}</dd><dt>Times</dt><dd>${teams.map(t=>esc(t.name)+(t.gest.includes(m.n)?' (gestor)':'')).join(', ')||'Nenhum'}</dd><dt>Pode</dt><dd>${ROLES[m.r]?ROLES[m.r].d:''}</dd></dl>`,f:`<a class="btn s" href="#config-pessoas" data-act="closedrawer">Mudar em Pessoas</a>`}};

Object.assign(A,{
 'rt-per'(el){X().per=+el.dataset.v;render()},
 'un-new'(){openModal({k:'un-new'});focusSoon('#un-q')},
 'un-find'(){const q=document.getElementById('un-q').value.trim();st.modal.q=q||O().name;st.modal.found=1;render()},
 'un-add'(){const sel=[...document.querySelectorAll('input[name=un-r]:checked')].map(i=>+i.value);if(!sel.length){toast('Escolha pelo menos uma unidade.');return}
  const R=RES(),x=X(),add=sel.map((i,k)=>({id:'u'+Date.now().toString(36)+k,n:R[i][0],ad:R[i][1],hr:'Puxado do Google',g:R[i][2],rv:R[i][3],ped:0,c:(x.un.length+k)%5,ags:[],st:'aberta'}));
  x.un.push(...add);st.modal=null;render();toast(`${add.length} ${add.length===1?'unidade adicionada':'unidades adicionadas'}`,()=>{x.un=x.un.filter(u=>!add.includes(u));render()})},
 'un-csv'(){toast('No OS, aqui você escolhe a planilha com nome, endereço e horário de cada unidade.')},
 'un-rev'(el){openDrawer({k:'un-rev',id:el.dataset.id})},
 'hq-open'(el){openDrawer({k:'hq',kk:el.dataset.k,id:el.dataset.id})},
 'hq-iara'(){openIara('Quero reorganizar os times: ',{page:'Negócio'})}
});
Object.assign(CHANGES,{'rt-hora'(el){const v=parseInt(String(el.value).replace(/\D/g,''),10);if(!v){toast('Use um valor em reais, como 25.');render();return}X().hora=v;render();toast(`Hora da equipe: R$ ${v}. O retorno foi recalculado.`)}});
SEARCH.push(()=>[['negocio-retorno','Negócio: retorno dos IAgentes','trending-up','Negócio'],['negocio-unidades','Negócio: unidades','map-pin','Negócio'],['negocio-hierarquia','Negócio: hierarquia','network','Negócio'],...X().un.map(u=>['negocio-unidades',u.n,'map-pin','Unidades'])]);
}
