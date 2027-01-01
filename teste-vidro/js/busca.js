/* v3.22 Busca do topo: busca em tudo (páginas, IAgentes, conversas e o texto das mensagens, tarefas, leads,
   linhas das bases, arquivos, apps, Loja), sem ligar para acento, com recentes, ações rápidas e "Perguntar à Iara". */
{
const css=document.createElement('style');css.textContent=`
.palette{width:min(680px,calc(100vw - 24px))!important;top:11vh!important}
.palette .res{max-height:56vh!important;padding:6px 6px 8px!important}
.pal-f{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.pal-f::-webkit-scrollbar{display:none}
.pal-f button{all:unset;cursor:pointer;flex:none;font-size:12.5px;padding:4px 10px;border-radius:999px;color:var(--t2);border:1px solid var(--line2);white-space:nowrap}
.pal-f button[aria-pressed="true"]{color:var(--t1);border-color:var(--brand);background:var(--brand-soft)}
.pal-f button:focus-visible{outline:2px solid var(--brand)}
.pal-f .n{font-variant-numeric:tabular-nums;color:var(--t3);margin-left:4px}
.palette .res a{gap:12px!important}
.palette .res a .pl{flex:1;min-width:0;display:flex;flex-direction:column}
.palette .res a .pl b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.palette .res a .pl span{font-size:12.5px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.palette .res a .ret{font-size:11.5px;color:var(--t3);opacity:0}
.palette .res a[aria-selected=true] .ret{opacity:1}
.palette mark{background:color-mix(in srgb,var(--brand) 26%,transparent);color:var(--t1);border-radius:3px;padding:0 1px}
.palette .res a.iara{background:linear-gradient(90deg,color-mix(in srgb,var(--area-2) 14%,transparent),transparent 70%)}
.palette .res a.iara svg{color:var(--area-2)!important}
.pal-ft{display:flex;gap:14px;align-items:center;padding:8px 14px;border-top:1px solid var(--line);font-size:12px;color:var(--t3);flex-wrap:wrap}
.pal-ft kbd{font:inherit;font-size:11px;padding:1px 6px;border:1px solid var(--line2);border-radius:5px;color:var(--t2)}
.pal-ft .sp{flex:1}
.pal-empty{padding:22px 16px;text-align:center;color:var(--t2);font-size:14px}
@media(max-width:767px){.palette{top:8px!important}.pal-ft .k{display:none}}
`;document.head.appendChild(css);

const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const mark=(t,q)=>{const n=norm(t),w0=norm(q).split(/\s+/).filter(Boolean),w=w0.length>1?w0.filter(x=>x.length>2):w0;if(!w.length)return esc(t);const hit=new Array(t.length).fill(0);w.forEach(x=>{let i=n.indexOf(x);while(i>=0){for(let k=i;k<i+x.length&&k<t.length;k++)hit[k]=1;i=n.indexOf(x,i+x.length)}});let o='',on=0;for(let i=0;i<t.length;i++){if(hit[i]&&!on){o+='<mark>';on=1}if(!hit[i]&&on){o+='</mark>';on=0}o+=esc(t[i])}return o+(on?'</mark>':'')};
const score=(label,q)=>{const n=norm(label),w=norm(q).split(/\s+/).filter(Boolean);if(!w.every(x=>n.includes(x)))return 0;let s=0;w.forEach(x=>{if(n.startsWith(x))s+=100;else if(new RegExp('(^|[^a-z0-9])'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(n))s+=60;else s+=30});return s-n.length*0.05};
const snip=(t,q)=>{const n=norm(t),i=n.indexOf(norm(q).split(/\s+/)[0]);if(i<0)return t.slice(0,70);const a=Math.max(0,i-28);return (a?'…':'')+t.slice(a,a+80)+(a+80<t.length?'…':'')};
const GROUP_ORDER=['Páginas','IAgentes','Conversas','Mensagens','Tarefas','Projetos','Processos','Leads','Dentro das bases','Base de dados','Biblioteca','Apps','Loja','Configurações'];
const KIND={todos:['Tudo'],conv:['Conversas',['Conversas','Mensagens']],ia:['IAgentes',['IAgentes','Partes dos IAgentes']],tar:['Tarefas',['Tarefas','Projetos','Processos']],dados:['Dados',['Dentro das bases','Base de dados','Leads']],pag:['Páginas',['Páginas','Configurações','Negócio','Marketing','Qualidade','Painel','Times','Apps','Loja','Biblioteca','Unidades']]};

function sources(q){const o=O();let rows=[...NAV.flatMap(([,it])=>it.map(x=>[x[0],x[1],x[2],'Páginas'])),...o.agents.map(a=>['agente-'+a.id,`${a.name} · ${a.role}`,'bot','IAgentes']),...CFG_ITEMS().map(([k,l])=>['config-'+k,'Configurações › '+l,'settings','Configurações'])];
 SEARCH.forEach(f=>{try{rows=rows.concat(f())}catch(e){}});
 if(norm(q).length>=3){
  try{window.CVX.S().list.forEach(c=>(c.msgs||[]).forEach(m=>{if(m.x&&norm(m.x).includes(norm(q).split(/\s+/)[0]))rows.push(['conversa-'+c.id,`${c.n}`,'message-square','Mensagens',snip(m.x,q)])}))}catch(e){}
  try{window.DBX.ALL().forEach(b=>b.tables.forEach((t,ti)=>t.rows.forEach((r,ri)=>{const txt=r.map(v=>Array.isArray(v)?v.join(' '):String(v==null?'':v)).join(' · ');if(norm(txt).includes(norm(q).split(/\s+/)[0]))rows.push([`base-${b.id}/${END.nomes(b.tables)[ti]}/${END.nomes(t.views)[Math.max(0,t.views.findIndex(v=>v.k==='grade'))]}/linha-${ri+1}`,String(Array.isArray(r[0])?r[0].join(', '):r[0]),'table','Dentro das bases',`${b.n} › ${t.n}: ${snip(txt,q)}`])})))}catch(e){}
 }
 return rows}

const ACTIONS=()=>[['!tk-new','Criar uma tarefa','plus','Ações'],['!pal-agent','Criar um IAgente com a Iara','sparkles','Ações'],['!glass','Ligar ou desligar o vidro líquido','sparkles','Ações'],['!newoffice','Criar escritório','building-2','Ações'],['!pwa','Instalar o app','download','Ações']];
window.paletteHtml=paletteHtml=function(){
 if(!st.palette)return '';const q=(st.pq||'').trim(),pf=st.pf||'todos';let flat=[],html='',counts={};
 const rowA=(x,i,cls)=>{flat.push(x[0]);const sub=x[4]?mark(x[4],q):esc(x[3]);return `<a href="#${esc(x[0])}" data-act="closepal" class="${cls||''}" aria-selected="${i===(st.psel||0)}">${ic(x[2])}<span class="pl"><b>${mark(x[1],q)}</b>${x[4]||!q?`<span>${sub}</span>`:''}</span><span class="ret">Enter</span></a>`};
 if(!q){const rec=(st.recent||[]).filter(r=>END.rota(r[0])!==st.route&&(!r[2]||r[2]===st.office)).slice(0,5);/* 3.28.1.2 · recentes de cada escritório */
  html=(rec.length?`<div class="grp">Recentes</div>`+rec.map(r=>rowA([r[0],r[1],'history','Recentes'],flat.length)).join(''):'')+`<div class="grp">Ações rápidas</div>`+ACTIONS().map(a=>rowA(a,flat.length)).join('');
 }else{
  const all=sources(q).map(x=>[x,Math.max(score(x[1],q),x[4]?score(x[4],q)*0.6:0)]).filter(([,s])=>s>0)
   /* quem procura um nome quer o IAgente; as partes dele (Canais, Instruções) vêm depois */
   .map(([x,s])=>[x,s+(x[3]==='IAgentes'?25:x[3]==='Partes dos IAgentes'?-25:0)]);
  const seen=new Set();const uniq=all.filter(([x])=>{const k=x[0]+'|'+x[1]+'|'+(x[4]||'');if(seen.has(k))return false;seen.add(k);return true});
  Object.entries(KIND).forEach(([k,[,G]])=>{counts[k]=k==='todos'?uniq.length:uniq.filter(([x])=>G.includes(x[3])).length});
  const F=pf==='todos'?uniq:uniq.filter(([x])=>KIND[pf][1].includes(x[3]));
  const groups={};F.sort((a,b)=>b[1]-a[1]).forEach(([x,s])=>{(groups[x[3]]=groups[x[3]]||{s:0,it:[]});const g=groups[x[3]];g.s=Math.max(g.s,s);if(g.it.length<(pf==='todos'?5:x[3]==='Partes dos IAgentes'&&groups.IAgentes?6:20))g.it.push(x)});
  html=Object.entries(groups).sort((a,b)=>b[1].s-a[1].s||(GROUP_ORDER.indexOf(a[0])-GROUP_ORDER.indexOf(b[0]))).map(([g,{it}])=>`<div class="grp">${esc(g)}</div>`+it.map(x=>rowA(x,flat.length)).join('')).join('');
  if(!F.length)html=`<div class="pal-empty">Nada com "${esc(q)}"${pf!=='todos'?' neste filtro':''}. A Iara pode procurar para você.</div>`;
  html+=`<div class="grp">Não achou?</div>`+rowA(['!iara:'+q,`Perguntar à Iara: "${q}"`,'sparkles','Ela procura nas conversas, bases e arquivos e responde em frases'],flat.length,'iara');
 }
 st._pflat=flat;
 const chips=q?`<div class="pal-f" role="group" aria-label="Filtrar resultados">${Object.entries(KIND).map(([k,[l]])=>`<button data-act="pal-f" data-k="${k}" aria-pressed="${pf===k}">${l}<span class="n">${counts[k]||0}</span></button>`).join('')}</div>`:'';
 return `<div class="backdrop" data-act="closepal"></div><div class="palette" role="dialog" aria-label="Buscar"><div class="pin">${ic('search')}<input id="palin" placeholder="Buscar em tudo: clientes, mensagens, tarefas, bases, IAgentes" value="${esc(st.pq||'')}" aria-label="Buscar em tudo" autocomplete="off"><kbd>Esc</kbd></div>${chips}<div class="res" id="palres">${html}</div><div class="pal-ft"><span class="k"><kbd>↑</kbd> <kbd>↓</kbd> para andar</span><span class="k"><kbd>Enter</kbd> para abrir</span><span class="sp"></span><span>Sem ligar para acento</span></div></div>`};
/* o campo redesenha só os resultados; os filtros mudam com o texto */
document.addEventListener('input',e=>{if(e.target.id!=='palin')return;setTimeout(()=>{const t=document.createElement('div');t.innerHTML=paletteHtml();const nf=t.querySelector('.pal-f'),of=document.querySelector('.palette .pal-f'),pin=document.querySelector('.palette .pin');if(of&&nf)of.replaceWith(nf);else if(nf&&pin)pin.after(nf);else if(of&&!nf)of.remove()},0)});
/* rotas especiais: ações e Perguntar à Iara */
const G0=go;window.go=go=function(r){if(typeof r==='string'&&r[0]==='!'){st.palette=false;const k=r.slice(1);
 if(k.startsWith('iara:')){render();openIara(k.slice(5),{page:'Busca'});return}
 if(k==='pal-agent'){render();openIara('Quero um IAgente que ',{page:'Busca'});return}
 if(k==='glass'){render();A.glass&&A.glass();return}
 if(A[k]){render();A[k]({dataset:{}});return}render();return}return G0.apply(this,arguments)};
Object.assign(A,{'pal-f'(el){st.pf=el.dataset.k;st.psel=0;const v=document.getElementById('palin')?.value;if(v!=null)st.pq=v;render();const i=document.getElementById('palin');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}});
const P0=A.palette;A.palette=function(){st.pf='todos';return P0.apply(this,arguments)};
/* recentes */
addEventListener('hashchange',()=>{const r=location.hash.slice(1);if(!r||r[0]==='!')return;setTimeout(()=>{const h=(location.hash.slice(1)||'inicio').split('?')[0],b=END.rota(h);st.recent=(st.recent||[]).filter(x=>!(END.rota(x[0])===b&&(!x[2]||x[2]===st.office)));st.recent.unshift([h,END.nome(h),st.office]);st.recent=st.recent.slice(0,8)},50)});
}
/* 3.30-p2 · busca aberta e já digitando: as letras que chegam antes do foco entram no campo, na ordem */
{const P1=A.palette;A.palette=function(){const r=P1.apply(this,arguments);const i=document.getElementById('palin');if(i)i.focus();return r};
 addEventListener('keydown',e=>{if(!st.palette||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key.length!==1)return;const i=document.getElementById('palin');if(!i||document.activeElement===i)return;
  e.preventDefault();e.stopPropagation();i.focus();const a=i.selectionStart??i.value.length,b=i.selectionEnd??a;i.value=i.value.slice(0,a)+e.key+i.value.slice(b);i.setSelectionRange(a+1,a+1);i.dispatchEvent(new Event('input',{bubbles:true}))},true)}
