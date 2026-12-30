/* v3.20 Base de dados › Acesso: quem vê cada base (times e IAgentes) e campos protegidos. Dados fictícios. */
{
const {S,TB}=window.DBX;
const css=document.createElement('style');css.textContent=`
.da-sec{margin-bottom:22px}
.da-sec h3{font-size:14px;font-weight:600;margin-bottom:4px;display:flex;gap:8px;align-items:center}
.da-sec>p{font-size:13px;color:var(--t2);margin-bottom:10px}
.da-row{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.da-row:last-child{border-bottom:0}
.da-row .tx{flex:1;min-width:0}.da-row .tx b{display:block;font-weight:500;font-size:14px}.da-row .tx span{font-size:12.5px;color:var(--t3)}
.da-row select.inp{width:auto;min-width:170px;min-height:34px}
.da-tm{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:var(--s2);color:var(--t2);flex:none}
.da-f{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}
.da-f:last-child{border-bottom:0}
.da-f .nm{flex:1;min-width:0;display:flex;gap:8px;align-items:center}
.da-f .sug{font-size:11.5px;padding:1px 7px;border-radius:999px;background:var(--warn-soft);color:var(--warn-ink)}
.da-seg{display:inline-flex;background:var(--s2);border-radius:var(--r2);padding:2px}
.da-seg button{all:unset;cursor:pointer;font-size:12.5px;padding:5px 9px;border-radius:calc(var(--r2) - 2px);color:var(--t2);white-space:nowrap}
.da-seg button[aria-pressed="true"]{background:var(--s3);color:var(--t1);box-shadow:0 1px 2px rgba(0,0,0,.3)}
.da-seg button:focus-visible{outline:2px solid var(--brand)}
.da-sum{display:flex;gap:8px;align-items:flex-start;background:var(--s2);border-radius:var(--r3);padding:12px 14px;font-size:13.5px;line-height:1.5;margin-bottom:18px}
.db2-acc{container:dbacc/inline-size;margin:4px 0 18px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);overflow:hidden}
.db2-acch{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;padding:12px 16px 8px}.db2-acch h3{font-size:14px;font-weight:500;display:flex;gap:8px;align-items:center}.db2-acch h3 svg{color:var(--t2)}
.db2-acl{list-style:none;margin:0;padding:0}
.db2-acl li{display:grid;grid-template-columns:minmax(140px,1fr) minmax(0,1.8fr) minmax(190px,1fr) minmax(150px,.9fr) auto;align-items:center;gap:14px;padding:10px 16px;border-top:1px solid var(--line);font-size:13px;color:var(--t2);transition:background .6s}
.db2-acl li.on{background:var(--s2)}.db2-acl li.flash{background:color-mix(in srgb,var(--brand) 12%,var(--s2))}
.db2-acl .nm{display:flex;align-items:center;gap:8px;color:var(--t1);text-decoration:none;min-height:36px}.db2-acl .nm b{font-weight:500;font-size:14px}.db2-acl .nm span{font-size:12px;color:var(--t2)}.db2-acl .nm:hover b{text-decoration:underline;text-underline-offset:3px}
.db2-acl .tms{display:flex;flex-wrap:wrap;gap:4px;min-width:0}.db2-acl .lv{max-width:100%;overflow:hidden;text-overflow:ellipsis}
@media(min-width:1024px){@container dbacc (max-width:1060px){.db2-acl li{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;grid-template-areas:'nm ags bt' 'tms pr bt';row-gap:6px}.db2-acl .nm{grid-area:nm}.db2-acl .tms{grid-area:tms}.db2-acl .ags{grid-area:ags}.db2-acl .pr{grid-area:pr}.db2-acl li>.btn{grid-area:bt}}}.db2-acl .lv{padding:2px 8px;border-radius:999px;background:var(--s3);color:var(--t1);font-size:12px;white-space:nowrap}.db2-acl .lv-nada{background:transparent;box-shadow:inset 0 0 0 1px var(--line2);color:var(--t2)}
.db2-acl .ags{display:flex;align-items:center;gap:8px;white-space:nowrap}.db2-acl .fc{display:flex}.db2-acl .fc img{border-radius:50%;box-shadow:0 0 0 2px var(--s1);margin-left:-6px}.db2-acl .fc img:first-child{margin-left:0}
.db2-acl .pr{display:flex;align-items:center;gap:6px}.db2-acl .pr svg{width:14px;height:14px}
@media(max-width:1023px){.db2-acl li{grid-template-columns:minmax(0,1fr) auto;gap:8px 12px}.db2-acl .nm{grid-column:1}.db2-acl li>button{grid-column:2;grid-row:1}.db2-acl .tms,.db2-acl .ags,.db2-acl .pr{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){.db2-acl li{transition:none}}
.da-btn .n{font-size:11px;padding:0 6px;border-radius:999px;background:var(--warn-soft);color:var(--warn-ink);margin-left:2px}
@media(max-width:767px){.db2-top{flex-wrap:wrap;row-gap:8px}.db2-top>div:first-child{flex:1 1 220px;min-width:0}.db2-trashl .li{flex-wrap:wrap}.db2-trashl .li>div:first-of-type{flex:1 1 calc(100% - 40px)!important;min-width:0}.db2-trashl .li>.btn{margin-left:30px}.db2-trashl .li>.btn~.btn{margin-left:0}.db2-welcome{display:grid!important;grid-template-columns:auto minmax(0,1fr);align-items:start}.db2-welcome button{grid-column:2;justify-self:start;margin-left:0!important}.db2-dup{flex-wrap:wrap;align-items:flex-start}.db2-dup>span{flex-basis:calc(100% - 30px)!important}.db2-dup .btn{flex:1}.da-row{flex-wrap:wrap}.da-row select.inp{width:100%}.da-f{flex-wrap:wrap}.da-seg{width:100%}.da-seg button{flex:1;text-align:center}}
html.lg :is(.da-sum,.da-seg){background:rgba(255,255,255,.055)!important}
`;document.head.appendChild(css);

const LV=[['nada','Não vê'],['ver','Só consulta'],['preenche','Consulta e preenche'],['edita','Edita tudo']];
const PV=[['todos','Todos veem'],['equipe','Só a equipe'],['adm','Só donos e admins']];
const SENS=/telefone|whats|cpf|cnpj|e-?mail|endere|nascimento|cart[ãa]o|pix|sal[áa]rio|documento/i;
/* no CRM, quem vende registra; quem cuida do pós-venda e dos relatórios só lê */
const CRMA={bento:'preenche',rita:'preenche',otto:'ver',luna:'ver',gui:'nada'};
/* IAgente parado por falta de acesso ao CRM: não vê a pasta até alguém liberar, aqui, no Início ou em Conexões; Desfazer tira de novo */
const semCrm=(b,x)=>{if(b.id==='sys-crm')O().agents.forEach(g=>{if(g.status==='erro'&&!(x.livre||{})[g.id]){if(x.ags[g.id]!=='nada'){(x.lib=x.lib||{})[g.id]=x.ags[g.id];x.ags[g.id]='nada'}}else if(x.lib&&x.lib[g.id]){x.ags[g.id]=x.lib[g.id];delete x.lib[g.id]}});return x};
const ACC=b=>{const s=S();s.acc=s.acc||{};if(s.acc[b.id])return s.acc[b.id];const o=O(),t=TB(b);
 const a={teams:Object.fromEntries(o.teams.map(t=>[t.id,'ver'])),ags:Object.fromEntries(o.agents.map((a,i)=>[a.id,(b.id==='sys-crm'&&CRMA[a.id])||(i<2?'preenche':i<4?'ver':'nada')])),prot:{}};
 t.cols.forEach((c,i)=>{if(SENS.test(c[0]))a.prot[i]='equipe'});return s.acc[b.id]=a};
/* um lugar só: cada tabela da pasta tem quem vê e quem mexe; começa igual à pasta */
const ACT=(b,t)=>{const a=ACC(b);a.tb=a.tb||{};if(a.tb[t.id])return semCrm(b,a.tb[t.id]);const x={teams:{...a.teams},ags:{...a.ags},prot:{}};t.cols.forEach((c,i)=>{if(SENS.test(c[0]))x.prot[i]='equipe'});if(t.id===TB(b).id&&a.prot)Object.assign(x.prot,a.prot);return semCrm(b,a.tb[t.id]=x)};
const TBI=(b,id)=>b.tables.find(x=>x.id===id)||TB(b);
const protN=(b,t)=>Object.values(ACT(b,t).prot).filter(v=>v!=='todos').length;
const LVS={nada:'não vê',ver:'consulta',preenche:'consulta e preenche',edita:'edita'};
/* na pasta: as tabelas e quem pode o quê em cada uma, à vista ao abrir */
window.dbFolderAcc=(b,cur)=>{const o=O(),ed=can('editar');
 return `<section class="db2-acc" aria-labelledby="db-acc-h"><div class="db2-acch"><h3 id="db-acc-h">${ic('shield','s')}Tabelas desta pasta e quem pode o quê</h3><span class="small">Donos e admins sempre editam tudo.</span></div>
 <ul class="db2-acl">${b.tables.map(t=>{const x=ACT(b,t),sees=o.agents.filter(g=>x.ags[g.id]!=='nada'),pn=protN(b,t);
  const tm=o.teams.map(m=>`<span class="lv lv-${x.teams[m.id]}">${esc(m.name)} ${LVS[x.teams[m.id]]}</span>`).join('');
  return `<li id="da-r-${t.id}" class="${t.id===cur.id?'on':''}"><a class="nm" href="#base-${b.id}" data-act="db-tbl" data-b="${b.id}" data-t="${t.id}" ${t.id===cur.id?'aria-current="true"':''}>${ic('table','s')}<b>${esc(t.n)}</b><span class="num">${t.rows.length} linhas</span></a>
   <span class="tms" aria-label="Times">${tm}</span>
   <span class="ags" aria-label="IAgentes">${sees.length?`<span class="fc">${sees.slice(0,4).map(g=>face(g,22)).join('')}</span>${sees.length} ${sees.length===1?'IAgente usa':'IAgentes usam'}`:'Nenhum IAgente usa'}</span>
   <span class="pr">${pn?`${ic('lock','s')}${pn} ${pn===1?'campo protegido':'campos protegidos'}`:`${ic('eye','s')}Nenhum campo protegido`}</span>
   <button class="btn s sm" data-act="db-access" data-id="${b.id}" data-t="${t.id}">${ed?'Mudar':'Ver'}<span class="sr"> acessos de ${esc(t.n)}</span></button></li>`}).join('')}</ul></section>`};

window.dbAccessBtn=(b,t)=>{const n=protN(b,t),x=ACT(b,t),g=O().agents.filter(a=>x.ags[a.id]!=='nada'),u=g.length?`${g.length} ${g.length===1?'IAgente usa':'IAgentes usam'}`:'Nenhum IAgente usa';return `<button class="db2-q da-btn" data-act="db-accgo" data-b="${b.id}" data-t="${t.id}" data-tip="Quem vê e quem mexe em ${esc(t.n)}${n?`. ${n} ${n===1?'campo protegido':'campos protegidos'}`:''}">${g.length?`<span class="fc">${g.slice(0,4).map(a=>face(a,24)).join('')}</span>`:''}<span class="u">${u}</span><span class="dbk">${ic(n?'lock':'shield','s')}Acessos</span></button>`};
/* a tabela aberta pelos olhos de um IAgente: o que ele pode e que campos ficam escondidos */
window.dbAsv=(b,t)=>{const s=S(),g=s.as&&AG(s.as.id);if(!g)return null;const a=ACT(b,t),lv=a.ags[g.id]||'nada',hid=lv==='nada'?[]:t.cols.map((c,i)=>i).filter(i=>(a.prot[i]||'todos')!=='todos'),L=hid.map(i=>t.cols[i][0]),de=(g.pron==='ela'?'da ':'do ')+g.name;
 return {g,lv,hid,de,tx:lv==='nada'?'não vê esta tabela.':`${lvN(lv)}.${L.length?` ${L.join(' e ')} ${L.length===1?'fica escondido':'ficam escondidos'}.`:''}`}};
const lvN=k=>LV.find(x=>x[0]===k)[1].toLowerCase();

DRAWERS['db-access']=d=>{const s=S(),b=window.DBX.BS(d.id);if(!b)return null;const t=TBI(b,d.t),a=ACT(b,t),o=O(),ed=can('editar');
 const agsSee=o.agents.filter(g=>a.ags[g.id]!=='nada'),pr=Object.entries(a.prot).filter(([,v])=>v!=='todos');
 return {t:`Acessos · ${b.n} › ${t.n}`,icon:'shield',b:`<div class="da-sum">${ic('info','s')}<span>${agsSee.length} de ${o.agents.length} IAgentes usam esta tabela.${pr.length?` ${pr.length} ${pr.length===1?'campo fica escondido':'campos ficam escondidos'} dos IAgentes e de quem não tem permissão.`:' Nenhum campo protegido.'} Quem não vê a tabela também não a encontra na busca.</span></div>
 <section class="da-sec"><h3>${ic('users','s')}Times</h3><p>O que cada time pode fazer nesta tabela.</p>${o.teams.map(tm=>`<div class="da-row"><span class="da-tm">${ic('users','s')}</span><span class="tx"><b>${esc(tm.name)}</b><span>${tm.users.length+tm.gest.length} pessoas</span></span><label class="sr" for="da-t-${tm.id}">Acesso do time ${esc(tm.name)}</label><select class="inp" id="da-t-${tm.id}" data-act-change="da-team" data-b="${b.id}" data-t="${t.id}" data-id="${tm.id}" ${ed?'':'disabled'}>${LV.map(([k,l])=>`<option value="${k}" ${a.teams[tm.id]===k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}<p class="small" style="margin-top:8px">Donos e admins sempre editam tudo.</p></section>
 <section class="da-sec"><h3>${ic('sparkles','s')}IAgentes</h3><p>Um IAgente só usa o que estiver liberado aqui, mesmo que a instrução dele peça mais.</p>${o.agents.map(g=>`<div class="da-row">${face(g,32)}<span class="tx"><b>${esc(g.name)}</b><span>${esc(g.role)}</span></span><label class="sr" for="da-a-${g.id}">Acesso ${g.pron==='ela'?'da':'do'} ${esc(g.name)}</label><select class="inp" id="da-a-${g.id}" data-act-change="da-ag" data-b="${b.id}" data-t="${t.id}" data-id="${g.id}" ${ed?'':'disabled'}>${LV.slice(0,3).map(([k,l])=>`<option value="${k}" ${a.ags[g.id]===k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}</section>
 <section class="da-sec"><h3>${ic('eye-off','s')}Campos de ${esc(t.n)}</h3><p>Quem pode ver cada campo. Campos com dados pessoais já vêm protegidos.</p>${t.cols.map((c,i)=>{const v=a.prot[i]||'todos';return `<div class="da-f"><span class="nm">${ic(v==='todos'?'eye':'lock','s')}${esc(c[0])}${SENS.test(c[0])?'<span class="sug">dado pessoal</span>':''}</span><span class="da-seg" role="group" aria-label="Quem vê ${esc(c[0])}">${PV.map(([k,l])=>`<button aria-pressed="${v===k}" data-act="da-prot" data-b="${b.id}" data-t="${t.id}" data-i="${i}" data-v="${k}" ${ed?'':'disabled'}>${l}</button>`).join('')}</span></div>`}).join('')}</section>`,
 f:`<button class="btn g" data-act="closedrawer">Fechar</button><span style="flex:1"></span><button class="btn s" data-act="da-as" data-b="${b.id}" data-t="${t.id}">${ic('eye','s')}Ver como um IAgente</button>`}};

Object.assign(CHANGES,{
 'da-team'(el){const b=window.DBX.BS(el.dataset.b),a=ACT(b,TBI(b,el.dataset.t)),old=a.teams[el.dataset.id];a.teams[el.dataset.id]=el.value;const tm=TEAM(el.dataset.id);render();toast(`Time ${tm.name}: ${lvN(el.value)}. Salvo.`,()=>{a.teams[el.dataset.id]=old;render()})},
 'da-ag'(el){const b=window.DBX.BS(el.dataset.b),a=ACT(b,TBI(b,el.dataset.t)),old=a.ags[el.dataset.id];a.ags[el.dataset.id]=el.value;const g=AG(el.dataset.id);if(b.id==='sys-crm'&&g.status==='erro'&&el.value!=='nada'){const n=(O().needs||[]).find(x=>x.kind==='falha'&&x.ag.includes(g.id));a.ags[g.id]='nada';(a.lib=a.lib||{})[g.id]=el.value;if(n&&window.PV&&window.PV.resolve('n:'+n.id,'acesso')){render();return}delete a.lib[g.id];a.livre={...(a.livre||{}),[g.id]:1};a.ags[g.id]=el.value}render();toast(`${g.name}: ${lvN(el.value)}. Vale na próxima conversa.`,()=>{a.ags[el.dataset.id]=old;if(a.livre)delete a.livre[g.id];render()})}
});
Object.assign(A,{
 'db-access'(el){openDrawer({k:'db-access',id:el.dataset.id,t:el.dataset.t})},
 /* o botão Acessos da tabela leva à lista da pasta, na linha dela */
 'db-accgo'(el){const id=el.dataset.t;go('dados-pasta-'+el.dataset.b);setTimeout(()=>{const r=document.getElementById('da-r-'+id);if(!r)return;r.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});r.classList.remove('flash');void r.offsetWidth;r.classList.add('flash');setTimeout(()=>r.classList.remove('flash'),1400);const bt=r.querySelector('button');if(bt&&window.__kbd)setTimeout(()=>bt.focus({preventScroll:true}),350)},60)},
 'da-prot'(el){const b=window.DBX.BS(el.dataset.b),t=TBI(b,el.dataset.t),a=ACT(b,t),i=+el.dataset.i,old=a.prot[i]||'todos';if(old===el.dataset.v)return;a.prot[i]=el.dataset.v;const n=t.cols[i][0];render();toast(`${n}: ${PV.find(x=>x[0]===el.dataset.v)[1].toLowerCase()}`,()=>{a.prot[i]=old;render()})},
 'da-as'(el){const b=window.DBX.BS(el.dataset.b),t=TBI(b,el.dataset.t),a=ACT(b,t),g=O().agents.find(x=>a.ags[x.id]!=='nada')||O().agents[0];
  S().cur=b.id;S().tbl[b.id]=t.id;S().as={id:g.id};st.drawer=null;if(st.route==='base-'+b.id)render();else go('base-'+b.id)}
});
}
