/* Criar IAgente, do "Novo IAgente" até ele no ar.
   Quatro etapas, só o que é preciso para publicar: O trabalho, Quem é, O que sabe, Onde atende.
   À esquerda a Iara pergunta e já traz pronto; à direita está o IAgente, que ganha rosto na etapa 2 e confirma cada etapa com a própria voz.
   Nada aqui chama render() enquanto a pessoa responde. Fechar ou recarregar guarda tudo. Dados fictícios; a foto é simulada.
   Cena em js/nasce.js. Estilo em css/criar.css. */
{
const SS='ho-criar',N=['O trabalho','Quem é','O que sabe','Onde atende'];
const D=()=>st.cri,E=()=>document.getElementById('cri'),$=(s,r)=>(r||E()||document).querySelector(s),$$=(s,r)=>[...(r||E()||document).querySelectorAll(s)];
const P=d=>({ela:{o:'a',O:'A',e:'ela',E:'Ela',d:'da'},ele:{o:'o',O:'O',e:'ele',E:'Ele',d:'do'},neutro:{o:'',O:'',e:d.n||'o IAgente',E:d.n||'O IAgente',d:'de'}})[d.pron]||{};
const da=(d,n)=>`${P(d).d} ${n||d.n}`,ar=(d,n)=>((P(d).o?P(d).o+' ':'')+(n||d.n)),Ar=(d,n)=>((P(d).O?P(d).O+' ':'')+(n||d.n));
/* nome comprido: nos botões vai só o primeiro nome, e o cartaz e o campo diminuem a letra */
const curt=n=>n.length>12&&/\s/.test(n)?n.split(/\s+/)[0]:n,longo=n=>n.length>9?' lg':'';
/* ---------- o que a Iara sabe montar a partir do que a pessoa conta ---------- */
const IDE={
 sabor:[['clipboard-list','Anotar as encomendas que chegam no WhatsApp'],['message-circle','Responder dúvidas de cardápio, preço e horário'],['smile','Perguntar como foi a compra e cuidar de reclamação'],['wallet','Lembrar quem ainda não pagou']],
 saude:[['calendar-check','Marcar e confirmar consultas'],['message-circle','Tirar dúvidas sobre convênio e preparo'],['smile','Saber como o paciente está depois da consulta']],
 outro:[['message-circle','Responder as dúvidas de quem chega'],['calendar-check','Marcar horários e lembrar na véspera'],['handshake','Entender o que o cliente quer e pedir os dados do orçamento'],['wallet','Lembrar quem ainda não pagou']]};
const ideias=()=>{const o=O();return IDE[o.id==='sabor'||o.seg==='comida'?'sabor':o.id==='viva'||o.seg==='saude'?'saude':'outro']};
const MOD=[
 [/encomend|pedido|bolo|salgad/i,'Atendente de encomendas',['Anotar o pedido: o que, quanto e para quando','Confirmar dia e horário de retirada','Avisar a loja de cada encomenda'],'Não promete prazo sem a loja confirmar','Já sei o trabalho: anotar encomendas.'],
 [/marc|agend|consult|hor[aá]rio e lembr/i,'Agenda e confirmações',['Mostrar os horários livres e marcar','Remarcar quando a pessoa pedir','Lembrar na véspera'],'Não muda o horário de ninguém sem avisar','Já sei o trabalho: cuidar da agenda.'],
 [/pag|cobr|bolet|atrasad/i,'Contas a receber',['Lembrar antes do vencimento','Mandar o link para pagar','Combinar outra data quando a pessoa pedir'],'Não dá desconto sem o seu ok','Já sei o trabalho: lembrar quem não pagou.'],
 [/or[cç]ament|vend|lead|interess|comprar/i,'Atendente de vendas',['Entender o que o cliente precisa','Juntar os dados para o orçamento','Passar para o vendedor quem quer fechar'],'Não fecha preço sem o seu ok','Já sei o trabalho: receber quem quer comprar.'],
 [/reclam|depois da|p[oó]s|como foi/i,'Pós-venda',['Perguntar como foi','Registrar o que deu errado','Chamar uma pessoa quando for grave'],'Passa para uma pessoa quando o cliente reclamar','Já sei o trabalho: cuidar de quem comprou.'],
 [/.*/,'Atendente',['Responder as dúvidas mais comuns','Anotar o recado de quem pede retorno','Passar para a pessoa certa'],'Passa para uma pessoa quando não souber','Já sei o trabalho.']];
const TOM=[['leve','Leve','Simpático e leve. Trata o cliente por você.',d=>`Oi! Aqui é ${ar(d)}. Me conta o que você precisa?`],['direto','Direto ao ponto','Direto e objetivo. Frases curtas.',d=>`Oi, ${ar(d)} aqui. Como posso ajudar?`],['formal','Mais formal','Formal e atencioso. Trata por senhor ou senhora.',d=>`Bom dia. Sou ${ar(d)}. Em que posso ajudar?`]];
const tom=d=>TOM.find(t=>t[0]===d.tom)||TOM[0];
/* rostos: primeiro quem não trabalha em nenhum escritório aberto */
const ROS={ela:[['mel','Mel'],['clara','Clara'],['iris','Íris']],ele:[['teo','Téo'],['davi','Davi']]};ROS.neutro=[ROS.ela[0],ROS.ele[0],ROS.ela[2]];
const FOTO=k=>`img/iagentes/${k}/foto.webp`;
const nomeLivre=(n,id)=>!O().agents.some(a=>a.id!==id&&a.name.toLowerCase()===n.trim().toLowerCase());
const rostos=d=>{const u=O().agents.filter(a=>a.id!==d.id).map(a=>a.photo);const l=ROS[d.pron].filter(([k])=>!u.includes(FOTO(k)));return l.length?l:ROS[d.pron]};
const sugere=d=>(rostos(d).find(([k,n])=>nomeLivre(n,d.id))||[,'Lia'])[1];
const BASE=()=>{const v=O().agents.flatMap(a=>(a.b.sabe||{}).itens||[]),s=new Map();v.forEach(i=>{const n=i.n.replace(/ \(\d+\)$/,'');if(!s.has(n))s.set(n,i)});return [...s.values()].slice(0,3)};
const CAN=[['link','link','Link para conversar','Funciona na hora. É só mandar para o cliente.'],['wa','message-circle','WhatsApp','Responde no número da empresa.'],['site','globe','Chat do site','Um balão no seu site. Precisa colar um código, uma vez.'],['mail','mail','E-mail','Responde de um endereço seu.']];
const dado=(d,k)=>k==='wa'?d.wa:k==='mail'?d.mail:'';

/* ---------- guardar ----------
   Sem rosto ainda: fica guardado por time e aparece no Início. Com rosto: já é um rascunho, e o ponto onde parou mora nele. K0 = o que está aberto agora, para recarregar no meio. */
const K0=()=>SS+st.office+'!',KT=t=>SS+st.office+':'+t;
const poeS=(k,v)=>{try{v?sessionStorage.setItem(k,JSON.stringify(v)):sessionStorage.removeItem(k)}catch(e){}},leS=k=>{try{const d=JSON.parse(sessionStorage.getItem(k)||'null');return d&&d.step?d:null}catch(e){return null}};
const guarda=(open=1)=>{const d=D();if(!d||d.noar)return;const a=d.id&&AG(d.id);if(a){a.cri={...d};poeS(KT(d.team))}else if(d.txt.trim())poeS(KT(d.team),d);else poeS(KT(d.team));poeS(K0(),open?d:null)};
const esquece=()=>{const d=D();poeS(K0());if(d)poeS(KT(d.team))};
const novo=team=>({step:1,feito:0,team,txt:'',ent:0,role:'',tar:[],regra:'',diz:'',n:'',mexeu:0,pron:'ela',tom:'leve',foto:'',arq:[],novos:[],can:['link'],wa:'',mail:'',mais:[],id:''});
/* volta de onde parou com o que o rascunho tem hoje, mesmo que a pessoa tenha mudado algo na página dele */
const deNovo=a=>{const b=a.b,g=a.cri||novo(a.team),nomes=BASE().map(i=>i.n),I=b.sabe.itens,L=PRONTO.ligados(a),c=k=>(b.onde.canais||[]).find(z=>z.id===k),d={...g,id:a.id,team:a.team,n:a.name,role:a.role,pron:a.pron,foto:a.photo,ent:1,tar:[...b.faz.tarefas],regra:b.faz.regras[0]||'',mais:b.faz.regras.slice(1),tom:(TOM.find(t=>t[2]===b.quem.tom)||[g.tom])[0],arq:I.filter(i=>nomes.includes(i.n)).map(i=>i.n),novos:I.filter(i=>!nomes.includes(i.n)),wa:(c('wa')||{}).num||'',mail:(c('mail')||{}).num||'',viu3:1};
 d.can=CAN.map(x=>x[0]).filter(k=>k==='link'?L.includes('portal')||(!L.length&&!(b.onde.canais||[]).length):!!c(k));const f=PRONTO.falta(a)[0];d.step=f?({faz:1,quem:2,sabe:3,onde:4})[f.k]:5;d.feito=Math.max(d.feito||0,d.step-1);return d};
window.CRIAR={pendente:t=>leS(KT(t)),de:a=>a.status==='rascunho'&&a.cri?a.cri:null,regras:a=>{const d=D();if(d&&d.id===a.id){d.mais=a.b.faz.regras.slice(1);guarda()}},entende:t=>{const m=MOD.find(x=>x[0].test(t));return {role:m[1],tar:[...m[2]],regra:m[3],diz:m[4]}}};

/* ---------- as etapas ---------- */
const iara=t=>`<p class="cr-ia"><img src="img/iara.jpg" alt="Iara" width="44" height="44"><span>${t}</span></p>`;
const erro=id=>`<p class="cr-e" id="${id}" role="alert"></p>`;
const mk=`<i class="cr-mk" aria-hidden="true">${ic('check')}</i>`;
const Q={
1:d=>!d.ent?`${iara('Conte com as suas palavras. O resto eu monto e você confere.')}<h1 id="cr-t" tabindex="-1">O que esse IAgente vai fazer por você?</h1>
 <label class="sr" for="cr-w">O que ele vai fazer</label><textarea class="cr-g" id="cr-w" rows="1" data-act-input="cr-w" placeholder="Escreva aqui" maxlength="280" aria-describedby="cr-we">${esc(d.txt)}</textarea>${erro('cr-we')}
 <div class="cr-id"><p>Ou comece por uma ideia</p>${ideias().map(([i,t],k)=>`<button type="button" data-act="cr-ideia" data-i="${k}">${ic(i)}<span>${t}</span>${ic('arrow-right','s').replace('<svg','<svg class="ar"')}</button>`).join('')}</div><p class="cr-ou"><span>Já tem um?</span><button type="button" class="cr-tx sub" data-act="cr-loja">Escolher um pronto</button><button type="button" class="cr-tx sub" data-act="cr-traz">Trazer de outra plataforma</button></p>`
 :`${iara('Foi isto que entendi. Tire o que não servir.')}<h1 id="cr-t" tabindex="-1">É este o trabalho?</h1>
 <p class="cr-pd"><q>${esc(d.txt)}</q><button type="button" class="cr-tx sub" data-act="cr-reesc">Escrever de novo</button></p>
 <ul class="cr-li">${d.tar.map((t,i)=>`<li style="--i:${i}">${ic('check')}<span>${esc(t)}</span><button type="button" data-act="cr-tira" data-i="${i}" aria-label="Tirar: ${esc(t)}" data-tip="Tirar">${ic('x','s')}</button></li>`).join('')}<li class="nao" style="--i:${d.tar.length}">${ic('shield')}<span>${esc(d.regra)}</span></li></ul>${erro('cr-we')}`,
2:d=>`${iara(d.foto?'Pode mudar o nome e o jeito quando quiser. O rosto continua.':`Sugeri ${esc(sugere(d))}. Troque se já tiver um nome em mente.`)}<h1 id="cr-t" tabindex="-1">Quem vai cuidar disso?</h1>
 <div class="cr-linha"><div><label class="sr" for="cr-n">Nome do IAgente</label><input class="cr-g nome${d.n.length>12?' lg':''}" id="cr-n" data-act-input="cr-n" value="${esc(d.n)}" maxlength="24" autocomplete="off" spellcheck="false" aria-describedby="cr-ne">${erro('cr-ne')}</div>
 <div class="cr-seg" role="radiogroup" aria-label="Como tratar">${[['ela','Ela'],['ele','Ele'],['neutro','Neutro']].map(([v,l])=>`<label><input type="radio" name="cr-pr" value="${v}" ${d.pron===v?'checked':''} data-act-change="cr-pr">${l}</label>`).join('')}</div></div>
 <fieldset class="cr-fs"><legend>Como fala com o cliente</legend><div class="cr-op" id="cr-tons">${tonsH(d)}</div></fieldset>`,
3:d=>{const b=BASE();return `${iara(b.length?'Estes já estão no escritório e servem. Deixei marcados.':'Um arquivo já basta para começar: uma tabela de preços, um manual, as perguntas de sempre.')}<h1 id="cr-t" tabindex="-1">O que ${esc(ar(d))} precisa saber?</h1>
 <div class="cr-op cr-cx" style="margin-top:20px" id="cr-arqs">${arqsH(d,b)}</div>
 <div class="cr-mais"><label class="cr-tx"><input type="file" data-act-change="cr-up" multiple>${ic('upload','s')}Enviar arquivo</label><button type="button" class="cr-tx" data-act="cr-site">${ic('globe','s')}Ler um site</button></div><div id="cr-sw"></div>${erro('cr-ae')}`},
4:d=>`${iara(`Comece por um. Os outros você liga depois, na página ${P(d).d==='da'?'dela':'dele'}.`)}<h1 id="cr-t" tabindex="-1">Onde ${esc(ar(d))} vai atender?</h1>
 <div class="cr-op cr-cx" style="margin-top:20px" id="cr-cans">${cansH(d)}</div>${erro('cr-ce')}`,
5:d=>{const a=AG(d.id),I=PRONTO.itens(a),f=falta(d),o=PRONTO.depois(a),t=PRONTO.teste(a),R=resumo(d);return `${iara(f.length?'O resto está pronto e guardado como rascunho.':t?(t.bem===t.de&&!t.velho?`${P(d).E} foi bem no teste. Quando quiser, é só publicar.`:PRONTO.txTeste(a)+'. Vale testar de novo.'):'Ninguém de fora vê até você publicar. Quer ver antes como '+P(d).e+' se sai?')}<h1 id="cr-t" tabindex="-1">${f.length?`${esc(PRONTO.curto(a))} para ${esc(ar(d))} ir ao ar.`:`${esc(Ar(d))} já pode ir ao ar.`}</h1>
 <ul class="cr-li">${I.map((x,i)=>`<li class="${x.ok?'':'nao'}" style="--i:${i}">${ic(x.ok?'check':'circle')}<span>${x.ok?R[i]:`<b style="font-weight:500;color:var(--o-1)">${esc(x.f)}</b>`}</span></li>`).join('')}</ul>${!f.length&&o.length?`<p class="cr-opc">Se quiser, depois: ${esc(o.map(x=>x.t.charAt(0).toLowerCase()+x.t.slice(1)).join(', '))}.</p>`:''}`}
};
const conH=(d,k)=>{const z=k==='wa';return `<div class="cr-con" data-k="${k}"><div class="li"><label class="sr" for="cr-c-${k}">${z?'Número do WhatsApp, com DDD':'Endereço de e-mail'}</label><input class="cr-g" id="cr-c-${k}" ${z?'inputmode="tel" placeholder="(31) 90000-0004"':'inputmode="email" placeholder="atendimento@suaempresa.com.br"'} autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="cr-e-${k}"><button type="button" class="cr-b" data-act="cr-liga" data-k="${k}">Conectar</button></div>${erro('cr-e-'+k)}</div>`};
const cansH=d=>CAN.map(([k,i,n,t])=>{const on=d.can.includes(k),v=dado(d,k);return `<label><input type="checkbox" value="${k}" ${on?'checked':''} data-act-change="cr-can"><span class="cr-i">${ic(i)}</span><span class="cr-t"><b>${n}</b><small>${v&&on?`Conectado: ${esc(v)}`:t}</small></span>${mk}</label>${on&&!v&&(k==='wa'||k==='mail')?conH(d,k):''}`}).join('');
const tonsH=d=>TOM.map(([k,l,,f])=>`<label><input type="radio" name="cr-tom" value="${k}" ${d.tom===k?'checked':''} data-act-change="cr-tom"><span class="cr-t"><b>${l}</b><small>“${esc(f(d))}”</small></span>${mk}</label>`).join('');
const arqsH=(d,b)=>[...b.map(i=>[i.n,i.t,i.f||'Já está no escritório',d.arq.includes(i.n)]),...d.novos.map(i=>[i.n,i.t,i.f,1])].map(([n,i,f,on])=>`<label><input type="checkbox" value="${esc(n)}" ${on?'checked':''} data-act-change="cr-arq"><span class="cr-i">${ic(i)}</span><span class="cr-t"><b>${esc(n)}</b><small>${esc(f)}</small></span>${mk}</label>`).join('');
const resumo=d=>[esc(d.role),`${esc(d.n)}, jeito ${tom(d)[1].toLowerCase()}`,(n=>`${n} ${n===1?'fonte':'fontes'} para consultar`)(d.arq.length+d.novos.length),PRONTO.itens(AG(d.id))[3].tx];
/* o que falta vem da conta única (pronto.js), sobre o rascunho de verdade */
const falta=d=>d.id&&AG(d.id)?PRONTO.falta(AG(d.id)):[];
const rotulo=d=>({1:d.ent?'É isso':'Continuar',2:d.foto?'Continuar':`Conhecer ${d.n?ar(d,curt(d.n)):'o IAgente'}`,3:d.arq.length+d.novos.length?'Continuar':'Deixar para depois',4:d.can.length?'Continuar':'Deixar para depois',5:falta(d).length?falta(d)[0].b:'Publicar'})[d.step];
const pe=d=>`${d.step>1||d.ent?`<button type="button" class="cr-tx" data-act="cr-volta" aria-label="Voltar">${ic('arrow-left','s')}<span class="vt">Voltar</span></button>`:''}<span class="sp"></span>${d.step===2&&!d.foto?'<p class="cr-nt">Usa 25 créditos</p>':''}${d.step===5?`<button type="button" class="cr-tx cr-ts" data-act="cr-testa">${ic('play','s')}${d.id&&PRONTO.teste(AG(d.id))?'Testar de novo':'Testar antes'}</button>`:''}<button type="button" class="cr-b" data-act="cr-vai"><span>${esc(rotulo(d))}</span>${ic(d.step===5&&!falta(d).length?'rocket':'arrow-right','s')}</button>`;
const etapas=d=>N.map((n,i)=>{const k=i+1,ok=[d.ent&&d.feito>=1,d.foto,d.feito>=3&&(d.arq.length+d.novos.length),d.feito>=4&&d.can.length][i],on=d.step===k;return `<li class="${on?'on':ok?'ok':''}${ok&&d.nova===k?' novo':''}"><button type="button" ${on?'aria-current="step"':''} ${!on&&!(k<=d.feito+1)?'disabled':''} data-act="cr-et" data-k="${k}"><i>${ok&&!on?ic('check'):k}</i>${n}</button></li>`}).join('');

/* ---------- desenho ---------- */
let pal=null,pintado='';const chave=d=>[d.step,d.ent?1:0].join('|');
function sync(){if(st.cri&&st.cri.noar&&!E())st.cri=null;const d=D();let e=E();if(!d){if(e&&!e.classList.contains('sai'))e.remove();document.documentElement.classList.remove('cri-open');pintado='';pal=null;return}
 if(!e){const w=document.createElement('div');w.innerHTML=`<div id="cri" data-semsalvo role="dialog" aria-modal="true" aria-labelledby="cr-t"><section class="cr-l"><header class="cr-top"><p class="cr-n"></p><ol class="cr-et" aria-label="Etapas"></ol><button type="button" class="cr-x" data-act="cr-fecha" aria-label="Fechar e guardar" data-tip="Fechar e guardar">${ic('x')}</button></header><div class="cr-c"><div class="cr-q"></div></div><footer class="cr-f"><div class="cr-fb"></div></footer></section><section class="cr-r" aria-label="O IAgente"><div class="cr-p"></div><div class="cr-fala vaz" aria-live="polite"><b></b><p></p></div></section><div class="cr-ns"></div><button type="button" class="cr-tx cr-pula" data-act="cr-pula">Pular</button></div>`;e=w.firstChild;document.body.appendChild(e);document.documentElement.classList.add('cri-open');pintado='';
  pal=NASCE.monta(e.querySelector('.cr-p'),{luz:.3});if(d.foto)pal.pronta(d.foto);else palco(d)}
 if(chave(d)!==pintado)pinta(0)}
/* antes do rosto, a luz do palco sobe com o que já foi decidido */
function palco(d){if(!pal||d.foto)return;const k=d.step>=2?rostos(d)[0][0]:'';pal.vulto(d.step>=2?d.pron:'');pal.cor(d.step>=2?NASCE.COR[k]:'#8A8A8A');pal.luz(d.step>=2?.62:d.ent?.55:.3)}
let falaN=0;function fala(d,t){const f=$('.cr-fala'),n=++falaN;f.classList.toggle('vaz',!d.foto);$('b',f).textContent=d.foto?d.n:d.step===2?(d.n||''):d.ent?d.role:'';const p=$('p',f);
 if(!t){p.textContent=!d.foto&&d.ent?(d.step===2?d.role:`Time ${(TEAM(d.team)||{}).name||''}`):'';return}const v=pal&&pal.eu();if(v&&v.falar&&!NASCE.RM()){p.textContent='';v.falar(t,x=>{if(n===falaN)p.textContent=x})}else p.textContent=t}
const DIZ={3:d=>d.arq.length+d.novos.length?`Oi! Sou ${ar(d)}. Posso ler isto antes de começar?`:`Oi! Sou ${ar(d)}. Me dá alguma coisa para consultar?`,4:d=>{const n=d.arq.length+d.novos.length;return n?`Li ${n===1?'o que você me deu':`as ${n} fontes`}. Onde eu começo?`:'Sem nada para consultar, eu passo as dúvidas para você.'},5:d=>falta(d).length?'Estou quase lá.':'Pronto. É só me chamar.'};
function pinta(foco){const d=D(),q=$('.cr-q'),ant=+pintado.split('|')[0],nova=pintado==='',volta=ant>d.step;pintado=chave(d);
 q.innerHTML=Q[d.step](d);q.className='cr-q'+(nova?'':volta?' vem-e':' vem-d');q.parentNode.scrollTop=0;$('.cr-et').innerHTML=etapas(d);$('.cr-n').innerHTML=d.step>4?'<b>Tudo revisado</b>':`<b>${N[d.step-1]}</b> · ${d.step} de 4`;$('.cr-fb').innerHTML=pe(d);$('.cr-fb').dataset.p=d.foto&&d.step===2?0:d.step;E().classList.toggle('fim',d.step===5);d.nova=0;palco(d);fala(d,d.foto&&DIZ[d.step]?DIZ[d.step](d):'');
 if(foco){const f=innerWidth>900&&d.step===1&&!d.ent?$('#cr-w'):$('#cr-t');f&&f.focus({preventScroll:true})}}
{const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);sync();return out}}
const vai=(s,feito)=>{const d=D();if(feito){d.feito=Math.max(d.feito,feito);d.nova=feito}d.step=s;if(s===2&&!d.n)d.n=sugere(d);if(s===3&&!d.viu3){d.viu3=1;d.arq=BASE().map(i=>i.n)}guarda();pinta(1)};
const diz=(id,t,c)=>{const e=document.getElementById(id);if(e)e.innerHTML=t?ic('circle-alert','s')+esc(t):'';if(c){c.classList.toggle('bad',!!t);c.setAttribute('aria-invalid',t?'true':'false')}};
const pePinta=()=>{$('.cr-fb').innerHTML=pe(D())};

/* etapa 1: a Iara monta */
async function entende(){const d=D(),t=d.txt.trim();const m=MOD.find(x=>x[0].test(t));$('.cr-id')&&($('.cr-id').outerHTML='<p class="cr-pensa" role="status"><i></i><i></i><i></i>Montando o trabalho</p>');$('.cr-b').style.opacity=.4;await NASCE.dorme(NASCE.RM()?200:1100);if(D()!==d)return;d.role=m[1];d.tar=[...m[2]];d.regra=m[3];d.diz=m[4];d.ent=1;guarda();pinta(1)}
/* etapa 2: nasce */
let corre=0;
async function nasce(foto){const d=D(),n=++corre,e=E(),ns=$('.cr-ns'),ok=()=>n===corre&&D()===d;e.classList.remove('nasceu');e.classList.add('nasce');
 ns.innerHTML=`<p class="cr-fr" aria-hidden="true"></p><p class="cr-st" role="status">Fazendo o rosto ${esc(da(d))}. Leva alguns segundos.</p>`;pal.cor(NASCE.COR[NASCE.quem(foto)]);pal.vulto(d.pron);pal.espera();ns.tabIndex=-1;ns.focus({preventScroll:true});
 /* enquanto a foto é feita, as respostas da pessoa viram quem o IAgente é */
 const F=[d.tar[0],d.tar[1],`Fala de um jeito ${({leve:'leve',direto:'direto',formal:'formal'})[d.tom]}`].filter(Boolean),fr=$('.cr-fr',ns);
 for(const f of F){if(!ok())return;fr.innerHTML=`<span>${esc(f)}</span>`;await NASCE.dorme(NASCE.RM()?700:2450);if(d.pula)break}
 if(!ok())return;fr.innerHTML='';$('.cr-st',ns).textContent='';
 if(d.pula){pal.pronta(foto);chegou(d,foto)}else await pal.revela(foto,{aoOlhar:()=>ok()&&chegou(d,foto)});d.pula=0}
function chegou(d,foto){if(d.foto===foto&&E().classList.contains('nasceu'))return;d.foto=foto;if(!d.id)cria(d);else poe(d);d.feito=Math.max(d.feito,2);guarda();E().classList.remove('troca');E().classList.add('nasceu');const r=rostos(d).length>1;
 $('.cr-ns').innerHTML=`<div class="cr-nm${longo(d.n)}"><h1 tabindex="-1">${esc(d.n)}</h1><p class="cr-ro">${esc(d.role)}</p></div><div class="cr-ac"><button type="button" class="cr-b" data-act="cr-segue"><span>Continuar com ${esc(ar(d,curt(d.n)))}</span>${ic('arrow-right','s')}</button><span class="cr-dois">${r?`<button type="button" class="cr-tx" data-act="cr-outro">${ic('refresh-cw','s')}Outro rosto</button>`:''}<label class="cr-tx"><input type="file" accept="image/*" data-act-change="cr-foto">${ic('upload','s')}Enviar foto</label></span></div>`;$('.cr-ns .cr-b').focus({preventScroll:true})}
/* o rascunho existe desde que tem rosto: aparece no Início e na página dele */
const blocos=d=>({quem:{tom:tom(d)[2],voz:'Voz calma, português do Brasil'},faz:{tarefas:[...d.tar],regras:[d.regra,...(d.mais||[])].filter(Boolean)},sabe:{itens:[...BASE().filter(i=>d.arq.includes(i.n)),...d.novos],memoria:true},onde:{canais:d.can.filter(k=>k!=='link').map(k=>({id:k,n:CAN.find(c=>c[0]===k)[2],ok:!!dado(d,k),...(dado(d,k)?{num:dado(d,k)}:{})})),boas:tom(d)[3](d)},sozinho:{rotinas:[]}});
function cria(d){d.id=hoNewAgent({team:d.team,name:d.n,role:d.role,pron:d.pron,photo:d.foto,b:agentBlocks(blocos({...d,arq:[],novos:[],can:[]}))});const o=O();if(o.credits)o.credits.used+=25;poe(d)}
function poe(d){const a=d.id&&AG(d.id);if(!a)return;const de=a.name,b=blocos(d);delete b.sozinho;Object.assign(a,{name:d.n,role:d.role,pron:d.pron,photo:d.foto,saved:Date.now()});Object.assign(a.b,b);
 if(de!==d.n&&a.x){const c=a.x.cn;if(c){const p=c.p.first;delete a.x.cn;CN(a).p.first=p}if(a.x.os&&window.AGX)a.x.os=AGX.comNome(a.x.os,de,d.n)}
 /* o link para conversar existe quando a pessoa confirma onde atende: a página dele já nasce pronta */
 const p=CN(a).p;if(d.step>=4||d.feito>=4){if(d.can.includes('link')){p.first=false;p.on=true}else p.first=true}}
/* no ar: a mesma cena do nascimento, com a luz mais alta. Um próximo passo: mandar o link */
function publica(d){const a=AG(d.id),e=E(),link=d.can.includes('link'),t=PRONTO.ligados(a).map(k=>PRONTO.nomes[k]);poe(d);a.status='noar';a.pub=`${fData(new Date())}, ${now()}`;a.pubAt=Date.now();delete a.cri;esquece();d.noar=1;
 e.classList.remove('fim');e.classList.add('nasce','nasceu','noar');pal.luz(1);const v=pal.eu();if(v&&v.gesto)setTimeout(()=>v.gesto('sorriso',3200),350);
 $('.cr-ns').innerHTML=`<div class="cr-nm${longo(d.n)}"><h1 tabindex="-1">${esc(d.n)}</h1><p class="cr-ro cr-ar" role="status"><i aria-hidden="true"></i><span class="cr-lk">No ar${t.length?`, atendendo ${esc(PRONTO.por(a))}`:''}</span></p></div><div class="cr-ac">${link?`<button type="button" class="cr-b" data-act="cr-link"><span>Copiar o link</span>${ic('link','s')}</button><span class="cr-dois"><button type="button" class="cr-tx" data-act="cr-verpg">Ver a página ${P(d).d==='da'?'dela':'dele'}</button><button type="button" class="cr-tx" data-act="cr-inicio">Voltar ao Início</button></span>`:`<button type="button" class="cr-b" data-act="cr-verpg"><span>Ver a página ${P(d).d==='da'?'dela':'dele'}</span>${ic('arrow-right','s')}</button><span class="cr-dois"><button type="button" class="cr-tx" data-act="cr-inicio">Voltar ao Início</button></span>`}</div>`;
 $('.cr-ns .cr-b').focus({preventScroll:true})}
function fecha(ir){const e=E();corre++;st.cri=null;if(e){e.classList.add('sai');setTimeout(()=>e.remove(),240)}document.documentElement.classList.remove('cri-open');pintado='';pal=null;ir&&ir();render()}

const foca=()=>setTimeout(()=>{const f=D()&&(innerWidth>900&&D().step===1&&!D().ent?$('#cr-w'):$('#cr-t'));f&&f.focus({preventScroll:true})},60);
Object.assign(A,{
 'hm-newagent'(el){if(!can('editar')){toast(LOCK_EDIT);return}const t=el.dataset.team||(O().teams[0]||{}).id;st.modal=st.pop=null;st.cri=leS(KT(t))||novo(t);render();foca()},
 'cr-retoma'(el){const a=AG(el.dataset.id);if(!a||!can('editar'))return;st.modal=st.pop=null;st.cri=deNovo(a);render();foca()},
 'cr-fecha'(){const d=D(),tem=d.txt.trim();if(d.id)poe(d);if(tem)guarda(0);else esquece();fecha();if(d.noar){go('inicio');return}if(tem)toast(d.id?`${d.n} ficou como rascunho. Dá para continuar de onde parou.`:'Guardei onde você parou. Continue pelo Início.')},
 'cr-ideia'(el){const d=D();d.txt=ideias()[+el.dataset.i][1];$('#cr-w').value=d.txt;guarda();entende()},
 'cr-reesc'(){const d=D();d.ent=0;guarda();pinta(1)},
 'cr-tira'(el){const d=D(),i=+el.dataset.i;if(d.tar.length<2){diz('cr-we','Deixe pelo menos uma tarefa.');return}d.tar.splice(i,1);guarda();const li=el.closest('li');li.remove();$$('.cr-li button').forEach((b,k)=>b.dataset.i=k);$('#cr-t').focus({preventScroll:true})},
 'cr-volta'(){const d=D();if(d.step===1){d.ent=0;guarda();pinta(1)}else vai(d.step-1)},
 'cr-et'(el){const d=D(),k=+el.dataset.k;if(k===d.step)return;if(d.step===2&&!A.cr2())return;vai(k)},
 cr2(){const d=D(),i=$('#cr-n'),v=i?i.value.trim().replace(/\s+/g,' '):d.n;if(!v){diz('cr-ne','Dê um nome para continuar.',i);i.focus();return false}if(!nomeLivre(v,d.id)){diz('cr-ne',`Já existe ${v} neste escritório.`,i);i.focus();return false}d.n=v;return true},
 'cr-vai'(){const d=D();
  if(d.step===1){if(!d.ent){const w=$('#cr-w');d.txt=w.value.trim();if(d.txt.length<4){diz('cr-we','Escreva uma frase ou escolha uma ideia.',w);w.focus();return}entende();return}vai(2,1);return}
  if(d.step===2){if(!A.cr2())return;if(d.foto){poe(d);vai(3,2)}else nasce(FOTO(rostos(d)[0][0]));return}
  if(d.step===3){if(!(d.arq.length+d.novos.length))d.feito=Math.max(d.feito,3);poe(d);vai(4,3);return}
  if(d.step===4){for(const k of ['wa','mail']){const c=document.getElementById('cr-c-'+k);if(c&&c.value.trim()){A['cr-liga']({dataset:{k},segue:1});return}}poe(d);vai(5,4);return}
  poe(d);const f=falta(d)[0];if(!f){publica(d);return}
  if(f.tab==='bolha'){guarda(0);const id=d.id;fecha(()=>{CN(AG(id)).tab='bolha';st.sqGo='onde';go('agente-'+id)});return}
  vai({faz:1,quem:2,sabe:3,onde:4}[f.k])},
 'cr-liga'(el){const d=D(),k=el.dataset.k,i=document.getElementById('cr-c-'+k),v=i.value.trim(),g=v.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,''),ok=k==='wa'?g.length===10||g.length===11:/^\S+@\S+\.\S+$/.test(v);
  if(!ok){diz('cr-e-'+k,k==='wa'?'Confira o número: use DDD e 8 ou 9 dígitos.':'Confira o endereço.',i);i.focus();return}diz('cr-e-'+k,'',i);const b=i.closest('.cr-con').querySelector('.cr-b');b.textContent='Conectando…';b.disabled=true;i.readOnly=true;
  setTimeout(()=>{if(D()!==d||d.step!==4)return;d[k]=k==='wa'?`(${g.slice(0,2)}) ${g.slice(2,-4)}-${g.slice(-4)}`:v;poe(d);guarda();$('#cr-cans').innerHTML=cansH(d);pePinta();if(el.segue)vai(5,4);else{fala(d,k==='wa'?'WhatsApp conectado. Já posso responder por lá.':'E-mail conectado.');const c=$(`#cr-cans input[value=${k}]`);if(c)c.focus({preventScroll:true})}},NASCE.RM()?300:1300)},
 'cr-link'(el){const a=AG(D().id),t=`https://${X(a).pub}`,ok=()=>{el.querySelector('span').textContent='Link copiado';const l=$('.cr-ns .cr-lk');if(l)l.textContent=X(a).pub};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,()=>toast('Não deu para copiar. O link é '+X(a).pub)):ok()},
 'cr-verpg'(){const id=D().id;fecha(()=>go('agente-'+id))},'cr-inicio'(){fecha(()=>go('inicio'))},
 'cr-pula'(){const d=D();if(d)d.pula=1;const x=corre;setTimeout(()=>{if(corre===x&&D()===d&&!E().classList.contains('nasceu')){corre++;d.pula=0;const f=FOTO(rostos(d)[d.vez||0][0]);pal.pronta(f);chegou(d,f)}},120)},
 'cr-outro'(){const d=D(),r=rostos(d);d.vez=((d.vez||0)+1)%r.length;nasce(FOTO(r[d.vez][0]))},
 'cr-segue'(){const e=E();e.classList.remove('nasce','nasceu');$('.cr-ns').innerHTML='';vai(3,2)},
 'cr-site'(){const w=$('#cr-sw');if(w.firstChild){w.innerHTML='';return}w.innerHTML=`<label class="sr" for="cr-u">Endereço do site</label><input class="cr-g" style="margin-top:4px;font-size:19px!important" id="cr-u" inputmode="url" placeholder="www.suaempresa.com.br" autocapitalize="none" spellcheck="false">`;$('#cr-u').focus()},
 'cr-testa'(){const d=D();poe(d);guarda();ENSAIO.abre(d.id,()=>{if(D()===d){poe(d);guarda();pinta(1)}})},
 'cr-loja'(){fecha(()=>go('loja-iagentes'))},
 'cr-traz'(){const t=D().team;fecha(()=>{st.modal={team:t};A['hm-import']()})},
 /* a conversa com a Iara chega na mesma criação, com o pedido já entendido */
 'see-prop'(){const p=st.proposal;if(!p){A['hm-newagent']({dataset:{}});return}const d=novo(p.team);Object.assign(d,{txt:p.from,ent:1},CRIAR.entende(p.from));st.chat.open=false;st.modal=st.pop=null;if(st.route!=='inicio')go('inicio');st.cri=d;guarda();render();foca()}
});
Object.assign(INPUTS,{
 'cr-w'(el){D().txt=el.value;diz('cr-we','',el);guarda()},
 'cr-n'(el){const d=D();d.n=el.value.trim();d.mexeu=1;el.classList.toggle('lg',d.n.length>12);diz('cr-ne','',el);$('#cr-tons').innerHTML=tonsH(d);if(!d.foto)$('.cr-fala b').textContent=d.n;pePinta();guarda()}
});
Object.assign(CHANGES,{
 'cr-pr'(el){const d=D();d.pron=el.value;d.vez=0;if(!d.mexeu&&!d.foto){d.n=sugere(d);$('#cr-n').value=d.n;$('.cr-fala b').textContent=d.n;const s=$('.cr-ia span');if(s)s.textContent=`Sugeri ${d.n}. Troque se já tiver um nome em mente.`}$('#cr-tons').innerHTML=tonsH(d);palco(d);pePinta();guarda()},
 'cr-tom'(el){const d=D();d.tom=el.value;guarda();if(d.foto)fala(d,tom(d)[3](d))},
 'cr-arq'(el){const d=D(),v=el.value;if(el.checked)d.arq.push(v);else{d.arq=d.arq.filter(x=>x!==v);const n=d.novos.length;d.novos=d.novos.filter(x=>x.n!==v);if(n!==d.novos.length)el.closest('label').remove()}pePinta();guarda()},
 'cr-up'(el){const d=D();[...el.files].forEach(f=>{if(!d.novos.some(x=>x.n===f.name))d.novos.push({n:f.name,t:'file-text',f:'Enviado agora'})});el.value='';$('#cr-arqs').innerHTML=arqsH(d,BASE());pePinta();guarda()},
 'cr-can'(el){const d=D(),k=el.value;d.can=el.checked?[...d.can,k]:d.can.filter(x=>x!==k);d.can.sort((a,b)=>CAN.findIndex(c=>c[0]===a)-CAN.findIndex(c=>c[0]===b));$('#cr-cans').innerHTML=cansH(d);const c=el.checked&&document.getElementById('cr-c-'+k);(c||$(`#cr-cans input[value=${k}]`)).focus({preventScroll:!c});pePinta();guarda()},
 'cr-foto'(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const d=D();if(!d)return;E().classList.remove('nasceu');E().classList.add('troca');$('.cr-ns').innerHTML='<p class="cr-st" role="status">Colocando a sua foto</p>';pal.revela(r.result,{aoOlhar:()=>chegou(d,r.result)})};r.readAsDataURL(f)}
});
document.addEventListener('keydown',e=>{const d=D(),b=E();if(!d||!b||document.querySelector('#ens:not(.sai)'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();b.classList.contains('noar')?A['cr-inicio']():b.classList.contains('nasceu')?A['cr-segue']():b.classList.contains('nasce')?A['cr-pula']():A['cr-fecha']();return}
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches&&e.target.matches('#cr-u')){e.preventDefault();const v=e.target.value.trim().replace(/^https?:\/\//,'');if(!/^[^\s.]+(\.[^\s.]+)+/.test(v)){diz('cr-ae','Escreva o endereço completo, como www.suaempresa.com.br.',e.target);return}d.novos.push({n:v,t:'globe',f:'Lido agora'});$('#cr-sw').innerHTML='';diz('cr-ae','');$('#cr-arqs').innerHTML=arqsH(d,BASE());pePinta();guarda();return}
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches&&e.target.matches('#cr-w,#cr-n')){e.preventDefault();A['cr-vai']();return}
 if(e.key==='Enter'&&!e.isComposing&&/^cr-c-/.test(e.target.id||'')){e.preventDefault();A['cr-liga']({dataset:{k:e.target.id.slice(5)}});return}
 if(e.key==='Tab'){const F=$$('button,input,textarea').filter(x=>!x.disabled&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden');if(!F.length)return;const p=F[0],u=F[F.length-1],a=document.activeElement;if(!b.contains(a)){e.preventDefault();p.focus()}else if(e.shiftKey&&a===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&a===u){e.preventDefault();p.focus()}}
},true);
/* ---------- Gerar ou trocar foto: a mesma cena, com a cor dele. A foto só troca no "Usar esta foto" ---------- */
{const EST=['','style-pixar-3d','style-anime','style-aquarela','style-pixel','style-claymation'];let S=null;const F=()=>document.getElementById('nsf');
 const some=()=>{const e=F();if(!e)return;S=null;e.classList.add('sai');setTimeout(()=>e.remove(),240);document.documentElement.classList.remove('cri-open')};
 const opcoes=(a,s)=>s?[`img/styles/${EST[s]}.webp`]:[a.photo,...ROS[a.pron==='ela'||a.pron==='ele'?a.pron:'neutro'].map(([k])=>FOTO(k)).filter(f=>f!==a.photo&&!O().agents.some(x=>x.photo===f))].filter(Boolean);
 async function gera(){const s=S,a=s.a,e=F(),ns=e.querySelector('.cr-ns'),f=s.op[s.k%s.op.length],ok=()=>S===s&&s.n===n,n=++s.n;e.classList.remove('nasceu');
  ns.innerHTML=`<p class="cr-fr" aria-hidden="true"><span>${esc(a.role)}</span></p><p class="cr-st" role="status">Fazendo a foto nova ${esc(da(a,a.name))}. Leva alguns segundos.</p>`;ns.focus({preventScroll:true});
  s.pal.vulto(a.pron);s.pal.cor(NASCE.corDe(a.photo)||'#8A8A8A');s.pal.espera();const fim=()=>{if(!ok()||e.classList.contains('nasceu'))return;s.f=f;e.classList.add('nasceu');
   ns.innerHTML=`<div class="cr-nm${longo(a.name)}"><h1 tabindex="-1">${esc(a.name)}</h1><p class="cr-ro">${s.s?"Exemplo deste estilo":"Foto nova, ainda não trocada"}</p></div><div class="cr-ac"><button type="button" class="cr-b" data-act="nsf-usa"><span>Usar esta foto</span>${ic('check','s')}</button><span class="cr-dois">${s.op.length>1?`<button type="button" class="cr-tx" data-act="nsf-outra">${ic('refresh-cw','s')}Fazer outra</button>`:''}<button type="button" class="cr-tx" data-act="nsf-sai">Ficar com a de antes</button></span></div>`;ns.querySelector('.cr-b').focus({preventScroll:true})};s.fim=()=>{s.pal.pronta(f);fim()};
  await NASCE.dorme(NASCE.RM()?600:3600);if(ok()&&!e.classList.contains('nasceu'))await s.pal.revela(f,{aoOlhar:fim})}
 Object.assign(A,{
  'ag-gen'(el){const a=AG(el.dataset.id),s=(st.modal&&st.modal.s)||0;st.modal=null;render();const w=document.createElement('div');w.innerHTML=`<div id="nsf" class="nasce" role="dialog" aria-modal="true" aria-label="Foto nova ${esc(da(a,a.name))}"><section class="cr-r"><div class="cr-p"></div></section><div class="cr-ns" tabindex="-1"></div><button type="button" class="cr-tx cr-pula" data-act="nsf-pula">Pular</button></div>`;const e=w.firstChild;document.body.appendChild(e);document.documentElement.classList.add('cri-open');
   S={a,s,op:opcoes(a,s),k:0,n:0,pal:NASCE.monta(e.querySelector('.cr-p'))};gera()},
  'nsf-pula'(){S&&S.fim&&S.fim()},'nsf-outra'(){S.k++;gera()},'nsf-sai'(){some()},
  'nsf-usa'(){const {a,f}=S,ant=a.photo;some();if(f===ant){toast('Esta já é a foto atual.');return}a.photo=f;a.saved=Date.now();render();toast(`Foto ${da(a,a.name)} trocada`,()=>{a.photo=ant;render()})}});
 document.addEventListener('keydown',e=>{const b=F();if(!b)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();some();return}if(e.key==='Tab'){const L=[...b.querySelectorAll('button')].filter(x=>x.getClientRects().length),p=L[0],u=L[L.length-1],a=document.activeElement;if(!L.length)return;if(!b.contains(a)||(e.shiftKey&&a===p)){e.preventDefault();u.focus()}else if(!e.shiftKey&&a===u){e.preventDefault();p.focus()}}},true)}
/* no Início, o lugar de "Novo IAgente" mostra o que ficou pela metade */
{const p0=PAGES.inicio;PAGES.inicio=function(){const h=p0.apply(this,arguments),L=O().teams.map(t=>[t.id,leS(KT(t.id))]).filter(x=>x[1]&&x[1].txt);if(!L.length)return h;const t=document.createElement('template');t.innerHTML=h;
 L.forEach(([id,d])=>{const b=t.content.querySelector(`.tc-new[data-team="${id}"]`);if(!b)return;b.classList.add('cont');const k=feitasN(d);b.innerHTML=`<b>${esc(d.role||'Novo IAgente')}</b><span>Continuar de onde parou</span><span class="bar" aria-hidden="true">${N.map((_,i)=>`<i class="${i<k?'on':''}"></i>`).join('')}</span>`});return t.innerHTML}}
const feitasN=d=>[d.ent,d.foto,d.feito>=3,d.feito>=4].filter(Boolean).length;
{const r0=A.reset;A.reset=function(){try{Object.keys(sessionStorage).filter(k=>k.startsWith(SS)).forEach(k=>sessionStorage.removeItem(k))}catch(e){}return r0&&r0.apply(this,arguments)}}
/* recarregou no meio: volta de onde parou */
setTimeout(()=>{const g=leS(K0());if(g&&!st.cri&&!st.onb){if(g.id&&!AG(g.id))poeS(K0());else{st.cri=g;render()}}},0);
/* "crie um IAgente que..." na conversa com a Iara monta a partir do que a pessoa escreveu */
IARA_RULES.unshift((t,c,base)=>{if(!O().teams.length||!can('editar')||!(c&&c.kind==='criar')&&!(/(crie|criar|novo|nova|quero um|preciso de um)/i.test(t)&&/i?agente\b/i.test(t)))return null;const m=CRIAR.entende(t),k=rostos({pron:'ela',id:''})[0];st.proposal={team:(c&&c.team)||O().teams[0].id,name:nomeLivre(k[1])?k[1]:'Lia',role:m.role,pron:'ela',photo:FOTO(k[0]),from:t};return {...base,t:`${m.diz} Montei as tarefas e uma regra. Abra para conferir, escolher o rosto e colocar no ar.`,proposal:st.proposal}});
}
