/* v3.29 Criar escritório: quatro perguntas da Iara à esquerda; à direita, o Início de verdade do escritório novo, em miniatura, mudando a cada resposta.
   Nada aqui chama render() enquanto a pessoa responde: só muda o pedaço que mudou (sem piscar).
   O escritório é criado no "Terminar". Tudo simulado: ninguém recebe convite. Estilo em css/onboarding.css. */
{
const SEG=[['comida','Restaurante ou confeitaria','utensils-crossed'],['saude','Clínica ou consultório','heart-pulse'],['loja','Loja','store'],['serv','Serviços','briefcase'],['agencia','Agência ou escritório','building-2'],['outro','Outro','sparkles']];
const BGS=[['Azul','#0B1220','#1E3A8A'],['Verde','#06201C','#0F766E'],['Violeta','#1A0B24','#6D28D9'],['Vinho','#1F0A10','#9F1239'],['Âmbar','#1C1206','#B45309'],['Grafite','#111111','#3F3F46']];
/* quem a Iara sugere em cada negócio: chave, nome, função, o que faz (cartão), tarefas, regra, canais, primeira mensagem */
const AG_={
 vivi:{n:'Vivi',pron:'ela',role:'Atendente de WhatsApp',can:['wa']},nina:{n:'Nina',pron:'ela',role:'Agenda e confirmações',can:['wa']},sera:{n:'Sera',pron:'ela',role:'Recepcionista virtual',can:['site']},gus:{n:'Gus',pron:'ele',role:'Pós-venda',can:['wa','mail']},cadu:{n:'Cadu',pron:'ele',role:'Vendas',can:['wa','site']}};
const SUG={
 comida:[['vivi','Atende no WhatsApp e anota encomendas',['Responder dúvidas sobre cardápio, preço e horário','Anotar encomendas e passar para a equipe confirmar'],'Não promete prazo sem a equipe confirmar'],['nina','Confirma reservas e retiradas',['Marcar reservas e retiradas','Lembrar o cliente na véspera'],'Não muda o horário de ninguém sem avisar']],
 saude:[['nina','Marca e confirma consultas',['Marcar, remarcar e confirmar consultas','Lembrar o paciente na véspera'],'Não fala de diagnóstico nem de remédio'],['sera','Recebe quem chega pelo site',['Receber quem chega pelo site','Explicar como funciona a primeira consulta'],'Não fala de diagnóstico nem de remédio']],
 loja:[['vivi','Tira dúvidas e acompanha pedidos',['Responder dúvidas sobre produto, preço e entrega','Dizer onde está o pedido'],'Não dá desconto sem o seu ok'],['gus','Cuida de trocas e devoluções',['Abrir trocas e devoluções','Avisar o cliente em cada etapa'],'Passa para uma pessoa quando o cliente reclamar']],
 serv:[['nina','Agenda horários e lembra o cliente',['Marcar e remarcar horários','Lembrar o cliente na véspera'],'Não muda o horário de ninguém sem avisar'],['cadu','Responde pedidos de orçamento',['Entender o que o cliente precisa','Juntar os dados para o orçamento'],'Não fecha preço sem o seu ok']],
 agencia:[['sera','Recebe contatos novos pelo site',['Receber quem chega pelo site','Entender o projeto e o prazo'],'Não fecha preço sem o seu ok'],['cadu','Conversa com o interessado e marca reunião',['Entender o que o cliente precisa','Marcar a primeira reunião'],'Não fecha preço sem o seu ok']],
 outro:[['sera','Recebe e encaminha quem chega',['Receber quem chega pelo site','Passar para a pessoa certa'],'Passa para uma pessoa quando não souber'],['vivi','Atende no WhatsApp',['Responder as dúvidas mais comuns','Anotar o recado de quem pede retorno'],'Passa para uma pessoa quando não souber']]};
const STEPS=4,MAX=4,SS='ho-onb';
const D=()=>st.onb,$=(s,r)=>(r||document.getElementById('onb')||document).querySelector(s),$$=(s,r)=>[...(r||document.getElementById('onb')||document).querySelectorAll(s)];
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-still')}catch(e){return false}};
const art=a=>a.pron==='ela'?'a':'o',da=a=>a.pron==='ela'?'da':'do';
/* quem foi chamado na página de entrada vem primeiro */
const LIS=d=>{const T=(d.time||[]).map(x=>({k:x.k,n:x.n,d:x.d,pron:x.pron,role:x.role,foto:x.foto,can:['wa'],tar:[x.d],reg:'Passa para uma pessoa quando o cliente reclamar'})),S=SUG[d.seg||'outro'].map(([k,t,tar,reg])=>({k,...AG_[k],d:t,tar,reg,foto:`img/ag/store-${k}.jpg`}));return [...T,...S].slice(0,Math.max(2,Math.min(3,T.length+1)))};
const ACH=d=>d.ag&&d.ag!=='none'?LIS(d).find(x=>x.k===d.ag)||null:null;
const cor=d=>d.bg==='logo'&&d.lcor?['Cor do seu logo',...d.lcor]:BGS[d.bg]||BGS[0];
const nome=d=>d.n.trim()||'Seu escritório';
const mailOk=m=>/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(m);
const mails=d=>d.mails.map(m=>m.trim()).filter(Boolean);
const gente=m=>m.split('@')[0].replace(/[._-]+/g,' ').replace(/\b\p{L}/gu,c=>c.toUpperCase());
function mailErr(d,i){const m=d.mails[i].trim().toLowerCase();if(!m)return '';if(!m.includes('@'))return 'Falta o @ no e-mail.';if(!mailOk(m))return 'Confira o final, depois do @.';if(d.mails.findIndex(x=>x.trim().toLowerCase()===m)<i)return 'Esta pessoa já está na lista.';return ''}

/* ---------- o que foi preenchido fica guardado nesta aba, até para quem recarrega ou fecha ---------- */
const guarda=()=>{const d=D();try{if(!d||d.id)sessionStorage.removeItem(SS);else sessionStorage.setItem(SS,JSON.stringify({...d,open:1}))}catch(e){try{sessionStorage.setItem(SS,JSON.stringify({...d,logo:'',lcor:null,bg:d.bg==='logo'?0:d.bg,open:1}))}catch(e2){}}};
const lido=()=>{try{const d=JSON.parse(sessionStorage.getItem(SS)||'null');return d&&Array.isArray(d.mails)&&d.step>=1&&d.step<=4?d:null}catch(e){return null}};
const novo=()=>({step:1,n:'',seg:'',bg:0,logo:'',lcor:null,mails:[''],ag:''});

/* ---------- o escritório: o mesmo objeto serve à miniatura e à criação ---------- */
function monta(d,id){const n=nome(d),c=cor(d);
 return {id,name:n,unit:'Matriz',role:'dono',color:'#B0B0B0',ini:initials(n),owner:'Você',plan:'Essencial',credits:{used:0,limit:20000},goal:null,stage:0,seg:d.seg||'outro',novo:1,theme:{bg1:c[1],bg2:c[2],logoText:n,...(d.logo?{logo:d.logo}:{})},
  settings:{nome:n,regiao:'Brasil (São Paulo)',alcance:'rede',reten:'1 ano',ips:[],ipOn:false},teams:[{id:'atd',name:'Atendimento',gest:['Você'],users:['Você'],reach:'unidade',min:false,apps:[]}],agents:[],needs:[],clients:[],
  members:[{id:'x1',n:'Você',c:'Dono',r:'dono'},...mails(d).filter(mailOk).map((m,i)=>({id:'x'+(i+2),n:gente(m),c:'Convite enviado',r:'membro',mail:m}))],seats:5}}
const NCH={wa:'WhatsApp',site:'Chat do site',mail:'E-mail'};
function poeAg(a,o){hoNewAgent({team:'atd',name:a.n,role:a.role,pron:a.pron,photo:a.foto,b:agentBlocks({faz:{tarefas:[...a.tar],regras:[a.reg]},sabe:{itens:[],memoria:true},onde:{canais:a.can.map(k=>({id:k,n:NCH[k],ok:false})),boas:`Oi! Aqui é ${art(a)} ${a.n}, do atendimento de ${o.name}. Como posso ajudar?`},sozinho:{rotinas:[]}})})}
/* a ficha de um IAgente do escritório novo nasce em branco: nada da Carla, da farinha ou das encomendas de outro escritório */
function limpa(a,o){if(a.limpo)return;a.limpo=1;try{const x=window.XO&&XO(a);if(x){const f=a.b.faz.tarefas;
  Object.assign(x,{skills:f.map(t=>({n:t,d:'Escrita a partir do que você contou.',on:true})),mems:[],aprov:[],campos:[['Nome',true],['Telefone',true],['E-mail',false]],etapas:['Novo contato','Em conversa','Proposta','Fechado'],agendas:[],rel:[],hist:[['Você','criou o rascunho',0],['Iara','montou as respostas de início',0]],mcp:[],pessoas:[['Você','Dono','Edita']],iniciais:[a.b.onde.boas]});
  if(x.pers)x.pers.identidade=`${a.name} é ${art(a)} ${a.role.toLowerCase()} de ${o.name}.`,x.pers.motivacoes='Que ninguém saia sem resposta.';
  if(x.esc)Object.assign(x.esc,{quem:'Você',quando:['Cliente pede para falar com uma pessoa','Cliente reclama'],colegas:[]});
  if(Array.isArray(x.canais))x.canais=x.canais.map(c=>[c[0],c[1],c[1]==='Telefone'?'Precisa de um número':'Não conectado',false])}
  const b=window.b1D&&b1D(a);if(b){if(b.rot){b.rot.rules=[{ty:'transferir',to:'Você',tok:'pessoa',q:'Cliente pede para falar com uma pessoa ou reclama',cod:'atendimento',p:2,sla:15,tl:5,f:'escalar',j:{hist:1,crm:1,anx:1,res:1}}];b.rot.aprov=[{t:'Dar desconto',w:'Você aprova',on:1}]}if(b.qc){b.qc.hist=[];Object.values(b.qc.ready||{}).forEach(r=>{r.s='nt';r.n=0;r.d=0});if(b.qc.seg)b.qc.seg=b.qc.seg.map(s=>[s[0],s[1],'ainda sem conversas'])}if(b.voz)b.voz.clon=[]}}catch(e){}}

/* ---------- miniatura: o topo e o Início de verdade, desenhados para o escritório que ainda vai existir ---------- */
function telas(d){const real=d.id&&st.offices.find(o=>o.id===d.id),k={o:st.office,r:st.route,m:st.hmPanelMin,p:st.pop};let o=real,h='';
 if(!real){o=monta(d,'~previa');st.offices.push(o)}st.office=o.id;st.route='inicio';st.hmPanelMin=false;st.pop=null;
 try{if(!real){const a=ACH(d);if(a&&d.step>=4)poeAg(a,o)}h=topbar()+`<div class="frame"><main class="content">${PAGES.inicio()}</main></div>`}finally{if(!real)st.offices.splice(st.offices.indexOf(o),1);st.office=k.o;st.route=k.r;st.hmPanelMin=k.m;st.pop=k.p}
 const t=document.createElement('div');t.innerHTML=h;t.querySelectorAll('*').forEach(e=>{e.removeAttribute('id');e.removeAttribute('data-act');e.removeAttribute('data-tip');e.removeAttribute('for')});return t}
const PARTES=['.top .wordmark','.top .officebtn','.in-l','.in-r','.hx-th','section.tm'];
function mini(todo){const d=D(),s=$('.ob-s');if(!s||!d)return;const c=cor(d),e=document.getElementById('onb');e.style.setProperty('--pa',c[1]);e.style.setProperty('--pb',c[2]);const t=telas(d);
 /* o desenho de cada parte antes dos ajustes de tamanho: só anima a parte em que o conteúdo mudou de verdade */
 PARTES.forEach(q=>t.querySelectorAll(q).forEach(x=>{x.__h=x.outerHTML}));
 if(todo||!s.firstChild){s.replaceChildren(...t.childNodes);mede();return}
 PARTES.forEach(q=>{const A=[...s.querySelectorAll(q)],B=[...t.querySelectorAll(q)];if(A.length!==B.length){if(A[0]&&B.length){const p=A[0].parentNode;A.forEach(x=>x.remove());p.append(...B)}return}A.forEach((x,i)=>{if((x.__h||x.outerHTML)===B[i].__h)return;if(x.textContent!==B[i].textContent||!!x.querySelector('img')!==!!B[i].querySelector('img')||q!=='.top .wordmark'&&q!=='.top .officebtn')B[i].classList.add('ob-muda');x.replaceWith(B[i])})});mede()}
let miT=0;const mini2=()=>{clearTimeout(miT);miT=setTimeout(()=>{if(D())mini()},260)};
function mede(){const r=$('.ob-r'),s=$('.ob-s');if(!r||!s||r.classList.contains('abre'))return;const w=innerWidth,k=r.clientWidth/w;s.style.width=w+'px';s.style.height=r.clientHeight/k+'px';s.style.transform=`scale(${k})`;
 /* nome comprido: encolhe até um limite e depois corta com reticências, sem cobrir os ícones */
 const l=s.querySelector('.top .mid .logotext'),N=[...s.querySelectorAll('.top .tnav a')];N.forEach(e=>e.style.display='');if(!l)return;const X=e=>e.getBoundingClientRect();l.style.cssText='';const z0=parseFloat(getComputedStyle(l).fontSize),precisa=Math.min(l.scrollWidth,260);l.style.cssText='display:none';let livre;
 /* tela estreita: os últimos ícones saem para o nome caber, como no topo de verdade */
 const conta=()=>{const T=X(s.querySelector('.top')),L=[...s.querySelectorAll('.top>*:not(.mid),.top .tnav a')].filter(e=>e.offsetWidth&&!e.matches('.tnav')).map(X),dir=L.filter(q=>q.left>T.left+T.width*.5),esq=L.filter(q=>q.left<=T.left+T.width*.5),e=Math.max(T.left,...esq.map(q=>q.right)),f=Math.min(T.right,...dir.map(q=>q.left)),c=T.left+T.width/2;livre=Math.max(60,2*Math.min(c-e,f-c)/k-28)};conta();for(let i=N.length-1;i>3&&livre<precisa;i--){N[i].style.display='none';conta()}const of=s.querySelector('.top .officebtn');if(of){of.style.display='';conta();if(livre<precisa){of.style.display='none';for(let i=N.length-1;i>3;i--)N[i].style.display='';conta();for(let i=N.length-1;i>3&&livre<precisa;i--){N[i].style.display='none';conta()}}}
 l.style.cssText='';const z=z0,W=l.scrollWidth;if(W>livre){l.style.fontSize=Math.max(z*.62,z*livre/W)+'px';l.style.maxWidth=livre+'px'}}
addEventListener('resize',()=>D()&&mede());

/* ---------- as quatro perguntas ---------- */
const iara=t=>`<p class="ob-ia"><img src="img/iara.jpg" alt="Iara" width="44" height="44"><span>${t}</span></p>`;
const erro=(id,t)=>`<p class="ob-e" id="${id}" role="alert">${t?ic('circle-alert','s')+esc(t):''}</p>`;
const pedido=d=>d.pedido?`<p class="ob-pd"><small>Seu pedido</small>${esc(d.pedido)}</p>`:'';
const Q={
1:d=>`${iara('Oi, eu sou a Iara. Cuido do escritório junto com você. São quatro perguntas.')}<h1 id="ob-t" tabindex="-1">Como se chama o seu negócio?</h1>${pedido(d)}
 <label class="sr" for="onb-n">Nome do negócio</label><input class="ob-g" id="onb-n" data-act-input="onb-n" value="${esc(d.n)}" placeholder="Doce Encanto" maxlength="60" autocomplete="organization" aria-describedby="onb-ne">${erro('onb-ne','')}
 <fieldset class="ob-fs"><legend>O que vocês fazem?</legend><div class="ob-seg">${SEG.map(([k,l,i])=>`<label><input type="radio" name="onb-seg" value="${k}" ${d.seg===k?'checked':''} data-act-change="onb-seg">${ic(i)}<span>${l}</span></label>`).join('')}</div></fieldset>`,
2:d=>`${iara('A equipe inteira vai ver isto todo dia. Veja como fica enquanto escolhe.')}<h1 id="ob-t" tabindex="-1">Qual é a cara do lugar?</h1>
 <div class="ob-lb" id="ob-lb1">Logo</div><div id="ob-logo">${logoH(d)}</div>
 <fieldset class="ob-fs"><legend>Cor de fundo</legend><div class="ob-cor" id="ob-cor">${coresH(d)}</div></fieldset>`,
3:d=>`${iara('Cada pessoa recebe um convite e entra como membro. Você pode mudar isso depois.')}<h1 id="ob-t" tabindex="-1">Quem trabalha com você?</h1>
 <div class="ob-ms" id="ob-ms">${mailsH(d)}</div><p class="ob-nt">${ic('info','s')}Neste protótipo ninguém recebe convite.</p>`,
4:d=>`${iara(d.time&&d.time.length?`Para o que você pediu, eu começaria por ${d.time.map(x=>x.n).join(' e ')}.`:d.seg&&d.seg!=='outro'?`Para ${({comida:'quem vende comida',saude:'uma clínica',loja:'uma loja',serv:'quem presta serviço',agencia:'uma agência'})[d.seg]}, eu começaria por um destes.`:'Estes dois servem para qualquer negócio.')}<h1 id="ob-t" tabindex="-1">Quem começa primeiro?</h1>
 <p class="ob-p">IAgente é um colega digital: tem nome, função e conversa com os seus clientes. Só começa depois do seu ok.</p>
 <div class="ob-ags" role="radiogroup" aria-labelledby="ob-t" style="--n:${LIS(d).length}">${LIS(d).map(a=>`<label><input type="radio" name="onb-ag" value="${a.k}" ${d.ag===a.k?'checked':''} data-act-change="onb-ag"><img src="${a.foto}" alt=""><span><b>${a.n}</b>${esc(a.d)}</span><i aria-hidden="true">${ic('check','s')}</i></label>`).join('')}<label class="dep"><input type="radio" name="onb-ag" value="none" ${d.ag==='none'?'checked':''} data-act-change="onb-ag"><span>Escolho depois</span><i aria-hidden="true">${ic('check','s')}</i></label></div>`,
5:d=>{const a=ACH(d),n=mails(d).length;return `${iara(a?`${a.pron==='ela'?'A':'O'} ${a.n} já está no time, como rascunho. Falta ligar ${a.can[0]==='site'?'o chat do site':'o WhatsApp'} e entregar um arquivo para consulta.`:'O próximo passo é montar o primeiro IAgente. Eu ajudo.')}<h1 id="ob-t" tabindex="-1">Tudo pronto.</h1>
 <p class="ob-p">O escritório ${esc(nome(d))} está criado e é seu.${n?` ${n===1?'O convite da equipe está':`Os ${n} convites da equipe estão`} em Configurações, Pessoas.`:''}</p>`}
};
function logoH(d){return `<div class="ob-up ${d.logo?'tem':''}"><label class="ob-drop" for="onb-lf"><input type="file" id="onb-lf" accept=".png,.svg,.jpg,.jpeg,.webp,image/png,image/svg+xml,image/jpeg,image/webp" data-act-change="onb-logo" aria-describedby="onb-le">${d.logo?`<span class="ob-lg"><img src="${d.logo}" alt="Seu logo"></span><span>Trocar</span>`:`${ic('upload')}<span>Enviar o logo<small>PNG, SVG ou JPG, até 2 MB</small></span>`}</label>${d.logo?`<button type="button" class="ob-tx sub" data-act="onb-nologo">Usar o nome escrito</button>`:''}</div>${erro('onb-le','')}`}
function coresH(d){return [...(d.lcor?[['logo','Cor do seu logo',...d.lcor]]:[]),...BGS.map((b,i)=>[i,...b])].map(([v,l,a,b])=>`<label data-tip="${l}" style="--c1:${a};--c2:${b}"><input type="radio" name="onb-bg" value="${v}" ${String(d.bg)===String(v)?'checked':''} data-act-change="onb-bg" aria-label="${l}"><i aria-hidden="true">${ic('check','s')}</i></label>`).join('')}
const mailRow=(d,i)=>`<div class="ob-m"><span class="ob-mi" aria-hidden="true">${mailOk(d.mails[i].trim())?esc(initials(gente(d.mails[i].trim()))):ic('user','s')}</span><label class="sr" for="onb-m${i}">E-mail da pessoa ${i+1}</label><input id="onb-m${i}" type="text" inputmode="email" autocapitalize="none" data-act-input="onb-m" data-i="${i}" value="${esc(d.mails[i])}" placeholder="nome@empresa.com.br" autocomplete="off" spellcheck="false" aria-describedby="onb-me${i}">${erro('onb-me'+i,'')}</div>`;
const mailsH=d=>d.mails.map((m,i)=>mailRow(d,i)).join('')+(d.mails.length<MAX?`<button type="button" class="ob-tx" data-act="onb-mais">${ic('plus','s')}Mais uma pessoa</button>`:'<p class="ob-nt">O plano Essencial tem lugar para 5 pessoas, com você.</p>');
const rotulo=d=>{if(d.step===5)return 'Entrar no escritório';if(d.step===4)return 'Terminar';if(d.step===3){const n=mails(d).length;return n?`Convidar ${n===1?'1 pessoa':n+' pessoas'}`:'Continuar sem convidar'}return 'Continuar'};
const pe=d=>`${d.step>1&&d.step<5?`<button type="button" class="ob-tx" data-act="onb-back">${ic('arrow-left','s')}Voltar</button>`:''}<span class="sp"></span><button type="button" class="ob-b" data-act="${d.step===5?'onb-done':'onb-next'}"><span>${rotulo(d)}</span>${ic('arrow-right','s')}</button>`;
const passo=d=>{const n=Math.min(d.step,STEPS);$('.ob-n').innerHTML=d.step>STEPS?'':`<span class="sr">Passo </span>${n} de ${STEPS}`;$$('.ob-pg i').forEach((e,i)=>e.classList.toggle('on',i<n));const x=$('.ob-x'),t=d.step===5?'Entrar no escritório':'Fechar e guardar para depois';x.setAttribute('aria-label',t);x.dataset.tip=t};

/* ---------- desenho: a casca nasce uma vez; de um passo para o outro só o miolo troca ---------- */
let pintado='';const chave=d=>[d.step,d.pedido||'',(d.time||[]).map(t=>t.k).join()].join('|');
function sync(){const d=D();let e=document.getElementById('onb');
 if(!d||d.escondido){if(e&&!e.classList.contains('sai'))e.remove();document.documentElement.classList.remove('onb-open');pintado='';return}
 if(!e){const w=document.createElement('div');w.innerHTML=`<div id="onb" data-semsalvo role="dialog" aria-modal="true" aria-labelledby="ob-t"><section class="ob-l"><header class="ob-top"><img src="img/wordmark.png" alt="headoffice" width="250" height="46"><span class="sp"></span><span class="ob-n num"></span><button type="button" class="ob-x" data-act="onb-close">${ic('x')}</button></header><div class="ob-c"><div class="ob-q"></div></div><footer class="ob-f"><div class="ob-pg" aria-hidden="true">${'<i></i>'.repeat(STEPS)}</div><div class="ob-fb"></div></footer></section><section class="ob-r" aria-hidden="true" inert><div class="ob-s"></div></section></div>`;e=w.firstChild;const c=cor(d);e.style.setProperty('--pa',c[1]);e.style.setProperty('--pb',c[2]);document.body.appendChild(e);document.documentElement.classList.add('onb-open');solta(e);pintado='';if(window.ResizeObserver)new ResizeObserver(mede).observe($('.ob-r'))}
 if(chave(d)!==pintado)pinta(0)}
function pinta(foco){const d=D(),q=$('.ob-q');const volta=+pintado.split('|')[0]>d.step,nova=pintado==='';pintado=chave(d);q.innerHTML=Q[d.step](d);q.className='ob-q p'+d.step+(nova?'':volta?' vem-e':' vem-d');q.parentNode.scrollTop=0;$('.ob-fb').innerHTML=pe(d);passo(d);mini(nova);if(foco){const f=d.step===1?$('#onb-n'):d.step===3?$('#onb-m0'):$('#ob-t');f&&f.focus({preventScroll:true})}}
{const r0=render;window.render=render=function(){troca();const out=r0.apply(this,arguments);sync();return out}}
const vai=s=>{const d=D();d.step=s;if(s===4&&!LIS(d).some(a=>a.k===d.ag)&&d.ag!=='none')d.ag=LIS(d)[0].k;guarda();pinta(1)};
const diz=(id,t,campo)=>{const e=document.getElementById(id);if(!e)return;e.innerHTML=t?ic('circle-alert','s')+esc(t):'';if(campo){campo.setAttribute('aria-invalid',t?'true':'false');campo.classList.toggle('bad',!!t)}};

/* ---------- logo: escolha de arquivo de verdade, lido só aqui no navegador ---------- */
function lerLogo(f){if(!f)return;const d=D();const erroL=t=>{diz('onb-le',t)};
 if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type))return erroL('Esse arquivo não é uma imagem que eu consiga usar. Envie PNG, SVG ou JPG.');
 if(f.size>2*1048576)return erroL(`O arquivo tem ${(f.size/1048576).toFixed(1).replace('.',',')} MB. O limite é 2 MB.`);
 const r=new FileReader();r.onerror=()=>erroL('Não consegui abrir o arquivo. Tente de novo.');
 r.onload=()=>{const i=new Image();i.onerror=()=>erroL('Não consegui abrir o arquivo. Tente outro.');i.onload=()=>{if(D()!==d)return;const L=analisa(i);d.logo=r.result+'#'+L.tom;d.lcor=L.cor;if(d.lcor)d.bg='logo';else if(d.bg==='logo')d.bg=0;guarda();pintaLogo('#onb-lf')};i.src=r.result};r.readAsDataURL(f)}
/* tom do desenho (para aparecer no claro e no escuro) e cor principal (vira uma opção de fundo) */
function analisa(i){const out={tom:'cor',cor:null};try{const w=96,h=Math.max(8,Math.min(96,Math.round(96*(i.naturalHeight||60)/(i.naturalWidth||96)))),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0,w,h);const p=x.getImageData(0,0,w,h).data;let n=0,som=0,vaz=0;const H=Array(24).fill(0);
 for(let k=0;k<p.length;k+=4){if(p[k+3]<128){vaz++;continue}n++;const r=p[k]/255,g=p[k+1]/255,b=p[k+2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),s=M?(M-m)/M:0;som+=.2126*r+.7152*g+.0722*b;if(s>.35&&M>.25){let q=M===r?((g-b)/(M-m)+6)%6:M===g?(b-r)/(M-m)+2:(r-g)/(M-m)+4;H[Math.floor(q*4)%24]+=s*M}}
 const L=n?som/n:1,transp=vaz/(w*h)>.12;out.tom=!transp?'cor':L<.42?'dia':L>.72?'noite':'cor';const t=Math.max(...H);if(t>n*.04){const g=Math.round((H.indexOf(t)+.5)*15);out.cor=[`hsl(${g} 60% 8%)`,`hsl(${g} 62% 30%)`]}}catch(e){}return out}
function pintaLogo(foco){const d=D();$('#ob-logo').innerHTML=logoH(d);$('#ob-cor').innerHTML=coresH(d);mini();const f=$(foco);f&&f.focus({preventScroll:true})}
function solta(e){let n=0;const tem=x=>D()&&D().step===2&&[...(x.dataTransfer?x.dataTransfer.types:[])].includes('Files');
 e.addEventListener('dragenter',x=>{if(tem(x)){n++;e.classList.add('arr')}});e.addEventListener('dragleave',x=>{if(tem(x)&&--n<=0){n=0;e.classList.remove('arr')}});e.addEventListener('dragover',x=>{if(tem(x))x.preventDefault()});e.addEventListener('drop',x=>{if(tem(x)){x.preventDefault();n=0;e.classList.remove('arr');lerLogo(x.dataTransfer.files[0])}});
 e.addEventListener('focusout',x=>{const t=x.target;if(t.id&&/^onb-m\d$/.test(t.id)&&D()&&D().step===3)diz('onb-me'+t.dataset.i,mailErr(D(),+t.dataset.i),t)});
 e.addEventListener('animationend',x=>{if(x.target.classList.contains('ob-muda'))x.target.classList.remove('ob-muda')})}

/* ---------- criar, entrar e o que o escritório novo não herda ---------- */
function cria(d){if(d.id&&st.offices.some(o=>o.id===d.id))return;const id='o'+Date.now().toString(36),o=monta(d,id),ant=st.office;d.id=id;st.offices.push(o);st.office=id;const a=ACH(d);if(a){poeAg(a,o);o.agents.forEach(x=>limpa(x,o))}
 st.m[id+':chn']={conn:{wa:{on:0,id:'Ainda não conectado',wk:0},ig:{on:0,id:'Ainda não conectado',wk:0},site:{on:0,id:'Ainda não instalado',wk:0},mail:{on:0,id:'Ainda não conectado',wk:0},tel:{on:0,id:'Precisa de um número',wk:0}},ig:{}};
 st.convos[id+':iara']=chatSeed('',[['ag',`Oi! ${o.name} está no ar e eu estou por aqui. ${passos(o)}`],['ag','Quer que eu te leve até lá?']]);
 st.office=ant;troca.de=ant;guarda()}
/* o próximo passo do escritório novo, em uma frase */
function passos(o){const a=o.agents[0];if(!a)return 'O primeiro passo é criar um IAgente: conte o que ele vai fazer e eu monto.';if(a.status==='rascunho'){if(window.PRONTO)return PRONTO.frase(a)+(PRONTO.falta(a).length?'':' Faça um teste e publique.');const c=(a.b.onde.canais||[]).find(c=>!c.ok);if(c)return `O primeiro passo é ligar ${c.id==='site'?'o chat do site':c.id==='mail'?'o e-mail':'o WhatsApp'} ${da(a)} ${a.name}. Depois, dê um arquivo para ${a.pron==='ela'?'ela':'ele'} consultar e coloque no ar.`;if(!a.b.sabe.itens.length)return `Falta dar um arquivo para ${art(a)} ${a.name} consultar, como uma tabela de preços. Depois é só colocar no ar.`;return `${a.pron==='ela'?'A':'O'} ${a.name} está quase no ar. Faça uma conversa de teste e publique.`}
 if(o.members.length<2)return 'O próximo passo é convidar quem vai responder clientes com você.';return `${a.pron==='ela'?'A':'O'} ${a.name} já está no ar. O próximo passo é definir uma meta para o escritório.`}
IARA_RULES.unshift((t,c,base)=>{const o=O();if(!o.novo||(c&&c.kind==='criar')||!/primeiro\?|fazer primeiro|precisa de mim|pr[oó]ximo passo|por onde (eu )?come/i.test(t))return null;const a=o.agents[0];return {...base,t:passos(o),link:!a?['inicio','Abrir o Início']:a.status==='rascunho'?['agente-'+a.id,`Abrir ${art(a)} ${a.name}`]:o.members.length<2?['config-membros','Convidar a equipe']:['inicio','Abrir o Início']}});
/* histórico da Iara e avisos não lidos são de cada escritório */
const POR={};function troca(){const o=O();if(!o)return;const de=troca.de;if(de===undefined){troca.de=st.office;return}if(de===st.office)return;const era=st.offices.find(x=>x.id===de);POR[de]={ix:st.ix,u:st.iaraUnread};troca.de=st.office;const v=POR[st.office];
 if(v){st.ix=v.ix;st.iaraUnread=v.u}else if(o.novo){st.ix={cur:'agora',view:'conv',panel:true,q:'',draft:'',busy:null,open:{},list:[{id:'agora',t:'Conversa de agora',g:'Hoje',live:1}],msgs:{},pan:{}};st.iaraUnread=1}else if(era&&era.novo){st.ix=undefined;st.iaraUnread=0}}
/* na página do IAgente de um escritório novo, as duas interações de exemplo dão lugar só ao que aconteceu */
{const p0=PAGES['agente-'],BOTAO={comida:['🛍️','Quero fazer um pedido','🕐','Qual o horário de hoje?'],saude:['🗓️','Quero marcar uma consulta','🕐','Qual o horário de atendimento?'],loja:['🛍️','Quero saber de um produto','📦','Onde está o meu pedido?'],serv:['🗓️','Quero marcar um horário','💬','Quero um orçamento'],agencia:['💬','Quero falar de um projeto','🗓️','Quero marcar uma reunião'],outro:['💬','Tenho uma dúvida','🕐','Qual o horário de atendimento?']};
 const limpaX=(a,o)=>{const x=a.x;if(!x)return;Object.assign(x,{proc:[{n:'Passar para uma pessoa',p:['Entende o que o cliente precisa','Resume a conversa em uma frase','Passa para você responder']}],resp:[],follow:[],sug:'',treino:[],bases:[{n:'Clientes',l:'Só lê'}],setup:(x.setup||[]).filter(q=>!/encomenda/.test(q[0])).map(q=>[q[0].replace('da loja','de atendimento'),'Ainda sem resposta'])});
  const b=window.b1D&&b1D(a);if(b&&b.ini){const B=BOTAO[o.seg]||BOTAO.outro;b.ini.btns=[0,2].map(i=>({e:B[i],t:B[i+1],int:'Dúvida',vis:'Sempre',quem:'Todos',uso:0}));b.ini.msgs=[{t:`Oi, {{cliente.nome}}! Sou ${art(a)} ${a.name}, da {{empresa.nome}}. Como posso ajudar?`,d:0,q:'Sempre'}]}};
 const TROCA=[['Oi, vocês fazem encomenda para sábado?','Oi! Queria saber como funciona.'],['Quer ver o cardápio de hoje?','Posso ajudar com alguma coisa?'],['Quero sim','Quero saber o horário'],['Aqui está 🍰','Abrimos às 9h.'],['Vocês fazem bolo para sábado?','Vocês atendem no sábado?'],['Fazemos! Para quantas pessoas?','Atendemos! Quer marcar um horário?'],['Umas 30','Quero, de manhã'],['Tem pão de queijo hoje?','Que horas vocês abrem?'],['Tem! Sai do forno às 16h.','Abrimos às 9h.'],['Ofereça o bolo do dia quando falarem de encomenda','Pergunte o nome antes de responder'],['para a Carla','para mim'],['Na Loja há IAgentes prontos para vendas, encomendas e cobrança.','Na Loja há IAgentes prontos para vendas, agenda e cobrança.'],['Responde no número da loja','Responde no seu número'],['Grupo da loja','Grupo da equipe'],['canal da loja no Telegram','canal da equipe no Telegram'],['Orçamento de festa','Orçamento'],['<b>Juliana</b>','<b>Cliente novo</b>'],['Juliana Prado','Maria'],['class="jp">JP','class="jp">M'],['Juliana','Maria'],['Encomenda 1043','Dúvida sobre prazo']];
 if(p0)PAGES['agente-']=function(id){let h=p0.apply(this,arguments);const o=O();if(!o||!o.novo)return h;const a=o.agents.find(x=>x.id===id);if(a&&a.x&&!a.limpoX){a.limpoX=1;limpaX(a,o);h=p0.apply(this,arguments)}
  TROCA.forEach(([x,y])=>{h=h.split(x).join(y)});const t=document.createElement('template');t.innerHTML=h;
  t.content.querySelectorAll('#b-interacoes .ag-bb>*').forEach(e=>{if(/Atendeu Juliana Prado|para Carla Mendes/.test(e.textContent))e.remove()});
  t.content.querySelectorAll('.b1-pill').forEach(e=>{const v=e.textContent.trim();if(/^(Otto|Luna) \(/.test(v))e.remove();else if(v==='Carla Mendes')e.outerHTML=e.outerHTML.replaceAll('Carla Mendes','Você')});
  if(a&&a.x){const n=a.x.setup.length,q=a.x.setup.filter(z=>z[1]!=='Ainda sem resposta').length;t.content.querySelectorAll('.badge.num,.ag-sec h3 .num').forEach(e=>{if(e.textContent===`${n} de ${n} respondidas`)e.textContent=`${q} de ${n} respondidas`;else if(e.textContent===`${n} de ${n}`){e.textContent=`${q} de ${n}`;const s=e.closest('.ag-sec'),i=s.querySelector('.progress i'),p=s.querySelector('p.small');if(i)i.style.width=q/n*100+'%';if(p)p.remove()}})}
  h=t.innerHTML;return h.replace('4 nesta semana','2 até agora')}}
{const n0=window.hoNewAgent;if(n0)window.hoNewAgent=function(p){const id=n0.apply(this,arguments),o=O();if(o&&o.novo&&o.id!=='~previa'){const a=AG(id);a&&limpa(a,o)}return id}}

/* entrar: a miniatura cresce até virar a tela de verdade */
function entra(){const d=D(),e=document.getElementById('onb'),id=d.id;const fim=()=>{st.onb=null;try{sessionStorage.removeItem(SS)}catch(x){}st.office=id;st.intro=true;st.modal=st.drawer=st.pop=null;go('inicio');if(st.route==='inicio')render()};
 if(!e||RM()||innerWidth<901){if(e&&!RM()){e.classList.add('sai');fim();setTimeout(()=>e.remove(),260);document.documentElement.classList.remove('onb-open')}else{fim();e&&e.remove()}foco();return}
 const r=$('.ob-r'),s=$('.ob-s'),b=r.getBoundingClientRect();r.classList.add('abre');r.style.left=b.left+'px';r.offsetWidth;e.classList.add('vai');r.style.left='0px';s.style.transform='scale(1)';s.style.height=innerHeight-e.getBoundingClientRect().top+'px';
 setTimeout(()=>{e.classList.add('sai');fim();document.documentElement.classList.remove('onb-open');setTimeout(()=>e.remove(),240);foco()},560)}
const foco=()=>setTimeout(()=>{const h=document.querySelector('#root .in-h,#root h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}},60);

Object.assign(A,{
 newoffice(){st.pop=null;const g=lido();st.onb=g?{...g}:novo();delete st.onb.open;render();setTimeout(()=>{const f=D()&&(D().step===1?$('#onb-n'):$('#ob-t'));f&&f.focus({preventScroll:true})},60)},
 'onb-close'(){const d=D();if(d.step===5||d.id){A['onb-done']();return}const tem=d.n.trim()||mails(d).length||d.logo;try{tem?sessionStorage.setItem(SS,JSON.stringify({...d,open:0})):sessionStorage.removeItem(SS)}catch(e){}
  st.onb=null;render();const b=document.querySelector('.officebtn');b&&b.focus({preventScroll:true});if(tem)toast('Guardei onde você parou. Abra Criar escritório para continuar.')},
 'onb-back'(){vai(D().step-1)},
 'onb-next'(){const d=D();
  if(d.step===1){const i=$('#onb-n');d.n=i.value;const v=d.n.trim().replace(/\s+/g,' ');if(!v){diz('onb-ne','Escreva o nome para continuar.',i);i.focus();return}if(st.offices.some(o=>o.name.toLowerCase()===v.toLowerCase())){diz('onb-ne',`Você já tem um escritório chamado ${v}. Use outro nome.`,i);i.focus();return}d.n=v}
  if(d.step===3){let p=-1;d.mails.forEach((m,i)=>{const t=mailErr(d,i);diz('onb-me'+i,t,$('#onb-m'+i));if(t&&p<0)p=i});if(p>=0){const i=$('#onb-m'+p);i.focus();i.setSelectionRange(i.value.length,i.value.length);return}d.mails=mails(d);if(!d.mails.length)d.mails=['']}
  if(d.step===4)cria(d);
  vai(d.step+1)},
 'onb-nologo'(){const d=D();d.logo='';d.lcor=null;if(d.bg==='logo')d.bg=0;guarda();pintaLogo('#onb-lf')},
 'onb-mais'(){const d=D();if(d.mails.length>=MAX)return;d.mails.push('');{const t=document.createElement('div');t.innerHTML=mailsH(d);const N=[...t.children],B=$('#ob-ms');B.lastElementChild.remove();B.append(...N.slice(-2))}$('#onb-m'+(d.mails.length-1)).focus({preventScroll:true})},
 'onb-done'(){const d=D();if(!d.id)cria(d);entra()}
});
{const r0=A.reset;A.reset=function(){try{sessionStorage.removeItem(SS)}catch(e){}for(const k in POR)delete POR[k];troca.de=undefined;return r0&&r0.apply(this,arguments)}}
Object.assign(INPUTS,{
 'onb-n'(el){const d=D();d.n=el.value;diz('onb-ne','',el);const l=$('.ob-s .logotext'),o=$('.ob-s .officebtn .on');if(l)l.textContent=nome(d);if(o)o.textContent=nome(d);mede();guarda()},
 'onb-m'(el){const d=D(),i=+el.dataset.i,m=el.value;d.mails[i]=m;diz('onb-me'+i,'',el);el.parentNode.querySelector('.ob-mi').innerHTML=mailOk(m.trim())?esc(initials(gente(m.trim()))):ic('user','s');$('.ob-b span').textContent=rotulo(d);guarda();mini2()}
});
Object.assign(CHANGES,{
 'onb-seg'(el){const d=D();d.seg=el.value;d.ag='';guarda()},
 'onb-bg'(el){const d=D();d.bg=el.value==='logo'?'logo':+el.value;guarda();mini()},
 'onb-ag'(el){D().ag=el.value;guarda();mini()},
 'onb-logo'(el){lerLogo(el.files[0]);el.value=''}
});
document.addEventListener('keydown',e=>{const d=D(),b=document.getElementById('onb');if(!d||d.escondido||!b||b.classList.contains('vai'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();A['onb-close']();return}
 if(e.key==='Enter'&&e.target.matches&&e.target.matches('#onb input:not([type=file])')){e.preventDefault();A['onb-next']();return}
 if(e.key==='Tab'){const F=[...b.querySelectorAll('button,input,[href]')].filter(x=>!x.disabled&&x.offsetParent&&!x.closest('[inert]'));if(!F.length)return;const p=F[0],u=F[F.length-1];if(!b.contains(document.activeElement)){e.preventDefault();p.focus()}else if(e.shiftKey&&document.activeElement===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();p.focus()}}
},true);
/* recarregou no meio: volta de onde parou */
{const g=lido();if(g&&g.open&&!g.guardar)setTimeout(()=>{if(!st.onb){st.onb=g;delete st.onb.open;render();pinta(1)}},0)}
}
