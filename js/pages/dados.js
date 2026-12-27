/* Base de dados v2: as mesmas funções do OS (bases do sistema agrupadas, bases próprias, busca em tudo, Lixeira,
   visões, filtro, ordem, campos ocultos, altura da linha, substituir, ver como, automatizar, importar, CSV,
   seleção de linhas, coluna #, menu por coluna com o tipo). Uma ação principal; o resto agrupado. Dados fictícios. */
{
const css=document.createElement('style');css.textContent=`
.db2{display:grid;grid-template-columns:252px minmax(0,1fr);gap:24px;align-items:start}
.db2-side{position:sticky;top:0;display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 220px);overflow:auto;scrollbar-width:none;padding-bottom:12px}
.db2-side .search{margin-bottom:10px}
.db2-h{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--t3);padding:14px 10px 6px}
.db2-h button{border:0;background:none;color:var(--t3);cursor:pointer;padding:2px;border-radius:var(--r1);display:grid;place-items:center}
.db2-h button:hover{color:var(--t1);background:var(--s2)}
.db2-g{display:flex;align-items:center;gap:9px;width:100%;padding:7px 10px;border:0;background:none;border-radius:var(--r2);color:var(--t2);font-size:14px;font-weight:500;cursor:pointer;text-align:left}
.db2-g:hover{background:var(--s2);color:var(--t1)}
.db2-g .chev{margin-left:auto;color:var(--t3);transition:transform .2s}.db2-g[aria-expanded=true] .chev{transform:rotate(90deg)}
.db2-g .c,.db2-t .c{font-size:12px;color:var(--t3);font-variant-numeric:tabular-nums}
.db2-g .c{margin-left:auto}.db2-g .c+.chev{margin-left:6px}
.db2-t{display:flex;align-items:center;gap:9px;padding:6px 10px 6px 34px;border-radius:var(--r2);color:var(--t2);text-decoration:none;font-size:14px}
.db2-t:hover{background:var(--s2);color:var(--t1)}.db2-t[aria-current=page]{background:var(--s3);color:var(--t1)}
.db2-t .c{margin-left:auto}
.db2-t.own{padding-left:10px}
.db2-trash{margin-top:10px;border-top:1px solid var(--line);padding-top:10px}
.db2-main{min-width:0}
.db2-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px}
.db2-top h2{font-size:22px;font-weight:500;display:flex;align-items:center;gap:10px}
.db2-top h2 .lk{color:var(--t3);display:inline-grid}
.db2-top p{color:var(--t2);font-size:14px;margin-top:4px}
.db2-tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:12px;overflow-x:auto;scrollbar-width:none}
.db2-tabs a,.db2-tabs button{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 12px;border:0;background:none;color:var(--t2);font-size:14px;font-weight:500;text-decoration:none;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap}
.db2-tabs a[aria-current=page]{color:var(--t1);border-bottom-color:var(--t1)}
.db2-tabs button{color:var(--t3)}.db2-tabs button:hover,.db2-tabs a:hover{color:var(--t1)}
.db2-bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.db2-bar .search{width:240px}
.db2-q{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 10px;border:0;background:none;border-radius:var(--r2);color:var(--t2);font-size:13px;font-weight:500;cursor:pointer}
.db2-q:hover{background:var(--s2);color:var(--t1)}
.db2-q.on{background:var(--s2);color:var(--t1)}
.db2-q .n{min-width:18px;height:18px;border-radius:999px;background:var(--s4);color:var(--t1);font-size:11px;display:inline-grid;place-items:center;padding:0 5px}
.db2-sp{flex:1}
.db2-tools{display:inline-flex;align-items:center;gap:6px;margin-left:auto}
.db2-asview{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:var(--r3);background:var(--s2);margin-bottom:10px;font-size:14px}
.db2-asview b{font-weight:500}
.db2-sel{display:flex;align-items:center;gap:8px;padding:8px 10px 8px 14px;border-radius:var(--r3);background:var(--s2);margin-bottom:10px;font-size:14px}
.db2-wrap{overflow:auto;border-radius:var(--r3);box-shadow:inset 0 0 0 1px var(--line);max-height:calc(100vh - 360px);min-height:220px}
.db2-tbl{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;font-size:14px}
.db2-tbl th,.db2-tbl td{border-bottom:1px solid var(--line);border-right:1px solid var(--line);padding:0;text-align:left;white-space:nowrap;background:var(--bg)}
.db2-tbl th{position:sticky;top:0;z-index:2;background:var(--s1);height:38px;font-weight:500;color:var(--t2)}
.db2-tbl tr>*:last-child{border-right:0}
.db2-tbl .ck,.db2-tbl .nr{position:sticky;z-index:1;width:40px;min-width:40px;text-align:center;color:var(--t3);font-size:12px;font-variant-numeric:tabular-nums}
.db2-tbl .ck{left:0}.db2-tbl .nr{left:40px}
.db2-tbl th.ck,.db2-tbl th.nr{z-index:3}
.db2-tbl input[type=checkbox]{width:16px;height:16px;accent-color:#2DDD00;cursor:pointer;vertical-align:middle}
.db2-th{display:flex;align-items:center;gap:7px;width:100%;height:38px;padding:0 10px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;min-width:150px}
.db2-th:hover{color:var(--t1);background:var(--s2)}
.db2-th svg{width:14px;height:14px;flex:none}
.db2-th .tyi{color:var(--t3)}.db2-th .dn{margin-left:auto;color:var(--t3);opacity:0;transition:opacity .15s}.db2-th:hover .dn,.db2-th:focus-visible .dn{opacity:1}
.db2-th .srt{color:var(--t15)}
.db2-tbl td input.cell{display:block;width:100%;min-width:150px;height:var(--rh,38px);padding:0 10px;border:0;background:none;color:var(--t1);font-size:14px;outline:none;border-radius:0}
.db2-tbl td input.cell:focus{box-shadow:inset 0 0 0 2px rgba(45,221,0,.7);background:var(--s1)}
.db2-tbl td input.cell[readonly]{color:var(--t2);cursor:default}
.db2-tbl tr.on td{background:var(--s1)}
.db2-tbl tr:hover td{background:var(--s1)}
.db2-tbl .opt{display:inline-flex;align-items:center;height:24px;padding:0 9px;margin:0 10px;border-radius:999px;background:var(--s3);font-size:13px;color:var(--t1)}
.db2-tbl .yes{margin:0 10px;color:#4ADE80}.db2-tbl .no{margin:0 10px;color:var(--t3)}
.db2-add td{border-bottom:0}
.db2-add button{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:0;background:none;color:var(--t3);font-size:14px;cursor:pointer;width:100%}
.db2-add button:hover{color:var(--t1);background:var(--s1)}
.db2-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;font-size:13px;color:var(--t3)}
.db2-board{display:grid;grid-auto-flow:column;grid-auto-columns:260px;gap:12px;overflow-x:auto;padding-bottom:6px}
.db2-col{background:var(--s1);border-radius:var(--r4);padding:10px}
.db2-col h4{display:flex;justify-content:space-between;font-size:13px;font-weight:500;color:var(--t2);padding:4px 6px 10px}
.db2-card{background:var(--s2);border-radius:var(--r2);padding:10px 12px;margin-bottom:8px;font-size:14px}
.db2-card span{display:block;font-size:12px;color:var(--t3);margin-top:2px}
.db2-pop{padding:6px;min-width:260px}
.db2-pop h5{font-size:12px;font-weight:600;color:var(--t3);letter-spacing:.04em;text-transform:uppercase;padding:6px 8px}
.db2-pop .row2{display:flex;gap:6px;align-items:center;padding:4px 6px}
.db2-pop .row2 select,.db2-pop .row2 input{height:34px}
.db2-pop label.ck2{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:var(--r2);cursor:pointer;font-size:14px}
.db2-pop label.ck2:hover{background:var(--s3)}
.db2-pop .ty{display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:2px}
.db2-pop .pi.on{color:var(--t1);background:var(--s3)}
.db2-trashl .li{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}
.db2-welcome{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:13px;color:var(--t2)}
.db2-welcome button{border:0;background:none;color:var(--t3);cursor:pointer;text-decoration:underline;text-underline-offset:3px;font-size:13px}
.db2-dup{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 14px;border-radius:var(--r3);background:rgba(245,165,36,.08);margin-bottom:12px;font-size:14px}
.db2-dup svg{color:#F5A524;flex:none}
.db2-prev{max-height:220px;overflow:auto;border-radius:var(--r2);box-shadow:inset 0 0 0 1px var(--line)}
@media(max-width:1023px){.db2{grid-template-columns:1fr}.db2-side{position:static;max-height:none}.db2-bar .search{width:100%}}
`;document.head.appendChild(css);

/* tipos de campo, como no OS */
const TY={texto:['Texto','type'],numero:['Número','hash'],valor:['Valor em R$','dollar-sign'],data:['Data','calendar'],sim:['Sim ou não','toggle-left'],email:['E-mail','at-sign'],tel:['Telefone','phone'],link:['Link','link'],opcao:['Opção','list']};
const T=(n,cols,rows,extra)=>({id:n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),n,cols,rows,views:[{id:'v1',n:'Grade',k:'grade',f:[],s:null,h:[],rh:'m'}],view:'v1',...(extra||{})});
function seedD(o){const full=o.id==='sabor';
 const sys=[
  {id:'sys-crm',n:'CRM',ic:'contact',sys:1,tables:[
   T('Leads',[['Nome','texto'],['Empresa','texto'],['Etapa','opcao',['Novo','Em conversa','Proposta','Fechado','Perdido']],['Valor','valor'],['Telefone','tel'],['Origem','opcao',['WhatsApp','Site','Instagram','E-mail']]],
    [['Mariana Couto','Escritório Contábil Pires','Novo','1.800,00','(31) 90000-0006','WhatsApp'],['Eduardo Ramos','Construtora Horizonte','Em conversa','4.200,00','(31) 90000-0007','Site'],['Fernanda Lage','Casamento de Fernanda','Proposta','6.500,00','(31) 90000-0008','Instagram'],['Gustavo Pena','Agência Pampulha','Fechado','1.500,00','(31) 90000-0009','WhatsApp'],['Renato Siqueira','Associação Feira do Produtor','Perdido','2.800,00','(31) 90000-0010','E-mail'],['Patrícia Gomes','Clínica Bem Estar','Novo','950,00','(31) 90000-0011','WhatsApp']]),
   T('Contatos',[['Nome','texto'],['E-mail','email'],['Telefone','tel'],['Cliente desde','data']],[['Juliana Prado','juliana@exemplo.com','(31) 90000-0012','12/03/2025'],['Rodrigo Melo','rodrigo@exemplo.com','(31) 90000-0013','02/07/2025'],['Escola Pequeno Saber','contato@pequenosaber.exemplo','(31) 3000-0014','18/01/2026']])]},
  {id:'sys-ops',n:'Operações',ic:'briefcase',sys:1,tables:[
   T('Tarefas',[['Tarefa','texto'],['Situação','opcao',['A fazer','Fazendo','Precisa de você','Em revisão','Concluída']],['Responsável','texto'],['Prazo','data']],[['Atualizar cardápio de festas no site','A fazer','Rita','28/12/2026'],['Responder 3 avaliações do Google','Fazendo','Bento','23/12/2026'],['Escolher fornecedor de embalagem','Precisa de você','Guilherme','17/12/2026'],['Revisar texto da campanha de Natal','Em revisão','Luna','23/12/2026']]),
   T('Rotinas',[['Rotina','texto'],['Quando','texto'],['Ligada','sim']],[['Resumo do dia para Carla','Todo dia, 18h','Sim'],['Relatório semanal de leads','Segunda, 8h','Não']])]},
  {id:'sys-neg',n:'Negócio',ic:'target',sys:1,tables:[
   T('Metas',[['Meta','texto'],['Alvo','numero'],['Até','data']],[['Pedidos de festa no mês','40','31/12/2026'],['Nota média de atendimento','9','31/12/2026']]),
   T('Concorrentes',[['Nome','texto'],['Site','link']],[['Doces da Serra','docesdaserra.exemplo'],['Café Mineirinho','cafemineirinho.exemplo']])]},
  {id:'sys-conv',n:'Conversas',ic:'message-square',sys:1,tables:[
   T('Conversas',[['Cliente','texto'],['Canal','opcao',['WhatsApp','Site','Instagram','E-mail']],['IAgente','texto'],['Situação','opcao',['Aberta','Esperando você','Resolvida']]],[['Felipe Araújo','Site','Luna','Esperando você'],['Restaurante Dona Lia','WhatsApp','Bento','Esperando você'],['Bia Fonseca','E-mail','Otto','Resolvida']])]},
  {id:'sys-kb',n:'Conhecimento e arquivos',ic:'book-open',sys:1,tables:[
   T('Arquivos',[['Arquivo','texto'],['Pasta','texto'],['Atualizado','data']],[['Cardápio de festas 2026','Cardápio e preços','19/12/2026'],['Tabela de preços de dezembro','Cardápio e preços','21/12/2026'],['Política de trocas','Atendimento','24/08/2026']])]},
  {id:'sys-prosp',n:'Prospecção',ic:'search',sys:1,tables:[
   T('Listas',[['Lista','texto'],['Contatos','numero'],['Fonte','texto']],[['Escolas do bairro Savassi','24','Pesquisa no mapa'],['Escritórios para café da manhã','41','Planilha importada']])]},
  {id:'sys-mkt',n:'Marketing',ic:'megaphone',sys:1,tables:[
   T('Campanhas',[['Campanha','texto'],['Canal','opcao',['Instagram','WhatsApp','E-mail']],['Começa','data']],[['Natal em família','Instagram','01/12/2026'],['Encomendas de Natal','WhatsApp','05/12/2026']]),
   T('Criativos',[['Peça','texto'],['Formato','texto']],[['Pão de queijo saindo do forno','Story'],['Bastidores da cozinha','Reels']])]}];
 const own=[
  {id:'produtos',n:'Produtos e preços',ic:'database',uses:412,tables:[T('Produtos',[['Produto','texto'],['Preço','valor'],['Rende','texto'],['Disponível','sim']],[['Kit festa 50 pessoas','389,00','50 pessoas','Sim'],['Pão de queijo (cento)','78,00','100 unidades','Sim'],['Coxinha (cento)','92,00','100 unidades','Sim'],['Bolo de fubá','46,00','12 fatias','Sim'],['Torta de frango','64,00','10 fatias','Não'],['Kit café da manhã (10)','210,00','10 pessoas','Sim']])]},
  {id:'entregas',n:'Áreas de entrega',ic:'database',uses:188,tables:[T('Bairros',[['Bairro','texto'],['Taxa','valor'],['Prazo mínimo','texto']],[['Savassi','12,00','4 horas'],['Pampulha','18,00','1 dia'],['Santa Efigênia','12,00','4 horas'],['Contagem','25,00','1 dia']])]},
  {id:'faq',n:'Perguntas frequentes',ic:'database',uses:96,tables:[T('Perguntas',[['Pergunta','texto'],['Resposta','texto']],[['Vocês fazem sem glúten?','Ainda não. Temos opções sem lactose.'],['Aceitam Pix?','Sim, Pix e cartão na entrega.'],['Qual o pedido mínimo?','R$ 80,00 para entrega.']])]},
  {id:'faq2',n:'Perguntas frequentes (cópia)',ic:'database',uses:2,tables:[T('Perguntas',[['Pergunta','texto'],['Resposta','texto']],[['Aceitam Pix?','Sim, Pix e cartão na entrega.']])]}];
 return {sys:full?sys:[],bases:full?own:[],trash:full?[{b:{id:'promo',n:'Promoções antigas',ic:'database',uses:0,tables:[T('Promoções',[['Promoção','texto']],[['Black Friday 2025']])]},when:'18/12/2026',who:'Carla Mendes'}]:[],open:{'sys-crm':true},cur:null,tbl:{},undo:[],redo:[],welcome:true,dupHidden:false,q:'',gq:'',sel:[],as:null,autos:[]}}
const S=()=>store('db2',seedD);
const ALL=()=>{const s=S();return [...s.sys,...s.bases]};
const BS=id=>ALL().find(b=>b.id===id);
const TB=b=>{const s=S();return b.tables.find(t=>t.id===s.tbl[b.id])||b.tables[0]};
const VW=t=>t.views.find(v=>v.id===t.view)||t.views[0];
function dbSnap(t){const s=S();s.undo.push({t,cols:clone(t.cols),rows:clone(t.rows)});if(s.undo.length>30)s.undo.shift();s.redo=[]}
const RH={b:30,m:38,a:56};
const canEdit=()=>can('editar')&&!S().as;
function visRows(t,v){const s=S();let rows=t.rows.map((r,i)=>[r,i]);const q=s.q.trim().toLowerCase();
 if(q)rows=rows.filter(([r])=>r.join(' ').toLowerCase().includes(q));
 v.f.forEach(f=>{rows=rows.filter(([r])=>String(r[f.c]||'').toLowerCase().includes(f.v.toLowerCase()))});
 if(v.s){const {c,d}=v.s;rows.sort((a,b)=>{const x=a[0][c]||'',y=b[0][c]||'';const nx=parseFloat(String(x).replace(/\./g,'').replace(',','.')),ny=parseFloat(String(y).replace(/\./g,'').replace(',','.'));const r=!isNaN(nx)&&!isNaN(ny)?nx-ny:String(x).localeCompare(String(y),'pt');return d==='desc'?-r:r})}
 return rows}
function cellHtml(t,col,v,r,c){const [n,ty]=col,ro=!canEdit();
 if(ty==='opcao')return `<button class="opt" data-act="pop" data-pop="db-opt" data-id="${r}:${c}" ${ro?'disabled':''} aria-label="${esc(n)}: ${esc(v||'vazio')}">${esc(v||'Escolher')}</button>`;
 if(ty==='sim')return `<button class="${v==='Sim'?'yes':'no'}" style="border:0;background:none;cursor:${ro?'default':'pointer'};font:inherit;height:var(--rh,38px)" data-act="db-yn" data-r="${r}" data-c="${c}" ${ro?'disabled':''} aria-label="${esc(n)}: ${esc(v||'Não')}">${ic(v==='Sim'?'check':'x','s')} ${v==='Sim'?'Sim':'Não'}</button>`;
 return `<input class="cell" value="${esc(v||'')}" ${ro?'readonly':''} data-act-change="db-cell" data-r="${r}" data-c="${c}" aria-label="${esc(n)}, linha ${r+1}">`}
function board(t,v){const ci=t.cols.findIndex(c=>c[1]==='opcao');const rows=visRows(t,v);const ops=t.cols[ci][2];
 return `<div class="db2-board">${ops.map(op=>{const L=rows.filter(([r])=>r[ci]===op);return `<div class="db2-col"><h4><span>${esc(op)}</span><span class="num">${L.length}</span></h4><div class="db2-cards">${L.map(([r])=>`<div class="db2-card">${esc(r[0])}<span>${esc(r[1]||'')}</span></div>`).join('')||'<p class="small" style="padding:0 6px 6px">Nada aqui.</p>'}</div></div>`}).join('')}</div>`}
function side(b){const s=S(),q=s.gq.trim().toLowerCase();
 const tl=(x,own)=>x.tables.map(t=>`<a class="db2-t ${own?'own':''}" href="#base-${x.id}" data-act="db-tbl" data-b="${x.id}" data-t="${t.id}" ${b&&b.id===x.id&&TB(b).id===t.id?'aria-current="page"':''}>${ic(own?'table':'table','s')}<span>${esc(own?x.n:t.n)}</span><span class="c">${t.rows.length}</span></a>`).join('');
 const hits=q?ALL().flatMap(x=>x.tables.flatMap(t=>t.rows.filter(r=>r.join(' ').toLowerCase().includes(q)).map(r=>[x,t,r]))).slice(0,12):null;
 const cur=b?(b.sys?TB(b).n:b.n):(st.route==='dados-lixeira'?'Lixeira':'Escolha uma base');
 return `<button class="db2-mtog" data-act="db-mside" aria-expanded="${!!s.mside}">${ic('database','s')}<span>${esc(cur)}</span>${ic('chevron-down','s')}</button><aside class="db2-side ${s.mside?'m-open':''}" aria-label="Bases">
  <div class="search">${ic('search','s')}<input class="inp" id="db-gq" placeholder="Buscar em todas as bases" value="${esc(s.gq)}" data-act-input="db-gq" aria-label="Buscar registros em todas as bases" autocomplete="off"></div>
  ${hits?`<div class="db2-h"><span>${hits.length} encontrados</span></div>${hits.map(([x,t,r])=>`<a class="db2-t own" href="#base-${x.id}" data-act="db-tbl" data-b="${x.id}" data-t="${t.id}">${ic('search','s')}<span style="overflow:hidden;text-overflow:ellipsis">${esc(r[0])}</span><span class="c">${esc(x.sys?t.n:x.n)}</span></a>`).join('')||'<p class="small" style="padding:6px 10px">Nada encontrado.</p>'}`:`
  <div class="db2-h"><span>Do sistema</span></div>
  ${s.sys.map(x=>{const op=!!s.open[x.id];const n=x.tables.reduce((a,t)=>a+t.rows.length,0);return `<button class="db2-g" data-act="db-grp" data-id="${x.id}" aria-expanded="${op}">${ic(x.ic,'s')}<span>${esc(x.n)}</span><span class="c">${n}</span>${ic('chevron-right','s').replace('class="i s"','class="i s chev"')}</button>${op?tl(x,false):''}`}).join('')}
  <div class="db2-h"><span>Suas bases</span><button data-act="db-new" aria-label="Nova base" data-tip="Nova base">${ic('plus','s')}</button></div>
  ${[...s.bases].sort((x,y)=>y.uses-x.uses).map(x=>x.tables.length>1?`<button class="db2-g" data-act="db-grp" data-id="${x.id}" aria-expanded="${!!s.open[x.id]}">${ic('database','s')}<span>${esc(x.n)}</span>${ic('chevron-right','s').replace('class="i s"','class="i s chev"')}</button>${s.open[x.id]?tl(x,false):''}`:tl(x,true)).join('')||'<p class="small" style="padding:4px 10px">Nenhuma base sua ainda.</p>'}
  <div class="db2-trash"><a class="db2-t own" href="#dados-lixeira" ${st.route==='dados-lixeira'?'aria-current="page"':''}>${ic('trash-2','s')}<span>Lixeira</span><span class="c">${s.trash.length||''}</span></a></div>`}
 </aside>`}
function page(id){const s=S();
 const top=pageHead('database','Base de dados','As tabelas que os IAgentes consultam e preenchem: clientes, pedidos, preços, regras.','');
 if(!ALL().length)return top+emptyState('database','Nenhuma base ainda','Comece pela lista de produtos e preços: é o que os clientes mais perguntam. Dá para importar de uma planilha.',`<div class="row" style="justify-content:center"><button class="btn p" data-act="db-new">${ic('plus','s')}Criar base</button><button class="btn s" data-act="db-import">${ic('import','s')}Importar planilha</button></div>`);
 const b=BS(id)||[...s.bases].sort((x,y)=>y.uses-x.uses)[0]||s.sys[0];s.cur=b.id;if(b.sys)s.open[b.id]=true;
 const t=TB(b),v=VW(t),rows=visRows(t,v),hid=new Set(v.h),cols=t.cols.map((c,i)=>[c,i]).filter(([,i])=>!hid.has(i));
 const dup=!s.dupHidden&&s.bases.some(x=>x.id==='faq2');const ed=canEdit();
 const selN=s.sel.length,allOn=rows.length&&rows.every(([,i])=>s.sel.includes(i));
 const hasOpt=t.cols.some(c=>c[1]==='opcao');
 return top+`<div class="db2">${side(b)}<div class="db2-main">
  ${s.welcome?`<p class="db2-welcome">${ic('info','s')}As bases do sistema o OS cria e preenche sozinho. As suas, você monta do jeito que quiser.<button data-act="db-hidewel">Entendi</button></p>`:''}
  ${dup&&!b.sys?`<div class="db2-dup">${ic('triangle-alert','s')}<span style="flex:1">"Perguntas frequentes (cópia)" parece repetir "Perguntas frequentes".</span><button class="btn s sm" data-act="db-merge">Ver e juntar</button><button class="btn g sm" data-act="db-keep">Manter as duas</button></div>`:''}
  <div class="db2-top"><div><h2>${esc(b.n)}${b.sys?`<span class="lk" data-tip="Base do sistema: o nome e as tabelas são fixos. Os registros você pode editar.">${ic('lock','s')}</span>`:''}</h2><p>${b.sys?`Criada e preenchida pelo OS. ${b.tables.length} ${b.tables.length>1?'tabelas':'tabela'}.`:`Consultada ${nfmt(b.uses)} vezes pelos IAgentes nos últimos 30 dias.`}</p></div>
   <span class="row" style="gap:6px">${window.dbAccessBtn?dbAccessBtn(b,t):''}${b.sys?'':`<button class="iconbtn" data-act="pop" data-pop="db-base" data-id="${b.id}" aria-label="Mais ações da base" data-tip="Renomear, juntar, excluir">${ic('ellipsis')}</button>`}</span></div>
  <nav class="db2-tabs" aria-label="Tabelas e visões">${b.tables.length>1?b.tables.map(x=>`<a href="#base-${b.id}" data-act="db-tbl" data-b="${b.id}" data-t="${x.id}" ${x.id===t.id?'aria-current="page"':''}>${ic('table','s')}${esc(x.n)}</a>`).join('')+'<span style="width:12px"></span>':''}${t.views.map(x=>`<a href="#base-${b.id}" data-act="db-view" data-id="${x.id}" ${x.id===v.id?'aria-current="page"':''}>${ic(x.k==='quadro'?'kanban':'layout-grid','s')}${esc(x.n)}</a>`).join('')}<button data-act="pop" data-pop="db-addview" data-id="${t.id}">${ic('plus','s')}Adicionar visão</button></nav>
  ${s.as?`<div class="db2-asview">${ic('eye','s')}<span style="flex:1">Vendo como <b>${esc(s.as.n)}</b>: ${esc(s.as.d)}</span><button class="btn s sm" data-act="db-asoff">Encerrar visualização</button></div>`:''}
  ${selN?`<div class="db2-sel"><b style="font-weight:500">${selN} ${selN>1?'linhas selecionadas':'linha selecionada'}</b><span style="flex:1"></span><button class="btn g sm" data-act="db-csv" data-sel="1">${ic('download','s')}Baixar CSV</button><button class="btn g sm" data-act="db-selclear">Limpar</button>${ed?`<button class="btn s sm" data-act="db-seldel" style="color:#F87171">${ic('trash-2','s')}Excluir</button>`:''}</div>`:`
  <div class="db2-bar" role="toolbar" aria-label="Ferramentas da tabela">
   <div class="search">${ic('search','s')}<input class="inp" id="db-q" placeholder="Buscar nesta tabela" value="${esc(s.q)}" data-act-input="db-q" aria-label="Buscar nesta tabela" autocomplete="off"></div>
   <button class="db2-q ${v.f.length?'on':''}" data-act="pop" data-pop="db-filter" data-id="${t.id}">${ic('filter','s')}Filtrar${v.f.length?`<span class="n">${v.f.length}</span>`:''}</button>
   <button class="db2-q ${v.s?'on':''}" data-act="pop" data-pop="db-sort" data-id="${t.id}">${ic('arrow-up-down','s')}Ordenar${v.s?`<span class="n">1</span>`:''}</button>
   <button class="db2-q ${v.h.length?'on':''}" data-act="pop" data-pop="db-hide" data-id="${t.id}">${ic('eye-off','s')}Campos${v.h.length?`<span class="n">${v.h.length} ocultos</span>`:''}</button>
   <span class="db2-sp"></span>
   <span class="db2-tools"><button class="iconbtn" data-act="db-undo" ${s.undo.length?'':'disabled'} aria-label="Desfazer" data-tip="Desfazer · Ctrl Z">${ic('undo-2')}</button>
   <button class="iconbtn" data-act="db-redo" ${s.redo.length?'':'disabled'} aria-label="Refazer" data-tip="Refazer">${ic('redo-2')}</button>
   <button class="iconbtn" data-act="pop" data-pop="db-as" data-id="${t.id}" aria-label="Ver como outra pessoa" data-tip="Ver como outra pessoa">${ic('eye')}</button>
   <button class="iconbtn" data-act="pop" data-pop="db-more" data-id="${t.id}" aria-label="Mais ferramentas" data-tip="Altura da linha, substituir, importar, automatizar, CSV">${ic('ellipsis')}</button>
   ${ed?`<button class="btn p sm" data-act="db-addrow">${ic('plus','s')}Adicionar linha</button>`:''}</span>
  </div>`}
  ${v.k==='quadro'&&hasOpt?board(t,v):`<div class="db2-wrap" style="--rh:${RH[v.rh]}px"><table class="db2-tbl" aria-label="${esc(t.n)}"><thead><tr><th class="ck"><input type="checkbox" data-act-change="db-selall" ${allOn?'checked':''} aria-label="Selecionar todas as linhas"></th><th class="nr">#</th>${cols.map(([[n,ty],i])=>`<th><button class="db2-th" data-act="pop" data-pop="db-col" data-id="${i}" aria-label="${esc(n)}, campo do tipo ${TY[ty][0]}. Abrir opções">${ic(TY[ty][1],'s').replace('class="i s"','class="i s tyi"')}<span>${esc(n)}</span>${v.s&&v.s.c===i?`<span class="srt">${ic(v.s.d==='desc'?'chevron-down':'chevron-down','s')}</span>`:''}${ic('chevron-down','s').replace('class="i s"','class="i s dn"')}</button></th>`).join('')}${ed&&!b.sys?`<th style="width:44px"><button class="db2-th" style="min-width:44px;justify-content:center" data-act="db-addcol" aria-label="Novo campo" data-tip="Novo campo">${ic('plus','s')}</button></th>`:''}</tr></thead>
  <tbody>${rows.map(([r,i],k)=>`<tr class="${s.sel.includes(i)?'on':''}"><td class="ck"><input type="checkbox" data-act-change="db-sel" data-r="${i}" ${s.sel.includes(i)?'checked':''} aria-label="Selecionar linha ${k+1}"></td><td class="nr">${k+1}</td>${cols.map(([c,j])=>`<td>${cellHtml(t,c,r[j],i,j)}</td>`).join('')}${ed&&!b.sys?'<td></td>':''}</tr>`).join('')}
  ${!rows.length?`<tr><td colspan="${cols.length+3}" style="padding:18px 14px;color:var(--t3)">${t.rows.length?'Nenhuma linha com esse filtro ou busca.':'Esta tabela ainda está vazia.'}</td></tr>`:''}
  ${ed?`<tr class="db2-add"><td colspan="${cols.length+3}"><button data-act="db-addrow">${ic('plus','s')}Nova linha</button></td></tr>`:''}</tbody></table></div>`}
  <div class="db2-foot"><span>${rows.length===t.rows.length?`${t.rows.length} ${t.rows.length===1?'linha':'linhas'}`:`${rows.length} de ${t.rows.length} linhas`} · ${t.cols.length} campos${v.h.length?` (${v.h.length} ocultos)`:''}</span><span>${ed?'Clique numa célula para editar. Salva sozinho.':'Só leitura'}${s.autos.filter(a=>a.t===t.id).length?` · ${ic('zap','s')} ${s.autos.filter(a=>a.t===t.id).length} automação ligada`:''}</span></div>
 </div></div>`}
function trashPage(){const s=S();return pageHead('database','Base de dados','As tabelas que os IAgentes consultam e preenchem: clientes, pedidos, preços, regras.','')+`<div class="db2">${side(null)}<div class="db2-main"><div class="db2-top"><div><h2>${ic('trash-2')}Lixeira</h2><p>Bases excluídas ficam aqui por 30 dias. Os IAgentes não consultam o que está na Lixeira.</p></div></div>
 <div class="db2-trashl">${s.trash.map((x,i)=>`<div class="li">${ic('database','s')}<div style="flex:1"><b style="font-weight:500">${esc(x.b.n)}</b><div class="small">Excluída por ${esc(x.who)} em ${esc(x.when)} · ${(n=>n+(n===1?' linha':' linhas'))(x.b.tables.reduce((a,t)=>a+t.rows.length,0))}</div></div><button class="btn s sm" data-act="db-restore" data-i="${i}">${ic('rotate-ccw','s')}Restaurar</button><button class="btn g sm" data-act="db-purge" data-i="${i}">Apagar de vez</button></div>`).join('')||'<p class="small" style="padding:18px 0">A Lixeira está vazia.</p>'}</div></div></div>`}
window.DBX={S,BS,TB,ALL};
PAGES.dados=()=>page();PAGES['base-']=id=>BS(id)?page(id):notFound();PAGES['dados-lixeira']=()=>trashPage();
TITLES['base-']=id=>'Base de dados › '+((BS(id)||{}).n||'');TITLES['dados-lixeira']=()=>'Base de dados › Lixeira';
const curT=()=>{const b=BS(S().cur);return b?TB(b):null};
const curB=()=>BS(S().cur);
POPS['db-base']=p=>`<button class="pi" data-act="db-rename" data-id="${p.id}">${ic('pencil')}Renomear base</button><button class="pi" data-act="db-addtable" data-id="${p.id}">${ic('table')}Nova tabela nesta base</button><button class="pi" data-act="db-dupbase" data-id="${p.id}">${ic('copy')}Duplicar base</button><hr><button class="pi danger" data-act="db-del" data-id="${p.id}">${ic('trash-2')}Mover para a Lixeira</button>`;
POPS['db-more']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Altura da linha</h5>${[['b','Baixa'],['m','Média'],['a','Alta']].map(([k,l])=>`<button class="pi ${v.rh===k?'on':''}" data-act="db-rh" data-k="${k}">${ic(v.rh===k?'check':'rows-3')}${l}</button>`).join('')}<hr>${canEdit()?`<button class="pi" data-act="db-replace">${ic('replace')}Substituir valores</button><button class="pi" data-act="db-import">${ic('import')}Importar planilha</button><button class="pi" data-act="db-auto">${ic('zap')}Automatizar</button>`:''}<button class="pi" data-act="db-csv">${ic('download')}Baixar CSV</button><button class="pi" data-act="db-keys">${ic('key-round')}Chaves de API</button></div>`};
POPS['db-filter']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Mostrar só as linhas em que</h5>${v.f.map((f,i)=>`<div class="row2"><span class="small" style="flex:1">${esc(t.cols[f.c][0])} contém "<b style="color:var(--t1);font-weight:500">${esc(f.v)}</b>"</span><button class="iconbtn sm" data-act="db-frm" data-i="${i}" aria-label="Tirar filtro">${ic('x','s')}</button></div>`).join('')}<div class="row2"><select class="inp" id="db-fc" aria-label="Campo">${t.cols.map((c,i)=>`<option value="${i}">${esc(c[0])}</option>`).join('')}</select></div><div class="row2"><input class="inp" id="db-fv" placeholder="contém…" aria-label="Valor" autocomplete="off"><button class="btn s sm" data-act="db-fadd">Aplicar</button></div>${v.f.length?`<hr><button class="pi" data-act="db-fclear">${ic('x')}Limpar filtros</button>`:''}</div>`};
POPS['db-sort']=()=>{const t=curT(),v=VW(t);const num=c=>c[1]==='numero'||c[1]==='valor';return `<div class="db2-pop db2-sortp"><h5>Ordenar por</h5><div class="db2-sortg">${t.cols.map((c,i)=>`<span class="nm">${esc(c[0])}</span><button class="btn ${v.s&&v.s.c===i&&v.s.d==='asc'?'s':'g'} sm" data-act="db-sort" data-c="${i}" data-d="asc" aria-label="${esc(c[0])}: ${num(c)?'menor primeiro':'de A a Z'}">${num(c)?ic('arrow-up','s')+'Menor':'A → Z'}</button><button class="btn ${v.s&&v.s.c===i&&v.s.d==='desc'?'s':'g'} sm" data-act="db-sort" data-c="${i}" data-d="desc" aria-label="${esc(c[0])}: ${num(c)?'maior primeiro':'de Z a A'}">${num(c)?ic('arrow-down','s')+'Maior':'Z → A'}</button>`).join('')}</div>${v.s?`<hr><button class="pi" data-act="db-sort" data-c="-1">${ic('x')}Sem ordem</button>`:''}</div>`};
POPS['db-hide']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Campos visíveis nesta visão</h5>${t.cols.map((c,i)=>`<label class="ck2"><input type="checkbox" data-act-change="db-hidef" data-c="${i}" ${v.h.includes(i)?'':'checked'} ${i===0?'disabled':''}>${ic(TY[c[1]][1],'s')}<span style="flex:1">${esc(c[0])}</span>${i===0?'<span class="small">Sempre visível</span>':''}</label>`).join('')}</div>`};
POPS['db-col']=p=>{const t=curT(),i=+p.id,c=t.cols[i],b=curB(),ed=canEdit()&&!b.sys;return `<div class="db2-pop"><h5>${esc(c[0])} · ${TY[c[1]][0]}</h5>${ed?`<button class="pi" data-act="db-colren" data-c="${i}">${ic('pencil')}Renomear campo</button>`:''}<button class="pi" data-act="db-sort" data-c="${i}" data-d="asc">${ic('arrow-up-down')}Ordenar ${c[1]==='numero'||c[1]==='valor'?'do menor para o maior':'de A a Z'}</button><button class="pi" data-act="db-colfilter" data-c="${i}">${ic('filter')}Filtrar por este campo</button>${i?`<button class="pi" data-act="db-hidecol" data-c="${i}">${ic('eye-off')}Ocultar nesta visão</button>`:''}${ed?`<hr><h5>Tipo do campo</h5><div class="ty">${Object.entries(TY).filter(([k])=>k!=='opcao').map(([k,[l,ico]])=>`<button class="pi ${c[1]===k?'on':''}" data-act="db-coltype" data-c="${i}" data-k="${k}">${ic(ico)}${l}</button>`).join('')}</div>${i?`<hr><button class="pi danger" data-act="db-coldel" data-c="${i}">${ic('trash-2')}Excluir campo</button>`:''}`:b.sys?'<hr><p class="small" style="padding:6px 8px">Campo do sistema: nome e tipo são fixos.</p>':''}</div>`};
POPS['db-opt']=p=>{const [r,c]=p.id.split(':').map(Number),t=curT(),col=t.cols[c];return `<div class="db2-pop">${col[2].map(o=>`<button class="pi ${t.rows[r][c]===o?'on':''}" data-act="db-setopt" data-r="${r}" data-c="${c}" data-v="${esc(o)}">${t.rows[r][c]===o?ic('check'):ic('square')}${esc(o)}</button>`).join('')}</div>`};
POPS['db-addview']=()=>{const t=curT(),hasOpt=t.cols.some(c=>c[1]==='opcao');return `<div class="db2-pop"><h5>Nova visão</h5><button class="pi" data-act="db-newview" data-k="grade">${ic('layout-grid')}Grade<span class="small" style="margin-left:auto">com filtros próprios</span></button><button class="pi" data-act="db-newview" data-k="quadro" ${hasOpt?'':'disabled'}>${ic('kanban')}Quadro<span class="small" style="margin-left:auto">${hasOpt?'por '+esc(t.cols.find(c=>c[1]==='opcao')[0]):'precisa de um campo de opção'}</span></button></div>`};
POPS['db-as']=()=>`<div class="db2-pop"><h5>Ver esta tabela como</h5>${[['Paula Reis','Equipe','só vê, não edita'],['Bento','IAgente','lê e escreve linhas novas'],['Otto','IAgente','sem acesso a esta tabela']].map(([n,r,d],i)=>`<button class="pi" data-act="db-as" data-i="${i}">${ic(r==='IAgente'?'sparkles':'users')}<span style="flex:1">${n}<span class="small" style="display:block">${r} · ${d}</span></span></button>`).join('')}</div>`;
const AS=[{n:'Paula Reis (Equipe)',d:'ela só vê, não edita.'},{n:'Bento (IAgente)',d:'ele lê tudo e só cria linhas novas.'},{n:'Otto (IAgente)',d:'ele não vê esta tabela. Para dar acesso, abra a página dele.'}];
MODALS['db-name']=m=>({t:m.id?'Renomear base':m.tbl?'Nova tabela':'Nova base',b:`<div class="field"><label for="db-n">${m.tbl?'Nome da tabela':'Nome da base'}</label><input class="inp ${m.err?'bad':''}" id="db-n" value="${esc(m.v||'')}" placeholder="${m.tbl?'ex.: Fornecedores':'ex.: Horários das lojas'}">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome.</span>`:''}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-namego">${m.id?'Renomear':'Criar'}</button>`});
MODALS['db-col']=m=>({t:m.c!=null?'Renomear campo':'Novo campo',b:`<div class="field"><label for="dc-n">Nome do campo</label><input class="inp ${m.err?'bad':''}" id="dc-n" value="${esc(m.v||'')}">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao campo.</span>`:''}</div>${m.c!=null?'':`<fieldset style="border:0;padding:0;margin:0"><legend class="small" style="margin-bottom:8px">Tipo</legend><div class="grid2">${Object.entries(TY).filter(([k])=>k!=='opcao').map(([k,[l,i]],n)=>`<label class="choice"><input type="radio" name="dc-t" value="${k}" ${n?'':'checked'}>${ic(i)}<span><b>${l}</b></span></label>`).join('')}</div></fieldset>`}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-colgo">${m.c!=null?'Renomear':'Criar campo'}</button>`});
MODALS['db-replace']=m=>{const t=curT();const q=m.q||'',n=q?t.rows.reduce((a,r)=>a+r.filter(v=>String(v).includes(q)).length,0):0;return {t:'Substituir valores',b:`<div class="field"><label for="dr-a">Procurar</label><input class="inp" id="dr-a" value="${esc(q)}" data-act-input="db-rq" placeholder="ex.: Savassi"></div><div class="field"><label for="dr-b">Trocar por</label><input class="inp" id="dr-b" value="${esc(m.r||'')}"></div><p class="small">${q?`${n} ${n===1?'célula muda':'células mudam'} em "${esc(t.n)}". Dá para desfazer.`:'Mostro quantas células mudam antes de trocar.'}</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-replgo" ${n?'':'disabled'}>Substituir ${n||''}</button>`}};
MODALS['db-auto']=m=>{const t=curT();return {t:`Automatizar "${t.n}"`,b:`<p class="small" style="margin-bottom:14px">Escolha quando e o que acontece. Nada é enviado a clientes sem você ligar.</p><div class="field"><label for="da-w">Quando</label><select class="inp" id="da-w"><option>Uma linha nova for criada</option><option>Uma linha mudar</option>${t.cols.some(c=>c[1]==='opcao')?`<option>${esc(t.cols.find(c=>c[1]==='opcao')[0])} mudar</option>`:''}</select></div><div class="field"><label for="da-d">Fazer</label><select class="inp" id="da-d"><option>Avisar um IAgente para seguir</option><option>Avisar a equipe no Início</option><option>Mandar e-mail para mim</option></select></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-autogo">Ligar automação</button>`}};
MODALS['db-keys']=()=>({t:'Chaves de API',b:`<p class="small" style="margin-bottom:12px">Para outro sistema ler ou gravar nestas bases. Cada chave pode ser revogada.</p><div class="list"><div class="li">${ic('key-round')}<div style="flex:1"><b style="font-weight:500">Planilha do financeiro</b><div class="small">Leitura · usada há 2 dias</div></div><button class="btn g sm" data-act="soon">Revogar</button></div></div>`,f:`<button class="btn g" data-act="closemodal">Fechar</button><button class="btn s" data-act="soon">${ic('plus','s')}Criar chave</button>`});
MODALS['db-import']=m=>({t:'Importar planilha',wide:1,b:m.step?`<p>Encontramos <b>4 linhas</b> e 3 colunas em <b>horarios-lojas.csv</b>. Confira antes de importar:</p><div class="db2-prev"><table class="tbl"><thead><tr><th>Loja</th><th>Abre</th><th>Fecha</th></tr></thead><tbody>${[['Savassi','07:00','19:00'],['Pampulha','08:00','18:00'],['Centro','07:00','20:00'],['Contagem','08:00','17:00']].map(r=>`<tr>${r.map(v=>`<td class="num">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small" style="margin-top:10px">Vai criar a base "Horários das lojas". Nada é apagado.</p>`
 :`<div class="empty" style="border:1px dashed var(--line2);border-radius:var(--r3);padding:28px"><div class="eic">${ic('file-spreadsheet')}</div><h3>Arraste uma planilha aqui</h3><p>CSV ou Excel. A primeira linha vira o nome dos campos.</p><button class="btn s" data-act="db-pick">${ic('upload','s')}Escolher arquivo</button></div>`,
 f:`<button class="btn g" data-act="closemodal">Cancelar</button>${m.step?`<button class="btn p" data-act="db-importgo">Importar 4 linhas</button>`:''}`});
const rr=()=>{st.pop=null;render()};
Object.assign(A,{
 'db-hidewel'(){S().welcome=false;render()},
 'db-keep'(){S().dupHidden=true;render()},
 'db-grp'(el){const s=S();s.open[el.dataset.id]=!s.open[el.dataset.id];render()},
 'db-mside'(){const s=S();s.mside=!s.mside;render()},
 'db-tbl'(el,e){e&&e.preventDefault();const s=S();s.mside=false;s.tbl[el.dataset.b]=el.dataset.t;s.sel=[];s.q='';if(st.route!=='base-'+el.dataset.b)go('base-'+el.dataset.b);else render()},
 'db-view'(el,e){e&&e.preventDefault();curT().view=el.dataset.id;render()},
 'db-newview'(el){const t=curT(),k=el.dataset.k,id='v'+(t.views.length+1)+Date.now().toString(36).slice(-3);t.views.push({id,n:k==='quadro'?'Quadro':'Grade '+(t.views.filter(x=>x.k==='grade').length+1),k,f:[],s:null,h:[],rh:'m'});t.view=id;rr();toast(k==='quadro'?'Visão em quadro criada':'Visão criada. Filtros e ordem desta visão não mudam as outras.')},
 'db-merge'(){const s=S();confirmBox({t:'Juntar as duas bases?',body:'As linhas de "Perguntas frequentes (cópia)" que não estão na original entram nela. A cópia vai para a Lixeira.',ok:'Juntar'},()=>{const i=s.bases.findIndex(x=>x.id==='faq2'),c=s.bases[i];s.bases.splice(i,1);s.trash.unshift({b:c,when:fData(new Date()),who:'Você'});render();toast('Bases juntadas. Nenhuma linha nova: todas já existiam.',()=>{s.trash.shift();s.bases.splice(i,0,c);render()})})},
 'db-addrow'(){const t=curT();dbSnap(t);t.rows.push(t.cols.map(()=>''));S().q='';VW(t).f=[];render();setTimeout(()=>{const ins=document.querySelectorAll('.db2-tbl tbody tr:nth-last-child(2) input.cell');ins[0]&&ins[0].focus()},40)},
 'db-yn'(el){const t=curT(),r=+el.dataset.r,c=+el.dataset.c;dbSnap(t);t.rows[r][c]=t.rows[r][c]==='Sim'?'Não':'Sim';render();toast('Salvo')},
 'db-setopt'(el){const t=curT();dbSnap(t);t.rows[+el.dataset.r][+el.dataset.c]=el.dataset.v;rr();toast('Salvo')},
 'db-selclear'(){S().sel=[];render()},
 'db-seldel'(){const s=S(),t=curT(),idx=[...s.sel].sort((a,b)=>b-a);confirmBox({t:`Excluir ${idx.length} ${idx.length>1?'linhas':'linha'}?`,body:'Os IAgentes deixam de ver estas linhas. Dá para desfazer logo depois.',ok:'Excluir',danger:1},()=>{dbSnap(t);idx.forEach(i=>t.rows.splice(i,1));s.sel=[];render();toast(`${idx.length} ${idx.length>1?'linhas excluídas':'linha excluída'}`,()=>A['db-undo']())})},
 'db-undo'(){const s=S(),u=s.undo.pop();if(!u)return;s.redo.push({t:u.t,cols:clone(u.t.cols),rows:clone(u.t.rows)});u.t.cols=u.cols;u.t.rows=u.rows;render()},
 'db-redo'(){const s=S(),u=s.redo.pop();if(!u)return;s.undo.push({t:u.t,cols:clone(u.t.cols),rows:clone(u.t.rows)});u.t.cols=u.cols;u.t.rows=u.rows;render()},
 'db-rh'(el){VW(curT()).rh=el.dataset.k;rr()},
 'db-frm'(el){VW(curT()).f.splice(+el.dataset.i,1);render()},
 'db-fclear'(){VW(curT()).f=[];rr()},
 'db-fadd'(){const c=+document.getElementById('db-fc').value,v=document.getElementById('db-fv').value.trim();if(!v){focusSoon('#db-fv');return}VW(curT()).f.push({c,v});rr();toast('Filtro aplicado nesta visão')},
 'db-colfilter'(el){const c=+el.dataset.c,t=curT();st.pop=null;render();setTimeout(()=>{const b=document.querySelector('[data-pop=db-filter]');if(b){A.pop(b);setTimeout(()=>{const s=document.getElementById('db-fc');if(s)s.value=c;focusSoon('#db-fv')},30)}},20)},
 'db-sort'(el){const v=VW(curT()),c=+el.dataset.c;v.s=c<0?null:{c,d:el.dataset.d};rr()},
 'db-hidecol'(el){const v=VW(curT());v.h.push(+el.dataset.c);rr();toast('Campo oculto nesta visão',()=>{v.h.pop();render()})},
 'db-coltype'(el){const t=curT(),c=+el.dataset.c,old=t.cols[c][1];t.cols[c][1]=el.dataset.k;rr();toast(`Tipo mudou para ${TY[el.dataset.k][0]}`,()=>{t.cols[c][1]=old;render()})},
 'db-coldel'(el){const t=curT(),c=+el.dataset.c,n=t.cols[c][0];st.pop=null;confirmBox({t:`Excluir o campo "${n}"?`,body:`Some de todas as ${t.rows.length} linhas e das visões. Dá para desfazer logo depois.`,ok:'Excluir campo',danger:1},()=>{dbSnap(t);t.cols.splice(c,1);t.rows.forEach(r=>r.splice(c,1));t.views.forEach(v=>{v.h=v.h.filter(x=>x!==c).map(x=>x>c?x-1:x);v.f=v.f.filter(f=>f.c!==c);if(v.s&&v.s.c===c)v.s=null});render();toast('Campo excluído',()=>A['db-undo']())})},
 'db-colren'(el){const c=+el.dataset.c;st.pop=null;openModal({k:'db-col',c,v:curT().cols[c][0]});focusSoon('#dc-n',1)},
 'db-addcol'(){openModal({k:'db-col'});focusSoon('#dc-n')},
 'db-colgo'(){const v=document.getElementById('dc-n').value.trim(),m=st.modal,t=curT();if(!v){m.err=1;render();focusSoon('#dc-n');return}dbSnap(t);if(m.c!=null){t.cols[m.c][0]=v;st.modal=null;render();toast('Campo renomeado');return}t.cols.push([v,document.querySelector('input[name=dc-t]:checked').value]);t.rows.forEach(r=>r.push(''));st.modal=null;render();toast('Campo criado')},
 'db-as'(el){S().as=AS[+el.dataset.i];rr()},
 'db-asoff'(){S().as=null;render()},
 'db-replace'(){st.pop=null;openModal({k:'db-replace'});focusSoon('#dr-a')},
 'db-replgo'(){const m=st.modal,t=curT(),q=m.q,r=document.getElementById('dr-b').value;dbSnap(t);let n=0;t.rows=t.rows.map(row=>row.map(v=>{if(String(v).includes(q)){n++;return String(v).split(q).join(r)}return v}));st.modal=null;render();toast(`${n} ${n===1?'célula trocada':'células trocadas'}`,()=>A['db-undo']())},
 'db-auto'(){st.pop=null;openModal({k:'db-auto'})},
 'db-autogo'(){const w=document.getElementById('da-w').value,d=document.getElementById('da-d').value,t=curT();S().autos.push({t:t.id,w,d});st.modal=null;render();toast(`Automação ligada: quando ${w.toLowerCase()}, ${d.toLowerCase()}.`)},
 'db-keys'(){st.pop=null;openModal({k:'db-keys'})},
 'db-csv'(el){const t=curT(),v=VW(t),s=S(),sel=el&&el.dataset.sel;const rows=(sel?t.rows.filter((r,i)=>s.sel.includes(i)):visRows(t,v).map(x=>x[0]));const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';const csv=[t.cols.map(c=>q(c[0])).join(';'),...rows.map(r=>r.map(q).join(';'))].join('\n');try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download=t.n.toLowerCase().replace(/\s+/g,'-')+'.csv';document.body.appendChild(a);a.click();a.remove()}catch(e){}st.pop=null;render();toast(`CSV com ${rows.length} ${rows.length===1?'linha':'linhas'} baixado`)},
 'db-new'(){openModal({k:'db-name'});focusSoon('#db-n')},
 'db-addtable'(el){st.pop=null;openModal({k:'db-name',tbl:el.dataset.id});focusSoon('#db-n')},
 'db-rename'(el){openModal({k:'db-name',id:el.dataset.id,v:BS(el.dataset.id).n});focusSoon('#db-n',1)},
 'db-dupbase'(el){const s=S(),b=BS(el.dataset.id),c=clone(b);c.id=b.id+'-c'+Date.now().toString(36).slice(-3);c.n=b.n+' (cópia)';c.uses=0;s.bases.push(c);st.pop=null;go('base-'+c.id);toast('Base duplicada com as linhas')},
 'db-namego'(){const v=document.getElementById('db-n').value.trim(),m=st.modal;if(!v){m.err=1;render();focusSoon('#db-n');return}const s=S();
  if(m.id){const b=BS(m.id),old=b.n;b.n=v;st.modal=null;render();toast('Base renomeada',()=>{b.n=old;render()});return}
  if(m.tbl){const b=BS(m.tbl),t=T(v,[['Nome','texto'],['Detalhe','texto']],[]);b.tables.push(t);s.tbl[b.id]=t.id;s.open[b.id]=true;st.modal=null;go('base-'+b.id);toast(`Tabela "${v}" criada`);return}
  const id='b'+Date.now().toString(36);s.bases.push({id,n:v,ic:'database',uses:0,tables:[T(v,[['Nome','texto'],['Detalhe','texto']],[])]});st.modal=null;go('base-'+id);toast(`Base "${v}" criada. Adicione a primeira linha.`)},
 'db-del'(el){const s=S(),b=BS(el.dataset.id);st.pop=null;confirmBox({t:`Mover "${b.n}" para a Lixeira?`,body:`Os IAgentes deixam de consultar estas ${b.tables.reduce((a,t)=>a+t.rows.length,0)} linhas. Fica 30 dias na Lixeira e dá para restaurar.`,ok:'Mover para a Lixeira',danger:1},()=>{const i=s.bases.indexOf(b);s.bases.splice(i,1);s.trash.unshift({b,when:fData(new Date()),who:'Você'});go('dados');toast('Base na Lixeira',()=>{s.trash.shift();s.bases.splice(i,0,b);render()})})},
 'db-restore'(el){const s=S(),x=s.trash.splice(+el.dataset.i,1)[0];s.bases.push(x.b);go('base-'+x.b.id);toast(`"${x.b.n}" restaurada`)},
 'db-purge'(el){const s=S(),i=+el.dataset.i,x=s.trash[i];confirmBox({t:`Apagar "${x.b.n}" de vez?`,body:'Depois disso não dá para restaurar.',type:x.b.n,ok:'Apagar de vez',danger:1},()=>{s.trash.splice(i,1);render();toast('Apagada de vez')})},
 'db-import'(){st.pop=null;openModal({k:'db-import'})},
 'db-pick'(){st.modal.step=1;render()},
 'db-importgo'(){const s=S(),id='horarios';if(!BS(id))s.bases.push({id,n:'Horários das lojas',ic:'database',uses:0,tables:[T('Lojas',[['Loja','texto'],['Abre','texto'],['Fecha','texto']],[['Savassi','07:00','19:00'],['Pampulha','08:00','18:00'],['Centro','07:00','20:00'],['Contagem','08:00','17:00']])]});st.modal=null;go('base-'+id);toast('4 linhas importadas',()=>{s.bases=s.bases.filter(x=>x.id!==id);go('dados')})}
});
Object.assign(CHANGES,{
 'db-cell'(el){const t=curT();dbSnap(t);t.rows[+el.dataset.r][+el.dataset.c]=el.value;toast('Salvo')},
 'db-sel'(el){const s=S(),i=+el.dataset.r;s.sel=el.checked?[...new Set([...s.sel,i])]:s.sel.filter(x=>x!==i);render()},
 'db-selall'(el){const s=S(),t=curT();s.sel=el.checked?visRows(t,VW(t)).map(x=>x[1]):[];render()},
 'db-hidef'(el){const v=VW(curT()),c=+el.dataset.c;v.h=el.checked?v.h.filter(x=>x!==c):[...v.h,c];const p=st.pop;render();st.pop=p}
});
Object.assign(INPUTS,{
 'db-q'(el){S().q=el.value;const p=el.selectionStart;render();const i=document.getElementById('db-q');if(i){i.focus();i.setSelectionRange(p,p)}},
 'db-gq'(el){S().gq=el.value;const p=el.selectionStart;render();const i=document.getElementById('db-gq');if(i){i.focus();i.setSelectionRange(p,p)}},
 'db-rq'(el){st.modal.q=el.value;st.modal.r=(document.getElementById('dr-b')||{}).value||'';const p=el.selectionStart;render();const i=document.getElementById('dr-a');if(i){i.focus();i.setSelectionRange(p,p)}}
});
SEARCH.push(()=>ALL().map(b=>['base-'+b.id,`Base ${b.n}`,'database','Base de dados']));
}
