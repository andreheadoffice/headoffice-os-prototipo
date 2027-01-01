/* Entrada, login e criar conta. Uma tela só, por cima do app: a parede do time fica viva e muda de lugar entre as etapas.
   Rotas: #entrada, #login, #login-senha (redefinir), #login-empresa, #login-codigo, #criar-conta. Nada aqui entra de verdade. */
(()=>{
const RT=['entrada','login','login-senha','login-empresa','login-codigo','criar-conta'];
const LK='ho-ent-lang',UK='ho-ent-ultimo';
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let lang=get(LK)==='en'?'en':'pt';
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---- textos ---- */
const TX={pt:{
 q:'Qual problema vamos resolver hoje?',sub:'Conte para a Iara. Ela chama o time certo e nada começa sem o seu ok.',lab:'Conte o problema',anexar:'Anexar arquivo',ir:'Montar meu time',indo:'Chamando o time',
 vazio:'Escreva uma frase ou escolha um dos exemplos.',grande:'passou de 20 MB e ficou de fora.',tirar:'Tirar',pausar:'Pausar exemplos',tocar:'Tocar exemplos',
 chips:[['vendas','Vendas','trending-up','Quero vender mais'],['atende','Atendimento','headphones','Quero atender melhor'],['loja','Gestão de loja','store','Quero cuidar melhor da loja'],['treina','Treinamento','graduation-cap','Quero treinar a equipe'],['expande','Expansão','rocket','Quero abrir mais unidades']],
 ex:['Vender mais pelo WhatsApp','Responder clientes à noite','Parar de comprar no susto','Treinar quem chegou agora','Abrir mais uma unidade'],
 entrar:'Entrar',criar:'Criar conta',precos:'Preços',franquia:'Seja franqueado',voltar:'Voltar',idioma:'Idioma',temaC:'Usar tema claro',temaE:'Usar tema escuro',menu:'Menu',inicio:'HeadOffice, ir para a entrada',fora:'Essa página fica fora deste desenho.',
 lt:'Entre no seu escritório',ls:'',google:'Continuar com Google',ms:'Microsoft',li:'LinkedIn',msA:'Continuar com Microsoft',liA:'Continuar com LinkedIn',emp:'Entrar com a conta da empresa',ou:'ou com e-mail',email:'E-mail',senha:'Senha',esqueci:'Esqueci a senha',ver:'Mostrar senha',oc:'Ocultar senha',novo:'Ainda não tem conta?',tem:'Já tem conta?',ultimo:'Usado por último',
 eVazio:'Escreva o seu e-mail.',eRuim:'Confira o e-mail. Falta o @ ou o final, como .com.',sVazia:'Escreva a sua senha.',erro:'E-mail ou senha não conferem. Tente de novo ou redefina a senha.',naoconf:'Falta confirmar este e-mail. Mandamos o link de novo.',desat:'Esta conta está desativada. Fale com quem cuida do seu escritório.',
 entrando:'Entrando',abrindo:(p)=>`Abrindo ${p}`,sso:d=>`${d} entra pela conta da empresa. Aqui não precisa de senha.`,irEmp:'Continuar na conta da empresa',
 et:'Entre com a conta da empresa',es:'Escreva o e-mail do trabalho. Levamos você para o login que a sua empresa já usa.',continuar:'Continuar',semEmp:'Não achamos login de empresa para este e-mail. Entre com e-mail e senha.',
 rt:'Vamos criar uma senha nova',rs:'Mandamos um link para o e-mail da sua conta.',mandar:'Mandar o link',mandando:'Mandando',
 vt:'Veja o seu e-mail',vs:e=>`Se houver uma conta com <b>${e}</b>, o link chega em instantes. Olhe também o spam.`,denovo:'Mandar de novo',em:n=>`Mandar de novo em ${n} s`,foi:'Link enviado de novo',vlogin:'Voltar para o login',
 ct:'Digite o código',cs:'São 6 números, no seu app autenticador.',cr:'Usar código de recuperação',crl:'Código de recuperação',cn:'Usar o app autenticador',cer:'Este código não vale. Confira no app e digite de novo.',conf:'Confirmar',confd:'Conferindo',cl:'Código de 6 números',
 kt:'Crie sua conta',ks:'Leva menos de um minuto.',kt2:n=>`Guarde o ${n}`,ks2:'Falta só a sua conta para entrar no escritório.',nome:'Seu nome',nVazio:'Escreva o seu nome.',regra:['8 caracteres','Um número','Um símbolo'],sFraca:'Falta cumprir as três regras da senha.',criando:'Criando a conta',
 mt:'Confirme o seu e-mail',ms_:e=>`Mandamos um link para <b>${e}</b>. Abra o e-mail e toque em confirmar.`,ja:'Já confirmei',
 desce:'Veja um dia com o time',
 ola:'Que bom te ver, Heitor',ola2:'Abrindo o seu escritório.',pronto:'Conta criada',
 faz:{vendas:{bento:'Responde na hora no WhatsApp',rita:'Retoma orçamentos parados'},atende:{bento:'Atende fora do horário',clara:'Recebe quem chega pelo site'},loja:{gui:'Faz os pedidos de compra',luna:'Fecha os números do dia'},treina:{clara:'Tira as dúvidas da equipe',luna:'Mostra onde reforçar'},expande:{rita:'Conversa com interessados',luna:'Compara as unidades'},agenda:{davi:'Confirma os horários',clara:'Marca pelo site'},outro:{iara:'Vou te fazer mais uma pergunta'}},
 chama:n=>`A Iara chamaria ${n}.`,e:' e '
},en:{
 q:'What problem can we solve today?',sub:'Tell Iara. She calls the right team, and nothing starts until you say yes.',lab:'Describe the problem',anexar:'Attach a file',ir:'Build my team',indo:'Calling the team',
 vazio:'Write a sentence or pick one of the examples.',grande:'is over 20 MB and was left out.',tirar:'Remove',pausar:'Pause examples',tocar:'Play examples',
 chips:[['vendas','Sales','trending-up','I want to sell more'],['atende','Customer service','headphones','I want better customer service'],['loja','Store management','store','I want to run my store better'],['treina','Training','graduation-cap','I want to train my team'],['expande','Expansion','rocket','I want to open more locations']],
 ex:['Sell more on WhatsApp','Reply to customers at night','Stop last-minute buying','Train our new hires','Open one more location'],
 entrar:'Sign in',criar:'Create account',precos:'Pricing',franquia:'Book a call',voltar:'Back',idioma:'Language',temaC:'Use light theme',temaE:'Use dark theme',menu:'Menu',inicio:'HeadOffice, go to the start page',fora:'That page is not part of this design.',
 lt:'Sign in to your office',ls:'',google:'Continue with Google',ms:'Microsoft',li:'LinkedIn',msA:'Continue with Microsoft',liA:'Continue with LinkedIn',emp:'Sign in with your company account',ou:'or with email',email:'Email',senha:'Password',esqueci:'Forgot password',ver:'Show password',oc:'Hide password',novo:'New here?',tem:'Already have an account?',ultimo:'Last used',
 eVazio:'Enter your email.',eRuim:'Check the email. The @ or the ending, such as .com, is missing.',sVazia:'Enter your password.',erro:'Email or password do not match. Try again or reset your password.',naoconf:'This email is not confirmed yet. We sent the link again.',desat:'This account is turned off. Talk to whoever runs your office.',
 entrando:'Signing in',abrindo:(p)=>`Opening ${p}`,sso:d=>`${d} signs in with the company account. No password needed here.`,irEmp:'Continue to company account',
 et:'Sign in with your company',es:'Enter your work email. We take you to the sign-in your company already uses.',continuar:'Continue',semEmp:'No company sign-in found for this email. Use your email and password.',
 rt:'Let’s set a new password',rs:'We send a link to the email on your account.',mandar:'Send the link',mandando:'Sending',
 vt:'Check your email',vs:e=>`If there is an account for <b>${e}</b>, the link arrives in a moment. Check spam too.`,denovo:'Send again',em:n=>`Send again in ${n}s`,foi:'Link sent again',vlogin:'Back to sign in',
 ct:'Enter the code',cs:'It has 6 digits, in your authenticator app.',cr:'Use a recovery code',crl:'Recovery code',cn:'Use the authenticator app',cer:'That code is not valid. Check the app and try again.',conf:'Confirm',confd:'Checking',cl:'6-digit code',
 kt:'Create your account',ks:'It takes less than a minute.',kt2:n=>`Save ${n}`,ks2:'Your account is the last step before you enter the office.',nome:'Your name',nVazio:'Enter your name.',regra:['8 characters','One number','One symbol'],sFraca:'The password still misses one of the three rules.',criando:'Creating account',
 mt:'Confirm your email',ms_:e=>`We sent a link to <b>${e}</b>. Open the email and tap confirm.`,ja:'I confirmed it',
 desce:'See a day with the team',
 ola:'Good to see you, Heitor',ola2:'Opening your office.',pronto:'Account created',
 faz:{vendas:{bento:'Replies right away on WhatsApp',rita:'Follows up on open quotes'},atende:{bento:'Answers after hours',clara:'Greets website visitors'},loja:{gui:'Places the purchase orders',luna:'Closes the day’s numbers'},treina:{clara:'Answers team questions',luna:'Shows where to improve'},expande:{rita:'Talks to interested people',luna:'Compares the locations'},agenda:{davi:'Confirms appointments',clara:'Books from the website'},outro:{iara:'I will ask you one more question'}},
 chama:n=>`Iara would call ${n}.`,e:' and '
}};
const t=()=>TX[lang];
const GENTE=[['bento','Bento'],['rita','Rita'],['luna','Luna'],['iara','Iara'],['gui','Guilherme'],['clara','Clara'],['davi','Davi']];
const NOME=Object.fromEntries(GENTE);
/* da frase para quem resolve: palavras simples, na ordem do mais específico */
const RX=[['agenda',/agend|consult|hor[aá]rio marcad|reserv|appointment|booking/i],['treina',/trein|ensin|capacit|chegou agora|acabou de chegar|onboard|train|new hire/i],['loja',/compr|estoque|loja\b|lojas\b(?!.*abrir)|fornec|caixa|insumo|store|stock|buying|inventory/i],['expande',/expan|unidade|franq|filia|abrir|crescer|location|franchise|grow/i],['atende',/atend|respond|cliente|sac\b|suporte|d[uú]vida|noite|madrugada|reclam|service|repl|support|customer/i],['vendas',/vend|venda|lead|or[cç]ament|fatur|whats|sell|sales|quote|revenue/i]];
/* ganha o assunto que aparece primeiro na frase; "cliente" e "whats" sozinhos pesam menos */
const FRACO=/^(client|cliente|customer|whats|service)$/i;
const tema=s=>{const x=(s||'').trim();if(!x)return null;if(/abrir mais|open (one )?more/i.test(x))return 'expande';if(/client\w* (que )?(n[aã]o )?compr|customers? (don.?t )?buy/i.test(x))return 'vendas';
 let m=null,mp=1e9;for(const [k,r] of RX)for(const h of x.matchAll(new RegExp(r.source,'gi'))){const q=h.index+(FRACO.test(h[0])?1e4:0);if(q<mp){mp=q;m=k}}
 return m||(x.length>14?'outro':null)};

/* ---- marcas oficiais dos botões ---- */
const G=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.95l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>`;
const M=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M2 2h9.5v9.5H2z"/><path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z"/><path fill="#00A4EF" d="M2 12.5h9.5V22H2z"/><path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z"/></svg>`;
const L=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>`;

/* ---- estado ---- */
const zero=()=>({txt:'',arq:[],err:'',busy:'',email:'',senha:'',nome:'',ver:0,eE:'',eS:'',eN:'',eT:'',step:'',cod:'',rec:0,seg:0,mau:0,menu:''});
let S=zero(),el=null,rota='',demo={i:0,on:true,tm:0},reTm=0;
const $=q=>el&&el.querySelector(q);
const fE=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const ssoDe=e=>{const d=(e.split('@')[1]||'').toLowerCase();return d==='redesabor.exemplo'?d:''};

/* ---- parede do time ---- */
/* Retrato oficial da Iara, do marketing (29/12). As outras expressões trazem só o rosto: corpo, luz e fundo são os mesmos. */
const IARA_FOTO='img/entrada/iara.webp';
const parede=()=>GENTE.map(([k,n])=>`<figure class="pn" data-p="${k}" style="view-transition-name:pn-${k}"><div class="pn-f">${k==='iara'?`<span class="ia-q"><img src="${IARA_FOTO}" alt="" width="858" height="1576" decoding="async"></span>`:`<img src="img/iagentes/${k}/foto.webp" alt="" width="800" height="800" decoding="async">`}</div><figcaption><b>${k==='iara'?'<span class="nm-i">Iara</span>':n}</b><span></span></figcaption></figure>`).join('');
let atual='';
function chama(k){ // quem dá um passo à frente
 if(!el||k===atual)return;atual=k||'';if(S.txt&&window.EntPag)EntPag.tema(k);const f=k?t().faz[k]:{};el.classList.toggle('tem',!!k);
 el.querySelectorAll('.e-w .pn').forEach(p=>{const d=f[p.dataset.p];p.classList.toggle('on',!!d);if(d)p.querySelector('figcaption span:last-child').textContent=d;if(d&&!RM()){const v=p.querySelector('iagente-vivo');v&&v.gesto&&v.isConnected&&v.gesto('sorriso',1100)}});acende()}
const nomes=k=>Object.keys(t().faz[k]||{}).map(x=>NOME[x]).join(t().e);
/* os rostos só ganham movimento no computador, depois da primeira pintura. Na entrada, só os de quem foi chamado
   (cada rosto pesa uns 450 KB); no login, um por vez */
let prontoV=0,filaV=0;
function acende(){if(!el||!prontoV||!FINE()||RM()||!window.customElements||!customElements.get('iagente-vivo'))return;clearTimeout(filaV);
 const casaV=rota==='entrada',L=[...el.querySelectorAll('.pn:not([data-p=iara]) .pn-f>img')].filter(im=>{const p=im.closest('.pn');return casaV?p.classList.contains('on'):getComputedStyle(p).display!=='none'});
 const im=L[0];if(!im)return;const q=im.closest('.pn').dataset.p,v=document.createElement('iagente-vivo');v.setAttribute('quem',q);im.replaceWith(v);v.append(im);if(L[1])filaV=setTimeout(acende,140)}
const olha=(x,y)=>dispatchEvent(new PointerEvent('pointermove',{clientX:x,clientY:y,pointerType:'mouse'}));
let olhoTm=0;
/* troca só o rosto da Iara: o anterior sai de uma vez e o novo chega em movimento, então nunca há dois rostos no mesmo quadro */
let rst='',rsT=0;
function rostos(){const q=$('.ia-q');if(!q||q.children.length>1)return;['frente','lado','baixo','sorriso','surpresa'].forEach(k=>{const i=new Image;i.src=`img/entrada/iara-${k}.webp`;i.alt='';i.dataset.r=k;i.className='ia-r';q.append(i);i.decode&&i.decode().then(()=>{i.ok=1},()=>{})})}
function rosto(k,ms){clearTimeout(rsT);if(!el)return;rostos();if(k!==rst){rst=k;/* o rosto novo só entra quando a foto dele já está pronta: até lá fica o anterior, nunca um borrado nem um vazio */
  const L=[...el.querySelectorAll('.ia-r')],i=L.find(x=>x.dataset.r===(k||'frente')),poe=()=>{if(rst===k&&i&&i.naturalWidth)L.forEach(x=>x.classList.toggle('on',x===i))};if(i&&i.decode&&!i.ok)i.decode().then(()=>{i.ok=1;poe()},poe);else poe()}
 if(ms)rsT=setTimeout(()=>rosto(''),ms)}
function segue(modo,inp){clearInterval(olhoTm);if(!modo||!FINE())return;const f=()=>{if(!inp.isConnected||document.activeElement!==inp){clearInterval(olhoTm);return}const r=inp.getBoundingClientRect();modo==='senha'?olha(-900,innerHeight*1.6):olha(r.left+Math.min(r.width-20,20+inp.value.length*8),r.top+20)};f();olhoTm=setInterval(f,900)}
const gesto=(g,ms)=>{if(!RM())el&&el.querySelectorAll('iagente-vivo').forEach(v=>v.gesto&&v.gesto(g,ms))};

/* ---- peças ---- */
const btn=(cls,act,h,busy,lab)=>`<button type="${act==='submit'?'submit':'button'}" class="eb ${cls}" ${act!=='submit'?`data-act="${act}"`:''} ${busy?'aria-busy="true" disabled':''}>${busy?`<i class="gira" aria-hidden="true"></i><span>${lab}</span>`:h}</button>`;
const campo=(id,l,type,val,err,o={})=>`<div class="ef ${err||o.mau?'bad':''}"><div class="ef-l"><label for="${id}">${l}</label>${o.extra||''}</div><div class="ef-i"><input id="${id}" type="${type}" value="${esc(val)}" autocomplete="${o.ac||'off'}" ${o.mode?`inputmode="${o.mode}"`:''} ${o.ph?`placeholder="${o.ph}"`:''} ${o.off?'disabled':''} ${err||o.mau?`aria-invalid="true" aria-describedby="${err?id+'-e':'en-t'}"`:''} autocapitalize="none" spellcheck="false">${o.slot||''}</div>${err?`<p class="ef-e" id="${id}-e" role="alert">${ic('circle-alert','s')}<span>${err}</span></p>`:''}</div>`;
const social=()=>{const u=get(UK),x=t(),b=k=>u===k?`<em class="ult">${x.ultimo}</em>`:'';return `<div class="es">
 <button type="button" class="eb so" data-act="ent-oauth" data-p="google" ${S.busy?'disabled':''} ${S.busy==='google'?'aria-busy="true"':''}>${S.busy==='google'?'<i class="gira" aria-hidden="true"></i>':G}<span>${S.busy==='google'?x.abrindo('Google'):x.google}</span>${b('google')}</button>
 <button type="button" class="eb so" data-act="ent-oauth" data-p="microsoft" aria-label="${x.msA}" ${S.busy?'disabled':''} ${S.busy==='microsoft'?'aria-busy="true"':''}>${S.busy==='microsoft'?'<i class="gira" aria-hidden="true"></i>':M}<span>${x.ms}</span>${b('microsoft')}</button>
 <button type="button" class="eb so" data-act="ent-oauth" data-p="linkedin" aria-label="${x.liA}" ${S.busy?'disabled':''} ${S.busy==='linkedin'?'aria-busy="true"':''}>${S.busy==='linkedin'?'<i class="gira" aria-hidden="true"></i>':L}<span>${x.li}</span>${b('linkedin')}</button></div><div class="eou"><span>${x.ou}</span></div>`};
const olhoB=()=>`<button type="button" class="ef-b" data-act="ent-ver" aria-label="${S.ver?t().oc:t().ver}" aria-pressed="${!!S.ver}">${ic(S.ver?'eye-off':'eye')}</button>`;
const volta=(h,l)=>`<a class="ev" href="#${h}">${ic('arrow-left','s')}${l}</a>`;
function forma(){const x=t(),r=rota;
 if(S.step==='ok')return `<div class="eok" role="status"><span class="eok-i">${ic('check','l')}</span><h1 tabindex="-1">${S.conta?x.pronto:x.ola}</h1><p>${x.ola2}</p></div>`;
 if(r==='login'){const d=ssoDe(S.email);return `<h1 tabindex="-1">${x.lt}</h1>${social()}<form data-f="login" novalidate>
  ${campo('en-e',x.email,'email',S.email,S.eE,{ac:'username',mode:'email',ph:lang==='en'?'you@yourcompany':'nome@suaempresa'})}
  ${d?`<div class="esso">${ic('building-2')}<span>${x.sso(esc(d))}</span></div>`:campo('en-s',x.senha,S.ver?'text':'password',S.senha,S.eS,{ac:'current-password',mau:S.eT&&S.mau,slot:olhoB(),extra:`<a href="#login-senha">${x.esqueci}</a>`})}
  ${S.eT?`<p class="eal" id="en-t" role="alert">${ic('circle-alert')}<span>${S.eT}</span></p>`:''}
  ${btn('p','submit',d?`<span>${x.irEmp}</span>${ic('arrow-right','s')}`:x.entrar,S.busy==='form',x.entrando)}</form>
  ${d?'':`<p class="ep"><a href="#login-empresa">${x.emp}</a></p>`}`}
 if(r==='login-empresa')return `${volta('login',x.vlogin)}<h1 tabindex="-1">${x.et}</h1><p class="eds">${x.es}</p><form data-f="empresa" novalidate>${campo('en-e',x.email,'email',S.email,S.eE,{ac:'username',mode:'email',ph:lang==='en'?'you@yourcompany':'nome@suaempresa'})}${btn('p','submit',x.continuar,S.busy==='form',x.entrando)}</form>`;
 if(r==='login-senha')return S.step==='foi'?`<span class="eic">${ic('mail-check','l')}</span><h1 tabindex="-1">${x.vt}</h1><p class="eds">${x.vs(esc(S.email))}</p>${btn('s','ent-reenvia',S.seg?`<span class="num">${x.em(S.seg)}</span>`:x.denovo,0).replace('<button',S.seg?'<button disabled':'<button')}<p class="ep"><a href="#login">${x.vlogin}</a></p>`
  :`${volta('login',x.vlogin)}<h1 tabindex="-1">${x.rt}</h1><p class="eds">${x.rs}</p><form data-f="senha" novalidate>${campo('en-e',x.email,'email',S.email,S.eE,{ac:'username',mode:'email',ph:lang==='en'?'you@yourcompany':'nome@suaempresa'})}${btn('p','submit',x.mandar,S.busy==='form',x.mandando)}</form>`;
 if(r==='login-codigo')return `${volta('login',x.vlogin)}<h1 tabindex="-1">${x.ct}</h1><p class="eds">${S.rec?'':x.cs}</p><form data-f="codigo" novalidate>${S.rec?campo('en-c',x.crl,'text',S.cod,S.eE,{ac:'one-time-code'}):`<div class="ec ${S.eE?'bad':''}"><label class="sr" for="en-c">${x.cl}</label><input id="en-c" value="${esc(S.cod)}" inputmode="numeric" maxlength="6" autocomplete="one-time-code" ${S.eE?'aria-invalid="true" aria-describedby="en-c-e"':''}><div class="ec-s" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<i class="${i===S.cod.length?'at':''}">${esc(S.cod[i]||'')}</i>`).join('')}</div>${S.eE?`<p class="ef-e" id="en-c-e" role="alert">${ic('circle-alert','s')}<span>${S.eE}</span></p>`:''}</div>`}${btn('p','submit',x.conf,S.busy==='form',x.confd)}</form><p class="ep"><button type="button" class="elk" data-act="ent-rec">${S.rec?x.cn:x.cr}</button></p>`;
 if(r==='criar-conta'){const n=st.onb&&st.onb.guardar?esc(st.onb.n.trim()):'';
  if(S.step==='foi')return `<span class="eic">${ic('mail-check','l')}</span><h1 tabindex="-1">${x.mt}</h1><p class="eds">${x.ms_(esc(S.email))}</p>${btn('p','ent-confirmei',x.ja,0)}${btn('s','ent-reenvia',S.seg?`<span class="num">${x.em(S.seg)}</span>`:x.denovo,0).replace('<button',S.seg?'<button disabled':'<button')}`;
  const R=regras();return `<h1 tabindex="-1">${n?x.kt2(n):x.kt}</h1><p class="eds">${n?x.ks2:x.ks}</p>${social()}<form data-f="conta" novalidate>${campo('en-n',x.nome,'text',S.nome,S.eN,{ac:'name'})}${campo('en-e',x.email,'email',S.email,S.eE,{ac:'email',mode:'email',ph:lang==='en'?'you@yourcompany':'nome@suaempresa'})}${campo('en-s',x.senha,S.ver?'text':'password',S.senha,S.eS,{ac:'new-password',slot:olhoB()})}<ul class="erg">${x.regra.map((q,i)=>`<li class="${R[i]?'ok':''}">${ic(R[i]?'circle-check':'circle','s')}${q}</li>`).join('')}</ul>${btn('p','submit',x.criar,S.busy==='form',x.criando)}</form>`}
 return ''}
const regras=()=>[S.senha.length>=8,/\d/.test(S.senha),/[^A-Za-z0-9]/.test(S.senha)&&/[A-Za-z]/.test(S.senha)];

/* ---- topo ---- */
const claro=()=>!!(window.a11yLight&&a11yLight());
function topo(){const x=t(),au=rota!=='entrada',cr=rota==='criar-conta';
 return `<a class="em" href="#entrada" aria-label="${x.inicio}"><img src="img/entrada/marca-${claro()?'claro':'escuro'}.webp" alt="" width="620" height="92"></a><span class="sp"></span>
 <nav class="en" aria-label="${x.menu}"><button type="button" class="et" data-act="ent-fora">${x.precos}</button><button type="button" class="et" data-act="ent-fora">${x.franquia}</button></nav>
 <button type="button" class="et ei" data-act="ent-lang" aria-label="${x.idioma}: ${lang==='pt'?'Português':'English'}">${ic('languages')}<span>${lang==='pt'?'PT':'EN'}</span></button>
 <button type="button" class="et ei" data-act="ent-tema" aria-label="${claro()?x.temaE:x.temaC}" data-tip="${claro()?x.temaE:x.temaC}">${ic(claro()?'moon':'sun')}</button>
 ${au&&!cr?`<a class="eb s sm" href="#criar-conta">${x.criar}</a>`:`<a class="eb s sm" href="#login">${x.entrar}</a>`}`}
function casa(){const x=t();return `<h1 class="eq" tabindex="-1">${x.q}</h1><p class="esb">${x.sub.replace('Iara','<span class="nm-i">Iara</span>')}</p>
 <form class="ew" data-f="pedido" novalidate><div class="ew-l" data-sz="g"><div class="ew-g" aria-hidden="true"><span></span><i></i></div><label class="sr" for="en-p">${x.lab}</label><textarea id="en-p" rows="1" maxlength="2000" enterkeyhint="go" spellcheck="false">${esc(S.txt)}</textarea></div>
 <div class="ew-a"></div><p class="ew-e" role="alert"></p>
 <div class="ew-b"><button type="button" class="et ei" data-act="ent-anexa" aria-label="${x.anexar}" data-tip="${x.anexar}">${ic('paperclip')}</button><input type="file" id="en-f" multiple hidden>
 <div class="ew-c">${x.chips.map(([k,l,i])=>`<button type="button" class="ek" data-act="ent-chip" data-k="${k}">${ic(i,'s')}${l}</button>`).join('')}</div>
 <button type="submit" class="eb p ew-go"><span>${x.ir}</span>${ic('arrow-right','s')}</button></div><p class="sr" aria-live="polite" id="en-v"></p></form>`}

/* ---- pintura ---- */
function monta(){el=document.createElement('div');el.id='ent';el.setAttribute('data-a11y-skip','');el.innerHTML=`<div class="e-luz" aria-hidden="true"></div><div class="e-1"><header class="e-t"></header><main class="e-c"><section class="e-h"></section><section class="e-f"><div class="e-fi"></div></section></main><div class="e-w" aria-hidden="true">${parede()}</div><button type="button" class="e-dn" data-act="lp-desce"></button><button type="button" class="et ei e-pz" data-act="ent-pausa"></button></div><div class="lp"></div>`;
 document.body.appendChild(el);el.addEventListener('submit',envia);el.addEventListener('input',digita);el.addEventListener('keydown',tecla);el.addEventListener('scroll',e=>e.target.id==='en-p'&&beiras(),true);el.addEventListener('focusin',foco);el.addEventListener('focusout',()=>{clearInterval(olhoTm);clearTimeout(rsT);if(rst!=='sorriso')rsT=setTimeout(()=>rosto(''),160)});$('.e-h').innerHTML=casa();const f=$('#en-f');f.addEventListener('change',anexa);
 (window.requestIdleCallback||(f=>setTimeout(f,600)))(()=>setTimeout(()=>{prontoV=1;acende()},500))}
function pintaT(){const h=$('.e-t');if(h)h.innerHTML=topo();const p=$('.e-pz');if(p){p.innerHTML=ic(demo.on?'pause':'play','s');p.setAttribute('aria-label',demo.on?t().pausar:t().tocar);p.hidden=!!S.txt}const d=$('.e-dn');if(d)d.innerHTML=`${t().desce}${ic('chevron-down','s')}`}
function pintaF(fid){const b=$('.e-fi');if(!b)return;const a=document.activeElement,id=fid||(b.contains(a)&&a.id),s=a&&a.id===id&&a.selectionStart!=null&&a.type!=='email'?a.selectionStart:null;b.innerHTML=forma();if(id){const n=b.querySelector('#'+id);if(n){n.focus({preventScroll:true});if(s!=null)try{n.setSelectionRange(s,s)}catch(e){}}}}
/* tira o erro ou troca a senha pelo acesso da empresa sem mexer no campo em que a pessoa está escrevendo */
function pintaV(id){const b=$('.e-fi'),i=$('#'+id),f=i&&i.form;if(!f)return pintaF(id);const T=document.createElement('template');T.innerHTML=forma();const nf=T.content.querySelector('form'),ni=nf&&nf.querySelector('#'+id);if(!ni)return pintaF(id);
 const fica=[...f.children].find(c=>c.contains(i)),novo=[...nf.children].find(c=>c.contains(ni));[...f.children].forEach(c=>c!==fica&&c.remove());let antes=true;[...nf.children].forEach(c=>{if(c===novo){antes=false;return}antes?fica.before(c):f.append(c)});
 const ep=b.querySelector('.ep'),ne=T.content.querySelector('.ep');ep&&!ne?ep.remove():!ep&&ne&&b.append(ne);
 fica.className=novo.className;fica.querySelectorAll('.ef-e').forEach(e=>e.remove());const er=novo.querySelector('.ef-e');er&&fica.append(er);['aria-invalid','aria-describedby'].forEach(a=>{const v=ni.getAttribute(a);v?i.setAttribute(a,v):i.removeAttribute(a)})}
function troca(fn){if(document.startViewTransition&&!RM()&&!document.hidden){const d=document.documentElement;d.classList.add('ent-vt');const v=document.startViewTransition(fn);v.ready.catch(()=>{});v.updateCallbackDone.catch(()=>{});v.finished.catch(()=>{}).finally(()=>d.classList.remove('ent-vt'));return v.updateCallbackDone}fn();return Promise.resolve()}
function mostra(r){const ant=rota,pri=!el;rota=r;if(pri)monta();const H=document.documentElement;H.classList.add('ent-open');document.getElementById('root').inert=!st.modal;
 const casaV=r==='entrada';el.dataset.r=r;el.classList.toggle('v-h',casaV);el.classList.toggle('v-f',!casaV);$('.e-h').inert=!casaV;$('.e-f').inert=casaV;
 if(ant!==r){S={...S,eE:'',eS:'',eN:'',eT:'',step:'',busy:'',cod:'',rec:0,ver:0,seg:0,conta:0};clearInterval(reTm);el.scrollTop=0}
 pintaT();pintaF();pagina();if(r!=='entrada')setTimeout(rostos,400);rst=rst==='sorriso'?rst:'';if(ant&&ant!==r)setTimeout(acende,700);
 if(casaV){if(S.txt){const k=S.k||tema(S.txt);chama(k);marca(k);mede()}else roda()}else{clearTimeout(demo.tm);chama('')}
 document.title={entrada:'HeadOffice',login:t().entrar+' · HeadOffice','criar-conta':t().criar+' · HeadOffice'}[r]||t().entrar+' · HeadOffice';
 if(!pri)dispatchEvent(new Event('resize'))}
/* a página inteira entra depois da primeira pintura, e só na entrada */
let pgL='',pgT=0;
const API={IARA:IARA_FOTO,ic,esc,RM,toast:m=>toast(m),lang:()=>lang,el:()=>el,txt:()=>S.txt,tema:()=>S.k||tema(S.txt)||(S.txt?'outro':''),faz:k=>t().faz[k],nome:k=>NOME[k],
 escreve(s,k){S.k=k||'';const a=$('#en-p');a.value=s;pedido(s)},envia(b){b&&b.focus({preventScroll:true});topo1(0);$('.ew').requestSubmit()},topo:f=>topo1(f),
 sorri(q){const v=q&&q.querySelector('iagente-vivo');v&&v.gesto&&!RM()&&v.gesto('sorriso',1200)},
 vivo(q,k){if(!q||!prontoV||!FINE()||RM()||!window.customElements||!customElements.get('iagente-vivo'))return;const im=q.querySelector(':scope>img');if(!im)return;const v=document.createElement('iagente-vivo');v.setAttribute('quem',k);im.replaceWith(v);v.append(im)},
 liga(){document.getElementById('root').inert=false;st.chat.agent='iara';openModal({k:'call',id:'iara'})}};
function topo1(f){el.scrollTo({top:0,behavior:RM()||el.scrollTop>innerHeight*6?'auto':'smooth'});if(f)$('#en-p').focus({preventScroll:true})}
function pagina(){clearTimeout(pgT);if(rota!=='entrada'||!window.EntPag)return;const b=$('.lp'),f=()=>{if(!el||rota!=='entrada')return;const y=el.scrollTop;pgL=lang;EntPag.monta(API,b,S.k||tema(S.txt));el.scrollTop=y};if(b.firstChild){if(pgL!==lang)f();return}pgT=setTimeout(f,120)}
function some(){if(!el)return;clearTimeout(demo.tm);clearInterval(olhoTm);clearInterval(reTm);el.remove();el=null;rota='';atual='';S=zero();document.documentElement.classList.remove('ent-open');document.getElementById('root').inert=false;document.title='Protótipo HeadOffice OS'}

/* ---- exemplos que se escrevem sozinhos: uma volta, e param ---- */
function fant(s){const g=$('.ew-g span');if(g)g.textContent=s}
function roda(){clearTimeout(demo.tm);const X=t().ex,g=()=>el&&rota==='entrada'&&!S.txt;if(!g())return;fant(X[demo.i%X.length]);chama(tema(X[demo.i%X.length]));if(!demo.on||RM()){return}
 const passo=(f,ms)=>{demo.tm=setTimeout(()=>{if(g()&&demo.on&&!document.hidden)f();else if(g()&&demo.on)passo(f,900)},ms)};
 const apaga=(s)=>{if(s.length){fant(s.slice(0,-2));passo(()=>apaga(s.slice(0,-2)),16)}else{demo.i++;if(demo.i>=X.length){demo.i=0;demo.on=false;pintaT()}escreve(X[demo.i],0)}};
 const escreve=(s,n)=>{fant(s.slice(0,n));if(n===Math.ceil(s.length*.55))chama(tema(s));if(n<s.length)passo(()=>escreve(s,n+1),36);else if(demo.on)passo(()=>apaga(s),2600);else fant(s)};
 passo(()=>apaga(X[demo.i%X.length]),3200)}

/* ---- campo do pedido ---- */
function mede(){const a=$('#en-p');if(!a)return;const n=a.value.length,b=$('.ew-l');b.dataset.sz=n>90?'p':n>34?'m':'g';b.classList.toggle('cheio',n>0);a.style.height='auto';a.style.height=Math.min(a.scrollHeight,innerWidth<700?150:168)+'px';beiras()}
/* texto maior que o campo: a linha some aos poucos na beirada, em vez de cortada ao meio */
function beiras(){const a=$('#en-p');if(!a)return;const f=a.scrollHeight-a.clientHeight,m=f>2;a.classList.toggle('rola',m);if(m){a.style.setProperty('--mt',Math.min(26,a.scrollTop)+'px');a.style.setProperty('--mb',Math.min(26,Math.max(0,f-a.scrollTop))+'px')}}
let voz=0;
function pedido(s,mostraFoco){const era=S.txt;S.txt=s;S.err='';if(!s)S.k='';$('.ew-e').textContent='';mede();if(!!era!==!!s)pintaT();clearTimeout(demo.tm);if(!s){marca('');roda();return}const k=S.k||tema(s);chama(k);marca(k);clearTimeout(voz);voz=setTimeout(()=>{const v=$('#en-v');if(v)v.textContent=k&&k!=='outro'?t().chama(nomes(k)):''},900)}
const marca=k=>el.querySelectorAll('.ek').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
function arqs(){$('.ew-a').innerHTML=S.arq.map((f,i)=>`<span class="ea">${ic('file-text','s')}<b>${esc(f)}</b><button type="button" data-act="ent-tira" data-i="${i}" aria-label="${t().tirar} ${esc(f)}">${ic('x','s')}</button></span>`).join('')}
function anexa(e){const L=[...e.target.files],g=L.filter(f=>f.size>20971520);S.arq=[...S.arq,...L.filter(f=>f.size<=20971520).map(f=>f.name)].slice(0,10);e.target.value='';arqs();$('.ew-e').textContent=g.length?`${g[0].name} ${t().grande}`:''}

/* ---- eventos ---- */
function digita(e){const i=e.target;if(i.id==='en-p'){pedido(i.value.replace(/\n/g,' '));return}
 if(i.id==='en-e'){const d0=ssoDe(S.email);S.email=i.value.trim();if(S.eE||S.eT||(rota==='login'&&d0!==ssoDe(S.email))){S.eE='';S.eT='';S.mau=0;pintaV('en-e')}}
 if(i.id==='en-s'){S.senha=i.value;if(rota==='criar-conta'){const R=regras();el.querySelectorAll('.erg li').forEach((l,k)=>{if(l.classList.contains('ok')!==R[k]){l.classList.toggle('ok',R[k]);l.querySelector('svg').outerHTML=ic(R[k]?'circle-check':'circle','s')}})}if(S.eS||S.eT){S.eS='';S.eT='';S.mau=0;pintaV('en-s')}}
 if(i.id==='en-n'){S.nome=i.value;if(S.eN){S.eN='';pintaV('en-n')}}
 if(i.id==='en-c'){S.cod=S.rec?i.value:i.value.replace(/\D/g,'').slice(0,6);if(!S.rec)i.value=S.cod;const had=S.eE;S.eE='';if(had)pintaV('en-c');el.querySelectorAll('.ec-s i').forEach((q,k)=>{q.textContent=S.cod[k]||'';q.classList.toggle('at',k===S.cod.length)});if(!S.rec&&S.cod.length===6)conf()}
 if(rota!=='entrada')rosto(i.id==='en-s'&&i.type==='password'?'baixo':'lado');if(rota!=='entrada'&&i.id!=='en-s')segue('texto',i)}
function foco(e){const i=e.target;if(rota!=='entrada')rosto(S.mau?'surpresa':i.id==='en-s'?(i.type==='password'?'baixo':'lado'):i.matches('.e-f input')?'lado':'');if(i.id==='en-s')segue(i.type==='password'?'senha':'texto',i);else if(i.matches('.e-f input'))segue('texto',i)}
function tecla(e){if(e.target.id==='en-p'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();e.target.form.requestSubmit()}}
/* quem começa a escrever sem clicar já cai no campo; Ctrl K não abre a busca do app por baixo */
document.addEventListener('keydown',e=>{if(!el||st.onb)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();return}
 if(rota==='entrada'&&e.key.length===1&&e.key!==' '&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)&&!st.modal)$('#en-p').focus({preventScroll:true})},true);
const espera=(ms,f)=>{const r=rota,e0=el;setTimeout(()=>{if(el&&el===e0&&rota===r)f()},ms)};
function entra(m,conta){put(UK,m);S.busy='';S.step='ok';S.conta=conta?1:0;pintaF();$('.e-fi h1').focus({preventScroll:true});gesto('riso',1500);rosto('sorriso');espera(1300,()=>{if(st.onb&&st.onb.guardar){const o=st.onb;delete o.guardar;o.conta=1;A['onb-done']();return}go('inicio')})}
function conf(){if(S.busy)return;S.busy='form';pintaF();espera(700,()=>{S.busy='';if(!S.rec&&S.cod==='000000'){S.cod='';S.eE=t().cer;pintaF();$('#en-c').focus();gesto('surpresa',900)}else entra('senha')})}
const reenvia=()=>{S.seg=30;clearInterval(reTm);reTm=setInterval(()=>{S.seg--;const b=$('[data-act=ent-reenvia]');if(!b||S.seg<=0){clearInterval(reTm);S.seg=0;if(b){b.disabled=false;b.textContent=t().denovo}return}b.firstElementChild.textContent=t().em(S.seg)},1000)};
function envia(e){e.preventDefault();const f=e.target.dataset.f,x=t();if(S.busy)return;
 if(f==='pedido'){if(!S.txt.trim()&&!S.arq.length){$('.ew-e').textContent=x.vazio;$('#en-p').focus({preventScroll:true});return}
  const k=S.k||tema(S.txt)||'outro',b=$('.ew-go');b.disabled=true;b.setAttribute('aria-busy','true');b.innerHTML=`<i class="gira" aria-hidden="true"></i><span>${x.indo}</span>`;S.busy='pedido';chama(k);gesto('sorriso',1200);rosto('sorriso');
  espera(900,()=>{S.busy='';b.disabled=false;b.removeAttribute('aria-busy');b.innerHTML=`<span>${x.ir}</span>${ic('arrow-right','s')}`;troca(()=>comeca(k))});return}
 const mail=()=>{if(!S.email){S.eE=x.eVazio}else if(!fE(S.email))S.eE=x.eRuim;return !S.eE};S.eE=S.eS=S.eN=S.eT='';S.mau=0;
 if(f==='login'){const d=ssoDe(S.email),okE=mail();if(!d&&!S.senha)S.eS=x.sVazia;if(!okE||S.eS){pintaF(okE?'en-s':'en-e');return}
  S.busy='form';pintaF();$('.eb.p').focus({preventScroll:true});espera(900,()=>{S.busy='';const u=S.email.split('@')[0].toLowerCase();if(d){entra('empresa');return}
   if(/^errad/.test(S.senha)){S.senha='';S.eS='';S.eT=x.erro;S.mau=1;pintaF();$('#en-s').focus();gesto('surpresa',900);rosto('surpresa');return}
   if(u==='novo'){S.eT=x.naoconf;pintaF();return}if(u==='desativada'){S.eT=x.desat;pintaF();return}
   if(u==='codigo'){go('login-codigo');return}entra('senha')});return}
 if(f==='empresa'){if(!mail()){pintaF('en-e');return}S.busy='form';pintaF();espera(900,()=>{S.busy='';if(ssoDe(S.email))entra('empresa');else{S.eE=x.semEmp;pintaF('en-e')}});return}
 if(f==='senha'){if(!mail()){pintaF('en-e');return}S.busy='form';pintaF();espera(800,()=>{S.busy='';S.step='foi';reenvia();pintaF();$('.e-fi h1').focus({preventScroll:true})});return}
 if(f==='codigo'){if(S.cod.trim().length<6){S.eE=x.cer;pintaF('en-c');return}conf();return}
 if(f==='conta'){if(!S.nome.trim())S.eN=x.nVazio;mail();if(regras().includes(false))S.eS=S.senha?x.sFraca:x.sVazia;if(S.eN||S.eE||S.eS){pintaF(S.eN?'en-n':S.eE?'en-e':'en-s');return}
  S.busy='form';pintaF();espera(900,()=>{S.busy='';S.step='foi';reenvia();pintaF();$('.e-fi h1').focus({preventScroll:true})})}}
/* passa o pedido e quem foi chamado para o onboarding */
function comeca(k){const F=TX.pt.faz[k]||{},q=Object.keys(F).filter(x=>x!=='iara');A.newoffice();Object.assign(st.onb,{pedido:S.txt.trim()||S.arq.join(', '),time:q.map(x=>{const a=st.offices.flatMap(o=>o.agents).find(a=>a.id===x)||{};return {k:x,n:NOME[x],d:F[x],role:a.role||'IAgente',pron:a.pron||'ela',foto:`img/iagentes/${x}/foto.webp`}}),deEntrada:1});render()}

if(window.EntPag)Object.assign(A,EntPag.A);
Object.assign(A,{
 'ent-chip'(b){const c=t().chips.find(c=>c[0]===b.dataset.k),a=$('#en-p'),meu=S.txt.trim()&&!['pt','en'].some(l=>TX[l].chips.some(q=>q[3]===S.txt));/* quem já escreveu não perde o texto: o tema só troca quem é chamado */
  if(meu){S.k=c[0];pedido(S.txt)}else{S.k='';a.value=c[3];pedido(c[3])}chama(c[0]);marca(c[0]);a.focus({preventScroll:true});a.setSelectionRange(a.value.length,a.value.length)},
 'ent-anexa'(){$('#en-f').click()},'ent-tira'(b){S.arq.splice(+b.dataset.i,1);arqs();$('[data-act=ent-anexa]').focus()},
 'ent-pausa'(){demo.on=!demo.on;pintaT();roda();$('.e-pz').focus()},
 'ent-fora'(){toast(t().fora)},
 'ent-lang'(){lang=lang==='pt'?'en':'pt';put(LK,lang);const v=S.txt;$('.e-h').innerHTML=casa();$('#en-f').addEventListener('change',anexa);arqs();atual='';mostra(rota);if(v)mede();$('[data-act=ent-lang]').focus()},
 'ent-tema'(){const P=a11yP();P.tema=claro()?'escuro':'claro';put('ho-a11y',JSON.stringify(P));troca(()=>{a11yApply(true);pintaT()}).then(()=>{const b=$('[data-act=ent-tema]');b&&b.focus({preventScroll:true})})},
 'ent-ver'(){S.ver=!S.ver;const i=$('#en-s'),p=i.selectionStart;pintaF();const n=$('#en-s');n.focus({preventScroll:true});n.setSelectionRange(p,p)},
 'ent-oauth'(b){if(S.busy)return;const p=b.dataset.p;S.busy=p;S.eE=S.eS=S.eT=S.eN='';pintaF();espera(1100,()=>entra(p,rota==='criar-conta'))},
 'ent-rec'(){S.rec=!S.rec;S.cod='';S.eE='';pintaF();$('#en-c').focus()},
 'ent-reenvia'(){reenvia();const b=$('[data-act=ent-reenvia]');b.innerHTML=`<span class="num">${t().em(S.seg)}</span>`;b.disabled=true;toast(t().foi)},
 'ent-confirmei'(){entra('senha',1)},
 'ent-estado'(b){const k=b.dataset.k;const vai=(r,f)=>{if(rota!==r){location.hash=r;setTimeout(f,700)}else f()};
  if(k==='erro')vai('login',()=>{S.email='heitor@sabormineiro.exemplo';S.senha='errada';S.eE=S.eS=S.eT='';pintaF();$('[data-f=login]').requestSubmit()});
  if(k==='empresa')vai('login',()=>{S.email='heitor@redesabor.exemplo';S.senha='';S.eE=S.eS=S.eT='';pintaF('en-e')});
  if(k==='codigo')vai('login-codigo',()=>$('#en-c').focus());
  if(k==='link')vai('login-senha',()=>{S.email='heitor@sabormineiro.exemplo';S.step='';pintaF();$('[data-f=senha]').requestSubmit()})},
 logout(){st.pop=null;go('login')}
});
/* fim do onboarding que começou na entrada: guarda o escritório com uma conta antes de abrir */
const fim=A['onb-done'];
A['onb-done']=function(){const d=st.onb;if(d&&d.deEntrada&&!d.conta){d.guardar=1;d.escondido=1;troca(()=>{location.hash='criar-conta';onRoute()});return}return fim.apply(this,arguments)};

/* ---- ligação com o app ---- */
RT.forEach(r=>{PAGES[r]=()=>'';TITLES[r]='Entrada'});
{const s0=window.stripHtml||stripHtml;const n=function(){const h=s0();if(!RT.includes(st.route)||st.onb&&!st.onb.escondido)return h;return h.replace('dados fictícios','nenhum login é de verdade').replace('<button type="button" class="lg-tg"',`<span class="e-st"><span>Ver:</span>${[['erro','Senha errada'],['empresa','Conta da empresa'],['codigo','Código'],['link','Link enviado']].map(([k,l])=>`<button type="button" data-act="ent-estado" data-k="${k}">${l}</button>`).join('')}</span>$&`)};window.stripHtml=stripHtml=n}
{const r0=render;let antes='';window.render=render=function(){const out=r0.apply(this,arguments),r=st.route;
 if(RT.includes(r)){if(r!==rota||!el){const f=()=>mostra(r);if(el&&antes!==r&&!document.documentElement.classList.contains('ent-vt')){troca(f)}else f()}else{pintaT();document.getElementById('root').inert=!st.modal}}
 else if(el){if(!document.documentElement.classList.contains('ent-vt'))troca(some);else some()}
 antes=r;return out}}
})();
