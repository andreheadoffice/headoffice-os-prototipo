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
.da-btn .n{font-size:11px;padding:0 6px;border-radius:999px;background:var(--warn-soft);color:var(--warn-ink);margin-left:2px}
@media(max-width:767px){.db2-top{flex-wrap:wrap;row-gap:8px}.db2-top>div:first-child{flex:1 1 220px;min-width:0}.db2-trashl .li{flex-wrap:wrap}.db2-trashl .li>div:first-of-type{flex:1 1 calc(100% - 40px)!important;min-width:0}.db2-trashl .li>.btn{margin-left:30px}.db2-trashl .li>.btn~.btn{margin-left:0}.db2-welcome{display:grid!important;grid-template-columns:auto minmax(0,1fr);align-items:start}.db2-welcome button{grid-column:2;justify-self:start;margin-left:0!important}.db2-dup{flex-wrap:wrap;align-items:flex-start}.db2-dup>span{flex-basis:calc(100% - 30px)!important}.db2-dup .btn{flex:1}.da-row{flex-wrap:wrap}.da-row select.inp{width:100%}.da-f{flex-wrap:wrap}.da-seg{width:100%}.da-seg button{flex:1;text-align:center}}
html.lg :is(.da-sum,.da-seg){background:rgba(255,255,255,.055)!important}
`;document.head.appendChild(css);

const LV=[['nada','Não vê'],['ver','Só consulta'],['preenche','Consulta e preenche'],['edita','Edita tudo']];
const PV=[['todos','Todos veem'],['equipe','Só a equipe'],['adm','Só donos e admins']];
const SENS=/telefone|whats|cpf|cnpj|e-?mail|endere|nascimento|cart[ãa]o|pix|sal[áa]rio|documento/i;
const ACC=b=>{const s=S();s.acc=s.acc||{};if(s.acc[b.id])return s.acc[b.id];const o=O(),t=TB(b);
 const a={teams:Object.fromEntries(o.teams.map(t=>[t.id,'ver'])),ags:Object.fromEntries(o.agents.map((a,i)=>[a.id,i<2?'preenche':i<4?'ver':'nada'])),prot:{}};
 t.cols.forEach((c,i)=>{if(SENS.test(c[0]))a.prot[i]='equipe'});return s.acc[b.id]=a};
const protN=(b,t)=>Object.values(ACC(b).prot).filter(v=>v!=='todos').length;
window.dbAccessBtn=(b,t)=>{const n=protN(b,t);return `<button class="btn s sm da-btn" data-act="db-access" data-id="${b.id}" data-tip="Quem vê esta base e quais campos ficam protegidos">${ic('shield','s')}Acesso${n?`<span class="n">${n}</span>`:''}</button>`};
const lvN=k=>LV.find(x=>x[0]===k)[1].toLowerCase();

DRAWERS['db-access']=d=>{const s=S(),b=window.DBX.BS(d.id);if(!b)return null;const t=TB(b),a=ACC(b),o=O(),ed=can('editar');
 const agsSee=o.agents.filter(g=>a.ags[g.id]!=='nada'),pr=Object.entries(a.prot).filter(([,v])=>v!=='todos');
 return {t:`Acesso · ${b.n}`,icon:'shield',b:`<div class="da-sum">${ic('info','s')}<span>${agsSee.length} de ${o.agents.length} IAgentes usam esta base.${pr.length?` ${pr.length} ${pr.length===1?'campo fica escondido':'campos ficam escondidos'} dos IAgentes e de quem não tem permissão.`:' Nenhum campo protegido.'} Quem não vê a base também não a encontra na busca.</span></div>
 <section class="da-sec"><h3>${ic('users','s')}Times</h3><p>O que cada time pode fazer nesta base.</p>${o.teams.map(tm=>`<div class="da-row"><span class="da-tm">${ic('users','s')}</span><span class="tx"><b>${esc(tm.name)}</b><span>${tm.users.length+tm.gest.length} pessoas</span></span><label class="sr" for="da-t-${tm.id}">Acesso do time ${esc(tm.name)}</label><select class="inp" id="da-t-${tm.id}" data-act-change="da-team" data-b="${b.id}" data-id="${tm.id}" ${ed?'':'disabled'}>${LV.map(([k,l])=>`<option value="${k}" ${a.teams[tm.id]===k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}<p class="small" style="margin-top:8px">Donos e admins sempre editam tudo.</p></section>
 <section class="da-sec"><h3>${ic('sparkles','s')}IAgentes</h3><p>Um IAgente só usa o que estiver liberado aqui, mesmo que a instrução dele peça mais.</p>${o.agents.map(g=>`<div class="da-row">${face(g,32)}<span class="tx"><b>${esc(g.name)}</b><span>${esc(g.role)}</span></span><label class="sr" for="da-a-${g.id}">Acesso ${g.pron==='ela'?'da':'do'} ${esc(g.name)}</label><select class="inp" id="da-a-${g.id}" data-act-change="da-ag" data-b="${b.id}" data-id="${g.id}" ${ed?'':'disabled'}>${LV.slice(0,3).map(([k,l])=>`<option value="${k}" ${a.ags[g.id]===k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}</section>
 <section class="da-sec"><h3>${ic('eye-off','s')}Campos de ${esc(t.n)}</h3><p>Quem pode ver cada campo. Campos com dados pessoais já vêm protegidos.</p>${t.cols.map((c,i)=>{const v=a.prot[i]||'todos';return `<div class="da-f"><span class="nm">${ic(v==='todos'?'eye':'lock','s')}${esc(c[0])}${SENS.test(c[0])?'<span class="sug">dado pessoal</span>':''}</span><span class="da-seg" role="group" aria-label="Quem vê ${esc(c[0])}">${PV.map(([k,l])=>`<button aria-pressed="${v===k}" data-act="da-prot" data-b="${b.id}" data-i="${i}" data-v="${k}" ${ed?'':'disabled'}>${l}</button>`).join('')}</span></div>`}).join('')}</section>`,
 f:`<button class="btn g" data-act="closedrawer">Fechar</button><span style="flex:1"></span><button class="btn s" data-act="da-as" data-b="${b.id}">${ic('eye','s')}Ver como um IAgente</button>`}};

Object.assign(CHANGES,{
 'da-team'(el){const b=window.DBX.BS(el.dataset.b),a=ACC(b),old=a.teams[el.dataset.id];a.teams[el.dataset.id]=el.value;const tm=TEAM(el.dataset.id);render();toast(`Time ${tm.name}: ${lvN(el.value)}. Salvo.`,()=>{a.teams[el.dataset.id]=old;render()})},
 'da-ag'(el){const b=window.DBX.BS(el.dataset.b),a=ACC(b),old=a.ags[el.dataset.id];a.ags[el.dataset.id]=el.value;const g=AG(el.dataset.id);render();toast(`${g.name}: ${lvN(el.value)}. Vale na próxima conversa.`,()=>{a.ags[el.dataset.id]=old;render()})}
});
Object.assign(A,{
 'db-access'(el){openDrawer({k:'db-access',id:el.dataset.id})},
 'da-prot'(el){const b=window.DBX.BS(el.dataset.b),a=ACC(b),i=+el.dataset.i,old=a.prot[i]||'todos';if(old===el.dataset.v)return;a.prot[i]=el.dataset.v;const n=TB(b).cols[i][0];render();toast(`${n}: ${PV.find(x=>x[0]===el.dataset.v)[1].toLowerCase()}`,()=>{a.prot[i]=old;render()})},
 'da-as'(el){const b=window.DBX.BS(el.dataset.b),a=ACC(b),g=O().agents.find(x=>a.ags[x.id]!=='nada')||O().agents[0];const hid=Object.entries(a.prot).filter(([,v])=>v!=='todos').map(([i])=>TB(b).cols[+i][0]);
  S().as={n:g.name,d:`${lvN(a.ags[g.id]||'nada')}${hid.length?`; não vê ${hid.join(', ')}`:''}`};st.drawer=null;render()}
});
}
