/* v3.18 Qualidade › Painel técnico: as 13 abas do OS, cada uma com layout próprio e em palavras simples.
   O termo técnico aparece pequeno ao lado, para quem procura por ele. Dados fictícios. */
{
const {Q,agQ,n1}=window.QLX;
const css=document.createElement('style');css.textContent=`
.qt-tw{position:relative;margin-bottom:20px}.qt-tw .qt-tabs{margin-bottom:0}.qt-tw.more .qt-tabs{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 72px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 72px),transparent)}.qt-tw.less .qt-tabs{-webkit-mask-image:linear-gradient(90deg,transparent,#000 72px);mask-image:linear-gradient(90deg,transparent,#000 72px)}.qt-tw.more.less .qt-tabs{-webkit-mask-image:linear-gradient(90deg,transparent,#000 72px,#000 calc(100% - 72px),transparent);mask-image:linear-gradient(90deg,transparent,#000 72px,#000 calc(100% - 72px),transparent)}.qt-arr{position:absolute;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;display:none;place-items:center;background:var(--s2);border:1px solid var(--line2);color:var(--t1);cursor:pointer;z-index:2}.qt-arr.r{right:0}.qt-arr.l{left:0}.qt-tw.more .qt-arr.r,.qt-tw.less .qt-arr.l{display:grid}
.qt-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--line);margin-bottom:20px;scroll-snap-type:x proximity}
.qt-tabs::-webkit-scrollbar{display:none}
.qt-tabs a{flex:none;display:inline-flex;gap:7px;align-items:center;padding:10px 12px;font-size:14px;color:var(--t2);text-decoration:none;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;scroll-snap-align:start}
.qt-tabs a:hover{color:var(--t1)}
.qt-tabs a[aria-current]{color:var(--t1);border-color:var(--area-5)}
.qt-tabs a svg{width:15px;height:15px}
.qt-tabs a[aria-current] svg{color:var(--area-5)}
.qt-tabs .cnt{font-size:11.5px;padding:0 6px;border-radius:999px;background:var(--warn-soft);color:var(--warn-ink)}
.qt-term{font-size:12px;color:var(--t3);font-weight:400;margin-left:6px}
.qt-h{display:flex;align-items:flex-end;gap:14px;margin-bottom:16px;flex-wrap:wrap}
.qt-h>div{flex:1;min-width:240px}
.qt-h h2{font-size:18px;font-weight:600;letter-spacing:-.01em}
.qt-h p{color:var(--t2);font-size:14px;margin-top:3px}
.qt-p{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:18px 20px}
.qt-p .sec-title{margin:0 0 10px!important;font-size:15px}
.qt-g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}
.qt-g2{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:14px}
.qt-k{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px 18px;position:relative;overflow:hidden}
.qt-k .l{font-size:13px;color:var(--t2);display:flex;gap:7px;align-items:center}
.qt-k .l svg{color:var(--c,var(--t3));width:15px;height:15px}
.qt-k b{display:block;font-size:28px;font-weight:600;letter-spacing:-.02em;margin-top:6px;font-variant-numeric:tabular-nums}
.qt-k b i{font-style:normal;font-size:14px;color:var(--t3);font-weight:400}
.qt-k .s{font-size:12.5px;color:var(--t3);margin-top:2px}
.qt-k .up{color:var(--brand-ink)}.qt-k .dn{color:var(--danger-ink)}
.qt-list{display:flex;flex-direction:column}
.qt-li{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:14px}
.qt-li:last-child{border-bottom:0}
.qt-li .tx{flex:1;min-width:0}
.qt-li .tx b{display:block;font-weight:500}
.qt-li .tx span{font-size:12.5px;color:var(--t3)}
.qt-dot{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--s2);color:var(--t2)}
.qt-dot svg{width:15px;height:15px}
.qt-dot.ok{background:var(--brand-soft);color:var(--brand-ink)}.qt-dot.warn{background:var(--warn-soft);color:var(--warn-ink)}.qt-dot.bad{background:var(--danger-soft);color:var(--danger-ink)}
.qt-chart{width:100%;height:auto;display:block}
.qt-chart text{font-size:11px;fill:var(--t3);font-family:inherit}
.qt-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;color:var(--t2);margin-top:10px}
.qt-leg span{display:inline-flex;align-items:center;gap:6px}.qt-leg i{width:10px;height:3px;border-radius:2px;display:inline-block}
.qt-bars{display:flex;flex-direction:column;gap:12px}
.qt-bar{display:grid;grid-template-columns:110px minmax(0,1fr) 54px;gap:10px;align-items:center;font-size:13.5px}
.qt-bar .tr{height:10px;border-radius:999px;background:var(--s3);overflow:hidden}
.qt-bar .tr i{display:block;height:100%;border-radius:999px;background:var(--c,var(--area-5))}
.qt-bar .v{text-align:right;font-variant-numeric:tabular-nums;color:var(--t2)}
.qt-ring{display:flex;gap:20px;align-items:center}
.qt-ring svg{width:120px;height:120px;flex:none}
.qt-ring b{font-size:30px;font-weight:600}
.qt-log{font-variant-numeric:tabular-nums;font-size:13px;display:flex;flex-direction:column}
.qt-log div{display:grid;grid-template-columns:70px 92px 120px minmax(0,1fr);gap:10px;padding:9px 0;border-bottom:1px solid var(--line);align-items:baseline}
.qt-log div:last-child{border-bottom:0}
.qt-log .t{color:var(--t3)}
.qt-lv{font-size:12px;font-weight:500;display:inline-flex;gap:5px;align-items:center}
.qt-lv::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
.qt-lv.info{color:var(--t2)}.qt-lv.aviso{color:var(--warn-ink)}.qt-lv.erro{color:var(--danger-ink)}
.qt-sec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.qt-sc{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px 18px;display:flex;gap:14px;align-items:flex-start}
.qt-sc>div{flex:1;min-width:0}.qt-sc b{display:block;font-size:14.5px;font-weight:600}.qt-sc p{font-size:13.5px;color:var(--t2);margin-top:3px;line-height:1.45}
.qt-sc .n{margin-left:auto;font-size:22px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.qt-meet{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}
.qt-mt{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px 18px;display:flex;flex-direction:column;gap:10px}
.qt-mt .d{font-size:12.5px;color:var(--t3);display:flex;gap:6px;align-items:center}
.qt-mt b{font-size:15px}
.qt-mt ul{margin:0;padding-left:18px;font-size:13.5px;color:var(--t2);display:flex;flex-direction:column;gap:4px}
.qt-mt .who{display:flex;gap:-4px}
.qt-ds{display:flex;flex-direction:column;gap:12px}
.qt-dsr{display:grid;grid-template-columns:minmax(0,1fr) 220px auto;gap:16px;align-items:center;background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px 18px}
.qt-dsr b{display:block;font-size:15px}.qt-dsr span{font-size:12.5px;color:var(--t3)}
.qt-rep{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
.qt-tl{width:100%;border-collapse:collapse;font-size:14px}
.qt-tl th{font-weight:500;font-size:12.5px;color:var(--t3);text-align:left;padding:10px 12px;border-bottom:1px solid var(--line)}
.qt-tl td{padding:12px;border-bottom:1px solid var(--line);vertical-align:middle}
.qt-tl tr:last-child td{border-bottom:0}
.qt-tl .num{font-variant-numeric:tabular-nums}
.qt-pill{font-size:12px;font-weight:500;padding:2px 8px;border-radius:999px;white-space:nowrap}
.qt-pill.ok{background:var(--brand-soft);color:var(--brand-ink)}.qt-pill.warn{background:var(--warn-soft);color:var(--warn-ink)}.qt-pill.bad{background:var(--danger-soft);color:var(--danger-ink)}.qt-pill.neu{background:var(--s3);color:var(--t2)}
@media(max-width:1023px){.qt-g4{grid-template-columns:1fr 1fr}.qt-g2,.qt-rep{grid-template-columns:1fr}.qt-dsr{grid-template-columns:1fr}}
@media(max-width:767px){.qt-sec{grid-template-columns:1fr}.qt-sc{padding:14px}.qt-sc .n{font-size:17px}.qt-log div{grid-template-columns:56px 1fr;row-gap:2px}.qt-log div>:nth-child(3){grid-column:2}.qt-log div>:nth-child(4){grid-column:1/-1}.qt-bar{grid-template-columns:84px minmax(0,1fr) 44px}.qt-tl thead{display:none}.qt-tl,.qt-tl tbody,.qt-tl tr,.qt-tl td{display:block}.qt-tl tr{padding:10px 0;border-bottom:1px solid var(--line)}.qt-tl td{border:0;padding:3px 0}.qt-tl td[data-l]::before{content:attr(data-l) ": ";color:var(--t3);font-size:12.5px}.qt-ring svg{width:96px;height:96px}}
html.lg :is(.qt-p,.qt-k,.qt-sc,.qt-mt,.qt-dsr){background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%),rgba(24,24,26,.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
`;document.head.appendChild(css);

const T=[
 ['geral','Visão geral','layout-dashboard','Overview'],['carteira','Carteira','briefcase','Portfolio'],['desempenho','Desempenho','chart-line','Performance'],['avaliacoes','Avaliações','badge-check','Evals'],
 ['feedback','Feedback','thumbs-up','Human feedback'],['memoria','Memória','brain','Memory'],['registros','Registros','scroll-text','Logs'],['regras','Regras','shield-check','Guardrails'],
 ['seguranca','Segurança','shield-alert','Security'],['reunioes','Reuniões','presentation','Meetings'],['dados','Conversas de referência','bookmark','Golden set'],['escala','Escalonamentos','arrow-up-down','Escalations · SLA'],['relatorios','Relatórios e alertas','calendar-clock','Reports · alert policy']];
const LINE=['var(--area-5)','var(--area-2)','var(--area-4)','var(--area-1)','var(--area-3)'];
function qtSeed(o){const A=o.agents,nm=i=>A.length?A[i%A.length]:IARA;
 return {tab:'geral',lf:'todos',
  mem:[[0,'A cozinha fecha às 14h aos sábados',1],[1,'A Juliana Prado prefere ser chamada de Ju',1],[2,'Pedidos acima de R$ 2.000 precisam da Carla',0]].map(([i,t,p])=>({ag:nm(i).id,t,p})),
  rules:[['Não promete prazo de entrega sem conferir a cozinha',14,1],['Não dá desconto acima de 8% sem uma pessoa',9,1],['Não fala de concorrentes',2,1],['Passa para uma pessoa quando o cliente reclama 2 vezes',21,1],['Não pede número de cartão no chat',3,1]].map(([t,n,on])=>({t,n,on})),
  esc:[['Juliana Prado','Pediu desconto de 15%',nm(0),48,'aberto'],['Restaurante Dona Lia','Reclamação de atraso',nm(0),18,'aberto'],['Hotel Serra Azul','Pedido de 400 salgados',nm(3),12,'resolvido'],['Bia Fonseca','Quer mudar pedido pago',nm(0),6,'resolvido'],['Felipe Araújo','Pergunta sem resposta na base',nm(1),35,'resolvido']].map(([c,m,a,min,s])=>({c,m,ag:a.id,min,s})),
  rep:{hora:'08:00',dia:'Todo dia',para:['Donos','Admins'],nota:1,prazo:1,seg:1,cred:0}}}
const X=()=>store('qtec',qtSeed);
const ags=()=>O().agents;
const nota=a=>{const x=agQ(Q(),a.id);return x.nota!=null?x.nota:(x.teste!=null?x.teste:null)};
const hd=(t,term,p,acts)=>`<div class="qt-h"><div><h2>${t}<span class="qt-term">${term}</span></h2><p>${p}</p></div>${acts||''}</div>`;
const pill=(k,t)=>`<span class="qt-pill ${k}">${t}</span>`;

const V={
 geral(){const A=ags(),ns=A.map(nota).filter(v=>v!=null),avg=ns.length?ns.reduce((a,b)=>a+b,0)/ns.length:null,gate=parseFloat(String(Q().gate||'7,5').replace(',','.')),ok=A.filter(a=>(nota(a)||0)>=gate).length,x=X(),late=x.esc.filter(e=>e.s==='aberto'&&e.min>30).length,best=A.filter(a=>nota(a)!=null).sort((a,b)=>nota(b)-nota(a))[0],err=A.find(a=>a.status==='erro');
  return hd('Visão geral','Overview','O resumo técnico de todos os IAgentes. Cada número leva à aba que explica ele.')+`<div class="qt-g4">
  ${[['star','Nota média',avg==null?'—':n1(avg),'<i> /10</i>','var(--area-5)','desempenho',avg==null?'Ainda não calculado':'<span class="up">+0,4</span> em 4 semanas'],['badge-check','Prontos para o ar',ok,`<i> de ${A.length}</i>`,'var(--area-4)','carteira',`Nota mínima ${String(gate).replace('.',',')}`],['arrow-up-down','Passaram do prazo',late,'<i> agora</i>','var(--area-3)','escala','Prazo de 30 min para a pessoa assumir'],['users-round','Avaliação confere com a equipe',Q().adv?Q().adv.conc+'%':'81%','','var(--area-2)','feedback','Acima de 70% é confiável']].map(([i,l,v,u,c,t,s])=>`<a class="qt-k" href="#qualidade-tecnico" data-act="qt-tab" data-t="${t}" style="--c:${c};text-decoration:none;color:inherit"><span class="l">${ic(i)}${l}</span><b>${v}${u}</b><div class="s">${s}</div></a>`).join('')}</div>
  <div class="qt-g2"><section class="qt-p"><h3 class="sec-title" style="margin-bottom:6px">O que mudou nesta semana</h3><div class="qt-list">${[['ok','trending-up',best?`${best.name} subiu de ${n1(nota(best)-0.7)} para ${n1(nota(best))}`:'A nota ainda não foi calculada','Depois das respostas prontas de encomenda'],['warn','arrow-up-down','2 conversas passaram do prazo de 30 min','As duas pediam desconto'],['ok','shield-check','A regra de cartão segurou 3 pedidos','Ninguém mandou número de cartão no chat'],...(err?[['bad','circle-alert',`${err.name} está com erro há 3 dias`,'Está sem acesso ao CRM']]:[])].map(([k,i,t,s])=>`<div class="qt-li"><span class="qt-dot ${k}">${ic(i)}</span><span class="tx"><b>${t}</b><span>${s}</span></span></div>`).join('')}</div></section>
  <section class="qt-p"><h3 class="sec-title" style="margin-bottom:12px">Uso de créditos da Qualidade</h3><div class="qt-bars">${[['Avaliações',62,'1.240'],['Testes',24,'480'],['Resumos',14,'280']].map(([l,p,v])=>`<div class="qt-bar"><span>${l}</span><span class="tr"><i style="width:${p}%"></i></span><span class="v">${v}</span></div>`).join('')}</div><p class="small" style="margin-top:14px">2.000 créditos neste mês, 4% do plano.</p></section></div>`},
 carteira(){const T=ags(),mt=window.GT&&GT.cheio(T.length),gate=parseFloat(String(Q().gate||'7,5').replace(',','.')),B=mt?GT.acha(GT.doTime(T,GT.S('qtc').t),GT.S('qtc').q).sort((a,b)=>(nota(a)??99)-(nota(b)??99)):T,pg=mt?GT.pagina('qtc',B):{L:B,h:''},A=pg.L;
  return hd('Carteira de IAgentes','Portfolio','Todos os IAgentes lado a lado: situação, nota, volume e se já podem atender clientes.')+(mt?`<div class="gt-br">${GT.busca('qtc','Buscar por nome ou função')}${GT.btTime('qtc')}</div>${B.length?'':`<div class="gt-vz"><p>Ninguém com “${esc(GT.S('qtc').q)}”.</p></div>`}`:'')+`<div class="qt-p" style="padding:4px 8px;overflow-x:auto"${B.length?'':' hidden'}><table class="qt-tl"><thead><tr><th>IAgente</th><th>Situação</th><th>Nota</th><th>Conversas (4 sem.)</th><th>Créditos por semana</th><th>Pode ir ao ar?</th></tr></thead><tbody>${A.map((a,i)=>{const n=nota(a),x=agQ(Q(),a.id),ok=n!=null&&n>=gate;return `<tr><td><a class="row" href="#agente-${a.id}" style="gap:10px;color:inherit;text-decoration:none">${face(a,28)}<b style="font-weight:500">${esc(a.name)}</b></a></td><td>${badge(a.status)}</td><td class="num" data-l="Nota">${n==null?'<span class="small">Ainda não calculado</span>':n1(n)}</td><td class="num" data-l="Conversas (4 sem.)">${x.n||0}</td><td class="num" data-l="Créditos por semana">${[420,180,95,260,40,0][i%6]}</td><td data-l="Pode ir ao ar?">${ok?pill('ok','Sim'):n==null?pill('neu','Falta testar'):pill('warn',`Falta ${n1(gate-n)}`)}</td></tr>`}).join('')}</tbody></table></div>${pg.h}`},
 desempenho(){const A=ags().slice(0,3),W=8,pts=A.map((a,k)=>{const b=nota(a)||7;return [...Array(W)].map((_,i)=>Math.max(5,Math.min(10,b-0.9+i*0.13+Math.sin(i*1.3+k)*0.25)))});
  const w=640,h=220,px=i=>40+i*(w-60)/(W-1),py=v=>h-30-(v-5)/5*(h-50);
  const svg=`<svg class="qt-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Nota por semana nas últimas 8 semanas">${[5,6,7,8,9,10].map(v=>`<line x1="40" x2="${w-20}" y1="${py(v)}" y2="${py(v)}" stroke="var(--line)"/><text x="30" y="${py(v)+4}" text-anchor="end">${v}</text>`).join('')}${[...Array(W)].map((_,i)=>`<text x="${px(i)}" y="${h-8}" text-anchor="middle">S${i+1}</text>`).join('')}${pts.map((p,k)=>`<polyline fill="none" stroke="${LINE[k]}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${p.map((v,i)=>`${px(i)},${py(v)}`).join(' ')}"/><circle cx="${px(W-1)}" cy="${py(p[W-1])}" r="4" fill="${LINE[k]}"/>`).join('')}</svg>`;
  return hd('Desempenho','Performance','Como a nota e o tempo de resposta andaram nas últimas 8 semanas.')+`<div class="qt-g2"><section class="qt-p"><h3 class="sec-title">Nota por semana</h3>${svg}<div class="qt-leg">${A.map((a,k)=>`<span><i style="background:${LINE[k]}"></i>${esc(a.name)}</span>`).join('')}</div></section>
  <section class="qt-p"><h3 class="sec-title" style="margin-bottom:12px">Tempo até a primeira resposta</h3><div class="qt-bars">${A.map((a,k)=>`<div class="qt-bar" style="--c:${LINE[k]}"><span>${esc(a.name)}</span><span class="tr"><i style="width:${[22,38,15][k]}%"></i></span><span class="v">${['9 s','16 s','6 s'][k]}</span></div>`).join('')}</div><p class="small" style="margin-top:14px">Pessoas da equipe levam, em média, 7 min. Mediana das últimas 4 semanas.</p></section></div>`},
 avaliacoes(){const A=ags();return hd('Avaliações rodadas','Evals','Cada vez que a Qualidade releu conversas e deu nota, com quanto custou.',can('editar')?`<button class="btn p" data-act="ql-rodar">${ic('play','s')}Rodar avaliação</button>`:'')+`<div class="qt-p" style="padding:4px 8px;overflow-x:auto"><table class="qt-tl"><thead><tr><th>Quando</th><th>IAgente</th><th>Conversas</th><th>Nota</th><th>Créditos</th><th>Quem rodou</th></tr></thead><tbody>${[0,1,2,3,4,5].map(i=>{const a=A[i%A.length]||IARA,d=plusDays(-i*2);return `<tr><td class="num">${fData(d).slice(0,5)} às ${['08:00','14:12','08:00','17:40','08:00','10:03'][i]}</td><td><span class="row" style="gap:8px">${face(a,22)}${esc(a.name)}</span></td><td class="num">${[48,22,51,9,47,30][i]}</td><td class="num">${n1([8.6,7.4,8.3,6.9,8.1,7.8][i])}</td><td class="num">${[96,44,102,18,94,60][i]}</td><td>${i%2?'<span class="row" style="gap:6px"><span class="ini" style="width:20px;height:20px;font-size:9px">HS</span>Você</span>':`<span class="row small" style="gap:6px">${ic('clock','s')}Automática, todo dia às 8h</span>`}</td></tr>`}).join('')}</tbody></table></div>`},
 feedback(){const c=18,t=21,p=c/t;const r=46,L=2*Math.PI*r;return hd('Sua opinião sobre as notas','Human feedback','Quando você concorda ou discorda de uma nota, a avaliação aprende. Abaixo, onde vocês discordaram.')+`<div class="qt-g2"><section class="qt-p qt-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--s3)" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--area-4)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L*p} ${L}" transform="rotate(-90 60 60)"/></svg><div><b class="num">${c} de ${t}</b><p class="small" style="margin-top:4px">notas em que você concordou com a avaliação nas últimas 4 semanas. Acima de 80% é um bom sinal.</p></div></section>
  <section class="qt-p"><h3 class="sec-title" style="margin-bottom:6px">Onde vocês discordaram</h3><div class="qt-list">${[['Juliana Prado','A avaliação deu 6,2. Você achou justo passar para a pessoa.'],['Pedro Henrique','A avaliação deu 8,9. Você achou que faltou oferecer a retirada.'],['Sônia Ribeiro','A avaliação deu 5,8. Você achou que o tom estava certo.']].map(([n,t])=>`<div class="qt-li"><span class="qt-dot warn">${ic('thumbs-down')}</span><span class="tx"><b>${n}</b><span>${t}</span></span></div>`).join('')}</div></section></div>`},
 memoria(){const x=X();return hd('Memória dos IAgentes','Memory','O que os IAgentes aprenderam nas conversas. As lembranças novas esperam você aprovar antes de valer.')+`<div class="qt-p"><div class="qt-list">${x.mem.map((m,i)=>{const a=AG(m.ag)||IARA;return `<div class="qt-li">${face(a,30)}<span class="tx"><b>${esc(m.t)}</b><span>${esc(a.name)} aprendeu numa conversa${m.p?' · espera sua aprovação':' · aprovada'}</span></span>${m.p?`<button class="btn s sm" data-act="qt-mem" data-i="${i}" data-v="1">${ic('check','s')}Aprovar</button><button class="btn g sm" data-act="qt-mem" data-i="${i}" data-v="0">Esquecer</button>`:pill('ok','Valendo')}</div>`}).join('')||'<p class="small">Nenhuma lembrança ainda.</p>'}</div></div>`},
 registros(){const x=X(),A=ags();const L=[['09:42','info',A[0],'Respondeu Juliana Prado em 8 s'],['09:40','aviso',A[0],'Regra "desconto acima de 8%" segurou a resposta'],['09:31','info',A[1]||A[0],'Consultou a base Cardápio'],['09:12','erro',A.find(a=>a.status==='erro')||A[0],'Sem acesso ao CRM: o relatório de leads parou'],['08:55','info',A[3]||A[0],'Pediu aprovação de compra de R$ 2.340'],['08:00','info',IARA,'Rodou a avaliação de todo dia'],['07:48','aviso',A[0],'Cliente reclamou 2 vezes: passou para a pessoa']].filter(l=>l[2]);
  const F=L.filter(l=>x.lf==='todos'||l[1]===x.lf);
  return hd('Registros','Logs','Tudo o que os IAgentes fizeram hoje, em frases. Horário de Brasília.',`<div class="chips" role="group" aria-label="Filtrar registros">${[['todos','Todos'],['erro','Erros'],['aviso','Avisos'],['info','Informação']].map(([k,l])=>`<button class="chip" aria-pressed="${x.lf===k}" data-act="qt-lf" data-k="${k}">${l}</button>`).join('')}</div>`)+`<div class="qt-p"><div class="qt-log">${F.map(([t,lv,a,m])=>`<div><span class="t">${t}</span><span class="qt-lv ${lv}">${{info:'Informação',aviso:'Aviso',erro:'Erro'}[lv]}</span><span class="row" style="gap:6px">${face(a,18)}${esc(a.name)}</span><span>${esc(m)}</span></div>`).join('')||'<p class="small">Nada com esse filtro hoje.</p>'}</div></div>`},
 regras(){const x=X();return hd('Regras que seguram respostas','Guardrails','Antes de mandar, a resposta passa por estas regras. O número mostra quantas vezes cada uma segurou algo em 4 semanas.',`<button class="btn s" data-act="qt-rule-add">${ic('plus','s')}Nova regra</button>`)+`<div class="qt-p"><div class="qt-list">${x.rules.map((r,i)=>`<div class="qt-li"><span class="qt-dot ${r.on?'ok':''}">${ic('shield-check')}</span><span class="tx"><b>${esc(r.t)}</b><span>Segurou ${r.n} ${r.n===1?'vez':'vezes'}</span></span><label class="switch" aria-label="Regra ligada: ${esc(r.t)}"><input type="checkbox" data-act-change="qt-rule" data-i="${i}" ${r.on?'checked':''}><span></span></label></div>`).join('')}</div></div>`},
 seguranca(){return hd('Segurança','Security','O que protege seus clientes e o escritório. Verde está em dia; âmbar pede um passo seu.')+`<div class="qt-sec">${[['ok','eye-off','Dados pessoais escondidos','CPF, cartão e endereço aparecem mascarados nos registros e nas avaliações.','100%'],['ok','ban','Tentativas de enganar o IAgente','Mensagens que tentaram mudar as instruções dele foram ignoradas.','7'],['warn','key-round','Chaves de acesso','Uma chave da base de dados não é usada há 60 dias. Pode ser desligada.','1'],['ok','users-round','Quem pode mexer','Só donos e admins mudam instruções e regras. 2 pessoas.','2'],['ok','history','Histórico de mudanças','Toda mudança nos IAgentes fica registrada com quem fez e quando.','90 dias'],['warn','shield-alert','Verificação em duas etapas','2 de 6 pessoas ainda não ligaram. Fica em Configurações › Pessoas.','4 de 6']].map(([k,i,t,p,n])=>`<div class="qt-sc"><span class="qt-dot ${k}">${ic(i)}</span><div><b>${t}</b><p>${p}</p></div><span class="n">${n}</span></div>`).join('')}</div>`},
 reunioes(){const A=ags();return hd('Reuniões com os IAgentes','Meetings','Conversas de revisão com a equipe: o que foi combinado e o que mudou depois.',`<button class="btn s" data-act="qt-meet">${ic('plus','s')}Marcar revisão</button>`)+`<div class="qt-meet">${[[A[0],-2,'Revisão das encomendas de Natal',['Responder em até 1 min no WhatsApp','Pedir sinal de 50% acima de R$ 500']],[A[2]||A[0],-6,'Relatório de leads',['Mandar toda segunda às 8h','Separar leads quentes no topo']],[A[1]||A[0],-9,'Tom das respostas',['Menos formal','Usar o nome do cliente']]].map(([a,d,t,L])=>`<article class="qt-mt"><span class="d">${ic('calendar','s')}${fData(plusDays(d))} · 20 min</span><b>${t}</b><div class="row" style="gap:8px">${face(a,24)}<span class="small">${esc(a.name)} e Você</span></div><ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><span class="small">${ic('check','s')} Já aplicado nas instruções</span></article>`).join('')}</div>`},
 dados(){return hd('Conversas de referência','Golden set','Conversas que a equipe revisou à mão. Servem de gabarito para conferir se a avaliação acerta.',`<button class="btn s" data-act="qt-ds">${ic('plus','s')}Novo conjunto</button>`)+`<div class="qt-ds">${[['Encomendas e pedidos',48,80,'Revisado por Carla Mendes'],['Reclamações',22,40,'Revisado por Helena Duarte'],['Dúvidas de cardápio',31,30,'Completo']].map(([n,c,m,w])=>{const p=Math.min(100,Math.round(c/m*100));return `<div class="qt-dsr"><div><b>${n}</b><span>${w}</span></div><div class="qt-bar" style="grid-template-columns:minmax(0,1fr) 60px"><span class="tr"><i style="width:${p}%;background:${p>=100?'var(--brand)':'var(--area-5)'}"></i></span><span class="v">${c} de ${m}</span></div><button class="btn g sm" data-act="soon">Revisar mais</button></div>`}).join('')}</div><p class="small" style="margin-top:12px">${ic('info','s')} Com 30 conversas revisadas por assunto, a nota já fica confiável para esse assunto.</p>`},
 escala(){const x=X();const late=x.esc.filter(e=>e.s==='aberto'&&e.min>30).length;return hd('Escalonamentos','Escalations · SLA','Conversas que o IAgente passou para uma pessoa e quanto tempo esperaram. O prazo é 30 min.')+`<div class="qt-g4">${[['Passadas hoje',x.esc.length,'arrow-up-down','var(--area-2)'],['Passaram do prazo',late,'clock','var(--area-3)'],['Tempo médio até assumir','24 min','timer','var(--area-4)'],['Resolvidas',x.esc.filter(e=>e.s==='resolvido').length,'circle-check','var(--area-5)']].map(([l,v,i,c])=>`<div class="qt-k" style="--c:${c}"><span class="l">${ic(i)}${l}</span><b>${v}</b></div>`).join('')}</div>
  <div class="qt-p" style="padding:4px 8px;overflow-x:auto"><table class="qt-tl"><thead><tr><th>Cliente</th><th>Motivo</th><th>IAgente</th><th>Esperou</th><th>Situação</th></tr></thead><tbody>${x.esc.map(e=>{const a=AG(e.ag)||IARA;return `<tr><td>${esc(e.c)}</td><td>${esc(e.m)}</td><td><span class="row" style="gap:8px">${face(a,22)}${esc(a.name)}</span></td><td class="num">${e.min} min</td><td>${e.s==='resolvido'?pill('ok','Resolvida'):e.min>30?pill('bad','Passou do prazo'):pill('warn','Esperando')}</td></tr>`}).join('')}</tbody></table></div><div class="row" style="margin-top:12px"><a class="btn s sm" href="#conversas-fila">${ic('arrow-right','s')}Abrir a Fila</a></div>`},
 relatorios(){const r=X().rep,ed=can('editar');const sw=(k,l,d)=>`<div class="qt-li"><span class="tx"><b>${l}</b><span>${d}</span></span><label class="switch" aria-label="${esc(l)}"><input type="checkbox" data-act-change="qt-rep" data-k="${k}" ${r[k]?'checked':''} ${ed?'':'disabled'}><span></span></label></div>`;
  return hd('Relatórios e alertas','Reports · alert policy','O resumo da qualidade e quando a Iara avisa na hora.',`<button class="btn s" data-act="qt-pdf">${ic('download','s')}Baixar relatório da semana</button>`)+`<div class="qt-rep"><section class="qt-p"><h3 class="sec-title" style="margin-bottom:12px">Resumo</h3><div class="grid2"><div class="field"><label for="qt-d">Quando</label><select class="inp" id="qt-d" data-act-change="qt-repd" ${ed?'':'disabled'}>${['Todo dia','Dias úteis','Toda segunda'].map(v=>`<option ${r.dia===v?'selected':''}>${v}</option>`).join('')}</select></div><div class="field"><label for="qt-hr">Horário (Brasília)</label><select class="inp" id="qt-hr" data-act-change="qt-reph" ${ed?'':'disabled'}>${['07:00','08:00','09:00','18:00'].map(v=>`<option ${r.hora===v?'selected':''}>${v}</option>`).join('')}</select></div></div><p class="small">Vai para ${r.para.join(' e ').toLowerCase()} no chat da Iara e por e-mail.${ed?'':` ${esc(LOCK_EDIT)}`}</p></section>
  <section class="qt-p"><h3 class="sec-title" style="margin-bottom:2px">Avisar na hora quando</h3><div class="qt-list">${sw('nota','A nota de um IAgente cair abaixo da mínima','Uma vez por dia, no máximo')}${sw('prazo','Uma conversa passar do prazo de 30 min','Para quem está de plantão')}${sw('seg','Alguém tentar enganar um IAgente','Na hora, para donos e admins')}${sw('cred','A Qualidade passar de 10% dos créditos','No fim do dia')}</div></section></div>`}
};

PAGES['qualidade-tecnico']=()=>{const x=X(),cur=x.tab,need=X().mem.filter(m=>m.p).length,late=X().esc.filter(e=>e.s==='aberto'&&e.min>30).length;
 return pageHead('shield-check','Painel técnico da Qualidade','Os números de quem cuida da qualidade a fundo. Para o dia a dia, a página Qualidade já responde quem vai bem e quem precisa de você.',`<a class="btn g" href="#qualidade">${ic('arrow-left','s')}Voltar à Qualidade</a>`,[['qualidade','Qualidade'],['qualidade-tecnico','Painel técnico']])
 +`<div class="qt-tw" id="qt-tw"><button class="qt-arr l" data-act="qt-scr" data-d="-1" aria-label="Ver abas anteriores">${ic('chevron-left','s')}</button><nav class="qt-tabs" aria-label="Abas do painel técnico" id="qt-tabs">${T.map(([k,l,i])=>`<a href="#qualidade-tecnico" data-act="qt-tab" data-t="${k}" ${cur===k?'aria-current="page"':''}>${ic(i)}${l}${k==='memoria'&&need?`<span class="cnt">${need}</span>`:k==='escala'&&late?`<span class="cnt">${late}</span>`:''}</a>`).join('')}</nav><button class="qt-arr r" data-act="qt-scr" data-d="1" aria-label="Ver mais abas">${ic('chevron-right','s')}</button></div>`
 +`<div class="qt-body">${(V[cur]||V.geral)()}</div>`};
Object.assign(A,{
 'qt-tab'(el,e){e&&e.preventDefault();X().tab=el.dataset.t;if(st.route!=='qualidade-tecnico'){go('qualidade-tecnico');return}render();const a=document.querySelector('.qt-tabs a[aria-current]');if(a)a.scrollIntoView({inline:'nearest',block:'nearest'})},
 'qt-lf'(el){X().lf=el.dataset.k;render()},
 'qt-scr'(el){const t=document.getElementById('qt-tabs');if(t)t.scrollBy({left:+el.dataset.d*t.clientWidth*.7,behavior:'smooth'})},
 'qt-mem'(el){const m=X().mem[+el.dataset.i];if(el.dataset.v==='1'){m.p=0;render();toast('Lembrança aprovada. Vale a partir da próxima conversa.',()=>{m.p=1;render()})}else{const x=X(),i=+el.dataset.i;x.mem.splice(i,1);render();toast('Lembrança esquecida',()=>{x.mem.splice(i,0,m);render()})}},
 'qt-rule-add'(){openIara('Crie uma regra para os IAgentes: nunca ',{page:'Qualidade'})},
 'qt-meet'(){toast('No OS, aqui você marca uma revisão de 20 min com a equipe.')},
 'qt-ds'(){toast('No OS, aqui você escolhe um assunto e revisa conversas à mão.')},
 'qt-pdf'(){toast('Relatório da semana pronto. No protótipo, o arquivo não é gerado.')}
});
Object.assign(CHANGES,{
 'qt-rule'(el){const r=X().rules[+el.dataset.i];r.on=el.checked?1:0;render();toast(r.on?'Regra ligada':'Regra desligada. As respostas não passam mais por ela.',()=>{r.on=r.on?0:1;render()})},
 'qt-rep'(el){X().rep[el.dataset.k]=el.checked?1:0;toast(el.checked?'Aviso ligado. Salvo.':'Aviso desligado. Salvo.')},
 'qt-repd'(el){X().rep.dia=el.value;toast(`Resumo: ${el.value.toLowerCase()} às ${X().rep.hora}. Salvo.`)},
 'qt-reph'(el){X().rep.hora=el.value;toast(`Resumo às ${el.value}, horário de Brasília. Salvo.`)}
});
const qtArr=()=>{const w=document.getElementById('qt-tw'),t=document.getElementById('qt-tabs');if(!w||!t)return;const f=()=>{w.classList.toggle('more',t.scrollLeft+t.clientWidth<t.scrollWidth-4);w.classList.toggle('less',t.scrollLeft>4)};f();t.onscroll=f};
{const r0=render;window.render=render=function(){const o=r0.apply(this,arguments);qtArr();return o}}
addEventListener('resize',qtArr);
TITLES['qualidade-tecnico']='Painel técnico da Qualidade';
window.QTV={X,tem:k=>T.some(z=>z[0]===k)};
SEARCH.push(()=>T.map(([k,l,,t])=>['qualidade-tecnico/'+k,`Qualidade: ${l} (${t})`,'shield-check','Qualidade']));
}
