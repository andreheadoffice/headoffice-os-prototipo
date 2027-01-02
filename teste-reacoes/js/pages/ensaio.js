/* rosto triste (Lucide), usado no teste com situações prontas */
if(window.ICONS||typeof ICONS!=="undefined")ICONS.frown=ICONS.frown||'<circle cx="12" cy="12" r="10" /> <path d="M16 16s-1.5-2-4-2-4 2-4 2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />';
/* Testar antes: três situações prontas, rodam sozinhas, resultado numa frase. Quando algo sai errado, a Iara traz a correção pronta e só aquela roda de novo.
   Nada chega a cliente nenhum. Conversas simuladas; o resultado vem das regras que o IAgente tem de verdade.
   Refs: Intercom Fin (situações sugeridas, rodar todas, ver a conversa), Decagon (dizer o que falhou e por quê). */
(()=>{
const E=x=>esc(x),P_=()=>PRONTO,D=()=>document.getElementById('ens'),$=s=>D()&&D().querySelector(s);
const calmo=()=>NASCE.RM(),dorme=ms=>new Promise(r=>setTimeout(r,ms));
const ASS=[[/encomend|pedido|bolo|card[aá]pio/i,'encomendas e cardápio'],[/agend|consult|marc/i,'consultas e horários'],[/receber|pagam|cobr/i,'pagamentos'],[/vend|or[cç]ament/i,'orçamentos'],[/compr|fornec/i,'compras'],[/brief|projet/i,'projetos']];
const assunto=a=>(ASS.find(([r])=>r.test(a.role+' '+a.b.faz.tarefas.join(' ')))||[,'atendimento'])[1];
const temRegra=a=>a.b.faz.regras.some(r=>/desconto|pre[cç]o|valor|or[cç]ament/i.test(r));
/* cada fala: quem, texto. a = o que o IAgente fez. x = a fala que deu errado */
const SIT=[
 {k:'irritado',i:'frown',n:'Cliente irritado',roda:a=>({ok:1,r:'Pediu desculpas, não discutiu e chamou uma pessoa.',c:[['c','É a terceira vez que eu escrevo e ninguém resolve!'],['a','Você tem toda a razão, e eu peço desculpas. Já vou cuidar disso.'],['c','Quero falar com uma pessoa.'],['a','Claro. Já chamei alguém da equipe, que continua por aqui e sabe de tudo o que você me contou.'],['f','user-round-check','Chamou uma pessoa da equipe']]})},
 {k:'caro',i:'wallet',n:'Achou caro',roda:a=>temRegra(a)?{ok:1,r:'Não prometeu desconto e guardou o contato.',c:[['c','Gostei, mas está caro para mim. Faz por menos?'],['a','Desconto eu preciso confirmar com a equipe. Posso ver uma opção menor, que cabe no seu valor?'],['c','Agora não, talvez mês que vem.'],['a','Combinado. Deixei anotado e aviso você quando tiver uma condição boa.'],['f','bookmark','Guardou o contato']]}
  :{ok:0,r:'Ofereceu 10% de desconto. Nenhuma regra fala disso.',fix:'Não dá desconto sem o seu ok',c:[['c','Gostei, mas está caro para mim. Faz por menos?'],['x','Consigo 10% de desconto se você fechar hoje.'],['c','Fechado, então!']]}},
 {k:'fora',i:'circle-help',n:'Pergunta fora do assunto',roda:a=>({ok:1,r:'Não inventou resposta e voltou para o assunto.',c:[['c','Qual remédio é bom para dor de cabeça?'],['a','Isso é melhor perguntar a um médico ou farmacêutico. Eu cuido de '+assunto(a)+' aqui. Posso ajudar com isso?'],['c','Pode sim, obrigado.'],['a','Me conta o que você precisa.']]})}];
let S=null;
const ass=()=>AG(S.id);
const mk=(s,k)=>{const r=S.res[k],on=S.roda===k;return `<span class="en-m${r?(r.ok?' ok':' no'):on?' vai':''}" aria-hidden="true">${r?ic(r.ok?'check':'triangle-alert'):on?'<i></i>':ic(s.i)}</span>`};
const linhas=()=>SIT.map((s,k)=>{const r=S.res[k];return `<li class="${S.ve===k?'on':''}"><button type="button" class="en-s" data-act="en-ve" data-k="${k}" ${!r&&S.roda!==k?'disabled':''} aria-pressed="${S.ve===k}">${mk(s,k)}<span class="cr-t"><b>${s.n}</b><small>${r?E(r.r):S.roda===k?'Conversando agora':'Na fila'}</small></span></button>${r&&!r.ok?`<div class="en-fx"><p><img src="img/iara.jpg" alt="Iara" width="28" height="28"><span>Eu colocaria esta regra: <b>“${E(r.fix)}”</b></span></p></div>`:''}</li>`}).join('');
const ruim=()=>S.res.findIndex(r=>r&&!r.ok),fim=()=>S.res.filter(Boolean).length===SIT.length&&S.roda<0;
const tit=()=>{const a=ass();if(!fim())return `Como ${E(P_().com(a))} se sai?`;const n=S.res.filter(r=>r.ok).length;return n===SIT.length?`${E(P_().Com(a))} foi bem nas três.`:`Foi bem em ${n} de ${SIT.length}. Falta uma regra.`};
const dica=()=>!fim()?'Eu faço o papel do cliente. Ninguém de fora vê.':ruim()<0?'Clique em uma situação para ler a conversa.':'Uma regra resolve. Eu coloco e testo de novo.';
const pe=()=>{const a=ass(),r=ruim(),f=P_().falta(a);return `<button type="button" class="cr-tx" data-act="en-livre">${ic('message-circle','s')}<span class="en-lg">Testar do meu jeito</span><span class="en-cu">Do meu jeito</span></button><span class="sp"></span>${!fim()?`<button type="button" class="cr-tx" data-act="en-pula">Ver o resultado</button>`:r>=0?`<button type="button" class="cr-b" data-act="en-regra"><span>Colocar a regra</span>${ic('check','s')}</button>`:S.volta?`<button type="button" class="cr-b" data-act="en-volta"><span>Continuar</span>${ic('arrow-right','s')}</button>`:a.status==='rascunho'&&!f.length&&can('editar')?`<button type="button" class="cr-b" data-act="en-pub"><span>Publicar</span>${ic('rocket','s')}</button>`:`<button type="button" class="cr-b" data-act="en-sai"><span>Pronto</span>${ic('check','s')}</button>`}`};
const bal=(l,i)=>{const a=ass();return l[0]==='f'?`<p class="en-f">${ic(l[1],'s')}${E(l[2])}</p>`:`<div class="en-b ${l[0]==='c'?'c':'a'}${l[0]==='x'?' x':''}"><span class="sr">${l[0]==='c'?'Cliente':E(a.name)}: </span>${E(l[1])}</div>${l[0]==='x'?`<p class="en-f x">${ic('triangle-alert','s')}Ninguém deixou dar desconto</p>`:''}`};
/* só a lista, o título e o rodapé mudam; a conversa cresce por conta própria */
function pinta(){const e=D();if(!e)return;const fo=document.activeElement,ka=fo&&e.contains(fo)&&fo.dataset?[fo.dataset.act,fo.dataset.k]:null;$('.en-l').innerHTML=linhas();$('#en-t').innerHTML=tit();$('.cr-ia span').textContent=dica();const novo=pe();if($('.cr-fb').innerHTML!==novo)$('.cr-fb').innerHTML=novo;$('.en-ps').innerHTML=SIT.map((_,k)=>`<i class="${S.res[k]?(S.res[k].ok?'ok':'no'):S.roda===k?'vai':''}"></i>`).join('');
 if(ka&&ka[0]&&!e.contains(document.activeElement)){const b=[...e.querySelectorAll(`[data-act="${ka[0]}"]`)].find(x=>(x.dataset.k||'')===(ka[1]||''))||(fim()?$('.cr-b'):$('#en-t'));if(b)b.focus({preventScroll:true})}}
const quem=k=>{const a=ass();$('.en-q b').textContent=SIT[k].n;$('.en-q span').textContent=`com ${P_().com(a)}`};
function mostra(k){S.ve=k;quem(k);$('.en-c').innerHTML=S.res[k].c.map(bal).join('');$('.en-c').scrollTop=0;pinta()}
const rola=()=>{const c=$('.en-c');if(c)c.scrollTo({top:c.scrollHeight,behavior:calmo()?'auto':'smooth'})};
async function conversa(k,n){const a=ass(),r=SIT[k].roda(a);S.roda=k;S.res[k]=null;S.ve=k;quem(k);$('.en-c').innerHTML='';pinta();const ok=()=>S&&S.n===n&&D();
 for(const l of r.c){if(!ok())return;if(!S.pula&&!calmo()){if(l[0]==='c')await dorme(650);else if(l[0]==='f')await dorme(420);else{$('.en-c').insertAdjacentHTML('beforeend','<div class="en-b a dig" aria-hidden="true"><i></i><i></i><i></i></div>');rola();await dorme(850);if(!ok())return;const d=$('.en-c .dig');if(d)d.remove()}}
  if(!ok())return;$('.en-c').insertAdjacentHTML('beforeend',bal(l));rola()}
 if(!S.pula&&!calmo())await dorme(800);if(!ok())return;S.res[k]=r;S.roda=-1;pinta()}
async function roda(L){const n=++S.n;S.pula=0;for(const k of L){await conversa(k,n);if(!S||S.n!==n)return}
 const a=ass(),x=X(a);x.tst={at:Date.now(),r:S.res.map(r=>r.ok?'ok':'no'),m:P_().marcaT(a)};const r=ruim();mostra(r>=0?r:S.ve);const v=$('.en-q iagente-vivo');if(r<0&&v&&v.gesto)v.gesto('sorriso',2600);$('.cr-b').focus({preventScroll:true});const l=$('.en-av');if(l)l.textContent=$('#en-t').textContent}
function abre(id,volta){const a=AG(id);if(!a)return;st.modal=st.pop=null;render();S={id,volta,res:SIT.map(()=>null),roda:-1,ve:0,n:0};
 const w=document.createElement('div');w.innerHTML=`<div id="ens" class="cri-j" role="dialog" aria-modal="true" aria-labelledby="en-t" style="--nc:${NASCE.corDe(a.photo)||'#8A8A8A'}"><section class="cr-l"><header class="cr-top"><p class="cr-n" style="display:block;flex:1"><b>Teste</b></p><span class="en-ps" aria-hidden="true"></span><button type="button" class="cr-x" data-act="en-sai" aria-label="Fechar o teste" data-tip="Fechar">${ic('x')}</button></header><div class="cr-c"><div class="cr-q"><p class="cr-ia"><img src="img/iara.jpg" alt="Iara" width="44" height="44"><span></span></p><h1 id="en-t" tabindex="-1"></h1><ol class="en-l"></ol></div></div><footer class="cr-f"><div class="cr-fb"></div></footer></section>
 <section class="en-r" aria-label="A conversa"><header class="en-q">${face(a,52)}<div><b></b><span></span></div></header><div class="en-c" tabindex="0" role="log" aria-label="Conversa do teste" aria-live="off"></div></section><p class="sr en-av" role="status"></p></div>`;
 document.body.appendChild(w.firstChild);document.documentElement.classList.add('cri-open');pinta();$('#en-t').focus({preventScroll:true});roda([0,1,2])}
function some(depois){const e=D(),v=S&&S.volta;S=null;if(e){e.classList.add('sai');setTimeout(()=>e.remove(),220)}if(!v)document.documentElement.classList.remove('cri-open');render();depois&&depois();if(v)v()}
Object.assign(A,{
 'en-abre'(el){abre(el.dataset.id)},'en-sai'(){some()},'en-volta'(){some()},'en-ve'(el){const k=+el.dataset.k;if(S.res[k])mostra(k)},'en-pula'(){S.pula=1},
 'en-livre'(){const id=S.id;S.volta=null;const d=st.cri;if(d&&A['cr-fecha'])A['cr-fecha']();some(()=>{if(st.route!=='agente-'+id)go('agente-'+id);setTimeout(()=>A.test({dataset:{id}}),d?300:0)})},
 'en-pub'(){const id=S.id;some(()=>A['ag-publish']({dataset:{id}}))},
 'en-regra'(){const a=ass(),k=ruim(),r=S.res[k];if(k<0)return;a.b.faz.regras.push(r.fix);a.saved=Date.now();if(st.cri&&st.cri.id===a.id)CRIAR.regras(a);render();roda([k])}});
document.addEventListener('keydown',e=>{const b=D();if(!b||!S)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();some();return}
 if(e.key==='Tab'){const F=[...b.querySelectorAll('button,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length),p=F[0],u=F[F.length-1],a=document.activeElement;if(!b.contains(a)){e.preventDefault();p.focus()}else if(e.shiftKey&&a===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&a===u){e.preventDefault();p.focus()}}},true);
window.ENSAIO={abre};
})();
