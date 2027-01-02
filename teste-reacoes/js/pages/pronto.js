/* Uma conta só do que falta para um IAgente ir ao ar.
   Quatro coisas são precisas: o trabalho, quem é, o que sabe e um lugar para atender. Todo o resto é opcional e nunca entra no número.
   Usam esta mesma conta: o cartão do Início, a página do IAgente, a janela de publicar, a criação, a Iara e o teste.
   Um lugar para atender só conta quando funciona de verdade: link criado, chat colado no site, número ou e-mail conectado. */
(()=>{
const E=x=>esc(x),o_=a=>a.pron==='ela'?'a':a.pron==='ele'?'o':'',O_=a=>o_(a).toUpperCase(),do_=a=>a.pron==='ela'?'da':a.pron==='ele'?'do':'de',ele=a=>a.pron==='ela'?'ela':'ele';
const com=a=>(o_(a)?o_(a)+' ':'')+a.name,Com=a=>(o_(a)?O_(a)+' ':'')+a.name;
const min=t=>t.charAt(0).toLowerCase()+t.slice(1),lista=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L[L.length-1],pl=(n,u,v)=>`${n} ${n===1?u:v}`;
const NC={portal:'Link para conversar',bolha:'Chat do site',wa:'WhatsApp',mail:'E-mail',tel:'Telefone',tg:'Telegram',slack:'Slack'};
const ligados=a=>Object.keys(NC).filter(k=>{try{return cnTabOn(a,CN(a),k)}catch(e){return false}});
const quer=a=>(a.b.onde.canais||[]).filter(c=>!c.ok&&c.id!=='site').map(c=>c.id);
function itens(a){const b=a.b,L=ligados(a),q=quer(a)[0],site=(b.onde.canais||[]).some(c=>c.id==='site');
 return [
  {k:'faz',n:'O trabalho',i:'list-checks',ok:b.faz.tarefas.length>0,tx:pl(b.faz.tarefas.length,'tarefa','tarefas'),v:'Nenhuma tarefa ainda',f:`Dizer o que ${ele(a)} faz`,b:'Dizer o trabalho'},
  {k:'quem',n:'Quem é',i:'id-card',ok:!!(a.name&&a.role&&b.quem.tom),tx:a.role,v:'Sem jeito de falar ainda',f:`Dizer como ${ele(a)} fala`,b:'Dizer quem é'},
  {k:'sabe',n:'O que sabe',i:'book-open',ok:b.sabe.itens.length>0,tx:pl(b.sabe.itens.length,'fonte','fontes'),v:'Nada para consultar ainda',f:'Dar um arquivo ou site para consultar',b:'Dar um arquivo'},
  {k:'onde',n:'Onde atende',i:'radio-tower',ok:L.length>0,tx:lista(L.map(k=>NC[k])),v:'Nenhum lugar ligado ainda',...(q==='wa'?{f:'Conectar o WhatsApp',b:'Conectar o WhatsApp',c:'wa'}:q==='mail'?{f:'Conectar o e-mail',b:'Conectar o e-mail',c:'mail'}:q==='tel'?{f:'Escolher o telefone',b:'Escolher o telefone',tab:'tel'}:site?{f:'Colar o chat no seu site',b:'Colar o chat no site',tab:'bolha'}:{f:'Escolher onde atender',b:'Escolher onde atender',tab:'home'})}]}
const falta=a=>itens(a).filter(x=>!x.ok);
/* opcional: aparece à parte, sem número e sem alerta */
function depois(a){const r=[],T=itens(a)[3];
 if(T.ok)quer(a).forEach(c=>r.push({t:c==='wa'?'Conectar o WhatsApp':c==='mail'?'Conectar o e-mail':'Escolher o telefone',k:'onde',c:c==='tel'?'':c,tab:c==='tel'?'tel':''}));
 if(T.ok&&(a.b.onde.canais||[]).some(c=>c.id==='site')&&!ligados(a).includes('bolha'))r.push({t:'Colar o chat no seu site',k:'onde',tab:'bolha'});
 (a.b.sozinho.rotinas||[]).filter(x=>!x.para).forEach(x=>r.push({t:`Dizer quem recebe: ${x.n}`,k:'sozinho'}));
 if(!a.photo)r.push({t:'Dar um rosto',foto:1});return r}
const curto=a=>{const n=falta(a).length;return n?`Falta${n>1?'m':''} ${pl(n,'coisa','coisas')}`:'Pronto para ir ao ar'};
const linha=a=>{const f=falta(a);return f.length===1?`Falta ${min(f[0].f)}`:f.length?curto(a):'Pronto para ir ao ar'};
const frase=a=>{const f=falta(a);return f.length?`${curto(a)} para ${com(a)} ir ao ar: ${lista(f.map(x=>min(x.f)))}.`:`${Com(a)} já pode ir ao ar.`};
/* o teste com situações prontas é recomendado e não entra na conta */
const marcaT=a=>JSON.stringify([a.b.faz,a.b.quem.tom]);
const teste=a=>{const t=(a.x||{}).tst;return t?{...t,velho:t.m!==marcaT(a),bem:t.r.filter(x=>x==='ok').length,de:t.r.length}:null};
const txTeste=a=>{const t=teste(a);return !t?'':t.velho?'Mudou depois do último teste':t.bem===t.de?`Foi bem nas ${t.de} situações de teste`:`Foi bem em ${t.bem} de ${t.de} situações de teste`};

/* ---------- desenho ---------- */
const barra=a=>`<span class="pto-b" aria-hidden="true">${itens(a).map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</span>`;
const ir=(a,x,cls,tx)=>`<button type="button" class="${cls}" data-act="pr-vai" data-id="${a.id}" data-k="${x.k||''}" data-c="${x.c||''}" data-tab="${x.tab||''}"${x.foto?' data-foto="1"':''}>${tx}</button>`;
const selo=a=>{const n=falta(a).length;return `<span class="tc-bd tc-bd-r${n?'':' ok'}" aria-hidden="true">${n?barra(a):ic('check','s')}<span>${n?curto(a):'Pronto'}</span></span>`};
const pilula=a=>{const n=falta(a).length;return `<button type="button" class="pto-pl${n?'':' ok'}" data-act="pr-ver" data-id="${a.id}">${n?barra(a):ic('check','s')}<span>${curto(a)}</span></button>`};
function cartao(a,ed){const I=itens(a),f=I.filter(x=>!x.ok),d=depois(a),t=teste(a),g=window.CRIAR&&CRIAR.de(a);
 return `<section class="pto" aria-labelledby="pto-t"><h3 id="pto-t">${f.length?`${curto(a)} para ${E(com(a))} ir ao ar.`:`${E(Com(a))} já pode ir ao ar.`}</h3>
 <ol class="pto-i">${I.map(x=>`<li class="${x.ok?'ok':''}"><span class="pto-m">${x.ok?ic('check','s'):''}</span><b>${x.n}</b><span>${E(x.ok?x.tx:x.f)}</span></li>`).join('')}</ol>
 <div class="pto-a">${!ed?lockBtn('Publicar',LOCK_EDIT,'s'):f.length?(g?`<button type="button" class="btn p" data-act="cr-retoma" data-id="${a.id}">Continuar a criação${ic('arrow-right','s')}</button>`:ir(a,f[0],'btn p',`${E(f[0].b)}${ic('arrow-right','s')}`)):`<button type="button" class="btn p" data-act="ag-publish" data-id="${a.id}">${ic('rocket','s')}Publicar</button>`}${f.some(x=>x.k==='faz')?'':`<button type="button" class="btn s" data-act="en-abre" data-id="${a.id}">${ic('play','s')}${t?'Testar de novo':'Testar antes'}</button>`}${t?`<span class="pto-te${!t.velho&&t.bem===t.de?' ok':''}">${ic(!t.velho&&t.bem===t.de?'circle-check':'circle-alert','s')}${txTeste(a)}</span>`:''}</div>
 ${ed&&d.length?`<div class="pto-d"><span>Se quiser, depois</span>${d.map(x=>ir(a,x,'pto-l',E(x.t))).join('')}</div>`:''}</section>`}
Object.assign(A,{
 'pr-ver'(el){const id=el.dataset.id;if(st.route!=='agente-'+id){go('agente-'+id);return}sqGo(id,'geral',false);setTimeout(()=>{const b=document.querySelector('.pto-a .btn');if(b)b.focus({preventScroll:true})},450)},
 'pr-vai'(el){const a=AG(el.dataset.id),{k,c,tab,foto}=el.dataset;if(st.modal){st.modal=null;render()}
  if(foto){A['ag-avatar']({dataset:{id:a.id}});return}if(c){CN(a).tab=c;render();A['ag-connect']({dataset:{id:a.id,c}});return}
  if(tab)CN(a).tab=tab;const vai=()=>A['ag-jump']({dataset:{to:'b-'+k}});if(st.route!=='agente-'+a.id){st.sqGo=k;go('agente-'+a.id)}else{render();vai();if(k==='sozinho'||k==='sabe')setTimeout(()=>{const s=document.querySelector(`#b-${k} button, #b-${k} select`);if(s)s.focus({preventScroll:true})},480)}}});

window.PRONTO={itens,falta,depois,curto,linha,frase,teste,txTeste,marcaT,cartao,selo,pilula,ligados,nomes:NC,por:a=>lista(ligados(a).map(k=>({portal:'pelo link',bolha:'pelo chat do site',wa:'pelo WhatsApp',mail:'por e-mail',tel:'por telefone'})[k]||'pelo '+NC[k])),com,Com,ele,do_,
 ready(a){const I=itens(a),ok={sozinho:true};I.forEach(x=>ok[x.k]=x.ok);return {ok,miss:I.filter(x=>!x.ok).map(x=>[x.k,x.f,x]),n:I.filter(x=>x.ok).length}},
 janela(a){const f=falta(a),t=teste(a);return f.length?{t:`${curto(a)} para ${com(a)} ir ao ar`,b:`<div class="pto-j">${f.map(x=>`<div><div class="tx"><b>${x.n}</b><span>${x.v}</span></div>${ir(a,x,'btn p sm',E(x.b))}</div>`).join('')}</div>`,f:`<button class="btn g" data-act="closemodal">Agora não</button>`}
  :null}};
})();
