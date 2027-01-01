/* Créditos do escritório: uma conta só (window.CRX).
   Topo da tela, saldo, extrato, tabela por IAgente e fatura leem daqui. Regra: nenhuma tela soma crédito à mão.
   - O saldo do topo é o.credits.limit - o.credits.used. O extrato chega sempre nesse mesmo número.
   - Cada período começa no dia da renovação e fecha um dia antes da próxima. A fatura cobra o período que fechou.
   - Fechou com sobra: os créditos não usados vencem. Fechou no negativo: o excedente vai para a fatura. Nos dois casos o período termina em zero.
   Dados fictícios. Precisa vir depois de numeros.js. */
window.CRX=(()=>{
const sod=HN.sod,mais=(ts,n)=>{const d=new Date(ts);d.setDate(d.getDate()+n);return sod(d)};
const mes=(ts,n)=>{const d=new Date(ts),k=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(k,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return sod(d)};
const dias=(a,b)=>Math.round((sod(b)-sod(a))/864e5);
/* preço do mês e de cada crédito que passa do plano */
const PRECO={Essencial:{base:490,exc:.05,lim:20000},'Negócio':{base:1490,exc:.039,lim:80000},Rede:{base:1320,exc:.033,lim:80000}};
/* total usado nos períodos que já fecharam, do mais novo para o mais antigo */
const ANTES={sabor:[86240,71900,64350],viva:[18420,17260,15900],norte:[1100,900,700]};
/* consumo que não é conversa: dia do período, quem, quanto */
const FORA={sabor:{1:[{d:17,ag:'rita',v:14000,tx:'Disparo no WhatsApp',sub:'1.150 mensagens'}]}};
const SEMANA=[.5,1.08,1.02,1,1.04,1.22,.94];
const S=()=>store('creditos',o=>({plan:o.plan,lim:o.credits.limit,ev:[],ini:ANTES[o.id]?0:sod(Date.now())}));
const novo=()=>!ANTES[O().id];
const renova=()=>novo()?mes(S().ini,1):sod(plusDays(10));
const MES=ts=>new Intl.DateTimeFormat('pt-BR',{month:'long'}).format(new Date(ts));
const real=v=>Math.round(v*100)/100;

/* períodos: 0 é o de agora */
function ciclos(){const R=renova(),s=S(),n=novo()?1:1+ANTES[O().id].length;return [...Array(n)].map((_,i)=>{const ini=i===0&&novo()?s.ini:mes(R,-(i+1)),fim=mais(mes(R,-i),-1);return {i,ini,fim,nome:MES(fim),ate:i?fim:sod(Date.now())}})}
/* consumo de cada dia por IAgente. A soma do período é o total usado, e pesa pelas conversas de cada dia.
   A divisão é feita uma vez e guardada: pausar, criar ou excluir um IAgente depois não reescreve o que já foi gasto */
function consumo(c,total){const s=S(),fix=c.i?velho(s):s.fix||(s.fix={}),n=dias(c.ini,c.ate)+1,hoje=sod(Date.now()),ags=O().agents;lembra(ags);
 const fora=c.i?((FORA[O().id]||{})[c.i]||[]):s.ev.filter(e=>e.k==='uso').map(e=>({d:dias(c.ini,e.t),ag:e.ag,v:-e.v,tx:e.tx,sub:e.sub})),alvo=total-fora.reduce((x,e)=>x+e.v,0);let F=fix[c.i];
 if(!F||F.n>n||F.v>alvo){const de=dias(c.ate,hoje),perto=dias(c.ini,hoje)<62,W={},G={};HN.registros().forEach(([d,a])=>{if(perto){const i=n-1-(d-de);if(i>=0&&i<n)(W[a]=W[a]||Array(n).fill(0))[i]++}else if(d>=30&&d<60)G[a]=(G[a]||0)+1});
  const L=ags.map(a=>W[a.id]?{a,w:W[a.id],c:W[a.id]}:{a,w:[...Array(n)].map((_,i)=>(G[a.id]||0)*SEMANA[new Date(mais(c.ini,i)).getDay()]),c:null});
  if(!L.some(x=>x.w.some(v=>v)))L.forEach(x=>{x.w=x.w.map((_,i)=>SEMANA[new Date(mais(c.ini,i)).getDay()])});
  const q=L.length?HN.dividir(Math.max(0,alvo),L.flatMap(x=>x.w)):[];
  F=fix[c.i]={n,v:L.length?Math.max(0,alvo):0,D:[...Array(n)].map((_,d)=>L.map((x,j)=>[x.a.id,q[j*n+d],x.c?x.c[d]:0]).filter(x=>x[1]>0))}}
 const sobra=alvo-F.v;
 return [...Array(n)].map((_,d)=>[...(F.D[d]||[]).map(([ag,v,conv])=>({ag,v,conv})),...fora.filter(e=>e.d===d),...(sobra>0&&d===n-1?[{ag:'iara',v:sobra,tx:'Outros usos'}]:[])].filter(x=>x.v>0).sort((x,y)=>y.v-x.v))}
const quem=id=>id==='iara'?IARA:AG(id)||(S().gente||{})[id]||IARA;
/* quem saiu do time continua com nome e rosto no que já gastou */
function lembra(L){const g=S().gente||(S().gente={});if(Object.keys(g).length===L.length&&L.every(a=>g[a.id]&&g[a.id].name===a.name))return;L.forEach(a=>{g[a.id]={id:a.id,name:a.name,pron:a.pron,role:a.role,team:a.team,photo:a.photo,fora:1}})}
/* períodos fechados: guardados só enquanto a página está aberta */
const VE=new WeakMap(),velho=s=>{if(!VE.has(s))VE.set(s,{});return VE.get(s)};

const memo=new Map();
/* o extrato inteiro, do mais antigo para o mais novo. Cada linha: dia, tipo, texto, valor e saldo depois dela */
function tudo(){const o=O(),s=S(),k=[o.id,o.plan,o.credits.used,o.credits.limit,JSON.stringify(s.ev),s.plan,s.lim,s.cupom||0,!!s.ex,sod(Date.now()),s.fix?1:0].join('|');if(memo.has(k))return memo.get(k);
 const C=ciclos(),L=[];let sal=0;const put=(d,t,tx,v,x)=>{sal+=v;L.push({d,t,tx,v,s:sal,...x})};
 [...C].reverse().forEach(c=>{const plan=s.ex?o.plan:s.plan,lim=s.lim,us=c.i?ANTES[o.id][c.i-1]:o.credits.used,dd=consumo(c,us);
  c.plan=plan;c.lim=lim;c.usado=us;c.exL=[];c.compras=c.i?[]:s.ev.filter(e=>e.k==='compra');
  put(c.ini,'plano',`Créditos do plano ${plan}`,lim,{c:c.i});
  const ent=c.i?[]:s.ev.filter(e=>e.v>0||e.k==='plano'),dif=c.i?0:o.credits.limit-lim-ent.reduce((x,e)=>x+e.v,0);
  dd.forEach((it,i)=>{const d=mais(c.ini,i);ent.filter(e=>dias(c.ini,e.t)===i).forEach(e=>put(d,e.k,e.tx,e.v,{c:c.i,sub:e.sub}));if(dif&&d===c.ate)put(d,'plano',dif>0?'Créditos somados ao plano':'Ajuste do plano',dif,{c:c.i});
   if(!it.length)return;let r=Math.max(0,sal);it.forEach(x=>{const f=Math.max(0,x.v-r);r=Math.max(0,r-x.v);if(f)c.exL.push({d,ag:x.ag,tx:x.tx,sub:x.sub,conv:x.conv,v:f,parte:f<x.v})});put(d,'uso','',-it.reduce((x,y)=>x+y.v,0),{c:c.i,it})});
  if(c.i){if(sal>0)put(c.fim,'venceu','Créditos não usados, venceram',-sal,{c:c.i});else if(sal<0)put(c.fim,'exc',`Excedente cobrado na fatura de ${c.nome}`,-sal,{c:c.i,f:c.i})}});
 /* faturas */
 const F=C.map(c=>{const plan=c.i?c.plan:o.plan,P=PRECO[plan]||PRECO.Essencial,exc=c.exL.reduce((x,e)=>x+e.v,0),ev=real(exc*P.exc),cent=exc?HN.dividir(Math.round(ev*100),c.exL.map(e=>e.v)):[];c.exL.forEach((e,i)=>{e.r=cent[i]/100});
  const comp=c.compras.map(e=>({tx:e.tx,sub:`${nfmt(e.v)} créditos a mais`,r:e.r||0}));if(!c.i&&s.cupom)comp.push({tx:'Cupom',sub:`${s.cupom*100}% do plano`,r:-real(P.base*s.cupom)});
  const venc=mais(mes(renova(),-(c.i-1)),-5);
  return {i:c.i,nome:c.nome,ini:c.ini,fim:c.fim,plan,lim:c.i?c.lim:o.credits.limit-c.compras.reduce((x,e)=>x+e.v,0),usado:c.usado,base:P.base,preco:P.exc,exc,ev,exL:c.exL,comp,total:real(P.base+ev+comp.reduce((x,e)=>x+e.r,0)),venc,sit:c.i===0?'parcial':c.i===1?'aberta':'paga',pago:mais(venc,-c.i),fora:c.i?((FORA[o.id]||{})[c.i]||[]).map(e=>({...e,d:mais(c.ini,e.d)})):[]}});
 const r={C,L,F};memo.clear();memo.set(k,r);return r}
/* créditos do período de agora por IAgente: é a mesma soma do extrato e do topo */
function porAg(){const m={};tudo().L.forEach(l=>{if(l.t==='uso'&&l.c===0)l.it.forEach(x=>{m[x.ag]=(m[x.ag]||0)+x.v})});return Object.keys(m).map(id=>[quem(id),m[id]]).sort((x,y)=>y[1]-x[1])}
/* os mesmos créditos, por conexão: parte do que cada IAgente gastou é consulta às contas que ele usa; o resto é resposta sem conexão */
const PESO={sistema:.24,google:.2,gmail:.22,instagram:.2,telegram:.2,crm:.16,hubspot:.16,meta:.15,planilhas:.14,googlecalendar:.12,rdstation:.12,googlemeet:.1,slack:.08};
function porCon(){const N=window.CNX?CNX.S().contas:[],s=S(),F=(s.con||(s.con=N.map(c=>({c:{id:c.id,app:c.app,n:c.n,c:c.c},uso:O().agents.filter(a=>CNX.usa(c,a.id)).map(a=>a.id)})))).map(x=>({c:N.find(c=>c.id===x.c.id)||x.c,uso:x.uso})),V=new Map(F.map(x=>[x.c,0]));let sem=0;
 porAg().forEach(([a,v])=>{const L=F.filter(x=>x.uso.includes(a.id)),w=L.map(x=>PESO[x.c.app]||.12),t=w.reduce((x,y)=>x+y,0),k=t>.7?.7/t:1,q=HN.dividir(v,[...w.map(x=>x*k),1-t*k]);L.forEach((x,i)=>V.set(x.c,V.get(x.c)+q[i]));sem+=q[L.length]});
 N.forEach(c=>{if(!V.has(c))V.set(c,0)});
 return {L:[...V].map(([c,v])=>({c,v,on:N.includes(c)})).filter(x=>x.on||x.v).sort((x,y)=>y.v-x.v),sem}}
/* limite por mês de cada IAgente: quanto, e o que acontece ao chegar */
function limite(id){const l=(S().lims||{})[id];if(!l)return null;const u=(porAg().find(x=>x[0].id===id)||[0,0])[1],p=u/l.v;return {...l,u,pct:Math.floor(p*100),sit:p>=1?'passou':p>=.8?'perto':'ok'}}
HN.creditos=()=>O().credits.used?porAg():[];
/* saldo no fim de um dia */
const saldoEm=ts=>{let s=0;for(const l of tudo().L){if(l.d>ts)break;s=l.s}return s};
/* movimentos desta visita: mexem no número do topo e já entram no extrato. A volta desfaz os dois */
const tira=(e,f)=>()=>{const E=S().ev,i=E.indexOf(e);if(i>=0)E.splice(i,1);f()};
function gasta(L){const c=O().credits,es=L.filter(x=>x.v>0).map(x=>({t:Date.now(),k:'uso',v:-x.v,ag:x.ag,tx:x.tx,sub:x.sub}));es.forEach(e=>{S().ev.push(e);c.used-=e.v});return ()=>es.forEach(e=>tira(e,()=>{c.used+=e.v})())}
function entra(k,tx,v,x){const c=O().credits,e={t:Date.now(),k,tx,v,...x};S().ev.push(e);c.limit+=v;return tira(e,()=>{c.limit-=v})}
return {S,PRECO,tudo,ciclos,porAg,porCon,limite,quem,saldoEm,gasta,entra,renova,mais,mes,dias,MES}})();
