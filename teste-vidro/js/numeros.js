/* Números do escritório: uma fonte só (window.HN).
   Painel, CRM, Conversas, Início, IAgente, Negócio e Marketing leem daqui. Regra: nenhuma tela escreve total à mão.
   - Conversas: cada uma é um registro (dia, IAgente, canal, como terminou). Todo total é a soma desses registros,
     então dia, canal e IAgente fecham sempre entre si, em qualquer período.
   - Leads e vendas: saem do próprio CRM. Fechou um pedido lá, mudou no Painel na hora.
   Dados fictícios. Precisa vir depois de core.js e antes das páginas. */
window.HN=(()=>{
const D=864e5;
const sod=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);return d.getTime()};
/* quantos dias atrás: 0 é hoje */
const off=ts=>Math.round((sod(Date.now())-sod(ts))/D);
const CANAIS={whatsapp:'WhatsApp',site:'Chat do site',instagram:'Instagram',email:'E-mail',telefone:'Telefone'};
/* reparte um total inteiro por pesos e a soma dá sempre o total (sobra maior primeiro) */
function dividir(total,pesos){const s=pesos.reduce((a,b)=>a+b,0)||1,r=pesos.map(p=>total*p/s),f=r.map(Math.floor);let falta=total-f.reduce((a,b)=>a+b,0);
 r.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).forEach(([,i])=>{if(falta-->0)f[i]++});return f}

/* semana de cada IAgente: conversas, % resolvidas sem ajuda, passadas para a equipe, segundos até a primeira resposta, pontos ganhos.
   `h` é a semana de quem parou (Otto): vale só para os dias antes da pausa. */
const SEM={rita:{c:212,r:88,p:14,s:19,g:4},luna:{c:148,r:81,p:19,s:28,g:6},gui:{c:96,r:74,p:25,s:41,g:-3},otto:{c:0,h:84,r:79,p:9,s:33,g:0}};
const PESO={rita:{whatsapp:52,instagram:22,email:14,site:8,telefone:4},luna:{site:64,email:36},gui:{email:100},otto:{whatsapp:100}};
const PADRAO={whatsapp:54,site:24,email:12,instagram:10};
const hash=id=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))%997;return h};
function perfil(a){const w=SEM[a.id]||a.pf;if(w)return w;const h=hash(a.id);return {c:60+h%140,r:68+h%22,p:6+h%18,s:18+h%30,g:h%8-2}}
/* publicado agora, nesta visita: ainda não teve nenhuma conversa */
const novo=a=>!!a.pub&&!SEM[a.id];
const parado=a=>a.status==='pausado'?Math.max(1,off(a.saved||Date.now())):0;

const SEMANAS=9,CRESCE=[1,.93,.95,.88,.9,.84,.82,.8,.77];
const DIA=[.5,1.08,1.02,1,1.04,1.22,.94];/* domingo a sábado */
const mdc=(a,b)=>b?mdc(b,a%b):a;
const passo=(n,k)=>{let s=Math.max(1,Math.round(n*k));while(mdc(s,n)!==1)s++;return s};
const memo=new Map();
/* todas as conversas das últimas nove semanas do escritório aberto: [dias atrás, IAgente, canal, fim] · fim: s sem ajuda, e equipe, d desistiu */
function registros(){const o=O(),k=o.id+'|'+sod(Date.now())+'|'+o.agents.map(a=>a.id+a.status+(a.pub?'p':'')+(a.status==='pausado'?parado(a):'')).join();
 if(memo.has(k))return memo.get(k);const out=[],hoje=new Date().getDay();
 o.agents.forEach(a=>{if(a.status==='rascunho'||novo(a))return;const p=perfil(a),pd=parado(a),base=p.c||p.h||0;
  for(let w=0;w<SEMANAS;w++){const n=Math.round(base*CRESCE[w]);if(!n)continue;
   const dias=[0,1,2,3,4,5,6],nd=dividir(n,dias.map(d=>DIA[((hoje-d)%7+7)%7])),pc=PESO[a.id]||PADRAO,ck=Object.keys(pc),nc=dividir(n,ck.map(c=>pc[c]));
   const eq=Math.round(n*p.p/(p.c||p.h||1)),sm=Math.round(n*p.r/100);
   const ld=nd.flatMap((q,d)=>Array(q).fill(w*7+d)),lc=nc.flatMap((q,i)=>Array(q).fill(ck[i])),lf=[...Array(n)].map((_,i)=>i<eq?'e':i<n-sm?'d':'s');
   const s1=passo(n,.382),s2=passo(n,.618);
   for(let i=0;i<n;i++){const d=ld[i];if(pd&&d<pd)continue;out.push([d,a.id,lc[(i*s1)%n],lf[(i*s2)%n]])}}});
 memo.clear();memo.set(k,out);out.ag=new Map();out.forEach(r=>{const L=out.ag.get(r[1]);L?L.push(r):out.ag.set(r[1],[r])});return out}

/* conversas do período. dias: tamanho; de: começo em dias atrás (0 inclui hoje); ag: um IAgente ou nada para todos */
function conversas({dias=7,de=0,ag,canal}={}){const T=registros(),L=(ag?T.ag.get(ag)||[]:T).filter(r=>r[0]>=de&&r[0]<de+dias&&(!canal||r[2]===canal));
 const porDia=Array(dias).fill(0),dia=[...Array(dias)].map(()=>[0,0,0]),porCanal={},porAg={};let sem=0,eq=0,seg=0;const P={};
 L.forEach(([d,a,c,f])=>{porDia[dias-1-(d-de)]++;dia[dias-1-(d-de)][f==='s'?0:f==='e'?1:2]++;porCanal[c]=(porCanal[c]||0)+1;porAg[a]=(porAg[a]||0)+1;if(f==='s')sem++;if(f==='e')eq++;seg+=(P[a]=P[a]||perfil(AG(a)||{id:a})).s});
 const n=L.length;return {n,sem,eq,pct:n?Math.round(sem/n*100):null,resp:n?Math.round(seg/n):null,porDia,dia,porCanal,porAg}}
/* os três períodos de Conversas › Painel (formato do CVNUM). Sem conversa nenhuma, volta null e a tela mostra o vazio */
function periodos(){const f=d=>{const c=conversas({dias:d});return {n:c.n,canal:c.porCanal,ag:c.porAg,semAjuda:c.pct||0,sem:c.sem,eq:c.eq,parou:c.n-c.sem-c.eq,resp:c.resp}},m=f(30);return m.n?{hoje:f(1),'7d':f(7),'30d':m}:null}
/* a semana de um IAgente, para a página dele e para o cartão do Início */
function semana(a){const pd=parado(a),c=a.status==='rascunho'||pd?null:conversas({dias:7,ag:a.id}),p=perfil(a);
 return {conv:c?c.n:0,res:c?c.pct:p.r,pass:c?c.eq:0,resp:p.s,gain:p.g,hoje:c?conversas({dias:1,ag:a.id}).n:0}}

/* nota de cada IAgente: a mesma da Qualidade (média das conversas avaliadas). Sem nota quem ainda não foi avaliado */
const NOTA={rita:[8.7,.4,64],otto:[7.6,-.3,22],gui:[8.1,.2,9],clara:[9.1,.2,48],davi:[8.2,-.4,31]};
const nota=a=>{/* com a Qualidade carregada, a nota é a dela, ao vivo */const q=window.QLX&&a.status!=='rascunho'?QLX.agQ(QLX.Q(),a.id):null;if(q)return q.nota!=null?{v:q.nota,delta:q.delta||0,n:q.n||0}:null;
 const n=NOTA[a.id];return n?{v:n[0],delta:n[1],n:n[2]}:null};
/* média do escritório, pesada pelo número de conversas avaliadas. Quem está em pausa não entra, igual à Qualidade */
function notaMedia(){const T=O().agents.filter(nota),V=T.filter(a=>a.status!=='pausado'),L=(V.length?V:T).map(nota),n=L.reduce((x,q)=>x+q.n,0);return n?{v:Math.round(L.reduce((x,q)=>x+q.v*q.n,0)/n*10)/10,delta:Math.round(L.reduce((x,q)=>x+q.delta*q.n,0)/n*10)/10,n}:null}
/* créditos do mês repartidos por quem conversou: a soma é o mesmo número do topo da tela */
function creditos(){const A=O().agents,p=A.map(a=>conversas({dias:30,ag:a.id}).n),d=dividir(O().credits.used,p.some(x=>x)?p:A.map(()=>1));return A.map((a,i)=>[a,d[i]]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1])}

/* ---------- leads e vendas: lidos do CRM ---------- */
const crm=()=>window.CRMX?CRMX.leads():[];
/* pedidos fechados antes da janela que o CRM guarda no quadro (30 dias): só para comparar com o período anterior */
const ANTES={sabor:[58400,55],viva:[3900,3],norte:[9000,1]};
const noPer=(ts,dias,de)=>{const x=off(ts);return x>=de&&x<de+dias};
function leads({dias=30,de=0,ag}={}){return crm().filter(l=>noPer(l.created,dias,de)&&(!ag||l.ag===ag))}
function vendas({dias=30,de=0,ag}={}){const L=crm().filter(l=>l.stage==='fechado'&&noPer(l.fx||l.created,dias,de)&&(!ag||l.ag===ag));
 const porDia=Array(dias).fill(0),nDia=Array(dias).fill(0);L.forEach(l=>{const i=dias-1-(off(l.fx||l.created)-de);porDia[i]+=l.v;nDia[i]++});
 let v=L.reduce((x,l)=>x+l.v,0),n=L.length;const A=ANTES[O().id];if(de>=30&&dias===30&&A&&!ag){v=A[0];n=A[1]}
 return {v,n,lista:L,porDia,nDia}}
/* o caminho no período: conversas, leads que entraram, propostas que saíram (abertas ou já decididas) e pedidos fechados */
function caminho({dias=30,de=0,ag}={}){const v=vendas({dias,de,ag}),mv=l=>l.fx||l.mv||(l.tl&&l.tl[0]?l.tl[0].ts:l.created);
 return {conv:conversas({dias,de,ag}).n,leads:leads({dias,de,ag}).length,prop:crm().filter(l=>['proposta','fechado','perdido'].includes(l.stage)&&noPer(mv(l),dias,de)&&(!ag||l.ag===ag)).length,fech:v.n,v:v.v}}
/* pedidos da campanha, por onde vieram */
function campanha(id='c1'){const L=crm().filter(l=>l.camp===id),f=L.filter(l=>l.stage==='fechado'),por={};f.forEach(l=>{por[l.src]=(por[l.src]||0)+1});return {leads:L.length,pedidos:f.length,valor:f.reduce((x,l)=>x+l.v,0),por}}
return {CANAIS,registros,dividir,periodos,perfil,conversas,semana,nota,notaMedia,creditos,leads,vendas,caminho,campanha,off,sod,D}})();
