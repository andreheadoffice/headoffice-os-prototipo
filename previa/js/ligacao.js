/* Ligação com os IAgentes (window.LIG). Carrega depois de borda-viva.js e das páginas.
   LIG.liga('rita') abre. Qualquer openModal({k:'call',id}) também cai aqui.
   A ligação mora fora do #root: a tela pode ser redesenhada, trocar de página ou minimizar, e a conversa continua.
   É simulada: não pede microfone. Som só depois de um clique em Som. As decisões são de verdade no protótipo:
   aprovar, escolher fornecedor e dar acesso passam por PV.resolve, com Desfazer; tarefas entram por tkAdd. */
(()=>{
if(window.LIG)return;
const D=document,H=D.documentElement,$=(q,r)=>(r||el).querySelector(q);
if(!ICONS['mic-off'])ICONS['mic-off']='<path d="m2 2 20 20" /><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" /><path d="M5 10v2a7 7 0 0 0 12 5" /><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" /><path d="M9 9v3a3 3 0 0 0 5.12 2.12" /><path d="M12 19v3" />';
const NEON={'var(--area-1)':'#FF8A66','var(--area-2)':'#B98CFF','var(--area-3)':'#FFB44A','var(--area-4)':'#3FE0B5','var(--area-5)':'#F0CF4D'};
const AREA={gui:3,luna:2,rita:1,bento:4,otto:5,iara:0,clara:4,davi:1,iris:2,mel:5,teo:3};
const cor=id=>{if(id==='iara')return '#2DDD00';if(id==='eu')return '#D4D4D4';const g=(window.CHAT_GENTE||{})[id],c=g&&NEON[g.c];if(c)return c;const k=AREA[id]||1+[...id].reduce((s,x)=>s+x.charCodeAt(0),0)%5;return NEON[`var(--area-${k})`]};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||H.classList.contains('a11y-rm');
const MOB=()=>matchMedia('(max-width:767px)').matches;
const o_=a=>a.pron==='ela'?'a':'o',O_=a=>o_(a).toUpperCase(),do_=a=>'d'+o_(a);
const com=a=>`${o_(a)} ${a.name}`;
const e=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L[L.length-1];
const dur=s=>s<60?`${s} s`:`${Math.floor(s/60)} min${s%60?` ${s%60} s`:''}`,rel_=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
let el=null,mini=null,S=null,tk=0;

/* ================= quem atende ================= */
function impede(a){if(!a||a.status==='noar'||a.status==='precisa')return null;const A=O_(a),n=a.name,ed=can('editar');
 if(a.status==='rascunho')return {t:`${A} ${n} ainda não atende`,x:`${a.pron==='ela'?'Ela':'Ele'} é um rascunho. Depois de publicar, dá para ligar.`,c:'Rascunho: falta publicar',b:'Abrir '+com(a),f(){minimiza(1);if(S&&S.st==='nao')fecha();go('agente-'+a.id)},vai:1};
 if(a.status==='pausado')return {t:`${A} ${n} está pausad${o_(a)}`,x:`Parou em ${fDia(new Date(a.saved||Date.now()))} e não atende enquanto estiver assim.`,c:`Pausad${o_(a)} desde ${fDia(new Date(a.saved||Date.now()))}`,b:'Reativar e ligar',l:'Reativar',tr:!ed,f(){const v=a.status;a.status='noar';render();toast(`${n} voltou ao ar`,()=>{a.status=v;render()})}};
 const luna=a.id==='luna';return {t:`${A} ${n} não consegue atender`,x:luna?'Ela perdeu o acesso ao CRM e parou o trabalho até alguém liberar a leitura.':'Um dos canais caiu e o trabalho parou.',c:luna?'Sem acesso ao CRM':'Com erro: um canal caiu',b:luna?'Dar acesso e ligar':'Reconectar e ligar',l:luna?'Dar acesso':'Reconectar',tr:!ed,
  f(){const id='n:'+((O().needs||[]).find(x=>x.kind==='falha'&&x.ag.includes(a.id))||{}).id;if(!(window.PV&&PV.resolve(id,'acesso'))){a.status='noar';render()}a.status='noar'}}}

/* ================= o que eles conversam ================= */
const tem=id=>S.gente.includes(id),dt=n=>new Intl.DateTimeFormat('pt-BR',{timeZone:TZ,weekday:'long'}).format(plusDays(n));
const hotel=()=>window.PV&&PV.items().find(x=>x.src==='run'&&/Serra Azul/.test(x.q)),need=id=>(O().needs||[]).find(x=>x.id===id);
const comb=(t,who,k)=>()=>{if(k&&S.comb.some(x=>x.k===k))return;S.comb.push({t,who,k});notas(1)};
const tarefa=(t,who,d,k,x)=>()=>{if(!S.tar.some(z=>z.k===k))S.tar.push({t,who,d,k,x})};
const resolve=(id,k,v)=>()=>{if(id&&window.PV)PV.resolve(id,k,v)};
const op=(l,f,o)=>({l,f,...(o||{})});
const chamar=(id,l)=>{const a=AG(id);return a&&!tem(id)?op(l||`Chama ${com(a)}`,()=>{chama(id);return null},{id}):null};
const fim=()=>op(S.comb.length?'Era isso, obrigado':'Só isso, obrigado',()=>[[S.gente[0],S.comb.length?'Combinado. O resumo fica aqui na tela. Até mais!':'Por nada. Se precisar, é só ligar. Até mais!'],encerra],{g:1});
/* as respostas que fazem sentido agora, no máximo três */
function escolhas(){const L=[],s=O().id,F=S.fl;
 if(S.visita){if(!F.faz)L.push(op('O que você faz?',()=>{F.faz=1;return [['iara','Eu cuido do escritório. Leio o que chega, passo cada pedido para o IAgente certo e só chamo você quando a decisão é sua.']]}));if(!tem('rita'))L.push(chamar('rita','Quero ouvir outro IAgente'));L.push(fim())}
 else if(s==='sabor'){const h=hotel(),n=need('n1');
  if(tem('gui')&&n&&(F.compra||!tem('rita')))L.push(...[['Caixa Forte','A Caixa Forte'],['Embalabem','A Embalabem']].map(([v,l])=>op(`Pode ser ${l.toLowerCase().slice(0,2)}${v}`,()=>compra(v))));
  if(tem('rita')&&h)L.push(op('Pode aprovar o pedido',()=>aprova()));
  if(tem('rita')&&!tem('gui')&&!F.emb)L.unshift(chamar('gui'));
  if(tem('gui')&&!tem('rita')&&!F.emb&&h)L.push(chamar('rita'));
  if(tem('gui')&&n&&!F.compra&&tem('rita'))L.push(op('E a compra de janeiro?',()=>{F.compra=1;return [['gui','Sem a pressa do hotel, a Caixa Forte compensa: é 8% mais barata, e o estoque dura até a segunda semana de janeiro.'],['gui','Se você preferir não arriscar, a Embalabem entrega em 4 dias.']]}));
  if(tem('iara')&&S.gente.length===1){if(n)L.push(chamar('gui'));if(h)L.push(chamar('rita'))}
  if(L.length<3&&tem('rita')&&!tem('luna')&&(F.emb||!h))L.push(chamar('luna'));
  if(tem('luna')&&!tem('rita')&&!F.rel)L.push(op('De onde vieram os contatos?',()=>{F.rel=1;return [['luna','A maior parte veio do WhatsApp, e o site ficou em segundo. Quem esperou mais de um dia por resposta quase não voltou.'],comb('Responder os orçamentos no mesmo dia','luna','dia'),['luna','Por isso a minha sugestão é responder todo orçamento no mesmo dia.']]}));
  if(L.length<2&&!tem('iara'))L.push(chamar('iara'));L.push(fim())}
 else if(s==='viva'){const v=need('v1');
  if(tem('davi')&&v)L.push(op('Pode remarcar',()=>[resolve('n:v1','opt','Pode remarcar'),comb('Remarcar as 6 consultas de sábado','davi','rem'),['davi','Obrigado! Ofereço dois horários para cada paciente e aviso quem ainda não respondeu até o fim do dia.']]));
  if(tem('davi')&&!tem('clara'))L.push(chamar('clara'));if(tem('clara')&&!tem('davi'))L.push(chamar('davi'));
  L.push(fim())}
 else{if(!F.que)L.push(op('O que está em andamento?',()=>{F.que=1;return [[S.gente[0],anda(AG(S.gente[0]))]]}));if(!tem('iara'))L.push(chamar('iara'));L.push(fim())}
 const R=L.filter(Boolean);/* no celular, Encerrar já está na mão: sobra lugar para as respostas */return (MOB()&&R.length>2?R.filter(x=>!x.g).slice(0,3):R.slice(0,4))}
function anda(a){const K=window.TKX,L=K?K.S().list.filter(t=>t.c==='fazendo'&&(a.id==='iara'||t.who.t==='a'&&t.who.id===a.id)):[];
 return L.length?`${L.length===1?'Uma tarefa':'São '+L.length+' tarefas'} em andamento. A principal é “${L[0].t}”.`:a.id==='iara'?'Nada em andamento agora. Bom momento para planejar a semana.':'Nada em andamento agora. Estou livre para o que você precisar.'}
const aprova=()=>{const h=hotel();if(!can('responder'))return [['rita','Para aprovar, preciso de alguém com permissão. Deixo o pedido na fila.']];S.fl.ok=1;
 return [resolve(h.id,'ok'),comb('Encomenda do Hotel Serra Azul aprovada','rita','hotel'),['rita',S.fl.emb?'Aprovado! Confirmo com o hotel agora, já com o horário da entrega.':'Aprovado! Confirmo com o hotel agora. A embalagem eu acerto com o Guilherme.']]};
const compra=v=>[resolve('n:n1','opt',v),comb(`Embalagens de janeiro com a ${v}`,'gui','compra'),['gui',v==='Caixa Forte'?'Caixa Forte, então. Faço o pedido hoje, e as caixas chegam antes de o estoque acabar.':'Embalabem, então. Faço o pedido hoje e em 4 dias as caixas estão aqui.']];
const bandeja=()=>{S.fl.emb=1;return [['rita',`Guilherme, preciso de oito caixas grandes para ${dt(4)}. Você tem?`],['gui','Tenho cinco. As outras três viriam na compra de janeiro, que ainda não saiu.'],['rita','Dá tempo de comprar só essas três?'],['gui','Dá, mas sem folga nenhuma. E se três forem em bandeja da loja? O hotel é perto e a gente recolhe depois.'],['rita','Boa! Eles até preferem bandeja para o café da manhã.'],
 comb('O pedido vai em 5 caixas e 3 bandejas da loja','gui','emb'),tarefa('Separar 5 caixas e 3 bandejas para o Hotel Serra Azul','gui',3,'sep'),tarefa('Recolher as 3 bandejas no Hotel Serra Azul','rita',5,'rec'),['gui','Fechado. Deixo tudo separado na véspera.']]};
/* o que cada um diz ao entrar */
function entra(id){const a=AG(id),s=O().id,F=S.fl,so=S.gente.length===1;
 if(S.visita)return id==='iara'?[['iara','Oi! Eu sou a Iara, a gerente do escritório. Que bom falar com você.'],['iara','Aqui cada IAgente tem um trabalho: vendas, compras, relatórios. Quer que eu chame um para você ouvir?']]:[['rita','Oi! Eu sou a Rita e cuido dos pedidos de empresas.'],['rita','Quando chega uma encomenda grande, eu confiro a data, combino com as compras e só peço a sua aprovação.'],['iara','E eu acompanho tudo para nada ficar parado.']];
 if(s==='sabor'){const h=hotel();
  if(id==='rita'){const oi=h?[['rita',so?`Oi! Boa hora: o Hotel Serra Azul quer 400 salgados para ${dt(4)}, e o sinal já caiu.`:`Oi, gente! Estou com o Hotel Serra Azul: 400 salgados para ${dt(4)}, e o sinal já caiu.`]]:F.emb?[['rita','Oi de novo! O que mais vocês precisam?']]:[['rita','Oi! O pedido do Hotel Serra Azul já está encaminhado. Só falta acertar a embalagem com o Guilherme.']];
   if(tem('gui')&&!F.emb)return [...oi,...bandeja()];return h?[...oi,['rita','A cozinha dá conta. O que me preocupa é a embalagem, e isso é com o Guilherme.']]:oi}
  if(id==='gui'){if(tem('rita')&&!F.emb)return [['gui','Oi! Cheguei. O que vocês precisam?'],...bandeja()];
   return need('n1')?[['gui',so?'Oi! Estou parado há 5 dias por uma escolha: quem faz as embalagens de janeiro.':'Oi! Aproveito para perguntar das embalagens de janeiro.'],['gui','A Caixa Forte é 8% mais barata e leva 10 dias. A Embalabem entrega em 4.']]:[['gui','Oi! As compras estão em dia. Tem farinha para seis dias e as embalagens já estão pedidas.']]}
  if(id==='luna')return tem('rita')&&!F.fixo?(F.fixo=1,[['luna','Oi! Acabei de abrir o CRM. O Hotel Serra Azul é cliente antigo, e no mês passado o boleto não chegou para eles.'],['rita','Verdade, eu precisei reenviar. Desta vez mando o boleto junto com a confirmação.'],comb('O boleto vai junto com a confirmação do hotel','rita','bol'),['luna','E se eles pedirem de novo em 30 dias, eu aviso para oferecer um pedido fixo.'],comb('Luna avisa se o hotel pedir de novo','luna','fixo'),tarefa('Ver se o Hotel Serra Azul quer um pedido fixo por mês','luna',30,'fixo')]):[['luna',so?'Oi! Estou fechando o relatório de leads de dezembro. Quer um resumo?':'Oi, gente! Estou com o relatório de leads aberto, se precisarem de número.']];
  if(id==='otto')return tem('rita')&&!F.pos?(F.pos=1,[['otto','Oi! No dia seguinte à entrega eu pergunto ao hotel se deu tudo certo.'],comb('Otto liga para o hotel depois da entrega','otto','pos'),tarefa('Perguntar ao Hotel Serra Azul como foi a entrega','otto',5,'pos'),['rita','Ótimo. Qualquer reclamação, me avisa na hora.']]):[['otto','Oi! Voltei. Quer que eu retome as mensagens de pós-venda de hoje?']];
 }
 if(s==='viva'){if(id==='davi')return need('v1')?(tem('clara')?[['davi','Oi! É sobre sábado: a Dra. Lúcia não atende, e são 6 pacientes para remarcar.'],['clara','Terça e quarta de manhã têm horário livre. Cabe todo mundo.'],comb('Oferecer terça e quarta de manhã','clara','hor')]:[['davi','Oi! A Dra. Lúcia não atende neste sábado. São 6 pacientes.'],['davi','Posso remarcar para a semana que vem?']]):[['davi','Oi! As remarcações estão andando. Aviso quando todos confirmarem.']];
  if(id==='clara')return tem('davi')&&need('v1')?[['clara','Oi! Olhei a agenda: terça e quarta de manhã têm horário livre. Cabe todo mundo.'],comb('Oferecer terça e quarta de manhã','clara','hor'),['davi','Perfeito. Só preciso do seu ok para avisar os pacientes.']]:[['clara','Oi! A recepção está tranquila. Nove pacientes já confirmaram para amanhã.']]}
 if(id==='iara'){const L=window.PV?PV.items():[],n=L.length;return so?(n?[['iara',`Oi! ${PV.nTx(n)} ${n===1?'espera':'esperam'} você hoje.`],['iara',`Eu começaria por esta: ${L[0].s.charAt(0).toLowerCase()+L[0].s.slice(1)}.`]]:[['iara','Oi! Nada espera você agora. O que você quer resolver?']]):[['iara','Oi, gente! Fico só ouvindo e cuido das anotações.']]}
 return [[id,`Oi! Aqui é ${com(a)}, de ${a.role.charAt(0).toLowerCase()+a.role.slice(1)}. O que você precisa?`]]}
/* frase escrita pela pessoa */
function ouve(t){const q=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),a0=S.gente[0];
 const a=[IARA,...O().agents].find(x=>new RegExp('\\b'+x.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+'\\b').test(q));
 if(a&&!tem(a.id)){const r=impede(a);if(!r){chama(a.id);return null}return [[a0,`${r.t}. Dá para resolver em Chamar mais alguém.`]]}
 if(/tchau|encerr|deslig|era isso|so isso/.test(q))return fim().f();
 if(/aprov/.test(q)&&tem('rita')&&hotel())return aprova();
 const f=/caixa forte/.test(q)?'Caixa Forte':/embalabem/.test(q)?'Embalabem':'';if(f&&tem('gui')&&need('n1'))return compra(f);
 if(/combin|resum|anot/.test(q))return [[a0,S.comb.length?`Até agora: ${e(S.comb.map(x=>x.t.charAt(0).toLowerCase()+x.t.slice(1)))}.`:'Ainda não combinamos nada. Quando algo ficar certo, aparece em Combinado.']];
 if(/fazendo|andamento|trabalhando/.test(q))return [[a0,anda(AG(a0))]];
 return [comb(`Você pediu: ${t.length>90?t.slice(0,88).trim()+'…':t}`,'eu'),[a0,'Anotei do jeito que você falou. Fica no resumo desta ligação.']]}

/* ================= falar ================= */
/* cada letra tem um tempo; a legenda, a boca, a onda e a borda seguem o mesmo relógio */
const T_=c=>/[.!?]/.test(c)?330:/[,:;]/.test(c)?170:c===' '?32:47;
const V_=c=>{const l=c.toLowerCase().normalize('NFD')[0];return /[aeo]/.test(l)?.95:/[iu]/.test(l)?.62:/[.,!?:; ]/.test(l)?0:.3};
let pulou=0;
async function diz(id,txt,k){
 if(id!=='eu'&&!tem(id))return;S.quem=id;pulou=0;S.trans.push({id,t:txt});S.falas=(S.falas||0)+1;marca();legenda(id,txt);
 const ws=[...el.querySelectorAll('.lig-tx i')],c=[...txt],v=id==='eu'?null:$(`.lig-p[data-id="${id}"] iagente-vivo`),onda=$(`.lig-p[data-id="${id}"] .lig-on`)||(id==='eu'?$('.lig-eu'):null);
 const fimT=[];let t=0;c.forEach(x=>{t+=T_(x);fimT.push(t)});const f=id==='eu'?.62:1,tot=t*f;
 if(id!=='eu')BORDA.fala(cor(id));voz_(id,txt);let i=0,w=-1,nv=0,ch=0;const t0=performance.now();
 const wi=[];let n=0;c.forEach((x,j)=>{wi[j]=n;if(x===' ')n++});
 if(RM()){ws.forEach(x=>x.classList.add('v'));let r=0;while(r<Math.min(tot,4200)&&!pulou&&k===S.k){await dorme(120);r+=120}}
 else await new Promise(r=>{const passo=()=>{if(!S||k!==S.k||pulou){r();return}const a=(performance.now()-t0)/f;while(i<c.length&&fimT[i]<=a)i++;
   const at=Math.min(i,c.length-1);if(wi[at]!==w){for(let q=Math.max(0,w);q<=wi[at];q++)ws[q]&&ws[q].classList.add('v');w=wi[at]}
   nv+=((i<c.length?V_(c[at]):0)-nv)*.45;if(performance.now()-ch>70){ch=performance.now();if(v&&v.nivel)v.nivel(nv<.12?0:nv*.8);BORDA.voz(nv);if(onda)onda.style.setProperty('--v',nv.toFixed(2));if(mini&&!mini.hidden)mini.style.setProperty('--v',nv.toFixed(2))}
   if(i>=c.length){r();return}setTimeout(passo,34)};passo()});
 if(!S)return;ws.forEach(x=>x.classList.add('v'));if(v&&v.calar)v.calar();BORDA.voz(0);if(onda)onda.style.setProperty('--v',0);mini&&mini.style.setProperty('--v',0);
 if(k!==S.k||pulou){try{speechSynthesis.cancel()}catch(_){}}else await acabaVoz();
 if(S&&k===S.k){S.quem=null;marca()}}
/* uma fila por vez: quem chega depois interrompe com educação */
async function toca(L,k){k=k||++S.k;poe([]);for(const l of L||[]){if(!S||k!==S.k)return;if(typeof l==='function'){await l();if(!S||S.st!=='fala')return;continue}await diz(l[0],l[1],k);if(!S||k!==S.k)return;await dorme(RM()?200:360)}
 if(S&&k===S.k&&S.st==='fala')poe(escolhas())}
async function fala(txt,f){if(!S||S.st!=='fala')return;const k=++S.k;poe([]);await diz('eu',txt,k);if(!S||k!==S.k)return;await dorme(260);if(!S||k!==S.k)return;const r=f();if(r)toca(r)}

/* ---------- som: só depois de ligar no botão ---------- */
let ac=null;
function bip(ns,g){if(!S||!S.som)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;ns.forEach(([f,a,d])=>{const o=ac.createOscillator(),v=ac.createGain();o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,t+a);v.gain.linearRampToValueAtTime(g||.05,t+a+.02);v.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(v).connect(ac.destination);o.start(t+a);o.stop(t+a+d+.05)})}catch(_){}}
const TOQUE=[[523,0,.5],[659,.16,.6]],ENTRA=[[659,0,.25],[880,.1,.4]],SAI=[[587,0,.25],[392,.12,.45]];
const FEM=/luciana|joana|francisca|maria|thalita|fernanda|vitoria|vitória|leila|let[ií]cia|google/i,MAS=/felipe|daniel|ant[oô]nio|donato|eddy|reed|rocko|grandpa|f[aá]bio|julio|humberto|nicolau|valerio/i;
function vozDe(id){try{const L=speechSynthesis.getVoices().filter(v=>/^pt[-_]BR/i.test(v.lang)),a=AG(id),R=a&&a.pron==='ela'?FEM:MAS;return L.find(v=>R.test(v.name))||null}catch(_){return null}}
let falando=null;
function voz_(id,txt){falando=null;if(!S.som||id==='eu')return;const v=vozDe(id);if(!v)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang='pt-BR';u.rate=1.12;u.pitch={rita:.92,luna:1.08,iara:1,gui:.86,otto:1.04,bento:1.1}[id]||1;falando=u;u.onend=u.onerror=()=>{if(falando===u)falando=null};speechSynthesis.speak(u)}catch(_){falando=null}}
async function acabaVoz(){const t=performance.now();while(falando&&!pulou&&performance.now()-t<5000)await dorme(80)}

/* ================= desenho ================= */
const foto=(a,t)=>{const v=/iagentes\/(\w+)\//.exec(a.photo||''),src=a.photo||PHOTOS[a.name];if(!src)return `<span class="lig-ini" aria-hidden="true">${esc(initials(a.name))}</span>`;const im=`<img src="${src}" alt="" draggable="false">`;return v&&!t?`<iagente-vivo quem="${v[1]}">${im}</iagente-vivo>`:im};
const BAR='<i></i><i></i><i></i><i></i><i></i>';
const bt=(k,i,l,o)=>{o=o||{};return `<button type="button" class="lig-b ${o.c||''}" data-lig="${k}" ${o.p!=null?`aria-pressed="${o.p}"`:''} ${o.x!=null?`aria-expanded="${o.x}"`:''} aria-label="${o.al||l}"><span class="lig-bi">${ic(i)}</span><span class="lig-bl" aria-hidden="true">${l}</span></button>`};
function monta(){if(el)return;
 el=D.createElement('section');el.id='lig';el.setAttribute('role','dialog');el.setAttribute('aria-modal','false');el.hidden=true;el.tabIndex=-1;
 el.innerHTML=`<div class="lig-luz" aria-hidden="true"></div>
 <header class="lig-h"><div class="lig-tt"><b class="lig-n"></b><span class="lig-s"><span class="lig-st"></span><span class="lig-t num"></span></span></div>
  <button type="button" class="lig-cb" data-lig="notas" aria-expanded="false" hidden>${ic('list-checks','s')}<span>Combinado</span><b class="num"></b></button>
  <button type="button" class="lig-mn" data-lig="min" aria-label="Minimizar e continuar a ligação">${ic('minimize-2')}<span aria-hidden="true">Minimizar</span></button></header>
 <div class="lig-m"><div class="lig-g"></div><aside class="lig-nt" aria-label="Combinado nesta ligação" hidden><h3>Combinado</h3><ul></ul></aside></div>
 <div class="lig-f"><div class="lig-lg" data-lig="pula"></div><div class="lig-op" role="group" aria-label="O que você pode dizer"></div>
  <form class="lig-e" hidden><label class="sr" for="lig-in">Escreva o que você diria</label><input id="lig-in" autocomplete="off" placeholder="Escreva o que você diria" maxlength="200"><button type="submit" aria-label="Enviar">${ic('arrow-up')}</button></form></div>
 <footer class="lig-c"></footer>
 <div class="lig-tm" role="group" aria-label="Chamar mais alguém" hidden></div>
 <div class="lig-z" hidden></div><p class="sr" id="lig-vivo" aria-live="polite"></p>`;
 mini=D.createElement('div');mini.id='lig-mini';mini.hidden=true;mini.setAttribute('role','region');mini.setAttribute('aria-label','Ligação em andamento');
 el.setAttribute('data-a11y-skip','');mini.setAttribute('data-a11y-skip','');
 D.body.append(el,mini);
 /* texto maior ou frase mais longa: o retrato cede o espaço em vez de cobrir a legenda */
 if(window.ResizeObserver){let hm=0;new ResizeObserver(L=>{const h=Math.round(L[0].contentRect.height);if(S&&!S.min&&Math.abs(h-hm)>3){hm=h;medeG()}}).observe($('.lig-m'))}
 const cl=ev=>{const b=ev.target.closest('[data-lig]');if(!b||b.disabled)return;const f=X[b.dataset.lig];if(f)f(b,ev)};el.addEventListener('click',cl);mini.addEventListener('click',cl);
 $('.lig-e').addEventListener('submit',ev=>{ev.preventDefault();const i=$('#lig-in'),v=i.value.trim();if(!v){i.focus();return}i.value='';fala(v,()=>ouve(v))});
 }
/* a ligação ocupa a moldura; no celular, tudo abaixo da faixa do protótipo */
function lugar(){if(!el||!S)return;const f=D.querySelector('.frame'),st_=D.getElementById('strip'),sb=st_?Math.max(0,st_.getBoundingClientRect().bottom):0,ent=H.classList.contains('ent-open')||/^(entrada|login|criar-conta)$/.test(st.route);
 let r={l:0,t:sb,w:innerWidth,h:innerHeight-sb},ra='0';const cheia=MOB()||ent||!f;
 if(!cheia){const b=f.getBoundingClientRect();r={l:b.left,t:Math.max(b.top,0),w:b.width,h:Math.min(b.bottom,innerHeight)-Math.max(b.top,0)};ra=getComputedStyle(f).borderRadius}
 Object.assign(el.style,{left:r.l+'px',top:r.t+'px',width:r.w+'px',height:r.h+'px',borderRadius:ra});el.classList.toggle('cheia',cheia);
 const aberta=!S.min;BORDA.alvo=aberta?el:null;if(aberta&&!H.classList.contains('lig-aberta'))D.dispatchEvent(new Event('mouseleave'));/* a luz do vidro que seguia o ponteiro no cartão de baixo apaga: senão sobra por cima da ligação */H.classList.toggle('lig-aberta',aberta);H.classList.toggle('lig-mini',!!S.min);
 const m=D.getElementById('main');if(m&&!cheia)m.inert=aberta;
 if(S.min){const n=D.querySelector('.bnav');const pe=(n&&n.offsetHeight?innerHeight-n.getBoundingClientRect().top:0)+'px';mini.style.setProperty('--pe',pe);H.style.setProperty('--pe',pe)}
 medeG();BORDA.mede()}
/* o tamanho do retrato sai do espaço que sobra; todos do mesmo tamanho e sempre no mesmo lugar */
function medeG(){const g=$('.lig-g');if(!g||!S)return;const n=Math.max(1,S.gente.length+(S.vem?1:0)),lm=$('.lig-m'),b={width:lm.offsetWidth,height:lm.offsetHeight};if(!b.width)return;const mob=MOB(),gap=mob?10:16,nt=$('.lig-nt'),nw=!nt.hidden&&!nt.classList.contains('gaveta')?nt.offsetWidth+20:0;
 let cols=n,rows=1;if(mob&&n>1){cols=2;rows=Math.ceil(n/2)}const W=b.width-(nw?nw+20:0)-(mob?32:64),Hh=b.height-(mob?26:12);let h=(Hh-gap*(rows-1))/rows,w=h*.84;const mw=(W-gap*(cols-1))/cols;if(w>mw){w=mw;h=Math.min(h,w/(mob?.66:.78))}h=Math.min(h,560);w=Math.min(w,h*.92);
 g.style.setProperty('--w',Math.floor(w)+'px');g.style.setProperty('--hh',Math.floor(h)+'px');g.style.setProperty('--gap',gap+'px');const tot=cols*Math.floor(w)+gap*(cols-1)+2,livre=(b.width-tot)/2;g.style.maxWidth=tot+'px';/* fica no centro, junto da legenda; só cede o que o Combinado precisar */g.style.marginRight=(nw?Math.max(0,nw+20-livre)*2:0)+'px';
 g.querySelectorAll('iagente-vivo').forEach(v=>{v.e=0;v.suja=1});window.IAgenteVivo&&IAgenteVivo.acorda()}
/* quem já está na tela desliza para o novo lugar, sem esticar o rosto */
function desliza(f){const g=$('.lig-g'),antes=new Map([...g.children].map(x=>[x,x.getBoundingClientRect()]));f();medeG();if(RM())return;
 [...g.children].forEach(x=>{const a=antes.get(x),b=x.getBoundingClientRect();if(!a){/* quem chega espera os outros abrirem lugar */x.animate([{opacity:0,transform:'translateY(18px) scale(.94)'},{opacity:1,transform:'none'}],{duration:400,delay:antes.size?220:0,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});return}
  const s=Math.min(a.height/b.height,a.width/b.width)/* cabe dentro do lugar antigo: um não cobre o outro */,dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;if(Math.abs(dx)+Math.abs(dy)>1||Math.abs(s-1)>.01)x.animate([{transform:`translate(${dx}px,${dy}px) scale(${s})`},{transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.9,.2,1)'})})}
function gente(){const g=$('.lig-g'),L=[...S.gente,...(S.vem?[S.vem]:[])];
 desliza(()=>{[...g.children].forEach(x=>{if(!L.includes(x.dataset.id))x.remove()});L.forEach(id=>{let x=g.querySelector(`[data-id="${id}"]`);const a=AG(id);if(!x){x=D.createElement('figure');x.className='lig-p';x.dataset.id=id;x.style.setProperty('--c',cor(id));x.innerHTML=`<div class="lig-ft">${foto(a)}</div><span class="lig-an" aria-hidden="true"></span><figcaption><b>${esc(a.name)}</b><span class="lig-pc">${esc(a.role)}</span><span class="lig-on" aria-hidden="true">${BAR}</span></figcaption>`;g.append(x)}
  x.classList.toggle('vem',S.vem===id||S.st==='chama');x.classList.toggle('nao',S.st==='nao')})});marca()}
function marca(){if(!el||!S)return;const q=S.quem;/* a vez é sua: a borda quase some; volta quando um IAgente fala ou é chamado */if(q==='eu')BORDA.quieta(1);else if(q||S.vem)BORDA.quieta(0);el.querySelectorAll('.lig-p').forEach(x=>{const on=x.dataset.id===q;x.classList.toggle('on',on);x.classList.toggle('of',!!q&&q!=='eu'&&!on&&!x.classList.contains('vem'))});
 el.style.setProperty('--q',cor(q&&q!=='eu'?q:S.gente[0]||S.vem||'iara'));el.classList.toggle('fala',!!q);const eu=$('.lig-eu');if(eu)eu.classList.toggle('on',q==='eu'&&!S.mudo);
 /* quem ouve olha para quem fala */
 if(q&&q!=='eu'){const L=[...el.querySelectorAll('.lig-p')],i=L.findIndex(x=>x.dataset.id===q);L.forEach((x,j)=>{const v=x.querySelector('iagente-vivo');if(!v||j===i)return;v.ax=j<i?1:0;v.ay=.5;v.vago=performance.now()+2600;v.prox=Math.min(v.prox||1e12,performance.now()+300+Math.random()*900);window.IAgenteVivo&&IAgenteVivo.acorda()})}
 topo();miniD()}
function topo(){const L=S.gente.map(AG).filter(Boolean),v=S.vem&&AG(S.vem);$('.lig-n').textContent=S.st==='chama'?v.name:e(L.map(a=>a.name));
 const t=S.st==='chama'?`Chamando ${do_(v)==='da'?'a':'o'} ${v.name}`:S.st==='nao'?'Não atendeu':S.vem?`Chamando ${com(v)}`:S.quem==='eu'?'Você':S.quem?`${AG(S.quem).name} está falando`:S.ops&&S.ops.length?`${L.length>1?'Esperando':L[0].name+' espera'} você`:'Em ligação';
 $('.lig-st').textContent=t;$('.lig-t').textContent=S.t0?rel_(seg()):'';el.setAttribute('aria-label','Ligação com '+(e(L.map(a=>a.name))||v&&v.name))}
const seg=()=>S.t0?Math.round((Date.now()-S.t0)/1000):0;
function legenda(id,txt){const a=id==='eu'?{name:S.mudo?'Você escreveu':'Você'}:AG(id),b=$('.lig-lg');b.style.setProperty('--c',cor(id));b.className='lig-lg'+(id==='eu'?' eu':'');
 b.innerHTML=`<span class="lig-qm" aria-hidden="true">${esc(a.name)}</span><p class="lig-tx" aria-hidden="true">${txt.split(' ').map(w=>`<i>${esc(w)}</i>`).join(' ')}</p>`;$('#lig-vivo').textContent=`${a.name}: ${txt}`}
/* o botão que vai sumir devolve o foco para a ligação */
const guarda=b=>{if(b&&b.contains(D.activeElement))el.focus({preventScroll:true})};
function poe(L){if(!S)return;S.ops=L;if(L.length)BORDA.quieta(1);const b=$('.lig-op');guarda(b);b.innerHTML=L.map((x,i)=>`<button type="button" class="lig-o ${x.g?'g':''}" data-lig="op" data-i="${i}" style="--i:${i}">${x.id?`<span class="lig-of">${foto(AG(x.id),1)}</span>`:''}${esc(x.l)}</button>`).join('');el.classList.toggle('vez',!!L.length);topo();miniD();
 if(L.length&&window.__kbd&&!S.min&&(D.activeElement===D.body||D.activeElement===el))b.firstElementChild.focus({preventScroll:true})}
function barra(){const c=$('.lig-c'),fk=c.contains(D.activeElement)&&D.activeElement.dataset.lig;barra_(c);if(fk)(c.querySelector(`[data-lig=${fk}]`)||el).focus({preventScroll:true})}
function barra_(c){if(S.st==='chama'){c.innerHTML=bt('fim','phone','Cancelar',{c:'lig-fim',al:'Cancelar a ligação'});return}if(S.st!=='fala'){c.innerHTML='';return}
 c.innerHTML=bt('mudo',S.mudo?'mic-off':'mic',S.mudo?'Mudo':'Microfone',{c:'lig-eu'+(S.mudo?' lig-off':''),p:!!S.mudo,al:S.mudo?'Ligar o seu microfone':'Silenciar o seu microfone'})+bt('som',S.som?'volume-2':'volume-x','Som',{p:!!S.som,al:S.som?'Desligar o som':'Ligar o som'})+bt('esc','keyboard','Escrever',{x:!!S.esc,al:'Escrever em vez de falar'})+bt('time','user-plus','Chamar alguém',{c:'lig-mais',x:!!S.time,al:'Chamar mais alguém'})+bt('fim','phone','Encerrar',{c:'lig-fim',al:'Encerrar a ligação'})}
function notas(novo){const n=S.comb.length,cb=$('.lig-cb'),nt=$('.lig-nt'),largo=el.clientWidth>=1040;cb.querySelector('b').textContent=n;const f=()=>{cb.hidden=!n||largo;nt.classList.toggle('gaveta',!largo);nt.hidden=!n||(!largo&&!S.nt);cb.setAttribute('aria-expanded',!!S.nt)};
 if(nt.hidden&&n&&largo)desliza(f);else f();const ul=nt.querySelector('ul');while(ul.children.length>n)ul.lastChild.remove();for(let i=ul.children.length;i<n;i++){const c=S.comb[i],li=D.createElement('li');li.style.setProperty('--c',cor(c.who));li.innerHTML=`<span class="lig-ck">${ic('check','s')}</span><span>${esc(c.t)}</span>`;ul.append(li);if(novo&&!RM())li.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}
 if(novo&&!largo&&!RM())cb.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'})}
function time(){const b=$('.lig-tm');if(!S.time)guarda(b);b.hidden=!S.time;const x=$('[data-lig=time]');x&&x.setAttribute('aria-expanded',!!S.time);if(!S.time)return;
 const L=[IARA,...O().agents].filter(a=>!tem(a.id)&&a.id!==S.vem),cheio=S.gente.length>=4;
 b.innerHTML=`<div class="lig-tmh"><h3>Chamar mais alguém</h3><button type="button" class="lig-x" data-lig="time" aria-label="Fechar">${ic('x')}</button></div>${cheio?'<p class="lig-av">Cabem quatro IAgentes por ligação.</p>':''}<ul>${L.map(a=>{const r=impede(a);return `<li class="${r?'no':''}"><span class="lig-tf">${foto(a,1)}</span><span class="lig-tn"><b>${esc(a.name)}</b><span>${esc(r?r.c:a.role)}</span></span>${r&&r.tr?`<span class="lig-tr">${ic('lock','s')}Peça a um admin</span>`:`<button type="button" class="lig-o" data-lig="${r?'conserta':'chama'}" data-id="${a.id}" ${cheio&&!r?'disabled':''}>${r?esc(r.vai?'Abrir':r.l+' e chamar'):'Chamar'}</button>`}</li>`}).join('')}</ul>`;
 if(!RM())b.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'});if(window.__kbd)b.querySelector('button.lig-o:not([disabled])')?.focus()}
function miniD(){if(!mini||!S||mini.hidden)return;const L=[...S.gente,...(S.vem?[S.vem]:[])].map(AG).filter(Boolean),q=S.quem&&S.quem!=='eu'?AG(S.quem):null,k=L.map(a=>a.id).join();
 if(mini.dataset.k!==k){mini.dataset.k=k;mini.innerHTML=`<button type="button" class="lig-mo" data-lig="abre" aria-label="Voltar para a ligação"><span class="lig-mf">${L.slice(0,3).map(a=>`<span data-id="${a.id}" style="--c:${cor(a.id)}">${foto(a,1)}</span>`).join('')}</span><span class="lig-mt"><b></b><span></span></span></button><button type="button" class="lig-mb" data-lig="mudo"></button><button type="button" class="lig-mb lig-fim" data-lig="fim" aria-label="Encerrar a ligação">${ic('phone')}</button>`}
 mini.querySelectorAll('.lig-mf>span').forEach(x=>x.classList.toggle('on',x.dataset.id===S.quem));const u=S.trans[S.trans.length-1],vez=S.ops&&S.ops.length&&!S.quem;
 mini.classList.toggle('vez',!!vez);mini.querySelector('.lig-mt b').textContent=vez?'Esperando você':q?q.name:e(L.map(a=>a.name));mini.querySelector('.lig-mt span').textContent=vez?'Toque para responder':u&&S.quem?u.t:S.st==='chama'||S.vem?'Chamando':rel_(seg());
 const m=mini.querySelector('[data-lig=mudo]');m.hidden=S.st!=='fala';m.setAttribute('aria-pressed',!!S.mudo);m.setAttribute('aria-label',S.mudo?'Ligar o seu microfone':'Silenciar o seu microfone');const h=ic(S.mudo?'mic-off':'mic');if(m.dataset.m!==String(!!S.mudo)){m.dataset.m=!!S.mudo;m.innerHTML=h}}

/* ================= ações ================= */
let foco0=null;
function liga(id){id=id||'iara';const a=AG(id);if(!a)return;monta();
 if(S&&S.st==='fala'&&!tem(id)){/* já existe uma ligação: a pessoa entra nela */S.min&&abre();if(impede(a)){S.time=1;time()}else chama(id);return}
 if(S&&S.st==='fala'){abre();return}
 clearInterval(tk);foco0=D.activeElement;const som=S&&S.som;S={st:'chama',vem:id,gente:[],comb:[],tar:[],trans:[],fl:{},ops:[],k:0,min:0,som,of:O().id,visita:/^(entrada|login|criar-conta)$/.test(st.route)};
 if(st.pop)st.pop=null;if(st.chat&&st.chat.open&&!st.chat.dock){st.chat.open=false;render()}
 $('.lig-g').innerHTML='';$('.lig-nt ul').innerHTML='';$('.lig-nt').hidden=true;$('.lig-cb').hidden=true;$('.lig-z').hidden=true;$('.lig-tm').hidden=true;$('.lig-e').hidden=true;$('.lig-lg').innerHTML='';poe([]);el.classList.remove('acabou');
 el.hidden=false;mini.hidden=true;barra();lugar();gente();topo();if(!RM())el.animate([{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});el.focus({preventScroll:true});
 BORDA.fala(cor(id));bip(TOQUE);const k=++S.k;$('#lig-vivo').textContent=`Chamando ${com(a)}`;
 dorme(RM()?900:1900).then(()=>{if(!S||k!==S.k||S.st!=='chama')return;const r=impede(a);if(r){nao(a,r);return}atende(id,1)})}
function atende(id,primeira){S.vem=null;S.st='fala';S.gente.push(id);if(primeira)S.t0=Date.now();clearInterval(tk);tk=setInterval(()=>{if(!S||S.st!=='fala')return;const t=$('.lig-t');t.textContent=rel_(seg());if(!S.quem)miniD()},1000);
 gente();barra();bip(ENTRA);const v=$(`.lig-p[data-id="${id}"] iagente-vivo`);if(v&&v.gesto&&!RM())setTimeout(()=>v.gesto('sorriso',700),120);const k=++S.k;dorme(RM()?200:720).then(()=>{if(S&&k===S.k)toca(entra(id),k)})}
function chama(id){if(S.vem||tem(id)||S.gente.length>=4)return;const a=AG(id),k=++S.k;S.vem=id;S.time=0;time();poe([]);gente();BORDA.fala(cor(id));bip(TOQUE);$('.lig-lg').className='lig-lg';$('.lig-lg').innerHTML='';$('#lig-vivo').textContent=`Chamando ${com(a)}`;
 dorme(RM()?700:1500).then(()=>{if(!S||S.vem!==id)return;atende(id)})}
/* não atende: diz por quê e o que resolve */
function nao(a,r){S.st='nao';S.vem=null;S.gente=[a.id];gente();barra();BORDA.cala();const z=$('.lig-z');z.hidden=false;el.classList.add('acabou');z.className='lig-z lig-nz';
 z.innerHTML=`<h2>${esc(r.t)}</h2><p>${esc(r.x)}</p><div class="lig-za">${r.tr?`<span class="lig-tr">${ic('lock','s')}Peça a um admin para liberar</span>`:`<button type="button" class="btn p" data-lig="resolve" data-id="${a.id}">${esc(r.b)}</button>`}${a.id!=='iara'?`<button type="button" class="btn s" data-lig="iara">Falar com a Iara</button>`:''}<button type="button" class="btn g" data-lig="fecha">Fechar</button></div>`;
 $('#lig-vivo').textContent=`${r.t}. ${r.x}`;lugar();z.querySelector('button').focus({preventScroll:true})}
function encerra(){if(!S||S.st==='fim')return;const s=seg(),L=S.gente.map(AG).filter(Boolean);if(S.st==='chama'||!S.t0){fecha();return}S.k++;try{speechSynthesis.cancel()}catch(_){}bip(SAI);clearInterval(tk);S.st='fim';S.quem=null;S.vem=null;S.dur=s;
 S.tar.forEach(t=>{if(window.tkAdd)t.id=tkAdd({t:t.t,who:{t:'a',id:t.who},due:fData(plusDays(t.d)),orig:window.TK_ORI&&TK_ORI.ligacao?'ligacao':'iara',desc:`Combinado na ligação de ${fData(new Date())} com ${e(L.map(a=>a.name))}.`})});
 L.forEach(a=>{const c=convo(a.id);if(c)c.push({who:'sys',t:`Ligação de ${dur(s)}${S.comb.length?'. Combinado: '+S.comb.map(x=>x.t).join('; '):''}`})});
 BORDA.cala();if(S.comb.length)BORDA.pulso();if(S.min)abre();if(window.TKX&&/^tarefas?(-|$)/.test(st.route))render();resumo(L,s)}
function resumo(L,s){el.classList.add('acabou');poe([]);barra();S.time=0;time();$('.lig-nt').hidden=true;$('.lig-cb').hidden=true;$('.lig-lg').innerHTML='';$('.lig-e').hidden=true;const z=$('.lig-z'),n=S.comb.length,t=S.tar.filter(x=>x.id);z.hidden=false;z.className='lig-z lig-rz';
 z.innerHTML=`<div class="lig-rh"><span class="lig-rf" aria-hidden="true">${L.map(a=>`<span>${foto(a,1)}</span>`).join('')}</span><p>Ligação com ${esc(e(L.map(a=>a.name)))} · ${dur(s)}</p><h2 tabindex="-1">${n?`${n===1?'Uma coisa combinada':['','','Duas','Três','Quatro','Cinco','Seis','Sete'][n]?['','','Duas','Três','Quatro','Cinco','Seis','Sete'][n]+' coisas combinadas':n+' coisas combinadas'}`:'Nada ficou combinado'}</h2></div>
 ${n?`<ul class="lig-rl">${S.comb.map(c=>`<li style="--c:${cor(c.who)}"><span class="lig-ck">${ic('check','s')}</span><span>${esc(c.t)}</span></li>`).join('')}</ul>`:'<p class="lig-rv">Quando algo ficar certo numa ligação, aparece aqui e vira tarefa para quem ficou responsável.</p>'}
 ${t.length?`<h3>Virou tarefa</h3><ul class="lig-rt">${t.map(x=>{const a=AG(x.who);return `<li data-t="${x.id}"><span class="lig-tf">${foto(a,1)}</span><a href="#tarefa-${x.id}" data-lig="tarefa"><b>${esc(x.t)}</b><span>${esc(a.name)} · até ${fDia(plusDays(x.d))}</span></a><button type="button" class="lig-des" data-lig="des" data-id="${x.id}" aria-label="Desfazer a tarefa ${esc(x.t)}">Desfazer</button></li>`}).join('')}</ul>`:''}
 <details class="lig-tl"><summary>${ic('message-square','s')}Ler a conversa inteira</summary><div>${S.trans.map(x=>`<p style="--c:${cor(x.id)}"><b>${esc(x.id==='eu'?'Você':AG(x.id).name)}</b>${esc(x.t)}</p>`).join('')}</div></details>
 <div class="lig-za"><button type="button" class="btn p" data-lig="fecha">Concluir</button><button type="button" class="btn s" data-lig="denovo" data-id="${L[0].id}">${ic('phone','s')}Ligar de novo</button></div>`;
 lugar();z.scrollTop=0;/* nada nasce invisível: o resumo aparece inteiro e só assenta */if(!RM()){[...z.children].forEach((x,i)=>x.animate([{transform:`translateY(${10+i*5}px)`},{transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'}));z.querySelectorAll('.lig-rf>span').forEach((x,i)=>x.animate([{transform:'scale(1.22)'},{transform:'none'}],{duration:420,delay:i*40,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))}
 z.querySelector('h2').focus({preventScroll:true});$('#lig-vivo').textContent='Ligação encerrada'}
function fecha(){if(!S)return;S.k++;clearInterval(tk);try{speechSynthesis.cancel()}catch(_){}BORDA.cala();BORDA.alvo=null;S=null;H.classList.remove('lig-aberta','lig-mini');const m=D.getElementById('main');if(m)m.inert=false;if(H.classList.contains('ent-open'))D.getElementById('root').inert=true;mini.hidden=true;const z=()=>{el.hidden=true;$('.lig-g').innerHTML=''};
 if(RM()||el.hidden)z();else{const a=el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.985)'}],{duration:180,easing:'ease-in'});a.onfinish=()=>{if(!S)z()}}
 if(foco0&&foco0.isConnected)foco0.focus({preventScroll:true});BORDA.mede()}
function minimiza(ja){if(!S||S.min||S.st==='nao'||S.st==='fim')return;S.min=1;S.time=0;time();mini.hidden=false;mini.dataset.k='';lugar();miniD();const f=()=>{if(S&&S.min)el.hidden=true};
 if(RM()||ja)f();else{const b=mini.getBoundingClientRect(),a=el.getBoundingClientRect();el.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${Math.max(.2,b.width/a.width)})`}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)'}).onfinish=f;mini.animate([{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:320,delay:120,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'})}
 if(!ja)mini.querySelector('.lig-mo').focus({preventScroll:true})}
function abre(){if(!S||!S.min)return;S.min=0;el.hidden=false;mini.hidden=true;lugar();notas();marca();if(!RM())el.animate([{opacity:0,transform:'translateY(24px) scale(.97)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});el.focus({preventScroll:true})}
const X={
 min(){minimiza()},abre(){abre()},fim(){encerra()},fecha(){fecha()},pula(){if(S&&S.quem)pulou=1},
 op(b){const x=S.ops[+b.dataset.i];if(x)fala(x.l,x.f)},
 mudo(){S.mudo=!S.mudo;barra();miniD();$('#lig-vivo').textContent=S.mudo?'Seu microfone está mudo':'Seu microfone está ligado'},
 som(){S.som=!S.som;barra();if(S.som){try{speechSynthesis.getVoices()}catch(_){}bip(ENTRA)}else try{speechSynthesis.cancel()}catch(_){}$('[data-lig=som]').focus({preventScroll:true})},
 esc(){S.esc=!S.esc;$('.lig-e').hidden=!S.esc;barra();medeG();(S.esc?$('#lig-in'):$('[data-lig=esc]')).focus({preventScroll:true})},
 time(b){S.time=!S.time;time();if(!S.time)$('[data-lig=time]')?.focus({preventScroll:true})},notas(){S.nt=!S.nt;notas()},
 chama(b){const a=AG(b.dataset.id);S.time=0;time();fala(`Vou chamar ${com(a)}`,()=>{chama(a.id);return null})},
 conserta(b){const a=AG(b.dataset.id),r=impede(a);if(!r)return;r.f();if(r.vai)return;S.time=0;time();chama(a.id)},
 resolve(b){const a=AG(b.dataset.id),r=impede(a);if(r){r.f();if(r.vai)return}S=null;liga(a.id)},
 iara(){S=null;liga('iara')},denovo(b){const id=b.dataset.id;S=null;liga(id)},
 tarefa(){setTimeout(fecha,0)},
 des(b){const id=b.dataset.id,li=b.closest('li');window.tkDel&&tkDel(id);S.tar=S.tar.filter(x=>x.id!==id);if(/^tarefas?(-|$)/.test(st.route))render();const f=()=>{const ul=li.parentElement;li.remove();if(ul&&!ul.children.length){ul.previousElementSibling.remove();ul.remove()}};if(RM())f();else li.animate([{opacity:1},{opacity:0,transform:'translateX(12px)'}],{duration:200}).onfinish=f;$('#lig-vivo').textContent='Tarefa desfeita'}
};
/* ================= ligação com o resto ================= */
D.addEventListener('keydown',ev=>{if(!S||ev.key!=='Escape'||st.modal||st.palette||st.drawer||st.pop)return;if(S.min)return;ev.stopImmediatePropagation();ev.preventDefault();if(S.time){X.time();return}if(S.nt){X.notas();return}if(S.st==='chama')encerra();else if(S.st==='fala')minimiza();else fecha()},true);
let pr=0;const re=()=>{if(!S)return;cancelAnimationFrame(pr);pr=requestAnimationFrame(()=>{if(!S)return;lugar();if(S.st==='fala'&&!S.min)notas()})};addEventListener('resize',re);
/* 3.29.2.1 · a moldura da página pode mudar de largura sem a janela mudar (balão da Iara fechando, painel encaixado saindo, volta da tela cheia, com transição): enquanto a ligação está aberta, ela acompanha a moldura */
let lgk='';setInterval(()=>{if(!S||S.min||!el||el.hidden)return;const f=D.querySelector('.frame');if(!f)return;const b=f.getBoundingClientRect(),k=[b.left,b.top,b.width,b.height].map(Math.round).join();if(k!==lgk){lgk=k;re()}},120);
new MutationObserver(re).observe(D.getElementById('root'),{childList:true});
/* trocar de página ou de escritório não derruba a ligação: ela encolhe */
addEventListener('hashchange',()=>{if(!S)return;if(S.st==='fim'||S.st==='nao')fecha();else minimiza(1)});
{const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);if(S&&O().id!==S.of)fecha();return o}}
A['ag-call']=b=>{st.pop=null;if(D.querySelector('#root .pop'))render();liga(b.dataset.id)};A['chat-call']=()=>{/* 3.29.2 · ligação pelo balão: o balão fecha antes, para a ligação abrir inteira, como pelo cartão */const id=st.chat.agent;if(st.chat.open){const f=document.querySelector('.frame'),y=f?f.scrollTop:0,wy=scrollY;st.chat.open=false;st.pop=null;window.__semMoldura=1;render();window.__semMoldura=0;if(f)f.scrollTop=y;if(scrollY!==wy)scrollTo(0,wy);/* a troca de tela pode chegar um instante depois (transição): a ligação abre quando a moldura já tem a largura toda */const t0=performance.now();let lw=-1,ig=0;const espera=()=>{const ap=D.querySelector('.app'),f=D.querySelector('.frame'),wd=f?Math.round(f.getBoundingClientRect().width):0,solto=ap&&(ap.classList.contains('chat-float')||ap.classList.contains('docked'));const fr=f?innerWidth-f.getBoundingClientRect().right:0;ig=(!solto&&wd===lw&&(MOB()||fr<=40))?ig+1:0;lw=wd;if(ig<2&&performance.now()-t0<1800){setTimeout(espera,60);return}liga(id)};setTimeout(espera,60);return}liga(id)};
MODALS.call=m=>{const id=m.id;queueMicrotask(()=>{if(st.modal&&st.modal.k==='call'){st.modal=null;render()}liga(id)});return null};
delete A.callgo;
window.LIG={liga,abre,minimiza,encerra,fecha,impede,get s(){return S}};
})();
