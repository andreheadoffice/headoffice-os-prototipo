/* 3.29 Marketing · peças e marca: o logo, as cores e as peças aparecem de verdade em todas as abas (DNA, Campanhas, Calendário, Criativos, Modelos).
   Tudo é desenhado aqui: a marca Sabor Mineiro é fictícia e o logo é próprio. Fotos: Unsplash (licença livre), créditos em img/mkt/CREDITOS.md.
   As peças medem tudo em cqmin (parte do próprio tamanho), então a mesma peça serve de miniatura e de tela cheia. */
(function(){
const lum=h=>{const n=parseInt(h.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16)+.7152*f((n>>8)&255)+.0722*f(n&255)};
const ct=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const DARK='#24100C';
const ink=h=>ct(h,'#FFFFFF')>=3.4?'#FFFFFF':DARK;
window.mkInk=ink;window.mkContrast=ct;

/* marcas fictícias: a do escritório principal já vem pronta; as outras a Iara monta */
window.MK_BRANDS={
 sabor:{nome:'Sabor Mineiro',l1:'sabor',l2:'mineiro',tag:'Feito hoje, em família',sim:'pao',cores:[['Brasa','#CB3A23'],['Milho','#FFB627'],['Couve','#1E5B3F'],['Café','#2A1410'],['Branco','#FFFFFF']],fundo:0,fotos:['assados','bolo','cafe-equipe','vitrine'],foto:0,letra:'tit'},
 viva:{nome:'Clínica Viva',l1:'clínica',l2:'viva',tag:'Cuidado sem pressa',sim:'folha',cores:[['Folha','#0F766E'],['Broto','#A7E08B'],['Terra','#7A3E2B'],['Noite','#12211F'],['Branco','#FFFFFF']],fundo:0,fotos:['cafe'],foto:0,letra:'tit'},
 norte:{nome:'Studio Norte',l1:'studio',l2:'norte',tag:'Ideia que aponta o caminho',sim:'norte',cores:[['Uva','#5B21B6'],['Coral','#FF7A59'],['Lima','#C8F169'],['Tinta','#1A1024'],['Branco','#FFFFFF']],fundo:0,fotos:['cafe-equipe'],foto:0,letra:'tit'}
};
/* o dia do calendário em Brasília, para qualquer fuso do navegador: getDay e getDate deste valor batem com fData */
window.mkLocal=x=>{const [d,m,y]=fData(x).split('/').map(Number);return new Date(y,m-1,d,15)};
const foto=f=>/^(data|blob):/.test(f)?f:`img/mkt/${f}.webp`;window.mkFoto=foto;

/* símbolo: um pão de queijo saindo do forno (Sabor), uma folha (Viva), um norte de bússola (Norte) */
const SIM={
 pao:(a,b,bg)=>`<path class="st" d="M20 17c-3-3 3-5 0-9M32 14c-3-3 3-6 0-10M44 17c-3-3 3-5 0-9" fill="none" stroke="${b}" stroke-width="3.6" stroke-linecap="round"/><path d="M6 43.5C6 30 17.5 22 32 22s26 8 26 21.500C58 54 47.5 59 32 59S6 54 6 43.500Z" fill="${a}"/><path d="M19 37c3-4 7-6 12-6.400M46 40c-1.2-2.6-3-4.6-5.2-6" fill="none" stroke="${bg}" stroke-width="3.2" stroke-linecap="round" opacity=".55"/>`,
 folha:(a,b)=>`<path d="M54 8C26 8 10 22 10 42c0 4 .6 8 2 12 24 2 42-12 42-46Z" fill="${a}"/><path d="M12 56C18 40 28 28 42 20" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`,
 norte:(a,b)=>`<circle cx="32" cy="32" r="26" fill="none" stroke="${b}" stroke-width="4"/><path d="M32 12l9 24-9-5-9 5 9-24Z" fill="${a}"/>`,
 ini:(a,b,bg,B)=>`<rect x="6" y="6" width="52" height="52" rx="16" fill="${a}"/><text x="32" y="42" text-anchor="middle" font-family="InterVariable,Inter,sans-serif" font-weight="800" font-size="26" fill="${bg}">${esc((B.l1||'?')[0].toUpperCase())}</text>`};
/* o que contrasta com o fundo escolhido: letra e cor do símbolo */
const tone=(B,bg)=>{const i=ink(bg);const c=B.cores.map(x=>x[1]).filter(h=>ct(h,bg)>=1.9&&h.toUpperCase()!=='#FFFFFF');const a=c.sort((x,y)=>ct(y,bg)-ct(x,bg)).find(h=>lum(h)>.3&&lum(bg)<.5)||c[0]||i;return {i,a}};
window.mkTone=tone;
window.mkLogo=function(B,bg,v){const t=tone(B,bg),s=(SIM[B.sim]||SIM.ini)(t.a,t.i,bg,B);
 if(v==='simbolo')return `<svg class="mkl" viewBox="0 0 64 64" role="img" aria-label="Símbolo da marca ${esc(B.nome)}">${s}</svg>`;
 return `<svg class="mkl" viewBox="0 0 204 64" role="img" aria-label="Logo da marca ${esc(B.nome)}"><g>${s}</g><g font-family="InterVariable,Inter,sans-serif" font-weight="800" font-size="34" letter-spacing="-1.9" fill="${t.i}"><text x="72" y="31">${esc(B.l1)}</text><text x="72" y="59">${esc(B.l2)}</text></g></svg>`};

/* ---------- formatos e peças ---------- */
window.MK_FMT={feed:['Post','4/5','1080 × 1350'],quad:['Post quadrado','1/1','1080 × 1080'],story:['Story','9/16','1080 × 1920'],reels:['Reels','9/16','1080 × 1920'],link:['Anúncio','191/100','1200 × 628'],zap:['WhatsApp','1/1','1080 × 1080'],mail:['E-mail','2/1','1200 × 600']};
window.MK_PC_CSS=`
.pc{position:relative;display:block;overflow:hidden;aspect-ratio:var(--ar);container-type:size;background:var(--ca);color:var(--i);font-family:"InterVariable","Inter",system-ui,sans-serif;font-optical-sizing:none;line-height:1;text-align:left;width:100%}
.pc *{box-sizing:border-box}
.pc.pc.pc.pc{color:var(--i)}.pc.pc.pc.pc :is(.zb,.zt,.zr,.zs){color:inherit}
.pc img{position:absolute;object-fit:cover;display:block;max-width:none}
.pc .zl{position:absolute;left:7cqmin;top:7cqmin;width:27cqmin}.pc .zl svg{display:block;width:100%;height:auto}
.pc .zt{font-weight:800;letter-spacing:-.045em;font-size:calc(var(--fs)*1cqmin);line-height:.96;text-wrap:balance;margin:0}
.pc .zs{font-weight:500;font-size:4.6cqmin;line-height:1.25;letter-spacing:-.01em;margin-top:3cqmin;opacity:1}
.pc .zp{display:inline-block;font-weight:700;font-size:4.2cqmin;line-height:1;padding:2.6cqmin 4cqmin;border-radius:99cqmin;background:var(--b);color:var(--bi)}
/* foto cheia */
.pc.k-foto img{inset:0;width:100%;height:100%}
.pc.k-foto::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,var(--ca) 0%,color-mix(in srgb,var(--ca) 90%,transparent) 30%,color-mix(in srgb,var(--ca) 0%,transparent) 68%),linear-gradient(180deg,rgba(0,0,0,.6),rgba(0,0,0,0) 30%)}
.pc.k-foto .zb{position:absolute;z-index:1;left:7cqmin;right:7cqmin;bottom:7.5cqmin}
.pc.k-foto .zl{z-index:1}
/* bloco de cor com a foto num arco */
.pc.k-bloco .zb{position:absolute;left:7cqmin;right:7cqmin;top:22cqmin}
.pc.k-bloco img{left:12cqmin;right:12cqmin;bottom:0;width:calc(100% - 24cqmin);height:44%;border-radius:50cqmin 50cqmin 0 0}
.pc.k-bloco.f-story img,.pc.k-bloco.f-reels img{height:52%}
.pc.k-bloco.f-quad img,.pc.k-bloco.f-zap img{height:38%}
.pc.k-bloco.f-link .zb,.pc.k-bloco.f-mail .zb{right:46%;top:26cqmin}.pc.k-bloco.f-link img,.pc.k-bloco.f-mail img{left:auto;right:0;width:42%;height:100%;border-radius:50cqmin 0 0 50cqmin}
/* oferta: o preço manda */
.pc.k-oferta .zb{position:absolute;left:7cqmin;right:7cqmin;top:22cqmin}
.pc.k-oferta .zr{display:block;font-weight:800;letter-spacing:-.06em;font-size:27cqmin;line-height:.9;margin:4cqmin 0 4cqmin -1cqmin;white-space:nowrap}.pc.k-oferta .zr small{font-size:9cqmin;letter-spacing:-.03em;vertical-align:14cqmin;margin-right:1.5cqmin;font-weight:700}
.pc.k-oferta .zt{font-size:8.4cqmin}
.pc.k-oferta img{width:66cqmin;height:66cqmin;border-radius:50%;right:-14cqmin;bottom:-16cqmin}
.pc.k-oferta .zp{position:absolute;left:7cqmin;bottom:7cqmin}
.pc.k-oferta.f-quad img,.pc.k-oferta.f-zap img{width:52cqmin;height:52cqmin}
.pc.k-oferta.f-link img,.pc.k-oferta.f-mail img{width:96cqmin;height:96cqmin;right:-6cqmin;bottom:2cqmin}
.pc.k-oferta.f-story img,.pc.k-oferta.f-reels img{width:104cqmin;height:104cqmin;right:-22cqmin;bottom:-8cqmin}
.pc.k-oferta.f-story .zp,.pc.k-oferta.f-reels .zp{bottom:auto;top:92cqmin}
/* frase grande com o símbolo sangrando no canto */
.pc.k-frase .zb{position:absolute;left:7cqmin;right:9cqmin;top:24cqmin}
.pc.k-frase .zq{position:absolute;right:-15cqmin;bottom:-19cqmin;width:66cqmin;transform:rotate(-10deg)}.pc.k-frase .zq svg{display:block;width:100%;height:auto}
.pc.k-frase:is(.f-quad,.f-zap) .zq{width:46cqmin;right:-9cqmin;bottom:-15cqmin}
.pc.k-frase.f-link .zq,.pc.k-frase.f-mail .zq{width:84cqmin}.pc.k-frase.f-link .zb,.pc.k-frase.f-mail .zb{right:40%}
.pc.k-foto.f-link .zb,.pc.k-foto.f-mail .zb{right:24%}
/* vídeo: a foto anda devagar, como a primeira cena */
.pc .zv{position:absolute;z-index:2;right:6cqmin;top:6cqmin;width:11cqmin;height:11cqmin;border-radius:50%;background:rgba(0,0,0,.55);display:grid;place-items:center}.pc .zv svg{width:5cqmin;height:5cqmin;fill:#fff;stroke:none;margin-left:.6cqmin}
.pc .zd{position:absolute;z-index:2;right:6cqmin;top:7cqmin;font-weight:600;font-size:4cqmin;background:rgba(0,0,0,.55);color:#fff;border-radius:99cqmin;padding:1.8cqmin 3cqmin}
`;
const st0=document.createElement('style');st0.dataset.a11y='marketing-arte';st0.textContent=window.MK_PC_CSS;document.head.appendChild(st0);
/* p: {t,s,k,ph,c (cor de fundo),c2 (cor do selo),pr,pill,f,dur} */
window.mkPiece=function(p,o){o=o||{};const B=o.B||window.mkB(),f=o.f||p.f||'feed',ar=MK_FMT[f][1],C=B.cores.map(x=>x[1]),a=C[p.c||0]||C[0],b=C[p.c2==null?1:p.c2]||C[1],n=(p.t||'').length,k=p.k||'foto';
 const base=k==='oferta'?8.4:n<=12?17:n<=20?14.5:n<=30?12:n<=44?10:8.6,fs=/link|mail/.test(f)?base*1.02:/story|reels/.test(f)?base*1.08:base;
 const im=k==='frase'||!p.ph?'':`<img src="${foto(p.ph)}" alt="" decoding="sync" draggable="false">`;
 const body=k==='oferta'?`<p class="zt">${esc(p.t)}</p>${p.pr?`<span class="zr"><small>R$</small>${esc(p.pr)}</span>`:''}`:`<p class="zt">${esc(p.t)}</p>${p.s?`<p class="zs">${esc(p.s)}</p>`:''}`;
 return `<span class="pc k-${k} f-${f}" data-a11y-skip role="img" aria-label="Peça: ${esc(p.t)}" style="--ar:${ar};--ca:${a};--i:${ink(a)};--b:${b};--bi:${ink(b)};--fs:${fs.toFixed(2)}">${im}<span class="zl" aria-hidden="true">${mkLogo(B,k==='foto'?'#24100C':a)}</span>${k==='frase'?`<span class="zq" aria-hidden="true">${mkLogo(B,a,'simbolo')}</span>`:''}<span class="zb" aria-hidden="true">${body}</span>${k==='oferta'&&p.pill?`<span class="zp" aria-hidden="true">${esc(p.pill)}</span>`:''}${p.dur&&!o.mini?`<span class="zd" aria-hidden="true">${esc(p.dur)}</span>`:p.dur?`<span class="zv" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg></span>`:''}</span>`};

/* ---------- baixar de verdade: a peça vira PNG no tamanho certo ---------- */
const dl=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
const data=async u=>{if(/^data:/.test(u))return u;const b=await (await fetch(u)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})};
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'peca';
async function toPng(html,w,h,css){const d=document.createElement('div');d.innerHTML=html;for(const i of d.querySelectorAll('img'))i.setAttribute('src',await data(i.getAttribute('src')));
 const font=await data('fonts/InterVariable.woff2');const x=new XMLSerializer();const inner=[...d.childNodes].map(n=>x.serializeToString(n)).join('');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px"><style>@font-face{font-family:InterVariable;src:url(${font}) format("woff2");font-weight:100 900}${css}</style>${inner}</div></foreignObject></svg>`;
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();await new Promise(r=>setTimeout(r,120));const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);return await new Promise(r=>c.toBlob(r,'image/png'))}
window.mkPng=async(p,f)=>{const [w,h]=MK_FMT[f||p.f||'feed'][2].split(' × ').map(Number);return toPng(mkPiece(p,{f:f||p.f,mini:0}),w,h,MK_PC_CSS)};
window.mkBaixarPeca=async function(p,f,el){busy(el,1);try{dl(await mkPng(p,f),`${slug(mkB().nome)}-${slug(p.t)}-${f||p.f}.png`);toast(`"${p.t}" baixada em PNG`)}catch(e){toast('Este navegador não deixou gerar a imagem. Tente no Chrome.')}busy(el,0)};
window.mkBaixarLogo=async function(bg,el){const B=mkB();busy(el,1);try{const v=mkLogo(B,bg||'#FFFFFF').replace('class="mkl"','width="1080" height="339" xmlns="http://www.w3.org/2000/svg"');dl(await toPng(`<div style="width:1200px;height:460px;display:grid;place-items:center;${bg?`background:${bg}`:''}">${v}</div>`,1200,460,''),`${slug(B.nome)}-logo.png`);toast('Logo baixado em PNG')}catch(e){toast('Este navegador não deixou gerar a imagem. Tente no Chrome.')}busy(el,0)};
function busy(el,on){if(!el||!document.contains(el))return;el.classList.toggle('mk-busy',!!on);el.setAttribute('aria-busy',on?'true':'false')}

/* ---------- atualizar só o pedaço que mudou: nada pisca e a rolagem não se mexe ---------- */
window.mkUp=function(sel,html){const e=typeof sel==='string'?document.querySelector(sel):sel;if(!e)return null;e.innerHTML=html;if(window.a11yFix)a11yFix(e);return e};
window.mkSwap=function(sel,html){const e=typeof sel==='string'?document.querySelector(sel):sel;if(!e)return null;const t=document.createElement('template');t.innerHTML=html.trim();const n=t.content.firstElementChild;e.replaceWith(n);if(window.a11yFix)a11yFix(n.parentElement);return n};
window.mkRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
})();
