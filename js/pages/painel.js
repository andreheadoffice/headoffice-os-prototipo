/* Painel: um conceito só (painéis feitos de blocos). Cobre D09 e D10. Dados fictícios. */
{
const css=document.createElement('style');css.textContent=`
.pn-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.pn-b{background:linear-gradient(180deg,#1C1C1C,#161616);border:1px solid rgba(255,255,255,.08);border-radius:var(--r4);padding:18px 20px;display:flex;flex-direction:column;gap:12px;min-height:150px}
.pn-b.w2{grid-column:span 2}.pn-b.w4{grid-column:span 4}
.pn-b h3{font-size:14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:8px}
.pn-b .big{font-size:30px;font-weight:600;letter-spacing:-.02em}
.pn-b .dl{font-size:13px;display:inline-flex;gap:4px;align-items:center}
.pn-b .up{color:#4ADE80}.pn-b .dn{color:#F87171}
.pn-svg{width:100%;height:150px;display:block;overflow:visible}
.pn-svg .ax{stroke:var(--line);stroke-width:1}
.pn-svg text{fill:var(--t3);font-size:11px}
.pn-svg .bar{fill:var(--data,#B0B0B0)}
.pn-svg .bar:hover,.pn-svg .bar:focus{fill:#D4D4D4;outline:none}
.pn-svg .ln{fill:none;stroke:var(--data,#B0B0B0);stroke-width:2}
.pn-svg .ar{fill:rgba(255,255,255,.12)}
.pn-svg .hit{fill:transparent}
.pn-svg .hit:hover + .pt,.pn-svg .pt.on{opacity:1}
.pn-svg .pt{fill:var(--data,#B0B0B0);stroke:var(--s1);stroke-width:2;opacity:0}
.pn-gal{display:flex;flex-direction:column;gap:18px}
.pn-gal h4{font-size:12px;color:var(--t3);font-weight:500;margin-bottom:6px}
.pn-opt{display:flex;gap:12px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r2);background:var(--s1);cursor:pointer;width:100%;text-align:left;color:inherit;font:inherit}
.pn-opt[aria-pressed=true]{border-color:var(--brand)}
.pn-prev{border:1px dashed var(--line2);border-radius:var(--r3);padding:12px;margin-top:6px}
@media(max-width:1023px){.pn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pn-b.w4{grid-column:span 2}}
@media(max-width:767px){.pn-grid{grid-template-columns:1fr}.pn-b.w2,.pn-b.w4{grid-column:auto}}
`;document.head.appendChild(css);

const days=n=>[...Array(n)].map((_,i)=>plusDays(i-n+1));
const serie=(n,base,amp,seed)=>days(n).map((d,i)=>[d,Math.round(base+amp*Math.sin((i+seed)/2.3)+((i*7+seed*3)%9)-4)]);
/* modelos de bloco: nome, uma linha do que mede, área, tamanho, tipo */
const LIB={
 conv:['Conversas por dia','Quantas conversas os IAgentes tiveram em cada dia.','Atendimento','w2','line'],
 res:['Resolvidas sem ajuda','Parte das conversas que terminou sem passar para a equipe.','Atendimento','','kpi'],
 primeira:['Tempo da primeira resposta','Quanto o cliente espera pela primeira resposta.','Atendimento','','kpi'],
 canal:['Conversas por canal','WhatsApp, site, e-mail e Instagram lado a lado.','Atendimento','w2','bar'],
 leads:['Leads novos','Quantos leads entraram no CRM no período.','Vendas','','kpi'],
 funil:['Leads por etapa do funil','Onde os leads estão parados.','Vendas','w2','bar'],
 venda:['Vendas fechadas','Valor fechado no período, em reais.','Vendas','','kpi'],
 creditos:['Créditos usados por IAgente','Quem mais consome créditos do plano.','IAgentes','w2','bar'],
 nota:['Nota de qualidade','Média das notas que os IAgentes receberam.','IAgentes','','kpi'],
 tarefas:['Tarefas que esperam você','Tarefas paradas por falta de resposta.','IAgentes','','kpi'],
 receita:['Receita do mês','Precisa da integração com o financeiro.','Negócio','','none']
};
const PER={hoje:[1,'Hoje'],'7d':[7,'Últimos 7 dias'],'30d':[30,'Últimos 30 dias']};
function seedP(){return {cur:'geral',per:'7d',table:{},boards:[{id:'geral',n:'Visão geral',b:['res','primeira','leads','nota','conv','canal','creditos','tarefas','receita']},{id:'vendas',n:'Vendas',b:['leads','venda','funil']}]}}
const S=()=>store('painel',seedP);
const board=id=>S().boards.find(b=>b.id===id);
function data(k){const n=PER[S().per][0],o=O();
 if(k==='conv')return serie(Math.max(n,7),92,22,1).slice(-Math.max(n,7)).map(([d,v])=>[fData(d).slice(0,5),v]);
 if(k==='canal')return [['WhatsApp',412],['Site',236],['E-mail',88],['Instagram',61]].map(([l,v])=>[l,Math.round(v*n/7)]);
 if(k==='funil')return [['Novo',34],['Conversando',21],['Proposta',9],['Fechado',5]];
 if(k==='creditos'){const w=[.38,.05,.2,.13,.24,.1,.1];return o.agents.map((a,i)=>[a.name,Math.round(o.credits.used*w[i%7]*n/30)])}
 return []}
function kpi(k){const n=PER[S().per][0];return {res:['81%','+4 pontos','up'],primeira:['28 s','−6 s','up'],leads:[String(Math.round(13*n/7)),'+3','up'],nota:['8,6','−0,2','dn'],venda:[money(Math.round(18400*n/7)),'+12%','up'],tarefas:[String(window.hoTaskNeed?hoTaskNeed():0),'','']}[k]}

let tt=null;
/* Dica dos gráficos: acompanha o mouse, nunca sai do cartão e não cobre o número principal */
function ttEl(){if(!tt){tt=document.createElement('div');tt.className='pn-tt';tt.setAttribute('role','status');document.body.appendChild(tt)}return tt}
function ttShow(txt,x,y,card){const t=ttEl();t.textContent=txt;t.style.display='block';const w=t.offsetWidth,h=t.offsetHeight,r=card?card.getBoundingClientRect():{left:8,right:innerWidth-8,top:8,bottom:innerHeight-8};
 let L=x+14;if(L+w>r.right-8)L=x-14-w;L=Math.max(r.left+8,L);let T=y-h-12;if(T<r.top+8)T=y+16;T=Math.min(T,r.bottom-h-8);t.style.left=L+'px';t.style.top=T+'px'}
function ttHide(){if(tt)tt.style.display='none';document.querySelectorAll('.pn-guide').forEach(g=>g.style.opacity=0);document.querySelectorAll('.pn-ln.hov,.pn-spk.hov').forEach(s=>s.classList.remove('hov'))}
function svgSeries(svg,cx,cy){const pts=JSON.parse(svg.dataset.pts||'[]');if(!pts.length)return;const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,sx=r.width/vb.width,sy=r.height/vb.height;
 const vx=(cx-r.left)/sx;let i=0,best=1e9;pts.forEach((q,k)=>{const d=Math.abs(q[0]-vx);if(d<best){best=d;i=k}});const q=pts[i];
 const g=svg.querySelector('.pn-guide');if(g){g.style.opacity=1;g.querySelector('line').setAttribute('x1',q[0]);g.querySelector('line').setAttribute('x2',q[0]);const c=g.querySelector('circle');c.setAttribute('cx',q[0]);c.setAttribute('cy',q[1])}
 svg.classList.add('hov');ttShow(q[2],r.left+q[0]*sx,r.top+q[1]*sy,svg.closest('.pn-b'))}
document.addEventListener('mousemove',e=>{const t=e.target;if(!t.closest){return}const svg=t.closest('svg[data-pts]');if(svg){svgSeries(svg,e.clientX,e.clientY);return}
 const d=t.closest('[data-pt]');if(d){document.querySelectorAll('.pn-guide').forEach(g=>g.style.opacity=0);ttShow(d.dataset.pt,e.clientX,e.clientY,d.closest('.pn-b'));return}ttHide()},{passive:true});
document.addEventListener('focusin',e=>{const d=e.target.closest&&e.target.closest('[data-pt]');if(d){const r=d.getBoundingClientRect();ttShow(d.dataset.pt,r.left+r.width/2,r.top,d.closest('.pn-b'))}else ttHide()});
document.addEventListener('scroll',ttHide,true);

/* v3.2: blocos visuais. Cor por métrica, sparkline, gradiente, fotos dos IAgentes, rótulos com valor. */
const KC={res:['circle-check','#2DDD00'],primeira:['timer','#B0B0B0'],leads:['user-plus','#B0B0B0'],nota:['star','#F5A524'],venda:['banknote','#2DDD00'],tarefas:['hand','#F5A524']};
const CHC={WhatsApp:['message-circle','#25D366'],Site:['globe','#B0B0B0'],'E-mail':['mail','#F5A524'],Instagram:['instagram','#E1306C']};
function spark(k,col){const r=serie(10,50,14,k.length).map(x=>x[1]),m=Math.max(...r),mn=Math.min(...r),W=120,H=36,st=W/(r.length-1);
 const p=r.map((v,i)=>[i*st,H-4-(H-8)*(v-mn)/((m-mn)||1)]);const d=p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
 const pts=JSON.stringify(p.map((q,i)=>[+q[0].toFixed(1),+q[1].toFixed(1),`Dia ${i+1}: ${nfmt(r[i])}`])).replace(/"/g,'&quot;');
 return `<svg class="pn-spk" viewBox="0 0 ${W} ${H}" aria-hidden="true" data-pts="${pts}"><defs><linearGradient id="sg-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${W},${H} L0,${H} Z" fill="url(#sg-${k})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="pn-guide"><line y1="0" y2="${H}"/><circle r="3.5" fill="${col}"/></g></svg>`}
function line(rows){const W=640,H=210,L=34,B=26,T=14,m=Math.ceil(Math.max(...rows.map(r=>r[1]))*1.15/20)*20,st=(W-L-10)/(rows.length-1||1);const pt=(v,i)=>[L+i*st,T+(H-B-T)*(1-v/m)];
 const p=rows.map((r,i)=>pt(r[1],i));let d=`M${p[0][0]},${p[0][1]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],cx=(a[0]+b[0])/2;d+=` C${cx},${a[1]} ${cx},${b[1]} ${b[0]},${b[1]}`}
 const mx=rows.reduce((a,r,i)=>r[1]>rows[a][1]?i:a,0),every=Math.ceil(rows.length/8);
 return `<svg class="pn-svg pn-ln" viewBox="0 0 ${W} ${H}" role="img" aria-label="Conversas por dia" data-pts="${JSON.stringify(p.map((q,i)=>[+q[0].toFixed(1),+q[1].toFixed(1),`${rows[i][0]}: ${nfmt(rows[i][1])} conversas`])).replace(/"/g,'&quot;')}"><defs><linearGradient id="lg-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2DDD00" stop-opacity=".24"/><stop offset="1" stop-color="#2DDD00" stop-opacity="0"/></linearGradient></defs>
 ${[0,.5,1].map(f=>`<line class="gr" x1="${L}" x2="${W}" y1="${T+(H-B-T)*f}" y2="${T+(H-B-T)*f}"/><text x="${L-8}" y="${T+(H-B-T)*f+4}" text-anchor="end">${Math.round(m*(1-f))}</text>`).join('')}
 <path d="${d} L${p[p.length-1][0]},${H-B} L${p[0][0]},${H-B} Z" fill="url(#lg-a)"/><path d="${d}" fill="none" stroke="#2DDD00" stroke-width="2.5" stroke-linecap="round"/>
 <g class="pn-pk"><circle cx="${p[mx][0]}" cy="${p[mx][1]}" r="5" fill="#2DDD00" stroke="#1C1C1C" stroke-width="3"/><g class="pn-pk" transform="translate(${Math.min(W-70,Math.max(L,p[mx][0]-34))},${Math.max(0,p[mx][1]-34)})"><rect width="68" height="22" rx="11" fill="#2C2C2C"/><text x="34" y="15" text-anchor="middle" class="lb">${rows[mx][1]} no pico</text></g></g><g class="pn-guide"><line y1="${T}" y2="${H-B}"/><circle r="5" fill="#2DDD00" stroke="#1C1C1C" stroke-width="3"/></g>
 ${rows.map((r,i)=>`<rect class="hit" x="${p[i][0]-st/2}" y="0" width="${st}" height="${H-B}" tabindex="0" data-pt="${r[0]}: ${nfmt(r[1])} conversas"></rect>${i%every===0||i===rows.length-1?`<text x="${p[i][0]}" y="${H-6}" text-anchor="middle">${r[0]}</text>`:''}`).join('')}</svg>`}
function hbars(rows,unit,lead){const m=Math.max(...rows.map(r=>r[1]),1),tot=rows.reduce((a,r)=>a+r[1],0);
 return `<div class="pn-hb">${rows.map(([l,v,col,icn,av])=>`<div class="pn-hr" tabindex="0" data-pt="${esc(l)}: ${nfmt(v)}${unit||''}">${av?av:`<span class="pn-ic" style="--c:${col}">${ic(icn,'s')}</span>`}<span class="pn-hl">${esc(l)}</span><span class="pn-tr"><i style="width:${Math.max(3,v/m*100)}%;background:${col}"></i></span><span class="pn-hv num">${nfmt(v)}<small>${lead==='pct'?Math.round(v/tot*100)+'%':unit||''}</small></span></div>`).join('')}</div>`}
function bars(rows,unit){return hbars(rows.map(r=>[r[0],r[1],'#B0B0B0','chart-column']),unit)}
function block(k,i,bid){const [n,desc,,w,type]=LIB[k];const s=S(),tbl=s.table[bid+k];
 let body='',head='';
 if(type==='kpi'){const [v,dl,dir]=kpi(k),[icn,col]=KC[k]||['activity','#B0B0B0'];
  head=`<span class="pn-kic" style="--c:${col}">${ic(icn,'s')}</span>`;
  if(k==='tarefas'){const L=(store('tasks',()=>({list:[]})).list||[]).filter(t=>t.c==='voce').slice(0,3);
   body=`<div class="pn-kv"><b class="num">${v}</b><span class="small">esperam sua resposta</span></div><div class="pn-tl">${L.map(t=>{const a=t.who&&t.who.t==='a'?AG(t.who.id):null;return `<a href="#tarefa-${t.id}" class="pn-ti">${a?face(a,22):''}<span>${esc(t.t)}</span>${ic('chevron-right','s')}</a>`}).join('')}</div>`}
  else{const good=dir==='up',txt=k==='primeira'?'6 s mais rápido':dl;body=`<div class="pn-kv"><b class="num">${v}</b>${spark(k,col)}</div><span class="pn-dl ${good?'up':'dn'}">${ic(good?'trending-up':'trending-down','s')}${txt}</span><span class="small">contra os ${PER[S().per][0]} dias anteriores</span>`}}
 else if(type==='none')body=`<div class="pn-emp"><span class="pn-kic" style="--c:#B0B0B0">${ic('banknote','s')}</span><div><b>Ver a receita aqui</b><p class="small">Conecte o financeiro e este bloco mostra quanto entrou no mês.</p></div><a class="btn s sm" href="#config-integracoes">${ic('plug','s')}Conectar</a></div>`;
 else{const rows=data(k);
  if(tbl)body=`<div class="tblwrap"><table class="tbl"><thead><tr><th>${type==='line'?'Dia':'Item'}</th><th style="text-align:right">Valor</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="num" style="text-align:right">${nfmt(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  else if(type==='line'){const tot=rows.reduce((a,r)=>a+r[1],0);head=`<span class="pn-kic" style="--c:#2DDD00">${ic('messages-square','s')}</span>`;body=`<div class="pn-kv"><b class="num">${nfmt(tot)}</b><span class="small">conversas no período</span></div>${line(rows)}`}
  else if(k==='canal'){head=`<span class="pn-kic" style="--c:#B0B0B0">${ic('radio-tower','s')}</span>`;body=hbars(rows.map(([l,v])=>[l,v,(CHC[l]||['',''])[1],(CHC[l]||['circle'])[0],brand(CHB(l),24)]),'','pct')}
  else if(k==='creditos'){const o=O();head=`<span class="pn-kic" style="--c:#F5A524">${ic('zap','s')}</span>`;body=hbars(rows.map(([l,v],i)=>{const a=o.agents.find(z=>z.name===l);return [l,v,'#F5A524','zap',a?face(a,28):'']}).sort((a,b)=>b[1]-a[1]),' créditos')}
  else if(k==='funil'){head=`<span class="pn-kic" style="--c:#B0B0B0">${ic('kanban','s')}</span>`;const m=rows[0][1];body=`<div class="pn-fn">${rows.map(([l,v],i)=>`<div style="--w:${Math.max(28,v/m*100)}%;--o:${1-i*.18}"><span>${esc(l)}</span><b class="num">${v}</b></div>`).join('')}</div>`}
  else body=bars(rows)}
 return `<section class="pn-b ${w}" aria-label="${esc(n)}"><h3><span class="row" style="gap:10px">${head}${esc(n)}</span><span class="row" style="gap:2px">${type==='line'||type==='bar'?`<button class="iconbtn sm" data-act="pn-table" data-k="${bid+k}" aria-label="${tbl?'Ver como gráfico':'Ver como tabela'}" data-tip="${tbl?'Ver como gráfico':'Ver como tabela'}">${ic(tbl?'chart-column':'table','s')}</button>`:''}<button class="iconbtn sm" data-act="pop" data-pop="pn-block" data-id="${i}" aria-label="Ações do bloco ${esc(n)}" data-tip="Ações do bloco">${ic('ellipsis','s')}</button></span></h3>${body}</section>`}

function page(id){const s=S(),b=board(id||s.cur);if(!b)return notFound();s.cur=b.id;const [n,l]=PER[s.per];
 return `${pageHead('layout-dashboard','Painel','Os números do escritório em blocos. Cada painel junta os blocos que você escolher.',`<button class="btn s" data-act="pn-iara">${ic('sparkles','s')}Pedir um bloco à Iara</button><button class="btn p" data-act="pn-add">${ic('plus','s')}Adicionar bloco</button>`)}
 <nav class="tabs" aria-label="Painéis">${s.boards.map(x=>`<a href="#painel-${x.id}" ${x.id===b.id?'aria-current="page"':''}>${esc(x.n)}<span class="cnt num">${x.b.length}</span></a>`).join('')}<button data-act="pn-newboard">${ic('plus','s')}Novo painel</button></nav>
 <div class="spread" style="margin-bottom:16px"><span class="small num">${n===1?'Hoje, '+fData(new Date()):`De ${fData(plusDays(-n+1))} a ${fData(new Date())}`} · horário de Brasília</span><span class="row" style="gap:8px"><div class="seg" role="group" aria-label="Período">${Object.entries(PER).map(([k,[,lb]])=>`<button aria-pressed="${s.per===k}" data-act="pn-per" data-v="${k}">${lb.replace('Últimos ','')}</button>`).join('')}</div><button class="btn g sm" data-act="pn-export">${ic('download','s')}Exportar painel</button></span></div>
 ${b.b.length?`<div class="pn-grid">${b.b.map((k,i)=>block(k,i,b.id)).join('')}</div>`:emptyState('layout-dashboard','Este painel ainda não tem blocos','Escolha um bloco pronto na galeria ou peça um à Iara.',`<button class="btn p" data-act="pn-add">${ic('plus','s')}Adicionar bloco</button>`)}`}
PAGES.painel=()=>page();PAGES['painel-']=id=>page(id);
TITLES['painel-']=id=>'Painel › '+((board(id)||{}).n||'');

DRAWERS['pn-gal']=d=>{const areas=[...new Set(Object.values(LIB).map(x=>x[2]))],sel=d.sel;const b=board(S().cur);
 return {t:'Adicionar bloco',icon:'layout-grid',b:`<div class="pn-gal">${areas.map(a=>`<div><h4>${a}</h4><div style="display:flex;flex-direction:column;gap:6px">${Object.entries(LIB).filter(([,v])=>v[2]===a).map(([k,[n,desc]])=>`<button class="pn-opt" aria-pressed="${sel===k}" data-act="pn-pick" data-k="${k}"><span class="ic-tile">${ic(LIB[k][4]==='line'?'chart-line':LIB[k][4]==='bar'?'chart-column':'hash')}</span><span style="flex:1"><b style="font-weight:500;display:block">${n}${b.b.includes(k)?' <span class="badge b-neu">Já está no painel</span>':''}</b><span class="small">${desc}</span></span></button>`).join('')}</div></div>`).join('')}</div>
 ${sel?`<div class="pn-prev"><span class="tiny">Prévia</span><div style="margin-top:8px">${block(sel,-1,'prev')}</div></div>`:''}`,
 f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="pn-addgo" ${sel?'':'disabled'}>${sel?'Adicionar ao painel':'Escolha um bloco'}</button>`}};
MODALS['pn-newboard']=m=>({t:'Novo painel',b:`<div class="field"><label for="nb-n">Nome do painel</label><input class="inp ${m.err?'bad':''}" id="nb-n" placeholder="ex.: Atendimento">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao painel.</span>`:''}</div><p class="small">O painel começa vazio. Depois você adiciona os blocos.</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pn-createboard">Criar painel</button>`});
POPS['pn-block']=p=>{const i=+p.id;const b=board(S().cur);return `${i>0?`<button class="pi" data-act="pn-move" data-i="${i}" data-d="-1">${ic('arrow-left')}Mover para antes</button>`:''}${i<b.b.length-1?`<button class="pi" data-act="pn-move" data-i="${i}" data-d="1">${ic('chevron-right')}Mover para depois</button>`:''}<button class="pi" data-act="pn-askiara" data-i="${i}">${ic('sparkles')}Perguntar à Iara sobre este bloco</button><hr><button class="pi danger" data-act="pn-rm" data-i="${i}">${ic('trash-2')}Tirar do painel</button>`};

Object.assign(A,{
 'pn-per'(el){S().per=el.dataset.v;render()},
 'pn-table'(el){const t=S().table;t[el.dataset.k]=!t[el.dataset.k];render()},
 'pn-add'(){openDrawer({k:'pn-gal'})},
 'pn-pick'(el){st.drawer.sel=el.dataset.k;render()},
 'pn-addgo'(){const b=board(S().cur),k=st.drawer.sel;b.b.push(k);st.drawer=null;render();toast(`Bloco "${LIB[k][0]}" adicionado`,()=>{b.b.pop();render()})},
 'pn-move'(el){const b=board(S().cur),i=+el.dataset.i,j=i+(+el.dataset.d);[b.b[i],b.b[j]]=[b.b[j],b.b[i]];st.pop=null;render()},
 'pn-rm'(el){const b=board(S().cur),i=+el.dataset.i,k=b.b[i];b.b.splice(i,1);st.pop=null;render();toast(`"${LIB[k][0]}" saiu do painel`,()=>{b.b.splice(i,0,k);render()})},
 'pn-askiara'(el){const k=board(S().cur).b[+el.dataset.i];st.pop=null;openIara(`O que explica o número de "${LIB[k][0]}" neste período?`,{page:'Painel'})},
 'pn-iara'(){openIara('Crie um bloco no painel que mostre ',{page:'Painel'})},
 'pn-export'(){toast('Exportação começou. O arquivo fica pronto em instantes (simulado).')},
 'pn-newboard'(){openModal({k:'pn-newboard'});focusSoon('#nb-n')},
 'pn-createboard'(){const n=document.getElementById('nb-n').value.trim();if(!n){st.modal.err=1;render();focusSoon('#nb-n');return}const s=S(),id='p'+Date.now().toString(36);s.boards.push({id,n,b:[]});st.modal=null;go('painel-'+id);toast(`Painel "${n}" criado`)}
});
SEARCH.push(()=>S().boards.map(b=>['painel-'+b.id,`Painel ${b.n}`,'layout-dashboard','Painel']));
}
