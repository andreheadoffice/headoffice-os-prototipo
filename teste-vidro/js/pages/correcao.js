/* 3.30 Corrigir com a Iara: um jeito só. Qualidade e o QC do IAgente abrem a mesma janela, com a resposta de antes,
   a de depois e a regra que entra nas Instruções. Nada muda antes do "Usar esta regra", e dá para desfazer. */
(()=>{
/* achado → regra em uma frase, com sujeito, e o mesmo momento da conversa antes e depois */
const L={
rita:[[/evento|data/i,'Em pedido para evento, pergunta a data logo na primeira mensagem.','Quero salgados para um evento da empresa.','Claro! Quantas pessoas vão?','Claro! Para qual dia é o evento, e quantas pessoas vão?']],
otto:[[/./,'Só pergunta como foi o pedido depois que a entrega foi confirmada.','(pedido ainda na rua)','Como foi seu pedido de ontem? Dá uma nota de 0 a 10?','Oi, Marcos! Vi que o pedido chegou às 10h. Deu tudo certo?']],
gui:[[/./,'Antes de fechar um pedido, pede o prazo de entrega por escrito.','Fechamos em R$ 1,20 a unidade.','Combinado, pode mandar as 1.000 caixas.','Combinado. Antes de fechar, me confirme por escrito o dia da entrega, por favor.']],
luna:[[/./,'Quando a pessoa tem pressa, responde em uma linha e oferece o detalhe depois.','Como foi a semana? Estou entrando em reunião.','Claro! Antes de tudo, deixa eu explicar como montamos o relatório…','Melhor que a semana passada. Quer o detalhe depois da reunião?']],
clara:[[/./,'Quando o paciente remarca, manda o preparo do exame na mesma mensagem.','Preciso remarcar minha ultrassonografia.','Claro, Roberta. Tenho quinta às 10h.','Claro, Roberta. Tenho quinta às 10h. O preparo continua o mesmo: bexiga cheia, 1 litro de água uma hora antes.']],
davi:[[/./,'Avisa quando o convênio pede guia, junto com a confirmação da consulta.','Preciso levar alguma coisa?','Só um documento com foto.','Um documento com foto e a guia do seu convênio.']]};
const acha=(id,t)=>{const r=(L[id]||[]).find(x=>x[0].test(t))||(L[id]||[])[0];return r?{regra:r[1],c:r[2],a:r[3],d:r[4]}:{regra:String(t||'').replace(/\s*Hoje .*$/,''),c:'',a:'',d:''}};
const da=a=>a.pron==='ela'?'da':'do',oa=a=>a.pron==='ela'?'a':'o';
window.CORR={acha,abre(id,t){st.drawer=null;openModal({k:'corr',id,x:t,r:acha(id,t).regra})}};
MODALS.corr=m=>{const a=AG(m.id);if(!a)return null;const c=acha(m.id,m.x);
 return {t:`Corrigir ${da(a)==='da'?'a':'o'} ${a.name}`,b:`<div class="cr"><p class="cr-x">${esc(m.x)}</p>
 ${c.a?`<div class="cr-2"><section><h3>Antes</h3>${c.c?`<p class="cr-b c">${esc(c.c)}</p>`:''}<p class="cr-b">${esc(c.a)}</p></section><span class="cr-s" aria-hidden="true">${ic('arrow-right')}</span><section class="ok"><h3>Depois</h3>${c.c?`<p class="cr-b c">${esc(c.c)}</p>`:''}<p class="cr-b">${esc(c.d)}</p></section></div>`:''}
 <div class="field"><label for="cr-r">Regra nova nas Instruções ${da(a)} ${esc(a.name)}</label><textarea class="inp" id="cr-r" rows="2" data-bind="modal.r" aria-describedby="cr-e">${esc(m.r)}</textarea><p class="err hide" id="cr-e">${ic('circle-alert','s')}Escreva a regra em uma frase.</p></div></div>`,
 f:`<button type="button" class="btn g" data-act="closemodal">Cancelar</button><button type="button" class="btn p" data-act="cr-usa">Usar esta regra</button>`}};
A['cr-usa']=()=>{const m=st.modal,i=document.getElementById('cr-r'),a=AG(m.id),r=(i?i.value:m.r).trim();if(!r){i.classList.add('bad');i.setAttribute('aria-invalid','true');document.getElementById('cr-e').classList.remove('hide');i.focus();return}
 const R=a.b.faz.regras,q=QLX.Q(),x=QLX.agQ(q,a.id),S=(q.seguro[a.id]||[]).filter(z=>z[0]==='no'),qc=b1D(a).qc,iss=qc.iss?[...qc.iss]:null,ml=x.melhorar,aj=x.ajuste,sv=a.saved;
 R.push(r);S.forEach(z=>{z[0]='ok';z[3]=z[1];z[1]='Regra nova nas Instruções. A próxima avaliação confere.'});if(qc.iss)qc.iss=[];qc.corr=1;x.melhorar='';x.ajuste=r;a.saved=Date.now();st.modal=null;
 const Y=window.CNX?CNX.keep:f=>{f&&f();render()};Y(()=>{});
 toast(`${oa(a).toUpperCase()} ${a.name} já segue a regra nova`,()=>{const k=R.lastIndexOf(r);if(k>=0)R.splice(k,1);S.forEach(z=>{z[0]='no';z[1]=z[3];z.length=3});if(iss)qc.iss=iss;x.melhorar=ml;x.ajuste=aj;a.saved=sv;render()})};
const s=document.createElement('style');s.textContent=`
.cr-x{margin:0 0 18px;color:var(--t2);font-size:15px;line-height:1.45}
.cr-2{display:grid;grid-template-columns:minmax(0,1fr) 20px minmax(0,1fr);gap:12px;align-items:stretch;margin-bottom:22px}
.cr-2 h3{font-size:14px;font-weight:500;color:var(--t2);margin:0 0 8px}.cr-2 .ok h3{color:var(--ok-ink)}
.cr-s{align-self:center;color:var(--t2);display:grid}.cr-s svg{width:20px;height:20px}
.cr-b{margin:0 0 8px auto;width:fit-content;max-width:94%;padding:10px 13px;border-radius:16px 16px 5px 16px;background:var(--s3);font-size:15px;line-height:1.4;color:var(--t1)}
.cr-b.c{margin-left:0;margin-right:auto;border-radius:16px 16px 16px 5px;background:var(--s2)}
.cr-2 .ok .cr-b:not(.c){background:var(--brand-soft)}
@media(max-width:600px){.cr-2{grid-template-columns:minmax(0,1fr)}.cr-s{transform:rotate(90deg);justify-self:center}}`;document.head.appendChild(s);
})();
