/* Página do IAgente: recolher e abrir cada parte pelo título, WhatsApp conectado (trocar número, desconectar) e a cópia de um IAgente.
   Também o cartão sem foto do Início. Só aumenta o que agente.js e inicio.js já fazem; os ganchos lá têm uma linha cada (window.AGX). */
(()=>{
const o_=a=>a.pron==='ela'?'a':'o',do_=a=>a.pron==='ela'?'da':'do',O_=a=>o_(a).toUpperCase(),ele=a=>a.pron==='ela'?'ela':'ele',pelo=a=>a.pron==='ela'?'pela':'pelo';
const calmo=()=>document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
const lista=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L[L.length-1];

/* ---------- 1. recolher e abrir as partes ----------
   Aberto é o normal. A escolha vale para todos os IAgentes (quem não usa Voz recolhe uma vez só) e volta ao recarregar.
   O conteúdo recolhido continua achável pela busca do navegador (hidden=until-found). */
const fech=()=>st.sqFech=st.sqFech||{};
const fora=k=>k==='geral';
const eFech=(a,k)=>!fora(k)&&!!fech()[k]&&st.editing!==a.id+':'+k;
const parteEl=k=>document.querySelector(`#os-pane[data-sq] > .sq-p[data-k="${k}"]`);
const corpo=w=>[...w.children].filter(e=>!e.classList.contains('sq-t'));
const esconde=w=>corpo(w).forEach(e=>e.setAttribute('hidden','until-found')),mostra=w=>corpo(w).forEach(e=>e.removeAttribute('hidden'));
/* partes longas que abrem sem passar por um desenho novo da página ainda ganham o "Ver tudo" */
const dobra=w=>{const p=w.parentElement;if(typeof sqFold==='function'&&!w.querySelector(':scope>.sq-more'))try{sqFold({dataset:p.dataset,querySelectorAll:()=>[w]})}catch(e){}};
const marca=(w,f)=>{w.classList.toggle('sq-f',f);const b=w.querySelector(':scope>.sq-t .sq-tb');if(b)b.setAttribute('aria-expanded',f?'false':'true')};
const passo=w=>{const n=w.nextElementSibling;return n?n.getBoundingClientRect().top-w.getBoundingClientRect().top:w.offsetHeight};
function muda(w,f,ja){if(!w||w.classList.contains('sq-f')===f)return;const p=w.parentElement,sc=typeof sqSc==='function'?sqSc():null;
 (w.getAnimations?w.getAnimations():[]).forEach(x=>x.cancel());w.classList.remove('sq-anda');
 if(f)fech()[w.dataset.k]=1;else delete fech()[w.dataset.k];
 if(ja||calmo()||!w.animate){marca(w,f);if(f)esconde(w);else{mostra(w);dobra(w)}conta();return}
 const d0=passo(w),h0=w.offsetHeight;marca(w,f);if(f)esconde(w);else{mostra(w);dobra(w)}
 const d1=passo(w),h1=w.offsetHeight,de=Math.max(0,h1+(d0-d1));if(f)mostra(w);
 /* a altura anda até o lugar novo; quem vem depois acompanha, e o título clicado não sai do lugar */
 const longe=Math.abs(d1-d0),ms=Math.round(Math.min(420,220+longe*.12));w.classList.add('sq-anda');if(sc)sc.style.overflowAnchor='none';
 const an=w.animate([{height:de+'px'},{height:h1+'px'}],{duration:ms,easing:'cubic-bezier(.4,0,.2,1)'});
 if(!f)corpo(w).forEach(e=>e.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-out'}));
 const fim=()=>{w.classList.remove('sq-anda');if(w.classList.contains('sq-f'))esconde(w);if(sc)sc.style.overflowAnchor='';if(typeof sqSpy==='function')requestAnimationFrame(sqSpy)};
 an.onfinish=fim;an.oncancel=()=>{w.classList.remove('sq-anda');if(sc)sc.style.overflowAnchor=''};conta()}
/* menu, busca, avisos e qualquer link que leve a uma parte abrem essa parte antes de chegar nela */
const abre=x=>{const w=typeof x==='string'?parteEl(x):x&&x.closest&&x.closest('.sq-p');if(w&&w.classList.contains('sq-f'))muda(w,false,true)};
const todas=()=>[...document.querySelectorAll('#os-pane[data-sq] > .sq-p')].filter(w=>!fora(w.dataset.k));
const nFech=()=>Object.keys(fech()).length;
const tudoTx=()=>nFech()?['chevrons-up-down','Abrir tudo']:['chevrons-up-down','Recolher tudo'];
function conta(){const b=document.querySelector('.sq-tudo');if(b){const [i,t]=tudoTx();b.innerHTML=`${ic(i,'s')}<span>${t}</span>`}}
{const j0=window.jump;if(j0)window.jump=jump=function(id){abre(document.getElementById(id));return j0.apply(this,arguments)}}
document.addEventListener('beforematch',e=>{const w=e.target.closest&&e.target.closest('.sq-p.sq-f');if(w)muda(w,false,true)},true);

/* ---------- 2. WhatsApp conectado ---------- */
const canal=(a,c)=>a.b.onde.canais.find(z=>z.id===c),outros=a=>a.b.onde.canais.filter(c=>c.ok&&c.id!=='wa').map(c=>({site:'no chat do site',mail:'no e-mail',tel:'no telefone'}[c.id]||'em '+c.n));
const fmt=v=>{const d=v.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,'');return d.length===10||d.length===11?`(${d.slice(0,2)}) ${d.slice(2,-4)}-${d.slice(-4)}`:null};
const quando=a=>a.status==='pausado'?`${O_(a)} ${a.name} volta a atender quando você reativar.`:a.status==='rascunho'?`${O_(a)} ${a.name} começa a atender quando você publicar.`:`${O_(a)} ${a.name} já atende por aqui.`;
const agora=c=>!!(c&&c.em&&Date.now()-c.em<10*6e4);
const focaNum=()=>focusSoon('#wa-num');
const wa={
 sub:(a,c)=>esc(agora(c)?`Conectado. ${quando(a)}`:quando(a)),
 linha:(a,c,ed)=>`<div class="wa-n${agora(c)?' novo':''}" id="wa-num" tabindex="-1" role="group" aria-label="${esc(`WhatsApp conectado ao número ${c.num||''}`)}"><span class="wa-ck" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg></span><div class="tx"><b class="num">${esc(c.num||'Número da loja')}</b><span>${agora(c)?'Conectado agora':'Número em uso'}</span></div>${ed?`<div class="wa-a"><button class="btn s sm" data-act="wa-troca" data-id="${a.id}">Trocar número</button><button class="btn g sm" data-act="wa-sai" data-id="${a.id}">Desconectar</button></div>`:lockBtn('Trocar número','Só admins e o dono podem mudar','s')}</div>`};
MODALS['wa-troca']=m=>{const a=AG(m.id),c=canal(a,'wa');
 if(m.busy)return {t:'Trocar o número do WhatsApp',b:`<p>Conectando ${esc(m.num)}…</p><div class="progress"><i style="width:${m.busy}%"></i></div><p class="small" style="margin-top:10px">Até terminar, o número de hoje continua valendo.</p>`};
 return {t:'Trocar o número do WhatsApp',b:`<p>Hoje ${o_(a)} ${esc(a.name)} usa <b class="num">${esc(c.num||'o número da loja')}</b>. Quando o novo conectar, ${ele(a)} deixa de responder nesse. As conversas continuam guardadas.</p><div class="field"><label for="wa-novo">Número novo, com DDD</label><input class="inp ${m.err?'bad':''}" id="wa-novo" value="${esc(m.num||'')}" placeholder="(31) 90000-0004" inputmode="tel" autocomplete="off"${m.err?' aria-invalid="true" aria-describedby="wa-err"':''}>${m.err?`<span class="err" id="wa-err">${ic('circle-alert','s')}${m.err}</span>`:''}</div>`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="wa-troca-ok">Trocar número</button>`}};
MODALS['wa-sai']=m=>{const a=AG(m.id),c=canal(a,'wa'),r=outros(a);
 return {t:`Desconectar o WhatsApp ${do_(a)} ${a.name}?`,b:`<div class="consq">Quem escrever para <b class="num">${esc(c.num||'o número da loja')}</b> deixa de ser respondido ${pelo(a)} ${esc(a.name)}.</div><p class="small">${r.length?`${a.pron==='ela'?'Ela':'Ele'} continua ${lista(r)}. `:`É o único lugar onde ${ele(a)} atende. `}As conversas antigas continuam em Conversas.</p>`,f:`<button class="btn g" data-act="closemodal">Manter conectado</button><button class="btn d" data-act="wa-sai-ok">Desconectar</button>`}};
/* liga ou troca o número, com Desfazer; o teclado vai para o número */
function poeNum(a,num,troca){let c=canal(a,'wa');const novo=!c,antes=c?clone(c):null,s0=a.saved;if(!c){c={id:'wa',n:'WhatsApp'};a.b.onde.canais.push(c)}
 c.ok=true;c.num=num;c.em=Date.now();a.saved=Date.now();st.modal=null;render();focaNum();
 toast(troca?`Número trocado. ${O_(a)} ${a.name} agora usa ${num}`:`WhatsApp conectado. ${quando(a)}`,()=>{if(novo)a.b.onde.canais=a.b.onde.canais.filter(z=>z!==c);else{Object.keys(c).forEach(k=>delete c[k]);Object.assign(c,antes)}a.saved=s0;render();focusSoon(antes&&antes.ok?'#wa-num':'.cn-oc [data-act=ag-connect]')})}
/* enquanto conecta, o teclado fica na janela; só a barra anda, sem redesenhar a página */
const anda=(m,fim)=>{m.err=0;m.busy=12;render();const j=()=>document.querySelector('.modal[role=dialog]'),f=()=>{const e=j();if(e){e.tabIndex=-1;e.focus({preventScroll:true})}};f();setTimeout(f,80);
 const t=setInterval(()=>{if(st.modal!==m){clearInterval(t);return}m.busy+=29;if(m.busy>=100){clearInterval(t);fim()}else{const b=j()&&j().querySelector('.progress i');if(b)b.style.width=m.busy+'%'}},350)};
const conecta0=A['ag-doconnect'],abreCon0=A['ag-connect'];
Object.assign(A,{
 'sq-dobra'(el){const w=el.closest('.sq-p');if(w)muda(w,!w.classList.contains('sq-f'))},
 'sq-tudo'(){const abrir=nFech()>0;todas().forEach(w=>muda(w,!abrir,true));if(typeof sqSpy==='function')sqSpy()},
 'ag-connect'(el){abreCon0.apply(this,arguments);if(el.dataset.c==='wa'&&st.modal){const c=canal(AG(el.dataset.id),'wa');if(c&&c.ult){st.modal.num=c.ult;render()}}},
 'ag-doconnect'(){const m=st.modal;if(!m||m.c!=='wa')return conecta0.apply(this,arguments);
  const v=document.getElementById('cn-v').value.trim(),n=fmt(v);m.num=v;if(!n){m.err=1;render();focusSoon('#cn-v');return}
  anda(m,()=>poeNum(AG(m.id),n,false))},
 'wa-troca'(el){openModal({k:'wa-troca',id:el.dataset.id});focusSoon('#wa-novo')},
 'wa-troca-ok'(){const m=st.modal,a=AG(m.id),v=document.getElementById('wa-novo').value.trim(),n=fmt(v);m.num=v;
  m.err=!n?'Confira o número: use DDD e 8 ou 9 dígitos.':n===canal(a,'wa').num?`${O_(a)} ${esc(a.name)} já usa esse número.`:0;if(m.err){render();focusSoon('#wa-novo',1);return}
  m.num=n;anda(m,()=>poeNum(a,n,true))},
 'wa-sai'(el){openModal({k:'wa-sai',id:el.dataset.id})},
 'wa-sai-ok'(){const a=AG(st.modal.id),c=canal(a,'wa'),antes=clone(c),s0=a.saved;c.ok=false;c.ult=c.num;delete c.num;delete c.em;a.saved=Date.now();st.modal=null;render();focusSoon('.cn-oc [data-act=ag-connect]');
  toast(`WhatsApp desconectado ${do_(a)} ${a.name}`,()=>{Object.assign(c,antes);delete c.ult;a.saved=s0;render();focaNum()})}});

/* ---------- 3. a cópia de um IAgente ----------
   Nome livre de verdade (Bento, Bento 2, Bento 3...), e a janela diz o que veio e o que falta conectar. Conta conectada nunca vai junto. */
const livre=n=>{const b=n.replace(/\s+\d+$/,''),N=O().agents.map(a=>a.name).filter(x=>x===b||x.startsWith(b+' ')).map(x=>x===b?1:+((/^ (\d+)$/.exec(x.slice(b.length))||[])[1]||0));return `${b} ${Math.max(1,...N)+1}`};
const apps=a=>X(a).integ.map(g=>g.n);
/* o nome do original aparece dentro dos textos (boas-vindas, quem é); na cópia, vira o nome da cópia */
const base={};
const comNome=(o,de,para)=>{const r=new RegExp('(?<![\\p{L}\\d])'+de.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\d])','gu');return JSON.parse(JSON.stringify(o),(k,v)=>typeof v==='string'?v.replace(r,()=>para):v)};
const poeNome=(c,n)=>{const z=base[c.id];c.name=n;c.b=comNome(z.b,z.de,n);const x=comNome(z.x,z.de,n);x.integ=[];c.x=x;X(c)};
A['ag-dup']=el=>{const a=AG(el.dataset.id);if(!a||!window.hoNewAgent)return;if(typeof XO==='function')XO(a);
 const b=clone(a.b),x=clone({...X(a),cn:null,integ:null});b.onde.canais=b.onde.canais.map(c=>({id:c.id,n:c.n,ok:false}));
 /* habilidades, respostas prontas e jeito de falar vão junto; pedidos em aberto e lembranças de clientes ficam com o original */
 delete x.cn;delete x.pub;if(x.os){x.os.aprov=[];x.os.mems=[]}
 const n=livre(a.name),id=hoNewAgent({team:a.team,name:n,role:a.role,pron:a.pron,photo:a.photo,b}),c=AG(id);if(a.nophoto)c.nophoto=1;
 base[id]={b,x,de:a.name};poeNome(c,n);
 st.pop=null;openModal({k:'ag-copia',id,de:a.id});focusSoon('#cp-nome')};
MODALS['ag-copia']=m=>{const c=AG(m.id),a=AG(m.de);if(!c||!a)return {t:'Cópia',b:'',f:''};
 const b=c.b,falta=b.onde.canais.map(z=>[z.id==='wa'?'whatsapp':z.id==='mail'?'gmail':'',z.id==='tel'?'phone':'globe',z.n,z.id==='wa'?`Precisa de um número. O ${do_(a)} ${a.name} continua com ${ele(a)}.`:z.id==='mail'?'Entre com o e-mail que vai responder.':z.id==='tel'?'Escolha o número em Conexões.':'Ligue no site quando quiser.','onde']);
 const tem=new Set(apps(c)),ap=apps(a).filter(n=>!tem.has(n));
 const ok=[pl(b.faz.tarefas.length,'tarefa','tarefas')+' e '+pl(b.faz.regras.length,'regra','regras'),'Jeito de falar, voz e habilidades',b.sabe.itens.length?pl(b.sabe.itens.length,'arquivo ou site que '+ele(a)+' lê','arquivos e sites que '+ele(a)+' lê'):'',b.sozinho.rotinas.length?pl(b.sozinho.rotinas.length,'rotina','rotinas'):''].filter(Boolean);
 return {t:`Cópia ${do_(a)} ${a.name} pronta`,b:`<div class="dup-q">${face(c,56,'16px')}<div class="field"><label for="cp-nome">Nome da cópia</label><input class="inp" id="cp-nome" value="${esc(c.name)}" maxlength="24" autocomplete="off" data-act-input="cp-nome"></div></div>
 <p class="small dup-r">É um rascunho no mesmo time. Ninguém de fora vê até você publicar.</p>
 <h3 class="dup-h">Já veio junto</h3><ul class="dup-ok">${ok.map(t=>`<li>${ic('check','s')}<span>${esc(t)}</span></li>`).join('')}</ul>
 <h3 class="dup-h">Falta conectar</h3><div class="dup-f">${falta.map(([br,i,n,t,k])=>`<div class="dup-l">${br?brand(br,28):`<span class="dup-i">${ic(i,'s')}</span>`}<div class="tx"><b>${esc(n)}</b><span>${esc(t)}</span></div></div>`).join('')}${ap.length?`<div class="dup-l"><span class="dup-i">${ic('plug','s')}</span><div class="tx"><b>${esc(lista(ap))}</b><span>As contas não vão junto. Você escolhe se a cópia pode usar.</span></div></div>`:''}</div>`,
 f:`<button class="btn g" data-act="cp-tira">Desfazer cópia</button><button class="btn p" data-act="cp-abre">Abrir e conectar</button>`}};
Object.assign(A,{
 'cp-tira'(){const m=st.modal,o=O(),i=o.agents.findIndex(z=>z.id===m.id),c=o.agents[i];if(i<0)return;o.agents.splice(i,1);st.modal=null;render();toast(`Cópia desfeita: ${c.name}`,()=>{o.agents.splice(i,0,c);render()})},
 'cp-abre'(){const m=st.modal,c=AG(m.id);st.modal=null;CN(c).tab='home';st.sqGo='onde';go('agente-'+c.id);focusSoon('#sqt-onde')}});
INPUTS['cp-nome']=el=>{const m=st.modal,c=m&&AG(m.id);if(!c)return;const v=el.value.trim();if(v&&base[c.id])poeNome(c,v)};

/* ---------- 4. cartão sem foto ----------
   No lugar das iniciais gigantes: o mesmo retrato desfocado do nascimento, com a luz numa cor só dele. O nome já está na etiqueta, então não precisa de iniciais. */
const LUZ=['#C98A1E','#C4562A','#A8457E','#7F55B5','#4E9A5B','#B3303F','#8C8A4E','#9A9A9A'];
const cor=id=>LUZ[[...String(id)].reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,7)%LUZ.length];
const semFoto=a=>`<span class="smf" style="--sf:${cor(a.id)}" aria-hidden="true"><i class="smf-v" style="-webkit-mask-image:url(img/nasce/vulto-${a.pron==='ela'?'ela':a.pron==='ele'?'ele':'neutro'}-1.webp);mask-image:url(img/nasce/vulto-${a.pron==='ela'?'ela':a.pron==='ele'?'ele':'neutro'}-1.webp)"></i></span>`;
const temFoto=a=>!!(a.photo||(!a.nophoto&&window.PHOTOS&&PHOTOS[a.name]));

window.AGX={comNome,fech:eFech,abre,semFoto,temFoto,wa,
 titulo:(a,k,l,sum)=>fora(k)?`<h2>${l}</h2>`:`<h2><button type="button" class="sq-tb" data-act="sq-dobra" aria-expanded="${eFech(a,k)?'false':'true'}">${l}</button></h2>${sum?`<span class="sq-rs">${sum.startsWith(l+' ')?sum.slice(l.length+1):sum}</span>`:''}`,
 seta:k=>fora(k)?'':`<span class="sq-sv" aria-hidden="true">${ic('chevron-down','s')}</span>`,
 monta:p=>{p.querySelectorAll(':scope>.sq-p.sq-f').forEach(esconde)},
 tudo:()=>{const [i,t]=tudoTx();return `<button type="button" class="btn g sm sq-tudo" data-act="sq-tudo">${ic(i,'s')}<span>${t}</span></button>`}};
})();
