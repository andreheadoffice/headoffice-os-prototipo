/* Negócio › Anotações: cada nota é um cartão com etiqueta, autor e data; uma fica fixada no topo; busca e filtro por etiqueta;
   as notas com data viram marcos numa linha do tempo. Dados fictícios da padaria. */
{
const TAGS={fornecedor:['Fornecedor','#ECA758','truck'],produto:['Produto','#FB9B79','cake-slice'],meta:['Meta','#D4B54F','target'],equipe:['Equipe','#C4A5FB','users'],cliente:['Cliente','#4FD1AE','user-round'],ideia:['Ideia','#B8B8B8','lightbulb']};
const PEOPLE={carla:{name:'Carla Mendes',r:'Dona'},heitor:{name:'Heitor Saraiva',r:'Admin'},paula:{name:'Paula Reis',r:'Equipe'},iara:{name:'Iara',r:'Gerente do escritório',photo:'img/iara.jpg'}};
const who=k=>{const p=PEOPLE[k]||PEOPLE.heitor;return k==='iara'?p:Object.assign({},p,{photo:(window.PHOTOS||{})[p.name]||''})};
function seedNotes(){return [
 {id:'n1',tag:'meta',pin:1,by:'carla',d:plusDays(-5),ev:plusDays(26),t:'Meta de janeiro: 90% das respostas em até 5 minutos',x:'Hoje estamos em 72%. A Iara vai avisar toda sexta como está o ritmo, e quem estiver de folga passa o celular da loja para quem fica.'},
 {id:'n2',tag:'fornecedor',by:'heitor',d:plusDays(-7),ev:plusDays(16),t:'Reunião com o Moinho Boa Safra sobre a farinha',x:'Marcada para as 10h. Levar o consumo de dezembro (420 kg) e pedir preço fechado para 6 meses.'},
 {id:'n3',tag:'produto',by:'paula',d:plusDays(-11),ev:plusDays(42),t:'Kit café da manhã para empresas',x:'Testar com 3 empresas da região a partir de fevereiro. Pão de queijo, mini croissant, bolo de pote e café. Preço de teste: R$ 189 para 10 pessoas.'},
 {id:'n4',tag:'cliente',by:'iara',d:plusDays(-3),t:'Escola Pequeno Saber quer orçamento mensal',x:'Pediram 80 salgados toda sexta. Se fecharmos, vira o maior cliente recorrente da loja. Rascunho do orçamento está nas Tarefas.'},
 {id:'n5',tag:'equipe',by:'carla',d:plusDays(-8),ev:plusDays(8),t:'Escala de fim de ano fechada',x:'Loja abre até as 14h nos dias 24 e 31. Paula e Lucas cobrem a manhã; a Iara avisa os clientes do horário especial.'},
 {id:'n6',tag:'fornecedor',by:'iara',d:plusDays(-2),t:'Embalagens: Caixa Forte é 8% mais barata, Embalabem entrega antes',x:'Caixa Forte entrega em 10 dias; Embalabem em 3. Para o Natal vale a Embalabem. Depois do dia 10, dá para trocar.'},
 {id:'n7',tag:'produto',by:'paula',d:plusDays(-6),t:'Bolo de pote vendeu 38% mais em dezembro',x:'Os sabores de doce de leite e de maracujá acabam antes das 16h. Vale aumentar a produção da tarde.'},
 {id:'n8',tag:'ideia',by:'heitor',d:plusDays(-13),t:'Cartão fidelidade pelo WhatsApp',x:'A cada 10 pedidos, um bolo de pote de presente. A Iara contaria os pedidos sozinha e avisaria o cliente.'}]}
const N=()=>{const s=store('neg',()=>({}));if(!s.notes){s.notes=O().id==='sabor'?seedNotes():[];if(!s.nt)s.nt={f:'todas',q:'',add:0,tag:'ideia',err:0,edit:null}}if(!s.nt)s.nt={f:'todas',q:'',add:0,tag:'ideia',err:0,edit:null};return s};
const dd=d=>new Intl.DateTimeFormat('pt-BR',{timeZone:TZ,day:'2-digit',month:'short'}).format(new Date(d)).replace('.','');
const tagPill=k=>{const t=TAGS[k];return `<span class="nt-tag" style="--c:${t[1]}">${ic(t[2],'s')}${t[0]}</span>`};
function card(n,big){const p=who(n.by);return `<article class="nt-card ${big?'pin':''} ${N().nt.hl===n.id?'hl':''}" id="nt-${n.id}" data-q="${esc((n.t+' '+n.x+' '+TAGS[n.tag][0]+' '+p.name).toLowerCase())}" data-tag="${n.tag}">
 <header>${tagPill(n.tag)}${n.pin?`<span class="nt-pinb">${ic('pin','s')}Fixada</span>`:''}${n.ev?`<span class="nt-ev ${new Date(n.ev)<new Date()?'past':''}">${ic('calendar','s')}${dd(n.ev)}</span>`:''}<button class="iconbtn sm nt-more" data-act="pop" data-pop="nt-more" data-id="${n.id}" aria-label="Opções da anotação" data-tip="Opções">${ic('ellipsis')}</button></header>
 <h3>${esc(n.t)}</h3><p>${esc(n.x)}</p>
 <footer>${face(p,22)}<span><b>${esc(p.name.split(' ')[0])}</b> · ${dd(n.d)}</span></footer></article>`}
function timeline(list){const a=plusDays(-21),b=plusDays(49),span=b-a,pos=d=>Math.max(0,Math.min(100,(new Date(d)-a)/span*100));
 const months=[[0,new Intl.DateTimeFormat('pt-BR',{month:'short'}).format(a).replace('.',''),1]];const m=new Date(a);m.setDate(1);m.setMonth(m.getMonth()+1);while(m<b){months.push([pos(m),new Intl.DateTimeFormat('pt-BR',{month:'short'}).format(m).replace('.','')]);m.setMonth(m.getMonth()+1)}
 const pts=list.map(n=>{const d=n.ev||n.d,fut=new Date(d)>new Date();return `<button class="nt-dot ${fut?'fut':''}" style="left:${pos(d)}%;--c:${TAGS[n.tag][1]}" data-act="nt-go" data-id="${n.id}" data-tip="${esc(dd(d)+' · '+n.t)}" aria-label="${esc(dd(d)+': '+n.t)}"></button>`}).join('');
 return `<section class="card nt-tl" aria-label="Linha do tempo das anotações"><div class="nt-tlh"><b>Linha do tempo</b><span class="small">Cada anotação vira um marco. Os vazados ainda vão acontecer.</span></div>
 <div class="nt-track"><span class="nt-line"></span>${months.map(([p,l,f])=>`<span class="nt-mo ${f?'first':''}" style="left:${p}%">${f?'':'<i></i>'}${l}</span>`).join('')}<span class="nt-today" style="left:${pos(new Date())}%"><i></i>Hoje</span>${pts}</div></section>`}
window.notasHtml=function(){const s=N(),z=s.nt,L=s.notes;const cnt=k=>k==='todas'?L.length:L.filter(n=>n.tag===k).length;
 const pin=L.find(n=>n.pin),rest=L.filter(n=>!n.pin).sort((x,y)=>new Date(y.d)-new Date(x.d));
 const add=z.add?`<form class="card nt-add" data-form="nt-save"><div class="nt-addh"><b>${z.edit?'Editar anotação':'Nova anotação'}</b><span class="small">Só a equipe vê. Os IAgentes não usam estas anotações com clientes.</span></div>
  <input class="inp ${z.err?'bad':''}" id="nt-t" placeholder="Título, ex.: Ligar para o Moinho Boa Safra" value="${esc(z.dt||'')}" maxlength="90">
  <textarea class="inp" id="nt-x" placeholder="O que ficou combinado, números, próximos passos">${esc(z.dx||'')}</textarea>
  ${z.err?`<p class="err">${ic('circle-alert','s')}Dê um título para a anotação.</p>`:''}
  <div class="nt-addf"><div class="nt-tagpick" role="radiogroup" aria-label="Etiqueta">${Object.keys(TAGS).map(k=>`<button type="button" class="nt-tp ${z.tag===k?'on':''}" style="--c:${TAGS[k][1]}" role="radio" aria-checked="${z.tag===k}" data-act="nt-tag" data-k="${k}">${ic(TAGS[k][2],'s')}${TAGS[k][0]}</button>`).join('')}</div>
  <div class="nt-adda"><button type="button" class="btn g" data-act="nt-cancel">Cancelar</button><button class="btn p">${ic('check','s')}${z.edit?'Salvar':'Adicionar'}</button></div></div></form>`:'';
 return `<div class="nt-w">
 <div class="nt-bar"><label class="nt-q">${ic('search','s')}<span class="sr">Buscar nas anotações</span><input class="inp" id="nt-q" placeholder="Buscar nas anotações" value="${esc(z.q)}" data-act-input="nt-q"></label>
  <div class="nt-chips" role="tablist" aria-label="Filtrar por etiqueta">${['todas',...Object.keys(TAGS)].map(k=>`<button class="nt-chip ${z.f===k?'on':''}" ${k!=='todas'?`style="--c:${TAGS[k][1]}"`:''} data-act="nt-f" data-k="${k}" role="tab" aria-selected="${z.f===k}">${k==='todas'?'Todas':TAGS[k][0]}<span class="num">${cnt(k)}</span></button>`).join('')}</div>
  ${z.add?'':`<button class="btn p nt-new" data-act="nt-add">${ic('plus','s')}Nova anotação</button>`}</div>
 ${add}
 ${L.length?timeline(L):''}
 ${pin?`<div class="nt-pinw" data-tag="${pin.tag}">${card(pin,1)}</div>`:''}
 <div class="nt-grid">${rest.map(n=>card(n)).join('')}</div>
 <div class="nt-none card" hidden>${ic('search-x')}<b>Nenhuma anotação encontrada</b><span class="small">Tente outra palavra ou mude a etiqueta.</span><button class="btn s sm" data-act="nt-clear">Limpar busca</button></div>
 ${L.length?'':`<div class="nt-empty card">${ic('notebook-pen')}<b>Nenhuma anotação ainda</b><span class="small">Guarde aqui o que foi combinado com fornecedores, clientes e equipe. Cada anotação com data vira um marco na linha do tempo.</span><button class="btn p" data-act="nt-add">${ic('plus','s')}Escrever a primeira</button></div>`}
 </div>`};
function applyFilter(){const z=N().nt,q=(z.q||'').trim().toLowerCase();let vis=0;document.querySelectorAll('.nt-card').forEach(c=>{const ok=(z.f==='todas'||c.dataset.tag===z.f)&&(!q||c.dataset.q.includes(q));const host=c.closest('.nt-pinw')||c;host.hidden=!ok;if(ok)vis++});const no=document.querySelector('.nt-none');if(no)no.hidden=vis>0||!N().notes.length}
const _r=window.render;window.render=render=function(){const r=_r.apply(this,arguments);if(st.route==='negocio-notas')applyFilter();return r};
POPS['nt-more']=p=>{const n=N().notes.find(x=>x.id===p.id);return `<button class="pi" data-act="nt-pin" data-id="${p.id}">${ic(n&&n.pin?'pin-off':'pin')}${n&&n.pin?'Desafixar':'Fixar no topo'}</button><button class="pi" data-act="nt-edit" data-id="${p.id}">${ic('pencil')}Editar</button><button class="pi" data-act="nt-iara" data-id="${p.id}">${ic('sparkles')}Perguntar à Iara</button><hr><button class="pi danger" data-act="nt-del" data-id="${p.id}">${ic('trash-2')}Excluir</button>`};
Object.assign(A,{
 'nt-f'(el){N().nt.f=el.dataset.k;document.querySelectorAll('.nt-chip').forEach(c=>{const on=c.dataset.k===el.dataset.k;c.classList.toggle('on',on);c.setAttribute('aria-selected',on)});applyFilter()},
 'nt-clear'(){const z=N().nt;z.q='';z.f='todas';render()},
 'nt-add'(){const z=N().nt;Object.assign(z,{add:1,edit:null,dt:'',dx:'',tag:z.f!=='todas'?z.f:'ideia',err:0});render();focusSoon('#nt-t')},
 'nt-cancel'(){N().nt.add=0;render()},
 'nt-tag'(el){const z=N().nt;z.tag=el.dataset.k;z.dt=(document.getElementById('nt-t')||{}).value||'';z.dx=(document.getElementById('nt-x')||{}).value||'';document.querySelectorAll('.nt-tp').forEach(b=>{const on=b.dataset.k===z.tag;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})},
 'nt-pin'(el){const s=N(),n=s.notes.find(x=>x.id===el.dataset.id);st.pop=null;const was=n.pin;const prev=s.notes.find(x=>x.pin);s.notes.forEach(x=>x.pin=0);n.pin=was?0:1;s.nt.hl=n.id;render();toast(was?'Anotação desafixada':'Anotação fixada no topo',()=>{s.notes.forEach(x=>x.pin=0);if(prev)prev.pin=1;render()})},
 'nt-edit'(el){const s=N(),n=s.notes.find(x=>x.id===el.dataset.id);st.pop=null;Object.assign(s.nt,{add:1,edit:n.id,dt:n.t,dx:n.x,tag:n.tag,err:0});render();focusSoon('#nt-t')},
 'nt-iara'(el){const n=N().notes.find(x=>x.id===el.dataset.id);st.pop=null;openIara(`Sobre a anotação "${n.t}": `,{page:'Negócio › Anotações'})},
 'nt-del'(el){const s=N(),i=s.notes.findIndex(x=>x.id===el.dataset.id),n=s.notes[i];st.pop=null;s.notes.splice(i,1);render();toast('Anotação excluída',()=>{s.notes.splice(i,0,n);render()})},
 'nt-go'(el){const s=N();s.nt.hl=el.dataset.id;const z=s.nt;if(z.f!=='todas'){z.f='todas'}z.q='';render();const c=document.getElementById('nt-'+el.dataset.id);if(c){c.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}setTimeout(()=>{if(s.nt.hl===el.dataset.id){s.nt.hl=null;const c2=document.getElementById('nt-'+el.dataset.id);if(c2)c2.classList.remove('hl')}},1800)}
});
Object.assign(INPUTS,{'nt-q'(el){N().nt.q=el.value;applyFilter()}});
Object.assign(FORMS,{'nt-save'(){const s=N(),z=s.nt,t=document.getElementById('nt-t').value.trim(),x=document.getElementById('nt-x').value.trim();if(!t){z.err=1;z.dx=x;render();focusSoon('#nt-t');return}
 if(z.edit){Object.assign(s.notes.find(n=>n.id===z.edit),{t,x,tag:z.tag});z.hl=z.edit;toast('Anotação salva')}else{const id='n'+Date.now().toString(36);s.notes.push({id,tag:z.tag,by:'heitor',d:new Date(),t,x});z.hl=id;toast('Anotação adicionada',()=>{s.notes=s.notes.filter(n=>n.id!==id);render()})}
 Object.assign(z,{add:0,edit:null,err:0,dt:'',dx:''});render();setTimeout(()=>{if(z.hl){const c=document.getElementById('nt-'+z.hl);z.hl=null;if(c)c.classList.remove('hl')}},1800)}});
}
