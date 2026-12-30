/* v3.15 Conversas › Canais: todos os canais do escritório e quem responde em cada um, num lugar só. Dados fictícios. */
{
const {head}=window.CVX;
const css=document.createElement('style');css.textContent=`
.chn-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:22px}
.chn{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.chn-t{display:flex;align-items:center;gap:10px;min-width:0}
.chn-t b{font-size:15px;font-weight:600;display:block}
.chn-t .small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:767px){.chn-t .small{white-space:normal}}
.chn-t>div{min-width:0;flex:1}
.chn-n{display:flex;align-items:baseline;gap:6px}.chn-n b{font-size:22px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.chn-n span{font-size:12.5px;color:var(--t3)}
.chn-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--line);padding-top:10px;margin-top:auto;min-height:38px}
.chn-st{font-size:12.5px;display:inline-flex;align-items:center;gap:6px;color:var(--t2);white-space:nowrap}
.chn-st::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--t4)}
.chn-st.on::before{background:var(--brand)}
.chn-none{font-size:12.5px;color:var(--warn-ink);display:flex;gap:6px;align-items:flex-start;line-height:1.35}
.chn-none svg{flex:none;margin-top:1px}
.chm-wrap{background:var(--s1);border:1px solid var(--line);border-radius:var(--r4);overflow:hidden}
.chm-h{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid var(--line)}
.chm-h b{font-size:15px;flex:1}
.chm{width:100%;border-collapse:collapse}
.chm th{font-size:12.5px;font-weight:500;color:var(--t3);text-align:center;padding:10px 8px;border-bottom:1px solid var(--line)}
.chm th:first-child{text-align:left;padding-left:18px}
.chm th .brd{margin:0 auto 4px;display:grid}
.chm td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:center;vertical-align:middle}
.chm tr:last-child td{border-bottom:0}
.chm td:first-child{text-align:left;padding-left:18px}
.chm-ag{display:flex;align-items:center;gap:10px;min-width:0;text-decoration:none;color:inherit}
.chm-ag b{display:block;font-size:14px;font-weight:500}
.chm-ag .small{display:block}
.cell{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;min-width:44px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:500;color:var(--t2);border:1px dashed var(--t4);transition:background .15s,border-color .15s,color .15s,transform .15s}
.cell:hover{border-color:var(--t3);color:var(--t2)}
.cell:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.cell:active{transform:scale(.96)}
.cell.on{border:1px solid transparent;background:var(--brand-soft);color:var(--brand-ink)}
.cell.wait{border:1px solid transparent;background:var(--warn-soft);color:var(--warn-ink)}
.cell[aria-disabled="true"]{cursor:not-allowed;opacity:.55}
.cell svg{width:14px;height:14px}
.cell .lb{display:inline}.cell .lb:empty{display:none}
.chm-st{font-size:11.5px;font-weight:500;padding:1px 7px;border-radius:999px;background:var(--s3);color:var(--t15,#D4D4D4);margin-left:6px;white-space:nowrap}
.chm-lg{display:flex;gap:16px;flex-wrap:wrap;padding:12px 18px;border-top:1px solid var(--line);font-size:12.5px;color:var(--t3)}
.chm-lg span{display:inline-flex;align-items:center;gap:6px}
.chm-lg i{width:10px;height:10px;border-radius:50%;display:inline-block}
.cell.pulse{animation:cPulse .5s cubic-bezier(.2,.8,.2,1)}
@keyframes cPulse{40%{transform:scale(1.12)}}
@media(max-width:1279px){.chn-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.cell .lb{display:none}}
@media(max-width:767px){.chn-grid{grid-template-columns:1fr;gap:8px}.chn{flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px}.chn-t{flex:1}.chn-t .brd{--s:32px!important}.chn-n{display:none}.chn-ft{border:0;padding:0;margin:0;min-height:0}.chn-ft .chn-st{display:none}.chn-none{flex-basis:100%;order:9}.chm-h{flex-wrap:wrap;gap:4px}.chm-h b{flex-basis:100%}.chm thead{display:none}.chm,.chm tbody,.chm tr{display:block}.chm tr{padding:14px 16px;border-bottom:1px solid var(--line)}.chm td{display:inline-block;border:0;padding:4px 4px 0 0}.chm td:first-child{display:block;padding:0 0 8px}.cell .lb{display:inline}.cell::before{content:attr(data-ch);font-weight:400;color:inherit;opacity:.85;margin-right:2px}}
html.lg :is(.chn,.chm-wrap){background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.02) 55%),rgba(24,24,26,.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border-color:rgba(255,255,255,.12)!important}
`;document.head.appendChild(css);

const CHS=[['wa','whatsapp','WhatsApp'],['ig','instagram','Instagram'],['site','site','Chat do site'],['mail','email','E-mail'],['tel','telefone','Telefone']];
const AGID=['wa','site','mail','tel'];/* estes também aparecem na página de cada IAgente */
const slug=n=>n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
function seed(o){const s=slug(o.name);
 const conn={wa:{on:1,id:'(31) 90000-1003',wk:148},ig:{on:1,id:'@'+s,wk:63},site:{on:1,id:s+'.com.br',wk:91},mail:{on:1,id:'contato@'+s+'.com.br',wk:27},tel:(t=>t?{on:1,id:t.num,wk:12}:{on:0,id:'Precisa de um número',wk:0})(window.CNX&&CNX.S().tel[0])};
 const ig={};o.agents.forEach((a,i)=>{ig[a.id]=i===0||a.id==='rita'});return {conn,ig}}
const X=()=>store('chn',seed);
const has=(a,k)=>{if(k==='tel'&&window.CNX&&CNX.S().tel[0])return CNX.S().tel.some(t=>t.recebe===a.id)?{ok:true}:null;if(k==='ig')return X().ig[a.id]?{ok:true}:null;return a.b.onde.canais.find(c=>c.id===k)||null};
const stateOf=(a,k)=>{const c=has(a,k),x=X();if(!c)return 'off';if(!x.conn[k].on||!c.ok)return 'wait';return 'on'};
const live=a=>a.status==='noar'||a.status==='precisa';
const who=k=>O().agents.filter(a=>stateOf(a,k)==='on'&&live(a));
/* quem não muda configurações vê tudo, com o motivo escrito */
const trava=()=>`Só donos e admins mudam os canais. Fale com ${O().owner}.`;
const nChan=a=>CHS.filter(([k])=>stateOf(a,k)==='on').length;

PAGES['conversas-canais']=()=>{const o=O(),x=X();
 const cards=CHS.map(([k,b,n])=>{const c=x.conn[k],W=who(k);return `<section class="chn" aria-label="${n}"><div class="chn-t">${brand(b,36)}<div><b>${n}</b><span class="small">${esc(c.id)}</span></div></div>
  ${c.on?`<div class="chn-n"><b>${window.HN?HN.conversas({dias:7}).porCanal[b]||0:c.wk}</b><span>conversas em 7 dias</span></div>`:`<div class="chn-n"><b>—</b><span>ainda não conectado</span></div>`}
  ${c.on&&!W.length?`<div class="chn-none">${ic('triangle-alert','s')}<span>Nenhum IAgente responde aqui. As mensagens vão direto para a Fila.</span></div>`:''}
  <div class="chn-ft">${c.on?`<span class="chn-st on">Conectado</span><span class="pj-stack" data-tip="${W.map(a=>a.name).join(', ')||'Ninguém'}">${W.slice(0,3).map(a=>face(a,24)).join('')}${W.length>3?`<span class="ini" style="width:24px;height:24px;font-size:10px">+${W.length-3}</span>`:''}</span>`:`<span class="chn-st">Desconectado</span>${can('editar')?`<button class="btn s sm" data-act="chn-conn" data-k="${k}">${ic('plug','s')}Conectar</button>`:lockBtn('Conectar',trava(),'s sm')}`}</div></section>`}).join('');
 const rows=o.agents.map(a=>`<tr class="${live(a)?'':'dim'}"><td><a class="chm-ag" href="#agente-${a.id}">${face(a,34)}<span><b>${esc(a.name)}${live(a)?'':`<span class="chm-st">${STAT[a.status][1]}</span>`}</b><span class="small">${esc(a.role)}</span></span></a></td>${CHS.map(([k,,n])=>{const s=stateOf(a,k),dis=!x.conn[k].on;
  const lab={on:a.status==='rascunho'?['clock','Começa ao publicar']:a.status==='pausado'?['pause','Volta ao reativar']:['check','Responde'],wait:['plug','Falta conectar'],off:['plus','']}[s];/* 3.29-p4 · rascunho e pausa não aparecem respondendo */
  if(!can('editar'))return `<td><span class="cell so ${s==='off'?'':s}">${s==='off'?`<span class="sr">Não responde</span>`:ic(lab[0])+`<span class="lb">${lab[1]}</span>`}</span></td>`;return `<td><button class="cell ${s==='off'?'':s}" data-act="chn-cell" data-id="${a.id}" data-k="${k}" data-ch="${n}" ${dis?'aria-disabled="true"':''} aria-label="${esc(a.name)} no ${n}: ${s==='on'?'responde':s==='wait'?'falta conectar':'não responde'}" data-tip="${dis?`Conecte o ${n} primeiro`:s==='on'?'Clique para tirar':s==='wait'?'Clique para conectar':'Clique para responder aqui'}">${ic(lab[0])}${lab[1]?`<span class="lb">${lab[1]}</span>`:''}</button></td>`}).join('')}</tr>`).join('');
 return head('conversas-canais')+`<div class="chn-grid">${cards}</div>
 <div class="chm-wrap"><div class="chm-h"><b>Quem responde onde</b>${can('editar')?'<span class="small">Clique para ligar ou tirar um IAgente de um canal.</span>':`<span class="small chm-lk">${ic('lock','s')}<span>${esc(trava())}</span></span>`}</div>
 <div style="overflow-x:auto"><table class="chm"><thead><tr><th>IAgente</th>${CHS.map(([,b,n])=>`<th>${brand(b,22)}${n}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
 <div class="chm-lg"><span><i style="background:var(--brand)"></i>Responde</span><span><i style="background:var(--warn)"></i>Escolhido, falta conectar</span><span><i style="border:1px dashed var(--t3)"></i>Não responde</span><span>${ic('info','s')}Quem está pausado, em rascunho ou com erro fica marcado ao lado do nome e só responde quando voltar ao ar.</span></div></div>`};

Object.assign(A,{
 'chn-cell'(el){if(!can('editar')){toast(trava());return}if(el.getAttribute('aria-disabled')==='true'){const n=CHS.find(c=>c[0]===el.dataset.k)[2];toast(`Conecte o ${n} primeiro, no cartão lá em cima.`);return}
  const a=AG(el.dataset.id),k=el.dataset.k,x=X(),n=CHS.find(c=>c[0]===k)[2],s=stateOf(a,k);
  if(k==='tel'&&window.CNX&&CNX.S().tel[0]){if(s==='on')toast(`${a.name} atende o telefone. Escolha outro IAgente para trocar.`);else A['cnx-tag']({dataset:{t:CNX.S().tel[0].id,ag:a.id}});return}
  const snap=k==='ig'?x.ig[a.id]:JSON.stringify(a.b.onde.canais);
  const undo=()=>{if(k==='ig')x.ig[a.id]=snap;else a.b.onde.canais=JSON.parse(snap);render()};
  if(k==='ig'){x.ig[a.id]=!x.ig[a.id]}
  else if(s==='off'){a.b.onde.canais.push({id:k,n,ok:true})}
  else if(s==='wait'){a.b.onde.canais.find(c=>c.id===k).ok=true}
  else{a.b.onde.canais=a.b.onde.canais.filter(c=>c.id!==k)}
  const ns=stateOf(a,k);render();const b=document.querySelector(`.cell[data-id="${a.id}"][data-k="${k}"]`);if(b)b.classList.add('pulse');
  const left=who(k).length;
  toast(ns==='on'?`${a.name} agora responde no ${n}${live(a)?'':' quando voltar ao ar'}`:`${a.name} saiu do ${n}${left?'':'. Ninguém responde mais lá: vai para a Fila'}`,undo)},
 'chn-conn'(el){if(!can('editar')){toast(trava());return}const k=el.dataset.k,x=X(),n=CHS.find(c=>c[0]===k)[2];confirmBox({t:`Conectar o ${n}?`,body:k==='tel'?'No OS, aqui você escolhe um número novo ou traz o seu. No protótipo, simulamos um número de teste.':`No OS, aqui abre a conexão com o ${n}. No protótipo, simulamos a conexão.`,ok:'Conectar'},()=>{const c=x.conn[k];c.on=1;if(k==='tel')c.id='(31) 90000-1005 · teste';render();toast(`${n} conectado. Agora escolha quem responde nele.`,()=>{c.on=0;if(k==='tel')c.id='Precisa de um número';render()})})}
});
Object.assign(TITLES,{'conversas-canais':'Canais'});
SEARCH.push(()=>[['conversas-canais','Canais: quem responde onde','plug','Conversas']]);
}
