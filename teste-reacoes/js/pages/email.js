/* Editor de e-mail: um só para o OS inteiro. A porta principal é a automação da tabela (js/pages/automacoes.js).
   O e-mail é a tela: tudo se escreve nele mesmo, e o painel ao lado mostra só o que vale para o que foi tocado.
   Nada aqui chama render() ao editar: só o pedaço que mudou é trocado, então nada pisca e a rolagem não se mexe.
   Dados fictícios. Nenhum e-mail sai de verdade. */
(function(){
Object.assign(ICONS,{
 bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',
 italic:'<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>',
 'align-left':'<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>',
 'align-center':'<path d="M21 5H3"/><path d="M17 12H7"/><path d="M19 19H5"/>',
 'align-right':'<path d="M21 5H3"/><path d="M21 12H9"/><path d="M21 19H7"/>',
 braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
 'em-btn':'<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M9 12h6"/>',
 'em-esp':'<path d="M4 4h16"/><path d="M4 20h16"/><path d="M12 8v8"/><path d="m9 10 3-3 3 3"/><path d="m9 14 3 3 3-3"/>'
});
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=()=>matchMedia('(max-width:767px)').matches;
const uid=()=>'k'+Math.random().toString(36).slice(2,8);
const S=()=>st.em;
const BR=()=>window.mkB?mkB():MK_BRANDS.sabor;
const rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,(n>>8)&255,n&255]};
const mix=(a,b,p)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v*(1-p)+y[i]*p).toString(16).padStart(2,'0')).join('')};
const ct=(a,b)=>mkContrast(a,b);
const inkOn=h=>ct('#FFFFFF',h)>=4.5?'#FFFFFF':ct('#1C1C1C',h)>=ct('#FFFFFF',h)?'#1C1C1C':'#FFFFFF';
/* clareia ou escurece até a cor ser lida sobre o fundo */
const legi=(c,bg,min)=>{let x=c,k=0;const to=ct('#FFFFFF',bg)>ct('#000000',bg)?'#FFFFFF':'#000000';while(ct(x,bg)<min&&k<14){x=mix(x,to,.14);k++}return x};

/* ---------- letras que existem em toda caixa de entrada ---------- */
const FT={
 inter:['Moderna','"InterVariable",Inter,Arial,sans-serif'],
 georgia:['Clássica','Georgia,"Times New Roman",serif'],
 treb:['Amigável','"Trebuchet MS","Segoe UI",sans-serif'],
 arial:['Direta','Arial,Helvetica,sans-serif'],
 cour:['Máquina','"Courier New",Courier,monospace']};
const ff=k=>(FT[k]||FT.inter)[1];

/* ---------- cores: cinco combinações tiradas da marca ---------- */
const COMBO=()=>{const c=BR().cores.map(x=>x[1]);const d=ct(c[3]||'#1C1C1C','#FFFFFF')>=7?c[3]:'#1C1C1C';return [
 ['Clara',{bg:'#EFEFEF',card:'#FFFFFF',ink:'#1C1C1C',ac:c[0],ac2:c[1]}],
 ['Cor cheia',{bg:c[0],card:c[0],ink:inkOn(c[0]),ac:c[1],ac2:'#FFFFFF'}],
 ['Noite',{bg:'#0C0C0C',card:'#121212',ink:'#F5F5F5',ac:c[1],ac2:c[0]}],
 ['Segunda cor',{bg:c[2]||c[1],card:'#FFFFFF',ink:d,ac:c[2]||c[0],ac2:c[1]}],
 ['Acesa',{bg:c[1],card:c[1],ink:inkOn(c[1])==='#FFFFFF'?'#FFFFFF':d,ac:inkOn(c[1])==='#FFFFFF'?'#FFFFFF':d,ac2:'#FFFFFF'}]]};
/* ---------- estilos prontos: vestem o mesmo e-mail de outro jeito ---------- */
const EST={
 vitrine:['Vitrine',0,{ft:'inter',fb:'inter',tsz:38,tw:600,tls:-3.5,tlh:1.06,bsz:16,r:20,g:1,solto:1,btn:'pill',bs:'cheio',al:'left'}],
 editorial:['Revista',0,{ft:'georgia',fb:'georgia',tsz:42,tw:400,tls:-1.5,tlh:1.12,bsz:17,r:0,g:1.3,solto:0,btn:'reto',bs:'contorno',al:'center'}],
 cartaz:['Cartaz',1,{ft:'inter',fb:'inter',tsz:62,tw:800,tls:-5.5,tlh:.95,bsz:17,r:14,g:1,solto:0,btn:'suave',bs:'cheio',al:'left'}],
 noite:['Noite',2,{ft:'inter',fb:'inter',tsz:44,tw:500,tls:-4,tlh:1.05,bsz:16,r:28,g:1.15,solto:0,btn:'pill',bs:'cheio',al:'center'}],
 carta:['Carta',0,{ft:'arial',fb:'arial',tsz:24,tw:600,tls:-1,tlh:1.25,bsz:16,r:10,g:.75,solto:0,btn:'suave',bs:'link',al:'left'}]};
const theme=(e,cb)=>({est:e,cb:cb==null?EST[e][1]:cb,w:600,...clone(EST[e][2]),...COMBO()[cb==null?EST[e][1]:cb][1]});

/* ---------- fotos da marca ---------- */
const FOTOS=[['assados','Assados saindo do forno'],['c-festa','Mesa de festa posta'],['bolo','Bolo inteiro na mesa'],['festa','Festa com balões'],['vitrine','Vitrine da padaria'],['tortinhas','Tortinhas doces'],['biscoitos','Biscoitos na bandeja'],['pao','Pães frescos'],['cafe','Xícara de café'],['c-mesa','Mesa arrumada para convidados'],['c-presente','Presente embrulhado'],['cafe-equipe','Café da equipe']];
const alt=f=>(FOTOS.find(x=>x[0]===f)||[,''])[1];
/* fundo líquido: preto derretendo nas cores da marca. No e-mail real sai como imagem */
const LIQ=bs=>{const c=BR().cores.map(x=>x[1]);const m=(a,b,d)=>`radial-gradient(75% 90% at 88% 104%,${a} 0%,${hexA(a,.55)} 32%,transparent 66%),radial-gradient(60% 72% at 30% 112%,${b} 0%,${hexA(b,.4)} 38%,transparent 70%),radial-gradient(46% 46% at 64% 82%,${hexA(d,.75)} 0%,transparent 72%),${bs||'#0C0C0C'}`;
 return [m(c[1],c[0],c[0]),m(c[0],c[2]||c[1],c[1]),m(c[2]||c[0],c[1],c[2]||c[0]),m('#E8E8E8',c[0],c[1])]};

/* ---------- a tabela de onde vêm as variáveis ---------- */
const tab=()=>{const e=S();if(e&&e.tb)return e.tb;if(!e||!e.b)return null;const b=DBX.BS(e.b);return b?(b.tables.find(t=>t.id===e.t)||b.tables[0]):null};
const TYI={texto:'type',numero:'hash',valor:'dollar-sign',data:'calendar',sim:'toggle-left',email:'at-sign',tel:'phone',link:'link',opcao:'list'};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function fmtv(v,ty,c){v=String(v);if(ty==='valor')return /^R\$/.test(v)?v:'R$ '+v;if(ty==='data'){const m=/^(\d\d)\/(\d\d)\/(\d{4})$/.exec(v);return m&&c.f!=='curta'?`${+m[1]} de ${MES[+m[2]-1]}`:v}return c.pm?v.trim().split(/\s+/)[0]:v}
/* todo tipo de coluna vira valor, inclusive a de opções. Vazio usa a palavra reserva */
function val(n,row,E,t){t=t||tab();const i=t?t.cols.findIndex(c=>c[0]===n):-1;if(i<0)return {miss:1};const c=(E.va||{})[n]||{},v=row?row[i]:'';if(v===''||v==null)return c.fb?{t:c.fb,fb:1}:{empty:1};return {t:fmtv(v,t.cols[i][1],c)}}
const RX=/\{\{([^{}]+)\}\}/g;
const strip=h=>String(h||'').replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
/* o texto guardado vira HTML. ed=1: variável como etiqueta que dá para tocar; ed=0: como chega para a pessoa */
function fill(h,o){return String(h||'').replace(/(\s*,)?(\s*)\{\{([^{}]+)\}\}/g,(m,vg,sp,n)=>{n=n.trim();const x=val(n,o.row,o.E,o.t);if(!o.ed)return x.t!=null?(vg||'')+sp+esc(x.t):'';
 return (vg||'')+sp+chip(n,x)})}
const chipT=(n,x)=>x.miss?`${n}: não existe na tabela`:x.empty?`${n} vazio`:x.t;
const chip=(n,x)=>`<span class="emv${x.empty?' vz':''}${x.miss?' ms':''}${x.fb?' fb':''}" contenteditable="false" role="button" tabindex="0" data-v="${esc(n)}" aria-label="Variável ${esc(n)}: ${esc(chipT(n,x))}">${esc(chipT(n,x))}</span>`;

/* ---------- blocos ---------- */
const BK={
 logo:['Logo','sparkles'],capa:['Capa','image'],tit:['Título','type'],txt:['Texto','align-left'],btn:['Botão','em-btn'],
 img:['Foto','image'],duo:['Foto e texto','columns-2'],dados:['Dados da linha','table'],ass:['Assinatura do IAgente','contact'],
 div:['Linha','minus'],esp:['Espaço','em-esp'],rod:['Rodapé','layout-template']};
const novo=(k,t)=>({id:uid(),k,...({
 logo:{v:'cheio',s:120},capa:{m:'foto',ph:'assados',fx:50,fy:50,h:'media',over:1,veu:55,pos:'fim',t:'Escreva o título da capa',s:''},
 tit:{t:'Novo título'},txt:{t:'Escreva aqui.'},btn:{t:'Ver detalhes',to:''},img:{ph:'bolo',fx:50,fy:50,h:'media'},
 duo:{ph:'tortinhas',fx:50,fy:50,lado:'esq',t:'Título curto',s:'Uma frase ao lado da foto.'},
 dados:{cols:t?t.cols.filter(c=>!/^(email|tel)$/.test(c[1])).slice(1,5).map(c=>c[0]):[],est:'linhas'},
 ass:{foto:1,t:'Qualquer dúvida, é só responder este e-mail.'},div:{est:'fio'},esp:{h:32},
 rod:{t:'Sabor Mineiro · Rua do Exemplo, 100, Savassi, Belo Horizonte',sair:1}}[k])});

/* cor guardada pelo papel (texto, marca, segunda, apoio) acompanha a troca de estilo; cor própria fica */
const colr=(c,d)=>c?(c[0]==='#'?c:`var(--${c})`):d;
const csz=(z,cel)=>cel?Math.min(z,Math.round(19+z*.33)):z;
const AR={baixa:'3/1',media:'5/2',alta:'4/3',quad:'1/1'};
const RB={pill:'999px',suave:'10px',reto:'0px'};
function dark(th){if(ct(th.card,'#FFFFFF')>2.6)return th;const n={...th,bg:'#121212',card:th.solto?'#1E1E1E':'#121212',ink:'#F1F1F1'};n.ac=legi(th.ac,n.card,3);n.ac2=th.ac2;return n}
function vars(th,o){const T=o.dark?dark(th):th,card=T.solto?T.card:(T.bg===T.card?T.card:T.card),bg=T.solto?T.bg:card;const mut=legi(mix(T.ink,card,.34),card,4.6);
 return {'--w':(o.cel?375:th.w)+'px','--bg':bg,'--card':card,'--ink':T.ink,'--mut':mut,'--fio':mix(card,T.ink,.16),'--sup':mix(card,T.ink,.06),'--ac':T.ac,'--aci':inkOn(T.ac),'--act':legi(T.ac,card,4.5),'--ac2':T.ac2,'--ac2i':inkOn(T.ac2),
 '--r':T.r+'px','--ri':Math.min(T.r,20)*.7+'px','--g':T.g,'--px':(o.cel?22:40)+'px','--pc':(o.cel?22:40)+'px','--ft':ff(T.ft),'--fb':ff(T.fb),'--tsz':csz(T.tsz,o.cel)+'px','--tw':T.tw,'--tls':T.tls/100+'em','--tlh':T.tlh,'--bsz':T.bsz+'px','--rb':RB[T.btn],'--al':T.al,'--jc':{left:'flex-start',center:'center',right:'flex-end'}[T.al],'--sh':T.solto?1:0}}
const vstr=v=>Object.entries(v).map(([k,x])=>`${k}:${String(x).replace(/"/g,"'")}`).join(';');
const JC={left:'flex-start',center:'center',right:'flex-end'};
function txst(b,cel){let s='';if(b.al)s+=`--al:${b.al};--jc:${JC[b.al]};`;if(b.sz)s+=`font-size:${csz(b.sz,cel)}px;`;if(b.w)s+=`font-weight:${b.w};`;if(b.ff)s+=`font-family:${ff(b.ff).replace(/"/g,"'")};`;if(b.ls!=null)s+=`letter-spacing:${b.ls/100}em;`;if(b.lh)s+=`line-height:${b.lh};`;if(b.c)s+=`color:${colr(b.c)};`;return s}
const pad=b=>(b.pt!=null?`padding-top:${b.pt}px;`:'')+(b.pb!=null?`padding-bottom:${b.pb}px;`:'')+(b.fd?`background:${colr(b.fd)};`:'');
const src=b=>mkFoto(b.up||b.ph);
/* um campo de texto dentro do e-mail */
const fld=(b,f,cls,o,st0,tag)=>{tag=tag||'div';const h=fill(b[f],o);return `<${tag} class="${cls}"${o.ed?` contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="${esc(BK[b.k][0])}: escreva aqui" data-f="${f}" data-ph="${f==='s'?'Texto de apoio, se quiser':'Escreva aqui'}"`:''}${st0?` style="${st0}"`:''}>${h}</${tag}>`};
function inner(b,o){const th=o.th,cel=o.cel;
 switch(b.k){
 case 'logo':{const c=o.dark?dark(th).card:th.card;return `<div class="e-logo" style="${b.al?`--jc:${JC[b.al]}`:''}"><span style="width:${b.v==='simbolo'?Math.round(b.s*.45):b.s}px">${mkLogo(BR(),c,b.v)}</span></div>`}
 case 'capa':{const over=b.over,bgc=b.m==='cor'?(b.cor?colr(b.cor):'var(--ac)'):'';const tx=b.m==='cor'?(b.cor&&b.cor[0]==='#'?inkOn(b.cor):b.cor==='ac2'?'var(--ac2i)':'var(--aci)'):'#FFFFFF';
  const has=over&&(o.ed||strip(b.t)||strip(b.s));
  return `<div class="e-capa m-${b.m} p-${b.pos||'fim'}${b.dentro?' dentro':''}" style="--ar:${AR[b.h]};${b.al?`--al:${b.al};`:''}${bgc?`background:${bgc};`:''}${b.m==='liq'?`background:${LIQ(ct((o.dark?dark(th):th).card,'#FFFFFF')>13?'var(--card)':'')[b.liq||0]};`:''}">${b.m==='foto'?`<img src="${src(b)}" alt="${esc(b.alt||alt(b.ph))}" style="object-position:${b.fx}% ${b.fy}%" draggable="false" loading="lazy">${has?`<i class="veu" style="opacity:${b.veu/100}"></i>`:''}`:''}${has?`<div class="e-cx" style="color:${tx}">${fld(b,'t','e-tit',o,txst(b,cel))}${(o.ed||strip(b.s))?fld(b,'s','e-sub',o):''}</div>`:''}</div>`}
 case 'tit':return `<div class="pd" style="${pad(b)}">${fld(b,'t','e-tit',o,txst(b,cel))}</div>`;
 case 'txt':return `<div class="pd" style="${pad(b)}">${fld(b,'t','e-txt',o,txst(b,cel))}</div>`;
 case 'btn':{const s=b.bs||th.bs,c=b.c||'ac',ci=c==='ac'?'var(--aci)':c==='ac2'?'var(--ac2i)':c==='ink'?'var(--card)':inkOn(c);const cor=colr(c),lin=s==='cheio'?'':c==='ac'?'var(--act)':cor;
  return `<div class="pd e-bw" style="${b.al?`--jc:${JC[b.al]};`:''}${pad(b)}"><span class="e-btn s-${s}${b.full?' full':''}" style="${s==='cheio'?`background:${cor};color:${ci};`:`color:${lin};border-color:${s==='contorno'?'currentColor':'transparent'};`}${b.rb?`border-radius:${RB[b.rb]};`:''}${b.tam==='g'?'padding:19px 34px;font-size:18px;':''}">${fld(b,'t','e-bt',o,'','span')}</span></div>`}
 case 'img':return `<div class="pd" style="${b.sangra?'padding:0;':''}"><img class="e-img${b.sangra?' sg':''}" src="${src(b)}" alt="${esc(b.alt||alt(b.ph))}" style="aspect-ratio:${AR[b.h]};object-position:${b.fx}% ${b.fy}%" draggable="false" loading="lazy"></div>`;
 case 'duo':return `<div class="pd"><div class="e-duo ${b.lado}"><img src="${src(b)}" alt="${esc(b.alt||alt(b.ph))}" style="object-position:${b.fx}% ${b.fy}%" draggable="false" loading="lazy"><div>${fld(b,'t','e-tit pq',o,txst(b,cel))}${fld(b,'s','e-txt',o)}</div></div></div>`;
 case 'dados':{const L=b.cols.map(n=>{const x=val(n,o.row,o.E,o.t);return [n,x]}).filter(([,x])=>o.ed||x.t!=null);
  return `<div class="pd"><dl class="e-dl ${b.est}">${L.map(([n,x])=>`<div><dt>${esc(n)}</dt><dd>${o.ed?chip(n,x):esc(x.t)}</dd></div>`).join('')||(o.ed?'<div><dt>Escolha as colunas no painel</dt><dd></dd></div>':'')}</dl></div>`}
 case 'ass':{const a=AG(o.ag)||O().agents[0]||IARA;return `<div class="pd"><div class="e-ass" style="${b.al?`--al:${b.al};--jc:${JC[b.al]};`:''}">${b.foto&&a.photo?`<img src="${a.photo.replace('foto.webp','rosto.webp')}" alt="${esc(a.name)}" width="48" height="48" loading="lazy">`:''}<div><div class="nm">${esc(a.name)}<span>${esc(BR().nome)}</span></div>${fld(b,'t','e-mt',o)}</div></div></div>`}
 case 'div':return `<div class="pd"><div class="e-div ${b.est}"><i></i>${b.est==='pontos'?'<i></i><i></i>':''}</div></div>`;
 case 'esp':return `<div style="height:${b.h}px"></div>`;
 case 'rod':return `<div class="pd e-rod">${fld(b,'t','e-mt',o)}${b.sair?'<div class="sr2">Parar de receber estes e-mails</div>':''}</div>`}
 return ''}
const bloco=(b,o)=>`<div class="eb k-${b.k}${o.ed&&S()&&S().sel===b.id?' on':''}" data-id="${b.id}"${o.ed?` tabindex="-1"`:''}>${inner(b,o)}</div>`;
/* o e-mail inteiro. Serve de tela, de miniatura e de prévia */
function mail(E,o){o={...o,E,th:E.th};return `<div class="emx${o.cel?' cel':''}${E.th.solto?' solto':''}" style="${vstr(vars(E.th,o))}"><div class="emc">${E.b.map(b=>bloco(b,o)).join('')}</div></div>`}
const O0=x=>{const e=S();return {row:tab()?tab().rows[e.row]:null,t:tab(),ag:e.ag,...x}};

/* ---------- pontos de partida ---------- */
const TPL=[['confirma','Pedido confirmado','Para quem acabou de pedir'],['boas','Boas-vindas','Para quem chegou agora'],['convite','Convite','Data, lugar e um botão'],['falta','Está chegando','Lembrete antes do dia'],['aviso','Aviso para a equipe','Chega para vocês, não para o cliente'],['texto','Só texto','Como uma carta, sem enfeite'],
 ['proposta','Proposta','Pedido, valor e um botão para aprovar',1],['oi','Primeiro contato','Uma apresentação curta, com foto',1],['resposta','Resposta','O texto muda, o visual fica',1],['perg','Pergunta','O IAgente precisa de uma decisão',1],['falha','Falha','Algo parou e tem conserto',1],['resumo','Resumo da semana','O que cada IAgente fez',1]];
function tpl(k,t){const eqT=window.FM&&FM.soEq(t),has=n=>t&&t.cols.some(c=>c[0]===n),n1=t?(t.cols.find(c=>c[0]==='Nome')||t.cols.find(c=>c[1]==='texto')||t.cols[0])[0]:'Nome',nm=t?`, {{${n1}}}`:'',N=(kk,x)=>Object.assign(novo(kk,t),x),kit=has('Kit'),dt=has('Data da festa');
 const sg=N('ass'),rd=N('rod'),R={
 confirma:['vitrine',null,`Sua encomenda está confirmada${nm}`,'Já separamos a data na cozinha.',[N('logo'),N('capa',{ph:'bolo',h:'media',over:0,fy:28}),N('tit',{t:kit?`Sua festa está na nossa agenda${nm}`:`Recebemos seu pedido${nm}`}),N('txt',{t:kit&&dt?'Separamos o kit <b>{{Kit}}</b> para <b>{{Data da festa}}</b>. Na véspera, a gente avisa quando o forno ligar.':'Já estamos cuidando dele. Quando sair, você recebe outro aviso.'}),N('dados'),N('btn',{t:'Ver minha encomenda',to:'https://sabormineiro.exemplo/encomenda'}),sg,rd]],
 boas:['cartaz',null,`Que bom ter você aqui${nm}`,'Tem pão de queijo esperando.',[N('logo'),N('tit',{t:`Entra, o café tá passando${nm}`}),N('txt',{t:'A gente faz tudo no dia, do jeito que a avó fazia. Quando quiser encomendar, é só responder este e-mail.'}),N('btn',{t:'Ver o cardápio',to:'https://sabormineiro.exemplo/cardapio'}),N('img',{ph:'assados',h:'media',sangra:1}),rd]],
 convite:['editorial',3,'Um domingo de mesa cheia','Você está na lista.',[N('logo',{v:'simbolo'}),N('tit',{t:'Um domingo<br>de mesa cheia'}),N('txt',{t:`Oi${nm}. Vamos abrir a cozinha para mostrar as receitas de festa, com tudo para provar.`}),N('img',{ph:'c-mesa',h:'media'}),N('txt',{t:'<b>Domingo, 10h às 13h</b><br>Loja Savassi',al:'center'}),N('btn',{t:'Confirmar presença',to:'https://sabormineiro.exemplo/domingo'}),rd]],
 falta:['noite',null,dt?`Falta pouco para {{Data da festa}}${nm}`:`Está chegando${nm}`,'Confira os detalhes antes do dia.',[N('capa',{m:'liq',liq:0,h:'media',t:dt?'Falta pouco para {{Data da festa}}':'Está chegando o dia',s:'',al:'center',pos:'meio'}),N('txt',{t:`${t?`{{${n1}}}, dá`:'Dá'} uma olhada se está tudo certo. Se precisar mudar algo, ainda dá tempo.`}),N('dados',{est:'cartao'}),N('btn',{t:'Está tudo certo',to:'https://sabormineiro.exemplo/confirmar'}),sg]],
 aviso:['vitrine',3,eqT?FM.chegou(t):t?`Nova linha em ${'$T'}: {{${n1}}}`:'Nova linha na tabela','Veja os dados e responda a pessoa.',[N('logo',{v:'simbolo',s:100}),N('tit',{t:eqT?FM.chegou(t):t?`{{${n1}}} acabou de chegar`:'Chegou uma linha nova',sz:32}),N('txt',{t:eqT?`{{${n1}}}`:'Estes são os dados que a pessoa mandou.'}),N('dados',{cols:t?t.cols.filter(c=>c[1]!=='arquivo').slice(1,7).map(c=>c[0]):[]}),N('btn',{t:'Abrir a linha no OS',to:'https://os.exemplo/linha'}),N('ass',{t:'Aviso automático da tabela. Só a equipe recebe.'})]],
 proposta:['editorial',null,`Sua proposta está pronta${nm}`,'Pedido e valor, para você decidir com calma.',[N('logo'),N('tit',{t:`Sua proposta está pronta${nm}`}),N('txt',{t:'Montamos do jeito que você pediu. Se quiser mudar alguma coisa, é só responder.'}),N('dados',{est:'grande',cols:['Pedido','Valor'].filter(has)}),N('btn',{t:'Aprovar a proposta',to:'https://sabormineiro.exemplo/proposta'}),sg,rd]],
 oi:['cartaz',null,`Prazer${nm}`,'Pão de queijo quentinho, direto do forno.',[N('logo'),N('capa',{ph:'pao',h:'media',over:0}),N('tit',{t:`Prazer${nm}. A gente faz a sua festa.`,sz:48}),N('txt',{t:has('Pedido')?'Vi o seu pedido: <b>{{Pedido}}</b>. Posso mandar umas ideias e uma prova?':'Conte o que você precisa e mando umas ideias.'}),N('btn',{t:'Conversar no WhatsApp',to:'https://wa.exemplo/sabormineiro'}),rd]],
 resposta:['carta',null,'Re: {{Assunto}}','',[N('logo',{s:100}),N('txt',{t:'{{Resposta do IAgente}}'}),sg,N('rod',{sair:0})]],
 perg:['vitrine',null,'{{IAgente}} precisa de você','Responda por aqui mesmo, leva um minuto.',[N('logo',{v:'simbolo',s:100}),N('tit',{t:'{{Pergunta}}',sz:32}),N('txt',{t:'{{Contexto}}'}),N('btn',{t:'Aprovar',to:'https://os.exemplo/aprovar',full:1}),N('btn',{t:'Pedir mudança',to:'https://os.exemplo/mudar',full:1,bs:'contorno'}),N('ass',{t:'Se ninguém responder, nada é enviado.'})]],
 falha:['vitrine',null,'{{IAgente}} parou','Tem conserto, e leva um minuto.',[N('logo',{v:'simbolo',s:100}),N('tit',{t:'{{O que parou}}',sz:32}),N('txt',{t:'{{O que fazer}}'}),N('dados',{est:'cartao',cols:['Desde','Afeta'].filter(has)}),N('btn',{t:'Resolver agora',to:'https://os.exemplo/resolver'}),N('ass',{t:'Assim que voltar, continuo de onde parei.'})]],
 resumo:['cartaz',3,'A semana dos seus IAgentes','{{Conversas}} conversas e {{Vendas}} em vendas.',[N('logo'),N('tit',{t:'{{Conversas}} conversas na semana'}),N('txt',{t:'Quem mais ajudou foi <b>{{Destaque}}</b>. Aqui está o resto.'}),N('dados',{est:'grande',cols:['Vendas','Horas poupadas','Tarefas feitas','Para você'].filter(has)}),N('btn',{t:'Abrir o painel',to:'https://os.exemplo/painel'}),N('rod',{sair:1})]],
 texto:['carta',null,`Oi${nm}`,'',[N('txt',{t:`Oi${nm},`}),N('txt',{t:'Escreva aqui a sua mensagem.'}),N('txt',{t:`Um abraço,<br>${esc(BR().nome)}`})]]}[k];
 const E={v:1,subj:R[2].replace('$T',t?t.n:''),pre:R[3],th:theme(R[0],R[1]),va:{},b:R[4]};if(t&&t.cols.some(c=>c[0]==='Nome'))E.va.Nome={pm:1,fb:''};return E}

/* ---------- conferir antes de enviar ---------- */
function usadas(E){const s=new Set();const g=h=>String(h||'').replace(RX,(m,n)=>{s.add(n.trim())});g(E.subj);g(E.pre);E.b.forEach(b=>{g(b.t);g(b.s)});return s}
function checks(E,t,to){const L=[],s=strip(E.subj).trim();const mu=S()&&S().E===E&&S().must;if(mu&&![...usadas(E)].includes(mu))L.push(['e',`Falta o lugar de "${mu}". Toque num texto e traga essa variável`,'em-ck-th']);
 if(!s)L.push(['e','O assunto está vazio','em-ck-subj']);else if(s.replace(RX,'xxxxxxxx').length>60)L.push(['a','O assunto passa de 60 letras e pode aparecer cortado no celular','em-ck-subj']);
 usadas(E).forEach(n=>{const i=t?t.cols.findIndex(c=>c[0]===n):-1;if(i<0){L.push(['e',`A coluna "${n}" não existe nesta tabela`,'em-ck-var',n]);return}const vz=t.rows.filter(r=>!r[i]).length;if(vz&&!((E.va[n]||{}).fb))L.push(['a',`${n} está vazio em ${vz} de ${t.rows.length} linhas. Escolha uma palavra reserva`,'em-ck-var',n])});
 E.b.forEach(b=>{if(b.k==='btn'&&!(b.to||'').trim())L.push(['e',`O botão "${strip(b.t)}" ainda não leva a lugar nenhum`,'em-ck-b',b.id]);
  if((b.k==='img'||b.k==='duo'||(b.k==='capa'&&b.m==='foto'))&&b.up&&!b.alt)L.push(['a','Descreva a foto que você enviou, para quem não vê a imagem','em-ck-b',b.id]);
  if(/tit|txt/.test(b.k)&&b.c&&b.c[0]==='#'&&ct(b.c,b.fd&&b.fd[0]==='#'?b.fd:E.th.card)<(b.k==='tit'?3:4.5))L.push(['a',`A cor de "${strip(b.t).slice(0,24)}" some no fundo`,'em-ck-b',b.id])});
 if(ct(E.th.ink,E.th.card)<4.5)L.push(['a','O texto está difícil de ler sobre a cor do cartão','em-ck-th']);
 return L}

/* ============================== a tela ============================== */
const vtx=()=>{const x=S().tx;return x&&x.volta?`Voltar: ${esc(x.volta)}`:'Voltar para a automação'};
const chead=()=>{const e=S(),t=tab();if(e.tx&&e.tx.volta)return `${ic(e.tx.ic||'mail','s')}${esc(e.tx.volta)}`;return t?`${ic('zap','s')}Automação de ${esc(DBX.BS(e.b).sys?t.n:DBX.BS(e.b).n)}`:'E-mail'};
PAGES['email-editor']=()=>{const e=S();if(!e)return emptyState('mail','Nenhum e-mail aberto','Abra uma tabela em Base de dados, toque em Automatizar e escolha Enviar e-mail.','<a class="btn p" href="#dados">Ir para a Base de dados</a>');return e.E?tela():comeco()};
TITLES['email-editor']='Editor de e-mail';
/* escolher por onde começar: os e-mails de verdade, já com a marca e com uma linha da tabela */
function comeco(){const t=tab();return `<div class="em em-ini" id="em"><header class="em-top"><button class="btn g em-bk" data-act="em-sair" aria-label="${vtx()}">${ic('arrow-left','s')}<span>${chead()}</span></button></header>
 <div class="em-inib"><h1>Como esse e-mail começa?</h1><p>Já com a sua marca${S().tx&&S().tx.dados?` e ${esc(S().tx.dados)}`:t&&S().b?` e os dados de ${esc(DBX.BS(S().b).n)}`:''}. Depois você muda tudo.</p>
 <div class="em-tpls">${(S().tpls?S().tpls.map(k=>TPL.find(x=>x[0]===k)):TPL.filter(x=>!x[3])).map(([k,n,d])=>`<button class="em-tpl" data-act="em-tpl" data-k="${k}"><span class="em-mn" data-a11y-skip aria-hidden="true">${mail(tpl(k,t),{row:t&&t.rows[0],t,ag:S().ag})}</span><b>${n}</b><small>${d}</small></button>`).join('')}</div></div></div>`}
function tela(){const e=S();return `<div class="em ${e.ver?'ver':''}" id="em">
 <header class="em-top">
  <button class="btn g em-bk" data-act="em-sair" aria-label="${vtx()}">${ic('arrow-left','s')}<span>${chead()}</span></button>
  <div class="em-tc" role="group" aria-label="Como ver o e-mail">
   <div class="em-sg" role="group" aria-label="Aparelho">${[['desk','monitor','Computador'],['cel','smartphone','Celular']].map(([k,i,l])=>`<button data-act="em-dev" data-k="${k}" aria-pressed="${dev()===k}" aria-label="${l}" data-tip="${l}">${ic(i,'s')}</button>`).join('')}</div>
   <div class="em-sg" role="group" aria-label="Caixa de entrada">${[[0,'sun','Caixa de entrada clara'],[1,'moon','Caixa de entrada escura. Cada aplicativo escurece do seu jeito: esta é uma aproximação']].map(([k,i,l])=>`<button data-act="em-dk" data-k="${k}" aria-pressed="${!!e.dark===!!k}" aria-label="${l}" data-tip="${k?'Caixa escura (aproximada)':'Caixa clara'}">${ic(i,'s')}</button>`).join('')}</div>
   ${tab()&&!(e.tx&&e.tx.um)?`<button class="em-row" data-act="em-pop" data-k="row" aria-haspopup="menu" data-tip="Ver com os dados de outra linha">${rowBtn()}</button>`:''}
  </div>
  <div class="em-tr">
   <button class="iconbtn" data-act="em-undo" id="em-un" aria-label="Desfazer" data-tip="Desfazer · Ctrl Z" ${e.un.length?'':'disabled'}>${ic('undo-2')}</button>
   <button class="iconbtn" data-act="em-redo" id="em-re" aria-label="Refazer" data-tip="Refazer" ${e.re.length?'':'disabled'}>${ic('redo-2')}</button>
   <button class="em-ck" data-act="em-pop" data-k="ck" id="em-ck" aria-haspopup="dialog" aria-label="${ckT()}">${ckBtn()}</button>
   <button class="btn s em-ts" data-act="em-teste">${ic('send','s')}<span>Testar</span></button>
   <button class="btn p" data-act="em-ok"><span>${okT()}</span></button>
  </div></header>
 <div class="em-body"><section class="em-stage" id="em-stage" aria-label="E-mail">${palco()}</section>
 <aside class="em-side" id="em-side" aria-label="Ajustes">${lado()}</aside></div>
 <nav class="em-bar" id="em-bar" aria-label="Ferramentas">${barra()}</nav></div>`}
const okT=()=>{const x=S().tx&&S().tx.ok;return x?`${esc(x[0])}<span class="em-w">${esc(x[1]||'')}</span>`:'Usar<span class="em-w"> este e-mail</span>'};
const dev=()=>MOB()&&S().dev!=='desk'?'cel':S().dev||'desk';
const rowBtn=()=>{const e=S(),t=tab(),r=t.rows[e.row]||[],nm=r[0]||'Sem nome';return `${ic('eye','s')}<span><i>Vendo como </i><b>${esc(nm)}</b></span>${ic('chevron-down','s')}`};
const ckT=()=>{const e=S(),n=checks(e.E,tab(),e.to).length;return n?`Antes de enviar: ${n} ${n===1?'ajuste':'ajustes'}`:'Pronto para enviar'};
const ckBtn=()=>{const e=S(),L=checks(e.E,tab(),e.to);return L.length?`<span class="wn">${ic('triangle-alert','s')}</span><span>${L.length} ${L.length===1?'ajuste':'ajustes'}</span>`:`<span class="ok">${ic('circle-check','s')}</span><span>Pronto</span>`};
function palco(){const e=S(),d=dev(),o=O0({ed:!e.ver,cel:d==='cel',dark:e.dark,E:e.E}),a=AG(e.ag)||O().agents[0];const tr=tab()&&tab().rows[e.row];
 return `<div class="em-mail d-${d}${e.dark?' dk':''}" id="em-mail" data-a11y-skip>
 <div class="em-env"><div class="em-de">${a?`<img src="${a.photo.replace('foto.webp','rosto.webp')}" alt="" width="40" height="40">`:''}<div><b>${esc(a?a.name:'')}, da ${esc(BR().nome)}</b><span id="em-para">${paraT()}</span></div><time>agora</time></div>
  <div class="em-sj" id="em-sj" ${e.ver?'':`contenteditable="true" spellcheck="false" role="textbox" aria-label="Assunto" data-ph="Escreva o assunto" data-e="subj"`}>${fill(e.E.subj,o)}</div>
  <div class="em-pr" id="em-pr" ${e.ver?'':`contenteditable="true" spellcheck="false" role="textbox" aria-label="Frase que aparece depois do assunto na lista de e-mails" data-ph="Frase que aparece ao lado do assunto, na lista de e-mails" data-e="pre"`}>${fill(e.E.pre,o)}</div>${e.ver||!tab()?'':`<button class="em-vb" data-act="em-pop" data-k="var">${ic('braces','s')}Variável</button>`}</div>
 <div class="em-paper" id="em-paper">${mail(e.E,o)}</div>
 ${e.ver?'':`<button class="em-mais" data-act="em-add" data-i="end">${ic('plus','s')}Adicionar bloco</button>`}</div>${e.ver?'':`<div class="em-tb" id="em-tb" role="toolbar" aria-label="Ferramentas do bloco" hidden></div><button class="em-ins" id="em-in1" data-act="em-add" data-i="up" aria-label="Adicionar bloco acima" data-tip="Adicionar acima" hidden>${ic('plus','s')}</button><button class="em-ins" id="em-in2" data-act="em-add" data-i="dn" aria-label="Adicionar bloco abaixo" data-tip="Adicionar abaixo" hidden>${ic('plus','s')}</button>`}`}
function paraT(){const e=S(),t=tab();const m=/^\{\{(.+)\}\}$/.exec(e.to||'');if(!m)return `para ${esc(e.to||'escolha na automação')}`;const x=val(m[1],t&&t.rows[e.row],e.E,t);return x.t?`para ${esc(x.t)}`:`<em>${esc(m[1])} vazio: esta pessoa não recebe</em>`}
function barra(){const e=S(),b=cur();if(b&&!e.ver)return `<button data-act="em-sheet">${ic('sliders-horizontal')}Ajustar</button>${isT(b)&&tab()?`<button data-act="em-pop" data-k="var">${ic('braces')}Variável</button>`:''}<button data-act="em-mv" data-d="-1" ${idx()===0?'disabled':''}>${ic('arrow-up')}Subir</button><button data-act="em-mv" data-d="1" ${idx()===e.E.b.length-1?'disabled':''}>${ic('arrow-down')}Descer</button><button data-act="em-dup">${ic('copy')}Copiar</button><button data-act="em-rm">${ic('trash-2')}Tirar</button>`;
 return `<button data-act="em-add" data-i="end">${ic('plus')}Bloco</button><button data-act="em-sheet">${ic('palette')}Aparência</button><button data-act="em-ver" aria-pressed="${!!e.ver}">${ic(e.ver?'pencil':'eye')}${e.ver?'Editar':'Prévia'}</button><button data-act="em-teste">${ic('send')}Testar</button>`}

/* ---------- painel ao lado ---------- */
const cur=()=>S().E.b.find(b=>b.id===S().sel);const idx=()=>S().E.b.findIndex(b=>b.id===S().sel);
const H=(t,x)=>`<div class="em-f"><span class="em-l">${t}</span>${x}</div>`;
const seg=(sc,k,v,ops)=>`<div class="em-sg w" role="group">${ops.map(([x,l,i])=>`<button data-act="em-set" data-sc="${sc}" data-k="${k}" data-v="${x}" aria-pressed="${String(v)===String(x)}"${i?` aria-label="${l}" data-tip="${l}"`:''}>${i?(i[0]==='<'?i:ic(i,'s')):l}</button>`).join('')}</div>`;
const sl=(sc,k,l,v,a,z,s,u)=>`<div class="em-f sl"><label for="em-${sc}-${k}">${l}</label><output>${fmtN(v,k)}${u||''}</output><input type="range" id="em-${sc}-${k}" min="${a}" max="${z}" step="${s||1}" value="${v}" data-act-input="em-sl" data-sc="${sc}" data-k="${k}" data-u="${u||''}" style="--p:${(v-a)/(z-a)*100}%"></div>`;
const fmtN=(v,k)=>k==='g'?({0.6:'Junto',0.75:'Junto',1:'Normal',1.3:'Solto'}[v]||(v<.9?'Junto':v<1.2?'Normal':v<1.5?'Solto':'Bem solto')):String(v).replace('.',',');
const sw=(sc,k,l,v)=>`<button class="em-sw" role="switch" aria-checked="${!!v}" data-act="em-set" data-sc="${sc}" data-k="${k}" data-v="${v?'':'1'}"><span>${l}</span><i aria-hidden="true"></i></button>`;
function cores(sc,k,v,d){const th=S().E.th,mk=BR().cores;const R=[['ink','Cor do texto',th.ink],['ac','Cor principal',th.ac],['ac2','Segunda cor',th.ac2]];const own=v&&v[0]==='#';const ops=sc==='th'?[]:R;
 const hx=[...new Set([...mk.map(x=>x[1].toUpperCase()),'#1C1C1C'])].filter(h=>!ops.length||(own&&v.toUpperCase()===h)||!ops.some(o=>o[2].toUpperCase()===h));
 return `<div class="em-cs" role="group" data-a11y-skip>${ops.map(([x,l,h])=>`<button data-act="em-set" data-sc="${sc}" data-k="${k}" data-v="${x}" aria-pressed="${(v||d)===x}" aria-label="${l}, muda junto com o estilo" data-tip="${l}"><i style="background:${h}"></i></button>`).join('')}${ops.length?'<span class="sp"></span>':''}${hx.map(h=>`<button data-act="em-set" data-sc="${sc}" data-k="${k}" data-v="${h}" aria-pressed="${own&&v.toUpperCase()===h}" aria-label="${esc((mk.find(x=>x[1].toUpperCase()===h)||['Grafite'])[0])}" data-tip="${esc((mk.find(x=>x[1].toUpperCase()===h)||['Grafite'])[0])}"><i style="background:${h}"></i></button>`).join('')}<label class="own${own&&!hx.includes(v.toUpperCase())?' on':''}" data-tip="Outra cor"><input type="color" value="${own?v:th[k]&&th[k][0]==='#'?th[k]:th.ac}" data-act-input="em-cor" data-sc="${sc}" data-k="${k}" aria-label="Outra cor">${ic('plus','s')}</label></div>`}
const fontes=(sc,k,v)=>`<div class="em-ft" role="group">${Object.entries(FT).map(([x,[n,f]])=>`<button data-act="em-set" data-sc="${sc}" data-k="${k}" data-v="${x}" aria-pressed="${v===x}" data-tip="${n}"><b style="font-family:${f.replace(/"/g,"'")}">Ag</b><span class="sr">${n}</span></button>`).join('')}</div>`;
const Hf=(t,v,sc,k)=>`<div class="em-f"><span class="em-l dois">${t}<output>${(FT[v]||FT.inter)[0]}</output></span>${fontes(sc,k,v)}</div>`;
const fino=(k,h)=>`<details class="em-fi" ${S().fino&&S().fino[k]?'open':''} data-fino="${k}"><summary>${ic('sliders-horizontal','s')}Ajuste fino${ic('chevron-down','s')}</summary><div>${h}</div></details>`;
const alin=(sc,v)=>seg(sc,'al',v,[['left','À esquerda','align-left'],['center','No meio','align-center'],['right','À direita','align-right']]);
const fotos=b=>`<div class="em-fg" role="group" aria-label="Fotos da marca">${FOTOS.map(([f,a])=>`<button data-act="em-foto" data-v="${f}" aria-pressed="${!b.up&&b.ph===f}" aria-label="${a}"><img src="${mkFoto(f)}" alt="" loading="lazy"></button>`).join('')}<label class="up">${ic('upload','s')}<span>Enviar</span><input type="file" accept="image/*" data-act-change="em-up" class="sr"></label></div>`;
const foco=b=>H('O que não pode ser cortado',`<div class="em-fo" id="em-fo" tabindex="0" role="application" aria-label="Ponto que fica à vista. Arraste, ou use as setas" data-a11y-skip><img src="${src(b)}" alt="" draggable="false"><i style="left:${b.fx}%;top:${b.fy}%"></i></div>`);
const forma=b=>H('Formato',seg('b','h',b.h,[['baixa','Faixa'],['media','Média'],['alta','Alta'],['quad','Quadrada']]));
const link=b=>`<div class="em-f"><label class="em-l" for="em-to">Para onde leva</label><input class="inp ${b.to?'':'em-vz'}" id="em-to" value="${esc(b.to)}" placeholder="Cole um endereço" inputmode="url" data-act-input="em-to" autocomplete="off"><div class="em-qk">${[['Cardápio','https://sabormineiro.exemplo/cardapio'],['WhatsApp','https://wa.exemplo/sabormineiro'],['Responder o e-mail','mailto:']].map(([l,u])=>`<button data-act="em-tq" data-v="${u}" aria-pressed="${b.to===u}">${l}</button>`).join('')}</div></div>`;
function painel(b){const th=S().E.th;switch(b.k){
 case 'tit':return sl('b','sz','Tamanho',b.sz||th.tsz,20,80,1)+Hf('Letra',b.ff||th.ft,'b','ff')+H('Força',seg('b','w',b.w||th.tw,[[400,'Leve'],[500,'Média'],[600,'Forte'],[800,'Pesada']]))+H('Lugar',alin('b',b.al||th.al))+H('Cor',cores('b','c',b.c,'ink'))
  +fino('tit',sl('b','ls','Espaço entre letras',b.ls??th.tls,-8,10,.5)+sl('b','lh','Altura da linha',b.lh||th.tlh,.85,1.6,.01)+sl('b','pt','Respiro em cima',b.pt??Math.round(24*th.g),0,96,2)+sl('b','pb','Respiro embaixo',b.pb??Math.round(6*th.g),0,96,2)+H('Fundo atrás',cores('b','fd',b.fd,'')));
 case 'txt':return sl('b','sz','Tamanho',b.sz||th.bsz,13,24,1)+H('Lugar',alin('b',b.al||th.al))+H('Cor',cores('b','c',b.c,'ink'))
  +fino('txt',Hf('Letra',b.ff||th.fb,'b','ff')+sl('b','lh','Altura da linha',b.lh||1.55,1.1,2,.05)+sl('b','pt','Respiro em cima',b.pt??Math.round(10*th.g),0,96,2)+sl('b','pb','Respiro embaixo',b.pb??Math.round(10*th.g),0,96,2)+H('Fundo atrás',cores('b','fd',b.fd,'')));
 case 'btn':return link(b)+H('Estilo',seg('b','bs',b.bs||th.bs,[['cheio','Cheio'],['contorno','Contorno'],['link','Só texto']]))+H('Cantos',seg('b','rb',b.rb||th.btn,[['pill','Redondo'],['suave','Suave'],['reto','Reto']]))+H('Cor',cores('b','c',b.c,'ac'))+sw('b','full','De ponta a ponta',b.full)
  +fino('btn',H('Tamanho',seg('b','tam',b.tam||'m',[['m','Normal'],['g','Grande']]))+H('Lugar',alin('b',b.al||th.al))+sl('b','pt','Respiro em cima',b.pt??Math.round(14*th.g),0,96,2)+sl('b','pb','Respiro embaixo',b.pb??Math.round(22*th.g),0,96,2));
 case 'capa':return H('Fundo',seg('b','m',b.m,[['foto','Foto'],['liq','Líquido'],['cor','Cor']]))+(b.m==='foto'?fotos(b)+(b.up?altF(b):''):b.m==='liq'?`<div class="em-lq" role="group" data-a11y-skip>${LIQ().map((g,i)=>`<button data-act="em-set" data-sc="b" data-k="liq" data-v="${i}" aria-pressed="${(b.liq||0)==i}" aria-label="Fundo líquido ${i+1}" style="background:${g.replace(/"/g,"'")}"></button>`).join('')}</div>`:H('Cor',cores('b','cor',b.cor,'ac')))+forma(b)+(b.m==='foto'?foco(b):'')+sw('b','over','Título por cima',b.over)
  +fino('capa',(b.over?sl('b','sz','Tamanho do título',b.sz||th.tsz,20,80,1)+Hf('Letra do título',b.ff||th.ft,'b','ff')+H('Título fica',seg('b','pos',b.pos||'fim',[['topo','No alto'],['meio','No meio'],['fim','Embaixo']]))+H('Lugar',alin('b',b.al||th.al))+(b.m==='foto'?sl('b','veu','Escurecer a foto',b.veu,0,90,5,'%'):''):'')+sw('b','dentro','Deixar uma margem em volta',b.dentro));
 case 'img':return fotos(b)+(b.up?altF(b):'')+forma(b)+foco(b)+sw('b','sangra','De ponta a ponta',b.sangra);
 case 'duo':return fotos(b)+(b.up?altF(b):'')+H('A foto fica',seg('b','lado',b.lado,[['esq','À esquerda'],['dir','À direita']]))+foco(b)+fino('duo',sl('b','sz','Tamanho do título',b.sz||22,16,40,1));
 case 'dados':{const t=tab();return H('Colunas que aparecem',`<div class="em-cl">${(t?t.cols:[]).map(([n,ty])=>`<button role="checkbox" aria-checked="${b.cols.includes(n)}" data-act="em-col" data-v="${esc(n)}">${ic(TYI[ty],'s')}<span>${esc(n)}</span><i>${ic('check','s')}</i></button>`).join('')}</div>`)+H('Estilo',seg('b','est',b.est,[['linhas','Linhas'],['cartao','Cartão'],['grande','Destaque']]))}
 case 'ass':return sw('b','foto','Mostrar a foto',b.foto)+H('Lugar',alin('b',b.al||th.al))+`<p class="em-nt">${S().tx?'Quem assina é o IAgente que manda este e-mail.':'Quem assina é o IAgente da automação. Para trocar, volte para ela.'}</p>`;
 case 'logo':return H('Versão',seg('b','v',b.v,[['cheio','Completo'],['simbolo','Só o símbolo']]))+sl('b','s','Tamanho',b.s,70,240,5)+H('Lugar',alin('b',b.al||th.al))+`<p class="em-nt">Vem do DNA da marca, em Marketing. O logo muda de cor sozinho conforme o fundo.</p>`;
 case 'div':return H('Desenho',seg('b','est',b.est,[['fio','Fio'],['cor','Traço'],['pontos','Pontos']]));
 case 'esp':return sl('b','h','Altura',b.h,8,120,4);
 case 'rod':return sw('b','sair','Link para parar de receber',b.sair)+`<p class="em-nt">Em e-mail de divulgação, esse link é obrigatório.</p>`}
 return ''}
const altF=b=>`<div class="em-f"><label class="em-l" for="em-alt">O que aparece na foto</label><input class="inp" id="em-alt" value="${esc(b.alt||'')}" placeholder="Para quem não vê a imagem" data-act-input="em-alt" autocomplete="off"></div>`;
function lado(){const e=S(),b=cur(),th=e.E.th;
 if(b)return `<div class="em-sh"><button class="iconbtn" data-act="em-des" aria-label="Voltar para a aparência do e-mail inteiro" data-tip="Aparência do e-mail inteiro">${ic('arrow-left')}</button><b>${BK[b.k][0]}</b><span></span><button class="iconbtn em-xs" data-act="em-shx" aria-label="Fechar">${ic('x')}</button></div><div class="em-sb" id="em-sb">${painel(b)}</div>`;
 return `<div class="em-sh"><b>Aparência</b><span></span><button class="iconbtn em-xs" data-act="em-shx" aria-label="Fechar">${ic('x')}</button></div><div class="em-sb" id="em-sb">
 <div class="em-f"><span class="em-l">Seu e-mail, de cinco jeitos</span><div class="em-es" id="em-es" data-a11y-skip>${estilos()}</div></div>
 ${H('Cores da marca',`<div class="em-cb" role="group" data-a11y-skip>${COMBO().map(([n,c],i)=>`<button data-act="em-cb" data-i="${i}" aria-pressed="${th.cb===i}" aria-label="${n}" data-tip="${n}" style="background:${c.bg}"><i style="background:${c.card};box-shadow:0 0 0 1px ${mix(c.card,c.ink,.18)}"><em style="background:${c.ink}"></em><em style="background:${c.ac}"></em></i></button>`).join('')}</div>`)}
 ${Hf('Letra do título',th.ft,'th','ft')}
 ${sl('th','r','Cantos',th.r,0,36,2)}${sl('th','g','Respiro',th.g,.6,1.8,.1)}
 ${fino('th',sl('th','tsz','Tamanho dos títulos',th.tsz,20,80,1)+Hf('Letra do texto',th.fb,'th','fb')+sl('th','bsz','Tamanho do texto',th.bsz,13,22,1)+H('Tudo alinhado',alin('th',th.al))+H('Botões',seg('th','btn',th.btn,[['pill','Redondos'],['suave','Suaves'],['reto','Retos']])+'<div style="height:6px"></div>'+seg('th','bs',th.bs,[['cheio','Cheios'],['contorno','Contorno'],['link','Só texto']]))+sw('th','solto','Cartão solto do fundo',th.solto)+(th.solto?H('Cor em volta',cores('th','bg',th.bg)):'')+H('Cor do cartão',cores('th','card',th.card))+H('Cor do texto',cores('th','ink',th.ink))+H('Cor principal',cores('th','ac',th.ac))+H('Segunda cor',cores('th','ac2',th.ac2))+sl('th','w','Largura',th.w,480,720,20))}
 </div>`}
/* as miniaturas são o próprio e-mail da pessoa, vestido de cada jeito */
const veste=(E,k)=>{const x=clone(E);x.th=theme(k);x.b.forEach(limpa);return x};
const limpa=b=>{if(b.k==='tit'||b.k==='capa'||b.k==='btn'||b.k==='txt')['sz','w','ff','ls','lh','c','al','bs','rb','fd','pt','pb'].forEach(p=>{if(b.k==='capa'&&(p==='al'))return;delete b[p]})};
const estilos=()=>{const e=S();return Object.keys(EST).map(k=>`<button class="em-e" data-act="em-est" data-k="${k}" aria-pressed="${e.E.th.est===k}"><span class="em-mn" aria-hidden="true">${mail(veste(e.E,k),O0({}))}</span><b>${EST[k][0]}</b></button>`).join('')};

/* ---------- atualizar só o que mudou ---------- */
let mT=null;
const minis=()=>{clearTimeout(mT);mT=setTimeout(()=>{const x=$('#em-es');if(x)x.innerHTML=estilos()},450)};
const fix=el=>{if(el&&window.a11yFix)a11yFix(el)};
function up(id){const e=S(),b=e.E.b.find(x=>x.id===id),el=$(`#em-paper .eb[data-id="${id}"]`);if(!b||!el)return;const t=document.createElement('template');t.innerHTML=bloco(b,O0({ed:!e.ver,cel:dev()==='cel',dark:e.dark,E:e.E,th:e.E.th}));el.replaceWith(t.content.firstElementChild);poe();sinal()}
function vestir(){const e=S(),x=$('#em-paper .emx');if(!x)return;const o=O0({cel:dev()==='cel',dark:e.dark});Object.entries(vars(e.E.th,o)).forEach(([k,v])=>x.style.setProperty(k,v));x.classList.toggle('solto',!!e.E.th.solto);x.classList.toggle('cel',!!o.cel);
 e.E.b.forEach(b=>{if(/logo|btn|capa|tit|txt|duo/.test(b.k)){const el=$(`#em-paper .eb[data-id="${b.id}"]`);if(!el||el.contains(document.activeElement)&&document.activeElement.isContentEditable)return;patch(el,bloco(b,O0({ed:!e.ver,cel:o.cel,dark:e.dark,E:e.E,th:e.E.th})))}});setTimeout(poe,RM()?0:380);poe();sinal()}
/* troca só os atributos quando a estrutura é a mesma: assim cor, canto e tamanho deslizam em vez de piscar */
function patch(a,html){const t=document.createElement('template');t.innerHTML=html;const b=t.content.firstElementChild;const go=(x,y)=>{if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName){x.replaceWith(y.cloneNode(true));return}if(x.nodeType===3){if(x.data!==y.data)x.data=y.data;return}for(const at of [...x.attributes])if(!y.hasAttribute(at.name))x.removeAttribute(at.name);for(const at of [...y.attributes])if(x.getAttribute(at.name)!==at.value)x.setAttribute(at.name,at.value);const p=[...x.childNodes],q=[...y.childNodes];if(p.length!==q.length||x.tagName==='svg'){if(x.innerHTML!==y.innerHTML)x.innerHTML=y.innerHTML;return}p.forEach((c,i)=>go(c,q[i]))};go(a,b)}
function folha(fade){const e=S(),p=$('#em-stage');if(!p)return;const y=p.scrollTop;let gh=null;if(fade&&!RM()){const o=$('#em-paper');if(o){gh=o.cloneNode(true);gh.removeAttribute('id');gh.className='em-gh';gh.style.height=o.offsetHeight+'px';gh.setAttribute('aria-hidden','true');gh.inert=true}}
 p.innerHTML=palco();if(gh){$('#em-paper').appendChild(gh);requestAnimationFrame(()=>gh.classList.add('go'));setTimeout(()=>gh.remove(),340)}p.scrollTop=y;poe();sinal()}
function pinta(){const e=S(),x=$('#em-side');if(!x)return;const o=$('#em-sb'),y=o?o.scrollTop:0,k=x.dataset.k,n=e.sel||'th',af=document.activeElement,ref=x.contains(af)&&af.dataset?[af.dataset.act,af.dataset.k,af.dataset.v,af.dataset.i]:null;x.innerHTML=lado();x.dataset.k=n;fix(x);const s=$('#em-sb');if(k===n){s.scrollTop=y}else if(!RM())s.classList.add('in');
 if(ref&&ref[0]){const q=$$(`[data-act="${ref[0]}"]`,x).find(z=>z.dataset.k===ref[1]&&z.dataset.i===ref[3]&&(z.dataset.v===ref[2]||z.getAttribute('role')==='switch'));if(q)q.focus({preventScroll:true})}
 const b=$('#em-bar');if(b){b.innerHTML=barra()}}
function sinal(){const e=S();const c=$('#em-ck');if(c){const h=ckBtn();if(c.dataset.h!==h){c.innerHTML=h;c.dataset.h=h;c.setAttribute('aria-label',ckT())}}const u=$('#em-un'),r=$('#em-re');if(u)u.disabled=!e.un.length;if(r)r.disabled=!e.re.length}
function chips(){const e=S(),t=tab(),r=t&&t.rows[e.row];$$('#em-mail .emv').forEach(c=>{const n=c.dataset.v,x=val(n,r,e.E,t),tx=chipT(n,x);if(c.textContent!==tx){c.textContent=tx;if(!RM()){c.classList.remove('nv');void c.offsetWidth;c.classList.add('nv')}}c.classList.toggle('vz',!!x.empty);c.classList.toggle('ms',!!x.miss);c.classList.toggle('fb',!!x.fb);c.setAttribute('aria-label',`Variável ${n}: ${tx}`)});const p=$('#em-para');if(p)p.innerHTML=paraT();const b=$('.em-row');if(b)b.innerHTML=rowBtn();sinal();poe()}
/* desfazer: guarda o e-mail antes de cada mudança; gestos seguidos no mesmo controle contam como um */
let lk='',lt=0;
function guarda(key){const e=S(),n=Date.now();if(key&&key===lk&&n-lt<900){lt=n;return}lk=key||'';lt=n;e.un.push(JSON.stringify(e.E));if(e.un.length>60)e.un.shift();e.re=[]}
function volta(de,pa){const e=S();if(!e||!e[de].length)return;e[pa].push(JSON.stringify(e.E));e.E=JSON.parse(e[de].pop());lk='';if(!cur())e.sel=null;folha(1);pinta()}

/* ---------- escolher um bloco ---------- */
function sel(id,foc){const e=S();if(e.sel===id){poe();return}e.sel=id;$$('#em-paper .eb.on').forEach(x=>x.classList.remove('on'));if(id){const el=$(`#em-paper .eb[data-id="${id}"]`);if(el){el.classList.add('on');if(foc)el.focus({preventScroll:true})}}pinta();poe()}
const isT=b=>b&&/tit|txt|btn|capa|duo|ass|rod/.test(b.k);
function poe(){const tb=$('#em-tb');if(!tb)return;const e=S(),b=cur(),el=b&&$(`#em-paper .eb[data-id="${b.id}"]`),i1=$('#em-in1'),i2=$('#em-in2');if(!el){tb.hidden=i1.hidden=i2.hidden=true;tb.dataset.id='';return}
 const i=idx(),n=e.E.b.length;const key=b.id+i+n;if(tb.dataset.id!==key){tb.dataset.id=key;tb.innerHTML=`<button class="gr" data-gr aria-label="Arrastar para mudar de lugar. Com o teclado, use Alt e as setas" data-tip="Arrastar">${ic('grip-vertical','s')}</button><button data-act="em-mv" data-d="-1" aria-label="Subir" data-tip="Subir · Alt ↑" ${i===0?'disabled':''}>${ic('arrow-up','s')}</button><button data-act="em-mv" data-d="1" aria-label="Descer" data-tip="Descer · Alt ↓" ${i===n-1?'disabled':''}>${ic('arrow-down','s')}</button>${isT(b)?`<i></i><button data-act="em-bi" data-k="bold" aria-label="Negrito" data-tip="Negrito">${ic('bold','s')}</button><button data-act="em-bi" data-k="italic" aria-label="Itálico" data-tip="Itálico">${ic('italic','s')}</button>${tab()?`<button class="vr" data-act="em-pop" data-k="var">${ic('braces','s')}Variável</button>`:''}`:''}<i></i><button data-act="em-dup" aria-label="Duplicar" data-tip="Duplicar">${ic('copy','s')}</button><button data-act="em-rm" aria-label="Tirar do e-mail" data-tip="Tirar">${ic('trash-2','s')}</button>`}
 tb.hidden=false;i1.hidden=i2.hidden=MOB();const s=$('#em-stage'),sr=s.getBoundingClientRect(),r=el.getBoundingClientRect(),top=r.top-sr.top+s.scrollTop,left=r.left-sr.left+s.scrollLeft;
 tb.style.left=left+r.width/2+'px';tb.style.top=Math.max(4,top-46)+'px';i1.style.left=i2.style.left=Math.min(left+r.width,s.clientWidth-20)+'px';i1.style.top=top+'px';i2.style.top=top+r.height+'px';i1.hidden=true}

/* ---------- menus próprios: não redesenham a página ---------- */
let onde=null,rng=null;
function fecha(){const p=$('#em-pp');if(p)p.remove();const b=$('[data-em-ab]');if(b){b.removeAttribute('data-em-ab');b.removeAttribute('aria-expanded')}}
function abre(el,h,cls,w){fecha();const p=document.createElement('div');p.id='em-pp';p.className='pop em-pp '+(cls||'');p.setAttribute('role','dialog');p.innerHTML=h;$('#em').appendChild(p);if(el){el.setAttribute('data-em-ab','');el.setAttribute('aria-expanded','true')}fix(p);
 if(MOB()){p.classList.add('em-sh1');return p}
 const r=el.getBoundingClientRect(),W=p.offsetWidth,Hh=p.offsetHeight;let x=Math.min(Math.max(12,r.left+(cls==='c'||w?r.width/2-W/2:0)),innerWidth-W-12),y=r.bottom+8;if(y+Hh>innerHeight-12)y=r.top-8-Hh>60?r.top-8-Hh:Math.max(60,innerHeight-12-Hh);p.style.left=x+'px';p.style.top=y+'px';return p}
const popRow=()=>{const e=S(),t=tab(),us=[...usadas(e.E)],em=/^\{\{(.+)\}\}$/.exec(e.to||''),ei=em?t.cols.findIndex(c=>c[0]===em[1]):-1;return `<div class="ph">Ver o e-mail com os dados de</div>${t.rows.slice(0,12).map((r,i)=>{const vz=us.filter(n=>{const x=val(n,r,e.E,t);return x.empty});const nm=ei>=0&&!r[ei];return `<button class="pi" data-act="em-ln" data-i="${i}" aria-pressed="${i===e.row}">${face({name:r[0]||'?',tint:'#4D4D4D'},28)}<span>${esc(r[0]||'Sem nome')}<span class="sub">${nm?`${esc(em[1])} vazio: não recebe`:vz.length?`${esc(vz.join(', '))} vazio`:esc(r[1]||'')}</span></span>${i===e.row?`<span class="ck">${ic('check')}</span>`:nm||vz.length?`<span class="ck w">${ic('triangle-alert','s')}</span>`:''}</button>`}).join('')}`};
const popVar=()=>{const e=S(),t=tab(),r=t.rows[e.row];return `<div class="ph">${e.tx&&e.tx.traz||'Trazer da tabela'}</div>${t.cols.map(([n,ty])=>{const x=val(n,r,e.E,t);return `<button class="pi" data-act="em-va" data-v="${esc(n)}">${ic(TYI[ty])}<span>${esc(n)}</span><span class="vx">${x.t!=null?esc(x.t):'vazio'}</span></button>`}).join('')}`};
const popCk=()=>{const e=S(),L=checks(e.E,tab(),e.to);return L.length?`<div class="ph">Antes de enviar</div>${L.map(([k,t,a,v])=>`<button class="pi em-ci ${k}" data-act="${a}" data-v="${esc(v||'')}">${ic('triangle-alert','s')}<span>${esc(t)}</span>${ic('chevron-right','s')}</button>`).join('')}`:`<div class="em-okk">${ic('circle-check','l')}<b>Pronto para enviar</b><p>Assunto, botões, variáveis e leitura conferidos.</p></div>`};
function popV1(n){const e=S(),t=tab(),i=t?t.cols.findIndex(c=>c[0]===n):-1,ty=i<0?'':t.cols[i][1],c=e.E.va[n]||{},vz=i<0?0:t.rows.filter(r=>!r[i]).length;
 return `<div class="em-v1"><div class="hd">${ic(TYI[ty]||'braces')}<b>${esc(n)}</b><small>${i<0?'não existe mais':e.tx&&e.tx.de||'da tabela'}</small></div>${i<0?'<p>Esta coluna foi apagada ou mudou de nome. Tire a variável ou escolha outra.</p>':`
 <label class="em-l" for="em-fb">Se estiver vazio, escrever</label><input class="inp" id="em-fb" value="${esc(c.fb||'')}" placeholder="Nada: a frase segue sem ele" data-act-input="em-fb" data-v="${esc(n)}" autocomplete="off">
 <p>${e.tb?'':vz?`Hoje está vazio em ${vz} de ${t.rows.length} linhas.`:'Hoje nenhuma linha está vazia.'}</p>
 ${ty==='texto'?`<button class="em-sw" role="switch" aria-checked="${!!c.pm}" data-act="em-vp" data-v="${esc(n)}" data-k="pm"><span>Só o primeiro nome</span><i></i></button>`:ty==='data'?`<button class="em-sw" role="switch" aria-checked="${c.f==='curta'}" data-act="em-vp" data-v="${esc(n)}" data-k="f"><span>Data curta, 05/03/2027</span><i></i></button>`:''}`}
 <button class="pi" data-act="em-vrm">${ic('trash-2')}Tirar daqui</button></div>`}
const desenho={logo:'<i class="d1"></i>',capa:'<i class="d2"></i><i class="d3"></i>',tit:'<i class="d4"></i><i class="d4 c"></i>',txt:'<i class="d5"></i><i class="d5"></i><i class="d5 c"></i>',btn:'<i class="d6"></i>',img:'<i class="d2 f"></i>',duo:'<i class="d7"></i><span><i class="d5"></i><i class="d5"></i><i class="d5 c"></i></span>',dados:'<i class="d8"></i><i class="d8"></i><i class="d8"></i>',ass:'<i class="d9"></i><span><i class="d5"></i><i class="d5 c"></i></span>',div:'<i class="d0"></i>',esp:'<i class="da"></i>',rod:'<i class="d5 m"></i><i class="d5 m c"></i>'};
const popAdd=()=>`<div class="em-ad">${['tit','txt','btn','capa','img','duo','dados','ass','logo','div','esp','rod'].filter(k=>k!=='dados'||tab()).map(k=>`<button data-act="em-novo" data-k="${k}"><span class="em-ds z-${k}" aria-hidden="true">${desenho[k]}</span>${BK[k][0].replace(' do IAgente','')}</button>`).join('')}</div>`;

/* ---------- escrever: do que está na tela para o que fica guardado ---------- */
function ler(el){let o='';const w=n=>{if(n.nodeType===3){o+=esc(n.data.replace(/\u00a0/g,' ').replace(/\u200b/g,'')).replace(/&#39;/g,"'").replace(/&quot;/g,'"');return}if(n.nodeType!==1)return;if(n.classList.contains('emv')){o+=`{{${n.dataset.v}}}`;return}if(n.classList.contains('fe')){o+=esc(n.textContent);return}const t=n.tagName;if(t==='BR'){o+='<br>';return}const bl=/^(DIV|P|LI)$/.test(t);if(bl&&o&&!o.endsWith('<br>'))o+='<br>';const b=/^(B|STRONG)$/.test(t)||(t==='SPAN'&&+n.style.fontWeight>=600),i=/^(I|EM)$/.test(t)||(t==='SPAN'&&n.style.fontStyle==='italic');if(b)o+='<b>';if(i)o+='<i>';n.childNodes.forEach(w);if(i)o+='</i>';if(b)o+='</b>'};el.childNodes.forEach(w);return o.replace(/<b><\/b>|<i><\/i>/g,'').replace(/(<br>)+$/,m=>m.length>4?m.slice(4):'')}
function digitou(el){const e=S();if(el.dataset.e){guarda('e'+el.dataset.e);e.E[el.dataset.e]=ler(el)}else{const eb=el.closest('.eb'),b=eb&&e.E.b.find(x=>x.id===eb.dataset.id);if(!b)return;guarda('t'+b.id+el.dataset.f);b[el.dataset.f]=ler(el);poe()}sinal()}
const ed=()=>{const s=getSelection();if(!s.rangeCount)return null;const n=s.getRangeAt(0).startContainer,x=(n.nodeType===1?n:n.parentElement);return x&&x.closest('#em-mail [contenteditable=true]')};
document.addEventListener('selectionchange',()=>{if(st.route!=='email-editor')return;const x=ed();if(x){rng=getSelection().getRangeAt(0).cloneRange();onde=x}});
/* o cursor só vale se está no bloco escolhido (ou no assunto, quando nenhum está) */
const alvo=()=>{const e=S();if(!onde||!document.contains(onde))return null;const b=onde.closest('.eb');return b?(b.dataset.id===e.sel?onde:null):e.sel?null:onde};
function poeVar(n){const e=S();let el=alvo();if(!el){const b=cur();el=b?$(`#em-paper .eb[data-id="${b.id}"] [contenteditable=true]`):$('#em-sj')}if(!el)return;el.focus({preventScroll:true});const s=getSelection();let r=rng&&el.contains(rng.startContainer)?rng:null;if(!r){r=document.createRange();r.selectNodeContents(el);r.collapse(false)}
 r.deleteContents();const t=document.createElement('template');t.innerHTML=chip(n,val(n,tab().rows[e.row],e.E));const c=t.content.firstElementChild,sp=document.createTextNode('\u200b');r.insertNode(sp);r.insertNode(c);r.setStart(sp,1);r.collapse(true);s.removeAllRanges();s.addRange(r);if(!RM())c.classList.add('nv');digitou(el);fecha()}

/* ---------- arrastar bloco ---------- */
let dg=null;
document.addEventListener('pointerdown',ev=>{const g=ev.target.closest&&ev.target.closest('[data-gr]');if(g&&S()&&S().sel){ev.preventDefault();const el=$(`#em-paper .eb[data-id="${S().sel}"]`);dg={el,to:null};el.classList.add('dg');$('#em').classList.add('dgg');const l=document.createElement('div');l.className='em-ln';l.id='em-ln';$('#em-stage').appendChild(l);return}
 const f=ev.target.closest&&ev.target.closest('#em-fo');if(f){ev.preventDefault();f.focus({preventScroll:true});dg={f};guarda('fo');mira(ev)}},true);
function mira(ev){const r=dg.f.getBoundingClientRect(),b=cur();b.fx=Math.round(Math.max(0,Math.min(100,(ev.clientX-r.left)/r.width*100)));b.fy=Math.round(Math.max(0,Math.min(100,(ev.clientY-r.top)/r.height*100)));foca(b)}
function foca(b){const f=$('#em-fo i');if(f){f.style.left=b.fx+'%';f.style.top=b.fy+'%'}const im=$(`#em-paper .eb[data-id="${b.id}"] img`);if(im)im.style.objectPosition=`${b.fx}% ${b.fy}%`}
document.addEventListener('pointermove',ev=>{if(!dg)return;if(dg.f){mira(ev);return}const s=$('#em-stage'),sr=s.getBoundingClientRect();if(ev.clientY<sr.top+60)s.scrollTop-=12;else if(ev.clientY>sr.bottom-60)s.scrollTop+=12;const L=$$('#em-paper .eb').filter(x=>x!==dg.el);let i=L.findIndex(x=>{const r=x.getBoundingClientRect();return ev.clientY<r.top+r.height/2});dg.to=i<0?L.length:i;const ref=i<0?L[L.length-1]:L[i];if(!ref)return;const r=ref.getBoundingClientRect(),l=$('#em-ln');l.style.top=(i<0?r.bottom:r.top)-sr.top+s.scrollTop+'px';l.style.left=r.left-sr.left+'px';l.style.width=r.width+'px'});
function solta(){if(!dg)return;const d=dg;dg=null;if(d.f)return;d.el.classList.remove('dg');$('#em').classList.remove('dgg');const l=$('#em-ln');if(l)l.remove();const e=S(),i=idx();if(d.to!=null&&d.to!==i)vai(i,d.to)}
document.addEventListener('pointerup',solta);document.addEventListener('pointercancel',solta);
/* muda de lugar com os blocos deslizando até a posição nova */
function vai(a,z){const e=S();guarda();const pos=new Map($$('#em-paper .eb').map(x=>[x.dataset.id,x.getBoundingClientRect().top]));const [b]=e.E.b.splice(a,1);e.E.b.splice(z,0,b);const c=$('#em-paper .emc');e.E.b.forEach(x=>c.appendChild($(`.eb[data-id="${x.id}"]`,c)));if(!RM())$$('.eb',c).forEach(x=>{const d=pos.get(x.dataset.id)-x.getBoundingClientRect().top;if(Math.abs(d)>1)x.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.25,1)'})});poe();setTimeout(poe,330);pinta();sinal()}

/* ---------- ações ---------- */
const num=v=>v===''?'':isNaN(v)?v:+v;
Object.assign(A,{
 'em-tpl'(el){const e=S();e.E=tpl(el.dataset.k,tab());e.sel=null;render();if(!RM()){const m=$('#em-mail');m&&m.classList.add('nasce')}},
 'em-sair'(){const e=S();if(e.E&&JSON.stringify(e.E)!==e.or){const x=e.tx||{};dlg({t:x.sairT||'Sair sem usar as mudanças?',b:`<p>${x.sairB||'Este e-mail mudou e ainda não foi para a automação.'}</p>`,f:`<button class="btn g" data-act="em-sai2">Descartar</button><button class="btn s" data-act="em-dx">Continuar aqui</button><button class="btn p" data-act="${x.guarda?'em-guarda':'em-ok'}">${x.guarda||(x.ok?x.ok.join(''):'Usar este e-mail')}</button>`});return}A['em-sai2']()},
 'em-sai2'(){const e=S(),r=EM.ret[e.ret];st.em=null;r?r(null,e):go(e.from||'dados')},
 'em-ok'(){const e=S();dlgX();if(e.must||(e.tx&&e.tx.conf)){const L=checks(e.E,tab(),e.to).filter(c=>c[0]==='e');if(L.length){const b=$('#em-ck');if(!b.hasAttribute('data-em-ab'))A['em-pop'](b);return}}
  if(e.tx&&e.tx.conf){dlg({t:e.tx.conf[0],b:`<p>${e.tx.conf[1]}</p>`,f:`<button class="btn s" data-act="em-dx">Voltar ao e-mail</button><button class="btn p" data-act="em-vai">${ic('send','s')}${e.tx.conf[2]}</button>`});return}A['em-vai']()},
 'em-vai'(){dlgX();const e=S(),r=EM.ret[e.ret];st.em=null;r?r(e.E,e,'ok'):go(e.from||'dados')},
 'em-guarda'(){dlgX();const e=S(),r=EM.ret[e.ret];st.em=null;r?r(e.E,e,'guarda'):go(e.from||'dados')},
 'em-dev'(el){const e=S(),k=el.dataset.k;if(dev()===k)return;e.dev=k;$$('[data-act=em-dev]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));folha(1)},
 'em-dk'(el){const e=S();e.dark=+el.dataset.k;$$('[data-act=em-dk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===e.dark));$('#em-mail').classList.toggle('dk',!!e.dark);vestir()},
 'em-ver'(){const e=S();e.ver=!e.ver;e.sel=null;$('#em').classList.toggle('ver',e.ver);folha();pinta()},
 'em-undo'(){volta('un','re')},'em-redo'(){volta('re','un')},
 'em-des'(){sel(null)},
 'em-sheet'(){$('#em').classList.add('em-sh1');const c=$('#em-side .em-xs');c&&c.focus({preventScroll:true})},'em-shx'(){$('#em').classList.remove('em-sh1')},
 'em-est'(el){const e=S(),k=el.dataset.k;guarda();const w=e.E.th.w;e.E.th=theme(k);e.E.th.w=w;e.E.b.forEach(limpa);vestir();$$('.em-e').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));pinta()},
 'em-cb'(el){const e=S(),i=+el.dataset.i;guarda();Object.assign(e.E.th,COMBO()[i][1],{cb:i});vestir();pinta()},
 'em-set'(el){const e=S(),{sc,k}=el.dataset;let v=num(el.dataset.v);guarda(sc+k);if(sc==='th'){e.E.th[k]=v;if(/bg|card|ink|ac/.test(k))e.E.th.cb=-1;vestir();pinta()}else{const b=cur();b[k]=v;const n=$(`#em-paper .eb[data-id="${b.id}"]`);patch(n,bloco(b,O0({ed:true,cel:dev()==='cel',dark:e.dark,E:e.E,th:e.E.th})));setTimeout(poe,RM()?0:360);poe();sinal();pinta()}},
 'em-foto'(el){const b=cur();guarda();b.ph=el.dataset.v;delete b.up;delete b.alt;b.fx=b.fy=50;up(b.id);pinta()},
 'em-tq'(el){const b=cur();guarda();b.to=el.dataset.v;sinal();pinta()},
 'em-col'(el){const b=cur(),n=el.dataset.v,t=tab();guarda();b.cols=b.cols.includes(n)?b.cols.filter(x=>x!==n):t.cols.map(c=>c[0]).filter(x=>x===n||b.cols.includes(x));up(b.id);pinta()},
 'em-mv'(el){const i=idx(),z=i+ +el.dataset.d;if(i<0||z<0||z>=S().E.b.length)return;vai(i,z)},
 'em-dup'(){const e=S(),i=idx(),b=clone(cur());guarda();b.id=uid();e.E.b.splice(i+1,0,b);nasce(b,i+1)},
 'em-rm'(){const e=S(),i=idx(),b=cur();if(!b)return;guarda();e.E.b.splice(i,1);const el=$(`#em-paper .eb[data-id="${b.id}"]`);e.sel=null;pinta();poe();sinal();$('#em').classList.remove('em-sh1');const fim=()=>{el.remove();poe()};if(RM())fim();else{el.style.overflow='hidden';el.animate([{height:el.offsetHeight+'px',opacity:1},{height:0,opacity:0}],{duration:220,easing:'cubic-bezier(.2,.9,.25,1)'}).onfinish=fim}
  const f=()=>volta('un','re');f.soft=1;toast(`Bloco ${BK[b.k][0]} removido`,f)},
 'em-add'(el){const e=S();e.ins=el.dataset.i==='end'?e.E.b.length:idx()+(el.dataset.i==='dn'?1:0);if($('#em-pp')&&el.hasAttribute('data-em-ab')){fecha();return}abre(el,popAdd(),'ad',1)},
 'em-novo'(el){const e=S(),b=novo(el.dataset.k,tab());guarda();fecha();e.E.b.splice(e.ins,0,b);nasce(b,e.ins)},
 'em-pop'(el){const k=el.dataset.k;if($('#em-pp')&&el.hasAttribute('data-em-ab')){fecha();return}abre(el,k==='row'?popRow():k==='var'?popVar():popCk(),k)},
 'em-ln'(el){S().row=+el.dataset.i;fecha();S().ver?folha(1):chips();minis()},
 'em-va'(el){poeVar(el.dataset.v)},
 'em-vp'(el){const e=S(),n=el.dataset.v,c=e.E.va[n]=e.E.va[n]||{};guarda();if(el.dataset.k==='pm')c.pm=c.pm?0:1;else c.f=c.f==='curta'?'':'curta';el.setAttribute('aria-checked',!!(el.dataset.k==='pm'?c.pm:c.f==='curta'));chips();minis()},
 'em-vrm'(){const c=vsel;fecha();if(c&&document.contains(c)){const f=c.closest('[contenteditable=true]');if(f){c.remove();digitou(f)}else{const b=cur();if(b&&b.k==='dados'){guarda();b.cols=b.cols.filter(x=>x!==c.dataset.v);up(b.id);pinta()}}}},
 'em-bi'(el){const f=alvo()||$(`#em-paper .eb[data-id="${S().sel}"] [contenteditable=true]`);if(!f)return;f.focus({preventScroll:true});if(rng&&f.contains(rng.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(rng)}if(getSelection().isCollapsed){const s=getSelection(),r=document.createRange();r.selectNodeContents(f);s.removeAllRanges();s.addRange(r)}try{document.execCommand('styleWithCSS',false,false)}catch(_){}document.execCommand(el.dataset.k);digitou(f)},
 'em-ck-subj'(){fecha();sel(null);const x=$('#em-sj');mostra(x);x.focus({preventScroll:true})},
 'em-ck-b'(el){fecha();sel(el.dataset.v);mostra($(`#em-paper .eb[data-id="${el.dataset.v}"]`));if(MOB())A['em-sheet']();setTimeout(()=>{const i=$('#em-to,#em-alt');i&&i.focus({preventScroll:true})},60)},
 'em-ck-th'(){fecha();sel(null);if(MOB())A['em-sheet']()},
 'em-ck-var'(el){const n=el.dataset.v;fecha();const c=$$('#em-mail .emv').find(x=>x.dataset.v===n);if(c){mostra(c);vsel=c;setTimeout(()=>{abre(c,popV1(n),'v1');const i=$('#em-fb');i&&i.focus({preventScroll:true})},RM()?0:260)}},
 'em-dx'(){dlgX()},
 'em-teste'(){const e=S();teste({E:e.E,b:e.b,t:e.t,tb:e.tb,ag:e.ag,row:e.row})},
 'em-tgo'(){vaiTeste()},'em-tpara'(el){const i=$('#em-tp');i.value=el.dataset.v;i.focus({preventScroll:true})}
});
let vsel=null;
/* rola só o e-mail, e só quando a pessoa pediu para ver aquele pedaço */
function mostra(x){const s=$('#em-stage');if(!x||!s)return;const r=x.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.top<q.top+70||r.bottom>q.bottom-40)s.scrollTo({top:s.scrollTop+r.top-q.top-120,behavior:RM()?'auto':'smooth'})}
function nasce(b,i){const e=S(),c=$('#em-paper .emc'),t=document.createElement('template');t.innerHTML=bloco(b,O0({ed:true,cel:dev()==='cel',dark:e.dark,E:e.E,th:e.E.th}));const n=t.content.firstElementChild;c.insertBefore(n,c.children[i]||null);e.sel=null;sel(b.id);if(!RM()){const h=n.offsetHeight;n.style.overflow='hidden';n.animate([{height:0,opacity:0},{height:h+'px',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.9,.25,1)'}).onfinish=()=>{n.style.overflow='';poe()}}
 mostra(n);const f=$('[contenteditable=true]',n);if(f&&!MOB()){f.focus({preventScroll:true});const r=document.createRange();r.selectNodeContents(f);const s=getSelection();s.removeAllRanges();s.addRange(r)}poe()}
const ref=(el,v)=>{el.style.setProperty('--p',(v-el.min)/(el.max-el.min)*100+'%');const o=el.closest('.em-f').querySelector('output');if(o)o.textContent=fmtN(v,el.dataset.k)+(el.dataset.u||'')};
Object.assign(INPUTS,{
 'em-sl'(el){const e=S(),{sc,k}=el.dataset,v=+el.value;guarda(sc+k);ref(el,v);if(sc==='th'){e.E.th[k]=v;vestir();minis()}else{const b=cur();b[k]=v;patch($(`#em-paper .eb[data-id="${b.id}"]`),bloco(b,O0({ed:true,cel:dev()==='cel',dark:e.dark,E:e.E,th:e.E.th})));poe();sinal()}},
 'em-cor'(el){const e=S(),{sc,k}=el.dataset,v=el.value.toUpperCase();guarda(sc+k);if(sc==='th'){e.E.th[k]=v;e.E.th.cb=-1;vestir();minis()}else{const b=cur();b[k]=v;patch($(`#em-paper .eb[data-id="${b.id}"]`),bloco(b,O0({ed:true,cel:dev()==='cel',dark:e.dark,E:e.E,th:e.E.th})));sinal()}$$('button',el.closest('.em-cs')).forEach(b=>b.setAttribute('aria-pressed','false'));el.parentElement.classList.add('on')},
 'em-to'(el){const b=cur();guarda('to');b.to=el.value;el.classList.toggle('em-vz',!b.to);sinal()},
 'em-alt'(el){const b=cur();guarda('alt');b.alt=el.value;sinal()},
 'em-fb'(el){const e=S(),n=el.dataset.v,c=e.E.va[n]=e.E.va[n]||{};guarda('fb'+n);c.fb=el.value;chips();minis()}
});
CHANGES['em-up']=el=>{const f=el.files&&el.files[0];if(!f||!/^image\//.test(f.type)){toast('Escolha um arquivo de imagem');return}const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1200/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const b=cur();if(!b)return;guarda();b.up=c.toDataURL('image/jpeg',.84);b.alt='';b.fx=b.fy=50;up(b.id);pinta();toast('Foto no e-mail')};im.onerror=()=>toast('Não deu para abrir essa imagem');im.src=u};

/* ---------- eventos do e-mail ---------- */
document.addEventListener('input',ev=>{const x=ev.target.closest&&ev.target.closest('#em-mail [contenteditable=true]');if(x)digitou(x)});
document.addEventListener('beforeinput',ev=>{const x=ev.target.closest&&ev.target.closest('#em-mail [contenteditable=true]');if(!x)return;if(ev.inputType==='insertParagraph'){ev.preventDefault();if(x.dataset.e||x.classList.contains('e-bt'))return;document.execCommand('insertLineBreak')}if(/^history/.test(ev.inputType)){ev.preventDefault();ev.inputType==='historyUndo'?volta('un','re'):volta('re','un')}});
document.addEventListener('paste',ev=>{const x=ev.target.closest&&ev.target.closest('#em-mail [contenteditable=true]');if(!x)return;ev.preventDefault();let t=(ev.clipboardData||{getData:()=>''}).getData('text/plain');if(x.dataset.e||x.classList.contains('e-bt'))t=t.replace(/\s+/g,' ');document.execCommand('insertText',false,t)});
document.addEventListener('focusin',ev=>{if(st.route!=='email-editor'||!S()||S().ver)return;const b=ev.target.closest&&ev.target.closest('#em-paper .eb');if(b&&S().sel!==b.dataset.id)sel(b.dataset.id);else if(ev.target.closest&&ev.target.closest('.em-env'))sel(null)});
document.addEventListener('click',ev=>{if(st.route!=='email-editor'||!$('#em'))return;const t=ev.target;
 const c=t.closest('#em-mail .emv');if(c&&!S().ver){vsel=c;const b=c.closest('.eb');if(b)sel(b.dataset.id);abre(c,popV1(c.dataset.v),'v1');ev.stopPropagation();return}
 if($('#em-pp')&&!t.closest('#em-pp')&&!t.closest('[data-em-ab]'))fecha();
 if(S().ver)return;const b=t.closest('#em-paper .eb');if(b){if(S().sel!==b.dataset.id)sel(b.dataset.id)}else if(t.closest('#em-stage')&&!t.closest('.em-tb,.em-ins,.em-env,.em-mais'))sel(null)},true);
document.addEventListener('toggle',ev=>{const d=ev.target;if(d.dataset&&d.dataset.fino&&S()){S().fino=S().fino||{};S().fino[d.dataset.fino]=d.open}},true);
/* os botões da barra não roubam o cursor do texto */
document.addEventListener('mousedown',ev=>{if(ev.target.closest&&ev.target.closest('.em-tb button:not([data-gr]),#em-pp .pi,.em-vb,.em-bar [data-k=var]'))ev.preventDefault()});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('.em-dl')){ev.stopPropagation();dlgX();return}
 if(ev.key==='Tab'&&$('.em-dl')){const F=$$('.em-dl button:not([disabled]),.em-dl input').filter(x=>x.offsetParent);if(F.length){const a=document.activeElement,i=F.indexOf(a);if(ev.shiftKey&&i<=0){ev.preventDefault();F[F.length-1].focus()}else if(!ev.shiftKey&&(i<0||i===F.length-1)){ev.preventDefault();F[0].focus()}}return}
 if(st.route!=='email-editor'||!S())return;const e=S();
 if(ev.key==='Escape'){if($('#em-pp')){ev.stopPropagation();const b=$('[data-em-ab]');fecha();b&&b.focus&&b.focus({preventScroll:true});return}if($('#em.em-sh1')){ev.stopPropagation();A['em-shx']();return}if(e.sel){ev.stopPropagation();document.activeElement&&document.activeElement.blur();sel(null)}return}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='z'&&!/^(INPUT|TEXTAREA)$/.test(ev.target.tagName)){ev.preventDefault();ev.shiftKey?volta('re','un'):volta('un','re');return}
 if(ev.altKey&&/^Arrow(Up|Down)$/.test(ev.key)&&e.sel){ev.preventDefault();A['em-mv']({dataset:{d:ev.key==='ArrowUp'?-1:1}});return}
 if((ev.key==='Enter'||ev.key===' ')&&ev.target.classList&&ev.target.classList.contains('emv')){ev.preventDefault();ev.target.click();return}
 if((ev.key==='Delete'||ev.key==='Backspace')&&ev.target.classList&&ev.target.classList.contains('eb')){ev.preventDefault();A['em-rm']();return}
 if(ev.target.id==='em-fo'&&/^Arrow/.test(ev.key)){ev.preventDefault();const b=cur(),d=ev.shiftKey?10:3;guarda('fo');if(ev.key==='ArrowLeft')b.fx-=d;if(ev.key==='ArrowRight')b.fx+=d;if(ev.key==='ArrowUp')b.fy-=d;if(ev.key==='ArrowDown')b.fy+=d;b.fx=Math.max(0,Math.min(100,b.fx));b.fy=Math.max(0,Math.min(100,b.fy));foca(b)}},true);
let rz=null;addEventListener('resize',()=>{if(st.route!=='email-editor'||!S()||!S().E)return;clearTimeout(rz);rz=setTimeout(()=>{const m=$('#em-mail');if(m&&!m.classList.contains('d-'+dev())){folha()}poe()},120)});

/* ---------- janela própria e teste de envio (simulado) ---------- */
let foA=null;
function dlg(r){dlgX();foA=document.activeElement;const d=document.createElement('div');d.className='em-dl';d.innerHTML=`<div class="backdrop" data-act="em-dx"></div><div class="modal ${r.cls||''}" role="dialog" aria-modal="true" aria-label="${esc(r.t)}"><div class="modal-h"><h2>${esc(r.t)}</h2><button class="iconbtn" data-act="em-dx" aria-label="Fechar (Esc)">${ic('x')}</button></div><div class="modal-b">${r.b}</div>${r.f?`<div class="modal-f">${r.f}</div>`:''}</div>`;root.appendChild(d);fix(d);const f=$('.modal input,.modal .btn.p',d);f&&f.focus({preventScroll:true});return d}
function dlgX(){const d=$('.em-dl');if(d){d.remove();if(foA&&document.contains(foA))foA.focus({preventScroll:true})}}
let TS=null;
const EUMAIL='heitor@sabormineiro.exemplo';
function teste(o){const b=o.b&&DBX.BS(o.b),t=o.tb||(b?(b.tables.find(x=>x.id===o.t)||b.tables[0]):null),row=t?t.rows[o.row||0]:null;TS={...o,tb:t,rw:row};const F={E:o.E,row,t};
 dlg({t:'Enviar um teste',cls:'em-tm',b:`<div class="em-t2"><div><label class="em-l" for="em-tp">Para quem vai</label><input class="inp" id="em-tp" type="email" value="${EUMAIL}" autocomplete="off"><div class="em-qk"><button data-act="em-tpara" data-v="${EUMAIL}">Só para mim</button><button data-act="em-tpara" data-v="carla@sabormineiro.exemplo">Carla Mendes</button></div>
 <p class="em-nt">${row?`Vai com os dados de <b>${esc(row[0]||'uma linha sem nome')}</b>. O cliente não recebe nada.`:'O cliente não recebe nada.'}</p></div>
 <div class="em-ph" data-a11y-skip aria-hidden="true"><div class="nt" id="em-nt">${mkLogo(BR(),'#FFFFFF','simbolo')}<div><b>${esc(BR().nome)}<time>agora</time></b><span>${fill(o.E.subj,F)||'Sem assunto'}</span><small>${fill(o.E.pre,F)}</small></div></div><div class="tl"><div class="mn2">${mail(o.E,{row,t,ag:o.ag,cel:1})}</div></div></div></div>`,
 f:`<button class="btn g" data-act="em-dx">Fechar</button><button class="btn p" data-act="em-tgo" id="em-tb1">${ic('send','s')}Enviar teste</button>`})}
function vaiTeste(){const i=$('#em-tp'),v=i.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){i.classList.add('bad');let e=$('#em-te');if(!e){e=document.createElement('span');e.id='em-te';e.className='err';e.innerHTML=ic('circle-alert','s')+'Escreva um e-mail, como nome@empresa.exemplo';i.after(e)}i.focus();return}const er=$('#em-te');er&&er.remove();i.classList.remove('bad');
 const b=$('#em-tb1');b.disabled=true;b.innerHTML=ic('send','s')+'Simulando…';const ph=$('.em-ph');ph.classList.add('vai');setTimeout(()=>{if(!document.contains(b))return;ph.classList.add('foi');b.disabled=false;b.innerHTML=ic('check','s')+'Simular de novo';const n=$('.em-tm .em-nt');if(n)n.innerHTML=`${ic('circle-check','s')}Teste simulado para <b>${esc(v)}</b> às ${now()}. Neste protótipo nenhum e-mail sai de verdade.`;if(TS.done)TS.done()},RM()?200:1100)}

/* ---------- por fora ---------- */
const EM=window.EM={ret:{},tpl,TPL,checks,strip,val,teste,dlg,dlgX,patch,
 mini:(E,o)=>`<span class="em-mn" data-a11y-skip aria-hidden="true">${mail(E,o)}</span>`,
 texto:(h,E,row,t)=>strip(fill(h,{E,row,t})),
 /* abre o editor. {b,t} = tabela das variáveis; E = e-mail já feito (ou nada, para escolher por onde começar) */
 abrir(o){st.em={row:0,dev:null,dark:0,ver:false,sel:null,un:[],re:[],from:st.route,...o,E:o.E?clone(o.E):null};st.em.or=o.E?JSON.stringify(st.em.E):'';st.drawer=null;go('email-editor')}};
const r0=render;render=function(){document.body.classList.toggle('em-on',st.route==='email-editor'&&!!st.em);const out=r0.apply(this,arguments);if(st.route==='email-editor'&&S()&&S().E)poe();return out};
})();
