/* v3.12.3 emojis no estilo 3D da Microsoft (Fluent, licença MIT) em qualquer aparelho.
   Troca cada emoji conhecido por um recorte da folha img/emoji-fluent.webp.
   O caractere fica dentro do recorte, transparente: copiar, buscar e ler em voz alta continuam funcionando. */
(function(){
 if(!window.FE)return;
 /* v3.12.4: em iPhone, iPad e Mac o próprio sistema já mostra os emojis da Apple, então nada é trocado.
    Nos outros aparelhos (Android, Windows, Linux) entra o Fluent 3D, o mais parecido com o iOS que tem licença livre.
    Teste: ?emoji=fluent ou ?emoji=apple no endereço força um dos dois. */
 const ua=navigator.userAgent||'',force=(location.search.match(/emoji=(apple|fluent)/)||[])[1];
 const APPLE=force?force==='apple':/iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua);
 document.documentElement.classList.add(APPLE?'emo-apple':'emo-fluent');
 window.FE_MODE=APPLE?'apple':'fluent';
 if(APPLE)return;
 const keys=Object.keys(FE).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 const RX=new RegExp(keys.join('|'),'g');
 const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|TITLE|CODE|PRE)$/;
 const C=FE_COLS,R=FE_ROWS;
 function span(e){const i=FE[e],x=i%C,y=Math.floor(i/C);const s=document.createElement('span');s.className='fe';s.setAttribute('role','img');s.setAttribute('aria-label',e);s.style.backgroundPosition=`${(x/(C-1)*100).toFixed(4)}% ${(y/(R-1)*100).toFixed(4)}%`;s.textContent=e;return s}
 function fix(el){if(!el)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentNode;if(!p||SKIP.test(p.nodeName)||p.isContentEditable||p.closest&&p.closest('.fe,[data-fe-off]'))return NodeFilter.FILTER_REJECT;RX.lastIndex=0;return RX.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});const L=[];let n;while(n=w.nextNode())L.push(n);
  for(const t of L){const v=t.nodeValue,f=document.createDocumentFragment();let last=0;RX.lastIndex=0;let m;while(m=RX.exec(v)){if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));f.appendChild(span(m[0]));last=m.index+m[0].length}if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));t.parentNode.replaceChild(f,t)}}
 window.feFix=fix;
 let q=false;const run=()=>{q=false;fix(document.body)};
 const mo=new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(run)}});
 const start=()=>{fix(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
