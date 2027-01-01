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
.db2-asview b{font-weight:500}.db2-asview img{border-radius:50%}@media(max-width:767px){.db2-asview{flex-wrap:wrap}.db2-asview>span{flex:1 1 200px!important}}
.db2-mask{display:flex;align-items:center;height:var(--rh,38px);padding:0 12px;color:var(--t3);letter-spacing:.14em;user-select:none}.db2-mask i{font-style:normal}
div.db2-nada{display:flex;flex-direction:column;align-items:center;gap:10px;padding:56px 20px!important;text-align:center;color:var(--t2);border:1px solid var(--line);border-radius:var(--r3)}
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
.db2-dup{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 14px;border-radius:var(--r3);background:rgba(245,165,36,.08);margin-bottom:12px;font-size:14px}
.db2-dup svg{color:#F5A524;flex:none}
.db2-prev{max-height:220px;overflow:auto;border-radius:var(--r2);box-shadow:inset 0 0 0 1px var(--line)}
@media(max-width:1023px){.db2{grid-template-columns:1fr}.db2-side{position:static;max-height:none}.db2-bar .search{width:100%}}
`;document.head.appendChild(css);

/* tipos de campo, como no OS */
const TY={texto:['Texto','type'],numero:['Número','hash'],valor:['Valor em R$','dollar-sign'],data:['Data','calendar'],sim:['Sim ou não','toggle-left'],email:['E-mail','at-sign'],tel:['Telefone','phone'],link:['Link','link'],opcao:['Opção','list']};
const T=(n,cols,rows,extra)=>({id:n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),n,cols,rows,views:[{id:'v1',n:'Grade',k:'grade',f:[],s:null,h:[],rh:'m'}],view:'v1',...(extra||{})});
const emDia=n=>fData(plusDays(n));
function seedD(o){const full=o.id==='sabor';
 const sys=[
  {id:'sys-crm',n:'CRM',ic:'contact',sys:1,tables:[
   T('Leads',[['Nome','texto'],['Empresa','texto'],['Etapa','opcao',['Novo','Em conversa','Proposta','Fechado','Perdido']],['Valor','valor'],['Telefone','tel'],['Origem','opcao',['WhatsApp','Site','Instagram','E-mail']]],
    [['Mariana Couto','Escritório Contábil Pires','Novo','1.800,00','(31) 90000-0006','WhatsApp'],['Eduardo Ramos','Construtora Horizonte','Em conversa','4.200,00','(31) 90000-0007','Site'],['Fernanda Lage','Casamento de Fernanda','Proposta','6.500,00','(31) 90000-0008','Instagram'],['Gustavo Pena','Agência Pampulha','Fechado','1.500,00','(31) 90000-0009','WhatsApp'],['Renato Siqueira','Associação Feira do Produtor','Perdido','2.800,00','(31) 90000-0010','E-mail'],['Patrícia Gomes','Clínica Bem Estar','Novo','950,00','(31) 90000-0011','WhatsApp']]),
   T('Contatos',[['Nome','texto'],['E-mail','email'],['Telefone','tel'],['Cliente desde','data']],[['Juliana Prado','juliana@email.exemplo','(31) 90000-0012','12/03/2025'],['Rodrigo Melo','rodrigo@email.exemplo','(31) 90000-0013','02/07/2025'],['Escola Pequeno Saber','contato@pequenosaber.exemplo','(31) 90000-1014','18/01/2026']])]},
  {id:'sys-ops',n:'Operações',ic:'briefcase',sys:1,tables:[
   T('Tarefas',[['Tarefa','texto'],['Situação','opcao',['A fazer','Fazendo','Precisa de você','Em revisão','Concluída']],['Responsável','texto'],['Prazo','data']],[['Atualizar cardápio de festas no site','A fazer','Rita',emDia(5)],['Responder 3 avaliações do Google','Fazendo','Bento',emDia(2)],['Escolher fornecedor de embalagem','Precisa de você','Guilherme',emDia(0)],['Revisar texto da campanha de Natal','Em revisão','Luna',emDia(1)]]),
   T('Rotinas',[['Rotina','texto'],['Quando','texto'],['Ligada','sim']],[['Resumo do dia para Carla','Todo dia, 18h','Sim'],['Relatório semanal de leads','Segunda, 8h','Não']])]},
  {id:'sys-neg',n:'Negócio',ic:'target',sys:1,tables:[
   T('Metas',[['Meta','texto'],['Alvo','numero'],['Até','data']],[['Pedidos de festa no mês','40','31/12/2026'],['Nota média de atendimento','9','31/12/2026']]),
   T('Concorrentes',[['Nome','texto'],['Site','link']],[['Doces da Serra','docesdaserra.exemplo'],['Café Mineirinho','cafemineirinho.exemplo']])]},
  {id:'sys-conv',n:'Conversas',ic:'message-square',sys:1,tables:[
   T('Conversas',[['Cliente','texto'],['Canal','opcao',['WhatsApp','Site','Instagram','E-mail']],['IAgente','texto'],['Situação','opcao',['Aberta','Esperando você','Resolvida']]],[['Felipe Araújo','Site','Bento','Esperando você'],['Restaurante Dona Lia','WhatsApp','Bento','Esperando você'],['Bia Fonseca','E-mail','Otto','Resolvida']])]},
  {id:'sys-kb',n:'Conhecimento e arquivos',ic:'book-open',sys:1,tables:[
   T('Arquivos',[['Arquivo','texto'],['Pasta','texto'],['Atualizado','data']],[['Cardápio de festas 2026','Cardápio e preços','19/12/2026'],['Tabela de preços de dezembro','Cardápio e preços','21/12/2026'],['Política de trocas','Atendimento','24/08/2026']])]},
  {id:'sys-prosp',n:'Prospecção',ic:'search',sys:1,tables:[
   T('Listas',[['Lista','texto'],['Contatos','numero'],['Fonte','texto']],[['Escolas do bairro Savassi','24','Pesquisa no mapa'],['Escritórios para café da manhã','41','Planilha importada']])]},
  {id:'sys-mkt',n:'Marketing',ic:'megaphone',sys:1,tables:[
   T('Campanhas',[['Campanha','texto'],['Canal','opcao',['Instagram','WhatsApp','E-mail']],['Começa','data']],[['Festa em família','Instagram',emDia(-10)],['Kit café da manhã corporativo','E-mail',emDia(8)]]),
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
/* 3.30-p1.1 · o Desfazer guarda de qual base e tabela é, além do conteúdo anterior: depois de atualizar a página, a tabela guardada vira uma cópia e o Desfazer precisa achar a de verdade */
const dbOnde=t=>{for(const b of ALL())if((b.tables||[]).includes(t))return {b:b.id,i:t.id};return null};
const dbAcha=u=>{if(!u||!u.t)return null;for(const b of ALL())if((b.tables||[]).includes(u.t))return u.t;const o=u.o||{};const b=o.b!=null&&BS(o.b);const t=b&&b.tables.find(x=>x.id===(o.i!=null?o.i:u.t.id));return t||null};
function dbSnap(t){const s=S();s.undo.push({t,o:dbOnde(t),cols:clone(t.cols),rows:clone(t.rows)});if(s.undo.length>30)s.undo.shift();s.redo=[]}
const RH={b:30,m:38,a:56};
const canEdit=()=>can('editar')&&!S().as;
const asv=t=>{const b=ALL().find(x=>x.tables.includes(t));return S().as&&b&&window.dbAsv?dbAsv(b,t):null};
const lin=n=>n+(n===1?' linha':' linhas');
const isF=(t,i)=>{const f=S().fresh;return !!f&&f.t===t&&f.i===i};
/* a linha recém criada fica no fim, à vista, mesmo com busca, filtro ou ordem ligados */
function visRows(t,v){const s=S();const V=asv(t);let rows=V&&V.lv==='nada'?[]:t.rows.map((r,i)=>[V&&V.hid.length?r.map((x,j)=>V.hid.includes(j)?'':x):r,i]),fr=null;const i0=rows.findIndex(([,i])=>isF(t,i));if(i0>=0)fr=rows.splice(i0,1)[0];const q=hoNorm(s.q);
 if(q)rows=rows.filter(([r])=>hoNorm(r.join(' ')).includes(q));
 v.f.forEach(f=>{rows=rows.filter(([r])=>hoNorm(r[f.c]).includes(hoNorm(f.v)))});
 if(v.s){const {c,d}=v.s,ty=t.cols[c][1],k=x=>ty==='data'?String(x).split('/').reverse().join(''):ty==='quando'?String(x).replace(/^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d):?(\d\d)?$/,'$3$2$1$4$5$6'):x;rows.sort((a,b)=>{const x=k(a[0][c]||''),y=k(b[0][c]||'');const nx=parseFloat(String(x).replace(/\./g,'').replace(',','.')),ny=parseFloat(String(y).replace(/\./g,'').replace(',','.'));const r=!isNaN(nx)&&!isNaN(ny)?nx-ny:String(x).localeCompare(String(y),'pt');return d==='desc'?-r:r})}
 if(fr)rows.push(fr);return rows}
/* o que não cabe no campo não é salvo: fica na célula, em vermelho, com o motivo, até a pessoa corrigir ou voltar */
const badK=(t,r,c)=>t.id+':'+r+':'+c;const badOf=(t,r,c)=>(S().bad||{})[badK(t,r,c)];
const setBad=(t,r,c,o)=>{const s=S();s.bad=s.bad||{};if(o)s.bad[badK(t,r,c)]=o;else delete s.bad[badK(t,r,c)]};
const badTip=(x,old)=>`<span class="db2-ct"><b>“${esc(x.v)}” não foi salvo</b><span>${esc(x.m)}</span><button type="button" data-act="db-badoff">${old?`Voltar para ${esc(old)}`:'Deixar vazio'}</button></span>`;
function cellHtml(t,col,v,r,c){const [n,ty]=col,ro=!canEdit(),bv=window.BV&&BV.cel(t,col,v,r,c,ro);if(bv)return bv;
 if(ty==='opcao')return `<button class="opt" data-act="pop" data-pop="db-opt" data-id="${r}:${c}" ${ro?'disabled':''} aria-label="${esc(n)}: ${esc(v||'vazio')}">${esc(v||'Escolher')}</button>`;
 if(ty==='sim')return `<button class="${v==='Sim'?'yes':'no'}" style="border:0;background:none;cursor:${ro?'default':'pointer'};font:inherit;height:var(--rh,38px)" data-act="db-yn" data-r="${r}" data-c="${c}" ${ro?'disabled':''} aria-label="${esc(n)}: ${esc(v||'Não')}">${ic(v==='Sim'?'check':'x','s')} ${v==='Sim'?'Sim':'Não'}</button>`;
 const x=badOf(t,r,c);
 return `<span class="db2-c"><input class="cell${x?' bad':''}" value="${esc(x?x.v:v||'')}" ${ro?'readonly':''} data-act-change="db-cell" data-r="${r}" data-c="${c}" data-ty="${ty}" ${ty==='tel'?'inputmode="tel"':ty==='numero'||ty==='valor'?'inputmode="decimal"':ty==='email'?'inputmode="email"':''} ${x?`aria-invalid="true" aria-describedby="dbe-${r}-${c}"`:''} aria-label="${esc(n)}, linha ${r+1}">${x?`<span id="dbe-${r}-${c}" role="alert">${badTip(x,v)}</span>`:''}</span>`}
function board(t,v){const ci=t.cols.findIndex(c=>c[1]==='opcao');const rows=visRows(t,v);const ops=t.cols[ci][2];
 return `<div class="db2-board">${ops.map(op=>{const L=rows.filter(([r])=>r[ci]===op);return `<div class="db2-col"><h4><span>${esc(op)}</span><span class="num">${L.length}</span></h4><div class="db2-cards">${L.map(([r,i])=>isF(t,i)?`<div class="db2-card novo"><input class="inp" value="${esc(r[0]||'')}" placeholder="${esc(t.cols[0][0])}" data-act-change="db-cell" data-r="${i}" data-c="0" data-ty="${t.cols[0][1]}" aria-label="${esc(t.cols[0][0])} da linha nova"></div>`:`<div class="db2-card">${esc(r[0])}<span>${esc(r[1]||'')}</span></div>`).join('')||'<p class="small" style="padding:0 6px 6px">Nada aqui.</p>'}</div></div>`}).join('')}</div>`}
const HEAD=()=>phx({k:'dados',tog:false,icon:'database',title:'Base de dados',acts:can('editar')&&ALL().length?`<button class="btn s" data-act="db-import">${ic('import','s')}<span>Importar<span class="db2-lg"> planilha</span></span></button><button class="btn s db2-lg" data-act="db-new">${ic('plus','s')}Nova base</button>`:''});
const DUP=()=>{const s=S();return !s.dupHidden&&s.bases.some(x=>x.id==='faq2')&&s.bases.some(x=>x.id==='faq')};
function side(b,pasta){const s=S(),q=hoNorm(s.gq);const chv='<span class="chv">'+ic('chevron-right','s')+'</span>';
 const tl=(x,own)=>x.tables.map(t=>`<a class="db2-t ${own?'own':''}" href="#base-${x.id}" data-act="db-tbl" data-b="${x.id}" data-t="${t.id}" ${!pasta&&b&&b.id===x.id&&TB(b).id===t.id?'aria-current="page"':''}>${ic('table','s')}<span class="tx">${esc(own?x.n:t.n)}</span>${own&&x.id==='faq2'&&DUP()?'<span class="rep" data-tip="Parece repetir Perguntas frequentes">repetida</span>':''}<span class="c">${t.rows.length}</span></a>`).join('');
 const gr=x=>{const op=!!s.open[x.id],n=x.tables.reduce((a,t)=>a+t.rows.length,0),on=pasta&&b&&b.id===x.id;return `<div class="db2-g ${on?'on':''}"><a href="#dados-pasta-${x.id}" ${on?'aria-current="page"':''}>${ic(x.ic,'s')}<span class="tx">${esc(x.n)}</span></a><span class="c">${n}</span><button data-act="db-grp" data-id="${x.id}" aria-expanded="${op}" aria-label="${op?'Fechar':'Mostrar'} as tabelas de ${esc(x.n)}">${chv}</button></div>${op?tl(x,false):''}`};
 const hits=q?ALL().flatMap(x=>x.tables.flatMap(t=>t.rows.filter(r=>hoNorm(r.join(' ')).includes(q)).map(r=>[x,t,r]))):null;
 /* pelo nome: cada palavra pode estar no nome da base ou no da tabela */
 const pal=q.split(/\s+/).filter(Boolean),bat=q?ALL().flatMap(x=>x.tables.map(t=>[x,t])).filter(([x,t])=>{const n=hoNorm(x.n+' '+t.n);return pal.every(w=>n.includes(w))}).sort(([a,c],[d,e])=>{const p=(x,t)=>{const n=hoNorm(x.sys||x.tables.length>1?t.n:x.n);return n.startsWith(q)?0:n.includes(q)?1:2};return p(a,c)-p(d,e)}):null;
 const cur=b?(pasta?b.n:b.sys?TB(b).n:b.n):(st.route==='dados-lixeira'?'Lixeira':'Escolha uma base');
 return `<button class="db2-mtog" data-act="db-mside" aria-expanded="${!!s.mside}">${ic('database','s')}<span>${esc(cur)}</span>${ic('chevron-down','s')}</button><aside class="db2-side ${s.mside?'m-open':''}" aria-label="Bases">
  <div class="search">${ic('search','s')}<input class="inp" id="db-gq" placeholder="Buscar base ou linha" value="${esc(s.gq)}" data-act-input="db-gq" aria-label="Buscar uma base pelo nome, ou uma linha em todas as bases" autocomplete="off"></div>
  ${hits?`${bat.length?`<div class="db2-h"><span>${bat.length===1?'1 base':bat.length+' bases'}</span></div>${bat.slice(0,8).map(([x,t])=>`<a class="db2-t own" href="#base-${x.id}" data-act="db-tbl" data-b="${x.id}" data-t="${t.id}">${ic('table','s')}<span class="tx">${esc(x.sys||x.tables.length>1?t.n:x.n)}</span><span class="c">${x.sys||x.tables.length>1?esc(x.n):lin(t.rows.length)}</span></a>`).join('')}${bat.length>8?`<p class="small" style="padding:6px 10px">Mostrando 8. Escreva mais do nome para achar o resto.</p>`:''}`:''}${hits.length||!bat.length?`<div class="db2-h"><span>${hits.length===1?'1 linha':hits.length+' linhas'}</span></div>`:''}${hits.slice(0,12).map(([x,t,r])=>`<a class="db2-t own" href="#base-${x.id}" data-act="db-tbl" data-b="${x.id}" data-t="${t.id}" data-q="1">${ic('search','s')}<span class="tx">${esc(r[0])}</span><span class="c">${esc(x.sys?t.n:x.n)}</span></a>`).join('')}${hits.length>12?`<p class="small" style="padding:6px 10px">Mostrando 12. Escreva mais uma palavra para achar o resto.</p>`:''}${hits.length||bat.length?'':'<p class="small" style="padding:6px 10px">Nenhuma base e nenhuma linha com esse nome.</p>'}`:`
  ${s.sys.length?`<div class="db2-h"><span>Do sistema</span><span class="tipi" tabindex="0" role="note" data-tip="O OS cria e preenche estas sozinho. As suas, você monta do jeito que quiser." aria-label="O OS cria e preenche estas bases sozinho. As suas, você monta do jeito que quiser.">${ic('info','s')}</span></div>`:''}
  ${s.sys.map(gr).join('')}
  <div class="db2-h"><span>Suas bases</span>${can('editar')?`<button data-act="db-new" aria-label="Nova base" data-tip="Nova base">${ic('plus','s')}</button>`:''}</div>
  ${[...s.bases].sort((x,y)=>y.uses-x.uses).map(x=>x.tables.length>1?gr(x):tl(x,true)).join('')||'<p class="small" style="padding:4px 10px">Nenhuma base sua ainda.</p>'}
  <div class="db2-trash"><a class="db2-t own" href="#dados-lixeira" ${st.route==='dados-lixeira'?'aria-current="page"':''}>${ic('trash-2','s')}<span class="tx">Lixeira</span><span class="c">${s.trash.length||''}</span></a></div>`}
 </aside>`}
const lockI='<span class="lk" tabindex="0" role="note" aria-label="Base do sistema: o nome e as tabelas são fixos. Os registros você pode editar." data-tip="Base do sistema: o nome e as tabelas são fixos. Os registros você pode editar.">'+ic('lock','s')+'</span>';
function page(id){const s=S(),top=HEAD();
 if(!ALL().length)return top+emptyState('database','Nenhuma base ainda','Comece pela lista de produtos e preços: é o que os clientes mais perguntam. Dá para importar de uma planilha.',can('editar')?`<div class="row" style="justify-content:center"><button class="btn p" data-act="db-new">${ic('plus','s')}Criar base</button><button class="btn s" data-act="db-import">${ic('import','s')}Importar planilha</button></div>`:'');
 const b=BS(id)||[...s.bases].sort((x,y)=>y.uses-x.uses)[0]||s.sys[0];s.cur=b.id;if(s.op1!==b.id){s.op1=b.id;if(b.tables.length>1||b.sys)s.open[b.id]=true}
 const t=TB(b),v=VW(t);if(s.qt!==b.id+'/'+t.id){s.qt=b.id+'/'+t.id;s.q='';s.sel=[];s.fresh=null;s.imp=s.imp&&s.imp.t===t?s.imp:null}const V=asv(t),cega=V&&V.lv==='nada',rows=visRows(t,v),hid=new Set(v.h),cols=t.cols.map((c,i)=>[c,i]).filter(([,i])=>!hid.has(i));
 const dup=DUP()&&(b.id==='faq'||b.id==='faq2');const ed=canEdit();
 const selN=s.sel.length,allOn=rows.length&&rows.every(([,i])=>s.sel.includes(i));
 const hasOpt=t.cols.some(c=>c[1]==='opcao'),multi=b.tables.length>1,nAu=s.autos.filter(a=>a.t===t.id&&(!a.b||a.b===b.id)).length;
 return top+`<div class="db2">${side(b)}<div class="db2-main">
  <div class="db2-a"><h2 ${b.sys?'':`data-tip="Consultada ${nfmt(b.uses)} vezes pelos IAgentes nos últimos 30 dias"`}><span class="tx">${esc(b.n)}</span>${b.sys?lockI:''}</h2>
   <div class="db2-tw"><nav class="db2-tabs" aria-label="Tabelas e visões">${multi?b.tables.map(x=>`<a class="tb" href="#base-${b.id}" data-act="db-tbl" data-b="${b.id}" data-t="${x.id}" ${x.id===t.id?'aria-current="page"':''}>${esc(x.n)}</a>`).join('')+'<i class="sep" aria-hidden="true"></i>':''}${window.BV?BV.abas(b,t,v,multi):t.views.map(x=>`<a href="#base-${b.id}" data-act="db-view" data-id="${x.id}" ${x.id===v.id?`aria-current="${multi?'true':'page'}"`:''}>${ic(x.k==='quadro'?'kanban':'layout-grid','s')}${esc(x.n)}</a>`).join('')}</nav><button class="db2-mn" data-act="pop" data-pop="db-addview" data-id="${t.id}" aria-label="Adicionar visão" data-tip="Nova visão">${ic('plus','s')}</button></div>
   <span class="db2-ar">${window.dbAccessBtn?dbAccessBtn(b,t):''}${b.sys?'':`<button class="iconbtn" data-act="pop" data-pop="db-base" data-id="${b.id}" aria-label="Mais ações da base" data-tip="Renomear, duplicar, excluir">${ic('ellipsis')}</button>`}</span></div>
  ${dup?`<div class="db2-dup">${ic('triangle-alert','s')}<span style="flex:1">“Perguntas frequentes (cópia)” parece repetir “Perguntas frequentes”.</span>${ed?`<button class="btn s sm" data-act="db-merge">Ver e juntar</button><button class="btn g sm" data-act="db-keep">Manter as duas</button>`:''}</div>`:''}
  ${V?`<div class="db2-asview">${face(V.g,24)}<span style="flex:1">Vendo como <b>${V.g.pron==='ela'?'a':'o'} ${esc(V.g.name)}</b>, que ${esc(V.tx)}</span><button class="btn s sm" data-act="db-asoff">Encerrar visualização</button></div>`:''}
  <div class="db2-bar${v.k==='form'?' hide':''}" data-semsalvo role="toolbar" aria-label="${selN?'Ações das linhas selecionadas':'Ferramentas da tabela'}">${selN?`<b class="db2-sn">${lin(selN)} ${selN>1?'selecionadas':'selecionada'}</b><button class="db2-q" data-act="db-selclear">${ic('x','s')}Limpar</button><button class="db2-q" data-act="db-csv" data-sel="1">${ic('download','s')}Baixar CSV</button><span class="db2-sp"></span>${ed?`<button class="btn s sm" data-act="db-seldel" style="color:var(--danger-ink)">${ic('trash-2','s')}Excluir ${lin(selN)}</button>`:''}`:`
   <div class="search">${ic('search','s')}<input class="inp" id="db-q" placeholder="${innerWidth<768?'Buscar':'Buscar nesta tabela'}" value="${esc(s.q)}" data-act-input="db-q" aria-label="Buscar nesta tabela" autocomplete="off"></div>
   <button class="db2-q ${v.f.length?'on':''}" data-act="pop" data-pop="db-filter" data-id="${t.id}">${ic('filter','s')}Filtrar${v.f.length?`<span class="n">${v.f.length}</span>`:''}</button>
   <button class="db2-q ${v.s?'on':''}" data-act="pop" data-pop="db-sort" data-id="${t.id}">${ic('arrow-up-down','s')}Ordenar${v.s?`<span class="n">1</span>`:''}</button>
   <button class="db2-q ${v.h.length?'on':''}" data-act="pop" data-pop="db-hide" data-id="${t.id}">${ic('eye-off','s')}Campos${v.h.length?`<span class="n">${v.h.length} ${v.h.length>1?'ocultos':'oculto'}</span>`:''}</button>
   ${ed?`<button class="db2-q" data-act="db-auto" ${window.auAviso&&auAviso(b,t)?`data-tip="${auAviso(b,t)===1?'1 automação precisa':auAviso(b,t)+' automações precisam'} de você"`:''}>${window.auAviso&&auAviso(b,t)?ic('triangle-alert','s').replace('class="i s"','class="i s au-al"'):ic('zap','s')}Automatizar${nAu?`<span class="n">${nAu}</span>`:''}</button>`:''}
   <span class="db2-sp"></span>
   <span class="db2-tools"><button class="iconbtn" data-act="db-undo" ${s.undo.length&&ed?'':'disabled'} aria-label="Desfazer" data-tip="Desfazer · Ctrl Z">${ic('undo-2')}</button>
   <button class="iconbtn" data-act="db-redo" ${s.redo.length&&ed?'':'disabled'} aria-label="Refazer" data-tip="Refazer · Ctrl Shift Z">${ic('redo-2')}</button>
   <button class="iconbtn" data-act="pop" data-pop="db-more" data-id="${t.id}" aria-label="Mais ferramentas" data-tip="Altura da linha, substituir, importar, CSV">${ic('ellipsis')}</button>
   ${ed?`<button class="btn p sm" data-act="db-addrow">${ic('plus','s')}Adicionar linha</button>`:''}</span>`}
  </div>
  ${cega?`<div class="db2-nada" role="status">${ic('eye-off')}<span>${V.g.pron==='ela'?'A':'O'} ${esc(V.g.name)} não encontra esta tabela, nem na busca.</span></div>`:window.BV&&BV.tem(v.k)?BV.area(b,t,v):v.k==='quadro'&&hasOpt?board(t,v):`<div class="db2-wrap" style="--rh:${RH[v.rh]}px"><table class="db2-tbl" aria-label="${esc(t.n)}"><thead><tr><th class="ck"><input type="checkbox" data-semsalvo data-act-change="db-selall" ${allOn?'checked':''} aria-label="Selecionar todas as linhas"></th><th class="nr">#</th>${cols.map(([[n,ty],i])=>`<th ${v.s&&v.s.c===i?`aria-sort="${v.s.d==='desc'?'descending':'ascending'}"`:''}><button class="db2-th" data-act="pop" data-pop="db-col" data-id="${i}" aria-label="${esc(n)}, campo do tipo ${TY[ty][0]}. Abrir opções">${ic(V&&V.hid.includes(i)?'lock':TY[ty][1],'s').replace('class="i s"','class="i s tyi"')}<span>${esc(n)}</span>${v.s&&v.s.c===i?`<span class="srt">${ic(v.s.d==='desc'?'arrow-down':'arrow-up','s')}</span>`:''}${ic('chevron-down','s').replace('class="i s"','class="i s dn"')}</button></th>`).join('')}${ed&&!b.sys?`<th style="width:44px"><button class="db2-th" style="min-width:44px;justify-content:center" data-act="db-addcol" aria-label="Novo campo" data-tip="Novo campo">${ic('plus','s')}</button></th>`:''}</tr></thead>
  <tbody>${rows.map(([r,i],k)=>`<tr class="${s.sel.includes(i)?'on ':''}${isF(t,i)?'novo':(s.imp&&s.imp.t===t&&s.imp.i.includes(i))?'veio':''}"><td class="ck"><input type="checkbox" data-semsalvo data-act-change="db-sel" data-r="${i}" ${s.sel.includes(i)?'checked':''} aria-label="Selecionar linha ${k+1}"></td><td class="nr"><span><b class="${window.FM&&FM.nova1(t,r)?'nv':''}">${k+1}</b><button class="db2-ab" data-act="bv-abre" data-r="${i}" aria-label="Abrir ${esc(r[0]||'linha '+(k+1))}" data-tip="Abrir">${ic('maximize-2','s')}</button></span></td>${cols.map(([c,j])=>V&&V.hid.includes(j)?`<td class="mk"><span class="db2-mask"><i aria-hidden="true">••••••••</i><span class="sr">Escondido ${esc(V.de)}</span></span></td>`:`<td>${cellHtml(t,c,r[j],i,j)}</td>`).join('')}${ed&&!b.sys?'<td></td>':''}</tr>`).join('')}
  ${!rows.length?`<tr><td colspan="${cols.length+3}" class="db2-nada">${t.rows.length?`Nenhuma linha com ${s.q&&v.f.length?'essa busca e esse filtro':s.q?`“${esc(s.q)}”`:'esse filtro'}.<button class="lk" data-act="db-limpa">Mostrar todas</button>`:'Esta tabela ainda está vazia.'}</td></tr>`:''}
  </tbody></table></div>${ed?`<button class="db2-nova" data-act="db-addrow">${ic('plus','s')}Nova linha</button>`:''}`}
  <div class="db2-foot${v.k==='form'?' hide':''}"><span id="db-ct">${cega?'Nenhuma linha à vista':rows.length===t.rows.length?lin(t.rows.length):`${rows.length} de ${lin(t.rows.length)}`} · ${t.cols.length===1?'1 campo':t.cols.length+' campos'}${v.h.length?` (${v.h.length} ${v.h.length>1?'ocultos':'oculto'})`:''}</span><span>${ed?window.BV&&BV.pe(v)||'Clique numa célula para editar. Salva sozinho.':V?'Prévia: nada muda aqui.':'Só leitura'}</span></div>
 </div></div>`}
/* a pasta: as tabelas que ela tem e quem pode o quê em cada uma */
function pasta(id){const s=S(),b=BS(id);if(!b)return notFound();s.cur=b.id;if(s.op1!=='p'+b.id){s.op1='p'+b.id;s.open[b.id]=true}const t=TB(b);
 return HEAD()+`<div class="db2">${side(b,1)}<div class="db2-main"><div class="db2-a"><h2><span class="tx">${esc(b.n)}</span>${b.sys?lockI:''}</h2><span class="db2-ar"><a class="btn s" href="#base-${b.id}">${ic('table','s')}Abrir ${esc(t.n)}</a>${b.sys?'':`<button class="iconbtn" data-act="pop" data-pop="db-base" data-id="${b.id}" aria-label="Mais ações da base" data-tip="Renomear, duplicar, excluir">${ic('ellipsis')}</button>`}</span></div>
 <p class="db2-ds">${b.sys?`O OS cria e preenche sozinho. ${b.tables.length===1?'Uma tabela':b.tables.length+' tabelas'}, ${lin(b.tables.reduce((a,x)=>a+x.rows.length,0))}.`:`Consultada ${nfmt(b.uses)} vezes pelos IAgentes nos últimos 30 dias.`}</p>
 ${window.dbFolderAcc?dbFolderAcc(b,t):''}</div></div>`}
function trashPage(){const s=S();return HEAD()+`<div class="db2">${side(null)}<div class="db2-main"><div class="db2-a"><h2><span class="tx">Lixeira</span></h2></div><p class="db2-ds">Bases excluídas ficam aqui por 30 dias. Os IAgentes não consultam o que está na Lixeira.</p>
 <div class="db2-trashl">${s.trash.map((x,i)=>`<div class="li">${ic('database','s')}<div style="flex:1"><b style="font-weight:500">${esc(x.b.n)}</b><div class="small">Excluída por ${esc(x.who)} em ${esc(x.when)} · ${lin(x.b.tables.reduce((a,t)=>a+t.rows.length,0))}</div></div><button class="btn s sm" data-act="db-restore" data-i="${i}">${ic('rotate-ccw','s')}Restaurar</button>${can('dono')?`<button class="btn g sm" data-act="db-purge" data-i="${i}">Apagar de vez</button>`:''}</div>`).join('')||'<p class="small" style="padding:18px 0">A Lixeira está vazia.</p>'}</div></div></div>`}
window.DBX={S,BS,TB,ALL,HEAD,side,VW,visRows,snap:dbSnap,canEdit,curT:()=>curT(),TY,isF,lin,asv};
PAGES.dados=()=>page();PAGES['base-']=id=>BS(id)?page(id):notFound();PAGES['dados-pasta-']=pasta;PAGES['dados-lixeira']=()=>trashPage();
TITLES['base-']=id=>'Base de dados › '+((BS(id)||{}).n||'');TITLES['dados-pasta-']=id=>'Base de dados › '+((BS(id)||{}).n||'');TITLES['dados-lixeira']=()=>'Base de dados › Lixeira';
const curT=()=>{const b=BS(S().cur);return b?TB(b):null};
const curB=()=>BS(S().cur);
POPS['db-base']=p=>`<button class="pi" data-act="db-rename" data-id="${p.id}">${ic('pencil')}Renomear base</button><button class="pi" data-act="db-addtable" data-id="${p.id}">${ic('table')}Nova tabela nesta base</button><button class="pi" data-act="db-dupbase" data-id="${p.id}">${ic('copy')}Duplicar base</button><hr><button class="pi danger" data-act="db-del" data-id="${p.id}">${ic('trash-2')}Mover para a Lixeira</button>`;
POPS['db-more']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Altura da linha</h5>${[['b','Baixa'],['m','Média'],['a','Alta']].map(([k,l])=>`<button class="pi ${v.rh===k?'on':''}" data-act="db-rh" data-k="${k}">${ic(v.rh===k?'check':'rows-3')}${l}</button>`).join('')}<hr>${canEdit()?`<button class="pi" data-act="db-replace">${ic('replace')}Substituir valores</button><button class="pi" data-act="db-import">${ic('import')}Importar planilha</button>`:''}<button class="pi" data-act="db-csv">${ic('download')}Baixar CSV</button><button class="pi" data-act="db-keys">${ic('key-round')}Chaves de API</button></div>`};
POPS['db-filter']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Mostrar só as linhas em que</h5>${v.f.map((f,i)=>`<div class="row2"><span class="small" style="flex:1">${esc(t.cols[f.c][0])} contém "<b style="color:var(--t1);font-weight:500">${esc(f.v)}</b>"</span><button class="iconbtn sm" data-act="db-frm" data-i="${i}" aria-label="Tirar filtro">${ic('x','s')}</button></div>`).join('')}<div class="row2"><select class="inp" id="db-fc" aria-label="Campo">${t.cols.map((c,i)=>`<option value="${i}">${esc(c[0])}</option>`).join('')}</select></div><div class="row2"><input class="inp" id="db-fv" placeholder="contém…" aria-label="Valor" autocomplete="off"><button class="btn s sm" data-act="db-fadd">Aplicar</button></div>${v.f.length?`<hr><button class="pi" data-act="db-fclear">${ic('x')}Limpar filtros</button>`:''}</div>`};
POPS['db-sort']=()=>{const t=curT(),v=VW(t);const num=c=>c[1]==='numero'||c[1]==='valor',dat=c=>c[1]==='data'||c[1]==='quando';return `<div class="db2-pop db2-sortp"><h5>Ordenar por</h5><div class="db2-sortg">${t.cols.map((c,i)=>`<span class="nm">${esc(c[0])}</span><button class="btn ${v.s&&v.s.c===i&&v.s.d==='asc'?'s':'g'} sm" data-act="db-sort" data-c="${i}" data-d="asc" aria-label="${esc(c[0])}: ${dat(c)?'mais antigas primeiro':num(c)?'menor primeiro':'de A a Z'}">${dat(c)?ic('arrow-up','s')+'Antigas':num(c)?ic('arrow-up','s')+'Menor':'A → Z'}</button><button class="btn ${v.s&&v.s.c===i&&v.s.d==='desc'?'s':'g'} sm" data-act="db-sort" data-c="${i}" data-d="desc" aria-label="${esc(c[0])}: ${dat(c)?'mais novas primeiro':num(c)?'maior primeiro':'de Z a A'}">${dat(c)?ic('arrow-down','s')+'Novas':num(c)?ic('arrow-down','s')+'Maior':'Z → A'}</button>`).join('')}</div>${v.s?`<hr><button class="pi" data-act="db-sort" data-c="-1">${ic('x')}Sem ordem</button>`:''}</div>`};
POPS['db-hide']=()=>{const t=curT(),v=VW(t);return `<div class="db2-pop"><h5>Campos visíveis nesta visão</h5>${t.cols.map((c,i)=>`<label class="ck2"><input type="checkbox" data-semsalvo data-act-change="db-hidef" data-c="${i}" ${v.h.includes(i)?'':'checked'} ${i===0?'disabled':''}>${ic(TY[c[1]][1],'s')}<span style="flex:1">${esc(c[0])}</span>${i===0?'<span class="small">Sempre visível</span>':''}</label>`).join('')}</div>`};
POPS['db-col']=p=>{const t=curT(),i=+p.id,c=t.cols[i],b=curB(),ed=canEdit()&&!b.sys&&!c[4];return `<div class="db2-pop"><h5>${esc(c[0])} · ${TY[c[1]][0]}</h5>${c[4]?'<p class="small" style="padding:0 10px 8px">O formulário preenche sozinho.</p>':''}${/^(data|quando)$/.test(c[1])?`<button class="pi" data-act="db-sort" data-c="${i}" data-d="desc">${ic('arrow-down')}Mais novas primeiro</button>`:''}${ed?`<button class="pi" data-act="db-colren" data-c="${i}">${ic('pencil')}Renomear campo</button>`:''}<button class="pi" data-act="db-sort" data-c="${i}" data-d="asc">${ic('arrow-up-down')}${/^(data|quando)$/.test(c[1])?'Mais antigas primeiro':`Ordenar ${c[1]==='numero'||c[1]==='valor'?'do menor para o maior':'de A a Z'}`}</button><button class="pi" data-act="db-colfilter" data-c="${i}">${ic('filter')}Filtrar por este campo</button>${i?`<button class="pi" data-act="db-hidecol" data-c="${i}">${ic('eye-off')}Ocultar nesta visão</button>`:''}${ed?`<hr><h5>Tipo do campo</h5><div class="ty">${Object.entries(TY).filter(([k])=>k!=='opcao').map(([k,[l,ico]])=>`<button class="pi ${c[1]===k?'on':''}" data-act="db-coltype" data-c="${i}" data-k="${k}">${ic(ico)}${l}</button>`).join('')}</div>${i?`<hr><button class="pi danger" data-act="db-coldel" data-c="${i}">${ic('trash-2')}Excluir campo</button>`:''}`:b.sys?'<hr><p class="small" style="padding:6px 8px">Campo do sistema: nome e tipo são fixos.</p>':''}</div>`};
POPS['db-opt']=p=>{const [r,c]=p.id.split(':').map(Number),t=curT(),col=t.cols[c];return `<div class="db2-pop">${col[2].map(o=>`<button class="pi ${t.rows[r][c]===o?'on':''}" data-act="db-setopt" data-r="${r}" data-c="${c}" data-v="${esc(o)}">${t.rows[r][c]===o?ic('check'):ic('square')}${esc(o)}</button>`).join('')}</div>`};
POPS['db-addview']=()=>{const t=curT(),hasOpt=t.cols.some(c=>c[1]==='opcao');return `<div class="db2-pop"><h5>Nova visão</h5><button class="pi" data-act="db-newview" data-k="grade">${ic('layout-grid')}Grade<span class="small" style="margin-left:auto">com filtros próprios</span></button><button class="pi" data-act="db-newview" data-k="quadro" ${hasOpt?'':'disabled'}>${ic('kanban')}Quadro<span class="small" style="margin-left:auto">${hasOpt?'por '+esc(t.cols.find(c=>c[1]==='opcao')[0]):'precisa de um campo de opção'}</span></button></div>`};
MODALS['db-name']=m=>({t:m.id?'Renomear base':m.tbl?'Nova tabela':'Nova base',b:`<div class="field"><label for="db-n">${m.tbl?'Nome da tabela':'Nome da base'}</label><input class="inp ${m.err?'bad':''}" id="db-n" value="${esc(m.v||'')}" placeholder="${m.tbl?'ex.: Fornecedores':'ex.: Horários das lojas'}">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome.</span>`:''}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-namego">${m.id?'Renomear':'Criar'}</button>`});
MODALS['db-col']=m=>({t:m.c!=null?'Renomear campo':'Novo campo',b:`<div class="field"><label for="dc-n">Nome do campo</label><input class="inp ${m.err?'bad':''}" id="dc-n" value="${esc(m.v||'')}">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome ao campo.</span>`:''}</div>${m.c!=null?'':`<fieldset style="border:0;padding:0;margin:0"><legend class="small" style="margin-bottom:8px">Tipo</legend><div class="grid2">${Object.entries(TY).filter(([k])=>k!=='opcao').map(([k,[l,i]],n)=>`<label class="choice"><input type="radio" name="dc-t" value="${k}" ${n?'':'checked'}>${ic(i)}<span><b>${l}</b></span></label>`).join('')}</div></fieldset>`}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-colgo">${m.c!=null?'Renomear':'Criar campo'}</button>`});
MODALS['db-replace']=m=>{const t=curT();const q=m.q||'',n=q?t.rows.reduce((a,r)=>a+r.filter(v=>String(v).includes(q)).length,0):0;return {t:'Substituir valores',b:`<div class="field"><label for="dr-a">Procurar</label><input class="inp" id="dr-a" value="${esc(q)}" data-act-input="db-rq" placeholder="ex.: Savassi"></div><div class="field"><label for="dr-b">Trocar por</label><input class="inp" id="dr-b" value="${esc(m.r||'')}"></div><p class="small">${q?`${n} ${n===1?'célula muda':'células mudam'} em "${esc(t.n)}". Dá para desfazer.`:'Mostro quantas células mudam antes de trocar.'}</p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-replgo" ${n?'':'disabled'}>Substituir ${n||''}</button>`}};
MODALS['db-auto']=m=>{const t=curT();return {t:`Automatizar "${t.n}"`,b:`<p class="small" style="margin-bottom:14px">Escolha quando e o que acontece. Nada é enviado a clientes sem você ligar.</p><div class="field"><label for="da-w">Quando</label><select class="inp" id="da-w"><option>Uma linha nova for criada</option><option>Uma linha mudar</option>${t.cols.some(c=>c[1]==='opcao')?`<option>${esc(t.cols.find(c=>c[1]==='opcao')[0])} mudar</option>`:''}</select></div><div class="field"><label for="da-d">Fazer</label><select class="inp" id="da-d"><option>Avisar um IAgente para seguir</option><option>Avisar a equipe no Início</option><option>Mandar e-mail para mim</option></select></div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-autogo">Ligar automação</button>`}};
MODALS['db-keys']=()=>({t:'Chaves de API',b:`<p class="small" style="margin-bottom:12px">Para outro sistema ler ou gravar nestas bases. Cada chave pode ser revogada.</p><div class="list"><div class="li">${ic('key-round')}<div style="flex:1"><b style="font-weight:500">Planilha do financeiro</b><div class="small">Leitura · usada há 2 dias</div></div><button class="btn g sm" data-act="soon">Revogar</button></div></div>`,f:`<button class="btn g" data-act="closemodal">Fechar</button><button class="btn s" data-act="soon">${ic('plus','s')}Criar chave</button>`});
/* ---------- importar: a planilha soma na tabela aberta, com tudo conferido antes ---------- */
const IG={'item':'produto','telefone':'telefone','celular':'telefone','whatsapp':'telefone','mail':'e-mail','email':'e-mail','cliente':'nome','contato':'nome','taxa de entrega':'taxa','valor':'preco','preco':'valor'};
const EX={produtos:[['Item','Preço','Rende','Disponível'],[['Empada de palmito (cento)','98,00','100 unidades','Sim'],['Torta de limão','72,00','12 fatias','Sim'],['Coxinha (cento)','95,00','100 unidades','Sim'],['Quiche de queijo','a combinar','10 fatias','Sim']]],
 entregas:[['Bairro','Taxa','Prazo mínimo'],[['Lourdes','12,00','4 horas'],['Buritis','15,00','6 horas'],['Contagem','28,00','1 dia'],['Betim','sob consulta','2 dias']]],
 'sys-crm':[['Nome','Empresa','Telefone','Origem'],[['Tereza Antunes','Buffet Antunes','(31) 90000-1101','Site'],['Vinícius Prado','Prado Eventos','(31) 90000-1102','Instagram'],['Mariana Couto','Escritório Contábil Pires','(31) 90000-0006','WhatsApp'],['Lívia Campos','Escola Aquarela','90000-11','Site']]]};
const EXG=[['Loja','Abre','Fecha','Telefone'],[['Savassi','07:00','19:00','(31) 90000-1201'],['Pampulha','08:00','18:00','(31) 90000-1202'],['Centro','07:00','20:00','(31) 90000-1203'],['Contagem','08:00','17:00','(31) 90000-1204']]];
const nomeB=n=>{const s=n.replace(/\.[a-z]+$/i,'').replace(/[-_]+/g,' ').trim();return s?s[0].toUpperCase()+s.slice(1):'Base importada'};
/* m.map[i] = campo de destino (número), 'novo' ou '' (não trazer) */
function liga(m){const t=m.dest;const usados=new Set();m.map=m.head.map((h,i)=>{if(!t)return 'novo';const n=hoNorm(h),ks=[n,IG[n]].filter(Boolean);let j=-1;for(const k of ks){j=t.cols.findIndex((c,q)=>!usados.has(q)&&hoNorm(c[0])===k);if(j>=0)break}if(j<0&&i===0&&!usados.has(0))j=0;if(j>=0){usados.add(j);return j}return m.sysd?'':'novo'})}
/* o que vai acontecer com cada linha, antes de acontecer */
function plano(m){const t=m.dest,cols=t?t.cols.map(c=>c.slice()):[],alvo=m.map.map((d,i)=>{if(d==='')return -1;if(d==='novo'){cols.push([m.head[i],CAMPO.tipoDe(m.rows.map(r=>r[i]))]);return cols.length-1}return +d});
 const tem=new Map();if(t)t.rows.forEach((r,i)=>{const k=hoNorm(r[0]);if(k&&!tem.has(k))tem.set(k,i)});const kc=alvo.indexOf(0);let nov=0,atu=0,pul=0,bad=0;const vistos=new Set();
 const L=m.rows.map(r=>{const k=kc>=0?hoNorm(r[kc]):'',i=k&&tem.has(k)?tem.get(k):-1,cel=alvo.map((a,j)=>{if(a<0)return null;const x=CAMPO.aceita(cols[a][1],r[j],cols[a][2]);return {a,v:r[j],x}});let tipo='nova';
  if(i>=0)tipo=m.rep==='junta'?'atualiza':m.rep==='pula'?'pula':'nova';else if(k&&vistos.has(k)&&m.rep==='pula')tipo='pula';vistos.add(k);
  if(tipo==='nova')nov++;else if(tipo==='atualiza')atu++;else pul++;if(tipo!=='pula')cel.forEach(c=>{if(c&&!c.x.ok)bad++});return {tipo,i,cel}});
 return {cols,alvo,L,nov,atu,pul,bad,rep:t&&kc>=0?m.rows.filter(r=>tem.has(hoNorm(r[kc]))).length:0}}
function abreArq(m,x){m.nome=x.nome;m.head=x.head;m.rows=x.rows.slice(0,2000);m.cortou=x.rows.length>2000?x.rows.length:0;m.err='';m.rep='junta';const b=BS(S().cur);m.b=b&&ALL().length?b.id:null;const t=b?TB(b):null;m.tid=t?t.id:null;m.sysd=!!(b&&b.sys);
 m.nova=!t;m.nn=nomeB(x.nome);m.dest=m.nova?null:t;liga(m);m.step=1;render()}
MODALS['db-import']=m=>{
 if(!m.step)return {t:'Importar planilha',wide:1,b:`<label data-semsalvo class="imp-dz ${m.err?'bad':''}" id="imp-dz"><input type="file" id="imp-f" accept=".csv,.tsv,.txt,.xlsx,.xls" data-act-change="db-impf"><span class="eic">${ic(m.lendo?'loader-circle':'file-spreadsheet')}</span><b>${m.lendo?'Lendo a planilha':'Arraste uma planilha aqui'}</b><span>CSV ou Excel. A primeira linha vira o nome dos campos.</span><span class="btn s" aria-hidden="true">${ic('upload','s')}Escolher arquivo</span></label>${m.err?`<p class="imp-e" role="alert">${ic('circle-alert','s')}${esc(m.err)}</p>`:''}<p class="small imp-ex">Só quer ver como funciona? <button class="lk" data-act="db-impex">Usar uma planilha de exemplo</button></p>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button>`};
 const b=m.b&&BS(m.b),t=b&&b.tables.find(x=>x.id===m.tid),p=plano(m),n=p.nov+p.atu,nome=t?(b.tables.length>1||b.sys?`${b.n} › ${t.n}`:b.n):'';
 const res=[p.nov?`<b>${lin(p.nov)} ${p.nov===1?'nova':'novas'}</b>`:'',p.atu?`<b>${lin(p.atu)} ${p.atu===1?'atualizada':'atualizadas'}</b>`:'',p.pul?`${lin(p.pul)} ${p.pul===1?'pulada':'puladas'}`:''].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' e $1');
 return {t:`Importar ${m.nome}`,wide:1,b:`
 ${t?`<fieldset class="imp-to" data-semsalvo><legend>Para onde vai</legend><label class="${m.nova?'':'on'}"><input type="radio" name="imp-d" value="soma" data-act-change="db-impd" ${m.nova?'':'checked'}><span><b>Somar em ${esc(nome)}</b><small>As ${lin(t.rows.length)} que já estão lá continuam.</small></span></label><label class="${m.nova?'on':''}"><input type="radio" name="imp-d" value="nova" data-act-change="db-impd" ${m.nova?'checked':''}><span><b>Criar uma base nova</b><small>Nada muda em ${esc(nome)}.</small></span></label></fieldset>`:''}
 ${m.nova?`<div class="field"><label for="imp-n">Nome da base</label><input class="inp" id="imp-n" data-semsalvo value="${esc(m.nn)}" data-act-input="db-impn"></div>`:''}
 <div class="imp-w" data-semsalvo><table class="imp-t"><thead><tr><th><span class="sr">O que acontece</span></th>${m.head.map((h,i)=>`<th><span class="h">${esc(h)}</span>${m.nova?`<span class="d">${ic(TY[p.cols[p.alvo[i]]?p.cols[p.alvo[i]][1]:'texto'][1],'s')}${TY[p.cols[p.alvo[i]]?p.cols[p.alvo[i]][1]:'texto'][0]}</span>`:`<select class="inp" data-act-change="db-impm" data-i="${i}" id="imp-m${i}" aria-label="A coluna ${esc(h)} vai para">${m.dest.cols.map((c,j)=>`<option value="${j}" ${m.map[i]===j?'selected':''}>${esc(c[0])}</option>`).join('')}${m.sysd?'':`<option value="novo" ${m.map[i]==='novo'?'selected':''}>Campo novo</option>`}<option value="" ${m.map[i]===''?'selected':''}>Não trazer</option></select>`}</th>`).join('')}</tr></thead>
 <tbody>${p.L.slice(0,6).map(l=>`<tr class="${l.tipo}"><td><span class="tg">${{nova:'nova',atualiza:'atualiza',pula:'pula'}[l.tipo]}</span></td>${l.cel.map((c,j)=>c?`<td class="${c.x.ok?'':'bad'}" ${c.x.ok?'':`data-tip="${esc(c.x.m)}"`}>${esc(c.x.ok?c.x.v:c.v)}${c.x.ok?'':`<small>${esc(c.x.curto)}</small>`}</td>`:`<td class="fora">${esc(m.rows[p.L.indexOf(l)][j])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 ${m.rows.length>6?`<p class="small" style="margin-top:8px">E mais ${lin(m.rows.length-6)}.</p>`:''}${m.cortou?`<p class="small" style="margin-top:8px">A planilha tem ${nfmt(m.cortou)} linhas. Entram as primeiras 2.000.</p>`:''}
 ${p.rep?`<div class="imp-r"><span>${p.rep===1?`1 linha já existe em ${esc(nome)}.`:`${p.rep} linhas já existem em ${esc(nome)}.`} O que fazer?</span><span class="seg" role="group" aria-label="Linhas que já existem">${[['junta','Atualizar'],['pula','Pular'],['soma','Repetir']].map(([k,l])=>`<button data-act="db-impr" data-k="${k}" aria-pressed="${m.rep===k}">${l}</button>`).join('')}</span></div>`:''}
 <p class="imp-s" role="status">${res||'Nada para trazer'}.${p.bad?` <span class="b">${p.bad===1?'1 célula não cabe no campo e entra em vermelho':p.bad+' células não cabem no campo e entram em vermelho'} para você corrigir.</span>`:''}</p>`,
 f:`<button class="btn g" data-act="db-impv">Trocar planilha</button><span style="flex:1"></span><button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="db-importgo" ${n?'':'disabled'}>Importar ${n?lin(n):''}</button>`}};
const rr=()=>{st.pop=null;render()};
const desf=()=>A['db-undo']();
Object.assign(A,{
 'db-keep'(){S().dupHidden=true;render()},
 'db-grp'(el){const s=S();s.open[el.dataset.id]=!s.open[el.dataset.id];render()},
 'db-limpa'(){S().q='';VW(curT()).f=[];render()},
 'db-badoff'(el){const i=el.closest('.db2-c').querySelector('input'),t=curT();setBad(t,+i.dataset.r,+i.dataset.c,null);i.value=t.rows[+i.dataset.r][+i.dataset.c]||'';i.classList.remove('bad');i.removeAttribute('aria-invalid');const e=i.nextElementSibling;if(e)e.remove();i.focus({preventScroll:true})},
 'db-mside'(){const s=S();s.mside=!s.mside;render()},
 'db-tbl'(el,e){e&&e.preventDefault();const s=S();s.mside=false;s.tbl[el.dataset.b]=el.dataset.t;s.sel=[];s.fresh=null;s.imp=null;if(el.dataset.q){s.q=s.gq;s.qt=el.dataset.b+'/'+el.dataset.t;VW(BS(el.dataset.b).tables.find(x=>x.id===el.dataset.t)).f=[]}else s.q='';if(st.route!=='base-'+el.dataset.b)go('base-'+el.dataset.b);else render()},
 'db-view'(el,e){e&&e.preventDefault();S().fresh=null;curT().view=el.dataset.id;render()},
 'db-newview'(el){const t=curT(),k=el.dataset.k,id='v'+(t.views.length+1)+Date.now().toString(36).slice(-3);t.views.push({id,n:k==='quadro'?'Quadro':'Grade '+(t.views.filter(x=>x.k==='grade').length+1),k,f:[],s:null,h:[],rh:'m'});t.view=id;rr();toast(k==='quadro'?'Visão em quadro criada':'Visão criada. Filtros e ordem desta visão não mudam as outras.')},
 'db-merge'(){const s=S(),o=BS('faq'),c=BS('faq2'),to=o.tables[0],tem=new Set(to.rows.map(r=>hoNorm(r[0]))),nov=c.tables[0].rows.filter(r=>!tem.has(hoNorm(r[0]))),n=nov.length,tot=c.tables[0].rows.length;
  confirmBox({t:'Juntar as duas bases?',body:`${n?`${lin(n)} da cópia ainda não ${n===1?'está':'estão'} na original e ${n===1?'entra':'entram'} nela.`:tot===1?'A única linha da cópia já está na original, então nada muda nela.':`As ${tot} linhas da cópia já estão na original, então nada muda nela.`} “Perguntas frequentes (cópia)” vai para a Lixeira, onde fica 30 dias.`,ok:'Juntar'},()=>{const i=s.bases.indexOf(c),r0=to.rows.slice();to.rows.push(...nov.map(r=>r.slice()));s.bases.splice(i,1);s.trash.unshift({b:c,when:fData(new Date()),who:'Você'});if(st.route==='base-faq2')go('base-faq');else render();toast(n?`Bases juntadas. ${lin(n)} a mais.`:'Bases juntadas. A cópia está na Lixeira.',()=>{s.trash=s.trash.filter(x=>x.b!==c);to.rows=r0;s.bases.splice(i,0,c);render()})})},
 'db-addrow'(){const s=S(),t=curT(),v=VW(t);
  /* já existe uma linha nova vazia: volta para ela em vez de criar outra */
  if(!(s.fresh&&s.fresh.t===t&&t.rows[s.fresh.i]&&!t.rows[s.fresh.i].some((x,j)=>x&&!s.fresh.d[j]))){dbSnap(t);const qd=v.k==='quadro'&&t.cols.findIndex(c=>c[1]==='opcao'),d=t.cols.map((c,j)=>j===qd?c[2][0]:'');t.rows.push(d.slice());s.fresh={t,i:t.rows.length-1,d}}
  s.sel=[];render();setTimeout(()=>{const w=document.querySelector('.db2-wrap');if(w){w.style.scrollBehavior='auto';w.scrollTop=w.scrollHeight;w.scrollLeft=0}const i=document.querySelector('.db2-tbl tr.novo input.cell,.db2-card.novo input');if(i){i.focus({preventScroll:!!w});if(!w)i.scrollIntoView({block:'nearest'})}},40)},
 'db-yn'(el){const t=curT(),r=+el.dataset.r,c=+el.dataset.c;dbSnap(t);t.rows[r][c]=t.rows[r][c]==='Sim'?'Não':'Sim';render();toast('Salvo',desf)},
 'db-setopt'(el){const t=curT();dbSnap(t);t.rows[+el.dataset.r][+el.dataset.c]=el.dataset.v;rr();toast('Salvo',desf)},
 'db-selclear'(){S().sel=[];render()},
 'db-seldel'(){const s=S(),t=curT(),idx=[...s.sel].sort((a,b)=>b-a);confirmBox({t:`Excluir ${idx.length} ${idx.length>1?'linhas':'linha'}?`,body:'Os IAgentes deixam de ver estas linhas. Dá para desfazer logo depois.',ok:'Excluir',danger:1},()=>{dbSnap(t);idx.forEach(i=>t.rows.splice(i,1));s.sel=[];s.fresh=null;s.imp=null;s.bad={};render();toast(`${idx.length} ${idx.length>1?'linhas excluídas':'linha excluída'}`,()=>A['db-undo']())})},
 'db-undo'(){const s=S(),u=s.undo.pop();if(!u)return;const t=dbAcha(u);if(!t){render();return}u.t=t;s.redo.push({t,o:dbOnde(t),cols:clone(t.cols),rows:clone(t.rows)});t.cols=u.cols;t.rows=u.rows;s.bad={};s.fresh=null;s.imp=null;s.sel=[];render()},
 'db-redo'(){const s=S(),u=s.redo.pop();if(!u)return;const t=dbAcha(u);if(!t){render();return}u.t=t;s.undo.push({t,o:dbOnde(t),cols:clone(t.cols),rows:clone(t.rows)});t.cols=u.cols;t.rows=u.rows;s.bad={};s.fresh=null;s.sel=[];render()},
 'db-rh'(el){VW(curT()).rh=el.dataset.k;rr()},
 'db-frm'(el){VW(curT()).f.splice(+el.dataset.i,1);render()},
 'db-fclear'(){VW(curT()).f=[];rr()},
 'db-fadd'(){const c=+document.getElementById('db-fc').value,v=document.getElementById('db-fv').value.trim();if(!v){focusSoon('#db-fv');return}S().fresh=null;VW(curT()).f.push({c,v});rr()},
 'db-colfilter'(el){const c=+el.dataset.c,t=curT();st.pop=null;render();setTimeout(()=>{const b=document.querySelector('[data-pop=db-filter]');if(b){A.pop(b);setTimeout(()=>{const s=document.getElementById('db-fc');if(s)s.value=c;focusSoon('#db-fv')},30)}},20)},
 'db-sort'(el){const v=VW(curT()),c=+el.dataset.c;S().fresh=null;v.s=c<0?null:{c,d:el.dataset.d};rr()},
 'db-hidecol'(el){const v=VW(curT());v.h.push(+el.dataset.c);rr();toast('Campo oculto nesta visão',()=>{v.h.pop();render()})},
 'db-coltype'(el){const t=curT(),c=+el.dataset.c,old=t.cols[c][1];if(old===el.dataset.k){rr();return}dbSnap(t);t.cols[c][1]=el.dataset.k;let fora=0;t.rows.forEach((r,i)=>{if(!r[c])return;const x=CAMPO.aceita(el.dataset.k,r[c],t.cols[c][2]);if(x.ok)r[c]=x.v;else{fora++;setBad(t,i,c,{v:r[c],m:x.m});r[c]=''}});rr();toast(`Tipo mudou para ${TY[el.dataset.k][0]}.${fora?` ${fora===1?'1 célula não cabe e ficou':fora+' células não cabem e ficaram'} em vermelho.`:''}`,desf)},
 'db-coldel'(el){const t=curT(),c=+el.dataset.c,n=t.cols[c][0];st.pop=null;confirmBox({t:`Excluir o campo "${n}"?`,body:`Some de todas as ${t.rows.length} linhas e das visões. Dá para desfazer logo depois.`,ok:'Excluir campo',danger:1},()=>{dbSnap(t);t.cols.splice(c,1);t.rows.forEach(r=>r.splice(c,1));t.views.forEach(v=>{v.h=v.h.filter(x=>x!==c).map(x=>x>c?x-1:x);v.f=v.f.filter(f=>f.c!==c);if(v.s&&v.s.c===c)v.s=null});render();toast('Campo excluído',()=>A['db-undo']())})},
 'db-colren'(el){const c=+el.dataset.c;st.pop=null;openModal({k:'db-col',c,v:curT().cols[c][0]});focusSoon('#dc-n',1)},
 'db-addcol'(){openModal({k:'db-col'});focusSoon('#dc-n')},
 'db-colgo'(){const v=document.getElementById('dc-n').value.trim(),m=st.modal,t=curT();if(!v){m.err=1;render();focusSoon('#dc-n');return}dbSnap(t);if(m.c!=null){t.cols[m.c][0]=v;st.modal=null;render();toast('Campo renomeado',desf);return}t.cols.push([v,document.querySelector('input[name=dc-t]:checked').value]);t.rows.forEach(r=>r.push(''));st.modal=null;render();toast(`Campo “${v}” criado`,desf)},
 'db-asoff'(){S().as=null;render()},
 'db-replace'(){st.pop=null;openModal({k:'db-replace'});focusSoon('#dr-a')},
 'db-replgo'(){const m=st.modal,t=curT(),q=m.q,r=document.getElementById('dr-b').value;dbSnap(t);let n=0;t.rows=t.rows.map(row=>row.map(v=>{if(String(v).includes(q)){n++;return String(v).split(q).join(r)}return v}));st.modal=null;render();toast(`${n} ${n===1?'célula trocada':'células trocadas'}`,()=>A['db-undo']())},
 'db-auto'(){st.pop=null;openModal({k:'db-auto'})},
 'db-autogo'(){const w=document.getElementById('da-w').value,d=document.getElementById('da-d').value,t=curT();S().autos.push({t:t.id,b:S().cur,w,d});st.modal=null;render();toast(`Automação ligada: quando ${w.toLowerCase()}, ${d.toLowerCase()}.`)},
 'db-keys'(){st.pop=null;openModal({k:'db-keys'})},
 'db-csv'(el){const t=curT(),v=VW(t),s=S(),sel=el&&el.dataset.sel;const rows=(sel?(s.as?visRows(t,v).filter(x=>s.sel.includes(x[1])).map(x=>x[0]):t.rows.filter((r,i)=>s.sel.includes(i))):visRows(t,v).map(x=>x[0]));const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';const csv=[t.cols.map(c=>q(c[0])).join(';'),...rows.map(r=>r.map(q).join(';'))].join('\n');try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download=t.n.toLowerCase().replace(/\s+/g,'-')+'.csv';document.body.appendChild(a);a.click();a.remove()}catch(e){}st.pop=null;render();toast(`CSV com ${rows.length} ${rows.length===1?'linha':'linhas'} baixado`)},
 'db-new'(){openModal({k:'db-name'});focusSoon('#db-n')},
 'db-addtable'(el){st.pop=null;openModal({k:'db-name',tbl:el.dataset.id});focusSoon('#db-n')},
 'db-rename'(el){openModal({k:'db-name',id:el.dataset.id,v:BS(el.dataset.id).n});focusSoon('#db-n',1)},
 'db-dupbase'(el){const s=S(),b=BS(el.dataset.id),c=clone(b);c.id=b.id+'-c'+Date.now().toString(36).slice(-3);c.n=b.n+' (cópia)';c.uses=0;s.bases.push(c);st.pop=null;go('base-'+c.id);toast('Base duplicada com as linhas')},
 'db-namego'(){const v=document.getElementById('db-n').value.trim(),m=st.modal;if(!v){m.err=1;render();focusSoon('#db-n');return}const s=S();
  if(m.id){const b=BS(m.id),old=b.n;b.n=v;st.modal=null;render();toast('Base renomeada',()=>{b.n=old;render()});return}
  if(m.tbl){const b=BS(m.tbl),t=T(v,[['Nome','texto'],['Detalhe','texto']],[]);b.tables.push(t);s.tbl[b.id]=t.id;s.open[b.id]=true;st.modal=null;go('base-'+b.id);toast(`Tabela "${v}" criada`);return}
  const id='b'+Date.now().toString(36);s.bases.push({id,n:v,ic:'database',uses:0,tables:[T(v,[['Nome','texto'],['Detalhe','texto']],[])]});st.modal=null;go('base-'+id);toast(`Base "${v}" criada. Adicione a primeira linha.`)},
 'db-del'(el){const s=S(),b=BS(el.dataset.id);st.pop=null;confirmBox({t:`Mover "${b.n}" para a Lixeira?`,body:`Os IAgentes deixam de consultar estas ${b.tables.reduce((a,t)=>a+t.rows.length,0)} linhas. Fica 30 dias na Lixeira e dá para restaurar.`,ok:'Mover para a Lixeira',danger:1},()=>{const i=s.bases.indexOf(b);s.bases.splice(i,1);s.trash.unshift({b,when:fData(new Date()),who:'Você'});go('dados');toast('Base na Lixeira',()=>{s.trash=s.trash.filter(x=>x.b!==b);s.bases.splice(i,0,b);go('base-'+b.id)})})},
 'db-restore'(el){const s=S(),x=s.trash.splice(+el.dataset.i,1)[0];s.bases.push(x.b);go('base-'+x.b.id);toast(`“${x.b.n}” restaurada`,()=>{s.bases=s.bases.filter(y=>y!==x.b);s.trash.unshift(x);go('dados-lixeira')})},
 'db-purge'(el){const s=S(),i=+el.dataset.i,x=s.trash[i];confirmBox({t:`Apagar "${x.b.n}" de vez?`,body:'Depois disso não dá para restaurar.',type:x.b.n,ok:'Apagar de vez',danger:1},()=>{s.trash.splice(i,1);render();toast('Apagada de vez')})},
 'db-import'(){st.pop=null;openModal({k:'db-import'})},
 'db-impex'(){const b=BS(S().cur),x=(b&&EX[b.id]&&!(b.id==='sys-crm'&&TB(b).id!=='leads')?EX[b.id]:EXG);abreArq(st.modal,{nome:x===EXG?'horarios-das-lojas.csv':b.id==='sys-crm'?'leads-da-feira.csv':b.id==='entregas'?'bairros-novos.csv':'produtos-de-janeiro.csv',head:x[0].slice(),rows:clone(x[1])})},
 'db-impv'(){const m=st.modal;m.step=0;m.err='';render()},
 'db-impr'(el){st.modal.rep=el.dataset.k;render()},
 'db-importgo'(){const s=S(),m=st.modal,p=plano(m);
  if(m.nova){const n=(document.getElementById('imp-n').value||'').trim()||m.nn,id='b'+Date.now().toString(36),t=T(n,p.cols,[]);p.L.forEach(l=>{const r=p.cols.map(()=>'');l.cel.forEach(c=>{if(c&&c.x.ok)r[c.a]=c.x.v});t.rows.push(r);l.cel.forEach(c=>{if(c&&!c.x.ok)setBad(t,t.rows.length-1,c.a,{v:c.v,m:c.x.m})})});s.bases.push({id,n,ic:'database',uses:0,tables:[t]});st.modal=null;go('base-'+id);toast(`Base “${n}” criada com ${lin(t.rows.length)}`,()=>{s.bases=s.bases.filter(x=>x.id!==id);go(m.b?'base-'+m.b:'dados')});return}
  const t=m.dest;dbSnap(t);s.bad={};s.fresh=null;s.sel=[];s.q='';VW(t).f=[];const vis=[];while(t.cols.length<p.cols.length){t.cols.push(p.cols[t.cols.length]);t.rows.forEach(r=>r.push(''))}
  p.L.forEach(l=>{if(l.tipo==='pula')return;let i=l.i;if(l.tipo==='nova'){t.rows.push(t.cols.map(()=>''));i=t.rows.length-1}l.cel.forEach(c=>{if(!c)return;if(c.x.ok){if(c.x.v)t.rows[i][c.a]=c.x.v}else setBad(t,i,c.a,{v:c.v,m:c.x.m})});vis.push(i)});
  s.imp={t,i:vis};st.modal=null;render();toast([p.nov?`${lin(p.nov)} ${p.nov===1?'nova':'novas'}`:'',p.atu?`${p.atu} ${p.atu===1?'atualizada':'atualizadas'}`:''].filter(Boolean).join(' e ')+` em ${BS(m.b).sys?t.n:BS(m.b).n}`,desf);setTimeout(()=>{const w=document.querySelector('.db2-wrap');if(w&&p.nov)w.scrollTo({top:w.scrollHeight,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},60)}
});
/* arquivo escolhido ou arrastado */
async function pega(f){const m=st.modal;if(!f||!m||m.k!=='db-import')return;m.lendo=true;m.err='';render();try{const x=await PLANILHA.ler(f);if(st.modal!==m)return;m.lendo=false;abreArq(m,x)}catch(e){if(st.modal!==m)return;m.lendo=false;m.err=PLANILHA.erro(e);render()}}
['dragover','dragleave','drop'].forEach(k=>document.addEventListener(k,e=>{const z=e.target.closest&&e.target.closest('#imp-dz');if(!z)return;e.preventDefault();z.classList.toggle('ov',k==='dragover');if(k==='drop')pega(e.dataTransfer.files[0])}));
Object.assign(CHANGES,{
 'db-impf'(el){pega(el.files[0])},
 'db-impd'(el){const m=st.modal,b=BS(m.b);m.nova=el.value==='nova';m.dest=m.nova?null:b.tables.find(x=>x.id===m.tid);m.sysd=!m.nova&&!!b.sys;liga(m);render()},
 'db-impm'(el){const m=st.modal,i=+el.dataset.i,v=el.value===''||el.value==='novo'?el.value:+el.value;if(typeof v==='number')m.map=m.map.map((x,j)=>j!==i&&x===v?(m.sysd?'':'novo'):x);m.map[i]=v;render()},
 'db-cell'(el){const t=curT(),r=+el.dataset.r,c=+el.dataset.c,col=t.cols[c],old=t.rows[r][c]||'',x=CAMPO.aceita(col[1],el.value,col[2]),box=el.closest('.db2-c');
  const tira=()=>{const e=box&&box.querySelector('[role=alert]');if(e)e.remove();el.classList.remove('bad');el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');setBad(t,r,c,null)};
  if(!x.ok){if(!box)return;const b={v:el.value.trim(),m:x.m};tira();setBad(t,r,c,b);el.classList.add('bad');el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',`dbe-${r}-${c}`);
   /* o aviso entra depois do clique que tirou o foco, para não cair embaixo do mouse */
   setTimeout(()=>{if(!el.isConnected||badOf(t,r,c)!==b||box.querySelector('[role=alert]'))return;const e=document.createElement('span');e.id=`dbe-${r}-${c}`;e.setAttribute('role','alert');e.innerHTML=badTip(b,old);box.append(e);vira(e)},140);return}
  tira();el.value=x.v;if(x.v===old)return;dbSnap(t);t.rows[r][c]=x.v;const u=document.querySelector('[data-act=db-undo]'),re=document.querySelector('[data-act=db-redo]');if(u)u.disabled=false;if(re)re.disabled=true;toast('Salvo',desf)},
 'db-sel'(el){const s=S(),i=+el.dataset.r;s.sel=el.checked?[...new Set([...s.sel,i])]:s.sel.filter(x=>x!==i);render()},
 'db-selall'(el){const s=S(),t=curT();s.sel=el.checked?visRows(t,VW(t)).map(x=>x[1]):[];render()},
 'db-hidef'(el){const v=VW(curT()),c=+el.dataset.c;v.h=el.checked?v.h.filter(x=>x!==c):[...v.h,c];const p=st.pop;render();st.pop=p}
});
Object.assign(INPUTS,{
 'db-impn'(el){st.modal.nn=el.value},
 'db-q'(el){S().q=el.value;S().fresh=null;const p=el.selectionStart;render();const i=document.getElementById('db-q');if(i){i.focus();i.setSelectionRange(p,p)}},
 'db-gq'(el){S().gq=el.value;const p=el.selectionStart;render();const i=document.getElementById('db-gq');if(i){i.focus();i.setSelectionRange(p,p)}},
 'db-rq'(el){st.modal.q=el.value;st.modal.r=(document.getElementById('dr-b')||{}).value||'';const p=el.selectionStart;render();const i=document.getElementById('dr-a');if(i){i.focus();i.setSelectionRange(p,p)}}
});
/* o aviso da célula abre para cima quando não cabe embaixo */
const vira=e=>{const w=e.closest('.db2-wrap'),b=e.querySelector('.db2-ct');if(!w||!b)return;const q=b.getBoundingClientRect(),z=w.getBoundingClientRect(),c=e.parentElement.getBoundingClientRect();b.classList.toggle('up',q.bottom>z.bottom-4&&c.top-q.height>z.top+38);if(q.right>z.right-4)b.classList.add('rt');if(!b.classList.contains('up')&&b.getBoundingClientRect().bottom>z.bottom-4&&!w.dataset.pe){w.dataset.pe=1;w.style.paddingBottom=Math.ceil(q.height+8)+'px'}};
/* Enter salva e desce uma linha, Esc volta ao que estava, Ctrl Z desfaz */
document.addEventListener('keydown',e=>{const el=e.target;if(el.matches&&el.matches('.db2-tbl input.cell')){
  if(e.key==='Enter'){e.preventDefault();const tr=el.closest('tr'),c=el.dataset.c,n=e.shiftKey?tr.previousElementSibling:tr.nextElementSibling;el.blur();if(el.classList.contains('bad')){el.focus({preventScroll:true});return}const i=n&&n.querySelector(`input.cell[data-c="${c}"]`);(i||el).focus();return}
  if(e.key==='Escape'){const t=curT();if(badOf(t,+el.dataset.r,+el.dataset.c)){e.stopPropagation();const b=el.closest('.db2-c').querySelector('[data-act=db-badoff]');b&&b.click();return}const v=t.rows[+el.dataset.r][+el.dataset.c]||'';if(el.value!==v){e.stopPropagation();el.value=v;return}}}
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='z'&&/^(base-|dados$)/.test(st.route)&&!st.modal&&!st.drawer&&!(el.matches&&el.matches('input,textarea,[contenteditable]'))&&canEdit()){const s=S();if(e.shiftKey?s.redo.length:s.undo.length){e.preventDefault();A[e.shiftKey?'db-redo':'db-undo']();toast(e.shiftKey?'Refeito':'Desfeito')}}},true);
/* a tabela usa a altura que sobra: a página fica parada e as linhas rolam por dentro */
const cabe=()=>{const w=document.querySelector('.db2-wrap'),g=document.querySelector('.db2'),fr=document.querySelector('.frame'),ct=fr&&fr.querySelector('.content');if(!g||!fr||!ct)return;document.querySelectorAll('.db2-c>[role=alert]').forEach(vira);
 if(matchMedia('(max-width:767px)').matches){if(w)w.style.maxHeight='';ct.style.paddingBottom='';g.style.removeProperty('--lado');return}
 const cs=getComputedStyle(fr),rola=/(auto|scroll)/.test(cs.overflowY),alt=rola?fr.clientHeight:innerHeight-24,y=e=>rola?e.getBoundingClientRect().top-fr.getBoundingClientRect().top+fr.scrollTop:e.getBoundingClientRect().top+scrollY;
 /* se o balão da Iara cai sobre a tabela, ela termina acima dele */
 const fb=document.querySelector('.cb-fab'),q=fb&&fb.getBoundingClientRect(),br=g.getBoundingClientRect(),sob=!!(q&&q.width&&q.left<br.right-4&&q.right>br.left+4),pe0=sob?92:18;
 if(!w){ct.style.paddingBottom='';return}ct.style.paddingBottom=pe0+'px';g.style.setProperty('--lado',Math.max(260,Math.floor(alt-y(g)-pe0))+'px');
 const L=[...w.parentElement.children],pe=L.slice(L.indexOf(w)+1).reduce((a,e)=>a+e.offsetHeight+parseFloat(getComputedStyle(e).marginTop),0);w.style.maxHeight=Math.max(240,Math.floor(alt-y(w)-pe-pe0))+'px'};
/* a célula que recebe o foco aparece inteira, sem ficar embaixo das colunas presas nem do esmaecido da ponta */
document.addEventListener('focusin',e=>{const c=e.target;if(!c.matches||!c.matches('.db2-tbl td :is(input,button)'))return;const w=c.closest('.db2-wrap');if(!w||c.closest('.ck'))return;const a=c.closest('td').getBoundingClientRect(),z=w.getBoundingClientRect(),d=a.right>z.right-52?Math.min(a.right-z.right+52,a.left-z.left-84):a.left<z.left+80?a.left-z.left-84:0;if(d){w.style.scrollBehavior='auto';w.scrollLeft+=d}});
{const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);cabe();return o}}addEventListener('resize',cabe);
SEARCH.push(()=>ALL().flatMap(b=>[['base-'+b.id,`Base ${b.n}`,'database','Base de dados'],...(b.tables.length>1?b.tables.map((t,i)=>[`base-${b.id}/${END.nomes(b.tables)[i]}`,`Base ${b.n} › ${t.n}`,'table','Base de dados']):[])]));
}
