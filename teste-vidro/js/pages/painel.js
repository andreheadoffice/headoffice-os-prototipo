/* Painel: começa por uma frase com o que aconteceu e o que pede atenção, e segue por blocos.
   Cada visão guarda os blocos, o período e o IAgente. Todo número vem de window.HN (js/numeros.js), a mesma fonte do CRM e de Conversas. Dados fictícios. */
{
const rs=v=>'R$\u00a0'+nfmt(Math.round(v)),pl=(n,a,b)=>n===1?a:b,artG=a=>a.pron==='ela'?'a':'o';
/* rosto parado nos tamanhos pequenos: o rosto vivo mede a tela a cada foto */
const rosto=(a,z)=>face(a,z).replace(/<\/?iagente-vivo[^>]*>/g,'');
const PER={hoje:[1,'Hoje','hoje'],'7d':[7,'7 dias','nos últimos 7 dias'],'30d':[30,'30 dias','nos últimos 30 dias']};
/* dia e mês pelo mesmo relógio que conta as conversas, para o dia da semana nunca desencontrar da data */
const dm=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
const SEMD=['dom','seg','ter','qua','qui','sex','sáb'];

/* ---------- blocos: nome, uma linha do que mede, área, largura (de 12), desenho ---------- */
const LIB={
 resumo:['Resumo','Uma frase com o que aconteceu e o próximo passo.','Escritório',12,'text'],
 caminho:['Caminho do cliente','Da conversa ao pedido fechado, com quanto passa em cada etapa.','Escritório',12,'route'],
 tarefas:['Esperam você','Tarefas e clientes que dependem de uma resposta sua.','Escritório',4,'hand'],
 conv:['Conversas por dia','Quantas conversas os IAgentes tiveram e como terminaram.','Atendimento',8,'messages-square'],
 res:['Resolvidas sem ajuda','Conversas que terminaram sem passar para a equipe.','Atendimento',4,'circle-check'],
 primeira:['Primeira resposta','Quanto o cliente espera até alguém responder.','Atendimento',4,'timer'],
 canal:['Conversas por canal','WhatsApp, chat do site, e-mail, Instagram e telefone.','Atendimento',4,'radio-tower'],
 equipe:['IAgentes lado a lado','Conversas, qualidade e vendas de cada um.','Atendimento',8,'bot'],
 venda:['Pedidos fechados','Quanto entrou por dia, em reais.','Vendas',8,'banknote'],
 fechar:['Para fechar agora','Os maiores negócios com próxima ação para esta semana.','Vendas',4,'target'],
 funil:['Onde está o dinheiro','Valor em aberto em cada etapa do CRM.','Vendas',12,'kanban'],
 leads:['Leads novos','Quem entrou no CRM em cada dia.','Vendas',4,'user-plus'],
 origem:['De onde vêm os pedidos','Origem de quem fechou.','Vendas',4,'map-pin'],
 quem:['Quem vendeu','Pedidos fechados por IAgente.','Vendas',4,'handshake'],
 motivo:['Por que não fechou','Os motivos anotados no CRM.','Vendas',4,'circle-x'],
 nota:['Nota de qualidade','Média das conversas avaliadas, por IAgente.','IAgentes',4,'star'],
 creditos:['Créditos usados por IAgente','Quem mais usa os créditos do mês.','IAgentes',4,'zap'],
 receita:['Receita do mês','Precisa da integração com o financeiro.','Negócio',4,'plug']
};
const PRONTA={geral:{n:'Visão geral',per:'7d',b:['resumo','caminho','conv','tarefas','canal','primeira','nota']},
 vendas:{n:'Vendas',per:'30d',b:['resumo','venda','fechar','funil','origem','quem','motivo']},
 atendimento:{n:'Atendimento',per:'7d',b:['resumo','conv','res','equipe','primeira','canal','nota','creditos']}};
const nova=id=>({id,n:PRONTA[id].n,per:PRONTA[id].per,ag:'',b:[...PRONTA[id].b]});
function seedP(){return {v:2,cur:'geral',now:{},table:{},boards:Object.keys(PRONTA).map(nova)}}
const S=()=>{const s=store('painel',seedP);
 /* quem já tinha painéis próprios continua com eles; só os prontos ganham o desenho novo */
 if(s.v!==2){const seus=(s.boards||[]).filter(b=>!PRONTA[b.id]).map(b=>({per:'7d',ag:'',...b}));Object.assign(s,seedP());s.boards.push(...seus)}return s};
const board=id=>S().boards.find(b=>b.id===id);
const agora=b=>{const s=S();return s.now[b.id]||(s.now[b.id]={per:b.per,ag:b.ag&&AG(b.ag)?b.ag:''})};
const mudou=b=>{const n=agora(b);return n.per!==b.per||n.ag!==(b.ag||'')};
const crm=()=>window.CRMX?CRMX.leads():[];
const aberto=l=>l.stage!=='fechado'&&l.stage!=='perdido';
const mv=l=>l.fx||l.mv||(l.tl&&l.tl[0]?l.tl[0].ts:l.created);

/* ---------- peças ---------- */
const vazio=(t,b='')=>`<div class="pnl-vz"><p>${t}</p>${b}</div>`;
/* comparação com o período anterior: em palavras, com seta e cor só quando muda de verdade */
function delta(v,a,{bom=1,un='%',per}={}){if(a==null||v==null||(un==='%'&&!a))return '';const d=un==='%'?Math.round((v/a-1)*100):Math.round((v-a)*10)/10;
 if(!d)return `<span class="pnl-dl">igual ao período anterior</span>`;const up=d>0,ok=(up?1:-1)*bom>0,x=un==='%'&&d>=200?`${(v/a).toLocaleString('pt-BR',{maximumFractionDigits:1})} vezes`:`${nfmt(Math.abs(d))}${un}`;
 const tx=un==='%'&&d>=200?`${x} o período anterior`:un===' s'?`${x} ${up?'mais lento':'mais rápido'}`:`${x} ${up?'a mais':'a menos'}`;
 return `<span class="pnl-dl ${ok?'up':'dn'}" ${per?`data-tip="Comparado com ${per}"`:''}>${ic(up?'trending-up':'trending-down','s')}${tx}</span>`}
const antes=n=>n===1?'a média dos 7 dias anteriores':`os ${n} dias anteriores`;
const teto=m=>{const p=Math.pow(10,Math.floor(Math.log10(m||1)));for(const k of [1,1.5,2,3,4,5,6,8,10])if(k*p>=m)return k*p;return m};
/* colunas por dia. cols: [[partes de baixo para cima], dica, rótulo]. Uma leitura por foco: setas andam de um dia para o outro */
function colunas(k,cols,cls,fmt,rot,hoje){const tot=cols.map(c=>c[0].reduce((a,b)=>a+b,0)),m=teto(Math.max(...tot,1)),pico=tot.indexOf(Math.max(...tot)),n=cols.length,cada=n>14?5:1;
 return `<div class="pnl-ch" tabindex="0" role="group" aria-roledescription="gráfico" aria-label="${esc(rot)}. Use as setas para ler dia a dia"><div class="pnl-gr" aria-hidden="true">${[1,.5].map(f=>`<span style="bottom:${f*100}%"><em class="num">${fmt(m*f)}</em></span>`).join('')}</div>
 <div class="pnl-cs" style="--n:${n}">${cols.map(([ps,tip,lb],i)=>`<div class="pnl-c${i===n-1?' hj':''}" data-pt="${esc(tip)}">${tot[i]&&i===pico&&n>7?`<b class="pnl-pk num" style="bottom:${tot[i]/m*100}%">${fmt(tot[i])}</b>`:n<=7&&tot[i]?`<b class="pnl-pk num" style="bottom:${tot[i]/m*100}%">${fmt(tot[i])}</b>`:''}<div class="pnl-st" data-g="${k}:${n-1-i}" style="height:${tot[i]/m*100}%">${ps.map((v,j)=>v?`<i class="${cls[j]}" style="flex:${v}"></i>`:'').reverse().join('')}</div></div>`).join('')}</div>
 <div class="pnl-xl" style="--n:${n}" aria-hidden="true">${cols.map((c,i)=>`<span class="${i===n-1?'hj':''}">${(n-1-i)%cada===0?(i===n-1?'hoje':c[2]):''}</span>`).join('')}</div></div>`}
const diaL=(i,n)=>{const d=plusDays(i-n+1);return [n<=7?SEMD[d.getDay()]+' '+d.getDate():dm(d),`${SEMD[d.getDay()]}, ${dm(d)}`]};
/* linhas com barra: nome à esquerda, valor à direita, barra fina embaixo. linhas: [ícone, nome, valor, texto do valor, cor, atributos do link] */
/* todo: quando o número é parte de um total (ou de uma nota), a barra cheia é o total, não o maior da lista */
function barras(k,L,rot,todo){const m=todo||Math.max(...L.map(l=>l[2]),1);return `<ul class="pnl-hb" aria-label="${esc(rot)}">${L.map(([im,nm,v,tx,cor,at,sub])=>{const T=at?'button':'div';return `<li><${T} class="pnl-hr" ${at||''}><span class="im">${im}</span><span class="nm">${esc(nm)}${sub?`<small>${sub}</small>`:''}</span><b class="num">${tx}</b><span class="tr"><i data-g="${k}:${esc(nm)}:w" style="width:${Math.max(v?2:0,v/m*100)}%;${cor?`background:${cor}`:''}"></i></span></${T}></li>`}).join('')}</ul>`}
const tabela=(h,L)=>`<div class="pnl-tw"><table class="tbl"><thead><tr>${h.map((x,i)=>`<th${i?' class="r"':''}>${x}</th>`).join('')}</tr></thead><tbody>${L.map(r=>`<tr>${r.map((x,i)=>`<td${i?' class="r num"':''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const N=(k,v,f)=>`<span class="num" data-n="${k}" data-v="${v}" data-f="${f}">${FMT[f](v)}</span>`;
const FMT={n:v=>nfmt(Math.round(v)),rs,pct:v=>Math.round(v)+'%',s:v=>Math.round(v)+' s'};

/* ---------- o que cada bloco mostra. x = {n dias, ag, b visão, id} ---------- */
const conv=(x,de=0)=>HN.conversas({dias:x.n,de,ag:x.ag||undefined});
const ven=(x,de=0)=>HN.vendas({dias:x.n,de,ag:x.ag||undefined});
/* antes: hoje se compara com a média da semana anterior, não com um dia só */
const convA=x=>x.n===1?(c=>({n:c.n/7,pct:c.pct,resp:c.resp}))(HN.conversas({dias:7,de:1,ag:x.ag||undefined})):conv(x,x.n);
const venA=x=>x.n===1?HN.vendas({dias:7,de:1,ag:x.ag||undefined}).v/7:x.ag&&x.n===30?null:ven(x,x.n).v;
const nome=x=>x.ag?AG(x.ag).name:'';
const ver=(o,cls,t)=>`<button class="${cls}" data-act="crm-ver" ${Object.entries(o).filter(e=>e[1]).map(([k,v])=>`data-${k}="${v}"`).join(' ')}>${t}</button>`;
/* o próximo passo: um só, o que mais pesa agora */
function passo(x){const L=crm().filter(l=>aberto(l)&&(!x.ag||l.ag===x.ag)),pipe=x.ag||'all';
 const sr=L.filter(l=>l.stage==='proposta'&&Date.now()-mv(l)>7*HN.D),at=L.filter(l=>l.nd&&HN.off(l.nd)>0),hj=L.filter(l=>l.nd&&HN.off(l.nd)===0),T=window.PV?PV.count():window.hoTaskNeed?hoTaskNeed():0;
 if(x.b.id==='atendimento'){const o=O().agents.filter(a=>!x.ag||a.id===x.ag).map(a=>[a,HN.semana(a)]).filter(q=>q[1].conv).sort((p,q)=>O().agents.length>8?q[1].pass-p[1].pass:p[1].res-q[1].res)[0];
  if(o&&o[1].res<80)return [`<b>${esc(o[0].name)}</b> passou <b class="num">${o[1].pass}</b> ${pl(o[1].pass,'conversa','conversas')} para a equipe na semana. Ensinar o que faltou é o que mais ajuda agora.`,`<a class="btn p" href="#agente-${o[0].id}">Abrir ${artG(o[0])} ${esc(o[0].name)}</a>`]}
 if(sr.length>4)return [`<b class="num">${sr.length} propostas</b> estão sem resposta há mais de 7 dias. São <b class="num">${rs(sr.reduce((a,l)=>a+l.v,0))}</b> esperando um retorno.`,ver({pipe,vw:pipe==='all'||pipe==='rita'?'semresp':'',stg:pipe==='all'||pipe==='rita'?'':'proposta'},'btn p','Ver as propostas')];
 if(at.length)return [`<b class="num">${at.length}</b> ${pl(at.length,'cliente espera','clientes esperam')} um retorno que já passou da data.`,ver({pipe,vw:'hoje'},'btn p','Ver no CRM')];
 if(hj.length)return [`<b class="num">${hj.length}</b> ${pl(hj.length,'cliente está combinado','clientes estão combinados')} para hoje.`,ver({pipe,vw:'hoje'},'btn p','Ver no CRM')];
 if(T&&!x.ag)return [`<b class="num">${T}</b> ${pl(T,'tarefa espera','tarefas esperam')} uma resposta sua.`,`<a class="btn p" href="#tarefas">Abrir as tarefas</a>`];
 return ['Nada atrasado por aqui.','']}
const linhaEq=({a,c,v,q,s},m)=>`<a role="row" class="l" href="#agente-${a.id}"><span role="cell" class="q">${rosto(a,32)}<span><b>${esc(a.name)}</b><small>${a.status==='pausado'?'Em pausa':esc(a.role)}</small></span></span><span role="cell" class="cv"><span class="tr"><i data-g="eq:${a.id}:w" style="width:${c.n/m*100}%"></i></span><b class="num">${nfmt(c.n)}</b></span><span role="cell" class="r num" data-l="Sem ajuda">${c.pct==null?'<em>sem dado</em>':c.pct+'%'}</span><span role="cell" class="r num" data-l="Resposta">${c.n?s+' s':'<em>sem dado</em>'}</span><span role="cell" class="r num" data-l="Nota">${q?q.v.toLocaleString('pt-BR',{minimumFractionDigits:1}):'<em>sem nota</em>'}</span><span role="cell" class="r num" data-l="Vendas">${v?rs(v):'<em>nenhuma</em>'}</span></a>`;
/* IAgentes lado a lado com muitos: dez por página, por time, com busca, e o título da coluna põe em ordem */
const EQC=[['conv','Conversas',l=>l.c.n],['res','Sem ajuda',l=>l.c.pct,'r'],['resp','Resposta',l=>l.c.n?-l.s:null,'r'],['nota','Nota',l=>l.q&&l.q.v,'r'],['ven','Vendas',l=>l.v||null,'r']];
let eqM=null;
function equipe2(x){const s=GT.S('pne'),k=[O().id,x.n,GT.S('pne').t,O().agents.length].join('|'),A0=O().agents.filter(a=>a.status!=='rascunho'),T=GT.doTime(A0,s.t);
 const tudo=T.map(a=>{const c=HN.conversas({dias:x.n,ag:a.id});return {a,c,v:HN.vendas({dias:x.n,ag:a.id}).v,q:HN.nota(a),s:HN.perfil(a).s}}),co=EQC.find(c=>c[0]===s.o)||EQC[0],inv=s.inv?-1:1,G=new Set(GT.acha(T,s.q).map(a=>a.id)),L=tudo.filter(l=>G.has(l.a.id)).sort((p,q)=>{const a=co[2](p),b=co[2](q);return a==null?b==null?0:1:b==null?-1:(b-a)*inv}),m=Math.max(...tudo.map(l=>l.c.n),1),p=GT.pagina('pne',L);
 return {b:`<div class="gt-br">${GT.busca('pne','Buscar IAgente')}${GT.btTime('pne')}</div>${L.length?`<div class="pnl-eq e2" role="table" aria-label="IAgentes lado a lado"><div class="h" role="row"><span role="columnheader">IAgente</span>${EQC.map(([k,n,,r])=>{const on=co[0]===k;return `<span role="columnheader" class="${r||''}" aria-sort="${on?(s.inv?'ascending':'descending'):'none'}"><button type="button" data-gtf="eq-${k}" data-act="pn-eqo" data-v="${k}" aria-label="Ordenar por ${n}">${n}${on?ic(s.inv?'arrow-up':'arrow-down','s'):''}</button></span>`}).join('')}</div><div style="padding-bottom:calc(${p.falta}*59px)">${p.L.map(l=>linhaEq(l,m)).join('')}</div></div>${p.h}`:`<div class="gt-vz"><p>${s.q?`Ninguém com “${esc(s.q)}”.`:'Nenhum IAgente ativo neste time.'}</p><button type="button" class="btn s sm" data-act="gt-limpa" data-k="pne">Ver todos</button></div>`}`}}
/* barras por IAgente com muitos: as que contam e uma linha com o resto */
const corta=(L,n,resto)=>window.GT&&GT.muda(L.length)?{L:L.slice(0,n),f:L.length>n?`<p class="pnl-rs">${resto(L.slice(n))}</p>`:''}:{L,f:''};
const B={
 resumo(x){const c=conv(x),v=ven(x),q=PER[x.per][2],quem=x.ag?`${artG(AG(x.ag))} ${esc(nome(x))}`:'os IAgentes',cap=t=>t[0].toUpperCase()+t.slice(1),[t,b]=passo(x);let f;
  const rev=x.ag&&!c.n&&AG(x.ag).status==='pausado';
  /* em Vendas e Atendimento o número grande já está logo abaixo: a frase conta o que ele não mostra */
  const dia=i=>{const d=plusDays(i-x.n+1);return i===x.n-1?'hoje':`${['domingo','segunda','terça','quarta','quinta','sexta','sábado'][d.getDay()]}, ${dm(d)}`},max=L=>L.indexOf(Math.max(...L));
  if(x.b.id==='vendas'&&v.n){const T=O().agents.map(a=>[a,v.lista.filter(l=>l.ag===a.id).length]).sort((p,z)=>z[1]-p[1])[0],i=max(v.porDia),m=x.n>1?HN.vendas({dias:30,ag:x.ag||undefined}).n/30:0;
   f=x.n===1?`Hoje já ${pl(v.n,'fechou','fecharam')} <b>${N('rn',v.n,'n')} ${pl(v.n,'pedido','pedidos')}</b>${x.ag?` com ${quem}`:''}. O maior foi de <b>${rs(Math.max(...v.lista.map(l=>l.v)))}</b>.`:`O melhor dia foi <b>${dia(i)}</b>, com ${rs(v.porDia[i])}.${x.ag||!T||v.n<3?'':T[1]===v.n?` <b>${esc(T[0].name)}</b> fechou todos os pedidos.`:` <b>${esc(T[0].name)}</b> fechou <b>${T[1]} dos ${v.n}</b> pedidos.`}`}
  else if(x.b.id==='vendas')f=`Nenhum pedido fechado ${q}.`;
  else if(x.b.id==='atendimento'&&c.n){const R=O().agents.filter(a=>c.porAg[a.id]).sort((p,z)=>HN.perfil(p).s-HN.perfil(z).s)[0],i=max(c.porDia),k=Object.entries(c.porCanal).sort((p,z)=>z[1]-p[1])[0];
   f=x.n===1?`Hoje, ${quem} já ${x.ag?'atendeu':'atenderam'} <b>${N('rc',c.n,'n')} ${pl(c.n,'conversa','conversas')}</b>, a maior parte por <b>${HN.CANAIS[k[0]]}</b>.`:`O dia mais cheio foi <b>${dia(i)}</b>, com ${c.porDia[i]} conversas. ${x.ag?`A maior parte chegou por <b>${HN.CANAIS[k[0]]}</b>.`:`<b>${esc(R.name)}</b> é quem responde mais rápido, em <b>${HN.perfil(R).s} s</b>.`}`}
  else if(!c.n&&!v.n)f=rev?`${cap(artG(AG(x.ag)))} ${esc(nome(x))} está em pausa e não conversou ${q}.`:`Nenhuma conversa ${q}.`;
  else f=`${cap(q)}, ${quem} ${x.ag?'teve':'tiveram'} <b>${N('rc',c.n,'n')} ${pl(c.n,'conversa','conversas')}</b>${c.pct!=null?` e ${x.ag?'resolveu':'resolveram'} <b>${N('rp',c.pct,'pct')}</b> sem ajuda`:''}${v.n?`. Fecharam <b>${N('rv',v.v,'rs')}</b> em pedidos`:''}.`.replace('Fecharam',x.ag?'Fechou':'Fecharam');
  return {b:`<p class="pnl-fr">${f}</p><div class="pnl-np"><p>${t}</p>${b}</div>`}},

 caminho(x){const c=HN.caminho({dias:x.n,ag:x.ag||undefined});if(!c.conv&&!c.leads&&!c.prop)return {b:vazio('O caminho aparece com a primeira conversa.')};
  const et=[['Conversas',c.conv,'','conv'],['Leads novos',c.leads,'viram lead','leads'],['Propostas',c.prop,'recebem proposta','prop'],['Pedidos fechados',c.fech,'fecham','fech']],m=Math.max(...et.map(e=>e[1]),1),H=150,W=1000,h=et.map(e=>e[1]?Math.max(5,e[1]/m*H):0),cx=i=>i*W/4,mid=H/2+4,w4=W/4;
  /* a faixa tem a altura do número em cada etapa e desce até a seguinte: dá para ver onde estreita */
  const seg=i=>{const a=h[i],b=i<3?h[i+1]:h[i],x0=cx(i)-(i?.6:0),x1=cx(i)+w4*.62,x2=cx(i)+w4;return `<path class="s${i}" d="M${x0},${mid-a/2} L${x1},${mid-a/2} C${(x1+x2)/2},${mid-a/2} ${(x1+x2)/2},${mid-b/2} ${x2},${mid-b/2} L${x2},${mid+b/2} C${(x1+x2)/2},${mid+b/2} ${(x1+x2)/2},${mid+a/2} ${x1},${mid+a/2} L${x0},${mid+a/2} Z"/>`};
  const pp=x.ag||'all',lk=(k,s)=>k==='conv'?`<a class="pnl-et" href="#conversas">${s}</a>`:`<button class="pnl-et" data-act="crm-ver" data-pipe="${pp}" ${k==='prop'?'data-stg="proposta"':k==='fech'?'data-stg="fechado"':''}>${s}</button>`;
  return {b:`<div class="pnl-cam"><div class="pnl-ets">${et.map(([n,v,t,k],i)=>lk(k,`<span class="k">${n}</span><b>${N('c'+k,v,'n')}</b><span class="r">${i&&et[i-1][1]?`<em class="num">${Math.min(100,Math.round(v/et[i-1][1]*100))}%</em> ${t}`:k==='conv'?PER[x.per][2].replace('nos ',''):'&nbsp;'}</span>`)).join('')}</div>
  <svg class="pnl-rio" viewBox="0 0 ${W} ${H+8}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pvrio" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0"><stop class="g0" offset="0"/><stop class="g1" offset=".34"/><stop class="g2" offset=".8"/></linearGradient></defs>${[0,1,2,3].map(seg).join('')}</svg></div>`,
   t:()=>tabela(['Etapa','Quantos'],et.map(e=>[e[0],nfmt(e[1])]))}},

 conv(x){const c=conv(x),n=Math.max(7,x.n),d=n===x.n?c:HN.conversas({dias:n,ag:x.ag||undefined});if(!d.n)return {b:vazio('Sem conversas neste período.',x.ag?'':`<a class="btn s sm" href="#conversas-canais">Ver os canais</a>`)};
  const cols=d.dia.map(([s,e,z],i)=>[[s,e,z],`${diaL(i,n)[1]}|${nfmt(s+e+z)} conversas|${s} sem ajuda, ${e} com a equipe${z?`, ${z} sem resposta do cliente`:''}`,diaL(i,n)[0]]);
  return {h:`<b class="pnl-big">${N('cv',c.n,'n')}</b>${delta(c.n,convA(x).n,{per:antes(x.n)})}`,b:colunas('cv',cols,['a','b','c'],v=>nfmt(Math.round(v)),'Conversas por dia'),leg:`<span><i class="a"></i>Sem ajuda</span><span><i class="b"></i>Com a equipe</span><span><i class="c"></i>O cliente parou</span>`,
   t:()=>tabela(['Dia','Sem ajuda','Com a equipe','O cliente parou','Total'],d.dia.map((r,i)=>[diaL(i,n)[1],...r,r[0]+r[1]+r[2]]).reverse())}},

 res(x){const c=conv(x);if(!c.n)return {b:vazio('Aparece depois da primeira conversa.')};const z=c.n-c.sem-c.eq,a=convA(x);
  const P=[['a','Sem ajuda',c.sem],['b','Com a equipe',c.eq],['c','O cliente parou',z]];
  return {h:`<b class="pnl-big">${N('rs',c.pct,'pct')}</b>${delta(c.pct,a.pct,{un:c.pct-a.pct===1||c.pct-a.pct===-1?' ponto':' pontos',per:antes(x.n)})}`,b:`<div class="pnl-pt">${P.map(([k,,v])=>v?`<i class="${k}" data-g="rs:${k}:w" style="flex:${v}"></i>`:'').join('')}</div><dl class="pnl-kv">${P.map(([k,n,v])=>`<div><dt><i class="${k}"></i>${n}</dt><dd class="num">${nfmt(v)}</dd></div>`).join('')}</dl>`}},

 primeira(x){const c=conv(x);if(!c.n)return {b:vazio('Aparece depois da primeira conversa.')};const L=O().agents.filter(a=>c.porAg[a.id]).map(a=>[a,HN.perfil(a).s]).sort((p,q)=>p[1]-q[1]),m=Math.max(60,...L.map(l=>l[1]));
  if(window.GT&&GT.muda(L.length)){const [a,b]=[L[0],L[L.length-1]],W=Math.max(240,innerWidth<768?innerWidth-72:(Math.min(innerWidth-120,1240)-56)/3),q=([x,s],r)=>`<a class="pnl-ex" href="#agente-${x.id}">${rosto(x,30)}<span class="tx"><b>${esc(x.name)}</b><small>${r}</small></span><b class="num">${s} s</b></a>`;
   return {h:`<b class="pnl-big">${N('pr',c.resp,'s')}</b><span class="pnl-dl">em média</span>`,b:`<div class="pnl-pp">${GT.pontos(L.map(([a,s])=>({a,v:s})),{lo:0,hi:m,passo:2,corte:-1,W,fmt:v=>v+' segundos',alto:90,act:'pn-ir'})}<div class="ln"></div><div class="x num" aria-hidden="true"><span>0 s</span><span>${m/2} s</span><span>${m} s</span></div></div>${q(a,'Mais rápido')}${q(b,'Mais demorado')}`,t:()=>tabela(['IAgente','Primeira resposta'],L.map(([a,s])=>[esc(a.name),s+' s']))}}
  return {h:`<b class="pnl-big">${N('pr',c.resp,'s')}</b><span class="pnl-dl">em média</span>`,b:`<div class="pnl-rg"><div class="tr">${L.map(([a,s])=>`<a href="#agente-${a.id}" style="left:${s/m*100}%" data-pt="${esc(a.name)}|${s} segundos até a primeira resposta" aria-label="${esc(a.name)}, ${s} segundos">${rosto(a,30)}</a>`).join('')}</div><div class="x num" aria-hidden="true"><span>0 s</span><span>${m/2} s</span><span>${m} s</span></div></div>`,
   t:()=>tabela(['IAgente','Primeira resposta'],L.map(([a,s])=>[esc(a.name),s+' s']))}},

 canal(x){const c=conv(x),L=Object.entries(c.porCanal).sort((a,b)=>b[1]-a[1]);if(!L.length)return {b:vazio('Sem conversas neste período.')};
  return {b:barras('ca',L.map(([k,v])=>[brand(k,24),HN.CANAIS[k],v,`${nfmt(v)}<small>${Math.round(v/c.n*100)}%</small>`]),'Conversas por canal',c.n),t:()=>tabela(['Canal','Conversas'],L.map(([k,v])=>[HN.CANAIS[k],nfmt(v)]))}},

 tarefas(x){const s=store('tasks',()=>({list:[]})),T=(s.list||[]).filter(t=>t.c==='voce'),pv=window.PV&&PV.count,n=pv?PV.count():window.hoTaskNeed?hoTaskNeed():T.length;if(!n)return {b:vazio('Nada espera você agora.')};
  return {h:`<b class="pnl-big">${N('ta',n,'n')}</b>`,b:`<ul class="pnl-li">${(pv&&PV.items?PV.items().map(q=>({h:q.src==='task'?'tarefa-'+q.ref:'pra-voce',a:q.a,t:q.s||q.q})):T.map(t=>({h:'tarefa-'+t.id,a:t.who&&t.who.t==='a'?AG(t.who.id):null,t:t.t}))).slice(0,n>5?4:5).map(q=>`<li><a href="#${q.h}">${q.a?rosto(q.a,26):`<span class="im">${ic('list-checks','s')}</span>`}<span class="tx">${esc(q.t)}</span>${ic('chevron-right','s')}</a></li>`).join('')}</ul>`,f:n>5?`<a class="pnl-md" href="#${pv?'pra-voce':'tarefas'}">Ver as ${n}</a>`:''}},

 equipe(x){const mt=window.GT&&!x.ag&&GT.cheio(O().agents.length);if(mt)return equipe2(x);const L=O().agents.filter(a=>a.status!=='rascunho'&&(!x.ag||a.id===x.ag)).map(a=>{const c=HN.conversas({dias:x.n,ag:a.id});return {a,c,v:HN.vendas({dias:x.n,ag:a.id}).v,q:HN.nota(a),s:HN.perfil(a).s}}).sort((p,q)=>q.c.n-p.c.n),m=Math.max(...L.map(l=>l.c.n),1);if(!L.length)return {b:vazio('Os IAgentes ativos aparecem aqui.',`<a class="btn s sm" href="#inicio">Ver o time</a>`)};
  return {b:`<div class="pnl-eq" role="table" aria-label="IAgentes lado a lado"><div class="h" role="row"><span role="columnheader">IAgente</span><span role="columnheader">Conversas</span><span role="columnheader" class="r">Sem ajuda</span><span role="columnheader" class="r">Resposta</span><span role="columnheader" class="r">Nota</span><span role="columnheader" class="r">Vendas</span></div>${L.map(l=>linhaEq(l,m)).join('')}</div>`}},

 venda(x){const v=ven(x),n=Math.max(7,x.n),d=n===x.n?v:HN.vendas({dias:n,ag:x.ag||undefined});if(!d.n)return {h:`<b class="pnl-big xl">${N('ve',v.v,'rs')}</b>`,b:vazio(`Nenhum pedido fechado ${PER[x.per][2]}.`,ver({pipe:x.ag||'all',stg:'proposta'},'btn s sm','Ver as propostas'))};
  const cols=d.porDia.map((q,i)=>[[q],`${diaL(i,n)[1]}|${rs(q)}|${d.nDia[i]?`${d.nDia[i]} ${pl(d.nDia[i],'pedido','pedidos')}`:'nenhum pedido'}`,diaL(i,n)[0]]),k=q=>q>=1000?'R$\u00a0'+(Math.round(q/100)/10).toLocaleString('pt-BR')+' mil':'R$\u00a0'+Math.round(q);
  return {h:`<b class="pnl-big xl">${N('ve',v.v,'rs')}</b><span class="pnl-dl">${v.n} ${pl(v.n,'pedido','pedidos')}</span>${delta(v.v,venA(x),{per:antes(x.n)})}`,b:colunas('ve',cols,['v'],k,'Pedidos fechados por dia, em reais'),
   t:()=>tabela(['Dia','Pedidos','Valor'],d.porDia.map((q,i)=>[diaL(i,n)[1],d.nDia[i],rs(q)]).reverse())}},

 fechar(x){const L=crm().filter(l=>(l.stage==='proposta'||l.stage==='conversa')&&(!x.ag||l.ag===x.ag)&&l.nd&&HN.off(l.nd)>-8).sort((a,b)=>b.v-a.v);if(!L.length)return {b:vazio('Nenhum negócio com data para esta semana.',ver({pipe:x.ag||'all'},'btn s sm','Abrir o CRM'))};
  return {b:`<ul class="pnl-li">${L.slice(0,5).map(l=>{const o=HN.off(l.nd);return `<li><a class="ld" href="#lead-${l.id}"><span class="tx"><b>${esc(l.n)}</b><small class="${o>0?'late':''}">${o>0?`Atrasado ${o===1?'1 dia':`${o} dias`}`:o===0?'Hoje':o===-1?'Amanhã':dm(new Date(l.nd))} · ${esc(l.next||'Falar com o cliente')}</small></span><b class="num">${rs(l.v)}</b></a></li>`}).join('')}</ul>`,f:L.length>5?ver({pipe:x.ag||'all',vw:'tudo'},'pnl-md','Ver todos no CRM'):''}},

 funil(x){const L=crm().filter(l=>aberto(l)&&(!x.ag||l.ag===x.ag)),tot=L.reduce((a,l)=>a+l.v,0);if(!L.length)return {b:vazio('Nada em aberto no CRM.',ver({pipe:x.ag||'all'},'btn s sm','Abrir o CRM'))};
  const E=['novo','conversa','proposta'].map(k=>{const q=L.filter(l=>l.stage===k);return {k,n:q.length,v:q.reduce((a,l)=>a+l.v,0),at:q.filter(l=>l.nd&&HN.off(l.nd)>0).length}});
  return {h:`<b class="pnl-big">${N('fu',tot,'rs')}</b><span class="pnl-dl">em aberto</span>`,b:`<div class="pnl-fu">${E.map(e=>`<button class="pnl-fs" data-act="crm-ver" data-pipe="${x.ag||'all'}" data-stg="${e.k}" style="flex-grow:${Math.max(e.v,tot*.12)};--sc:${CRMX.cor(e.k)}"><i data-g="fu:${e.k}:w"></i><span class="k"><i class="${e.k==='proposta'?'':'n'}" aria-hidden="true"></i>${CRMX.etapas(e.k)}</span><b class="num">${rs(e.v)}</b><small><span>${e.n} ${pl(e.n,'cliente','clientes')}</span>${e.at?`<em>${e.at} ${pl(e.at,'atrasado','atrasados')}</em>`:''}</small></button>`).join('')}</div>`,
   t:()=>tabela(['Etapa','Clientes','Valor'],E.map(e=>[CRMX.etapas(e.k),e.n,rs(e.v)]))}},

 leads(x){const n=Math.max(7,x.n),L=HN.leads({dias:x.n,ag:x.ag||undefined}),D=HN.leads({dias:n,ag:x.ag||undefined});if(!D.length)return {b:vazio('Nenhum lead novo neste período.')};const pd=Array(n).fill(0);D.forEach(l=>pd[n-1-HN.off(l.created)]++);
  return {h:`<b class="pnl-big">${N('le',L.length,'n')}</b>`,b:colunas('le',pd.map((q,i)=>[[q],`${diaL(i,n)[1]}|${q} ${pl(q,'lead novo','leads novos')}`,n<=7?diaL(i,n)[0].split(' ')[0]:diaL(i,n)[0]]),['n'],v=>nfmt(Math.round(v)),'Leads novos por dia'),t:()=>tabela(['Dia','Leads'],pd.map((q,i)=>[diaL(i,n)[1],q]).reverse())}},

 origem(x){const v=ven(x),c={};v.lista.forEach(l=>{const o=c[l.src]=c[l.src]||[0,0];o[0]+=l.v;o[1]++});const L=Object.entries(c).sort((a,b)=>b[1][0]-a[1][0]);if(!L.length)return {b:vazio('Aparece com o primeiro pedido fechado.')};
  return {b:barras('or',L.map(([k,[q,n]])=>[CRMX.origemIc(k,24),CRMX.origem(k),q,rs(q),'',`data-act="crm-ver" data-pipe="${x.ag||'all'}" data-stg="fechado" data-src="${k}"`,`${n} ${pl(n,'pedido','pedidos')}`]),'Pedidos por origem'),t:()=>tabela(['Origem','Pedidos','Valor'],L.map(([k,[q,n]])=>[CRMX.origem(k),n,rs(q)]))}},

 quem(x){const L=O().agents.filter(a=>!x.ag||a.id===x.ag).map(a=>[a,HN.vendas({dias:x.n,ag:a.id})]).filter(q=>q[1].n).sort((a,b)=>b[1].v-a[1].v);if(!L.length)return {b:vazio('Aparece com o primeiro pedido fechado.')};
  const z=corta(L,6,R=>`Os outros ${R.length} fecharam ${rs(R.reduce((q,r)=>q+r[1].v,0))}`);return {b:barras('qu',z.L.map(([a,v])=>[rosto(a,28),a.name,v.v,rs(v.v),'',`data-act="crm-ver" data-pipe="${a.id}" data-stg="fechado"`,`${v.n} ${pl(v.n,'pedido','pedidos')}`]),'Pedidos por IAgente')+z.f,t:()=>tabela(['IAgente','Pedidos','Valor'],L.map(([a,v])=>[esc(a.name),v.n,rs(v.v)]))}},

 motivo(x){const L0=crm().filter(l=>l.stage==='perdido'&&HN.off(mv(l))<x.n&&(!x.ag||l.ag===x.ag)),c={};L0.forEach(l=>{if(l.lk)c[l.lk]=(c[l.lk]||0)+1});const L=Object.entries(c).sort((a,b)=>b[1]-a[1]);if(!L.length)return {b:vazio(L0.length?'Nenhum motivo anotado ainda.':'Ninguém desistiu neste período.')};
  return {b:barras('mo',L.map(([k,n])=>['',CRMX.motivos[k],n,nfmt(n),'',`data-act="crm-ver" data-pipe="${x.ag||'all'}" data-lk="${k}" data-stg="perdido"`]),'Motivos'),c:'sem-im',t:()=>tabela(['Motivo','Clientes'],L.map(([k,n])=>[CRMX.motivos[k],n]))}},

 nota(x){const L=O().agents.filter(a=>!x.ag||a.id===x.ag).map(a=>[a,HN.nota(a)]).filter(q=>q[1]).sort((a,b)=>b[1].v-a[1].v);if(!L.length)return {b:vazio('A nota aparece depois das primeiras conversas avaliadas.',`<a class="btn s sm" href="#qualidade">Abrir a Qualidade</a>`)};const mt=window.GT&&GT.muda(L.length),V=mt?L.filter(q=>q[0].status!=='pausado').slice(-5).reverse():L,g=x.ag?L[0][1]:HN.notaMedia(),f=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:1});
  return {h:`<b class="pnl-big num">${f(g.v)}</b><span class="pnl-dl">de 10, em ${nfmt(g.n)} conversas</span>`,b:(mt?'<p class="pnl-rs tp">As cinco menores</p>':'')+barras('no',V.map(([a,q])=>[rosto(a,28),a.name,q.v,`${f(q.v)}<small class="${q.delta>0?'up':'dn'}">${q.delta>0?'+':'−'}${f(Math.abs(q.delta))}</small>`]),'Nota por IAgente',10),f:`<a class="pnl-md" href="#qualidade">Ver a Qualidade</a>`,t:()=>tabela(['IAgente','Nota'],L.map(([a,q])=>[esc(a.name),f(q.v)]))}},

 creditos(x){const L=HN.creditos().filter(q=>!x.ag||q[0].id===x.ag);if(!O().credits.used||!L.length)return {b:vazio('Nenhum crédito usado neste mês.')};
  const z=corta(L,6,R=>`Os outros ${R.length} usaram ${nfmt(R.reduce((q,r)=>q+r[1],0))}`);return {h:`<b class="pnl-big">${N('cr',O().credits.used,'n')}</b><span class="pnl-dl">no mês, de ${nfmt(O().credits.limit)}</span>`,b:barras('cr',z.L.map(([a,v])=>[rosto(a,28),a.name,v,nfmt(v)]),'Créditos por IAgente')+z.f,f:z.f?'<a class="pnl-md" href="#config-faturamento">Ver Plano e créditos</a>':'',t:()=>tabela(['IAgente','Créditos'],L.map(([a,v])=>[esc(a.name),nfmt(v)]))}},

 receita(){return {b:vazio('Conecte o financeiro e este bloco mostra quanto entrou no mês, com notas e boletos.',`<a class="btn s sm" href="#config-integracoes">${ic('plug','s')}Conectar o financeiro</a>`)}}
};
function bloco(k,i,b){const L=LIB[k];if(!L)return '';const n=agora(b),x={n:PER[n.per][0],per:n.per,ag:n.ag,b},d=B[k](x),id=b.id+'|'+k,tb=S().table[id]&&d.t;
 return `<section class="pnl-b w${L[3]} k-${k} ${d.c||''}" aria-label="${esc(L[0])}">${k==='resumo'?'':`<header><h2>${esc(L[0])}</h2><span class="pnl-ac">${d.t?`<button class="iconbtn sm" data-act="pn-table" data-k="${id}" aria-pressed="${!!tb}" aria-label="${tb?'Ver como gráfico':'Ver como tabela'}: ${esc(L[0])}" data-tip="${tb?'Ver como gráfico':'Ver como tabela'}">${ic(tb?'chart-column':'table','s')}</button>`:''}${i<0?'':`<button class="iconbtn sm" data-act="pop" data-pop="pn-block" data-id="${i}" aria-haspopup="menu" aria-label="Ações do bloco ${esc(L[0])}">${ic('ellipsis','s')}</button>`}</span></header>`}
 ${d.h||d.leg?`<div class="hd">${d.h||''}${d.leg&&!tb?`<span class="leg" aria-hidden="true">${d.leg}</span>`:''}</div>`:''}<div class="bd">${tb?d.t():d.b}</div>${d.f&&!tb?`<footer>${d.f}</footer>`:''}${k==='resumo'&&i>=0?`<button class="iconbtn sm mn" data-act="pop" data-pop="pn-block" data-id="${i}" aria-haspopup="menu" aria-label="Ações do resumo">${ic('ellipsis','s')}</button>`:''}</section>`}

/* ---------- a página ---------- */
function page(id){const s=S(),b=board(id||s.cur)||(!id&&s.boards[0]);if(!b)return notFound();s.cur=b.id;const n=agora(b),o=O(),dirty=mudou(b),pro=!!PRONTA[b.id];
 const nada=!o.agents.length||(!HN.conversas({dias:60}).n&&!crm().length);
 const head=phx({k:'painel',tog:false,icon:'gauge',title:'Painel',acts:nada?'':`<button class="btn s" data-act="pn-add">${ic('plus','s')}Adicionar bloco</button><button class="iconbtn pnl-mais" data-act="pop" data-pop="pn-mais" aria-haspopup="menu" aria-expanded="${st.pop?.k==='pn-mais'}" aria-label="Mais ações do painel">${ic('ellipsis')}</button>`});
 if(nada)return head+`<div class="pnl-zero"><svg class="pnl-rio" viewBox="0 0 1000 158" preserveAspectRatio="none" aria-hidden="true"><path class="z" d="M0,4 L155,4 C200,4 205,50 250,50 L405,50 C450,50 455,64 500,64 L655,64 C700,64 705,72 750,72 L1000,72 L1000,86 L750,86 C705,86 700,94 655,94 L500,94 C455,94 450,108 405,108 L250,108 C205,108 200,154 155,154 L0,154 Z"/></svg><h2>Os números começam com a primeira conversa</h2><p>Assim que um IAgente atender alguém, você vê aqui quantos chegaram, quantos viraram cliente e quanto fecharam.</p><a class="btn p" href="${o.agents.length?'#conversas-canais':'#novo-iagente'}">${o.agents.length?'Ligar um canal':'Criar o primeiro IAgente'}</a></div>`;
 const tab=x=>{const on=x.id===b.id;return `<span class="crm-vw${on?' on':''}"><a class="crm-vt${on?' on':''}" href="#painel-${x.id}" ${on?'aria-current="page"':''}>${PRONTA[x.id]?'':ic('bookmark','s')}<span>${esc(x.n)}</span></a>${on&&!PRONTA[x.id]?`<button class="crm-vm" data-act="pop" data-pop="pn-vmenu" aria-haspopup="menu" aria-expanded="${st.pop?.k==='pn-vmenu'}" aria-label="Opções da visão ${esc(x.n)}">${ic('ellipsis','s')}</button>`:''}</span>`};
 const a=n.ag&&AG(n.ag);
 return head+`<div class="crm-bar pnl-bar phx-tools"><div class="crm-vrow"><nav class="crm-vtabs pnl-vtabs" aria-label="Visões do painel">${s.boards.map(tab).join('')}</nav><div class="crm-vact" aria-live="polite">${dirty?pro?`<button class="btn s sm" data-act="pn-newboard" data-c="1">${ic('bookmark','s')}Salvar visão</button>`:`<button class="btn s sm" data-act="pn-vsave" data-tip="Guarda o período e o IAgente em ${esc(b.n)}">Atualizar visão</button>`:`<button class="iconbtn" data-act="pn-newboard" aria-label="Nova visão" data-tip="Nova visão: guarda os blocos, o período e o IAgente">${ic('plus','s')}</button>`}</div></div>
 <button class="btn s pnl-ag" data-act="pop" data-pop="pn-ag" aria-haspopup="menu" aria-expanded="${st.pop?.k==='pn-ag'}" aria-label="IAgente: ${a?esc(a.name):'todos'}">${a?rosto(a,22):`<span class="pilha">${o.agents.slice(0,3).map(q=>rosto(q,22)).join('')}</span>`}<span>${a?esc(a.name):'Todos'}</span>${ic('chevron-down','s')}</button>
 <div class="seg" role="group" aria-label="Período">${Object.entries(PER).map(([k,[,lb]])=>`<button aria-pressed="${n.per===k}" data-act="pn-per" data-v="${k}">${lb}</button>`).join('')}</div></div>
 <div class="pnl-rola pnl-m" data-k="painel|${b.id}">${b.b.length?`<div class="pnl-g">${b.b.map((k,i)=>bloco(k,i,b)).join('')}</div>`:emptyState('layout-dashboard','Esta visão ainda não tem blocos','Escolha blocos prontos ou peça um à Iara.',`<button class="btn p" data-act="pn-add">${ic('plus','s')}Adicionar bloco</button>`)}</div>`}
PAGES.painel=()=>page();PAGES['painel-']=id=>page(id);
TITLES['painel-']=id=>'Painel › '+((board(id)||{}).n||'');

/* ---------- escolher blocos: a prévia é o bloco de verdade, com os números de agora ---------- */
DRAWERS['pn-gal']=d=>{const areas=[...new Set(Object.values(LIB).map(x=>x[2]))],sel=d.sel,b=board(S().cur);
 return {t:'Adicionar bloco',icon:'layout-grid',b:`${sel?`<div class="pnl-prev" aria-live="polite">${bloco(sel,-1,b)}</div>`:''}<div class="pnl-gal">${areas.map(a=>`<div><h3>${a}</h3>${Object.entries(LIB).filter(([,v])=>v[2]===a).map(([k,[n,desc,,,icn]])=>{const tem=b.b.includes(k);return `<button class="pnl-op" aria-pressed="${sel===k}" data-act="pn-pick" data-k="${k}" ${tem?'disabled':''}><span class="im">${ic(icn)}</span><span class="tx"><b>${n}</b><small>${tem?'Já está nesta visão':desc}</small></span>${ic(sel===k?'circle-check':'plus','s')}</button>`}).join('')}</div>`).join('')}</div>`,
 f:`<button class="btn g" data-act="closedrawer">Cancelar</button><button class="btn p" data-act="pn-addgo" ${sel?'':'disabled'}>${sel?'Adicionar':'Escolha um bloco'}</button>`}};
MODALS['pn-newboard']=m=>{const b=board(S().cur),n=agora(b),c=m.c,a=n.ag&&AG(n.ag);return {t:m.ren?'Mudar o nome':c?'Salvar esta visão':'Nova visão',b:`<div class="field"><label for="nb-n">Nome</label><input class="inp ${m.err?'bad':''}" id="nb-n" maxlength="40" value="${esc(m.n||'')}" placeholder="ex.: Reunião de segunda">${m.err?`<span class="err">${ic('circle-alert','s')}Dê um nome à visão.</span>`:''}</div>${m.ren?'':c?`<p class="small">Guarda os ${b.b.length} blocos de ${esc(b.n)}, ${PER[n.per][2].replace('nos últimos','os últimos')}${a?` e só ${artG(a)} ${esc(a.name)}`:''}.</p>`:`<div class="seg pnl-de" role="group" aria-label="Começar">${[['copia','Com os blocos de '+b.n],['vazia','Vazia']].map(([k,t])=>`<button type="button" aria-pressed="${(m.de||'copia')===k}" data-act="pn-de" data-v="${k}">${esc(t)}</button>`).join('')}</div>`}`,f:`<button class="btn g" data-act="closemodal">Cancelar</button><button class="btn p" data-act="pn-createboard">${m.ren?'Salvar':c?'Salvar visão':'Criar visão'}</button>`}};
POPS['pn-block']=p=>{const i=+p.id,b=board(S().cur);return `${i>0?`<button class="pi" data-act="pn-move" data-i="${i}" data-d="-1">${ic('arrow-up')}Subir</button>`:''}${i<b.b.length-1?`<button class="pi" data-act="pn-move" data-i="${i}" data-d="1">${ic('arrow-down')}Descer</button>`:''}<button class="pi" data-act="pn-askiara" data-i="${i}">${ic('sparkles')}Perguntar à Iara sobre isto</button><hr><button class="pi danger" data-act="pn-rm" data-i="${i}">${ic('trash-2')}Tirar desta visão</button>`};
POPS['pn-mais']=()=>{const b=board(S().cur),P=PRONTA[b.id];return `<button class="pi" data-act="pn-iara">${ic('sparkles')}Pedir um bloco à Iara</button><button class="pi" data-act="pn-export">${ic('download')}Baixar os números</button>${P&&P.b.join()!==b.b.join()?`<hr><button class="pi" data-act="pn-volta">${ic('undo-2')}Voltar aos blocos de antes</button>`:''}`};
POPS['pn-vmenu']=()=>{const b=board(S().cur);return `${mudou(b)?`<button class="pi" data-act="pn-vundo">${ic('undo-2')}Voltar como estava</button><button class="pi" data-act="pn-newboard" data-c="1">${ic('bookmark')}Salvar como nova visão</button><hr>`:''}<button class="pi" data-act="pn-ren">${ic('pencil')}Mudar o nome</button><button class="pi" data-act="pn-dup">${ic('copy')}Duplicar</button><hr><button class="pi danger" data-act="pn-del">${ic('trash-2')}Excluir ${esc(b.n)}</button>`};
POPS['pn-ag']=()=>{const n=agora(board(S().cur));if(window.GT&&GT.cheio(O().agents.length)){GT.QUEM.pn=()=>({act:'pn-agset',on:n.ag||'',L:O().agents.filter(a=>a.status!=='rascunho'),antes:[['','Todos','layers']]});return POPS['gt-quem']({...st.pop,id:'pn'})}return [['','Todos',''],...O().agents.filter(a=>a.status!=='rascunho').map(a=>[a.id,a.name,a.status==='pausado'?'Em pausa':a.role,a])].map(([id,t,s,a])=>`<button class="pi" role="menuitemradio" aria-checked="${n.ag===id}" data-act="pn-agset" data-v="${id}">${a?rosto(a,26):`<span class="crm-pall">${ic('layers','s')}</span>`}<span>${esc(t)}${s?`<span class="sub">${esc(s)}</span>`:''}</span>${n.ag===id?`<span class="ck">${ic('check','s')}</span>`:''}</button>`).join('')};

/* ---------- a troca se vê: barras e números saem do valor que estava na tela e vão para o novo ---------- */
const calmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function troca(f){const G={},V={};document.querySelectorAll('.pnl-g [data-g]').forEach(e=>{const r=e.getBoundingClientRect();G[e.dataset.g]=e.dataset.g.endsWith(':w')?r.width:r.height});document.querySelectorAll('.pnl-g [data-n]').forEach(e=>V[e.dataset.n]=+e.dataset.v);const n0=document.querySelectorAll('.pnl-cs .pnl-c').length;
 f();if(calmo())return;const E={duration:320,easing:'cubic-bezier(.3,.7,.1,1)'};
 document.querySelectorAll('.pnl-g [data-g]').forEach(e=>{const w=e.dataset.g.endsWith(':w'),r=e.getBoundingClientRect(),a=G[e.dataset.g],z=w?r.width:r.height;if(!z)return;if(a===undefined){e.animate([{opacity:0},{opacity:1}],{duration:260});return}if(Math.abs(a-z)<1)return;
  e.style.transformOrigin=w?'0 50%':'50% 100%';e.animate([{transform:`scale${w?'X':'Y'}(${a/z})`},{transform:'none'}],E)});
 document.querySelectorAll('.pnl-rio path,.pnl-c .pnl-pk,.pnl-xl').forEach(e=>e.animate([{opacity:.2},{opacity:1}],{duration:260}));
 document.querySelectorAll('.pnl-g [data-n]').forEach(e=>{const a=V[e.dataset.n],z=+e.dataset.v,F=FMT[e.dataset.f];if(a===undefined||a===z)return;/* começa a contar no primeiro quadro, anda sempre entre 0 e 1 e, se os quadros atrasarem, o valor certo entra sozinho */const fim=F(z);let c0=null,ok=0;const acaba=()=>{ok=1;if(e.isConnected)e.textContent=fim},p=t=>{if(ok||!e.isConnected)return;if(c0===null)c0=t;const q=Math.max(0,Math.min(1,(t-c0)/320));if(q>=1){acaba();return}e.textContent=F(a+(z-a)*(1-Math.pow(1-q,3)));requestAnimationFrame(p)};e.textContent=F(a);requestAnimationFrame(p);setTimeout(()=>{if(!ok)acaba()},600)})}
const cur=()=>board(S().cur);
Object.assign(A,{
 'pn-per'(el){const n=agora(cur());if(n.per===el.dataset.v)return;troca(()=>{n.per=el.dataset.v;render()})},
 'pn-ir'(el){go('agente-'+el.dataset.id)},
 'pn-eqo'(el){GT.desenha(()=>{const s=GT.S('pne'),v=el.dataset.v,at=s.o||'conv';s.inv=at===v?!s.inv:false;s.o=v;s.pg=0})},
 'pn-agset'(el){const n=agora(cur());st.pop=null;troca(()=>{n.ag=el.dataset.v;render()})},
 'pn-vsave'(){const b=cur(),n=agora(b),p={per:b.per,ag:b.ag};Object.assign(b,n);render();toast(`${b.n} atualizada`,()=>{Object.assign(b,p);render()})},
 'pn-vundo'(){const b=cur();st.pop=null;troca(()=>{delete S().now[b.id];render()})},
 'pn-table'(el){const t=S().table;t[el.dataset.k]=!t[el.dataset.k];render();document.querySelectorAll('.pnl-g .fx-in').forEach(e=>e.classList.remove('fx-in'))},
 'pn-add'(){st.pop=null;openDrawer({k:'pn-gal'})},
 'pn-pick'(el){st.drawer.sel=el.dataset.k;render()},
 'pn-addgo'(){const b=cur(),k=st.drawer.sel,rol=()=>[document.querySelector('.pnl-rola'),document.querySelector('.frame')].filter(Boolean),de=rol().map(e=>e.scrollTop);b.b.push(k);st.drawer=null;render();
  toast(`${LIB[k][0]} entrou em ${b.n}`,()=>{const i=b.b.lastIndexOf(k);if(i>=0)b.b.splice(i,1);render();requestAnimationFrame(()=>rol().forEach((e,i)=>e.scrollTop=de[i]))});
  /* espera a área que rola ser medida (rola.js) e leva só ela até o bloco novo, com o topo parado */
  const vai=()=>{const e=document.querySelector(`.pnl-b.k-${k}`);if(!e)return;const m=e.closest('.pnl-rola.fit')||e.closest('.frame');if(m){const r=e.getBoundingClientRect(),q=m.getBoundingClientRect();m.scrollTo({top:m.scrollTop+r.top-q.top-(q.height-Math.min(r.height,q.height-32))/2,behavior:calmo()?'auto':'smooth'})}e.classList.add('novo');setTimeout(()=>e.classList.remove('novo'),1600)};requestAnimationFrame(()=>requestAnimationFrame(vai))},
 'pn-move'(el){const b=cur(),i=+el.dataset.i,j=i+(+el.dataset.d),R={};document.querySelectorAll('.pnl-g .pnl-b').forEach((e,q)=>R[b.b[q]]=e.getBoundingClientRect());const vai=()=>{[b.b[i],b.b[j]]=[b.b[j],b.b[i]];st.pop=null;render();if(!calmo())document.querySelectorAll('.pnl-g .pnl-b').forEach((e,q)=>{const a=R[b.b[q]],z=e.getBoundingClientRect();if(a&&(a.top!==z.top||a.left!==z.left))e.animate([{transform:`translate(${a.left-z.left}px,${a.top-z.top}px)`},{transform:'none'}],{duration:300,easing:'cubic-bezier(.32,.72,0,1)'})})};vai();toast(`${LIB[b.b[j]][0]} mudou de lugar`,()=>{[b.b[i],b.b[j]]=[b.b[j],b.b[i]];render()})},
 'pn-rm'(el){const b=cur(),i=+el.dataset.i,k=b.b[i];b.b.splice(i,1);st.pop=null;render();toast(`${LIB[k][0]} saiu de ${b.n}`,()=>{b.b.splice(i,0,k);render()})},
 'pn-volta'(){const b=cur(),p=[...b.b];b.b=[...PRONTA[b.id].b];st.pop=null;render();toast(`${b.n} voltou aos blocos de antes`,()=>{b.b=p;render()})},
 'pn-askiara'(el){const k=cur().b[+el.dataset.i];st.pop=null;openIara(`O que explica "${LIB[k][0]}" ${PER[agora(cur()).per][2]}?`,{page:'Painel'})},
 'pn-iara'(){st.pop=null;openIara('Crie um bloco no painel que mostre ',{page:'Painel'})},
 /* baixa de verdade um .csv com os números que estão na tela */
 'pn-export'(){const b=cur(),n=agora(b),x={n:PER[n.per][0],per:n.per,ag:n.ag,b},t=document.createElement('div'),L=[[`Painel: ${b.n}`,PER[n.per][1],n.ag?AG(n.ag).name:'Todos os IAgentes']];b.b.forEach(k=>{const d=B[k](x);if(!d.t)return;t.innerHTML=d.t();L.push([],[LIB[k][0]]);t.querySelectorAll('tr').forEach(r=>L.push([...r.children].map(c=>c.textContent)))});
  const u=URL.createObjectURL(new Blob(['\ufeff'+L.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'})),l=Object.assign(document.createElement('a'),{href:u,download:`painel-${b.n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')}.csv`});st.pop=null;render();document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4e3);toast('Planilha baixada com os números desta visão')},
 'pn-newboard'(el){openModal({k:'pn-newboard',c:el&&el.dataset.c?1:0});focusSoon('#nb-n')},
 'pn-ren'(){const b=cur();st.pop=null;openModal({k:'pn-newboard',ren:b.id,n:b.n});focusSoon('#nb-n')},
 'pn-de'(el){st.modal.n=document.getElementById('nb-n').value;st.modal.de=el.dataset.v;render()},
 'pn-createboard'(){if(!st.modal)return;const m=st.modal,n=document.getElementById('nb-n').value.trim();if(!n){m.err=1;render();focusSoon('#nb-n');return}const s=S(),b=cur();
  if(m.ren){const q=b.n;b.n=n;st.modal=null;render();toast(`Agora se chama ${n}`,()=>{b.n=q;render()});return}
  const id='p'+Date.now().toString(36),w=agora(b);s.boards.push({id,n,per:w.per,ag:w.ag,b:m.c||(m.de||'copia')==='copia'?[...b.b]:[]});if(m.c)delete s.now[b.id];st.modal=null;const de=b.id;go('painel-'+id);toast(`Visão ${n} ${m.c?'salva':'criada'}`,()=>{s.boards=s.boards.filter(q=>q.id!==id);s.cur=de;go('painel-'+de);render()})},
 'pn-dup'(){const s=S(),b=cur(),id='p'+Date.now().toString(36);s.boards.push({...clone(b),id,n:`${b.n} (cópia)`});st.pop=null;go('painel-'+id);toast('Visão duplicada',()=>{s.boards=s.boards.filter(q=>q.id!==id);s.cur=b.id;go('painel-'+b.id);render()})},
 'pn-del'(){const s=S(),b=cur(),i=s.boards.indexOf(b);s.boards.splice(i,1);s.cur='geral';st.pop=null;go('painel-geral');toast(`${b.n} foi excluída`,()=>{s.boards.splice(i,0,b);s.cur=b.id;go('painel-'+b.id);render()})}
});
/* o aviso de nome vazio some assim que a pessoa escreve */
document.addEventListener('input',e=>{const m=st.modal;if(e.target.id!=='nb-n'||!m)return;m.n=e.target.value;if(m.err&&m.n.trim()){m.err=0;e.target.classList.remove('bad');e.target.parentNode.querySelector('.err')?.remove()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nb-n'){e.preventDefault();A['pn-createboard']()}});

/* ---------- dica dos gráficos: mouse, dedo e setas do teclado ---------- */
let tt=null;const dica=()=>tt&&document.contains(tt)?tt:(tt=Object.assign(document.createElement('div'),{className:'pm-tip pnl-tip'}),tt.setAttribute('role','status'),document.body.appendChild(tt),tt);
let on=null;const some=()=>{if(tt)tt.style.display='none';if(on){on.classList.remove('hv');on=null}};
function mostra(d){if(on===d)return;if(on)on.classList.remove('hv');on=d;d.classList.add('hv');const [a,b,c]=d.dataset.pt.split('|'),t=dica();t.innerHTML=`<span>${esc(a)}</span><b class="num">${esc(b)}</b>${c?`<span>${esc(c)}</span>`:''}`;t.style.display='flex';
 const s=d.querySelector('.pnl-st')||d,r=s.getBoundingClientRect(),q=d.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.max(8,Math.min(innerWidth-w-8,q.left+q.width/2-w/2))+'px';const y=r.top-h-10;t.style.top=(y<8?r.bottom+10:y)+'px'}
document.addEventListener('mouseover',e=>{const d=e.target.closest&&e.target.closest('.pnl-g [data-pt],.pnl-prev [data-pt]');d?mostra(d):on&&!e.target.closest?.('.pnl-ch')&&some()},{passive:true});
document.addEventListener('focusin',e=>{const d=e.target.closest&&e.target.closest('.pnl-g a[data-pt]');if(d)mostra(d);else if(on&&!e.target.closest('.pnl-ch'))some()});
document.addEventListener('focusout',e=>{if(e.target.classList&&e.target.classList.contains('pnl-ch'))some()});
document.addEventListener('keydown',e=>{const c=e.target.classList&&e.target.classList.contains('pnl-ch')&&e.target;if(!c)return;const L=[...c.querySelectorAll('.pnl-c')],i=L.indexOf(on),k=e.key;if(k==='Escape'){some();return}const j=k==='ArrowRight'?(i<0?0:Math.min(L.length-1,i+1)):k==='ArrowLeft'?(i<0?L.length-1:Math.max(0,i-1)):k==='Home'?0:k==='End'?L.length-1:-1;if(j<0)return;e.preventDefault();mostra(L[j])});
document.addEventListener('scroll',some,true);addEventListener('hashchange',some);
SEARCH.push(()=>S().boards.map(b=>['painel-'+b.id,`Painel ${b.n}`,'layout-dashboard','Painel']));
}
