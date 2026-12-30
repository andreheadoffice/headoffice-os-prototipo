/* 3.26 · Trazer um IAgente de outra plataforma (pedido do Marco na reunião de 28/12/2026, prioridade dele).
   Três passos: de onde ele vem, como trazer (o passo a passo daquela plataforma ao lado do campo de texto e dos arquivos),
   e a Iara monta, com a revisão do que veio e do que não veio. Nada é criado antes de "Criar rascunho".
   Refs: Notion Importar (origens com logo em dois grupos, passo a passo por origem, limites e o que não vem),
   guia de migração de GPT do MindStudio (o que copiar do ChatGPT), Typebot, Blip e Wati (onde fica o Exportar),
   inventário de migração do Voiceflow (cada parte com o que veio, o que muda e o que não vem). Estudo em reuniao-2026-12-28/estudo/importar-iagente.md */
{
const SRC=[
 /* g: 'ia' copia-se de um assistente de IA; 'bot' exporta-se um arquivo */
 {k:'chatgpt',n:'ChatGPT',d:'GPT personalizado',g:'ia',b:'openai',
  steps:['Abra o GPT e clique em Editar, depois na aba Configurar.','Copie tudo o que está em Instruções e cole aqui ao lado.','Copie também o nome, a descrição e as frases de início de conversa.','Os arquivos de Conhecimento não saem do ChatGPT: envie aqui os originais, de onde você os guardou.'],
  aceita:'Texto colado, PDF, Word, planilha e texto',nao:['Ações que chamam sistemas de fora: ligue o sistema em Apps e MCP depois','Gerar imagens no chat: o HeadOffice ainda não cria imagens']},
 {k:'gemini',n:'Gemini',d:'Gem personalizado',g:'ia',
  steps:['Abra o Gem em Gerenciador de Gems e clique em Editar.','Copie o texto de Instruções e cole aqui ao lado.','Envie aqui os arquivos que você adicionou ao Gem.'],
  aceita:'Texto colado, PDF, Word, planilha e texto',nao:['Extensões do Google que o Gem usa: ligue o app do Google em Apps e MCP']},
 {k:'claude',n:'Claude',d:'Projeto',g:'ia',
  steps:['Abra o projeto e copie as instruções do projeto.','Baixe os arquivos do conhecimento do projeto e envie aqui.'],
  aceita:'Texto colado, PDF, Word, planilha e texto',nao:['Conectores ligados ao projeto: ligue de novo em Apps e MCP']},
 {k:'typebot',n:'Typebot',d:'Fluxo',g:'bot',
  steps:['Abra o fluxo no editor.','No menu do canto de cima, escolha exportar. Vem um arquivo .json.','Envie o arquivo aqui.'],
  aceita:'Arquivo .json do fluxo',nao:['Imagens e vídeos do fluxo: envie de novo em Conhecimento','Integrações com planilhas e webhooks: ligue de novo em Apps e MCP']},
 {k:'blip',n:'Blip',d:'Bot do Builder',g:'bot',
  steps:['Abra o bot e entre no Builder.','Clique em Configurações, na aba Versões, e exporte a versão. Vem um arquivo .json.','Envie o arquivo aqui.'],
  aceita:'Arquivo .json do Builder',nao:['Mídias do fluxo: envie de novo em Conhecimento','Extensões e integrações do Blip: ligue de novo em Apps e MCP']},
 {k:'wati',n:'Wati',d:'Chatbot de WhatsApp',g:'bot',
  steps:['Entre em Automação e depois em Chatbots.','Abra o chatbot e clique em Exportar, no canto de cima. Vem um arquivo .json.','Envie o arquivo aqui.'],
  aceita:'Arquivo .json do chatbot',nao:['Mídias usadas no fluxo: envie de novo em Conhecimento']},
 {k:'botpress',n:'Botpress',d:'Bot',g:'bot',
  steps:['Abra o bot no Studio.','No painel da esquerda, clique no ícone do Botpress e escolha Import / Export.','Clique em Export as. Vem um arquivo .bpz com o nome do bot e a data. Não abra nem mude o arquivo.','Envie o arquivo aqui.'],
  aceita:'Arquivo .bpz do Studio',nao:['Código próprio do bot: o HeadOffice ainda não roda código próprio','Integrações dos canais: ligue de novo em Canais']},
 {k:'dialogflow',n:'Dialogflow',d:'Agente',g:'bot',b:'dialogflow',
  steps:['Abra as configurações do agente.','Na aba Exportar e importar, exporte como ZIP.','Envie o arquivo aqui.'],
  aceita:'Arquivo .zip do agente',nao:['Fulfillment (código que roda fora): ligue o sistema que ele chama em Apps e MCP']},
 {k:'outra',n:'Outra plataforma',d:'Qualquer uma',g:'bot',
  steps:['Copie as instruções ou o roteiro que o seu robô segue e cole aqui ao lado.','Envie o que tiver: arquivos exportados, perguntas frequentes, cardápio, tabela de preços.','A Iara lê tudo e separa o que é jeito de falar, o que é conhecimento e o que é fluxo.'],
  aceita:'Texto colado e qualquer arquivo',nao:['Integrações: ligue de novo em Apps e MCP']}
];
const IM=()=>{st.imp=st.imp||{step:1,from:null,txt:'',files:[],team:null,found:0,name:'',role:'',pick:{}};return st.imp};
const SR=k=>SRC.find(s=>s.k===k);
const MONO={chatgpt:'Gp',gemini:'Ge',claude:'Cl',typebot:'Ty',blip:'Bl',wati:'Wa',botpress:'Bp',dialogflow:'Df'};
const logo=(s,z)=>`<span class="im-mono" style="--z:${z}px" aria-hidden="true">${MONO[s.k]?esc(MONO[s.k]):ic('plus')}</span>`;
const fsize=b=>b>=1048576?`${(b/1048576).toFixed(1).replace('.',',')} MB`:`${Math.max(1,Math.round(b/1024))} KB`;
const ftype=n=>{const e=(n.split('.').pop()||'').toLowerCase();return {json:['Fluxo','file-text','#C4A5FB'],bpz:['Bot','file-text','#C4A5FB'],zip:['Pacote','file','#ECA758'],pdf:['PDF','file-text','#F87171'],doc:['Word','file-text','#7AA7FF'],docx:['Word','file-text','#7AA7FF'],xls:['Planilha','file-spreadsheet','#4ADE80'],xlsx:['Planilha','file-spreadsheet','#4ADE80'],csv:['Planilha','file-spreadsheet','#4ADE80'],txt:['Texto','file-text','#D4D4D4'],md:['Texto','file-text','#D4D4D4']}[e]||['Arquivo','file','#D4D4D4']};
const EX={chatgpt:{txt:'Você é a atendente da Padaria Sol. Seja simpática e direta e trate o cliente por você.\nResponda dúvidas sobre o cardápio, preços e horários.\nAnote encomendas de bolo com nome, data, sabor e quantidade de pessoas.\nNunca prometa entrega: a padaria só faz retirada.\nQuando o cliente reclamar, passe para uma pessoa da equipe.\nFrases de início: "Quero encomendar um bolo", "Qual o horário de sábado?", "Vocês fazem salgados para festa?"',files:[['Cardápio de dezembro.pdf',842000],['Perguntas frequentes.docx',96000]]},
 blip:{txt:'',files:[['padariasol-bot.json',214000]]},typebot:{txt:'',files:[['encomendas.json',88000]]},wati:{txt:'',files:[['chatbot-whatsapp.json',61000]]}};
const SEEN=['Lendo o que você colou','Lendo os arquivos','Separando jeito de falar, conhecimento e fluxos','Montando as partes do IAgente'];
const SEENOK=['Leu o que você colou','Leu os arquivos','Separou jeito de falar, conhecimento e fluxos','Montou as partes do IAgente'];
/* o que a Iara achou, por tipo de origem (dados fictícios) */
const achou=x=>{const s=SR(x.from),ia=s.g==='ia',fl=x.files.map(f=>f.n);
 return [
  {k:'identidade',ic:'id-card',c:'var(--area-1)',t:'Identidade',v:ia?'Nome, cargo e descrição':'Nome do bot e saudação'},
  {k:'personalidade',ic:'smile',c:'var(--area-1)',t:'Personalidade',v:'Simpática e direta, trata o cliente por você'},
  ...(x.txt.trim()?[{k:'instrucoes',ic:'list-checks',c:'var(--area-2)',t:'Instruções',v:`${Math.max(3,x.txt.trim().split(/\n+/).length)} regras do texto colado`}]:[]),
  ...(fl.some(n=>/\.(pdf|docx?|xlsx?|csv|txt|md)$/i.test(n))?[{k:'conhecimento',ic:'book-open',c:'var(--area-2)',t:'Conhecimento',v:fl.filter(n=>/\.(pdf|docx?|xlsx?|csv|txt|md)$/i.test(n)).join(', ')}]:[]),
  ...(fl.some(n=>/\.(json|bpz|zip)$/i.test(n))?[{k:'processos',ic:'workflow',c:'var(--area-3)',t:'Processos',v:'3 fluxos: encomenda, horários e falar com uma pessoa'},{k:'respostas',ic:'message-square-text',c:'var(--area-4)',t:'Respostas prontas',v:'14 respostas do fluxo'}]:[]),
  {k:'mensagens',ic:'message-square-text',c:'var(--area-4)',t:'Mensagens iniciais',v:ia?'3 frases de início de conversa':'Saudação do fluxo'}
 ]};

TITLES['importar-iagente']='Trazer de outra plataforma';
PAGES['importar-iagente']=()=>{const x=IM(),s=x.from&&SR(x.from),tm=TEAM(x.team)||O().teams[0];if(!x.team&&tm)x.team=tm.id;
 const steps=[['De onde ele vem','Origem'],['Como trazer','Como trazer'],['A Iara monta','A Iara monta']];
 const bar=`<ol class="im-steps" aria-label="Passos">${steps.map(([t],i)=>`<li class="${x.step>i+1?'ok':x.step===i+1?'on':''}" ${x.step===i+1?'aria-current="step"':''}><span class="n">${x.step>i+1?ic('check','s'):i+1}</span><span class="im-dsk">${t}</span><span class="im-mob">${steps[i][1]}</span></li>`).join('')}</ol>`;
 const head=pageHead('import','Trazer de outra plataforma',`O IAgente que você já tem em outro lugar vira um rascunho no time ${esc(tm?tm.name:'')}. Nada é criado antes de você revisar.`,'',[['inicio','Início'],['importar-iagente','Trazer de outra plataforma']]);
 let body='';
 if(x.step===1){const grp=(g,t,d)=>`<section class="im-g"><h3>${t}</h3><p class="im-gd">${d}</p><div class="im-src">${SRC.filter(z=>z.g===g).map(z=>`<button class="im-sc ${x.from===z.k?'on':''}" data-act="im-from" data-k="${z.k}" aria-pressed="${x.from===z.k}">${logo(z,40)}<span><b>${esc(z.n)}</b><span>${esc(z.d)}</span></span>${ic('arrow-right','s')}</button>`).join('')}</div></section>`;
  body=grp('ia','Assistentes de IA','Você copia as instruções e envia os arquivos.')+grp('bot','Chatbots e fluxos','Você exporta um arquivo e envia aqui.');
 }
 else if(x.step===2){const ok=x.txt.trim()||x.files.length;
  body=`<div class="im-two">
   <section class="im-how" aria-labelledby="im-how-h"><div class="im-ht">${logo(s,44)}<div><h3 id="im-how-h">Como trazer do ${esc(s.n)}</h3><span>${esc(s.aceita)}</span></div></div>
    <ol class="im-ol">${s.steps.map((t,i)=>`<li><span class="n">${i+1}</span><span>${esc(t).replace('cole aqui ao lado','cole <span class="im-dsk">aqui ao lado</span><span class="im-mob">abaixo</span>')}</span></li>`).join('')}</ol>
    <div class="im-nao">${ic('info','s')}<div><b>Normalmente não vem junto</b><ul>${s.nao.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div></div>
    <button class="btn g sm" data-act="im-step" data-v="1">${ic('arrow-left','s')}Outra plataforma</button></section>
   <section class="im-put" aria-label="O que você trouxe">
    <div class="field"><label for="im-txt">Cole as instruções</label><textarea class="inp im-ta" id="im-txt" rows="8" placeholder="Cole aqui o texto de instruções, o roteiro ou as regras que o seu robô segue." data-act-input="im-txt">${esc(x.txt)}</textarea><span class="im-cnt">${x.txt.trim()?`${x.txt.trim().split(/\s+/).length} palavras`:'Opcional se você enviar arquivos'}</span></div>
    <div class="im-drop" data-drop="im" tabindex="0" role="button" aria-label="Enviar arquivos. Arraste para cá ou toque para escolher" data-act="im-pick">${ic('upload')}<b><span class="im-dsk">Arraste os arquivos para cá</span><span class="im-mob">Escolher arquivos</span></b><span><span class="im-dsk">ou toque para escolher · </span>${esc(s.aceita.replace(/^Texto colado, /,''))}</span><input type="file" id="im-file" multiple hidden></div>
    ${x.files.length?`<ul class="im-fl">${x.files.map((f,i)=>{const [t,icn,c]=ftype(f.n);return `<li class="${f.p<100?'up':''}" style="--fc:${c}"><span class="fi">${ic(icn,'s')}</span><span class="fm"><b>${esc(f.n)}</b><span>${t} · ${fsize(f.s)}${f.p<100?` · enviando ${f.p}%`:' · pronto'}</span><i class="pb"><i style="width:${f.p}%"></i></i></span><button class="iconbtn" data-act="im-rm" data-i="${i}" aria-label="Tirar ${esc(f.n)}">${ic('x','s')}</button></li>`}).join('')}</ul>`:''}
    ${EX[x.from]&&!x.txt&&!x.files.length?`<button class="btn g sm im-ex" data-act="im-ex">${ic('sparkles','s')}Usar um exemplo</button>`:''}
    <div class="im-go"><button class="btn p" data-act="im-read" ${ok&&!x.files.some(f=>f.p<100)?'':'disabled'}>${ic('sparkles','s')}A Iara monta o IAgente</button></div>
   </section></div>`;
 }
 else{const L=achou(x),done=x.found>=SEEN.length;
  body=`<div class="im-read">${face(IARA,40)}<div class="im-rl"><b>${done?`Pronto. A Iara leu tudo o que veio do ${esc(s.n)}.`:'A Iara está lendo…'}</b><ul>${SEEN.map((t,i)=>`<li class="${i<x.found?'ok':i===x.found?'run':''}">${i<x.found?ic('circle-check','s'):ic(i===x.found?'loader-circle':'circle-dashed','s')}${i<x.found?SEENOK[i]:t}</li>`).join('')}</ul></div></div>
  ${done?`<div class="im-rev">
   <section class="im-id"><h3>Nome e cargo</h3><div class="grid2"><div class="field"><label for="im-n">Nome</label><input class="inp" id="im-n" value="${esc(x.name)}" data-act-input="im-n"></div><div class="field"><label for="im-r">Cargo</label><input class="inp" id="im-r" value="${esc(x.role)}" data-act-input="im-r"></div></div></section>
   <section><h3>O que veio <span class="im-c">${L.filter(z=>x.pick[z.k]!==false).length} de ${L.length} partes</span></h3><ul class="im-got">${L.map(z=>`<li style="--c:${z.c}"><label><input type="checkbox" data-act-change="im-pick" data-k="${z.k}" ${x.pick[z.k]!==false?'checked':''}><span class="ni">${ic(z.ic,'s')}</span><span class="tx"><b>${z.t}</b><span>${esc(z.v)}</span></span></label></li>`).join('')}</ul></section>
   <section class="im-nv"><h3>O que não veio, e onde refazer</h3><ul>${s.nao.map(t=>`<li>${ic('triangle-alert','s')}<span>${esc(t)}</span></li>`).join('')}</ul></section>
   <div class="im-go"><button class="btn g" data-act="im-step" data-v="2">Voltar</button><button class="btn p" data-act="im-create">${ic('check','s')}Criar rascunho</button></div></div>`:''}`;
 }
 return `<div class="im-top">${head}${bar}</div><div class="im"><div class="im-body">${body}</div></div>`;
};

/* leitura passo a passo: cada achado aparece por vez; com Reduzir movimento, tudo de uma vez */
function imRun(){const x=IM();const rm=document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(rm){x.found=SEEN.length;render();return}
 const t=()=>{if(st.route!=='importar-iagente'||x.step!==3)return;x.found++;render();if(x.found<SEEN.length)setTimeout(t,650)};setTimeout(t,500)}
function imUp(i){const x=IM(),f=x.files[i];if(!f)return;const t=()=>{if(!x.files.includes(f))return;f.p=Math.min(100,f.p+20+Math.round(Math.random()*15));if(st.route==='importar-iagente')render();if(f.p<100)setTimeout(t,180)};setTimeout(t,150)}
function imAdd(list){const x=IM();for(const [n,s] of list){x.files.push({n,s,p:0});imUp(x.files.length-1)}render()}

Object.assign(A,{
 'hm-import'(){const t=st.modal&&st.modal.team;st.modal=null;st.imp=null;IM().team=t||null;go('importar-iagente')},
 'im-from'(el){const x=IM();x.from=el.dataset.k;x.step=2;render();focusSoon('#im-txt')},
 'im-step'(el){const x=IM();x.step=+el.dataset.v;if(x.step<3)x.found=0;render()},
 'im-pick'(el,e){if(e&&e.target&&e.target.id==='im-file')return;const f=document.getElementById('im-file');if(f)f.click()},
 'im-rm'(el,e){e&&e.stopPropagation();const x=IM(),i=+el.dataset.i,f=x.files.splice(i,1)[0];render();toast(`${f.n} saiu da lista`,()=>{x.files.splice(i,0,f);render()})},
 'im-ex'(){const x=IM(),e=EX[x.from];if(!e)return;x.txt=e.txt;render();imAdd(e.files);toast('Exemplo carregado: texto e arquivos fictícios')},
 'im-read'(){const x=IM();const s=SR(x.from);x.step=3;x.found=0;x.name=x.name||(s.g==='ia'?'Sol':'Bia');x.role=x.role||'Atendente de encomendas';x.pick={};render();imRun()},
 'im-create'(){const x=IM(),s=SR(x.from),n=(document.getElementById('im-n')||{}).value?.trim()||x.name,r=(document.getElementById('im-r')||{}).value?.trim()||x.role;
  if(!n){toast('Dê um nome ao IAgente.');focusSoon('#im-n');return}
  if(O().agents.some(a=>a.name.toLowerCase()===n.toLowerCase())){toast(`Já existe um IAgente chamado ${n}. Escolha outro nome.`);focusSoon('#im-n');return}
  const L=achou(x).filter(z=>x.pick[z.k]!==false),has=k=>L.some(z=>z.k===k);
  const kn=x.files.filter(f=>/\.(pdf|docx?|xlsx?|csv|txt|md)$/i.test(f.n)).map(f=>({t:'file-text',n:f.n}));
  const regras=x.txt.trim()&&has('instrucoes')?x.txt.trim().split(/\n+/).filter(l=>!/^Frases de início/i.test(l)).slice(0,6):[];
  const id=window.hoNewAgent({team:x.team||O().teams[0].id,name:n,role:r,pron:'ela',b:agentBlocks({quem:{tom:has('personalidade')?'Simpática e direta. Trata o cliente por você.':'',voz:'Voz calma, português do Brasil'},faz:{tarefas:has('processos')?['Anotar encomendas','Responder horários','Passar para uma pessoa']:['Responder dúvidas dos clientes'],regras},sabe:{itens:has('conhecimento')?kn:[],memoria:false},onde:{canais:[{id:'site',n:'Chat do site',ok:false}],boas:has('mensagens')?'Oi! Quer encomendar um bolo ou ver o cardápio?':'Oi! Como posso ajudar?'},sozinho:{rotinas:[]}})});
  const a=AG(id);if(a)a.imp=s.n;st.imp=null;go('agente-'+id);toast(`Rascunho da ${n} criado a partir do ${s.n}. Revise e teste antes de publicar.`)}
});
Object.assign(INPUTS,{
 'im-txt'(el){const x=IM();const had=!!(x.txt.trim()||x.files.length);x.txt=el.value;const c=document.querySelector('.im-cnt');if(c)c.textContent=x.txt.trim()?`${x.txt.trim().split(/\s+/).length} palavras`:'Opcional se você enviar arquivos';const b=document.querySelector('[data-act=im-read]');if(b)b.disabled=!(x.txt.trim()||x.files.length)||x.files.some(f=>f.p<100);const ex=document.querySelector('.im-ex');if(ex&&x.txt.trim())ex.remove()},
 'im-n'(el){IM().name=el.value},'im-r'(el){IM().role=el.value}
});
Object.assign(CHANGES,{'im-pick'(el){const x=IM();x.pick[el.dataset.k]=el.checked;const c=document.querySelector('.im-c');if(c){const L=achou(x);c.textContent=`${L.filter(z=>x.pick[z.k]!==false).length} de ${L.length} partes`}}});
/* arquivos: escolher ou arrastar. No protótipo, só o nome e o tamanho entram; nada sai do aparelho */
document.addEventListener('change',e=>{if(e.target&&e.target.id==='im-file'){imAdd([...e.target.files].map(f=>[f.name,f.size]));e.target.value=''}});
document.addEventListener('dragover',e=>{const d=e.target.closest&&e.target.closest('[data-drop=im]');if(!d)return;e.preventDefault();d.classList.add('over')});
document.addEventListener('dragleave',e=>{const d=e.target.closest&&e.target.closest('[data-drop=im]');if(d)d.classList.remove('over')});
document.addEventListener('drop',e=>{const d=e.target.closest&&e.target.closest('[data-drop=im]');if(!d)return;e.preventDefault();d.classList.remove('over');imAdd([...(e.dataTransfer.files||[])].map(f=>[f.name,f.size]))});
document.addEventListener('keydown',e=>{const d=e.target.closest&&e.target.closest('[data-drop=im]');if(d&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const f=document.getElementById('im-file');if(f)f.click()}});
}
/* cabeçalho preso: vai de ponta a ponta da moldura com o mesmo fundo dela; no celular só os passos ficam presos;
   no computador, ao rolar, encolhe para uma linha (título à esquerda, passos à direita) sem o conteúdo pular */
let imFull=0;
function imTop(){const t=document.querySelector('.im-top');if(!t)return;const f=t.closest('.frame');if(!f)return;
 const P=t.parentElement,fr=f.getBoundingClientRect(),c=P.getBoundingClientRect(),fs=getComputedStyle(f),ps=getComputedStyle(P),bl=parseFloat(fs.borderLeftWidth)||0,br=parseFloat(fs.borderRightWidth)||0,bt=parseFloat(fs.borderTopWidth)||0;
 const L=Math.round(c.left+(parseFloat(ps.paddingLeft)||0)-fr.left-bl),R=Math.round(fr.right-br-c.right+(parseFloat(ps.paddingRight)||0));
 if(L>=0&&R>=0){t.style.marginLeft=-L+'px';t.style.marginRight=-R+'px';t.style.paddingLeft=L+'px';t.style.paddingRight=R+'px'}
 /* mesmo fundo da moldura, no mesmo lugar dela: sem emenda nem caixa mais escura */
 t.style.backgroundColor=fs.backgroundColor;t.style.backgroundImage=fs.backgroundImage;t.style.backgroundRepeat=fs.backgroundRepeat;
 if(/fixed/.test(fs.backgroundAttachment)){t.style.backgroundAttachment='fixed';t.style.backgroundSize=fs.backgroundSize;t.style.backgroundPosition=fs.backgroundPosition}
 else{const q=t.getBoundingClientRect();t.style.backgroundAttachment='scroll';t.style.backgroundSize=`${f.clientWidth}px ${f.clientHeight}px`;t.style.backgroundPosition=`${-Math.round(q.left-fr.left-bl)}px ${-Math.round(q.top-fr.top-bt)}px`}
 const mob=innerWidth<768;const b=t.querySelector('.im-steps');
 if(mob){t.classList.remove('mini');t.style.marginBottom='';if(b){const v=Math.max(0,Math.round(b.getBoundingClientRect().top-t.getBoundingClientRect().top-10))+'px';if(t.style.getPropertyValue('--imh')!==v)t.style.setProperty('--imh',v)}return}
 const y=f.scrollTop,want=y>8,has=t.classList.contains('mini');
 if(!has)imFull=t.offsetHeight;
 /* a compensação entra antes da troca, para a página nunca ficar mais curta nem a rolagem ser puxada */
 if(want&&!has){t.style.marginBottom=(22+imFull)+'px';t.classList.add('mini')}
 if(want){const d=Math.max(0,imFull-t.offsetHeight);t.style.marginBottom=(22+d)+'px'}
 else if(has){t.classList.remove('mini');t.style.marginBottom=''}}
new MutationObserver(()=>imTop()).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('scroll',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('frame'))imTop()},true);
addEventListener('resize',imTop);
