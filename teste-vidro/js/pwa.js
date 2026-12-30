/* v3.21 App instalável (PWA): ícone da HeadOffice, abre em janela própria no Mac e na tela de início do celular.
   Só funciona quando a página abre sozinha num endereço próprio (https), não dentro de outra página. */
{
let deferred=null;
const framed=(()=>{try{return window.top!==window.self}catch(e){return true}})();
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
addEventListener('appinstalled',()=>{deferred=null;try{toast('HeadOffice instalado. Procure o ícone no Dock ou na tela de início.')}catch(e){}});
/* endereço próprio: registra o service worker e avisa quando sai versão nova (sem recarregar sozinho no meio do uso) */
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(!framed&&(location.protocol==='https:'||local)&&'serviceWorker' in navigator){addEventListener('load',()=>{
 /* 3.28.1.2 · só recarrega quando uma versão nova toma o lugar de outra (depois do Atualizar); na primeira visita não havia
    service worker controlando a página, então ele assume em silêncio e a pessoa continua onde está, num link direto também */
 /* 3.29 · recarrega só quando a pessoa clicou em Atualizar nesta aba. Antes recarregava em qualquer troca de service worker:
    na prévia (/previa/), o da raiz cuidava da primeira visita e, quando o da prévia assumia, a página recarregava sozinha e perdia tudo;
    e uma aba que clicava em Atualizar recarregava todas as outras */
 let reloading=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading||!window.__hoUpd)return;reloading=true;location.reload()});
 navigator.serviceWorker.register('sw.js').then(reg=>{
  /* o aviso só aparece quando esta pasta já tinha uma versão ativa (o service worker de outra pasta não conta) */
  const warn=w=>{if(!w||!reg.active)return;showUpd(w)};
  if(reg.waiting)warn(reg.waiting);
  reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')warn(w)})});
  setInterval(()=>reg.update().catch(()=>{}),30*60000);
 }).catch(()=>{})})}
function showUpd(w){if(document.getElementById('ho-upd'))return;const d=document.createElement('div');d.id='ho-upd';d.setAttribute('role','status');
 d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:999px;background:var(--bg,#161616);color:var(--t1,#fff);border:1px solid var(--line2,rgba(255,255,255,.2));box-shadow:0 12px 32px rgba(0,0,0,.35);font:500 14px/1.3 var(--font,Inter,system-ui,sans-serif);width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box';
 d.innerHTML='<span>Tem uma versão nova do protótipo.</span><button type="button" style="flex:none;white-space:nowrap;border:0;border-radius:999px;padding:8px 14px;background:var(--brand,#2DDD00);color:#0B1A05;font:600 14px/1 inherit;cursor:pointer">Atualizar</button><button type="button" aria-label="Agora não" style="flex:none;white-space:nowrap;border:0;background:none;color:inherit;opacity:.7;font:inherit;padding:8px;cursor:pointer">Agora não</button>';
 const [ok,no]=d.querySelectorAll('button');ok.onclick=()=>{ok.textContent='Atualizando…';window.__hoUpd=1;w.postMessage('atualizar')};no.onclick=()=>d.remove();document.body.appendChild(d)}
const ua=navigator.userAgent,isIOS=/iPhone|iPad|iPod/.test(ua),isMac=/Macintosh/.test(ua)&&!isIOS,isSafari=/Safari/.test(ua)&&!/Chrome|CriOS|Edg/.test(ua);
MODALS['pwa']=()=>{const steps=isIOS?[['Toque em Compartilhar','share','O botão fica na barra do Safari'],['Escolha Adicionar à Tela de Início','square-plus','Role a lista se não aparecer de cara'],['Toque em Adicionar','check','O ícone da HeadOffice aparece na tela de início']]
 :isMac&&isSafari?[['Abra o menu Arquivo','app-window','Na barra do topo do Mac'],['Escolha Adicionar ao Dock','square-plus','O nome já vem como HeadOffice'],['Abra pelo Dock','check','O app abre em janela própria']]
 :[['Clique no ícone de instalar','download','Fica no fim da barra de endereço do Chrome ou do Edge'],['Ou abra o menu do navegador','ellipsis','Escolha Instalar HeadOffice'],['Pronto','check','O app abre em janela própria, com o ícone da HeadOffice']];
 return {t:'Instalar o HeadOffice',b:`<div class="row" style="gap:14px;margin-bottom:16px"><img src="img/pwa-192.png" alt="" style="width:64px;height:64px;border-radius:16px"><div><b>HeadOffice</b><div class="small">Abre como app, com o ícone da HeadOffice, sem a barra do navegador.</div></div></div>
 ${framed?`<div class="da-sum" style="margin-bottom:14px">${ic('info','s')}<span>Aqui a página está aberta dentro de outra (o link do Claude). Para instalar, ela precisa abrir sozinha no endereço da HeadOffice. Os arquivos do app já estão prontos para isso.</span></div>`:''}
 ${standalone?`<p>${ic('check','s')} Você já está usando o app instalado.</p>`:`<ol class="ex-tl" style="margin-top:6px">${steps.map(([a,i,b])=>`<li class="ok"><span class="dot">${ic(i)}</span><div><b>${a}</b><span class="m">${b}</span></div></li>`).join('')}</ol>`}`,
 f:`<button class="btn g" data-act="closemodal">Fechar</button>${deferred&&!framed?`<button class="btn p" data-act="pwa-go">${ic('download','s')}Instalar agora</button>`:''}`}};
Object.assign(A,{
 pwa(){st.pop=null;openModal({k:'pwa'})},
 'pwa-go'(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(r=>{st.modal=null;render();if(r.outcome!=='accepted')toast('Instalação cancelada.');deferred=null})}
});
/* 3.24.1: Instalar o app agora fica no grupo de baixo do menu da conta (core.js) */
}
