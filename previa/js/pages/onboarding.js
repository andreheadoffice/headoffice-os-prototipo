/* v3.17 Primeiro acesso: criar escritório em 4 passos, com a prévia da marca mudando ao vivo ao lado.
   Abre em "Criar escritório" (menu do escritório no topo). Tudo simulado: ninguém recebe convite. */
{
const css=document.createElement('style');css.textContent=`
#onb{position:fixed;inset:0;z-index:96;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);background:var(--bg);animation:onbIn .35s cubic-bezier(.2,.8,.2,1)}
@keyframes onbIn{from{opacity:0;transform:scale(.985)}}
.onb-l{display:flex;flex-direction:column;padding:28px clamp(24px,5vw,72px);overflow-y:auto;min-height:0}
.onb-top{display:flex;align-items:center;gap:12px;margin-bottom:auto}
.onb-top img{height:22px;width:auto}
.onb-dots{display:flex;gap:6px;flex:1;justify-content:center}
.onb-dots i{width:28px;height:4px;border-radius:4px;background:var(--s3);transition:background .3s}
.onb-dots i.on{background:var(--brand)}
.onb-q{max-width:520px;width:100%;margin:40px 0;animation:onbQ .4s cubic-bezier(.2,.8,.2,1)}
@keyframes onbQ{from{opacity:0;transform:translateY(10px)}}
.onb-lb{font-size:14.5px;font-weight:500;color:var(--t15,#D4D4D4);margin-bottom:6px}
.onb-k{font-size:13px;color:var(--t3);font-variant-numeric:tabular-nums}
.onb-q h1{font-size:34px;font-weight:600;letter-spacing:-.025em;line-height:1.15;margin:6px 0 8px}
.onb-q>p{color:var(--t2);font-size:16px;line-height:1.5;margin-bottom:24px}
.onb-q .inp{height:48px;font-size:16px}
.onb-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
.onb-seg label{display:flex;gap:10px;align-items:center;padding:12px 14px;border:1px solid var(--line2);border-radius:var(--r3);cursor:pointer;font-size:14px;transition:border-color .15s,background .15s}
.onb-seg label:hover{border-color:var(--t4)}
.onb-seg label:has(input:checked){border-color:var(--brand);background:var(--brand-soft)}
.onb-seg label:has(input:focus-visible){outline:2px solid var(--brand);outline-offset:2px}
.onb-seg input{position:absolute;opacity:0;pointer-events:none}
.onb-seg svg{width:18px;height:18px;color:var(--t2)}
.onb-bgs{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 22px}
.onb-bgs label{width:60px;height:60px;border-radius:16px;cursor:pointer;background:linear-gradient(135deg,var(--a),var(--b));position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);transition:transform .15s}
.onb-bgs label:hover{transform:translateY(-2px)}
.onb-bgs label:has(input:checked){box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--t1)}
.onb-bgs label:has(input:focus-visible){outline:2px solid var(--brand);outline-offset:6px}
.onb-bgs input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.onb-logo{display:flex;gap:8px 10px;align-items:center;margin-top:6px;flex-wrap:wrap}
.onb-mails{display:flex;flex-direction:column;gap:8px}
.onb-mails .row{gap:8px}
.onb-mails .row .inp{flex:1}
.onb-ags{display:flex;flex-direction:column;gap:10px}
.onb-ags label{display:flex;gap:14px;align-items:center;padding:14px;border:1px solid var(--line2);border-radius:var(--r3);cursor:pointer;transition:border-color .15s,background .15s}
.onb-ags label:has(input:checked){border-color:var(--brand);background:var(--brand-soft)}
.onb-ags label:has(input:focus-visible){outline:2px solid var(--brand);outline-offset:2px}
.onb-ags input{position:absolute;opacity:0;pointer-events:none}
.onb-ags img{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none}
.onb-ags b{display:block;font-size:15px}.onb-ags span.d{font-size:13px;color:var(--t2)}
.onb-ags .none{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--s2);color:var(--t3);flex:none}
.onb-nav{display:flex;gap:10px;align-items:center;margin-top:auto;padding-top:20px}
.onb-nav .sp{flex:1}
.onb-sum{display:flex;flex-direction:column;gap:10px;margin-bottom:8px}
.onb-sum div{display:flex;gap:12px;align-items:center;font-size:14.5px}
.onb-sum svg{color:var(--brand-ink);flex:none}
.onb-r{position:relative;overflow:hidden;background:linear-gradient(150deg,var(--pa),var(--pb));transition:background .6s;display:grid;place-items:center;padding:40px}
.onb-r::after{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 80% 10%,rgba(255,255,255,.12),transparent 60%);pointer-events:none}
.onb-pv{width:min(640px,100%);border-radius:22px;background:rgba(20,20,20,.86);box-shadow:0 40px 80px -30px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;position:relative;z-index:1;transform:perspective(1400px) rotateY(-4deg) rotateX(2deg);transition:transform .5s}
.onb-pv .tb{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.06)}
.onb-pv .tb .ics{display:flex;gap:9px}.onb-pv .tb .ics i{width:14px;height:14px;border-radius:4px;background:rgba(255,255,255,.14)}
.onb-pv .tb .wm{flex:1;text-align:center;font-size:22px;font-weight:600;letter-spacing:-.03em;color:#F5F5F5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .2s}
.onb-pv .tb .wm .lgm{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--pb),var(--pa));box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);font-size:12px;font-weight:700;margin-right:8px;vertical-align:4px;letter-spacing:0}
.onb-pv .tb .av{width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;font-size:9px;font-weight:600;color:#F5F5F5}
.onb-pv .bd{padding:18px;display:grid;grid-template-columns:1.3fr 1fr;gap:12px}
.onb-pv .bn{grid-column:1/-1;height:110px;border-radius:14px;background:linear-gradient(120deg,rgba(255,255,255,.08),rgba(255,255,255,.02));display:flex;align-items:center;gap:14px;padding:0 18px;color:#F5F5F5}
.onb-pv .bn img{width:56px;height:56px;border-radius:50%;object-fit:cover}
.onb-pv .bn b{display:block;font-size:15px}.onb-pv .bn span{font-size:12px;color:#B0B0B0}
.onb-pv .cd{height:84px;border-radius:12px;background:rgba(255,255,255,.05);padding:12px;display:flex;gap:10px;align-items:center;color:#F5F5F5;font-size:13px}
.onb-pv .cd img,.onb-pv .cd .ph{width:36px;height:36px;border-radius:50%;object-fit:cover;background:rgba(255,255,255,.1);flex:none}
.onb-pv .ln{height:8px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:6px}
@media(min-width:901px){.onb-q{max-width:560px}.onb-q h1{font-size:40px!important;line-height:1.12}.onb-q>p{font-size:17px!important;line-height:1.5}.onb-lb{font-size:15.5px}.onb-bgs label{width:68px!important;height:68px!important;border-radius:18px!important}.onb-bgs{gap:12px!important;margin:12px 0 30px}.onb-logo .btn{height:44px;font-size:15px}.onb-q .inp{min-height:48px;font-size:16px}.onb-nav .btn{height:46px;font-size:15px;padding:0 22px}.onb-k{font-size:14px}}
.onb-cap{position:absolute;bottom:22px;left:0;right:0;text-align:center;font-size:12.5px;color:rgba(255,255,255,.7);z-index:1}
.onb-x{margin-left:8px}
@media(max-width:900px){.onb-bgs{gap:8px}.onb-bgs label{width:44px;height:44px;border-radius:13px}#onb{grid-template-columns:1fr}.onb-r{display:none}.onb-q h1{font-size:25px}.onb-l{padding:20px}.onb-q{margin:24px 0}.onb-mini{display:block!important}}
.onb-mini{display:none;border-radius:14px;padding:14px;background:linear-gradient(150deg,var(--pa),var(--pb));margin-bottom:18px}
.onb-mini span{display:block;text-align:center;font-size:20px;font-weight:600;color:#F5F5F5;letter-spacing:-.03em;background:rgba(20,20,20,.8);border-radius:10px;padding:10px}
.onb-pd{display:flex;align-items:center;gap:12px;margin-bottom:26px;font-size:15px;line-height:1.35;color:var(--t1)}.onb-pd small{display:block;font-size:13px;color:var(--t2)}.onb-pd .f{display:flex;flex:none}.onb-pd img{width:44px;height:44px;border-radius:50%;object-fit:cover}.onb-pd img+img{margin-left:-10px;-webkit-mask:radial-gradient(circle 24px at -12px 50%,transparent 98%,#000);mask:radial-gradient(circle 24px at -12px 50%,transparent 98%,#000)}.onb-pd>span:last-child{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
@media(prefers-reduced-motion:reduce){#onb,.onb-q{animation:none}.onb-pv{transform:none}}
`;document.head.appendChild(css);

const SEG=[['comida','Restaurante ou confeitaria','utensils-crossed'],['saude','Clínica ou consultório','heart-pulse'],['loja','Loja','store'],['serv','Serviços','briefcase'],['agencia','Agência ou escritório','building-2'],['outro','Outro','sparkles']];
const BGS=[['Azul','#0B1220','#1E3A8A'],['Verde','#06201C','#0F766E'],['Violeta','#1A0B24','#6D28D9'],['Vinho','#1F0A10','#9F1239'],['Âmbar','#1C1206','#B45309'],['Grafite','#111111','#3F3F46']];
const AGP={comida:[['vivi','Vivi','Atende no WhatsApp e anota encomendas'],['nina','Nina','Confirma reservas e retiradas']],saude:[['nina','Nina','Marca e confirma consultas'],['sera','Sera','Recebe quem chega pelo site']],loja:[['vivi','Vivi','Tira dúvidas e acompanha pedidos'],['gus','Gus','Cuida de trocas e pós-venda']],serv:[['nina','Nina','Agenda horários e lembra o cliente'],['cadu','Cadu','Responde orçamentos']],agencia:[['sera','Sera','Recebe contatos novos pelo site'],['cadu','Cadu','Qualifica e agenda reuniões']],outro:[['sera','Sera','Recebe e encaminha quem chega'],['vivi','Vivi','Atende no WhatsApp']]};
const ROLE={vivi:'Atendente de WhatsApp',nina:'Agenda e confirmações',sera:'Recepcionista virtual',gus:'Pós-venda',cadu:'Vendas'};
/* quem foi chamado na entrada vem primeiro no passo 4 */
const LIS=d=>[...(d.time||[]).map(x=>[x.k,x.n,x.d,x]),...AGP[d.seg||'outro']].slice(0,Math.max(2,(d.time||[]).length+1)),ACH=(d,k)=>LIS(d).find(x=>x[0]===k)||AGP[d.seg||'outro'][0],FOT=(d,k)=>(ACH(d,k)[3]||{}).foto||`img/ag/store-${k}.jpg`,ELA=(d,k)=>ACH(d,k)[3]?ACH(d,k)[3].pron==='ela':['vivi','nina','sera'].includes(k),PAP=(d,k)=>(ACH(d,k)[3]||{}).role||ROLE[k];
const STEPS=4;
const D=()=>st.onb;
const wm=d=>esc(d.n.trim()||'Seu escritório');
const wmL=d=>(d.logo?`<span class="lgm">${esc(initials(d.n.trim()||'S E'))}</span>`:'')+wm(d);
const pv=d=>{const b=BGS[d.bg],ag=d.ag&&d.ag!=='none'?d.ag:null;return `<div class="onb-pv" aria-hidden="true"><div class="tb"><span class="ics">${'<i></i>'.repeat(5)}</span><span class="wm" id="onb-wm">${wmL(d)}</span><span class="av">HS</span></div><div class="bd"><div class="bn">${ag?`<img src="${FOT(d,ag)}" alt="">`:`<img src="img/iara.jpg" alt="">`}<span><b>${ag?`${ACH(d,ag)[1]} está ${d.step>=5?(ELA(d,ag)?'pronta':'pronto')+' para começar':'chegando'}`:'Bem-vindo ao seu HeadOffice'}</b><span>${ag?esc(PAP(d,ag)):'A Iara mostra os 3 primeiros passos'}</span></span></div><div class="cd"><img src="img/iara.jpg" alt=""><div style="flex:1">Iara<div class="ln" style="width:70%"></div></div></div><div class="cd">${d.mails.filter(Boolean).length?`<span class="ph" style="display:grid;place-items:center;font-size:11px">+${d.mails.filter(Boolean).length}</span>`:'<span class="ph"></span>'}<div style="flex:1">Equipe<div class="ln" style="width:55%"></div></div></div></div></div><span class="onb-cap">Prévia: é assim que o topo e o fundo vão ficar</span>`};
function view(){const d=D();if(!d||d.escondido)return '';const b=BGS[d.bg];let q='';
 if(d.step===1)q=`<span class="onb-k">Passo 1 de ${STEPS}</span><h1>Como se chama o seu negócio?</h1><p>O nome aparece no topo para toda a equipe. Dá para trocar depois.</p>
  <label class="sr" for="onb-n">Nome do negócio</label><input class="inp ${d.err?'bad':''}" id="onb-n" data-act-input="onb-n" value="${esc(d.n)}" placeholder="ex.: Doce Encanto" autocomplete="organization">${d.err?`<span class="err">${ic('circle-alert','s')}Escreva o nome para continuar.</span>`:''}
  <div class="onb-lb" style="margin-top:22px">O que vocês fazem?</div><div class="onb-seg" role="radiogroup" aria-label="Tipo de negócio">${SEG.map(([k,l,i])=>`<label><input type="radio" name="onb-seg" value="${k}" ${d.seg===k?'checked':''} data-act-change="onb-seg">${ic(i)}${l}</label>`).join('')}</div>`;
 if(d.step===2)q=`<span class="onb-k">Passo 2 de ${STEPS}</span><h1>Deixe com a cara da ${wm(d)}</h1><p>Escolha a cor do fundo. O nome no topo vira o logo quando você enviar um.</p>
  <div class="onb-lb">Cor do fundo</div><div class="onb-bgs" role="radiogroup" aria-label="Cor do fundo">${BGS.map(([l,a,c],i)=>`<label style="background:linear-gradient(135deg,${a},${c})" data-tip="${l}"><input type="radio" name="onb-bg" value="${i}" ${d.bg===i?'checked':''} data-act-change="onb-bg" aria-label="${l}"></label>`).join('')}</div>
  <div class="onb-lb">Logo</div><div class="onb-logo"><button class="btn s" data-act="onb-logo">${ic('upload','s')}${d.logo?'Trocar logo':'Enviar logo'}</button>${d.logo?`<span class="small">${ic('check','s')} Enviado</span><button class="btn g sm" data-act="onb-nologo">Usar o nome</button>`:`<span class="small">PNG ou SVG. Sem logo, usamos o nome.</span>`}</div>`;
 if(d.step===3)q=`<span class="onb-k">Passo 3 de ${STEPS}</span><h1>Quem trabalha com você?</h1><p>Convide até 3 pessoas agora. Elas entram como membros e você muda o papel depois.</p>
  <div class="onb-mails">${d.mails.map((m,i)=>`<div class="row"><label class="sr" for="onb-m${i}">E-mail ${i+1}</label><input class="inp" id="onb-m${i}" data-act-input="onb-m" data-i="${i}" value="${esc(m)}" placeholder="nome@empresa.com.br" inputmode="email" autocomplete="off"></div>`).join('')}</div>
  <p class="small" style="margin-top:12px">${ic('info','s')} No protótipo ninguém recebe convite.</p>`;
 if(d.step===4){const P=LIS(d);q=`<span class="onb-k">Passo 4 de ${STEPS}</span><h1>Comece com um IAgente</h1><p>${d.time&&d.time.length?`Para o que você pediu, a Iara começaria por ${d.time.map(x=>x.n).join(' e ')}.`:`A Iara sugere estes para ${SEG.find(s=>s[0]===(d.seg||'outro'))[1].toLowerCase()}.`} Ele entra como rascunho; nada vai ao ar sem você.</p>
  <div class="onb-ags" role="radiogroup" aria-label="Primeiro IAgente">${P.map(([k,n,t])=>`<label><input type="radio" name="onb-ag" value="${k}" ${d.ag===k?'checked':''} data-act-change="onb-ag"><img src="${FOT(d,k)}" alt=""><span><b>${n}</b><span class="d">${t}</span></span></label>`).join('')}<label><input type="radio" name="onb-ag" value="none" ${d.ag==='none'?'checked':''} data-act-change="onb-ag"><span class="none">${ic('clock')}</span><span><b>Depois</b><span class="d">Entro primeiro e monto com calma.</span></span></label></div>`}
 if(d.step===5)q=`<span class="onb-k">Tudo pronto</span><h1>${wm(d)} está pronto</h1><p>Isto foi o que você escolheu. Dá para mudar tudo em Configurações.</p><div class="onb-sum"><div>${ic('check')}Nome e tipo: ${wm(d)}, ${SEG.find(s=>s[0]===(d.seg||'outro'))[1].toLowerCase()}</div><div>${ic('check')}Fundo ${BGS[d.bg][0].toLowerCase()}${d.logo?' com o seu logo':' com o nome no topo'}</div><div>${ic('check')}${d.mails.filter(Boolean).length?`${d.mails.filter(Boolean).length} ${d.mails.filter(Boolean).length===1?'convite':'convites'} para a equipe`:'Equipe: só você por enquanto'}</div><div>${ic('check')}${d.ag&&d.ag!=='none'?`Rascunho ${ELA(d,d.ag)?'da':'do'} ${ACH(d,d.ag)[1]} no time Atendimento`:'Nenhum IAgente ainda'}</div></div>`;
 const last=d.step===5;
 return `<div id="onb" role="dialog" aria-modal="true" aria-label="Criar escritório" style="--pa:${b[1]};--pb:${b[2]}"><section class="onb-l"><div class="onb-top"><img src="img/wordmark.png" alt="headoffice"><span class="onb-dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=Math.min(d.step,4)?'on':''}"></i>`).join('')}</span><button class="iconbtn onb-x" data-act="onb-close" aria-label="Fechar sem criar" data-tip="Fechar sem criar">${ic('x')}</button></div>
 <div class="onb-q" ${d.anim?'':'style="animation:none"'}>${d.pedido?`<div class="onb-pd"><span class="f">${(d.time||[]).map(x=>`<img src="${x.foto}" alt="">`).join('')||'<img src="img/iara.jpg" alt="">'}</span><span><small>Seu pedido</small>${esc(d.pedido)}</span></div>`:''}<div class="onb-mini"><span id="onb-wm2">${wm(d)}</span></div>${q}</div>
 <div class="onb-nav">${d.step>1&&!last?`<button class="btn g" data-act="onb-back">${ic('arrow-left','s')}Voltar</button>`:''}<span class="sp"></span>${d.step===3?`<button class="btn g" data-act="onb-next" data-skip="1">Pular por agora</button>`:''}${last?`<button class="btn p" data-act="onb-done">Entrar no escritório${ic('arrow-right','s')}</button>`:`<button class="btn p" data-act="onb-next">${d.step===4?'Terminar':'Continuar'}${ic('arrow-right','s')}</button>`}</div></section>
 <section class="onb-r" aria-hidden="true">${pv(d)}</section></div>`}
const sync=()=>{let el=document.getElementById('onb');const h=view();if(!h){if(el)el.remove();document.documentElement.classList.remove('onb-open');return}
 const t=document.createElement('div');t.innerHTML=h;const n=t.firstChild;if(el)el.replaceWith(n);else document.body.appendChild(n);document.documentElement.classList.add('onb-open');D().anim=0};
{const r0=render;window.render=render=function(){const out=r0.apply(this,arguments);sync();return out}}
const go_=s=>{const d=D();st.toasts=[];d.step=s;if(s===4&&!d.ag)d.ag=LIS(d)[0][0];d.anim=1;d.err=0;render();setTimeout(()=>{const f=document.querySelector('#onb .onb-q input:not([type=radio]),#onb .onb-q input:checked,#onb .onb-q button');if(f)f.focus()},60)};
Object.assign(A,{
 newoffice(){st.pop=null;st.onb={step:1,n:'',seg:'comida',bg:0,logo:0,mails:['','',''],ag:'',anim:1};render();setTimeout(()=>document.getElementById('onb-n')?.focus(),80)},
 'onb-close'(){const d=D();if(d.n.trim()&&d.step<5){confirmBox({t:'Sair sem criar o escritório?',body:'O que você preencheu aqui não fica salvo.',ok:'Sair sem criar',danger:1},()=>{st.onb=null;render()});return}st.onb=null;render()},
 'onb-back'(){go_(D().step-1)},
 'onb-next'(el){const d=D();if(d.step===1){d.n=document.getElementById('onb-n').value;if(!d.n.trim()){d.err=1;render();document.getElementById('onb-n')?.focus();return}
  if(st.offices.some(o=>o.name.toLowerCase()===d.n.trim().toLowerCase())){toast(`Já existe um escritório ${d.n.trim()}. Use outro nome.`);return}}
  if(d.step===3&&el&&el.dataset&&el.dataset.skip)d.mails=['','',''];
  if(d.step===4&&!d.ag)d.ag=LIS(d)[0][0];
  go_(d.step+1)},
 'onb-logo'(){const d=D();d.logo=1;render()},
 'onb-nologo'(){D().logo=0;render()},
 'onb-done'(){const d=D(),n=d.n.trim(),b=BGS[d.bg],id='o'+Date.now().toString(36);
  st.offices.push({id,name:n,unit:'Matriz',role:'dono',color:'#B0B0B0',ini:initials(n),owner:'Você',plan:'Essencial',credits:{used:0,limit:20000},goal:null,stage:0,seg:d.seg,theme:{bg1:b[1],bg2:b[2],logoText:n},settings:{nome:n,regiao:'Brasil (São Paulo)',alcance:'rede',reten:'1 ano',ips:[],ipOn:false},teams:[{id:'atd',name:'Atendimento',gest:['Você'],users:['Você'],reach:'unidade',min:false,apps:[]}],agents:[],needs:[],clients:[],members:[{id:'x1',n:'Você',c:'Dono',r:'dono'},...d.mails.filter(Boolean).map((m,i)=>({id:'x'+(i+2),n:m.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,c=>c.toUpperCase()),c:'Convite enviado',r:'membro'}))],seats:5});
  st.office=id;let msg=`Escritório ${n} criado. Você é o dono.`;
  if(d.ag&&d.ag!=='none'){const nm=ACH(d,d.ag)[1];hoNewAgent({team:'atd',name:nm,role:PAP(d,d.ag),pron:ELA(d,d.ag)?'ela':'ele',photo:FOT(d,d.ag)});msg+=` O rascunho ${ELA(d,d.ag)?'da':'do'} ${nm} está no time Atendimento.`}
  st.onb=null;st.intro=true;go('inicio');toast(msg)}
});
Object.assign(INPUTS,{
 'onb-n'(el){D().n=el.value;D().err=0;const w=document.getElementById('onb-wm'),w2=document.getElementById('onb-wm2');if(w)w.innerHTML=wmL(D());if(w2)w2.textContent=el.value.trim()||'Seu escritório';el.classList.remove('bad');const er=el.nextElementSibling;if(er&&er.classList.contains('err'))er.remove()},
 'onb-m'(el){D().mails[+el.dataset.i]=el.value.trim()}
});
Object.assign(CHANGES,{
 'onb-seg'(el){const d=D();d.seg=el.value;d.ag='';render()},
 'onb-bg'(el){D().bg=+el.value;render();document.querySelector(`#onb input[name=onb-bg][value="${el.value}"]`)?.focus()},
 'onb-ag'(el){D().ag=el.value;render();document.querySelector(`#onb input[name=onb-ag][value="${el.value}"]`)?.focus()}
});
document.addEventListener('keydown',e=>{if(!D())return;if(e.key==='Escape'){e.stopPropagation();A['onb-close']()}else if(e.key==='Enter'&&e.target.id==='onb-n'){e.preventDefault();A['onb-next']({dataset:{}})}},true);
}
