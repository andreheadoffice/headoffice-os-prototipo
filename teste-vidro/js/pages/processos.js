/* Processos: montar contando, e ajustar no lugar. Renomear, mudar a ordem (arrastar ou setas), incluir e tirar passos,
   trocar quem faz e como começa. Tudo na hora, com Desfazer, sem redesenhar a tela.
   Os dados e a rodada continuam em js/pages/tarefas2.js (window.TKX2). Estilos em css/processos.css. */
(()=>{
const {X,PR}=window.TKX2,{whoName,whoFace}=window.TKX,G=id=>({t:'a',id}),P=n=>({t:'p',id:n});
const ed=()=>can('responder'),$=id=>document.getElementById(id),cap=s=>s.charAt(0).toUpperCase()+s.slice(1),soft=f=>(f.soft=1,f);
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-rm');
const E=s=>esc(String(s==null?'':s)),EZ='cubic-bezier(.32,.72,0,1)';
const COR=['var(--area-1)','var(--area-2)','var(--area-3)','var(--area-4)','var(--area-5)'];
/* cada passo tem a sua chave, para o que não mudou continuar no lugar enquanto a lista anda */
const KY=new WeakMap();let kn=0;const key=s=>{if(!KY.has(s))KY.set(s,'s'+(++kn));return KY.get(s)};
/* o que está aberto na gaveta agora: nome, começo ou um passo */
const U={id:'',n:0,t:0,s:'',ev:0};
const abre=(k,v)=>{U.n=0;U.t=0;U.s='';U.ev=0;if(k)U[k]=v===undefined?1:v};

/* ---------- como começa ---------- */
const DIA=['Todo dia','De segunda a sexta','Toda segunda','Toda terça','Toda quarta','Toda quinta','Toda sexta','Todo sábado','Todo domingo'];
const HR=[...Array(33)].map((_,i)=>{const m=360+i*30;return `${Math.floor(m/60)}h${m%60||''}`});
const EV={sabor:[['zap','Quando um pedido passa de R$ 1.000'],['user-plus','Quando um contato vira cliente'],['message-circle','Quando chega um pedido pelo WhatsApp'],['star','Quando chega uma avaliação ruim'],['boxes','Quando o estoque fica baixo']],
 viva:[['calendar-days','Quando um exame é marcado'],['calendar-days','Quando uma consulta é marcada'],['user-plus','Quando chega um paciente novo'],['clock','Quando um paciente falta']],
 _:[['user-plus','Quando um contato vira cliente'],['message-circle','Quando chega uma mensagem nova'],['star','Quando chega uma avaliação ruim']]};
const evs=()=>EV[O().id]||EV._;
const tipo=p=>p.trg[0]==='hand'?'hand':p.trg[0]==='clock'&&/ às /.test(p.trg[1])?'clock':'ev';
const hora=p=>{const m=/^(.*) às (\d{1,2}h\d{0,2})$/.exec(p.trg[1]);return m?[m[1],m[2]]:['Todo dia','8h']};
const comoSub=p=>tipo(p)==='hand'?'Só roda quando você ou a equipe pedir.':tipo(p)==='clock'?'Começa sozinho, sem ninguém precisar lembrar.':'Começa sozinho, na hora em que isso acontece.';
const sel=(act,p,L,v,l)=>`<span class="pe-sel"><select data-act-change="${act}" data-id="${p.id}" data-fk="${act}" aria-label="${l}">${(L.includes(v)?L:[v,...L]).map(x=>`<option ${x===v?'selected':''}>${E(x)}</option>`).join('')}</select>${ic('chevron-down','s')}</span>`;
function comecaHtml(p){const k=tipo(p),op=U.t&&ed();
 const b=`<span class="pe-gt"><b>${E(p.trg[1])}</b><small>${comoSub(p)}</small></span>`;
 return `<span class="pe-gi" aria-hidden="true">${ic(p.trg[0])}</span><div class="pe-gb">${ed()?`<button type="button" class="pe-go" data-act="pe-tr" data-id="${p.id}" data-fk="tr" aria-expanded="${!!op}" aria-label="Como começa: ${E(p.trg[1])}. Trocar">${b}${ic('chevron-down','s')}</button>`:`<div class="pe-go">${b}</div>`}
 ${op?`<div class="pe-tp"><div class="pe-tk" role="radiogroup" aria-label="Como começa">${[['hand','Alguém pede'],['clock','Tem hora certa'],['ev','Acontece algo']].map(([v,l])=>`<button type="button" class="chip" role="radio" aria-checked="${v===k}" data-act="pe-tk" data-id="${p.id}" data-k="${v}" data-fk="tk-${v}">${l}</button>`).join('')}</div>
  ${k==='clock'?`<div class="pe-th">${sel('pe-dia',p,DIA,hora(p)[0],'Em que dias')}<span>às</span>${sel('pe-hr',p,HR,hora(p)[1],'A que horas')}</div>`:k==='ev'?`<div class="pe-te">${[...evs(),...(evs().some(e=>e[1]===p.trg[1])?[]:[p.trg])].map((e,i)=>`<button type="button" role="radio" aria-checked="${e[1]===p.trg[1]}" data-act="pe-ev" data-id="${p.id}" data-i="${i}" data-fk="ev${i}">${ic(e[0],'s')}<span>${E(e[1])}</span>${e[1]===p.trg[1]?ic('check','s'):''}</button>`).join('')}${U.ev?`<form data-form="pe-evw" data-id="${p.id}"><label class="sr" for="pe-evi">Quando deve começar</label><input class="inp" id="pe-evi" placeholder="ex.: Quando um orçamento é aceito" autocomplete="off" maxlength="70"><button class="btn s" type="submit">Usar</button></form>`:`<button type="button" class="pe-ew" data-act="pe-evo" data-fk="evo">${ic('pencil','s')}<span>Escrever outro</span></button>`}</div>`:''}</div>`:''}</div>`}

/* ---------- os passos ---------- */
const gente=()=>{const o=O();return [...o.members.filter(m=>m.r!=='leitor').map(m=>[`p:${m.n}`,m.n]),['a:iara','Iara'],...o.agents.map(a=>[`a:${a.id}`,a.name])]};
const quem=s=>s[1].t+':'+s[1].id;
function passoHtml(p,s,i){const k=key(s),n=p.steps.length,e=ed(),on=e&&U.s===k,g=gente(),v=quem(s),L=g.some(x=>x[0]===v)?g:[[v,whoName(s[1])],...g];
 const w=`<div class="pe-w">${e?`<label class="pe-q">${whoFace(s[1],22)}<span class="sr">Quem faz o passo ${i+1}</span><span class="pe-qn" aria-hidden="true">${E((L.find(([v2])=>v2===v)||['',whoName(s[1])])[1])}</span><select data-act-change="pe-who" data-id="${p.id}" data-s="${k}" data-fk="w-${k}">${L.map(([v2,l])=>`<option value="${E(v2)}" ${v2===v?'selected':''}>${E(l)}</option>`).join('')}</select>${ic('chevron-down','s')}</label>`:`<span class="pe-q">${whoFace(s[1],22)}${E(whoName(s[1]))}</span>`}${s[1].t==='p'?'<span class="pe-wt">o processo espera</span>':''}</div>`;
 return `<span class="pe-nn num" aria-hidden="true">${i+1}</span><div class="pe-b">${on?`<form class="pe-f" data-form="pe-txt" data-id="${p.id}" data-s="${k}"><label class="sr" for="pe-ti">O que acontece no passo ${i+1}</label><textarea id="pe-ti" rows="1" maxlength="120" data-fk="ti">${E(s[0])}</textarea></form>`:e?`<button type="button" class="pe-tx" data-act="pe-ed" data-id="${p.id}" data-s="${k}" data-fk="t-${k}" aria-label="Mudar o passo ${i+1}: ${E(s[0])}">${E(s[0])}</button>`:`<span class="pe-tx">${E(s[0])}</span>`}${w}
 ${on?`<div class="pe-tb"><button type="button" class="btn g sm" data-act="pe-mv" data-id="${p.id}" data-s="${k}" data-d="-1" data-fk="up" ${i?'':'disabled'}>${ic('chevron-up','s')}<span>Subir</span></button><button type="button" class="btn g sm" data-act="pe-mv" data-id="${p.id}" data-s="${k}" data-d="1" data-fk="dn" ${i<n-1?'':'disabled'}>${ic('chevron-down','s')}Descer</button><button type="button" class="btn g sm" data-act="pe-rm" data-id="${p.id}" data-s="${k}" data-fk="rm">${ic('trash-2','s')}Tirar</button><span style="flex:1"></span><button type="button" class="btn s sm" data-act="pe-ok" data-id="${p.id}" data-fk="ok">Pronto</button></div>`:''}</div>
 ${e&&!on?`<button type="button" class="iconbtn pe-x" data-act="pe-rm" data-id="${p.id}" data-s="${k}" data-fk="x-${k}" aria-label="Tirar o passo ${i+1}" data-tip="Tirar">${ic('x','s')}</button><button type="button" class="iconbtn pe-g" data-id="${p.id}" data-s="${k}" data-fk="g-${k}" aria-label="Mudar a ordem do passo ${i+1} de ${n}: ${E(s[0])}. Arraste, ou use as setas para cima e para baixo" data-tip="Arraste ou use ↑ ↓">${ic('grip-vertical','s')}</button>`:''}
 ${e&&i<n-1&&!on?`<button type="button" class="pe-in" data-act="pe-in" data-id="${p.id}" data-s="${k}" data-fk="i-${k}" aria-label="Incluir um passo depois do ${i+1}" data-tip="Incluir um passo aqui">${ic('plus','s')}</button>`:''}`}
const addHtml=p=>`<span class="pe-nn pl" aria-hidden="true">${ic('plus','s')}</span><form class="pe-af" data-form="pe-add" data-id="${p.id}"><label class="sr" for="pe-ad">Próximo passo</label><input id="pe-ad" class="pe-ai" data-fk="ad" placeholder="${p.steps.length?'O que acontece depois?':'O que acontece primeiro?'}" autocomplete="off" maxlength="120"><button class="btn s sm" type="submit">Incluir</button></form>`;
const nomeHtml=p=>U.n&&ed()?`<form data-form="pe-nm" data-id="${p.id}"><label class="sr" for="pe-ni">Nome do processo</label><input id="pe-ni" class="pe-ni" data-fk="ni" value="${E(p.n)}" maxlength="60" autocomplete="off"></form>`:ed()?`<button type="button" class="pe-nb" data-act="pe-nm" data-id="${p.id}" data-fk="nm" aria-label="Mudar o nome: ${E(p.n)}">${E(p.n)}<span aria-hidden="true">${ic('pencil','s')}</span></button>`:`<span class="pe-nb">${E(p.n)}</span>`;
/* em uma frase: quem trabalha e onde o processo para */
const resumo=p=>{const n=p.steps.length;if(!n)return 'Conte o primeiro passo. Depois é só ir somando.';const w=p.steps.filter(s=>s[1].t==='p').length;return `${n} ${n===1?'passo':'passos'}. ${!w?'Roda sozinho, do começo ao fim.':w===n?'A equipe faz tudo, e o processo lembra cada um.':`${w===1?'Um depende de uma pessoa':w+' dependem de pessoas'}, e os IAgentes fazem o resto.`}`};
const itens=p=>[['go','pe-s pe-st',comecaHtml(p)],...p.steps.map((s,i)=>[key(s),'pe-s pe-p'+(U.s===key(s)?' on':''),passoHtml(p,s,i)]),...(ed()?[['add','pe-s pe-ad',addHtml(p)]]:[])];
const li=([k,c,h])=>`<li class="${c}" data-k="${k}">${h}</li>`;
const rodar=p=>{const no=!p.steps.length;return `<a class="btn g" href="#tarefas-execucoes" data-act="closedrawer">Ver execuções</a><span style="flex:1"></span><button class="btn p" data-act="${no?'pe-vz':p.on?'pr-run':'pr-off'}" data-id="${p.id}" ${!no&&p.on&&ed()?'':'aria-disabled="true"'}>${ic('play','s')}Rodar agora</button>`};
DRAWERS['pr']=d=>{const p=PR(d.id);if(!p)return null;if(U.id!==p.id){abre();U.id=p.id}
 return {t:'Processo',icon:'workflow',b:`<div class="pe" id="pe" data-id="${p.id}" style="--c:${COR[p.c]}"><h3 class="pe-n" id="pe-n">${nomeHtml(p)}</h3><p class="pe-r" id="pe-r">${resumo(p)}</p><ol class="pe-l" id="pe-l" aria-label="Como começa e os passos">${itens(p).map(li).join('')}</ol><p class="sr" id="pe-lv" aria-live="assertive"></p></div>`,f:`<div class="pe-ft" id="pe-ft">${rodar(p)}</div>`}};

/* ---------- desenhar só o que mudou ---------- */
const HT=new WeakMap();/* o que cada linha tem desenhado, para não refazer a que não mudou */
const diz=t=>{const l=$('pe-lv');if(l){l.textContent='';setTimeout(()=>{l.textContent=t},20)}};
function lista(p,o){const l=$('pe-l');if(!l)return;const box=l.closest('.drawer-b'),sc=box?box.scrollTop:0,old=new Map([...l.children].map(e=>[e.dataset.k,e])),y0=new Map([...old].map(([k,e])=>[k,e.getBoundingClientRect().top])),IT=itens(p),keep=new Set(IT.map(x=>x[0]));
 const mv=!RM()&&!(o&&o.seco);
 old.forEach((e,k)=>{if(!keep.has(k))e.remove()});
 IT.forEach(([k,c,h],i)=>{let e=old.get(k);if(!e){const t=document.createElement('template');t.innerHTML=li([k,c,h]);e=t.content.firstElementChild;e.__nv=1;if(window.a11yFix)a11yFix(e)}
  else{if(HT.get(e)===undefined)HT.set(e,'');if(HT.get(e)!==h&&!(k==='add'&&e.contains(document.activeElement)&&$('pe-ad')&&$('pe-ad').value)){e.innerHTML=h;if(window.a11yFix)a11yFix(e)}if(e.className!==c)e.className=c}
  HT.set(e,h);if(l.children[i]!==e)l.insertBefore(e,l.children[i]||null)});
 if(box)box.scrollTop=sc;
 if(mv)[...l.children].forEach(e=>{if(e.__nv){delete e.__nv;e.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:260,easing:EZ});return}const a=y0.get(e.dataset.k),b=e.getBoundingClientRect().top;if(a!==undefined&&Math.abs(a-b)>1)e.animate([{transform:`translateY(${a-b}px)`},{transform:'none'}],{duration:300,easing:EZ})})}
function pinta(p,o){o=o||{};const w=$('pe');
 if(w&&w.dataset.id===p.id){const f=o.f||document.activeElement?.dataset?.fk;const n=$('pe-n'),nh=nomeHtml(p);if(n.innerHTML!==nh&&HT.get(n)!==nh){n.innerHTML=nh;HT.set(n,nh)}$('pe-r').textContent=resumo(p);lista(p,o);const ft=$('pe-ft'),fh=rodar(p);if(HT.get(ft)!==fh){if(HT.get(ft)!==undefined||o.rod)ft.innerHTML=fh;HT.set(ft,fh)}
  if(f&&!(document.activeElement&&document.activeElement.dataset.fk===f)){const e=w.querySelector(`[data-fk="${f}"]`);if(e)e.focus({preventScroll:true})}
  cresce()}
 /* o cartão atrás da gaveta acompanha */
 const c=document.querySelector(`.pr-card[data-pr="${p.id}"]`);if(c&&window.prCartao){const t=document.createElement('template');t.innerHTML=prCartao(p);const nc=t.content.firstElementChild;if(nc.outerHTML!==c.outerHTML){c.replaceWith(nc);if(window.a11yFix)a11yFix(nc)}}}
const cresce=()=>{const t=$('pe-ti');if(t){t.style.height='auto';t.style.height=t.scrollHeight+'px'}};
/* toda mudança passa por aqui: guarda como estava, faz, desenha e deixa o Desfazer */
function muda(p,fn,msg,o){const s0={n:p.n,trg:p.trg.slice(),bl:p.bl},L=p.steps.slice(),V=p.steps.map(s=>s.slice());fn();pinta(p,{rod:1,...(o||{})});if(!msg)return;diz(o&&o.diz||msg);
 toast(msg,soft(()=>{Object.assign(p,s0);p.steps=L;L.forEach((s,i)=>{s[0]=V[i][0];s[1]=V[i][1]});if(U.s&&!L.some(s=>key(s)===U.s))U.s='';pinta(p,{rod:1});diz('Desfeito')}))}
const at=(p,k)=>p.steps.findIndex(s=>key(s)===k);
/* guarda o que estava sendo escrito antes de fazer outra coisa */
function guarda(p){const t=$('pe-ti'),n=$('pe-ni');let m=0;
 if(t&&U.s){const i=at(p,U.s),v=t.value.trim().replace(/\s+/g,' '),s=p.steps[i];if(s){if(!v&&!s[0]){U.s='';p.steps.splice(i,1);pinta(p,{rod:1});return 1}if(v&&v!==s[0]){const novo=!s[0];muda(p,()=>{s[0]=cap(v)},novo?`Passo ${i+1} incluído`:`Passo ${i+1} mudado`,{f:null});m=1}}}
 if(n&&U.n){const v=n.value.trim().replace(/\s+/g,' ');if(v&&v!==p.n){muda(p,()=>{p.n=v;p.bl=0},'Nome mudado');m=1}}
 return m}
const fecha=(p,f)=>{guarda(p);abre();pinta(p,{f})};
function anda(p,k,d,f){const i=at(p,k),j=Math.max(0,Math.min(p.steps.length-1,i+d));if(i<0||i===j){diz(i?'Já é o último passo':'Já é o primeiro passo');return}
 muda(p,()=>{const [s]=p.steps.splice(i,1);p.steps.splice(j,0,s)},`Agora é o passo ${j+1}`,{f,diz:`“${p.steps[i][0]}” agora é o passo ${j+1} de ${p.steps.length}`})}

Object.assign(A,{
 'pr-open'(el){abre();U.id=el.dataset.id;openDrawer({k:'pr',id:el.dataset.id})},
 'pe-nm'(el){const p=PR(el.dataset.id);guarda(p);abre('n');pinta(p);const i=$('pe-ni');if(i){i.focus({preventScroll:true});i.select()}},
 'pe-tr'(el){const p=PR(el.dataset.id),o=U.t;guarda(p);abre(o?'':'t');pinta(p,{f:'tr'})},
 'pe-tk'(el){const p=PR(el.dataset.id),k=el.dataset.k;if(tipo(p)===k)return;U.ev=0;muda(p,()=>{p.trg=k==='hand'?['hand','Quando alguém pede']:k==='clock'?['clock','Todo dia às 8h']:evs()[0].slice()},'Começo mudado',{f:'tk-'+k})},
 'pe-ev'(el){const p=PR(el.dataset.id),e=evs()[+el.dataset.i];if(!e||e[1]===p.trg[1])return;muda(p,()=>{p.trg=e.slice()},'Começo mudado',{f:'ev'+el.dataset.i})},
 'pe-evo'(){const p=PR(U.id);U.ev=1;pinta(p);const i=$('pe-evi');if(i)i.focus({preventScroll:true})},
 'pe-ed'(el){const p=PR(el.dataset.id);guarda(p);abre('s',el.dataset.s);pinta(p);const t=$('pe-ti');if(t){t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length)}},
 'pe-ok'(el){const p=PR(el.dataset.id),k=U.s;fecha(p,'t-'+k)},
 'pe-in'(el){const p=PR(el.dataset.id);guarda(p);const i=at(p,el.dataset.s),s=['',P('Você')];s[1]=p.steps[i][1];p.steps.splice(i+1,0,s);abre('s',key(s));pinta(p);const t=$('pe-ti');if(t){t.placeholder='O que acontece aqui?';t.focus({preventScroll:true})}},
 'pe-mv'(el){const p=PR(el.dataset.id);guarda(p);const d=+el.dataset.d;anda(p,el.dataset.s,d,d<0?'up':'dn');const b=document.activeElement;if(b&&b.disabled||b===document.body){const o=document.querySelector(`[data-fk="${d<0?'dn':'up'}"]`);if(o)o.focus({preventScroll:true})}},
 'pe-rm'(el){const p=PR(el.dataset.id),k=el.dataset.s,i=at(p,k);if(i<0)return;const s=p.steps[i],nx=p.steps[i+1]||p.steps[i-1];U.s='';if(!s[0]){p.steps.splice(i,1);pinta(p,{rod:1});return}
  muda(p,()=>{p.steps.splice(i,1)},`Passo ${i+1} tirado`,{f:nx?'x-'+key(nx):'ad',diz:`Passo ${i+1} tirado: ${s[0]}`})},
 'pe-vz'(){toast('Conte pelo menos um passo para poder rodar.');const i=$('pe-ad');if(i)i.focus()}
});
Object.assign(CHANGES,{
 'pe-who'(el){const p=PR(el.dataset.id);guarda(p);const i=at(p,el.dataset.s),s=p.steps[i];if(!s)return;const [k,v]=el.value.split(/:(.+)/);muda(p,()=>{s[1]={t:k,id:v}},`Passo ${i+1} agora é com ${v==='Você'?'você':whoName({t:k,id:v})}`,{f:'w-'+el.dataset.s})},
 'pe-dia'(el){const p=PR(el.dataset.id);muda(p,()=>{p.trg=['clock',`${el.value} às ${hora(p)[1]}`]},'Começo mudado',{f:'pe-dia'})},
 'pe-hr'(el){const p=PR(el.dataset.id);muda(p,()=>{p.trg=['clock',`${hora(p)[0]} às ${el.value}`]},'Começo mudado',{f:'pe-hr'})}
});
Object.assign(FORMS,{
 'pe-nm'(f){fecha(PR(f.dataset.id),'nm')},
 'pe-txt'(f){fecha(PR(f.dataset.id),'t-'+f.dataset.s)},
 'pe-evw'(f){const p=PR(f.dataset.id),i=$('pe-evi'),v=i.value.trim().replace(/[.\s]+$/,'');if(!v){i.focus();return}U.ev=0;muda(p,()=>{p.trg=['zap',/^quando /i.test(v)?cap(v):'Quando '+v.charAt(0).toLowerCase()+v.slice(1)]},'Começo mudado',{f:'evo'})},
 'pe-add'(f){const p=PR(f.dataset.id),i=$('pe-ad'),v=i.value.trim().replace(/\s+/g,' ');if(!v){i.focus();return}i.value='';const s=passo(v);muda(p,()=>{p.steps.push(s);p.bl=0},`Passo ${p.steps.length+1} incluído`,{f:'ad'});const n=$('pe-ad');if(n){n.focus({preventScroll:true});n.closest('li').scrollIntoView({block:'nearest'})}}
});
/* escrevendo: Enter guarda, Esc volta sem fechar a gaveta, sair do campo guarda */
document.addEventListener('keydown',e=>{const t=e.target;if(!t||!t.closest||!t.closest('#pe'))return;const p=PR(U.id);if(!p)return;
 if(t.id==='pe-ti'&&e.key==='Enter'){e.preventDefault();e.stopPropagation();fecha(p,'t-'+U.s);return}
 if(e.key==='Escape'){if(mov){e.preventDefault();e.stopPropagation();solta(0);return}if(U.s||U.n||U.t){e.preventDefault();e.stopPropagation();const k=U.s,s=k&&p.steps[at(p,k)],f=U.n?'nm':U.t?'tr':'t-'+k;if(s&&!s[0])p.steps.splice(at(p,k),1);abre();pinta(p,{f,rod:1})}return}
 if(t.classList.contains('pe-g')){const d={ArrowUp:-1,ArrowDown:1,Home:-99,End:99}[e.key];if(d){e.preventDefault();anda(p,t.dataset.s,d,'g-'+t.dataset.s)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();diz('Use as setas para cima e para baixo')}}},true);
document.addEventListener('input',e=>{if(e.target.id==='pe-ti')cresce()});
document.addEventListener('focusout',e=>{const t=e.target;if(t.id!=='pe-ti'&&t.id!=='pe-ni')return;const l=t.closest(t.id==='pe-ti'?'li':'h3'),r=e.relatedTarget;if(l&&r&&l.contains(r))return;const id=U.id,k=U.s,n=U.n;
 setTimeout(()=>{const p=PR(id);if(!p||!$('pe')||U.id!==id||U.s!==k||U.n!==n||document.activeElement===$(t.id)||!t.isConnected||!document.hasFocus())return;if(l&&l.contains(document.activeElement))return;fecha(p,document.activeElement?.dataset?.fk||null)},140)});

/* ---------- arrastar: mouse, dedo e caneta ---------- */
let mov=null;
document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('.pe-g');if(!g||e.button)return;const p=PR(g.dataset.id),l=g.closest('li');if(!p||p.steps.length<2)return;e.preventDefault();g.focus({preventScroll:true});
 const L=[...document.querySelectorAll('#pe-l>.pe-p')],R=L.map(x=>{const r=x.getBoundingClientRect();return {t:r.top,h:r.height}}),i=L.indexOf(l),box=l.closest('.drawer-b');
 mov={p,g,l,L,R,i,j:i,y:e.clientY,cy:e.clientY,sc:box.scrollTop,box,id:e.pointerId,on:0};try{g.setPointerCapture(e.pointerId)}catch(_){}} );
const poe=()=>{const m=mov;if(!m)return;const ds=m.box.scrollTop-m.sc,dy=m.cy-m.y+ds,h=m.R[m.i].h,mid=m.R[m.i].t+h/2+dy;let j=m.i;
 m.R.forEach((r,x)=>{const c=r.t+r.h/2;if(x<m.i&&mid<c)j=Math.min(j,x);if(x>m.i&&mid>c)j=Math.max(j,x)});
 /* o passo encaixa no lugar aberto para ele, com uma folga pequena que segue o dedo: nenhum texto fica por trás */
 const vg=(j>m.i?m.R[j].t+m.R[j].h-h:m.R[j].t)-m.R[m.i].t;m.l.style.transform=`translateY(${vg+Math.max(-4,Math.min(4,(dy-vg)*.12))}px)`;
 if(j!==m.j){m.j=j;diz(`Passo ${j+1} de ${m.L.length}`)}
 m.L.forEach((x,k)=>{if(x===m.l)return;const s=k>m.i&&k<=j?-h:k<m.i&&k>=j?h:0;const f=(k>j||(k===j&&j<m.i))?6:0;/* quem vem depois do lugar aberto desce um pouco mais: o cartão cabe inteiro */x.style.transform=s+f?`translateY(${s+f}px)`:'';const n=x.querySelector('.pe-nn');if(n)n.textContent=k+1+(k>m.i&&k<=j?-1:k<m.i&&k>=j?1:0)});const n=m.l.querySelector('.pe-nn');if(n)n.textContent=j+1};
const rola=()=>{const m=mov;if(!m||!m.on)return;const r=m.box.getBoundingClientRect(),z=56,v=m.cy<r.top+z?-(r.top+z-m.cy)/5:m.cy>r.bottom-z?(m.cy-(r.bottom-z))/5:0;if(v){m.box.scrollTop+=v;poe()}m.raf=requestAnimationFrame(rola)};
document.addEventListener('pointermove',e=>{const m=mov;if(!m||e.pointerId!==m.id)return;m.cy=e.clientY;if(!m.on){if(Math.abs(m.cy-m.y)<4)return;m.on=1;m.g.removeAttribute('data-tip');m.g.dispatchEvent(new MouseEvent('mouseout',{bubbles:true}));$('pe-l').classList.add('mv');m.l.classList.add('pe-mv');rola()}poe()});
function solta(ok){const m=mov;if(!m)return;mov=null;cancelAnimationFrame(m.raf);const l=$('pe-l');try{m.g.releasePointerCapture(m.id)}catch(_){}
 if(!m.on)return;const go=ok&&m.j!==m.i,y=m.l.getBoundingClientRect().top;
 const limpa=()=>{l.classList.remove('mv');m.L.forEach(x=>{x.style.transform='';x.classList.remove('pe-mv')})};
 limpa();
 if(go){const s=m.p.steps[m.i];m.L.forEach(x=>HT.set(x,''));muda(m.p,()=>{m.p.steps.splice(m.i,1);m.p.steps.splice(m.j,0,s)},`Agora é o passo ${m.j+1}`,{seco:1,f:m.g.dataset.fk,diz:`“${s[0]}” agora é o passo ${m.j+1} de ${m.p.steps.length}`})}
 else{m.L.forEach(x=>HT.set(x,''));lista(m.p,{seco:1})}
 const e=l.querySelector(`[data-k="${m.l.dataset.k}"]`);if(e&&!RM()){const d=y-e.getBoundingClientRect().top;if(Math.abs(d)>1){e.classList.add('pe-mv');const a=e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:220,easing:EZ});a.onfinish=a.oncancel=()=>e.classList.remove('pe-mv')}}}
document.addEventListener('pointerup',e=>{if(mov&&e.pointerId===mov.id)solta(1)});
document.addEventListener('pointercancel',e=>{if(mov&&e.pointerId===mov.id)solta(0)});

/* ---------- contar com as próprias palavras vira processo ---------- */
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),FD=s=>[...s].map(c=>fold(c)[0]||c).join('');
/* "a Paula abre o caixa" vira "Abrir o caixa", com a Paula */
const VB={abre:'abrir',confere:'conferir',faz:'fazer',poe:'pôr',serve:'servir',recebe:'receber',responde:'responder',atende:'atender',vende:'vender',escreve:'escrever',divide:'dividir',pede:'pedir',repoe:'repor',le:'ler',ve:'ver',escolhe:'escolher',acende:'acender',preenche:'preencher',resolve:'resolver',imprime:'imprimir',assina:'assinar',cobre:'cobrir',mede:'medir',sobe:'subir',devolve:'devolver',decide:'decidir',agradece:'agradecer',oferece:'oferecer',distribui:'distribuir',envia:'enviar',avisa:'avisar',manda:'mandar'};
const inf=t=>{const m=/^([A-Za-zÀ-ÿ]+)([\s\S]*)$/.exec(t);if(!m)return t;const v=FD(m[1]);if(/(ar|er|ir|or)$/.test(v))return t;return (VB[v]||(/[bcdfghjlmnpqrstvxz]a$|[ui]a$/.test(v)?v===fold(m[1])?m[1].slice(0,-1)+'ar':m[1]:m[1]))+m[2]};
const time=()=>{const o=O();return [...o.members.filter(m=>m.r!=='leitor'&&m.n!=='Você').map(m=>[m.n,P(m.n)]),['Iara',G('iara')],...o.agents.map(a=>[a.name,G(a.id)])]};
/* sem nome na frase: mensagem, conta e aviso ficam com um IAgente; o que se faz com as mãos, com você */
const dono=t=>{const f=FD(t),o=O(),on=o.agents.filter(a=>!['rascunho','pausado'].includes(a.status)),by=re=>on.find(a=>re.test(FD(a.role+' '+a.name)));
 if(/aprov|decid|assin/.test(f))return P('Você');if(/compr|fornecedor|estoque|embalag/.test(f)&&/pedir|comprar|comparar|cotar/.test(f)){const a=by(/compra|estoque/);if(a)return G(a.id)}
 if(/soma|resum|relat|numero|compar|planilha/.test(f)){const a=by(/relat|dados/);return G(a?a.id:'iara')}
 if(/cliente|paciente|sinal|orcamento|proposta/.test(f)&&/mand|avis|envi|lembr|respond|pedir|pergunt|agradec|oferec|confirm/.test(f)){const a=by(/venda|empresa|atend|recep|agenda/);return G(a?a.id:'iara')}
 if(/mand|avis|envi|lembr|respond|registr|anot|criar a tarefa|agend/.test(f))return G('iara');return P('Você')};
function passo(t){let r=t.trim().replace(/^[\s,.;:•\-–]+|[\s,.;:]+$/g,'').replace(/^\d+\s*[.)ºª-]\s*/,'').replace(/^(e |a[ií] |da[ií] |primeiro,? |depois,? |ent[ãa]o,? |por [úu]ltimo,? |no fim,? |no final,? |em seguida,? |tem que |precisa |eu )+/i,''),w=null;const f=FD(r);
 for(const [n,q] of time())for(const k of [n,n.split(' ')[0]]){const m=new RegExp('^((a|o)\\s+)?'+FD(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=\\s|$)(\\s+(tem que|precisa|vai|deve))?\\s*').exec(f);if(m&&!w){w=q;r=r.slice(m[0].length)}}
 r=inf(r.trim());return [cap(r).slice(0,120),w||dono(r)]}
const cortes=s=>s.split(/\n+|;|•|→|\.\s+(?=[A-ZÀ-Ý0-9])|,?\s+(?:e\s+)?(?:depois|em seguida|ent[ãa]o|por [úu]ltimo|por fim|no fim|no final|a[ií]|da[ií])(?:,|\s)+(?!d[eoa]s?\s)|,\s*(?:e\s+)?/i).flatMap(x=>{/* "conferir a vitrine e abrir o caixa": dois passos; "luzes e forno": um só */const o=[];let r=x||'';for(;;){const f=FD(r),nm=time().map(([n])=>FD(n.split(' ')[0])).join('|'),m=new RegExp('^(.{4,}?)\\s+e\\s+(?=((a|o)\\s+)?('+nm+')\\s|[a-z]+(ar|er|ir)\\s)').exec(f);if(!m)break;o.push(r.slice(0,m[1].length));r=r.slice(m[0].length)}o.push(r);return o}).map(x=>x.trim().replace(/[.,;:]+$/,'')).filter(x=>x.length>2);
function comeco(s){const f=FD(s);let m=/(todo dia|todos os dias|diariamente|de segunda a sexta|tod[ao]s? (?:a |o |as |os )?(segunda|terca|quarta|quinta|sexta|sabado|domingo)s?(?:-feira)?)?,?\s*(?:as|a partir das)\s+(\d{1,2})[ \t]*(?:h|:|horas?)[ \t]*(\d{2}(?!\d))?/.exec(f);
 if(!m){const d=/todo dia|todos os dias|diariamente|de segunda a sexta|tod[ao]s? (?:a |o |as |os )?(segunda|terca|quarta|quinta|sexta|sabado|domingo)s?(?:-feira)?/.exec(f);if(d){m=[d[0],d[0],d[1],/noite|fecha/.test(f)?'18':'8',''];m.index=d.index}}
 if(m){const D={segunda:2,terca:3,quarta:4,quinta:5,sexta:6,sabado:7,domingo:8},d=/segunda a sexta/.test(m[1]||'')?DIA[1]:m[2]?DIA[D[m[2]]]:DIA[0],h=Math.min(23,+m[3]);return {trg:['clock',`${d} às ${h}h${m[4]&&m[4]!=='00'?m[4]:''}`],r:(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).replace(/[ \t]+/g,' ').replace(/[ \t]+([,:;\n])/g,'$1').trim()}}
 m=/(^|[\s,])(quando|sempre que|assim que|toda vez que)\s+([^,:;\n]{5,60})(?=[,:;\n]|$)/.exec(f);if(m){const a=m.index+m[1].length,tx=s.slice(a,m.index+m[0].length).replace(/^\S+(\s+que|\s+vez\s+que)?/i,'Quando').trim();return {trg:[/cliente|contato|paciente/.test(FD(tx))?'user-plus':/mensagem|whats/.test(FD(tx))?'message-circle':'zap',tx],r:(s.slice(0,a)+' '+s.slice(m.index+m[0].length)).replace(/[ \t]+/g,' ').replace(/^[\s,:;]+/,'').trim()}}
 return {trg:null,r:s}}
/* passos prontos para quando a pessoa só diz o nome */
const TPL=[[/abr(ir|e|indo)|abertura|manha/,['Ligar as luzes e o forno','Conferir a vitrine','Abrir o caixa','Avisar a equipe que a loja abriu']],[/fech|encerr/,['Somar as vendas do dia','Conferir o dinheiro da gaveta','Guardar o que sobrou','Mandar o resumo para a equipe']],[/fornecedor|receb|entrega/,['Conferir a nota com o pedido','Olhar a validade e o estado dos produtos','Guardar no lugar certo','Avisar o que faltou']],[/reclam|troca|devol/,['Responder o cliente e pedir desculpas','Entender o que aconteceu','Aprovar a solução','Mandar a solução para o cliente','Perguntar ao cliente se ficou tudo certo']],[/contrat|funcionari|equipe|treina/,['Separar os documentos','Mostrar a loja e as regras','Acompanhar o primeiro dia','Mandar uma mensagem perguntando como foi']],[/orcamento|proposta/,['Anotar o que o cliente precisa','Somar os preços','Aprovar o valor','Mandar a proposta para o cliente','Lembrar o cliente depois de 2 dias']]];
const TP0=['Juntar o que precisa','Fazer a parte principal','Conferir se ficou certo','Avisar quem pediu'];
const sugere=n=>((TPL.find(([re])=>re.test(FD(n)))||[0,TP0])[1]).map(passo);
/* lê o texto inteiro: nome, começo e passos */
function le(txt){let s=txt.trim().replace(/[ \t]+/g,' ').replace(/^((oi|ol[áa])?,? ?iara,? )?/i,'').replace(/^(por favor,? )?(eu )?(quero|queria|preciso|vamos|pode|d[áa] para|me ajuda a|me ajude a)? ?(montar|criar|fazer|ensinar|monte|monta|crie|cria|ter)? ?(um|uma|o|de)? ?(processo|rotina)( novo| nova)?( para| pra| de| do| da| chamado|:)? ?/i,'').trim();
 let n='',c=comeco(s);s=c.r;const m=/^([^:\n]{3,60})[:\n]\s*([\s\S]+)$/.exec(s);if(m){n=m[1];s=m[2]}
 else{const L=cortes(s);if(L.length<2){n=s;s=''}}
 let L=s?cortes(s).map(passo):[];if(!n&&L.length&&c.trg&&c.trg[0]!=='clock')n=c.trg[1].replace(/^Quando (chega |acontece )?(um |uma |o |a )?/i,'');
 if(!n&&L.length)n=(/^Abrir|^Ligar/.test(L[0][0])&&/manh|abr|loja/.test(FD(txt)))?'Abrir a loja':L[0][0];
 n=cap(inf(n.replace(/^(para|pra|de)\s+/i,'').replace(/[\s,.:;]+$/,''))).slice(0,60);return {n,trg:c.trg,steps:L}}
function cria(q,o){const x=X(),p={id:'pr'+Date.now().toString(36),n:q.n||'Processo novo',trg:q.trg||['hand','Quando alguém pede'],c:x.pr.length%5,on:1,runs:0,steps:q.steps||[],...(o||{})};x.pr.unshift(p);return p}
const apaga=p=>{const x=X();x.pr=x.pr.filter(z=>z!==p)};
const quemTx=p=>{const L=[...new Set(p.steps.map(s=>s[1].id==='Você'?'você':whoName(s[1]).split(' ')[0]))];return L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0]||''};
window.PRX={le,cria,apaga,sugere,passo,quemTx,COR,abre(id){abre();U.id=id;if(!st.route.startsWith('tarefas-processos'))go('tarefas-processos');setTimeout(()=>openDrawer({k:'pr',id}),st.route==='tarefas-processos'?0:60)}};

/* ---------- processo novo: uma caixa para contar, e pronto ---------- */
const EX={sabor:['Abrir a loja todo dia às 7h: ligar o forno, conferir a vitrine e a Paula abre o caixa','Quando chega um fornecedor: conferir a nota, guardar os produtos e avisar o Guilherme do que faltou'],viva:['Preparar as salas todo dia às 7h30: a Rosa confere o material, liga os aparelhos e avisa os médicos'],_:['Começar um projeto: juntar as ideias do cliente, dividir as tarefas e mandar o prazo para o cliente']};
DRAWERS['pr-novo']=d=>({t:'Processo novo',icon:'workflow',b:`<form class="pn" id="pn" data-form="pn"><div class="pn-h">${face(IARA,52)}<div><h3>Conte como é feito</h3><p>Do seu jeito, como você explicaria para alguém novo. A Iara separa os passos.</p></div></div>
 <label class="sr" for="pn-t">Conte como é feito</label><textarea class="inp" id="pn-t" rows="6" placeholder="${E((EX[O().id]||EX._)[0])}">${E(d.tx||'')}</textarea>${d.err?`<span class="err" id="pn-e">${ic('circle-alert','s')}Conte pelo menos o que é. Uma frase já basta.</span>`:''}
 <p class="pn-s">Quer ver como funciona?</p><div class="pn-x">${(EX[O().id]||EX._).map((x,i)=>`<button type="button" class="chip" data-act="pn-ex" data-i="${i}">${E(x.split(/[:]/)[0])}</button>`).join('')}</div></form>`,
 f:`<button class="btn g" data-act="pn-0">Escrever passo a passo</button><span style="flex:1"></span><button class="btn p" type="submit" form="pn">${ic('sparkles','s')}Montar os passos</button>`});
const nasce=(p,m,tx)=>{abre();U.id=p.id;openDrawer({k:'pr',id:p.id});if(!RM())document.querySelectorAll('#pe-l>li').forEach((l,i)=>l.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:320,delay:60+i*70,easing:EZ,fill:'backwards'}));
 toast(m,()=>{apaga(p);st.drawer=tx===undefined?null:{k:'pr-novo',tx};render()})};
Object.assign(A,{
 'pr-new'(){openDrawer({k:'pr-novo',tx:''});focusSoon('#pn-t')},
 'pn-ex'(el){const t=$('pn-t');t.value=(EX[O().id]||EX._)[+el.dataset.i];const e=$('pn-e');if(e)e.remove();t.focus()},
 'pn-0'(){const t=$('pn-t'),v=t?t.value:'',p=cria({n:'Processo novo'},{bl:1});nasce(p,'Processo criado',v);abre('n');pinta(p);const i=$('pe-ni');if(i){i.focus();i.select()}}
});
FORMS['pn']=()=>{const v=$('pn-t').value.trim();if(v.length<4){Object.assign(st.drawer,{tx:v,err:1});render();focusSoon('#pn-t');return}
 const q=le(v),s=q.steps.length;if(!s)q.steps=sugere(q.n);const p=cria(q);nasce(p,s?`${p.steps.length} passos montados. Confira quem faz cada um.`:'Sugeri os passos. Mude o que quiser.',v)};
/* aberto e largado sem nenhum passo: não vira cartão vazio */
const pg=PAGES['tarefas-processos'];PAGES['tarefas-processos']=()=>{const x=X();if(!(st.drawer&&st.drawer.k==='pr'))x.pr=x.pr.filter(p=>!(p.bl&&!p.steps.length));return pg()};
})();
