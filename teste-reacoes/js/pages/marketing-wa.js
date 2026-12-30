/* 3.29 Marketing: Modelos de WhatsApp como conversas num telefone que responde, e Disparos com o caminho da mensagem desenhado.
   Base da v3.24 (aprovados pela Meta) mantida inteira: editor, checagens, passos e ações.
   Refs: gerenciador de modelos do WhatsApp Manager (Meta), 360dialog Hub, Wati (modelos e estatística de disparo), Respond.io e SleekFlow (disparos por segmento).
   Tudo fictício. Nada sai do protótipo. */
(function(){
const css=document.createElement('style');css.textContent=`
.mk-uses svg{flex:none;align-self:flex-start;margin-top:2px}
.wa-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px}
.wa-top .grow{flex:1;min-width:0}
.wa-fil{display:flex;gap:6px;flex-wrap:wrap}
.wa-fil .chip{min-height:32px;height:auto}
.wa-fil .chip b{font-weight:600;margin-left:2px}
.wa-fil .chip i{width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}
.wa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.wa-card{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);display:flex;flex-direction:column;overflow:hidden}
.wa-card .pv{padding:14px;background:var(--wabg);border-bottom:1px solid var(--line);min-height:150px}
.wa-card .bd{padding:14px;display:flex;flex-direction:column;gap:8px;flex:1}
.wa-card h4{font-size:15px;font-weight:600;color:var(--t1);margin:0}
.wa-card .tn{font-size:12px;color:var(--t3);font-family:inherit}
.wa-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.wa-tag{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c2,var(--t1));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 35%,transparent)}
.wa-tag i{width:7px;height:7px;border-radius:50%;background:var(--c)}
.wa-why{font-size:13px;line-height:1.4;padding:10px 12px;border-radius:var(--r2);background:color-mix(in srgb,var(--c) 10%,transparent);display:flex;gap:8px;align-items:flex-start}
.wa-why svg{flex:none;margin-top:1px;color:var(--c)}
.wa-use{font-size:13px;color:var(--t2);display:flex;gap:6px;align-items:flex-start}.wa-use svg{flex:none;margin-top:2px}
.wa-nums{display:flex;flex-wrap:wrap;gap:10px 16px;font-size:13px;color:var(--t2)}.wa-nums>span{min-width:0}.wa-nums b{display:block;font-size:17px;color:var(--t1);font-weight:600}
.wa-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:6px}.wa-acts .btn{white-space:normal;text-align:left;height:auto;min-height:32px;padding-block:6px;max-width:100%;line-height:1.25}
/* prévia no estilo do WhatsApp, em cinza neutro */
body{--wabg:#1A1A1A;--wabub:#2A2A2A;--wat:#F2F2F2;--wat2:#A8A8A8;--wabtn:#4ADE80}
.wa-bub{background:var(--wabub);color:var(--wat);border-radius:4px 12px 12px 12px;max-width:290px;box-shadow:0 1px 1px rgba(0,0,0,.18);overflow:hidden;font-size:14px;line-height:1.4}
.wa-bub .whm{aspect-ratio:16/9;display:grid;place-items:center;background:linear-gradient(135deg,#F5A524,#E07B39);color:#1a1a1a;font-weight:700;font-size:15px;text-align:center;padding:10px}
.wa-bub .whm.doc{aspect-ratio:auto;padding:12px;display:flex;gap:8px;align-items:center;justify-content:flex-start;background:color-mix(in srgb,var(--wat) 8%,transparent);color:var(--wat);font-weight:500;font-size:13px}
.wa-bub .wht{padding:8px 10px 0;font-weight:700}
.wa-bub .wtx{padding:8px 10px 4px;white-space:pre-wrap;overflow-wrap:anywhere}
.wa-bub .wtx .wv{background:color-mix(in srgb,var(--wabtn) 18%,transparent);border-radius:4px;padding:0 3px}
.wa-bub .wft{padding:0 10px 4px;font-size:12px;color:var(--wat2)}
.wa-bub .wtm{padding:0 10px 6px;font-size:11px;color:var(--wat2);text-align:right}
.wa-bub .wbt{border-top:1px solid color-mix(in srgb,var(--wat) 12%,transparent);display:flex;align-items:center;justify-content:center;gap:6px;padding:9px;color:var(--wabtn);font-weight:600;font-size:13.5px}
.wa-bub.sm{font-size:13px;max-width:100%}.wa-bub.sm .wtx{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
/* editor */
.wa-ed{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start}
.wa-ed .side{position:sticky;top:0;display:flex;flex-direction:column;gap:12px}
.wa-phone{background:var(--wabg);border-radius:var(--r4);padding:16px 14px;border:1px solid var(--line);min-height:260px}
.wa-phone .hd{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--t2);margin-bottom:12px}
.wa-blk{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:16px;margin-bottom:12px}
.wa-blk h3{font-size:15px;font-weight:600;margin:0 0 4px;color:var(--t1);display:flex;gap:8px;align-items:center}
.wa-blk h3 .n{width:1.6em;height:1.6em;min-width:22px;min-height:22px;line-height:1;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--s3);color:var(--t1);flex:none}
.wa-blk .help{display:block;font-size:13px;color:var(--t2);margin-bottom:12px}
.wa-cats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.wa-cat{border:1px solid var(--line2);border-radius:var(--r3);padding:12px;text-align:left;background:none;color:var(--t1);font:inherit;cursor:pointer;display:flex;flex-direction:column;gap:6px}
.wa-cat b{font-size:14px;display:flex;gap:6px;align-items:center}.wa-cat span{font-size:12.5px;color:var(--t2);line-height:1.35}
.wa-cat[aria-pressed=true]{border-color:var(--c);background:color-mix(in srgb,var(--c) 10%,transparent);box-shadow:inset 0 0 0 1px var(--c)}
.wa-pills{display:flex;flex-wrap:wrap;gap:6px}
.wa-pills .chip{min-height:32px;height:auto}
.wa-pills .chip[aria-pressed=true]{background:color-mix(in srgb,var(--brand) 16%,transparent);box-shadow:inset 0 0 0 1.5px var(--brand);font-weight:600}
.wa-vars{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.wa-vars button{display:inline-flex;align-items:center;gap:4px;line-height:1.2;font:inherit;font-size:12.5px;border:1px dashed var(--line2);background:none;color:var(--t1);border-radius:999px;padding:4px 10px;cursor:pointer;min-height:28px}
.wa-btnrow{display:flex;gap:8px;align-items:center;margin-top:8px}
.wa-btnrow .inp{flex:1;min-width:0}
.wa-chk{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:14px}
.wa-chk h4{font-size:14px;margin:0 0 8px;color:var(--t1)}
.wa-chk li{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--t1);padding:4px 0;list-style:none;line-height:1.35}
.wa-chk ul{margin:0;padding:0}
.wa-chk li svg{flex:none;margin-top:1px}.wa-chk .ok svg{color:var(--ok-ink)}.wa-chk .no svg{color:var(--danger-ink)}
.wa-review{display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:var(--r3);background:color-mix(in srgb,#F5A524 12%,transparent);font-size:13.5px}
.wa-spin{width:16px;height:16px;border-radius:50%;border:2px solid color-mix(in srgb,#F5A524 35%,transparent);border-top-color:#F5A524;animation:waSpin 1s linear infinite;flex:none}
@keyframes waSpin{to{transform:rotate(360deg)}}
/* disparos */
.ds-list{display:flex;flex-direction:column;gap:12px}
.ds-card{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:16px;display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr) 250px;gap:24px;align-items:center}
.ds-card h4{font-size:15px;font-weight:600;margin:0 0 4px;color:var(--t1)}
.ds-card .sub{font-size:13px;color:var(--t2);display:flex;flex-wrap:wrap;gap:4px 12px}.ds-card .sub>span{display:inline-flex;align-items:center;gap:5px}.ds-card .sub svg{flex:none}
.ds-fun{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.ds-fun>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.ds-fun .bar{height:8px;border-radius:4px;background:var(--s3);overflow:hidden}
.ds-fun .bar i{display:block;height:100%;border-radius:4px;background:var(--c,var(--brand));width:var(--w);transition:width .6s cubic-bezier(.2,.9,.3,1)}
.ds-fun b{font-size:16px;color:var(--t1);font-weight:600}
.ds-fun span{font-size:12px;color:var(--t2);line-height:1.3}
.ds-when{display:flex;gap:8px;align-items:center;font-size:13.5px;color:var(--t1)}
.ds-wiz{display:grid;grid-template-columns:220px minmax(0,1fr) 320px;gap:20px;align-items:start}
.ds-steps{display:flex;flex-direction:column;gap:4px;position:sticky;top:0}
.ds-steps button{display:flex;gap:10px;align-items:center;text-align:left;font:inherit;font-size:14px;background:none;border:0;border-radius:var(--r2);padding:10px;color:var(--t2);cursor:pointer}
.ds-steps button .n{width:1.75em;height:1.75em;min-width:24px;min-height:24px;line-height:1;border-radius:50%;display:grid;place-items:center;font-size:12px;border:1px solid var(--line2);flex:none}
.ds-steps button[aria-current=step]{background:var(--s2);color:var(--t1);font-weight:600}
.ds-steps button[aria-current=step] .n{background:var(--brand);color:var(--bg-deep,#111);border-color:var(--brand)}
.ds-steps button.done .n{background:color-mix(in srgb,var(--brand) 18%,transparent);border-color:var(--brand);color:var(--brand-ink)}
.ds-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
.ds-pick>button{font:inherit;text-align:left;border:1px solid var(--line2);border-radius:var(--r3);background:var(--s1);padding:12px;cursor:pointer;color:var(--t1);display:flex;flex-direction:column;gap:6px}
.ds-pick>button[aria-pressed=true]{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand);background:color-mix(in srgb,var(--brand) 8%,transparent)}
.ds-pick>button b{font-size:14px}.ds-pick>button span{font-size:12.5px;color:var(--t2);line-height:1.35}
.ds-seg{display:flex;flex-direction:column;gap:8px}
.ds-seg label{display:flex;gap:10px;align-items:center;border:1px solid var(--line2);border-radius:var(--r3);padding:12px;cursor:pointer;background:var(--s1)}
.ds-seg label:has(input:checked){border-color:var(--brand);background:color-mix(in srgb,var(--brand) 8%,transparent)}
.ds-seg input{width:18px;height:18px;margin:0;accent-color:var(--brand);flex:none}
.ds-seg .tx{flex:1;min-width:0}.ds-seg .tx b{display:block;font-size:14px;color:var(--t1);font-weight:500}.ds-seg .tx span{font-size:12.5px;color:var(--t2)}
.ds-seg .ct{font-weight:600;color:var(--t1);font-size:14px;white-space:nowrap}
.ds-reach{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);padding:16px}
.ds-reach .big{font-size:34px;font-weight:600;color:var(--t1);line-height:1.1}
.ds-reach .ln{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--t2);padding:6px 0;border-top:1px solid var(--line)}
.ds-reach .ln:first-of-type{border-top:0}.ds-reach .ln b{color:var(--t1);font-weight:500;white-space:nowrap;text-align:right;flex:none}.ds-reach .ln span{min-width:0}
.ds-prog{height:10px;border-radius:5px;background:var(--s3);overflow:hidden;margin:10px 0 6px}
.ds-prog i{display:block;height:100%;width:0;background:var(--brand);border-radius:5px;transition:width .25s linear}
.ds-fail{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.ds-fail div{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--t1)}
.ds-fail div span{color:var(--t2)}
.ds-nav{display:flex;gap:8px;justify-content:space-between;margin-top:16px;flex-wrap:wrap}
/* cartões do lado com o mesmo respiro; espaço no fim para o balão da Iara não cobrir nada */
.ds-wiz .side{display:flex;flex-direction:column;gap:12px;position:sticky;top:0}
.wa-ed,.ds-wiz,.ds-list,.wa-grid{margin-bottom:88px}
.wa-phone .wa-bub{margin:0 auto}
@media(max-width:1199px){.ds-wiz{grid-template-columns:200px minmax(0,1fr)}.ds-wiz .side{grid-column:1/-1}}
@media(max-width:1023px){.wa-ed{grid-template-columns:1fr}.wa-ed .side{position:static}.ds-card{grid-template-columns:1fr}}
@media(max-width:767px){.wa-cats{grid-template-columns:1fr}.ds-wiz{grid-template-columns:1fr}.ds-steps{position:static;flex-direction:row;overflow-x:auto;scrollbar-width:none;gap:6px}.ds-steps button{flex:none;padding:8px 10px}.ds-steps button .lb{display:none}.ds-steps button[aria-current=step] .lb{display:inline}
 .ds-fun{grid-template-columns:1fr;gap:10px}.ds-fun>div{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 12px}.ds-fun>div>span{order:1}.ds-fun>div>b{order:2}.ds-fun>div>.bar{order:3;grid-column:1/-1}.wa-grid{grid-template-columns:1fr}}
@media(max-width:767px){.wa-top .grow{flex:1 1 100%}.wa-fil{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:2px}.wa-fil .chip{flex:none}.wa-top .btn{flex:1 1 0;justify-content:center}
 .wa-nums.grow{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px}}
/* vidro líquido ligado */
html.lg .wa-card,html.lg .wa-blk,html.lg .ds-card,html.lg .ds-reach,html.lg .wa-chk,html.lg .wa-phone,html.lg .ds-seg label,html.lg .ds-pick>button,html.lg .wa-cat{background:rgba(255,255,255,.05);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:rgba(255,255,255,.12)}
html.lg .ds-seg label:has(input:checked),html.lg .ds-pick>button[aria-pressed=true],html.lg .wa-cat[aria-pressed=true]{background:color-mix(in srgb,var(--brand) 14%,rgba(255,255,255,.04));border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
html.lg .wa-card .pv{background:rgba(0,0,0,.25)}html.lg .wa-phone{background:rgba(0,0,0,.28)}
.wa-fil .chip[aria-pressed=true]{background:color-mix(in srgb,var(--brand) 16%,transparent);box-shadow:inset 0 0 0 1.5px var(--brand);font-weight:600;border-color:transparent}
html.a11y-big .wa-nums.grow{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px}html.a11y-big .wa-top .btn{flex:1 1 100%}
html.a11y-big .ds-steps{flex-wrap:wrap;overflow:visible}html.a11y-big .ds-steps button{padding:6px 8px}
html.a11y-big .ds-fun{grid-template-columns:1fr}html.a11y-big .ds-fun span{overflow-wrap:anywhere}html.a11y-big .wa-cats{grid-template-columns:1fr}html.a11y-big .ds-seg label{flex-wrap:wrap}
`;document.head.appendChild(css);

const CAT={marketing:['Marketing','#E07B39','Ofertas, novidades e convites para voltar. A Meta cobra mais por elas.'],
 utilidade:['Utilidade','#4ADE80','Sobre algo que o cliente fez: pedido, retirada, pagamento. Sem oferta junto.'],
 autenticacao:['Autenticação','#B0B0B0','Só para mandar código de acesso. Sem link, foto ou emoji.']};
const STS={aprovado:['Aprovado','#4ADE80','circle-check'],analise:['Em análise na Meta','#F5A524','clock'],recusado:['Recusado','#F87171','circle-x'],pausado:['Pausado','#B0B0B0','circle-pause'],rasc:['Rascunho','#B0B0B0','pencil']};
const DS={enviado:['Enviado','#4ADE80'],agendado:['Agendado','#F5A524'],enviando:['Enviando','#4ADE80'],rasc:['Rascunho','#B0B0B0']};
const PD=n=>mkLocal(plusDays(n));
const VARS=[['nome','Nome do cliente','Juliana'],['pedido','Número do pedido','#4821'],['produto','Produto','kit festa'],['data','Data',(()=>{const d=PD([1,2,3,4,5,6,7].find(n=>PD(n).getDay()===6));return `sábado, ${fData(d).slice(0,5)}`})()],['hora','Hora','10h'],['empresa','Nome da empresa','Sabor Mineiro']];
const VX=Object.fromEntries(VARS.map(v=>[v[0],v[2]]));
const SEGS=[['todos','Todos os clientes com WhatsApp','Quem já conversou com a empresa',642,38],['dez','Já compraram kit festa','Do CRM: pedido de kit festa fechado',318,12],['orc','Pediram orçamento e não fecharam','Etapa "Orçamento enviado" há mais de 7 dias',86,4],['corp','Empresas','Etiqueta "Corporativo" no CRM',64,2],['vip','Clientes que voltam sempre','3 pedidos ou mais no ano',97,1]];

function seed(o){const full=o.id==='sabor';return {
 tf:'todos',ed:null,open:null,wiz:null,sel:null,ver:null,
 tpl:full?[
  {id:'t1',nm:'Retomar pedido',k:'retomar_pedido',cat:'marketing',st:'aprovado',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'Oi, {{nome}}! Vi que você começou um pedido de {{produto}} e não terminou. Ainda quer que a gente separe para você?',ft:'',bts:[['resp','Quero sim'],['resp','Agora não']],use:'Follow-up "Cliente parou de responder"',env:412,lid:71},
  {id:'t2',nm:'Lembrete de retirada',k:'lembrete_retirada',cat:'utilidade',st:'aprovado',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'Olá, {{nome}}! Seu pedido {{pedido}} fica pronto em {{data}} às {{hora}}. Se precisar mudar o horário, é só responder aqui.',ft:'',bts:[['resp','Confirmar'],['resp','Mudar horário']],use:'Follow-up "Lembrete antes da retirada"',env:236,lid:88},
  {id:'t3',nm:'Festa em família',k:'festa_em_familia',cat:'marketing',st:'aprovado',lg:'Português (Brasil)',hd:{t:'imagem',v:'Kit festa 50 pessoas'},tx:'Oi, {{nome}}! Na Festa em família, o kit para 50 pessoas sai por R$ 349 (antes R$ 389). Quer reservar a sua data?',ft:'Responda SAIR para não receber ofertas.',bts:[['link','Ver o cardápio']],use:'Disparo "Festa em família"',env:318,lid:77},
  {id:'t7',nm:'Café da manhã na empresa',k:'cafe_na_empresa',cat:'marketing',st:'aprovado',lg:'Português (Brasil)',hd:{t:'imagem',v:'Café da manhã na empresa'},tx:'Oi, {{nome}}! Levamos o café da manhã pronto até a sua empresa, quando precisar. Quer ver o cardápio e os preços?',ft:'Responda SAIR para não receber ofertas.',bts:[['resp','Quero ver'],['resp','Agora não']],use:'Disparo "Kit café da manhã corporativo"',env:0,lid:0},
  {id:'t4',nm:'Pesquisa depois da compra',k:'pesquisa_pos_compra',cat:'utilidade',st:'analise',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'Oi, {{nome}}! Como foi o pedido {{pedido}}? De 1 a 5, que nota você dá?',ft:'',bts:[['resp','5, adorei'],['resp','Teve problema']],use:'',env:0,lid:0},
  {id:'t5',nm:'Oferta relâmpago',k:'oferta_relampago',cat:'marketing',st:'recusado',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'{{nome}} aproveite!!! DESCONTO RELÂMPAGO em tudo, só hoje, corre!!!',ft:'',bts:[],use:'',env:0,lid:0,why:'A Meta recusou porque o texto começa com uma variável, tem trechos em maiúsculas e pressiona demais ("corre", "só hoje"). Dá para corrigir e mandar de novo.'},
  {id:'t6',nm:'Saudade de você',k:'volta_cliente',cat:'marketing',st:'pausado',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'Oi, {{nome}}! Faz tempo que você não pede com a gente. Que tal um café da manhã nesta semana?',ft:'Responda SAIR para não receber ofertas.',bts:[['resp','Quero ver']],use:'',env:120,lid:41,why:'Muita gente bloqueou ou marcou como spam. A Meta pausou por 3 horas; se piorar, pode desligar o modelo. Vale mandar só para quem compra sempre.'}
 ]:[],
 disp:full?[
  {id:'d1',nm:'Festa em família',st:'enviado',tpl:'t3',seg:'dez',at:plusDays(-1),n:{pub:318,env:318,ent:301,lid:244,resp:48,ped:16},fail:[['Número sem WhatsApp',9],['Bloqueou a empresa',5],['Limite diário da Meta',3]],ag:'Bento'},
  {id:'d2',nm:'Kit café da manhã corporativo',st:'agendado',tpl:'t7',seg:'corp',at:plusDays([3,4,5,6,7,8].find(n=>{const x=PD(n);return x.getDay()%6&&!['25/12','01/01'].includes(fData(x).slice(0,5))})),hr:'09:00',n:{pub:64},ag:'Bento'},
  {id:'d3',nm:'Orçamentos sem resposta',st:'rasc',tpl:'t1',seg:'orc',n:{pub:86},ag:'Bento'}
 ]:[]}}
const S=()=>store('mkwa',seed);
const HOL=['25/12','01/01'];const biz=n=>{const o=[];let d=1;while(o.length<n&&d<40){const x=PD(d),k=fData(x).slice(0,5);if(x.getDay()%6&&!HOL.includes(k))o.push(d);d++}return o};
const WD=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const T=id=>S().tpl.find(t=>t.id===id);
const tag=(c,l,c2)=>`<span class="wa-tag" style="--c:${c}${c2?';--c2:'+c2:''}"><i></i>${l}</span>`;
const fill=(tx,raw)=>esc(tx).replace(/R\$ (?=\d)/g,'R$\u00a0').replace(/\{\{(\w+)\}\}/g,(m,k)=>raw?`<span class="wv">{{${k}}}</span>`:`<span class="wv">${esc(VX[k]||k)}</span>`);
function bubble(t,sm,toca){const h=t.hd||{t:'nenhum'};
 return `<div class="wa-bub${sm?' sm':''}">${h.t==='imagem'||h.t==='video'?`<div class="whm" data-a11y-skip>${mkPiece(/kit festa/i.test(h.v||'')?{t:'Festa em família',k:'oferta',ph:'c-lanche',c:1,pr:'349',pill:'Kit para 50 pessoas'}:/empresa/i.test(h.v||'')?{t:'Café da manhã na sua empresa',k:'bloco',ph:'cafe-equipe',c:0}:{t:h.v||'Foto do produto',k:'foto',ph:mkB().fotos[0],c:0,dur:h.t==='video'?'0:15':''},{f:'link',mini:1})}</div>`:h.t==='documento'?`<div class="whm doc">${ic('file-text','s')}${esc(h.v||'cardapio.pdf')}</div>`:h.t==='texto'&&h.v?`<div class="wht">${fill(h.v)}</div>`:''}
 <div class="wtx">${t.tx?fill(t.tx):'<span style="opacity:.6">O texto da mensagem aparece aqui.</span>'}</div>${t.ft?`<div class="wft">${esc(t.ft)}</div>`:''}<div class="wtm">10:24</div>
 ${(t.bts||[]).filter(b=>b[1]).map((b,i)=>toca&&b[0]==='resp'?`<button class="wbt" data-act="wa-toca" data-i="${i}">${ic('reply','s')}${esc(b[1])}</button>`:`<div class="wbt">${ic(b[0]==='link'?'link':b[0]==='tel'?'phone':'reply','s')}${esc(b[1])}</div>`).join('')}</div>`}

/* o telefone do cliente: a mensagem chega com o nome e o símbolo da marca */
const fone=(in_,id)=>{const B=mkB(),c=B.cores[0][1];return `<div class="fone" ${id?`id="${id}"`:''}><div class="fo-t"><span class="av" data-a11y-skip style="background:${c}">${mkLogo(B,c,'simbolo')}</span><span class="nn"><b>${esc(B.nome)}</b><span>Conta comercial</span></span>${ic('video')}${ic('phone')}</div><div class="fo-c">${in_}</div><div class="fo-b" aria-hidden="true"><span>Mensagem</span>${ic('mic')}</div></div>`};

/* ---------- Modelos ---------- */
function checks(t){const tx=t.tx||'',emo=(tx.match(/\p{Extended_Pictographic}/gu)||[]).length;const vars=[...tx.matchAll(/\{\{(\w+)\}\}/g)];
 return [[!!t.nm.trim(),'O modelo tem um nome'],[tx.trim().length>=10,'O texto tem pelo menos uma frase'],[!/^\s*\{\{/.test(tx),'O texto não começa com uma variável'],[!/\{\{\w+\}\}\s*$/.test(tx),'O texto não termina com uma variável'],[emo<=10,'No máximo 10 emojis'],[!/\n\s*\n\s*\n/.test(tx),'Sem três linhas em branco seguidas'],[!(tx.length>20&&tx===tx.toUpperCase()),'Não está todo em maiúsculas'],
  [t.cat!=='marketing'||!!t.ft,'Mensagem de marketing com "Responda SAIR" no rodapé'],[t.cat!=='autenticacao'||(!(t.bts||[]).some(b=>b[0]==='link')&&t.hd.t==='nenhum'),'Código de acesso sem link nem foto'],[vars.length<=5,'No máximo 5 variáveis']]}
function edView(){const s=S(),t=s.ed,cs=checks(t),ok=cs.every(c=>c[0]);
 const H=[['nenhum','Nenhum'],['texto','Texto'],['imagem','Imagem'],['video','Vídeo'],['documento','Documento']];
 return `<div class="spread" style="margin-bottom:14px;gap:10px;flex-wrap:wrap"><button class="btn g sm" data-act="wa-edx">${ic('chevron-left','s')}Voltar para os modelos</button><span class="muted small">${t.id?'Editando':'Novo modelo'}: a Meta revisa antes de você poder usar.</span></div>
 <div class="wa-ed"><div>
 <section class="wa-blk"><h3><span class="n">1</span>Para que serve</h3><span class="help">A Meta cobra e revisa de jeitos diferentes conforme o tipo.</span>
  <div class="wa-cats" role="group" aria-label="Tipo do modelo">${Object.entries(CAT).map(([k,[l,c,d]])=>`<button type="button" class="wa-cat" style="--c:${c}" aria-pressed="${t.cat===k}" data-act="wa-cat" data-v="${k}"><b>${tag(c,l)}</b><span>${d}</span></button>`).join('')}</div></section>
 <section class="wa-blk"><h3><span class="n">2</span>Nome e idioma</h3><span class="help">O nome é só para você achar depois. O cliente não vê.</span>
  <div class="field"><label for="wa-nm">Nome do modelo</label><input class="inp" id="wa-nm" value="${esc(t.nm)}" placeholder="ex.: Lembrete de retirada" data-act-input="wa-in" data-k="nm"></div>
  <div class="wa-pills" role="group" aria-label="Idioma">${['Português (Brasil)','Inglês','Espanhol'].map(l=>`<button type="button" class="chip" aria-pressed="${t.lg===l}" data-act="wa-set" data-k="lg" data-v="${l}">${ic('languages','s')}${l}</button>`).join('')}</div></section>
 <section class="wa-blk"><h3><span class="n">3</span>Cabeçalho</h3><span class="help">Opcional. Uma foto chama mais atenção numa oferta.</span>
  <div class="wa-pills" role="group" aria-label="Cabeçalho">${H.map(([k,l])=>`<button type="button" class="chip" aria-pressed="${t.hd.t===k}" data-act="wa-hd" data-v="${k}" ${t.cat==='autenticacao'&&k!=='nenhum'?'disabled':''}>${l}</button>`).join('')}</div>
  ${t.hd.t!=='nenhum'?`<div class="field" style="margin-top:10px"><label for="wa-hv">${t.hd.t==='texto'?'Título':t.hd.t==='documento'?'Nome do arquivo':'Descrição da imagem de exemplo'}</label><input class="inp" id="wa-hv" value="${esc(t.hd.v||'')}" data-act-input="wa-in" data-k="hv"></div>`:''}</section>
 <section class="wa-blk"><h3><span class="n">4</span>Texto da mensagem</h3><span class="help">Toque num campo para colocar o dado do cliente. Na prévia ele aparece com um exemplo.</span>
  <textarea class="inp" id="wa-tx" rows="5" data-act-input="wa-in" data-k="tx" aria-label="Texto da mensagem">${esc(t.tx)}</textarea>
  <div class="wa-vars" aria-label="Colocar dado do cliente">${VARS.map(([k,l])=>`<button type="button" data-act="wa-var" data-v="${k}">${ic('plus','s')}${l}</button>`).join('')}</div>
  <div class="field" style="margin-top:12px;margin-bottom:0"><label for="wa-ft">Rodapé (opcional)</label><input class="inp" id="wa-ft" value="${esc(t.ft)}" placeholder="${t.cat==='marketing'?'Responda SAIR para não receber ofertas.':'ex.: Equipe HeadOffice'}" data-act-input="wa-in" data-k="ft"></div></section>
 <section class="wa-blk"><h3><span class="n">5</span>Botões</h3><span class="help">Até 3. O cliente toca em vez de digitar.</span>
  ${(t.bts||[]).map((b,i)=>`<div class="wa-btnrow"><span class="chip" style="flex:none">${ic(b[0]==='link'?'link':b[0]==='tel'?'phone':'reply','s')}${b[0]==='link'?'Link':b[0]==='tel'?'Ligar':'Resposta'}</span><input class="inp" value="${esc(b[1])}" aria-label="Texto do botão ${i+1}" data-act-input="wa-bt" data-i="${i}" maxlength="25"><button type="button" class="iconbtn" data-act="wa-btx" data-i="${i}" aria-label="Tirar o botão ${i+1}" data-tip="Tirar">${ic('trash-2','s')}</button></div>`).join('')}
  ${(t.bts||[]).length<3?`<div class="wa-pills" style="margin-top:10px">${[['resp','Resposta rápida','reply'],['link','Abrir um link','link'],['tel','Ligar','phone']].map(([k,l,i])=>`<button type="button" class="chip" data-act="wa-bta" data-v="${k}" ${t.cat==='autenticacao'&&k!=='resp'?'disabled':''}>${ic(i,'s')}${l}</button>`).join('')}</div>`:''}</section>
 </div>
 <div class="side">${fone(`<div id="wa-prev">${bubble(t)}</div>`)}
  <div class="wa-chk" id="wa-chk"><h4>${ok?'Pronto para a Meta':'Antes de mandar para a Meta'}</h4><ul>${cs.map(([g,l])=>`<li class="${g?'ok':'no'}">${ic(g?'circle-check':'circle-x','s')}${l}</li>`).join('')}</ul></div>
  <button class="btn p" data-act="wa-send" ${ok?'':'disabled'} id="wa-sendb">${ic('send','s')}Mandar para a Meta aprovar</button>
  <span class="muted small">A Meta costuma responder em minutos. No protótipo a resposta chega em 3 segundos.</span></div></div>`}
const ORD={recusado:0,pausado:1,analise:2,rasc:3,aprovado:4};
const cur=L=>{const s=S();return L.find(t=>t.id===s.sel)||L[0]};
const listaT=()=>S().tpl.filter(t=>S().tf==='todos'||t.st===S().tf).map((t,i)=>[t,i]).sort((a,b)=>ORD[a[0].st]-ORD[b[0].st]||a[1]-b[1]).map(x=>x[0]);
const limpo=t=>fill(t.tx).replace(/<[^>]+>/g,'');
const linhaT=(t,on)=>{const [sl,sc,si]=STS[t.st];return `<button class="wl" id="wa-${t.id}" data-act="wa-sel" data-id="${t.id}" aria-pressed="${on}"><span class="wi st-${t.st}">${t.st==='analise'?'<span class="wa-spin"></span>':ic(si)}</span><span class="wx"><b>${esc(t.nm)}</b><span>${limpo(t)}</span></span><span class="wq">${t.st==='aprovado'?(t.lid?`<b class="num">${t.lid}%</b>leram`:'Aprovado'):sl.replace(' na Meta','')}</span></button>`};
const ladoT=t=>{const [sl,sc,si]=STS[t.st],[cl]=CAT[t.cat];return `<div class="wi-p st-${t.st}"><div class="wi-s"><span class="wi st-${t.st}">${t.st==='analise'?'<span class="wa-spin"></span>':ic(si)}</span><div><b>${{aprovado:'A Meta aprovou',analise:'A Meta está revisando',recusado:'A Meta recusou',pausado:'A Meta pausou por 3 horas',rasc:'Rascunho'}[t.st]}</b><span>${cl} · ${esc(t.lg)}</span></div></div>
 ${t.why?`<p class="wi-w">${esc(t.why)}</p>`:t.st==='analise'?'<p class="wi-w">Costuma levar minutos. Avisamos aqui quando sair.</p>':''}
 ${t.env?`<div class="wi-n"><div><b class="num">${t.lid}%</b><span>de ${t.env} pessoas leram em 30 dias</span></div><span class="gr" role="img" aria-label="${t.lid} de cada 100 leram">${[...Array(50)].map((_,i)=>`<i class="${i<Math.round(t.lid/2)?'f':''}"></i>`).join('')}</span></div>`:''}
 ${t.use?`<p class="wi-u">${ic('repeat','s')}Usado em ${esc(t.use)}</p>`:''}
 <div class="wi-a">${t.st==='recusado'?`<button class="btn p" data-act="wa-fix" data-id="${t.id}">${ic('sparkles','s')}Corrigir com a Iara</button><button class="btn s" data-act="wa-edit" data-id="${t.id}">${ic('pencil','s')}Editar</button>`:t.st==='aprovado'?`<button class="btn p" data-act="ds-new" data-tpl="${t.id}">${ic('send','s')}Usar num disparo</button><button class="btn s" data-act="wa-dup" data-id="${t.id}">${ic('copy','s')}Duplicar</button>`:t.st==='pausado'?`<button class="btn p" data-act="wa-edit" data-id="${t.id}">${ic('pencil','s')}Melhorar o texto</button><button class="btn s" data-act="wa-dup" data-id="${t.id}">${ic('copy','s')}Duplicar</button>`:`<button class="btn s" data-act="wa-dup" data-id="${t.id}">${ic('copy','s')}Duplicar</button>`}<button class="iconbtn" data-act="wa-del" data-id="${t.id}" aria-label="Excluir o modelo ${esc(t.nm)}" data-tip="Excluir">${ic('trash-2','s')}</button></div></div>`};
const NOVA={tx:'Oi, {{nome}}! Nesta semana, tudo da loja está com 10% de desconto. Quer que eu separe seu pedido?',ft:'Responda SAIR para não receber ofertas.',bts:[['resp','Quero ver'],['resp','Agora não']]};
const foneT=t=>t.st==='recusado'?fone(`<span class="fo-d">Recusada pela Meta</span><div class="fo-x">${bubble(t)}</div><span class="fo-d ia">${ic('sparkles','s')}Com a Iara fica assim</span>${bubble({...NOVA,hd:{t:'nenhum'}})}`,'wa-fone'):fone(`<span class="fo-d">hoje</span>${bubble(t,0,1)}${(t.bts||[]).some(b=>b[0]==='resp')?'<p class="fo-h">Toque num botão para ver a resposta</p>':''}`,'wa-fone');
function modelos(){const s=S();if(s.ed)return edView();
 if(!s.tpl.length)return mkVazio('Chame o cliente primeiro','Depois de 24 horas sem resposta, o WhatsApp só aceita mensagens que a Meta aprovou. Escreva a primeira e veja como chega.',`${can('editar')?`<button class="btn p" data-act="wa-new">${ic('plus','s')}Criar modelo</button><button class="btn s" data-act="wa-iara">${ic('sparkles','s')}Pedir à Iara</button>`:lockBtn('Criar modelo',LOCK_EDIT,'p')}`,'zap');
 const cnt=k=>s.tpl.filter(t=>t.st===k).length,L=listaT(),c=cur(L);
 const F=[['todos','Todos',s.tpl.length],['aprovado','Aprovados',cnt('aprovado')],['analise','Em análise',cnt('analise')],['recusado','Recusados',cnt('recusado')],['pausado','Pausados',cnt('pausado')]].filter(x=>x[2]||x[0]===s.tf);
 return `<div class="mk-wa"><div class="wa-l"><div class="wf wa-fil" role="group" aria-label="Filtrar por situação">${F.map(([k,l,n])=>`<button aria-pressed="${s.tf===k}" data-act="wa-tf" data-v="${k}">${l}<span class="num">${n}</span></button>`).join('')}</div>${L.length?`<div class="wls">${L.map(t=>linhaT(t,t===c)).join('')}</div>`:`<div class="vaz">${ic('circle-check')}<b>Nada nesta situação</b><button class="btn s sm" data-act="wa-tf" data-v="todos" style="margin-top:8px;align-self:flex-start">Ver todos</button></div>`}</div>
 <div class="wa-m" id="wa-m">${c?foneT(c):''}</div><div class="wa-r" id="wa-r">${c?ladoT(c):''}</div></div>`}
/* no celular, o telefone e as ações abrem por cima da lista */
DRAWERS['wa-v']=d=>{const t=T(d.id);return t?{t:t.nm,icon:'message-square-text',b:`<div class="mkp mk-wv">${foneT(t)}${ladoT(t)}</div>`}:null};
mkACTS.modelos=()=>S().tpl.length&&!S().ed?(can('editar')?`<button class="btn s mk-im" data-act="wa-iara">${ic('sparkles','s')}<span>Pedir à Iara</span></button><button class="btn p" data-act="wa-new">${ic('plus','s')}Novo modelo</button>`:lockBtn('Novo modelo',LOCK_EDIT,'p')):'';

/* ---------- Disparos ---------- */
const SG=k=>SEGS.find(x=>x[0]===k)||SEGS[0];
/* o caminho da mensagem: uma faixa que afina de quem recebeu até quem comprou */
function fun(n){const P=n.pub||1,R=[['Receberam',n.ent],['Leram',n.lid],['Responderam',n.resp],['Compraram',n.ped]],H=150,h=v=>Math.max(7,Math.sqrt((v||0)/P)*H),W=100;let up='',dn='';R.forEach(([l,v],i)=>{const x0=i*W,x1=x0+W,y=h(v)/2,nx=R[i+1]?h(R[i+1][1])/2:y;up+=`${i?'':`M0 ${H/2-y}`} L${x0+58} ${H/2-y} C${x0+80} ${H/2-y} ${x1-20} ${H/2-nx} ${x1} ${H/2-nx}`;dn=` C${x1-20} ${H/2+nx} ${x0+80} ${H/2+y} ${x0+58} ${H/2+y} L${x0} ${H/2+y}`+dn});
 return `<div class="cam" role="img" aria-label="${R.map(([l,v])=>`${v} ${l.toLowerCase()}`).join(', ')}, de ${n.pub} pessoas"><svg viewBox="0 0 400 ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="camg" x1="0" x2="1"><stop offset="0" stop-color="var(--g0)"/><stop offset="1" stop-color="var(--g1)"/></linearGradient></defs><path d="${up} L400 ${H/2+h(n.ped)/2}${dn} Z" fill="url(#camg)"/></svg><div class="cn">${R.map(([l,v],i)=>`<div><b class="num">${v==null?'0':v}</b><span>${l}</span><em class="num">${Math.round((v||0)/P*100)}%</em></div>`).join('')}</div></div>`}
const naFila=d=>{const t=T(d.tpl),g=SG(d.seg),x=d.at?mkLocal(d.at):null,ed=can('editar');return `<article class="fl st-${d.st}" id="ds-${d.id}"><div class="fdia">${d.st==='agendado'?`<span>${WD[x.getDay()].slice(0,3)}</span><b class="num">${x.getDate()}</b>`:d.st==='enviando'?ic('send'):ic('pencil')}</div><div class="ft"><h3>${esc(d.nm)}</h3>${d.st==='enviando'?`<div class="ds-prog"><i id="dsp-${d.id}" style="width:${d.pg||0}%"></i></div><span id="dsl-${d.id}" class="num">${Math.round((d.pg||0)/100*d.n.pub)} de ${d.n.pub}</span>`:`<p>${d.st==='agendado'?`Sai ${/^\d/.test(d.hr||'')?'às '+d.hr:'no melhor horário'}`:'Falta escolher quando'} · ${d.n.pub} pessoas</p>`}<span class="gr2" aria-hidden="true">${gente(d.n.pub)}</span></div><div class="fa2">${ed?d.st==='agendado'?`<button class="btn s sm" data-act="ds-edit" data-id="${d.id}">${ic('pencil','s')}Editar</button><button class="btn g sm" data-act="ds-cancel" data-id="${d.id}">Cancelar envio</button>`:d.st==='rasc'?`<button class="btn s sm" data-act="ds-edit" data-id="${d.id}">Continuar${ic('chevron-right','s')}</button>`:'':''}</div></article>`};
/* público desenhado: cada ponto vale 10 pessoas */
const gente=n=>[...Array(Math.max(1,Math.min(70,Math.round(n/10))))].map(()=>'<i></i>').join('');
function dsDetail(d){const t=T(d.tpl),g=SG(d.seg),n=d.n,fl=(d.fail||[]).reduce((a,b)=>a+b[1],0);
 return `<div class="spread" style="margin-bottom:14px"><button class="btn g sm" data-act="ds-close">${ic('chevron-left','s')}Voltar para os disparos</button><span class="muted small">Enviado ${fData(d.at)}</span></div>
 <div class="wa-ed"><div><section class="wa-blk ds-h"><h2>${esc(d.nm)}</h2><span class="help">${esc(g[1])} · modelo ${esc(t?t.nm:'')}</span>${fun(n)}</section>
 <section class="wa-blk"><h3>${ic('triangle-alert','s')}${fl} não chegaram</h3><span class="help">Ninguém foi cobrado por estas.</span><div class="ds-fail">${(d.fail||[]).map(([l,v])=>`<div>${esc(l)}<span class="num">${v}</span></div>`).join('')}</div></section>
 <section class="wa-blk"><h3>${ic('message-circle','s')}Quem respondeu fala com ${esc(d.ag)}</h3><span class="help">As respostas viram conversas normais em Conversas, e o ${esc(d.ag)} segue o atendimento.</span>
  <div class="wa-acts"><a class="btn s sm" href="#conversas">${ic('message-circle','s')}Abrir as ${n.resp} conversas</a><button class="btn g sm" data-act="ds-again" data-id="${d.id}">${ic('repeat','s')}Mandar de novo para quem não leu (${n.ent-n.lid})</button></div></section></div>
 <div class="side">${fone(t?bubble(t):'')}</div></div>`}
function wizView(){const s=S(),w=s.wiz,t=T(w.tpl),g=SG(w.seg),ok=s.tpl.filter(x=>x.st==='aprovado');const ST=[['Modelo',!!w.tpl],['Quem recebe',!!w.seg],['Quando',!!w.when],['Revisar',0]];
 const reach=w.only||g[3]-g[4];const cost=t&&t.cat==='marketing'?reach:Math.ceil(reach*.4);
 let body='';
 if(w.step===0)body=`<h3 class="sec-title" style="margin-top:0">Qual mensagem vai sair</h3><p class="muted" style="margin:0 0 14px;font-size:13px;line-height:1.4">Só aparecem modelos já aprovados pela Meta.</p><div class="ds-pick" role="group" aria-label="Modelo">${ok.map(x=>`<button type="button" aria-pressed="${w.tpl===x.id}" data-act="ds-set" data-k="tpl" data-v="${x.id}"><b>${esc(x.nm)}</b><span class="mi">${bubble(x,1)}</span></button>`).join('')}</div>
  <div class="field" style="margin-top:14px"><label for="ds-nm">Nome do disparo</label><input class="inp" id="ds-nm" value="${esc(w.nm)}" placeholder="ex.: Kit festa de janeiro" data-act-input="ds-nm"></div>`;
 if(w.step===1)body=`<h3 class="sec-title" style="margin-top:0">Quem recebe</h3><p class="muted" style="margin:0 0 14px;font-size:13px;line-height:1.4">Os grupos vêm do CRM. Quem pediu para não receber ofertas fica de fora sozinho.</p><div class="ds-seg" role="radiogroup" aria-label="Quem recebe">${SEGS.map(([k,l,d,n])=>`<label><input type="radio" name="ds-seg" value="${k}" ${w.seg===k?'checked':''} data-act-change="ds-seg"><span class="tx"><b>${l}</b><span>${d}</span><span class="gr2" aria-hidden="true">${gente(n)}</span></span><span class="ct num">${n}</span></label>`).join('')}</div>`;
 if(w.step===2)body=`<h3 class="sec-title" style="margin:0 0 14px">Quando sai</h3><div class="ds-seg" role="radiogroup" aria-label="Quando">${[['agora','Agora','Começa assim que você confirmar'],['agendar','Escolher dia e hora','Sai sozinho no horário marcado'],['melhor','No melhor horário de cada cliente','O IAgente usa a hora em que cada um costuma responder, entre 9h e 20h']].map(([k,l,d])=>`<label><input type="radio" name="ds-when" value="${k}" ${w.when===k?'checked':''} data-act-change="ds-when"><span class="tx"><b>${l}</b><span>${d}</span></span></label>`).join('')}</div>
  ${w.when==='agendar'?`<div class="wa-pills" style="margin-top:12px" role="group" aria-label="Dia">${biz(4).map(dd=>`<button type="button" class="chip" aria-pressed="${w.dd===dd}" data-act="ds-set" data-k="dd" data-v="${dd}">${ic('calendar-days','s')}${WD[PD(dd).getDay()].slice(0,3)}, ${fData(plusDays(dd)).slice(0,5)}</button>`).join('')}</div><div class="wa-pills" style="margin-top:8px" role="group" aria-label="Hora">${['09:00','11:00','15:00','18:00'].map(h=>`<button type="button" class="chip" aria-pressed="${w.hr===h}" data-act="ds-set" data-k="hr" data-v="${h}">${ic('clock','s')}${h}</button>`).join('')}</div>`:''}
  <div class="mk-uses" style="margin-top:14px">${ic('moon','s')}<span>Nada sai entre 21h e 8h. Se cair nesse horário, o envio espera até as 8h.</span></div>`;
 if(w.step===3)body=`<h3 class="sec-title" style="margin:0 0 14px">Confira antes de enviar</h3><dl class="kv"><dt>Disparo</dt><dd>${esc(w.nm||'Sem nome')}</dd><dt>Modelo</dt><dd>${esc(t?t.nm:'')}</dd><dt>Quem recebe</dt><dd>${w.only?`Quem recebeu e não leu (${reach} pessoas)`:`${esc(g[1])} (${reach} pessoas)`}</dd><dt>Quando</dt><dd>${w.when==='agora'?'Agora':w.when==='melhor'?'No melhor horário de cada cliente':`${WD[PD(w.dd||biz(1)[0]).getDay()]}, ${fData(plusDays(w.dd||biz(1)[0]))} às ${w.hr||'09:00'}`}</dd><dt>Quem responde</dt><dd>${esc(O().agents[0]?O().agents[0].name:'IAgente')} segue as conversas</dd><dt>Custo estimado</dt><dd>${cost} créditos</dd></dl>
  <div class="mk-uses" style="margin-top:14px">${ic('shield-check','s')}<span>Depois de enviado não dá para apagar do celular das pessoas. Um envio agendado pode ser cancelado até sair.</span></div>`;
 const can2=[!!w.tpl,!!w.seg,!!w.when&&(w.when!=='agendar'||(w.dd&&w.hr)),1][w.step];
 return `<div class="spread" style="margin-bottom:14px"><button class="btn g sm" data-act="ds-x">${ic('chevron-left','s')}Voltar para os disparos</button><span class="muted small">Passo ${w.step+1} de 4</span></div>
 <div class="ds-wiz"><nav class="ds-steps" aria-label="Passos do disparo">${ST.map(([l,d],i)=>`<button type="button" ${i===w.step?'aria-current="step"':''} class="${d&&i!==w.step?'done':''}" data-act="ds-step" data-v="${i}" ${i>w.step&&!ST.slice(0,i).every(x=>x[1])?'disabled':''}><span class="n">${d&&i!==w.step?ic('check','s'):i+1}</span><span class="lb">${l}</span></button>`).join('')}</nav>
 <div><section class="wa-blk">${body}<div class="ds-nav">${w.step?`<button class="btn g" data-act="ds-step" data-v="${w.step-1}">${ic('chevron-left','s')}Voltar</button>`:'<span></span>'}${w.step<3?`<button class="btn p" data-act="ds-step" data-v="${w.step+1}" ${can2?'':'disabled'}>Continuar${ic('chevron-right','s')}</button>`:`<button class="btn p" data-act="ds-go">${ic(w.when==='agora'?'send':'calendar-clock','s')}${w.when==='agora'?`Enviar para ${reach} pessoas`:'Agendar o disparo'}</button>`}</div></section></div>
 <div class="side">${fone(t?bubble(t):'<p class="fo-v">Escolha um modelo para ver como chega.</p>')}
 <div class="ds-reach"><span class="muted small">Vai chegar para</span><div class="big num">${w.seg?reach:'<span style="font-size:15px;font-weight:500;color:var(--t2)">Escolha quem recebe</span>'}</div><div class="ln"><span>No grupo</span><b class="num">${w.seg?g[3]:'0'}</b></div><div class="ln"><span>Pediram para não receber</span><b class="num">${w.seg?g[4]:'0'}</b></div><div class="ln"><span>Custo estimado</span><b>${w.seg&&t?cost+' créditos':'0 créditos'}</b></div></div></div></div>`}
function heroiD(){const s=S(),E=s.disp.filter(d=>d.st==='enviado'),d=E.find(x=>x.id===s.ver)||E[0];if(!d)return '';const t=T(d.tpl),g=SG(d.seg),fl=(d.fail||[]).reduce((a,b)=>a+b[1],0),nl=d.n.ent-d.n.lid;return `<section class="mq ds-h" id="ds-h" aria-label="Último disparo"><div class="dh-t"><div><h2>${esc(d.nm)}</h2><p>${off0(d.at)} · ${esc(g[1])}</p></div>${E.length>1?`<div class="mk-seg" role="group" aria-label="Escolher o disparo">${E.slice(0,3).map(x=>`<button data-act="ds-ver" data-id="${x.id}" aria-pressed="${x===d}">${fData(x.at).slice(0,5)}</button>`).join('')}</div>`:''}</div>${fun(d.n)}<div class="dh-a">${can('editar')?`<button class="btn s" data-act="ds-again" data-id="${d.id}">${ic('repeat','s')}Mandar de novo para ${nl} que não leram</button>`:''}<a class="btn g" href="#conversas">${ic('message-circle','s')}Abrir as ${d.n.resp} conversas</a><button class="btn g" data-act="ds-open" data-id="${d.id}">${fl} não receberam${ic('chevron-right','s')}</button></div></section>`}
const off0=x=>{const a=mkLocal(x);a.setHours(0,0,0,0);const b=mkLocal(new Date());b.setHours(0,0,0,0);const n=Math.round((b-a)/864e5);return n===0?'Saiu hoje':n===1?'Saiu ontem':`Saiu há ${n} dias`};
function disparos(){const s=S();if(s.wiz)return wizView();const op=s.disp.find(d=>d.id===s.open);if(op)return dsDetail(op);
 if(!s.disp.length)return mkVazio('Fale com todo mundo de uma vez','Escolha uma mensagem aprovada, diga quem recebe e quando sai. Quem responde vira conversa com o IAgente.',`${can('editar')?`<button class="btn p" data-act="ds-new">${ic('plus','s')}Criar disparo</button>`:lockBtn('Criar disparo',LOCK_EDIT,'p')}`,'zap');
 const F=s.disp.filter(d=>d.st!=='enviado').sort((a,b)=>({enviando:0,agendado:1,rasc:2}[a.st]-{enviando:0,agendado:1,rasc:2}[b.st]));
 const E=s.disp.find(d=>d.id===s.ver&&d.st==='enviado')||s.disp.find(d=>d.st==='enviado'),t=E&&T(E.tpl);
 return `<div class="mk-dsp ${E?'':'mk-so'}">${heroiD()}${t?`<div class="ds-f" id="ds-f">${fone(bubble(t))}</div>`:''}<section class="ds-q" aria-label="A seguir"><h3>A seguir</h3>${F.length?`<div class="fls">${F.map(naFila).join('')}</div>`:'<p class="muted">Nada marcado. Crie o próximo quando quiser.</p>'}</section></div>`}
mkACTS.disparos=()=>S().disp.length&&!S().wiz?(can('editar')?`<button class="btn p" data-act="ds-new">${ic('plus','s')}Novo disparo</button>`:lockBtn('Novo disparo',LOCK_EDIT,'p')):'';

window.mkModelos=modelos;window.mkDisparos=disparos;

/* ---------- ações ---------- */
const blank=()=>({id:null,nm:'',k:'',cat:'utilidade',st:'rasc',lg:'Português (Brasil)',hd:{t:'nenhum'},tx:'',ft:'',bts:[],use:'',env:0,lid:0});
const live=()=>{const s=S(),t=s.ed;if(!t)return;const p=document.getElementById('wa-prev');if(p)p.innerHTML=bubble(t);const c=document.getElementById('wa-chk'),cs=checks(t),ok=cs.every(x=>x[0]);if(c)c.innerHTML=`<h4>${ok?'Pronto para a Meta':'Antes de mandar para a Meta'}</h4><ul>${cs.map(([g,l])=>`<li class="${g?'ok':'no'}">${ic(g?'circle-check':'circle-x','s')}${l}</li>`).join('')}</ul>`;const b=document.getElementById('wa-sendb');if(b)b.disabled=!ok};
const keepY=fn=>{const c=document.querySelector('.content'),y=c?c.scrollTop:0,wy=scrollY;fn();requestAnimationFrame(()=>{const c2=document.querySelector('.content');if(c2)c2.scrollTop=y;scrollTo(0,wy)})};
const R=()=>keepY(render);
const top=()=>{render();requestAnimationFrame(()=>{const c=document.querySelector('.content');if(c)c.scrollTop=0;scrollTo(0,0)})};
Object.assign(INPUTS,{
 'wa-in'(el){const t=S().ed;if(!t)return;const k=el.dataset.k;if(k==='hv')t.hd.v=el.value;else t[k]=el.value;live()},
 'wa-bt'(el){const t=S().ed;t.bts[+el.dataset.i][1]=el.value;live()},
 'ds-nm'(el){S().wiz.nm=el.value}
});
Object.assign(CHANGES,{
 'ds-seg'(el){const w=S().wiz;w.seg=el.value;delete w.only;R()},
 'ds-when'(el){const w=S().wiz;w.when=el.value;if(w.when==='agendar'){w.dd=w.dd||biz(1)[0];w.hr=w.hr||'09:00'}R()}
});
Object.assign(A,{
 'wa-tf'(el){S().tf=el.dataset.v;S().sel=null;R();requestAnimationFrame(()=>{const c=document.querySelector('.wa-fil [aria-pressed=true]'),f=document.querySelector('.wa-fil');if(c&&f)f.scrollLeft=Math.max(0,c.offsetLeft-f.offsetLeft-12)})},
 'wa-sel'(el){const s=S(),t=T(el.dataset.id);s.sel=t.id;if(innerWidth<768){openDrawer({k:'wa-v',id:t.id});return}document.querySelectorAll('.wl').forEach(b=>b.setAttribute('aria-pressed',b===el));mkUp('#wa-m',foneT(t));mkUp('#wa-r',ladoT(t));const b=document.querySelector('#wa-m .wa-bub');if(b&&!mkRM())b.animate([{opacity:0,transform:'translateY(14px) scale(.96)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.25,1)'})},
 'wa-toca'(el){const c=el.closest('.fo-c'),t=cur(listaT()),b=t.bts[+el.dataset.i][1],nao=/n[ãa]o|agora|problema|mudar/i.test(b),ag=(O().agents[0]||{name:'IAgente'}).name;c.querySelectorAll('.fo-h,.fo-r').forEach(e=>e.remove());const add=(cls,h,d)=>setTimeout(()=>{if(!document.contains(c))return;const e=document.createElement('div');e.className='fo-r '+cls;e.innerHTML=h;c.appendChild(e);if(!mkRM())e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:240});c.scrollTo({top:c.scrollHeight,behavior:mkRM()?'auto':'smooth'})},d);add('eu',esc(b),0);add('ele',`<small>${esc(ag)}</small>${nao?(/problema/i.test(b)?'Poxa, sinto muito! Me conta o que aconteceu?':/mudar/i.test(b)?'Claro! Qual horário fica melhor para você?':'Tudo bem, Juliana! Quando quiser, é só chamar.'):'Combinado, Juliana! Já cuido disso para você.'}`,mkRM()?0:900)},
 'ds-ver'(el){const s=S();s.ver=el.dataset.id;const d=s.disp.find(x=>x.id===s.ver);mkSwap('#ds-h',heroiD());mkUp('#ds-f',fone(bubble(T(d.tpl))));const b=document.querySelector(`[data-act=ds-ver][data-id="${s.ver}"]`);b&&b.focus({preventScroll:true})},
 'wa-new'(){S().ed=blank();top();focusSoon('#wa-nm')},
 'wa-edit'(el){const t=T(el.dataset.id);S().ed=JSON.parse(JSON.stringify(t));top()},
 'wa-edx'(){S().ed=null;top()},
 'wa-cat'(el){const t=S().ed;t.cat=el.dataset.v;if(t.cat==='autenticacao'){t.hd={t:'nenhum'};t.bts=t.bts.filter(b=>b[0]==='resp')}if(t.cat==='marketing'&&!t.ft)t.ft='Responda SAIR para não receber ofertas.';R()},
 'wa-set'(el){S().ed[el.dataset.k]=el.dataset.v;R()},
 'wa-hd'(el){const t=S().ed;t.hd={t:el.dataset.v,v:el.dataset.v==='imagem'?'Foto do produto':el.dataset.v==='documento'?'cardapio.pdf':''};R()},
 'wa-var'(el){const t=S().ed,ta=document.getElementById('wa-tx'),v=`{{${el.dataset.v}}}`;if(ta){const a=ta.selectionStart??ta.value.length,b=ta.selectionEnd??a;ta.value=ta.value.slice(0,a)+v+ta.value.slice(b);t.tx=ta.value;ta.focus();ta.selectionStart=ta.selectionEnd=a+v.length}else t.tx+=v;live()},
 'wa-bta'(el){const t=S().ed;t.bts.push([el.dataset.v,el.dataset.v==='link'?'Ver o cardápio':el.dataset.v==='tel'?'Ligar para a loja':'Quero sim']);R()},
 'wa-btx'(el){const t=S().ed,i=+el.dataset.i,b=t.bts[i];t.bts.splice(i,1);R();toast('Botão tirado',()=>{t.bts.splice(i,0,b);R()})},
 'wa-send'(){const s=S(),t=s.ed;t.k=t.k||t.nm.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,40);t.st='analise';delete t.why;
  if(t.id){const i=s.tpl.findIndex(x=>x.id===t.id);s.tpl[i]=t}else{t.id='t'+Date.now();s.tpl.unshift(t)}s.ed=null;s.tf='todos';s.sel=t.id;top();toast(`"${t.nm}" foi para a Meta revisar`);
  const id=t.id;setTimeout(()=>{const x=T(id);if(!x||x.st!=='analise')return;x.st='aprovado';if(location.hash.startsWith('#marketing-modelos'))R();toast(`A Meta aprovou "${x.nm}". Já dá para usar.`)},3000)},
 'wa-fix'(el){const t=T(el.dataset.id),old=JSON.parse(JSON.stringify(t));t.tx='Oi, {{nome}}! Nesta semana, tudo da loja está com 10% de desconto. Quer que eu separe seu pedido?';t.ft='Responda SAIR para não receber ofertas.';t.bts=[['resp','Quero ver'],['resp','Agora não']];t.st='analise';delete t.why;R();
  toast('A Iara reescreveu o texto e mandou de novo para a Meta',()=>{Object.assign(t,old);R()});const id=t.id;setTimeout(()=>{const x=T(id);if(x&&x.st==='analise'){x.st='aprovado';if(location.hash.startsWith('#marketing-modelos'))R();toast(`A Meta aprovou "${x.nm}".`)}},3200)},
 'wa-dup'(el){const s=S(),t=T(el.dataset.id),c=JSON.parse(JSON.stringify(t));c.id='t'+Date.now();c.nm=t.nm+' (cópia)';c.k='';c.st='rasc';c.env=0;c.lid=0;c.use='';delete c.why;s.ed=c;top();toast('Cópia aberta para editar')},
 'wa-del'(el){const s=S(),i=s.tpl.findIndex(x=>x.id===el.dataset.id),t=s.tpl[i];s.tpl.splice(i,1);R();toast(`Modelo "${t.nm}" excluído`,()=>{s.tpl.splice(i,0,t);R()})},
 'wa-iara'(){openIara('Escreva um modelo de WhatsApp para lembrar o cliente da retirada do pedido, no nosso tom de voz',{page:'Marketing'})},
 'ds-new'(el){const s=S();s.open=null;const t0=el.dataset.tpl?T(el.dataset.tpl):null;s.wiz={step:t0?1:0,tpl:t0?t0.id:'',seg:'',when:'',nm:t0?t0.nm+' de janeiro':''};if(!location.hash.startsWith('#marketing-disparos')){location.hash='#marketing-disparos';return}top()},
 'ds-edit'(el){const s=S(),d=s.disp.find(x=>x.id===el.dataset.id);s.wiz={id:d.id,step:d.st==='rasc'?2:3,tpl:d.tpl,seg:d.seg,when:d.st==='agendado'?'agendar':'',dd:biz(1)[0],hr:d.hr||'09:00',nm:d.nm};top()},
 'ds-x'(){S().wiz=null;top()},
 'ds-step'(el){S().wiz.step=+el.dataset.v;R()},
 'ds-set'(el){const w=S().wiz,k=el.dataset.k;w[k]=k==='dd'?+el.dataset.v:el.dataset.v;if(k==='tpl'&&!w.nm){const t=T(w.tpl);w.nm=t?t.nm+' de janeiro':''}R()},
 'ds-go'(){const s=S(),w=s.wiz,g=SG(w.seg),reach=w.only||g[3]-g[4];let d=w.id?s.disp.find(x=>x.id===w.id):null;if(!d){d={id:'d'+Date.now(),ag:(O().agents[0]||{}).name||'IAgente'};s.disp.unshift(d)}
  Object.assign(d,{nm:w.nm||T(w.tpl).nm,tpl:w.tpl,seg:w.seg,n:{pub:reach},fail:[]});s.wiz=null;
  if(w.when==='agora'){d.st='enviando';d.pg=0;top();toast(`Disparo "${d.nm}" começou`);const id=d.id;const tick=()=>{const x=s.disp.find(y=>y.id===id);if(!x||x.st!=='enviando')return;x.pg=Math.min(100,x.pg+12);const b=document.getElementById('dsp-'+id),l=document.getElementById('dsl-'+id);if(b)b.style.width=x.pg+'%';if(l)l.textContent=`${Math.round(x.pg/100*reach)} de ${reach}`;
    if(x.pg>=100){const f=Math.round(reach*.05);x.st='enviado';x.at=new Date();s.ver=x.id;x.n={pub:reach,env:reach,ent:reach-f,lid:Math.round((reach-f)*.7),resp:Math.round(reach*.12),ped:Math.round(reach*.04)};x.fail=[['Número sem WhatsApp',Math.ceil(f*.6)],['Bloqueou a empresa',Math.floor(f*.4)]];if(location.hash.startsWith('#marketing-disparos'))R();toast(`"${x.nm}" chegou para ${x.n.ent} pessoas`)}else setTimeout(tick,350)};setTimeout(tick,400)}
  else{d.st='agendado';d.at=w.when==='melhor'?plusDays(biz(1)[0]):plusDays(w.dd||biz(1)[0]);d.hr=w.when==='melhor'?'melhor horário':w.hr;top();toast(`Disparo "${d.nm}" agendado`,()=>{d.st='rasc';R()})}},
 'ds-cancel'(el){const d=S().disp.find(x=>x.id===el.dataset.id);d.st='rasc';R();toast(`Envio de "${d.nm}" cancelado. Ficou como rascunho.`,()=>{d.st='agendado';R()})},
 'ds-open'(el){const s=S();s.wiz=null;s.open=el.dataset.id;top()},
 'ds-close'(){S().open=null;top()},
 'ds-again'(el){const s=S(),d=s.disp.find(x=>x.id===el.dataset.id);s.open=null;s.wiz={step:3,tpl:d.tpl,seg:d.seg,when:'agora',nm:d.nm+' (quem não leu)',only:d.n.ent-d.n.lid};top();toast('Disparo novo aberto só para quem não leu')}
});
['wa-fix','wa-edit','wa-dup','wa-del','ds-new'].forEach(k=>{const f=A[k];A[k]=function(el){if(st.drawer&&st.drawer.k==='wa-v')st.drawer=null;return f.call(A,el)}});
SEARCH.push(()=>[['marketing-modelos','Marketing: Modelos de WhatsApp','message-square-text','Marketing'],['marketing-disparos','Marketing: Disparos','send','Marketing']]);
})();
