/* p2 · o que acontece depois que alguém responde um formulário das Bases, e de onde ele nasce.
   1 aviso no Início e em Pra você, com quem recebe à vista   2 a resposta inteira na gaveta da linha
   3 "Respondido em" e "Respondido por"   4 modelos com perguntas prontas   7 coluna acompanha a pergunta
   8 mandar para pessoas, times e WhatsApp   9 resumo com contas que saem das linhas de verdade.
   Vem logo depois de formulario.js e usa as peças dele por FM._. Dados fictícios: nada sai de verdade. */
(function(){
const {S,BS,ALL,VW,TY,canEdit}=DBX,{ci,uid,lst,cid}=BV,X=FM._;
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const MOB=()=>matchMedia('(max-width:767px)').matches,soft=f=>(f.soft=1,f);
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const donoB=t=>ALL().find(b=>b.tables.includes(t)),nomeB=(b,t)=>b.sys||b.tables.length>1?t.n:b.n;
const eLista=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L[L.length-1];

/* ============================== 3 · quando e quem respondeu ============================== */
/* coluna do sistema: [nome, tipo, opções, id, 'em'|'por']. O horário guarda os segundos e é único na tabela: é ele que liga a resposta à linha */
const NM={em:['Respondido em','quando'],por:['Respondido por','texto']},p2=n=>String(n).padStart(2,'0');
const meta=(t,k)=>t.cols.findIndex(c=>c[4]===k);
const mesma=(u,t)=>{if(u.t===t)return true;const b=donoB(t);return !!(u.o&&b&&u.o.b===b.id&&u.o.i===t.id)};
const hist=t=>{const s=S();return [...s.undo,...s.redo].filter(u=>mesma(u,t))};
function garante(t,k){cid(t);const i=meta(t,k);if(i>=0)return i;let n=NM[k][0],j=2;while(t.cols.some(c=>c[0]===n))n=NM[k][0]+' '+j++;const c=[n,NM[k][1],null,'c'+uid(),k];
 /* o Desfazer de antes da coluna continua valendo, sem levar a coluna embora */
 hist(t).forEach(u=>{if(!u.cols.some(x=>x[4]===k)){u.cols.push(c.slice());u.rows.forEach(r=>r.push(''))}});t.cols.push(c);t.rows.forEach(r=>r.push(''));return t.cols.length-1}
const carimbo=d=>`${fData(d)} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
const leQ=s=>{const m=/^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)(?::(\d\d))?$/.exec(s||'');return m?new Date(+m[3],m[2]-1,+m[1],+m[4],+m[5],+(m[6]||0)):null};
/* na tabela, data e hora cheias; em frase, do jeito que se fala */
const quandoC=s=>String(s||'').slice(0,16);
const quandoF=s=>{const d=leQ(s);if(!d)return '';const h=`${p2(d.getHours())}:${p2(d.getMinutes())}`,z=x=>{const y=new Date(x);y.setHours(0,0,0,0);return +y},k=Math.round((z(Date.now())-z(d))/864e5);return k===0?`hoje às ${h}`:k===1?`ontem às ${h}`:`${BV.curta(d)}${d.getFullYear()!==new Date().getFullYear()?` de ${d.getFullYear()}`:''} às ${h}`};
/* desfazer no editor não apaga as colunas do sistema */
const comMeta=(t,C)=>[...C,...t.cols.filter(c=>c[4]&&!C.some(x=>x[3]===c[3]))];
const semMeta=(t,r)=>{t.cols.forEach((c,i)=>{if(c[4])r[i]=''});return r};
const respondente=(t,r)=>{const p=meta(t,'por');if(p>=0&&r[p])return r[p];const i=t.cols.findIndex(c=>/^(nome|cliente)/.test(hoNorm(c[0])));return i>=0&&r[i]||''};

/* o IAgente que cuida recebe a resposta na hora, se estiver no ar e puder ler */
const agora=t=>{const b=donoB(t),a=b&&cuidam(b,t).find(x=>x.on!==0),g=a&&AG(pedido(a).p);return g&&!impede(b,t,g)?{_ag:{id:g.id,m:pedido(a).m}}:{}};
/* a resposta entra: a linha, o carimbo, quem é avisado e o que falta ler */
function chega(t,v,F,r){const eq=F.aud==='eq',s=S(),i=garante(t,'em'),j=eq?garante(t,'por'):-1;while(r.length<t.cols.length)r.push('');const d=new Date();d.setMilliseconds(0);while(t.rows.some(x=>x[i]===carimbo(d)))d.setSeconds(d.getSeconds()+1);r[i]=carimbo(d);if(j>=0)r[j]=euNome();
 hist(t).forEach(u=>{if(u.cols.length===t.cols.length)u.rows.push(r.slice())});t.rows.push(r);const G=v.F;G.envs++;G.abriu=Math.max(G.abriu,G.envs);
 (G.resp=G.resp||[]).push({...X.respDe(t,r),_em:r[i],_av:F.rg.av?gente(F).map(p=>p.id):null,...agora(t)});conta(t,v);s.imp={t,i:[t.rows.length-1]};return r[i]}
/* respostas que ainda têm linha na tabela: [resposta, posição, linha]. Quem apaga a linha tira a resposta da conta */
function vivas(t,F){const i=meta(t,'em');if(i<0)return [];const M=new Map();t.rows.forEach((r,k)=>{if(r[i]&&!M.has(r[i]))M.set(r[i],k)});return (F.resp||[]).filter(o=>M.has(o._em)).map(o=>{const k=M.get(o._em);return [o,k,t.rows[k]]})}
const novas=(t,F)=>vivas(t,F).filter(([o])=>!o._lida);
const conta=(t,v)=>v.F.novas=novas(t,v.F).length;
const donaR=(t,r)=>{const i=meta(t,'em');if(i<0||!r[i])return null;for(const v of t.views)if(v.F){const o=(v.F.resp||[]).find(x=>x._em===r[i]);if(o)return [v,o]}return null};
/* abrir a linha é ler: sai de "nova" e sai do Início */
function leu(t,k){const r=t.rows[k],x=r&&donaR(t,r);if(!x||x[1]._lida)return false;x[1]._lida=1;conta(t,x[0]);if(window.PV)PV.badge();return true}

/* ============================== 2 · a resposta inteira na gaveta da linha ============================== */
function resp(t,r){const x=donaR(t,r);if(!x)return '';const [v,o]=x,p=meta(t,'por'),q=p>=0?r[p]:'',N=novas(t,v.F);
 return `<div class="fm-rl">${q?face({name:q},34):`<span class="ic">${ic('clipboard-list')}</span>`}<p><b>${q?esc(q)+' respondeu':'Chegou'} ${quandoF(o._em)}</b><span>Pelo formulário “${esc(v.F.t||v.n)}”</span>${o._lk?`<span class="or">${ic('link','s')}${esc(veioTx(t,o))}</span>`:''}</p>${N.length?`<button class="btn s sm" data-act="fm-prox" data-id="${v.id}">Próxima nova<span class="bv-nn">${N.length}</span></button>`:''}</div>${agR(o)}`}
function abreR(b,t,k){const s=S();s.cur=b.id;s.tbl[b.id]=t.id;s.fresh=null;st.pop=null;st.drawer={k:'bv-linha',b:b.id,t:t.id,r:k};leu(t,k);render();const o=$('#root .drawer');if(o&&!RM())o.animate([{transform:'translateX(32px)',opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.9,.25,1)'});const f=o&&$('.drawer-h [data-act=closedrawer]',o);if(f)f.focus({preventScroll:true})}
const achaV=id=>{for(const b of ALL())for(const t of b.tables)for(const v of t.views)if(v.id===id&&v.F)return [b,t,v];return null};
A['fm-novas']=()=>{const [b,t,v]=X.atual(),N=novas(t,v.F);if(N.length)abreR(b,t,N[0][1])};
A['fm-abrer']=el=>{const x=achaV(el.dataset.id);if(!x)return;const [b,t,v]=x,L=vivas(t,v.F),z=L.find(([o])=>o._em===el.dataset.em)||L.find(([o])=>!o._lida);if(z)abreR(b,t,z[1])};
A['fm-prox']=el=>{const x=achaV(el.dataset.id);if(!x)return;const [,t,v]=x,z=novas(t,v.F)[0];if(!z)return;st.drawer.r=z[1];st.drawer.err=null;leu(t,z[1]);const d=$('#root .drawer-b');BV.gaveta();if(d)d.scrollTop=0;if($('.db2-main'))BV.refaz();else pinta()};

/* ============================== 1 · aviso no Início e em Pra você ============================== */
/* quem recebe: 'eu', o id de uma pessoa ou 't:' e o id de um time */
const EUID='eu',eu=()=>O().members.find(m=>m.n==='Você');
const pess=()=>{const e=eu();return [{id:EUID,n:'Você',c:e?e.c:''},...O().members.filter(m=>m!==e&&m.r!=='leitor').map(m=>({id:m.id,n:m.n,c:m.c}))]};
const doTime=x=>[...new Set([...(x.gest||[]),...(x.users||[])])];
const idDe=n=>n==='Você'?EUID:(O().members.find(m=>m.n===n)||{id:'n:'+n}).id;
function resolve(Q){const o=O(),P=pess(),M=new Map();(Q||[]).forEach(q=>{if(q.startsWith('t:')){const x=o.teams.find(z=>z.id===q.slice(2));if(x)doTime(x).forEach(n=>M.set(idDe(n),{id:idDe(n),n}))}else{const p=P.find(z=>z.id===q);if(p)M.set(p.id,p)}});return [...M.values()]}
const gente=F=>resolve(F.rg.quem);
const rot=Q=>(Q||[]).map(q=>q.startsWith('t:')?(O().teams.find(z=>z.id===q.slice(2))||{}).name:(pess().find(z=>z.id===q)||{}).n).filter(Boolean);
const rotTx=Q=>{const L=rot(Q);return L.length>3?`${L.slice(0,2).join(', ')} e mais ${L.length-2}`:eLista(L)};
const cara=(p,n)=>face({name:p.n==='Você'?euNome():p.n,...(p.n==='Você'?{nophoto:1}:{})},n);
const caras=(P,n)=>`<span class="fm-ros" aria-hidden="true">${P.slice(0,4).map(p=>cara(p,n)).join('')}${P.length>4?`<i>+${P.length-4}</i>`:''}</span>`;
/* a linha de quem recebe: aparece na aba do formulário e nas Regras do editor */
function quemL(F,ed){const P=gente(F),u=(F.resp||[]).filter(o=>o._av).pop(),falhou=u&&!u._av.length;
 return `<span class="fm-qr${P.length?'':' vz'}">${P.length?`${caras(P,24)}<span>${esc(rotTx(F.rg.quem))}</span>`:`${ic('triangle-alert','s')}<span>${falhou?`A resposta de ${quandoF(u._em)} não avisou ninguém.`:'Ninguém recebe. Escolha pelo menos uma pessoa.'}</span>`}${ed?`<button class="lk" ${st.route==='form-editor'?'data-act="fm-pop" data-k="quem"':'data-act="pop" data-pop="fm-quem"'} aria-haspopup="menu" aria-label="Mudar quem recebe o aviso">${P.length?'Mudar':'Escolher'}</button>`:''}</span>`}
const lista=(Q,act)=>`<h5>Times</h5>${O().teams.map(x=>{const id='t:'+x.id,on=Q.includes(id);return `<button class="pi" role="menuitemcheckbox" aria-checked="${on}" data-act="${act}" data-v="${id}">${ic(on?'square-check':'square')}<span class="tx">${esc(x.name)}<small>${eLista(doTime(x).map(n=>n==='Você'?n:n.split(' ')[0]))}</small></span></button>`}).join('')}<h5>Pessoas</h5>${pess().map(p=>{const on=Q.includes(p.id);return `<button class="pi" role="menuitemcheckbox" aria-checked="${on}" data-act="${act}" data-v="${p.id}">${ic(on?'square-check':'square')}${cara(p,26)}<span class="tx">${esc(p.n)}<small>${esc(p.c||'')}</small></span></button>`}).join('')}`;
const quemH=F=>`<div class="fm-qp"><div class="ph">Quem recebe o aviso</div>${lista(F.rg.quem||[],'fm-qm')}</div>`;
POPS['fm-quem']=()=>{const v=X.ctx()[2];return v&&v.F?quemH(v.F):''};
A['fm-qm']=el=>{const v=X.ctx()[2],F=v.F,Q=F.rg.quem||[],id=el.dataset.v,ed=st.route==='form-editor',w=el.closest('.fm-qp'),y=(el.closest('#pop,#fm-pp')||w).scrollTop;if(ed)X.guarda('quem');F.rg.quem=Q.includes(id)?Q.filter(x=>x!==id):[...Q,id];X.pubRg(F);const h=document.createElement('template');h.innerHTML=quemH(F);const pai=w.parentElement;w.replaceWith(h.content.firstElementChild);pai.scrollTop=y;const b=$(`[data-act="fm-qm"][data-v="${CSS.escape(id)}"]`,pai);if(b)b.focus({preventScroll:true});if(ed){X.pinta();X.sinal()}else BV.refaz()};

/* o que espera a pessoa que está usando o OS: respostas não lidas, juntas por formulário, e formulários que mandaram para ela responder */
function avisos(){const L=[],ja=new Set();if(!window.DBX)return L;ALL().forEach(b=>b.tables.forEach(t=>t.views.forEach(v=>{if(!v.F||ja.has(v.id))return;const N=novas(t,v.F).filter(([o])=>!o._vista&&o._av&&o._av.includes(EUID));if(N.length){ja.add(v.id);L.push({b,t,v,N,at:+leQ(N[N.length-1][0]._em)})}
 const m=(v.F.mand||[]).filter(x=>!x.vista&&resolve(x.q).some(p=>p.id===EUID)).pop();if(m&&v.F.pub&&!(v.F.resp||[]).some(o=>+leQ(o._em)>=m.em-1000))L.push({b,t,v,m,at:m.em})})));return L.sort((a,z)=>z.at-a.at)}
const avN=()=>{try{return avisos().reduce((a,x)=>a+(x.N?x.N.length:1),0)}catch(e){return 0}};
/* um pedaço da resposta, para saber do que se trata sem abrir */
function trecho(t,F,r){return F.q.filter(q=>q.k==='q').map(q=>t.cols[ci(t,q.c)]).filter(c=>c&&!c[4]&&!/^(email|tel|arquivo|link|sim)$/.test(c[1])).map(c=>{const v=r[t.cols.indexOf(c)];if(!v||v===respondente(t,r))return '';const d=c[1]==='data'&&BV.pD(v);return d?BV.curta(d):c[1]==='nota'?`nota ${v}`:c[1]==='valor'?`R$ ${v}`:c[1]==='numero'?`${v} ${c[0].toLowerCase()}`:v.length>64?v.slice(0,60).trim()+'…':v}).filter(Boolean).slice(0,3).join('\u00a0· ')}
function avisoHtml(){const L=avisos();if(!L.length)return '';
 /* no celular, dois avisos ou mais viram uma linha no Início para não empurrar as decisões; em Pra você ficam abertos */
 if(L.length>1&&MOB()&&st.route!=='pra-voce'){const R=L.filter(x=>x.N),n=avN(),nm=[...new Set(R.flatMap(x=>x.N.map(y=>respondente(x.t,y[2]).split(' ')[0])).filter(Boolean))];return `<section class="fm-avs jun" aria-label="Formulários"><ul><li><span class="ic">${ic('clipboard-list')}</span><p><span class="a"><b>${R.length===L.length?`${n} respostas novas`:`${n} avisos de formulário`}</b></span>${nm.length?`<span class="b">${esc(nm.length>2?`${nm.slice(0,2).join(', ')} e mais ${nm.length-2}`:eLista(nm))}</span>`:''}</p><a class="pv-bt p" href="#pra-voce">Ver</a></li></ul></section>`}
 return `<section class="fm-avs" aria-label="Formulários"><ul>${L.slice(0,st.route==='pra-voce'?20:3).map(x=>{const F=x.v.F,tt=`“${esc(F.t||x.v.n)}”`;let a,b,bt,fc;
  if(x.m){a=`<b>${esc(x.m.por)}</b> mandou ${tt} para você responder`;b=x.m.tx||'';bt=['fm-resp','Responder'];fc=`<span class="ic">${ic('clipboard-list')}</span>`}
  else{const n=x.N.length,z=x.N[n-1],q=respondente(x.t,z[2]);fc=q&&n===1?face({name:q},38):`<span class="ic">${ic('clipboard-list')}</span>`;
   a=n===1?`<b>${q?esc(q)+' respondeu':'Resposta nova em'}</b> ${tt}`:`<b>${n} respostas novas</b> em ${tt}`;b=n===1?trecho(x.t,F,z[2]):eLista((L=>L.length>3?[...L.slice(0,2),`mais ${L.length-2}`]:L)([...new Set(x.N.map(y=>respondente(x.t,y[2]).split(' ')[0]).filter(Boolean))]));bt=['fm-abrer',n===1?'Abrir resposta':'Abrir a primeira']}
  return `<li data-id="${x.v.id}">${fc}<p><span class="a">${a}</span><span class="b">${b?esc(b)+'\u00a0· ':''}<time>${rel(x.at)}</time></span></p><button class="pv-bt p" data-act="${bt[0]}" data-id="${x.v.id}">${bt[1]}</button><button class="iconbtn sm" data-act="fm-visto" data-id="${x.v.id}" data-k="${x.m?'m':'r'}" aria-label="Tirar do Início, sem abrir" data-tip="Tirar daqui">${ic('x','s')}</button></li>`}).join('')}</ul></section>`}
/* muda só a faixa; o resto da tela não pisca */
function pinta(){$$('.fm-avw').forEach(w=>{w.innerHTML=avisoHtml();if(window.a11yFix)a11yFix(w)});if(window.PV)PV.badge();const h=$('#pv-hs');if(h&&window.PV)h.textContent=PV.sub?PV.sub():h.textContent}
A['fm-visto']=el=>{const x=achaV(el.dataset.id),li=el.closest('li');if(!x)return;const [,t,v]=x,m=el.dataset.k==='m',M=m?(v.F.mand||[]).filter(y=>!y.vista):novas(t,v.F).map(y=>y[0]).filter(o=>!o._vista);M.forEach(o=>o.vista=o._vista=1);const fim=()=>pinta();if(li&&!RM()){const a=li.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-6px)'}],{duration:160,easing:'ease-out'});a.onfinish=fim}else fim();toast(m?'Tirado daqui. O link continua valendo.':'Tirado daqui. A resposta continua na tabela.',soft(()=>{M.forEach(o=>{delete o.vista;delete o._vista});pinta()}))};
A['fm-resp']=el=>{const x=achaV(el.dataset.id);if(!x)return;st.fp={b:x[0].id,t:x[1].id,v:x[2].id,vals:{},errs:{},passo:0,ras:0,de:st.route};go('f-'+x[2].id)};

/* ============================== 11 · IAgente no formulário ============================== */
/* duas escolhas na aba, como o "IAgente conectado" do OS: quem conversa com a pessoa depois de enviar (F.fim.ac e F.fim.ag, a mesma de Depois de enviar)
   e quem cuida da resposta (a automação "Pedir para um IAgente", a mesma da lista de automações) */
const oA=g=>g.pron==='ela'?'A':'O',aM=g=>oA(g).toLowerCase(),oaF=g=>g.pron==='ela'?'a':'o',eleA=g=>g.pron==='ela'?'Ela':'Ele';
const acs=(b,t)=>{const s=S(),g=()=>s.acc&&s.acc[b.id]&&s.acc[b.id].tb&&s.acc[b.id].tb[t.id];if(!g()&&window.dbFolderAcc)dbFolderAcc(b,t);return g()||{ags:{},prot:{}}};
const leT=(b,t,g)=>(acs(b,t).ags[g.id]||'nada')!=='nada';
/* o que impede este IAgente de trabalhar com a tabela: [tipo, frase, saída, botão] */
function impede(b,t,g){if(!g)return null;const nm=nomeB(b,t);
 if(g.status==='pausado')return ['pausado',`${oA(g)} ${g.name} está suspens${oaF(g)} e não responde ninguém.`,'fm-agvolta','Reativar'];
 if(g.status==='erro')return ['erro',`${oA(g)} ${g.name} parou com um erro${g.id==='luna'?': falta o acesso ao CRM':''}.`,'','Ver o erro'];
 if(g.status==='rascunho')return ['rascunho',`${oA(g)} ${g.name} ainda é rascunho e só trabalha depois de publicad${oaF(g)}.`,'','Revisar'];
 if(!leT(b,t,g))return ['ler',`${oA(g)} ${g.name} ainda não pode ler ${nm}.`,'fm-agler','Liberar leitura'];return null}
const FORA=/^(pausado|erro|rascunho)$/;
const conversa=(b,t,F)=>{const g=F.fim.ac==='chat'&&AG(F.fim.ag);return g&&!FORA.test((impede(b,t,g)||[])[0]||'')?g:null};
const avisoA=(b,t,g)=>{const p=impede(b,t,g);if(!p)return '';const ed=can('editar');return `<span class="fm-agp">${ic('triangle-alert','s')}<span>${esc(p[1])}</span>${!ed?'':p[2]?`<button class="btn s sm" data-act="${p[2]}" data-id="${g.id}">${p[3]}</button>`:`<a class="btn s sm" href="#agente-${g.id}">${p[3]}</a>`}</span>`};
/* quem a Iara sugere: no ar, já lê a tabela, e o cargo combina com atender gente */
function sugere(b,t){const V=O().agents.filter(g=>g.status==='noar'&&leT(b,t,g)),n=g=>/atend|recep|vend|sac|suporte|client/i.test(g.role)?2:/market|relat|compr|financ/i.test(g.role)?0:1;return V.sort((a,z)=>n(z)-n(a)).find(g=>n(g)>0)||null}
const cuidam=(b,t)=>S().autos.filter(a=>a.t===t.id&&(!a.b||a.b===b.id)&&a.w&&a.w.k==='criada'&&(a.a||[]).some(x=>x.k==='agente'));
const pedido=a=>a.a.find(x=>x.k==='agente');
/* mudou na aba, vale no link na hora, como o CRM e o aviso */
const pubFim=F=>{if(F.pub&&F.pubv){const p=JSON.parse(F.pubv);['ac','ag','ax'].forEach(k=>{if(F.fim[k]===undefined)delete p.fim[k];else p.fim[k]=F.fim[k]});F.pubv=JSON.stringify(p)}};
const fimDe=F=>({ac:F.fim.ac,ag:F.fim.ag,ax:F.fim.ax}),poeFim=(F,o)=>{Object.assign(F.fim,o);if(o.ax===undefined)delete F.fim.ax;pubFim(F)};
const redes=q=>{st.pop=null;const p=$('#pop');if(p)p.remove();if(st.route==='form-editor'){X.pinta();X.sinal()}else BV.refaz();const e=q&&$(q);if(e)e.focus({preventScroll:true})};
const linhaA=(g,sub,bt)=>`<span class="fm-agl">${face(g,36)}<span><b>${esc(g.name)}</b><small>${sub}</small></span>${bt}</span>`;
function agL(b,t,v,can1){const F=v.F,g=F.fim.ac==='chat'&&AG(F.fim.ag),tem=O().agents.length,C=cuidam(b,t),a=C[0],pe=a&&pedido(a),k=a&&(AG(pe.p)||AG(a.ag)),pop=l=>`<button class="lk" data-act="pop" data-pop="fm-ag" aria-haspopup="menu" aria-label="${l} IAgente que conversa">${l}</button>`;
 return `<li class="q ag" id="fm-ag1">${ic('message-circle')}<span><span>Conversa com um IAgente</span>${g?linhaA(g,!conversa(b,t,F)?'Por enquanto, a pessoa vê só a mensagem':leT(b,t,g)?'Continua a conversa sabendo as respostas':'Conversa sem saber as respostas',can1?`<span class="lks">${pop('Mudar')}<button class="lk" data-act="fm-agx" aria-label="Tirar ${esc(g.name)} da conversa">Tirar</button></span>`:'')+avisoA(b,t,g):`<small class="fm-ag0">${tem?'Hoje a pessoa vê só a mensagem de agradecimento.':'Este escritório ainda não tem IAgente.'}</small>`}</span>${g||!can1?'':tem?pop('Escolher'):'<a class="lk" href="#inicio">Criar</a>'}</li>
 <li class="q ag" id="fm-ag2">${ic('bot')}<span><span>IAgente cuida da resposta</span>${a&&k?linhaA(k,`${a.on===0?'Pausado. ':''}${esc(limpo(pe.m))}`,can1?`<span class="lks"><button class="lk" data-act="fm-cuida" aria-label="Mudar IAgente que cuida da resposta">Mudar</button><button class="lk" data-act="fm-cuidax" aria-label="Tirar ${esc(k.name)} deste trabalho">Tirar</button></span>`:'')+(k===g?'':avisoA(b,t,k)):`<small class="fm-ag0">Ninguém trabalha na resposta quando ela chega.</small>`}</span>${a&&k||!can1||!tem?'':'<button class="lk" data-act="fm-cuida">Escolher</button>'}</li>`}
const limpo=m=>String(m||'').replace(/\{\{(.+?)\}\}/g,'$1');
/* lista com rosto, cargo e situação; a sugestão da Iara vem marcada */
const opA=(b,t,on,act)=>{const s=sugere(b,t);return [...O().agents].sort((x,y)=>(y===s)-(x===s)).map(g=>{const p=impede(b,t,g),z={pausado:'Suspens'+oaF(g),erro:'Com erro',rascunho:'Rascunho',ler:'Não lê esta tabela'}[(p||[])[0]];return `<button class="pi" role="menuitemradio" aria-checked="${on===g.id}" data-act="${act}" data-v="${g.id}">${face(g,32)}<span class="tx">${esc(g.name)}<small>${esc(g.role)}${z?`<i>${z}</i>`:g===s?'<em>Sugestão da Iara</em>':''}</small></span>${on===g.id?`<span class="ck">${ic('check')}</span>`:''}</button>`}).join('')};
POPS['fm-ag']=()=>{const [b,t,v]=X.ctx();return `<div class="fm-qp fm-agq"><div class="ph">Quem conversa depois de enviar</div>${opA(b,t,v.F.fim.ac==='chat'?v.F.fim.ag:'','fm-agv')}<p>Só conversa com quem respondeu. Cada conversa usa créditos do escritório.</p></div>`};
A['fm-agv']=el=>{const [,,v]=X.ctx(),F=v.F,g=AG(el.dataset.v),o=fimDe(F);if(o.ac==='chat'&&o.ag===g.id){redes('#fm-ag1 .lk');return}poeFim(F,{ac:'chat',ag:g.id,ax:o.ac==='chat'?o.ax:o.ac});redes('#fm-ag1 .lk');toast(`${oA(g)} ${g.name} conversa com quem responder${o.ac==='link'?', no lugar de abrir a página':''}`,soft(()=>{poeFim(F,o);redes()}))};
A['fm-agx']=()=>{const [,,v]=X.ctx(),F=v.F,g=AG(F.fim.ag),o=fimDe(F);poeFim(F,{ac:o.ax==='link'&&F.fim.url?'link':'msg',ag:o.ag,ax:undefined});redes('#fm-ag1 .lk');toast(F.fim.ac==='link'?'Sem conversa. Volta a abrir a página que você escolheu.':`${g?`${oA(g)} ${g.name} não`:'Ninguém'} conversa mais com quem responde`,soft(()=>{poeFim(F,o);redes()}))};
A['fm-agler']=el=>{const [b,t]=X.ctx(),g=AG(el.dataset.id),x=acs(b,t);x.ags[g.id]='ver';redes();toast(`${oA(g)} ${g.name} agora lê ${nomeB(b,t)}`,soft(()=>{x.ags[g.id]='nada';redes()}))};
A['fm-agvolta']=el=>{const g=AG(el.dataset.id);g.status='noar';redes();toast(`${g.name} voltou ao ar`,soft(()=>{g.status='pausado';redes()}))};
/* no editor, em Depois de enviar: o mesmo aviso embaixo da lista */
const fimAv=F=>{const [b,t]=X.ctx(),g=AG(F.fim.ag),h=g&&avisoA(b,t,g);return h?`<div class="fm-agw">${h}</div>`:''};
const fimPb=(F,t)=>{const b=donoB(t),g=F.fim.ac==='chat'&&AG(F.fim.ag),p=b&&g&&impede(b,t,g);return p?p[1].replace(/\.$/,''):''};

/* ---------- cuida da resposta: resolve aqui, sem abrir a tela de automações ---------- */
const IDEIA={cli:['Conferir se falta alguma informação e preparar a resposta para eu aprovar.','Montar um orçamento com o que a pessoa pediu e deixar para eu aprovar.','Resumir em duas frases e avisar quem atende.'],eq:['Separar por urgência e avisar quem cuida.','Conferir se falta alguma informação e perguntar para quem enviou.','Resumir em duas frases e avisar o responsável.']};
let cu=null;
const cuH=()=>{const [b,t,v]=X.ctx(),L=IDEIA[v.F.aud]||IDEIA.cli,g=AG(cu.p),p=g&&impede(b,t,g);return `<div id="fm-cu" class="fm-cu"><p class="em-l">Quem</p><div class="fm-qp fm-agq" role="menu" aria-label="Quem cuida">${opA(b,t,cu.p,'fm-cug')}</div><label class="em-l" for="fm-cum">O que fazer com cada resposta</label><textarea class="inp" id="fm-cum" rows="3" data-act-input="fm-cum">${esc(cu.m)}</textarea><div class="em-qk" role="group" aria-label="Ideias">${L.map((x,i)=>`<button data-act="fm-cui" data-i="${i}" aria-pressed="${cu.m===x}">${esc(x.replace(/\.$/,''))}</button>`).join('')}</div>${p?`<p class="fm-agp">${ic('triangle-alert','s')}<span>${esc(p[1])}${p[0]==='ler'?` Ao salvar, ${eleA(g).toLowerCase()} passa a consultar as linhas, sem mudar nada.`:' O pedido fica guardado e começa quando isso se resolver.'}</span></p>`:''}</div>`};
const cuPe=()=>{const g=AG(cu.p),[b,t]=X.ctx(),ler=g&&(impede(b,t,g)||[])[0]==='ler';return `${cu.id?'<button class="btn g" style="margin-right:auto" data-act="fm-cumais">Abrir em Automações</button>':''}<button class="btn s" data-act="em-dx">Cancelar</button><button class="btn p" data-act="fm-cuok" ${g&&cu.m.trim()?'':'disabled'}>${ler?'Salvar e liberar leitura':'Salvar'}</button>`};
const cuR=q=>{const w=$('#fm-cu');if(!w)return;const bd=w.closest('.modal-b'),y=bd.scrollTop,h=document.createElement('template');h.innerHTML=cuH();w.replaceWith(h.content.firstElementChild);bd.scrollTop=y;$('.em-dl .modal-f').innerHTML=cuPe();if(window.a11yFix)a11yFix($('.em-dl'));const e=q&&$(q);if(e)e.focus({preventScroll:true})};
A['fm-cuida']=()=>{const [b,t,v]=X.ctx(),a=cuidam(b,t)[0],pe=a&&pedido(a),s=sugere(b,t)||O().agents.find(g=>g.status==='noar')||O().agents.find(g=>!impede(b,t,g))||O().agents[0]||{};cu=a?{id:a.id,p:pe.p||a.ag,m:pe.m||''}:{p:s.id,m:IDEIA[v.F.aud==='eq'?'eq':'cli'][0]};EM.dlg({t:'IAgente cuida da resposta',cls:'fm-cud',b:cuH(),f:cuPe()});const f=$(`#fm-cu [data-v="${cu.p}"]`);if(f)f.focus({preventScroll:true})};
A['fm-cug']=el=>{cu.p=el.dataset.v;cuR(`#fm-cu [data-v="${CSS.escape(cu.p)}"]`)};
A['fm-cui']=el=>{const i=+el.dataset.i,v=X.ctx()[2];cu.m=IDEIA[v.F.aud==='eq'?'eq':'cli'][i];cuR(`#fm-cu [data-i="${i}"]`)};
INPUTS['fm-cum']=el=>{cu.m=el.value;const b=$('.em-dl [data-act=fm-cuok]');if(b)b.disabled=!(AG(cu.p)&&cu.m.trim());$$('#fm-cu .em-qk button').forEach(x=>x.setAttribute('aria-pressed','false'))};
A['fm-cumais']=()=>{EM.dlgX();const id=cu.id;A['db-auto']();A['au-ed']({dataset:{id}})};
A['fm-cuok']=()=>{const [b,t]=X.ctx(),s=S(),g=AG(cu.p),x=acs(b,t),ac0=x.ags[g.id],m=cu.m.trim();let a=cuidam(b,t)[0],ant;if((ac0||'nada')==='nada')x.ags[g.id]='ver';
 if(a){ant=clone(a);const pe=pedido(a);pe.p=g.id;pe.m=m;a.ag=g.id;a.on=1}else{a={id:uid(),b:b.id,t:t.id,n:`${g.name} cuida da resposta`,ag:g.id,w:{k:'criada'},c:[],a:[{id:uid(),k:'agente',p:g.id,m}],on:1,runs:0,last:'',tot:t.rows.length};s.autos.unshift(a)}
 EM.dlgX();redes('#fm-ag2 .lk');toast(`${oA(g)} ${g.name} cuida das próximas respostas`,soft(()=>{if((ac0||'nada')==='nada')x.ags[g.id]='nada';if(ant)s.autos=s.autos.map(z=>z.id===ant.id?ant:z);else s.autos=s.autos.filter(z=>z.id!==a.id);redes()}))};
A['fm-cuidax']=()=>{const [b,t]=X.ctx(),s=S(),a=cuidam(b,t)[0];if(!a)return;const ant=[...s.autos],a0=clone(a),g=AG(pedido(a).p)||AG(a.ag);/* se a automação faz mais coisas, só o pedido ao IAgente sai */if(a.a.length>1)a.a=a.a.filter(x=>x.k!=='agente');else s.autos=s.autos.filter(x=>x!==a);redes('#fm-ag2 .lk');toast(`${g?`${oA(g)} ${g.name}`:'O IAgente'} não cuida mais das respostas`,soft(()=>{s.autos=ant.map(z=>z.id===a0.id?a0:z);redes()}))};

/* ---------- a conversa: cita o que a pessoa respondeu ---------- */
/* fatos: só perguntas que apareceram, têm resposta e não estão em coluna protegida. O IAgente não vê telefone, e-mail e o que mais estiver fechado em Acessos */
function fatos(F,t,g,vals){const b=donoB(t);if(!b||!g||!leT(b,t,g))return [];const pr=acs(b,t).prot||{};return F.q.filter(q=>q.k==='q'&&FM.vale(q,F,vals)&&(vals[q.id]||'').trim()).map(q=>{const i=ci(t,q.c),c=t.cols[i];if(!c||(pr[i]||'todos')!=='todos'||/^(arquivo|link|email|tel)$/.test(c[1])||/^nome/.test(hoNorm(c[0])))return null;const v=vals[q.id].trim(),d=c[1]==='data'&&BV.pD(v),n=c[0].toLowerCase();
 return {c,q,v,tx:d?BV.curta(d):c[1]==='numero'?`${v} ${v==='1'?n.replace(/s$/,''):n}`:c[1]==='valor'?`R$ ${v}`:c[1]==='nota'?`nota ${v}`:lst(v).length>1?eLista(lst(v)):v,longo:c[1]==='longo'||c[1]==='texto'&&v.split(' ').length>3||v.length>60,sim:c[1]==='sim'}}).filter(Boolean)}
const curtos=L=>L.filter(x=>!x.longo&&!x.sim).slice(0,3).map(x=>x.tx);
const aspas=v=>`“${v.length>110?v.slice(0,106).trim()+'…':v.replace(/[.\s]+$/,'')}”`;
function abertura(F,t,g,vals,nome){const L=fatos(F,t,g,vals),C=curtos(L),l=L.find(x=>x.longo),oi=`Oi${nome?`, ${nome}`:''}! Sou ${aM(g)} ${g.name}.`,fim=F.aud==='eq'?'Quer acrescentar alguma coisa?':'Quer que eu já adiante alguma coisa?';if(!L.length)return [`${oi} Recebi a sua resposta.`,fim];
 return [C.length?`${oi} Vi aqui a sua resposta: ${eLista(C)}.`:`${oi} Li a sua resposta.`,`${l?`Também anotei: ${aspas(l.v)}. `:''}${fim}`]}
const PAL=x=>hoNorm(x).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!/^(para|quero|como|qual|quais|voce|voces|esta|isso|minha|meus|sobre|pode|fazer|mais|aqui|tenho|queria|gostaria|seria|quando|quanto|quantos|quantas)$/.test(w));
const SIN={data:/\b(data|dia|quando)\b/,numero:/\b(quant[ao]s|pessoas|gente)\b/,valor:/\b(valor|preco|custa)\b/,nota:/\bnota\b/};
function fala(F,t,g,vals,nome,tx){const L=fatos(F,t,g,vals),n=hoNorm(tx),W=PAL(tx),C=curtos(L),res=C.length?eLista(C):'';
 if(/\b(obrigad[oa]|valeu|brigad[oa])\b/.test(n))return `Por nada${nome?`, ${nome}`:''}! Se lembrar de mais alguma coisa, é só escrever aqui.`;
 if(!L.length)return 'Anotei. A equipe recebe esta conversa junto com a sua resposta.';
 if(/\b(o que eu (mandei|respondi|escrevi|falei)|minhas respostas|meus dados|resum)/.test(n))return `Você respondeu: ${L.map(x=>`${x.c[0].toLowerCase()}, ${x.longo?aspas(x.v):x.tx}`).join('; ')}.`;
 if(/\b(pessoa|atendente|humano|alguem)\b/.test(n)&&/\b(falar|chama|passa|quero|humano|atendente)/.test(n))return `Vou chamar alguém da equipe e já passo o que você respondeu${res?`: ${res}`:''}.`;
 const h=L.find(x=>W.some(w=>PAL(x.c[0]+' '+(x.longo?'':x.v)).includes(w)))||L.find(x=>(SIN[x.c[1]]||/$^/).test(n)&&!(x.c[1]==='numero'&&/custa|preco|valor/.test(n)));
 if(h&&/\b(mud|troc|alter|corrig|errad|remarc|na verdade|em vez)/.test(n))return `Na sua resposta está ${h.longo?aspas(h.v):h.tx}. Me diga como fica e eu passo a mudança para a equipe.`;
 if(/\b(preco|valor|custa|orcamento|quanto (fica|sai|e|custa))\b/.test(n))return res?`Já passei o pedido de valor com o que você respondeu: ${res}. A equipe confirma com você.`:'Já passei o pedido de valor para a equipe.';
 if(h)return `Na sua resposta está ${h.longo?aspas(h.v):h.tx}. É isso mesmo?`;
 const l=L.find(x=>x.longo&&W.some(w=>PAL(x.v).includes(w)));if(l)return `Está anotado: ${aspas(l.v)}. Acrescentei o que você escreveu agora.`;
 return `Anotei junto com o seu pedido${res?` (${res})`:''}. A equipe lê tudo na mesma resposta.`}
/* no editor não há resposta ainda: a prévia usa um exemplo, com as opções da própria tabela */
const exemplo=(F,t)=>Object.fromEntries(F.q.filter(q=>q.k==='q').map(q=>{const c=t.cols[ci(t,q.c)];return [q.id,!c?'':/^(opcao|multi)$/.test(c[1])?(c[2]||[''])[0]:c[1]==='data'?fData(plusDays(22)):c[1]==='numero'?'40':c[1]==='nota'?'5':'']}));
const msgs=(M,g)=>M.map(m=>m[0]==='...'?`<p class="esc" aria-label="${esc(g.name)} está escrevendo"><i></i><i></i><i></i></p>`:`<p class="${m[0]}">${esc(m[1])}</p>`).join('');
function chatH(F,o){const t=o.t,b=donoB(t),fp=o.ns==='fp',g=fp?b&&conversa(b,t,F):AG(F.fim.ag)||O().agents[0];if(!g)return '';const M=fp?o.chat||[]:abertura(F,t,g,exemplo(F,t),'').map(x=>['ag',x]);
 return `<div class="fx-ch" id="fp-ch"><div class="tp">${face(g,40)}<span><b>${esc(g.name)}</b><small>${esc(g.role||'')}</small></span></div><div class="ms"${fp?' role="log"':''}>${msgs(M,g)}</div><form data-form="fp-chat"><input class="inp" ${fp?'':'disabled'} placeholder="Escreva para ${aM(g)} ${esc(g.name)}" aria-label="Mensagem para ${esc(g.name)}" autocomplete="off">${fp?`<button aria-label="Enviar">${ic('send','s')}</button>`:`<bv-b class="ev">${ic('send','s')}</bv-b>`}</form></div>`}
/* guarda a conversa junto da resposta, para a equipe ler na gaveta */
const guardaC=(p,v)=>{const o=!p.ras&&p.em&&(v.F.resp||[]).find(x=>x._em===p.em);if(o)o._ch={ag:p.cag,m:p.chat.filter(m=>m[0]!=='...')}};
function comeca(p,x){const [b,t,v,F]=x,g=conversa(b,t,F);if(!g)return;p.cag=g.id;p.chat=abertura(F,t,g,p.vals,p.nome).map(m=>['ag',m]);guardaC(p,v)}
FORMS['fp-chat']=f=>{const p=st.fp,z=X.fpv(),i=$('input',f),tx=i.value.trim();if(!tx||!z||!p.chat)return;const [,t,v,F]=z,g=AG(p.cag);p.chat=[...p.chat.filter(m=>m[0]!=='...'),['eu',tx],['...']];guardaC(p,v);/* só as mensagens mudam; o resto da tela, o campo e o foco ficam como estão */
 const pinta1=()=>{const w=$('#fp-ch .ms');if(!w)return;const h=document.createElement('template');h.innerHTML=msgs(p.chat,g);const L=[...h.content.children];[...w.children].forEach((e,k)=>{if(!L[k]||L[k].outerHTML!==e.outerHTML)e.remove()});L.slice(w.children.length).forEach(e=>{w.appendChild(e);if(!RM())e.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'cubic-bezier(.2,.9,.25,1)'})});const c=$('#fp-ch'),rl=$('#fp-r'),d=c.getBoundingClientRect().bottom+20-rl.getBoundingClientRect().bottom;if(d>0)rl.scrollBy({top:d,behavior:RM()?'auto':'smooth'})};
 i.value='';pinta1();setTimeout(()=>{if(st.fp!==p||!$('#fp-ch'))return;p.chat=[...p.chat.filter(m=>m[0]!=='...'),['ag',fala(F,t,g,p.vals,p.nome,tx)]];guardaC(p,v);pinta1()},1100)};
/* na gaveta da resposta: quem está cuidando e o que foi conversado */
function agR(o){const c=o._ch&&AG(o._ch.ag),g=o._ag&&AG(o._ag.id),eu1=c&&o._ch.m.some(m=>m[0]==='eu');return (g?`<div class="fm-rg">${face(g,28)}<p><b>${oA(g)} ${esc(g.name)} recebeu esta resposta</b><span>${esc(limpo(o._ag.m))}</span></p></div>`:'')+(c?`<details class="fm-cv"><summary>${face(c,28)}<span><b>Conversa com ${aM(c)} ${esc(c.name)}</b><small>${eu1?`${o._ch.m.length} mensagens`:'Ainda sem resposta da pessoa'}</small></span>${ic('chevron-down','s')}</summary><div>${o._ch.m.map(m=>`<p class="${m[0]}">${esc(m[1])}</p>`).join('')}</div></details>`:'')}

/* ============================== 9 · a aba do formulário e o resumo ============================== */
const abertos=()=>st.fmTd=st.fmTd||{};
function resumo(t,v){const F=v.F,L=vivas(t,F),Q=F.q.filter(q=>q.k==='q').map(q=>[q,t.cols[ci(t,q.c)],ci(t,q.c)]).filter(x=>x[1]);
 /* de onde vieram: colunas que o link preenche entram no resumo */
 t.cols.forEach((c,i)=>{if(lkDe(F,c)&&/^(opcao|multi|sim|texto)$/.test(c[1])){const U=[...new Set(L.map(x=>x[2][i]).filter(Boolean))];if(U.length)Q.push([{l:ORI.test(c[0])?`De onde vieram: ${c[0].toLowerCase()}`:c[0]},c[1]==='texto'?[c[0],'opcao',U,c[3]]:c,i])}});
 const op=Q.filter(x=>/^(opcao|multi|sim|nota)$/.test(x[1][1])).map(([q,c,i])=>{const V=L.map(x=>x[2][i]).filter(Boolean);if(!V.length)return '';
  if(c[1]==='nota'){const m=V.reduce((a,x)=>a+ +x,0)/V.length;return `<div><h4>${esc(q.l)}</h4><p class="nt"><b class="gd num">${m.toFixed(1).replace('.',',')}</b>${BV.estrelas(Math.round(m))}<span>${V.length} ${V.length===1?'nota':'notas'}</span></p></div>`}
  const N=(c[1]==='sim'?['Sim','Não']:c[2]).map(o=>[o,V.filter(x=>lst(x).includes(o)).length]).sort((a,z)=>z[1]-a[1]),mx=Math.max(...N.map(x=>x[1]),1),k=v.id+c[3],ab=abertos()[k],mais=N.length>5;
  return `<div><h4>${esc(q.l)}</h4>${(mais&&!ab?N.slice(0,4):N).map(([o,n])=>`<p><span title="${esc(o)}">${esc(o)}</span><i><u style="width:${n/mx*100}%"></u></i><b class="num">${n}</b></p>`).join('')}${mais?`<button class="lk" data-act="fm-todas" data-k="${k}" aria-expanded="${!!ab}">${ab?'Ver menos':`Ver todas as ${N.length}`}</button>`:''}</div>`}).filter(Boolean).join('');
 /* o que as pessoas escreveram: as três últimas de cada pergunta aberta, e cada uma abre a resposta inteira */
 const tx=Q.filter(([q,c,i])=>c[1]==='longo'||c[1]==='texto'&&i>0&&!/^(nome|empresa|respons|cliente)/.test(hoNorm(c[0]))).map(([q,c,i])=>{const V=[...L].sort((a,z)=>+leQ(z[0]._em)-+leQ(a[0]._em)).filter(x=>(x[2][i]||'').trim()).slice(0,3);return V.length?`<div><h4>${esc(q.l)}</h4>${V.map(([o,k,r])=>`<button data-act="fm-abrer" data-id="${v.id}" data-em="${o._em}"><q>${esc(r[i])}</q><small>${esc([respondente(t,r),quandoF(o._em)].filter(Boolean).join(', '))}</small></button>`).join('')}</div>`:''}).filter(Boolean).slice(0,4).join('');
 return [L.length,op,tx]}
A['fm-todas']=el=>{const k=el.dataset.k;abertos()[k]=!abertos()[k];BV.refaz();const b=$(`[data-act="fm-todas"][data-k="${CSS.escape(k)}"]`);if(b)b.focus({preventScroll:true})};
const taxa=F=>F.abriu?`Aberto ${F.abriu} ${F.abriu===1?'vez':'vezes'}, ${Math.round(Math.min(1,F.envs/F.abriu)*100)}% ${F.envs===1?'virou':'viraram'} resposta`:'';
FM.area=function(b,t,v){const F=v.F,e=X.estado(F),can1=canEdit(),cli=F.aud==='cli',na=X.autosN(b,t)-(cuidam(b,t).some(a=>a.on!==0&&a.a.length===1)?1:0),nm=nomeB(b,t),mu=X.mudou(F);conta(t,v);const [n,op,tx]=resumo(t,v),m=(F.mand||[]).slice(-1)[0];
 return `<div class="fm-a"><div class="fm-a1"><button class="fm-vt" data-act="${can1?'fm-editar':'fm-ver'}" aria-label="${can1?'Editar formulário':'Ver formulário'}">${FM.mini(F,t)}<span class="ce">${FM.mini(F,t,{cel:1})}</span>${can1?`<span class="ed">${ic('pencil-line','s')}Editar</span>`:''}</button></div>
 <div class="fm-a2"><p class="fm-es ${e[0]}"><i></i><b>${e[1]}</b><span>${e[2]}</span></p><h3>${esc(F.t||'Sem título')}</h3>
  ${F.pub?`<div class="fm-lk"><span>${X.URLF(F)}</span><button class="btn s sm" data-act="fm-copia">${ic('copy','s')}Copiar</button><button class="btn s sm" data-act="fm-comp" data-tip="${cli?'QR, site e WhatsApp':'QR, pessoas e times'}">${ic('send','s')}Mandar</button></div>${m?`<p class="fm-md">Mandado para ${esc(rotTx(m.q))}, ${rel(m.em)}</p>`:''}`:''}
  <div class="fm-bts">${can1?`<button class="btn ${F.pub&&!mu?'s':'p'}" data-act="${F.pub&&!mu?'fm-editar':'fm-pub'}">${F.pub?mu?'Publicar mudanças':ic('pencil-line','s')+'Editar':'Publicar'}</button>${F.pub&&!mu?'':`<button class="btn s" data-act="fm-editar">${ic('pencil-line','s')}Editar</button>`}`:''}<button class="btn s" data-act="fm-ver">${ic('eye','s')}Ver como quem responde</button></div>
  ${F.novas?`<button class="fm-nv" data-act="fm-novas"><span class="bv-nn">${F.novas}</span>${F.novas>1?'Abrir respostas novas':'Abrir resposta nova'}${ic('chevron-right','s')}</button>`:''}
  <h4 class="fm-h4">Quando alguém responde</h4><ul class="fm-ac"><li>${ic('table')}<span>Vira uma linha em <b>${esc(nm)}</b></span></li>
  ${agL(b,t,v,can1)}
  ${cli&&b.id!=='sys-crm'?`<li>${ic('users')}<span id="fm-crm-l">Também entra no CRM como lead</span><button class="em-sw so" role="switch" aria-checked="${!!F.rg.crm}" aria-labelledby="fm-crm-l" data-act="fm-crm" ${can1?'':'disabled'}><i></i></button></li>`:''}
  <li class="q">${ic('bell')}<span><span id="fm-av-l">Avisa no Início e em Pra você</span>${F.rg.av?quemL(F,can1):''}</span><button class="em-sw so" role="switch" aria-checked="${!!F.rg.av}" aria-labelledby="fm-av-l" data-act="fm-av" ${can1?'':'disabled'}><i></i></button></li>
  <li>${ic('zap')}<span>${na?`${na===1?'Roda 1 automação':`Roda ${na} automações`}`:cuidam(b,t).length?'Nenhuma outra automação':'Nenhuma automação ainda'}</span>${can1?`<button class="lk" data-act="db-auto">${na?'Ver':'Criar'}</button>`:''}</li></ul></div></div>
 <div class="fm-rs"><div class="tp"><h3>${n?`${n} ${n===1?'resposta':'respostas'}`:'Nenhuma resposta ainda'}</h3><span>${taxa(F)||(F.pub?'Mande o link para começar.':'')}</span>${n?`<button class="lk" data-act="fm-grade">Ver na Grade</button>`:''}</div>${n&&op?`<div class="fm-rq">${op}</div>`:''}${n&&tx?`<div class="fm-tx">${tx}</div>`:''}</div>`};

/* ============================== 7 · a coluna acompanha a pergunta ============================== */
/* do texto da pergunta sai um nome curto de coluna, cortado numa palavra inteira */
const curto=l=>{let x=String(l||'').replace(/\s+/g,' ').replace(/[?:.!\s]+$/,'').trim();if(x.length>40){x=x.slice(0,41);x=x.slice(0,x.lastIndexOf(' ')>12?x.lastIndexOf(' '):40)}return x};
const livre=(t,c,n)=>n&&!t.cols.some(x=>x!==c&&hoNorm(x[0])===hoNorm(n));
/* e-mails e automações que usam a coluna passam a usar o nome novo */
function refs(t,a,z){const troca=o=>{if(!o||typeof o!=='object')return;Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==='string'){if(v.includes(`{{${a}}}`))o[k]=v.split(`{{${a}}}`).join(`{{${z}}}`);else if((k==='c'||k==='col')&&v===a)o[k]=z;else if(Array.isArray(o)&&v===a)o[k]=z}else troca(v)})};S().autos.filter(x=>x.t===t.id).forEach(x=>{troca(x.w);troca(x.c);troca(x.a)})}
const pnH=(q,c)=>{const n=curto(q.l);return `<div class="fx-pn" data-pn><span>Mudar o nome da coluna também?</span><button type="button" data-act="fm-pn" data-v="1">Mudar para “${esc(n)}”</button><button type="button" class="n" data-act="fm-pn">Manter “${esc(c[0])}”</button></div>`};
document.addEventListener('focusin',ev=>{const el=ev.target;if(st.route==='form-editor'&&el.dataset&&el.dataset.e==='q.l')el.__l=el.innerText.trim()});
document.addEventListener('focusout',ev=>{const el=ev.target,e=X.E();if(st.route!=='form-editor'||!e||!el.dataset||el.dataset.e!=='q.l'||el.__l==null)return;const fb=el.closest('.fb'),antes=el.__l;el.__l=null;const F=X.F_(),q=F&&F.q.find(z=>z.id===fb.dataset.id),t=X.tb();if(!q||q.novo||!X.minhas()||el.innerText.trim()===antes)return;const c=t.cols[ci(t,q.c)],n=c&&curto(q.l);if(!n||hoNorm(n)===hoNorm(c[0])||!livre(t,c,n)||(e.fica||{})[q.id]===n){return}
 /* espera o clique terminar para a pergunta não mudar de altura embaixo do dedo */
 setTimeout(()=>{if(X.E()!==e)return;e.pn=q.id;X.folha();const w=$('#fm-pal .fx-pn');if(w)w.scrollIntoView({block:'nearest',behavior:RM()?'auto':'smooth'})},120)});
A['fm-pn']=el=>{const e=X.E(),t=X.tb(),q=X.F_().q.find(z=>z.id===e.pn),c=q&&t.cols[ci(t,q.c)];e.pn=null;if(!c)return;const n=curto(q.l);if(!el.dataset.v){(e.fica=e.fica||{})[q.id]=n;X.folha();toast(`A coluna continua “${c[0]}”`);return}if(!livre(t,c,n)){X.folha();return}X.guarda();const a=c[0];c[0]=n;refs(t,a,n);X.folha();X.pinta();toast(`A coluna agora se chama “${n}”`,soft(()=>X.volta('un','re')))};

/* ============================== 8 · mandar o formulário ============================== */
let mnd=[];
const mandH=v=>{const m=(v.F.mand||[]).slice(-1)[0];return `<div class="fm-mn1" id="fm-mnd"><p class="em-l">Mandar para pessoas ou times</p><div class="fm-chp" role="group" aria-label="Quem recebe o formulário">${O().teams.map(x=>['t:'+x.id,`${caras(doTime(x).map(n=>({n})),22)}`,x.name]).concat(pess().map(p=>[p.id,cara(p,24),p.n])).map(([id,f,n])=>`<button aria-pressed="${mnd.includes(id)}" data-act="fm-mq" data-v="${id}">${f}<span>${esc(n)}</span></button>`).join('')}</div><div class="fm-mb"><span>${mnd.length?`Aparece no Início de ${esc(rotTx(mnd))}.`:m?`Mandado para ${esc(rotTx(m.q))}, ${rel(m.em)}.`:'Quem você escolher recebe o formulário no Início.'}</span><button class="btn ${mnd.length?'p':'s'}" data-act="fm-mvai" ${mnd.length?'':'disabled'}>${ic('send','s')}Mandar</button></div></div>`};
const zapT=F=>`Oi! ${F.t?`${F.t.replace(/[.!]$/,'')}${/\?$/.test(F.t)?'':'.'} `:''}Responda por aqui, leva dois minutos: https://${X.URLF(F)}`;
const zapH=F=>`<details class="em-fi"><summary>${ic('message-circle','s')}Mandar no WhatsApp${ic('chevron-down','s')}</summary><div><label class="sr" for="fm-zt">Mensagem</label><textarea class="inp" id="fm-zt" rows="4">${esc(zapT(F))}</textarea><button class="btn s sm" style="margin-top:8px" data-act="fm-zap">${ic('copy','s')}Copiar mensagem</button></div></details>`;
const repM=()=>{const w=$('#fm-mnd'),v=X.ctx()[2];if(!w||!v)return;const a=document.activeElement,k=a&&w.contains(a)&&a.dataset.v,h=document.createElement('template');h.innerHTML=mandH(v);w.replaceWith(h.content.firstElementChild);const n=$('#fm-mnd'),pr=$('.em-dl [data-act=em-dx].btn');/* um botão verde por vez: Mandar com alguém marcado, Pronto sem ninguém */if(pr){pr.classList.toggle('p',!mnd.length);pr.classList.toggle('s',!!mnd.length)}if(window.a11yFix)a11yFix(n);const b=k&&$(`[data-v="${CSS.escape(k)}"]`,n);if(b)b.focus({preventScroll:true})};
A['fm-mq']=el=>{const v=el.dataset.v;mnd=mnd.includes(v)?mnd.filter(x=>x!==v):[...mnd,v];repM()};
A['fm-mvai']=()=>{const v=X.ctx()[2],F=v.F;if(!mnd.length)return;const m={q:mnd,em:Date.now(),por:euNome()};(F.mand=F.mand||[]).push(m);mnd=[];repM();if($('.db2-main'))BV.refaz();toast(`Mandado para ${rotTx(m.q)}`,soft(()=>{F.mand=F.mand.filter(x=>x!==m);repM();if($('.db2-main'))BV.refaz()}))};
A['fm-zap']=el=>X.copia($('#fm-zt').value,el);
const manda=v=>{mnd=[];return v.F.aud==='eq'?mandH(v):zapH(v.F)};

/* ============================== 4 · de onde o formulário nasce ============================== */
/* cada modelo traz as perguntas prontas e a tabela que as respostas pedem. x: não aparece para quem responde e já chega com este valor */
const M_={
 problema:{n:'Relatar um problema',d:'Com urgência, print e vídeo',b:'Problemas relatados',um:'problema novo',aud:'eq',t:'Relatar um problema',s:'Conte o que aconteceu. Um print já ajuda muito.',bt:'Enviar problema',f:['Recebido','Está tudo guardado. Se faltar alguma coisa, a gente chama você.'],ph:'cafe-equipe',
  c:[['Problema','texto',,'O que aconteceu?','Ex.: a impressora do caixa parou',1],['Onde','opcao',['Loja','Cozinha','Entrega','Computador ou sistema','Outro lugar'],'Onde foi?','',1],['Urgência','opcao',['Parou o trabalho','Atrapalha','Pode esperar'],'Quanto isso atrapalha?','',1],['Print ou vídeo','arquivo',,'Tem um print, foto ou vídeo?'],['Detalhes','longo',,'Quer contar mais?','O que você estava fazendo, desde quando acontece'],['Situação','opcao',['Novo','Em andamento','Resolvido'],,,,'Novo']]},
 inscricao:{n:'Inscrição',d:'Para evento, curso ou turma',b:'Inscrições',um:'inscrito novo',aud:'cli',t:'Faça a sua inscrição',s:'Leva um minuto. A confirmação chega no seu e-mail.',bt:'Quero participar',f:['Inscrição recebida','A confirmação chega no seu e-mail, com o endereço e o horário.'],ph:'c-reuniao',
  c:[['Nome','texto',,'Como você se chama?','Nome e sobrenome',1],['E-mail','email',,'Qual é o seu e-mail?','nome@email.exemplo',1],['WhatsApp','tel',,'Qual é o seu WhatsApp?','(00) 90000-0000'],['Turma','opcao',['Sábado de manhã','Sábado à tarde','Domingo de manhã'],'Qual horário fica melhor?','',1],['Pessoas','numero',,'Quantas pessoas vão com você?','Só eu é 1'],['Observação','longo',,'A gente precisa saber de alguma coisa?','Alergia, acessibilidade, carona'],['Situação','opcao',['Inscrito','Confirmado','Lista de espera'],,,,'Inscrito']]},
 pesquisa:{n:'Pesquisa',d:'Nota, o que agradou e o que falta',b:'Pesquisa de satisfação',um:'opinião nova',fem:1,aud:'cli',t:'Como foi para você?',s:'São quatro perguntas rápidas. A sua resposta muda o que a gente faz.',bt:'Enviar resposta',f:['Obrigado!','A equipe lê todas as respostas.'],ph:'c-domingo',
  c:[['Nome','texto',,'Quer deixar o seu nome?','Se preferir, deixe em branco'],['Nota','nota',,'Que nota você dá para a gente?','',1],['O que agradou','multi',['Atendimento','Sabor','Preço','Rapidez','Ambiente'],'Do que você mais gostou?'],['O que melhorar','longo',,'O que podia ser melhor?','Pode falar sem rodeio'],['Voltaria','sim',,'Você voltaria?']],o:[1,2,3,4,0]},
 pedido:{n:'Pedido interno',d:'Para compras, marketing ou manutenção',b:'Pedidos internos',um:'pedido novo',aud:'eq',t:'Fazer um pedido',s:'Conte o que você precisa e para quando. O pedido vai direto para quem cuida.',bt:'Enviar pedido',f:['Pedido enviado','Você acompanha a situação pela tabela.'],ph:'cafe',
  c:[['Pedido','texto',,'Do que você precisa?','Ex.: 200 caixas para o fim de semana',1],['Área','opcao',['Compras','Marketing','Manutenção','Financeiro'],'Quem deve cuidar disso?','',1],['Para quando','data',,'Para quando?'],['Valor','valor',,'Quanto custa?','Se já souber'],['Detalhes','longo',,'Quer explicar melhor?','Medida, cor, link, quantidade'],['Anexo','arquivo',,'Tem um arquivo ou foto para mostrar?'],['Situação','opcao',['Novo','Aprovado','Feito'],,,,'Novo']]},
 zero:{n:'Começar do zero',d:'Uma pergunta em branco e o resto é seu',b:'Respostas',um:'resposta nova',fem:1,aud:'cli',t:'Título do formulário',s:'',bt:'Enviar',f:['Recebemos!','Obrigado por responder.'],ph:'padaria',c:[['Primeira pergunta','texto',,'Escreva a primeira pergunta']]}};
const PEQ=/^(data|numero|valor|tel|email|nota)$/;
/* t: tabela que recebe. Sem ela, nasce uma tabela só do modelo */
function doModelo(k,aud,t){const m=M_[k],novo=!t;if(novo)t={id:'t'+uid(),n:m.b,cols:[],rows:[],views:[],um:m.um,fem:m.fem};
 const C=m.c.map((x,i)=>{if(k==='zero'&&!novo)return null;const n=hoNorm(x[0]);let c=t.cols.find(z=>!z[4]&&hoNorm(z[0])===n&&z[1]===x[1]);if(!c){let nm=x[0],j=2;while(t.cols.some(z=>z[0]===nm))nm=x[0]+' '+j++;c=[nm,x[1],x[2]?x[2].slice():null,'c'+uid()];t.cols.push(c);t.rows.forEach(r=>r.push(''))}return c});
 const F=FM.novoF({...t,cols:[]},{n:t.n,tables:[t]},aud||m.aud),cli=F.aud==='cli';F.t=m.t;F.d=m.s;F.btn=m.bt;F.fim.t=m.f[0];F.fim.d=m.f[1];F.capa.ph=F.fundo.ph=m.ph;F.slug=X.slugf(k==='zero'?'formulario':m.n);F.fix={};
 F.q=(m.o||m.c.map((_,i)=>i)).map(i=>[m.c[i],C[i]]).filter(([x,c])=>c&&x[6]==null).map(([x,c])=>({id:'q'+uid(),k:'q',c:c[3],l:x[3],h:'',ph:x[4]||'',req:x[5]?1:0,w:PEQ.test(x[1])&&x[1]!=='nota'?'m':'i',est:/^(opcao|multi)$/.test(x[1])?'chips':'',...(k==='zero'?{novo:1}:{})}));
 for(let i=0;i<F.q.length;i++)if(F.q[i].w==='m'){if(F.q[i+1]&&F.q[i+1].w==='m')i++;else F.q[i].w='i'}
 m.c.forEach((x,i)=>{if(C[i]&&x[6]!=null&&(C[i][2]||[]).includes(x[6]))F.fix[C[i][3]]=x[6]});
 F.rg.lgpd=cli&&m.c.some(x=>/^(email|tel)$/.test(x[1]))?1:0;F.rg.lt=`Aceito que a ${X.BR().nome} guarde estes dados para ${k==='inscricao'?'cuidar da minha inscrição':'responder o meu contato'}.`;return [t,F]}
const PV0={};/* modelos desenhados uma vez por público */
const proto=(k,aud)=>PV0[st.office+k+aud]=PV0[st.office+k+aud]||doModelo(k,aud);
const podeAqui=(b,t)=>!b.sys&&canEdit();
PAGES['form-novo']=()=>{const n=st.fn,b=n&&BS(n.b),t=b&&b.tables.find(x=>x.id===n.t);if(!t)return emptyState('clipboard-list','Escolha uma tabela','O formulário nasce das colunas de uma tabela.','<a class="btn p" href="#dados">Ir para a Base de dados</a>');cid(t);const nm=nomeB(b,t),m=n.m||'cols';if(!n.aud)n.aud=FM.novoF(t,b).aud;
 const FC=FM.novoF(t,b,m==='cols'?n.aud:null),[tp,F]=m==='cols'?[t,FC]:proto(m,n.aud),aqui=m!=='cols'&&podeAqui(b,t)&&!n.novo;
 const card=(k,l,d,f,tt)=>`<button role="radio" aria-checked="${m===k}" tabindex="${m===k?0:-1}" data-act="fm-mod" data-k="${k}">${FM.mini(f,tt)}<b>${l}</b><small>${d}</small></button>`;
 return `<div class="em em-ini fm-ini" id="fm" data-rol="fmini"><header class="em-top"><button class="btn g em-bk" data-act="fm-desiste" aria-label="Voltar para ${esc(nm)}">${ic('arrow-left','s')}<span>${ic('table','s')}${esc(nm)}</span></button></header><div class="em-inib"><h1>O que você quer perguntar?</h1>
 <div class="fm-mo" role="radiogroup" aria-label="Por onde começar">${card('cols',`As colunas de ${esc(nm)}`,'Uma pergunta para cada coluna',m==='cols'?F:FC,t)}${Object.entries(M_).map(([k,x])=>card(k,x.n,x.d,...(([a,z])=>[z,a])(proto(k,k===m?n.aud:x.aud)))).join('')}</div>
 ${m==='cols'?'':`<div class="fm-ond"><span>${ic('table','s')}As respostas vão para</span>${podeAqui(b,t)?`<div class="em-sg" role="group" aria-label="Para onde vão as respostas"><button data-act="fm-ond" data-v="1" aria-pressed="${!aqui}">Uma base nova, ${esc(M_[m].b)}</button><button data-act="fm-ond" data-v="" aria-pressed="${aqui}">${esc(nm)}</button></div>`:`<b>uma base nova, ${esc(M_[m].b)}</b>`}</div>`}
 <h2>Quem vai responder?</h2>
 <div class="fm-qm" role="radiogroup" aria-label="Quem vai responder">${[['cli','users','Clientes e visitantes','Abre por link, sem login. Colunas internas ficam de fora.'],['eq','briefcase','Minha equipe','Guarda sozinho quem respondeu. Não vira contato no CRM.']].map(([k,i,l,d])=>`<button role="radio" aria-checked="${n.aud===k}" data-act="fm-aud0" data-v="${k}">${ic(i)}<span><b>${l}</b><small>${d}</small></span><i class="rd"></i></button>`).join('')}</div>
 ${iaraH(b,t,n)}<h2>Escolha um jeito e comece</h2><p>As perguntas já vêm escritas. Depois você muda tudo.</p><div class="fm-jt">${Object.entries(FM.EST()).map(([k,[l]])=>`<button data-act="fm-cria" data-k="${k}">${FM.mini(FM.veste(clone(F),k),tp)}<b>${l}</b></button>`).join('')}</div></div></div>`};
/* a Iara sugere quem continua a conversa com cliente. Em formulário da equipe, não */
const sugN=(b,t,n)=>n.aud==='cli'?sugere(b,t):null;
const iaraH=(b,t,n)=>{const g=sugN(b,t,n);return g?`<div class="fm-sg">${face(g,44)}<span id="fm-sg-l"><b>${oA(g)} ${esc(g.name)} continua a conversa com quem responder</b><small>Sugestão da Iara. ${eleA(g)} já começa sabendo as respostas, e dá para trocar depois.</small></span><button class="em-sw so" role="switch" aria-checked="${!n.semag}" aria-labelledby="fm-sg-l" data-act="fm-sug"><i></i></button></div>`:''};
A['fm-sug']=el=>{st.fn.semag=!st.fn.semag;el.setAttribute('aria-checked',!st.fn.semag)};
const refaz0=q=>{const y=$('#fm').scrollTop;render();const f=$('#fm');f.scrollTop=y;const b=$(q,f);if(b)b.focus({preventScroll:true})};
/* tabela ainda vazia: o modelo entra nela. Com linhas ou com outro formulário, a escolha é uma base nova, para não misturar assuntos */
FM.nova=(b,t)=>{const T=X.TIT[t.id];st.fn={b:b.id,t:t.id,aud:T?T[2]:null,m:'cols',novo:b.sys||t.rows.length||t.views.some(v=>v.F)?1:0};go('form-novo')};
A['fm-mod']=el=>{const n=st.fn,k=el.dataset.k;if((n.m||'cols')===k)return;n.m=k;const b=BS(n.b),t=b.tables.find(x=>x.id===n.t),T=X.TIT[t.id];n.aud=k==='cols'?(T?T[2]:FM.novoF(t,b).aud):M_[k].aud;refaz0(`[data-act=fm-mod][data-k=${k}]`)};
A['fm-ond']=el=>{const n=st.fn,v=el.dataset.v?1:0;if(!!n.novo===!!v)return;n.novo=v;refaz0(`[data-act=fm-ond][data-v="${el.dataset.v}"]`)};
document.addEventListener('keydown',ev=>{const b=ev.target;if(!b.matches||!b.matches('.fm-mo [role=radio],.fm-qm [role=radio]')||!/^Arrow/.test(ev.key))return;ev.preventDefault();const L=$$('[role=radio]',b.parentElement),n=L[(L.indexOf(b)+(/Right|Down/.test(ev.key)?1:-1)+L.length)%L.length];n.click()});
A['fm-cria']=el=>{const n=st.fn,k=n.m||'cols';let b=BS(n.b),t=b.tables.find(x=>x.id===n.t),F,feito='';const sg=!n.semag&&sugN(b,t,n);const est=el.dataset.k,s=S();
 if(k==='cols')F=FM.novoF(t,b,n.aud);
 else if(podeAqui(b,t)&&!n.novo){DBX.snap(t);const a=t.cols.length;F=doModelo(k,n.aud,t)[1];if(!t.rows.length)t.um=t.um||M_[k].um;const q=t.cols.length-a;feito=q?`${q} ${q===1?'coluna entrou':'colunas entraram'} em ${nomeB(b,t)}`:''}
 else{let nm=M_[k].b,j=2;while(s.bases.some(x=>x.n===nm))nm=M_[k].b+' '+j++;const [t1,F1]=doModelo(k,n.aud);t=t1;F=F1;t.n=nm;t.views=[{id:'v'+uid(),n:'Grade',k:'grade',f:[],s:null,h:[],rh:'m'}];t.view=t.views[0].id;b={id:'b'+Date.now().toString(36),n:nm,ic:'database',uses:0,tables:[t]};s.bases.push(b);s.cur=b.id;feito=`Base “${nm}” criada`}
 if(sg){F.fim.ac='chat';F.fim.ag=sg.id;const x=acs(b,t);if((x.ags[sg.id]||'nada')==='nada')x.ags[sg.id]='ver'}
 FM.veste(F,est);const us=ALL().flatMap(x=>x.tables.flatMap(y=>y.views.filter(z=>z.F).map(z=>z.F.slug)));let sl=F.slug,j=2;while(us.includes(sl))sl=F.slug+'-'+j++;F.slug=sl;
 const v={id:'v'+uid(),n:BV.nomeV(t,'form'),k:'form',f:[],s:null,h:[],rh:'m',F};t.views.push(v);t.view=v.id;X.abreEd(b,t,v);if(feito)toast(feito)};
/* tabela que só a equipe preenche: automação e e-mail falam com a equipe, não com cliente */
const soEq=t=>{const V=(t&&t.views||[]).filter(v=>v.F);return V.length>0&&V.every(v=>v.F.aud==='eq')};
const chegou=t=>t.um?`Chegou ${t.fem?'uma':'um'} ${t.um}`:'Chegou uma resposta nova';

/* tabela ainda sem linhas: o exemplo do e-mail usa o que o próprio formulário dá de exemplo */
const linhaEx=t=>{const F=((t.views||[]).find(v=>v.F)||{}).F;return t.cols.map((c,i)=>{const q=F&&F.q.find(x=>x.c===c[3]),e=q&&/^Ex\.: (.+)$/.exec(q.ph||'');return c[4]?'':e?e[1][0].toUpperCase()+e[1].slice(1):/^(opcao|multi)$/.test(c[1])?(c[2]||[''])[0]:c[1]==='data'?fData(plusDays(7)):i?'':'Primeira resposta'})};

/* ============================== 6 · enviar outro ============================== */
const outro=F=>F.fim.outro===undefined?F.aud==='eq':!!F.fim.outro;
A['fp-outro']=()=>{const p=st.fp,x=X.fpv();if(!x)return;const [,t,v,F]=x,k={};F.q.forEach(q=>{const c=t.cols[ci(t,q.c)];if(c&&p.vals[q.id]&&(/^(email|tel)$/.test(c[1])||/^(nome|empresa|respons)/.test(hoNorm(c[0]))))k[q.id]=p.vals[q.id]});
 st.fp={b:p.b,t:p.t,v:p.v,vals:k,errs:{},passo:0,ini:1,viu:1,lkv:p.lkv,ras:p.ras,de:p.de,foi:(p.foi||0)+1};if(!p.ras)v.F.abriu++;X.refp(1);const r=$('#fp-r');r.scrollTop=0;const L=$$('#fp .fx-parte:not([hidden]) .fb.fx-q:not([hidden])').map(b=>[b,$(':is(input:not(.sr),textarea,select,button)',b)]),z=L.find(([b,i])=>i&&!k[b.dataset.id]);if(z&&!matchMedia('(hover:none)').matches)z[1].focus({preventScroll:true})};
A['fp-tab']=()=>{const x=X.fpv();if(!x)return;const [b,t]=x,g=t.views.find(y=>y.k==='grade')||t.views[0];st.fp=null;st.fm=null;S().tbl[b.id]=t.id;t.view=g.id;go('base-'+b.id);setTimeout(()=>{const w=$('.db2-wrap');if(w)w.scrollTop=w.scrollHeight},40)};
const outroH=(F,o)=>{if(o.sozinho||!outro(F))return '';const s=F.fim.ac==='link'||F.fim.ac==='chat'&&(o.ns!=='fp'||!!(o.chat||[]).length);return `<div class="fx-ot">${o.ns==='fp'?`<button type="button" class="fx-b${s?' sec':''}" data-act="fp-outro">Enviar outro</button>${F.aud==='eq'?'<button type="button" class="fx-vo" data-act="fp-tab">Ver na tabela</button>':''}`:`<span class="fx-b${s?' sec':''}">Enviar outro</span>${F.aud==='eq'?'<span class="fx-vo">Ver na tabela</span>':''}`}</div>`};

/* ============================== 12 · já vem preenchido ============================== */
/* no OS são o valor padrão e a chave de pré-preenchimento. Aqui a chave não se configura: sai do nome da coluna, e a pessoa só copia o link */
const chaveL=c=>X.slugf(c[0]),chaveQ=(q,c)=>q.chave||chaveL(c);
/* o que veio no link que a pessoa abriu */
const noLink=(p,k)=>{if(p&&p.lkv)return p.lkv[k]||'';try{return new URLSearchParams(location.search).get(k)||''}catch(e){return ''}};
/* só entra o que a coluna aceita. Opção casa sem diferença de maiúscula e acento */
const limpaL=(c,v)=>{v=String(v||'').trim().slice(0,120);if(!v)return '';if(c[1]==='opcao'||c[1]==='multi')return lst(v).map(o=>(c[2]||[]).find(z=>hoNorm(z)===hoNorm(o))).filter(Boolean).slice(0,c[1]==='multi'?99:1).join('; ');const x=CAMPO.aceita(c[1],v,c[2]);return x.ok?x.v:''};
const jaVem=(q,c,p)=>limpaL(c,noLink(p,chaveQ(q,c)))||limpaL(c,q.def);
const linkCom=(F,q,c)=>`https://${X.URLF(F)}?${chaveQ(q,c)}=${encodeURIComponent(q.def||'')}`;
function preH(q,c,F){if(c[1]==='arquivo')return '';const ops=c[1]==='sim'?['Sim','Não']:/^(opcao|multi)$/.test(c[1])?c[2]||[]:c[1]==='nota'?['1','2','3','4','5']:null;
 return X.fino('pre',(ops?`<div class="em-f"><label class="em-l" for="fm-qdef">Já vem marcado</label><select class="inp" id="fm-qdef" data-act-change="fm-def"><option value="">Nada</option>${ops.map(o=>`<option ${q.def===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`:X.tx('q.def','Já vem escrito',q.def,'Nada'))+`<p class="em-nt">O link também pode levar a resposta pronta, para cada pessoa ou campanha.</p><button class="btn s sm" data-act="fm-lkp">${ic('copy','s')}Copiar link com a resposta</button>`).replace('Ajuste fino','Já vem preenchido')}
CHANGES['fm-def']=el=>X.muda('q.def',el.value);
/* link copiado continua valendo se a coluna mudar de nome: a chave fica presa à pergunta */
A['fm-lkp']=el=>{const q=X.cur(),t=X.tb(),F=X.F_();if(!q.chave){q.chave=chaveL(t.cols[ci(t,q.c)]);if(F.pub&&F.pubv){const p=JSON.parse(F.pubv),z=p.q.find(y=>y.id===q.id);if(z)z.chave=q.chave;F.pubv=JSON.stringify(p)}}X.copia(linkCom(X.F_(),q,t.cols[ci(t,q.c)]),el)};

/* ============================== 13 · a coluna de fora vem do link ============================== */
/* F.lk = {coluna: chave}. É o campo oculto do OS: a pessoa não vê, e a resposta conta de qual link ela veio */
const ORI=/origem|campanha|canal|fonte|m[ií]dia|veio/i,lkDe=(F,c)=>(F.lk||{})[c[3]]||'';
const exL=(F,c)=>{const o=/^(opcao|multi)$/.test(c[1])?(c[2]||[]).find(x=>x!==F.fix[c[3]])||(c[2]||[])[0]:c[1]==='sim'?'Sim':c[1]==='numero'||c[1]==='valor'||c[1]==='nota'?'5':c[1]==='data'?fData(plusDays(7)):/campanha/i.test(c[0])?'Natal':'Instagram';return (X.E().exl||{})[c[3]]??(o||'')};
const urlL=(F,c)=>`https://${X.URLF(F)}?${lkDe(F,c)}=${encodeURIComponent(exL(F,c)).replace(/%20/g,'+')}`;
/* o mesmo lugar escrito de outro jeito (Instagram, instagram) conta como um só */
const doLink=(F,c,p,t)=>{const v=lkDe(F,c)?limpaL(c,noLink(p,lkDe(F,c))):'',i=t&&c[1]==='texto'?t.cols.indexOf(c):-1,z=v&&i>=0&&t.rows.find(r=>hoNorm(r[i])===hoNorm(v));return z?z[i]:v};
const veio=(p,t,v,F)=>{const o=(v.F.resp||[]).find(x=>x._em===p.em),L={};t.cols.forEach(c=>{const x=doLink(F,c,p,t);if(x)L[c[3]]=x});if(o&&Object.keys(L).length)o._lk=L};
const veioTx=(t,o)=>Object.entries(o._lk||{}).map(([k,x])=>{const c=t.cols.find(z=>z[3]===k);return c?`${c[0]}: ${x}`:''}).filter(Boolean).join(', ');
const lkH=(F,c)=>{if(c[1]==='arquivo')return '';const k=lkDe(F,c),ops=/^(opcao|multi)$/.test(c[1]);return `<div class="fm-pl"><button class="em-sw" role="switch" aria-checked="${!!k}" data-act="fm-lk" data-c="${c[3]}"><span>Pegar do link<small>${k?'Um link diferente para cada lugar':'Para saber de onde a pessoa veio'}</small></span><i aria-hidden="true"></i></button>${k?`<div class="em-f"><label class="em-l" for="fm-lkk">Nome no link</label><input class="inp" id="fm-lkk" value="${esc(k)}" data-act-input="fm-lkk" data-act-change="fm-lkk" data-c="${c[3]}" autocomplete="off" spellcheck="false" aria-describedby="fm-lkn">${ORI.test(c[0])?'<p class="em-nt" id="fm-lkn">Anúncio pago costuma usar utm_source ou utm_campaign.</p>':''}</div><div class="em-f"><label class="em-l" for="fm-lkv">${ORI.test(c[0])?'Link para quem vem de':'Quem abrir o link chega com'}</label>${ops?`<select class="inp" id="fm-lkv" data-act-change="fm-lkv" data-c="${c[3]}">${(c[2]||[]).map(o=>`<option ${o===exL(F,c)?'selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input class="inp" id="fm-lkv" value="${esc(exL(F,c))}" data-act-input="fm-lkv" data-c="${c[3]}" autocomplete="off">`}</div><p class="fm-url" id="fm-lku">${urlH(F,c)}</p><div class="fm-lb"><button class="btn s sm" data-act="fm-lkc" data-c="${c[3]}">${ic('copy','s')}Copiar link</button><button class="btn s sm" data-act="fm-lkt" data-c="${c[3]}">${ic('eye','s')}Abrir assim</button></div>`:''}</div>`};
/* com o link ligado, ele vem primeiro; o valor fixo vira a saída para quem abre o link comum */
const popFix=cc=>{const t=X.tb(),F=X.F_(),c=t.cols[ci(t,cc)],v=F.fix[cc]||'',on=lkDe(F,c),ops=c[1]==='sim'?['Sim','Não']:c[2],fx=(ops?`<div class="bvf-op">${ops.map(o=>`<button data-act="fm-fix" data-c="${cc}" data-v="${esc(o)}" aria-pressed="${o===v}"><span>${esc(o)}</span></button>`).join('')}</div>`:`<span class="fm-ln"><input class="inp" id="fm-fxi" value="${esc(v)}" aria-label="Valor fixo" autocomplete="off"><button class="btn s" data-act="fm-fix" data-c="${cc}">Usar</button></span>`)+(v?`<button class="pi" data-act="fm-fix" data-c="${cc}" data-v="">${ic('x')}Deixar vazia</button>`:'');
 return `<div class="fm-fx"><b>${esc(c[0])}</b>${on?`<p>Quem responde não vê.</p>${lkH(F,c)}<div class="fm-pl"><p class="em-l">Se o link não trouxer nada</p>${fx}</div>`:`<p>Toda resposta chega com este valor. Quem responde não vê.</p>${fx}${lkH(F,c)}`}</div>`};
const urlH=(F,c)=>{const u=urlL(F,c).replace('https://',''),i=u.indexOf('?');return `${esc(u.slice(0,i))}<wbr><b>${esc(u.slice(i))}</b>`};
/* o balão se refaz no lugar e continua dentro da tela */
const popR=(c,q)=>{const p=$('#fm-pp');if(!p)return;const y=p.scrollTop;p.innerHTML=popFix(c);p.scrollTop=y;if(window.a11yFix)a11yFix(p);if(!MOB()){p.style.maxHeight=innerHeight-76+'px';p.style.overflowY='auto';p.style.top=Math.max(60,Math.min(p.offsetTop,innerHeight-12-p.offsetHeight))+'px'}const e=q&&$(q,p);if(e)e.focus({preventScroll:true})};
const colL=el=>{const t=X.tb();return t.cols[ci(t,el.dataset.c)]};
A['fm-lk']=el=>{const F=X.F_(),c=colL(el),k=lkDe(F,c);X.guarda();F.lk=F.lk||{};if(k)delete F.lk[c[3]];else{let n=chaveL(c),j=2;const us=[...Object.values(F.lk),...F.q.map(q=>{const t=X.tb(),z=t.cols[ci(t,q.c)];return z?chaveQ(q,z):''})];while(us.includes(n))n=chaveL(c)+j++;F.lk[c[3]]=n}X.pinta();X.sinal();popR(c[3],'[data-act="fm-lk"]')};
INPUTS['fm-lkk']=el=>{const F=X.F_(),c=colL(el),v=hoNorm(el.value).replace(/\s+/g,'_').replace(/[^a-z0-9_-]+/g,'');if(v!==el.value)el.value=v;if(!v)return;X.guarda('lk'+c[3]);F.lk[c[3]]=v;const u=$('#fm-lku');if(u)u.innerHTML=urlH(F,c);X.sinal()};
/* vazio ou repetido volta para um nome que funciona */
CHANGES['fm-lkk']=el=>{const F=X.F_(),t=X.tb(),c=colL(el),v=el.value,rep=Object.entries(F.lk).some(([k,x])=>k!==c[3]&&x===v)||F.q.some(q=>{const z=t.cols[ci(t,q.c)];return z&&chaveQ(q,z)===v});if(v&&!rep)return;F.lk[c[3]]=rep?v+'2':chaveL(c);el.value=F.lk[c[3]];$('#fm-lku').innerHTML=urlH(F,c);toast(rep?`Já existe “${v}” neste formulário. Ficou “${F.lk[c[3]]}”.`:`O nome não pode ficar vazio. Voltou para “${F.lk[c[3]]}”.`)};
INPUTS['fm-lkv']=CHANGES['fm-lkv']=el=>{const e=X.E(),c=colL(el);(e.exl=e.exl||{})[c[3]]=el.value.trim();$('#fm-lku').innerHTML=urlH(X.F_(),c)};
A['fm-lkc']=el=>X.copia(urlL(X.F_(),colL(el)),el);
A['fm-lkt']=el=>{const F=X.F_(),c=colL(el),kv={[lkDe(F,c)]:exL(F,c)};X.fecha();A['fm-ver']();if(st.fp)st.fp.lkv=kv};
/* quem ainda não tem onde guardar a origem cria num toque */
const origemH=(F,t)=>F.aud==='cli'&&X.minhas()&&!Object.keys(F.lk||{}).length&&!t.cols.some(c=>/origem|campanha/i.test(c[0]))?`<button class="btn s fm-ad" data-act="fm-ori">${ic('link','s')}Guardar de onde a pessoa veio</button>`:'';
A['fm-ori']=()=>{const F=X.F_(),t=X.tb();X.guarda();const c=['Origem','texto',null,'c'+uid()];t.cols.push(c);t.rows.forEach(r=>r.push(''));F.lk={...(F.lk||{}),[c[3]]:'origem'};X.pinta();X.sinal();const b=$(`#fm-side [data-k="fix"][data-c="${c[3]}"]`);if(b){b.scrollIntoView({block:'nearest'});b.focus({preventScroll:true});A['fm-pop'](b);popR(c[3])}toast('Coluna Origem criada',soft(()=>{X.fecha();X.volta('un','re')}))};

/* o que as Regras prometem é o que acontece: só fala do nome e do e-mail se o formulário pergunta */
function regra(F,t){const cli=F.aud==='cli',P=cli?[]:F.q.map(q=>t.cols[ci(t,q.c)]).filter(c=>c&&(c[1]==='email'||c[1]==='texto'&&/^(nome|respons)/.test(hoNorm(c[0])))).map(c=>c[0]);return cli?'Abre por link, sem login. Cada resposta guarda o dia e a hora.':`Só abre para quem é do escritório. Cada resposta guarda quem respondeu, o dia e a hora.${P.length?` ${eLista(P)} já ${P.length===1?'vem preenchido':'vêm preenchidos'}.`:''}`}

/* respostas de exemplo que já estavam na tabela ganham data e hora plausíveis */
function semente(t,v){const i=garante(t,'em'),D=[[16,9,12],[11,14,38],[8,19,5],[5,10,47],[2,16,20]];t.rows.forEach((r,k)=>{const [d,h,m]=D[k%D.length],x=plusDays(-d-Math.floor(k/D.length)*20);x.setHours(h,m,k,0);r[i]=carimbo(x)});v.F.resp=t.rows.map(r=>({...X.respDe(t,r),_em:r[i],_lida:1,_av:[EUID]}));v.F.envs=t.rows.length}

Object.assign(FM,{lkDe,popFix,doLink,veio,origemH,preH,jaVem,chatH,fimAv,fimPb,comeca,resp,leu,chega,garante,comMeta,semMeta,quandoC,quandoF,leQ,quemL,quemH,avisoHtml,avN,avPinta:pinta,pnH,refs,manda,outro,outroH,regra,semente,soEq,chegou,linhaEx,nova1:(t,r)=>{const x=donaR(t,r);return !!x&&!x[1]._lida}});
})();
