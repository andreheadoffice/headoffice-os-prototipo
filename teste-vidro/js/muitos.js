/* Endereço de teste com muitos IAgentes: ?iagentes=50, ?iagentes=200 (de 6 a 500, contando os cinco de sempre).
   Desligado por padrão: sem o parâmetro este arquivo não faz nada. Precisa vir antes de core.js.
   Só enche o escritório HeadOffice, com nomes, times, notas e contas inventados. Mesmo número, mesma lista, sempre. */
(()=>{
const n=Math.min(500,parseInt(new URLSearchParams(location.search).get('iagentes'),10)||0);if(n<6)return;
/* sorteio fixo: a mesma posição dá sempre o mesmo valor */
const R=(i,k)=>{let x=(i*374761393+k*668265263+1274126177)|0;x=Math.imul(x^(x>>>13),1274126177);return ((x^(x>>>16))>>>0)/4294967296};
const de=(L,i,k)=>L[Math.floor(R(i,k)*L.length)];
const ELA='Alice Amélia Aurora Bela Berta Cecília Celeste Dora Elisa Estela Eva Flora Gaia Greta Helga Inês Ivone Jade Joana Lia Lola Lúcia Magda Malu Mila Mirela Nair Nara Olga Pilar Rosália Sílvia Tarsila Tereza Úrsula Valentina Vera Violeta Yara Zélia'.split(' ');
const ELE='Abel Artur Augusto Benício Breno Caetano Caio Cosme Danilo Dário Edu Elias Enzo Fausto Fábio Gael Heitor Horácio Hugo Igor Ivo Joaquim Leo Levi Lino Mauro Milo Murilo Nestor Nico Noel Oscar Plínio Raul Ravi Rui Saulo Tito Tomé Zeca'.split(' ');
const LOJA='Savassi Pampulha Centro Buritis Contagem Betim Lourdes Barreiro Castelo Floresta Cidade-Nova Santa-Tereza'.split(' ').map(x=>x.replace('-',' '));
const TIMES=[['atend',3,['Atendente de WhatsApp','Atendimento da loja','Dúvidas e horários','Encomendas']],['com',3,['Vendas para empresas','Pós-venda','Orçamentos','Recuperação de clientes']],
 ['log',2,['Acompanha entregas','Trocas e devoluções'],'Entregas e logística'],['fin',2,['Cobrança amigável','Segunda via de boleto','Notas fiscais'],'Financeiro'],['rh',1,['Tira dúvidas da equipe','Triagem de currículos'],'Pessoas e cultura'],
 ['mkt',1,['Responde comentários','Pesquisa de satisfação'],'Marketing'],['sup',2,['Suporte técnico','Abre chamados'],'Suporte'],['fran',1,['Atende franqueados','Implantação de loja'],'Relacionamento com franqueados e novas unidades da rede']];
const SORTE=TIMES.flatMap((t,i)=>Array(t[1]).fill(i));
/* nomes bem longos, para ver onde a tela corta ou quebra */
const LONGOS=['Assistente de Pós-venda, Trocas e Devoluções da Unidade Pampulha','Atendimento24hFinaisDeSemanaEFeriadosSavassi','Atendimento de Finais de Semana e Feriados da Loja Cidade Nova','Maria Antonieta Encomendas Corporativas','Central de Relacionamento com Franqueados da Região Metropolitana','Triagem de Currículos e Primeira Conversa com Candidatos','João Francisco de Assis Cobrança Amigável','Orçamentos para Casamentos, Formaturas e Eventos de Grande Porte'];
const MELHORA=['Perguntar o bairro antes de falar do prazo de entrega.','Responder em uma linha quando a pessoa tem pressa.','Confirmar o pedido por escrito antes de encerrar.','Oferecer a loja mais perto quando o produto acaba.','Passar para uma pessoa logo na primeira reclamação.','Mandar a segunda via sem pedir o mesmo dado duas vezes.','Dizer o preço junto com a opção, não só quando perguntam.','Avisar o horário de funcionamento antes de marcar a retirada.'];
const RUIM=['Passou um preço que já tinha mudado.','Demorou a passar a conversa para a equipe.','Pediu o mesmo dado duas vezes.','Prometeu um prazo que a loja não confirma.','Encerrou antes de responder a segunda pergunta.'];
const BOM=['Resolveu na primeira resposta e confirmou o endereço.','Explicou as opções e fechou a encomenda.','Achou o pedido só pelo nome e avisou o prazo.','Acalmou o cliente e passou para a pessoa certa.'];
const d1=v=>Math.round(v*10)/10;
function cria(i,t0){
 const longo=i%13===4,ela=R(i,1)<.5,N=ela?ELA:ELE,base=N[(Math.floor(i/2)*7+3)%N.length],time=TIMES[SORTE[Math.floor(R(i,2)*SORTE.length)]],r=R(i,3);
 const volta=Math.floor(i/80),nome=longo?LONGOS[Math.floor(i/13)%LONGOS.length]+(i>=13*LONGOS.length?` ${Math.floor(i/13/LONGOS.length)+1}`:''):base+(volta||R(i,9)<.35?` ${LOJA[(i+volta*5)%LOJA.length]}`:'');
 const status=r<.79?'noar':r<.86?'rascunho':r<.91?'pausado':r<.96?'precisa':'erro',vol=Math.round(5+80*Math.pow(R(i,4),2.6));
 return {id:'t'+(i+1),team:time[0],name:nome,role:de(time[2],i,5),pron:ela?'ela':'ele',status,saved:t0-864e5*(1+Math.floor(R(i,6)*60)),unread:status==='precisa'?1:0,tst:i,
  pf:{c:status==='pausado'?0:vol,h:vol,r:Math.round(66+R(i,7)*28),p:Math.max(1,Math.round(vol*(.04+R(i,8)*.14))),s:Math.round(9+R(i,10)*44),g:Math.round(R(i,11)*8)-2},b:agentBlocks({onde:{canais:[{id:'site',n:'Chat do site',ok:status!=='rascunho'}],boas:'Oi! Como posso ajudar?'}})}}
window.hoMuitos={n,
 escritorio(s){const o=s.offices.find(x=>x.id==='sabor');if(!o)return s;const usados=new Set(o.agents.map(a=>a.name));
  for(let i=0;o.agents.length<n;i++){const a=cria(i,s.t0);let k=2,b=a.name;for(let j=0;usados.has(a.name)&&j<LOJA.length&&!/ .+ /.test(b);j++)a.name=`${b.split(' ')[0]} ${LOJA[(i+j)%LOJA.length]}`;while(usados.has(a.name))a.name=`${b} ${k++}`;usados.add(a.name);o.agents.push(a)}
  TIMES.forEach(([id,,,nm])=>{if(nm&&o.agents.some(a=>a.team===id))o.teams.push({id,name:nm,gest:['Carla Mendes'],users:['Paula Nunes','Tiago Reis'],reach:'rede',min:false,apps:[]})});return s},
 qualidade(o,q){if(o.id!=='sabor')return q;
  o.agents.forEach(a=>{const i=a.tst;if(i==null||q.ags[a.id])return;const g=(R(i,20)+R(i,21)+R(i,22))/3,no=Math.max(4.2,Math.min(9.8,d1(8.45+(g-.5)*4.4-(R(i,23)<.05?1.6:0)))),k=Object.fromEntries(q.crit.map((c,j)=>[c.id,Math.max(3,Math.min(10,d1(no+(R(i,30+j)-.5)*1.6)))]));
   if(a.status==='rascunho'){if(R(i,24)<.6)q.ags[a.id]={nota:null,teste:no,n:12,src:'conversas de teste',melhorar:'',crit:k};if(q.ags[a.id])q.seguro[a.id]=[[no>=7.5?'ok':'no',`${no>=7.5?'Passou nos':'Fez os'} 12 testes, com nota ${String(no).replace('.',',')}. O mínimo é 7,5.`,...(no>=7.5?[]:['fix'])],['ok','Passou para a equipe as reclamações simuladas.'],['ok','Não prometeu prazo de entrega em nenhum teste.']];return}
   if(R(i,25)<.04)return;/* no ar, ainda sem conversa avaliada */
   q.ags[a.id]={nota:no,delta:d1((R(i,26)-.45)*1.2),n:6+Math.round(a.pf.h*.6),src:'conversas com clientes',melhorar:de(MELHORA,i,27),crit:k}});
  const L=o.agents.filter(a=>a.tst!=null&&(q.ags[a.id]||{}).nota!=null);
  L.slice(0,24).forEach((a,j)=>{const x=q.ags[a.id],ok=x.nota>=7.6;q.convs.push({id:'tq'+j,ag:a.id,cli:o.clients[(j*5+2)%o.clients.length],ts:Date.now()-36e5*(4+j*3),nota:d1(Math.max(4,Math.min(9.9,x.nota+(ok?.3:-.4)))),ok,motivo:de(ok?BOM:RUIM,j,28),bad:ok?[]:['c2'],msgs:[['c','Oi! Consigo retirar hoje?'],['a','Oi! Consigo confirmar agora. Qual loja fica melhor para você?']]})});return q},
 conexoes(o,s){if(o.id!=='sabor')return s;const d=(s.contas[1]||{c:'x@y.exemplo'}).c.split('@')[1]||'loja.exemplo',mais=[['googlecalendar','Agenda das unidades','unidades@'],['gmail','E-mail do financeiro','financeiro@'],['gmail','E-mail de trocas e devoluções das lojas da região metropolitana','trocas@'],['slack','Avisos da equipe','equipe@'],['instagram','Instagram da rede','rede@'],['planilhas','Preços e estoque','estoque@'],['meta','Anúncios da rede','anuncios@'],['rdstation','Contatos do site','contatos@'],['telegram','Grupo dos franqueados','franquias@']];
  if(n>=30)mais.forEach(([app,nm,c],j)=>s.contas.push({id:'tc'+j,app,n:nm,c:c+d,uso:[],todos:j===3,ok:true,quem:o.owner,d:-30-j*4}));
  /* cada conta tem seu alcance: umas quase todos usam, outras só dois ou três */
  s.contas.forEach((c,j)=>{const p=[.55,.4,.05,.02,.08,.6,.12][j%7]*(j>6?.6:1);o.agents.forEach(a=>{if(a.tst!=null&&R(a.tst,50+j)<p)c.uso.push(a.id)})});return s}};
})();
