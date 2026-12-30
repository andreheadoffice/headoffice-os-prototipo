/* Bases: o que cabe em cada tipo de campo, e a leitura da planilha escolhida (CSV ou Excel), sem biblioteca de fora.
   Precisa vir antes de js/pages/dados.js. */
{
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const ok=v=>({ok:true,v}),no=(m,curto)=>({ok:false,m,curto:curto||m});
const p2=n=>String(n).padStart(2,'0');
const nf=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=v=>{let s=v.replace(/^r\$\s*/i,'').replace(/\s/g,'');if(!/^-?[\d.,]+$/.test(s)||!/\d/.test(s))return NaN;
 if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return /^-?\d*(\.\d+)?$/.test(s)?parseFloat(s):NaN};
const T={
 data(v){const m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)||v.match(/^(\d{1,2})[\/.\- ](\d{1,2})(?:[\/.\- ](\d{2}|\d{4}))?$/)||v.match(/^(\d{2})(\d{2})(\d{4})$/);
  if(!m)return no('Escreva a data como dia, mês e ano: 23/12/2026.','não é uma data');
  let d,q,a;if(m[1].length===4&&m[0].includes('-')){a=+m[1];q=+m[2];d=+m[3]}else{d=+m[1];q=+m[2];a=m[3]?+m[3]:new Date().getFullYear();if(m[3]&&m[3].length===2)a+=2000}
  if(q<1||q>12)return no(`Não existe mês ${q}. Os meses vão de 1 a 12.`,'esse mês não existe');
  const max=new Date(a,q,0).getDate();if(d<1||d>max)return no(`${MES[q-1][0].toUpperCase()+MES[q-1].slice(1)} de ${a} vai do dia 1 ao dia ${max}.`,'esse dia não existe');
  if(a<1900||a>2100)return no(`Confira o ano: ${a}.`,'ano fora do possível');return ok(`${p2(d)}/${p2(q)}/${a}`)},
 tel(v){if(/[^\d\s()+\-.]/.test(v))return no('Telefone só tem números: DDD e 8 ou 9 dígitos, como (31) 90000-0000.','tem letra no telefone');
  let s=v.replace(/\D/g,'');if((s.length===12||s.length===13)&&s.startsWith('55'))s=s.slice(2);if((s.length===11||s.length===12)&&s[0]==='0'&&s[1]!=='0')s=s.slice(1);
  if(s.length<10){const f=10-s.length;return no(`${f===1?'Falta 1 número':`Faltam ${f} números`}. Use DDD e telefone, como (31) 90000-0000.`,'faltam números')}
  if(s.length>11){const f=s.length-11;return no(`${f===1?'Sobra 1 número':`Sobram ${f} números`}. Use DDD e telefone, como (31) 90000-0000.`,'sobram números')}
  if(s[0]==='0'||s[1]==='0')return no(`Não existe DDD ${s.slice(0,2)}. Confira os dois primeiros números.`,'esse DDD não existe');
  if(s.length===11&&s[2]!=='9')return no('Celular com 9 dígitos começa com 9, como (31) 90000-0000.','não começa com 9');
  return ok(`(${s.slice(0,2)}) ${s.length===11?s.slice(2,7)+'-'+s.slice(7):s.slice(2,6)+'-'+s.slice(6)}`)},
 email(v){const s=v.toLowerCase();if(!s.includes('@'))return no('Falta o @ e o que vem depois dele, como contato@empresa.exemplo.','falta o @');if(/\s/.test(s))return no('E-mail não tem espaço.','tem espaço');
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(s)||/\.\./.test(s))return no('Confira o que vem depois do @: precisa de um ponto, como empresa.exemplo.','incompleto depois do @');return ok(s)},
 numero(v){const n=num(v);return isNaN(n)?no('Este campo só aceita número, como 40 ou 12,5.','não é um número'):ok(v.replace(/\s/g,''))},
 valor(v){const n=num(v);return isNaN(n)?no('Escreva só o valor em reais, como 389,00.','não é um valor'):ok(nf(n))},
 link(v){return /\s/.test(v)||!/^(https?:\/\/)?[^\s\/.]+(\.[^\s\/.]+)+(\/\S*)?$/i.test(v)?no('Cole o endereço da página, como empresa.exemplo.','não é um endereço'):ok(v)},
 sim(v){const s=hoNorm(v);return ['sim','s','x','1','yes','true','verdadeiro'].includes(s)?ok('Sim'):['nao','n','0','no','false','falso'].includes(s)?ok('Não'):no('Use Sim ou Não.','não é sim nem não')}
};
/* aceita(tipo, valor, opções) → {ok, v} já no formato certo, ou {ok:false, m} com o motivo em português */
const aceita=(ty,v,ops)=>{v=String(v==null?'':v).trim();if(!v)return ok('');if(ty==='opcao'){const o=(ops||[]).find(x=>hoNorm(x)===hoNorm(v));return o?ok(o):no(`As opções são ${ops.join(', ')}.`,'não está nas opções')}return T[ty]?T[ty](v):ok(v)};
const tipoDe=vals=>{const L=vals.map(v=>String(v).trim()).filter(Boolean);if(!L.length)return 'texto';if(L.every(v=>/^\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}$/.test(v)))return 'data';if(L.length>1&&L.filter(v=>aceita('tel',v).ok).length>L.length/2)return 'tel';if(L.length>1&&L.filter(v=>aceita('email',v).ok).length>L.length/2)return 'email';
 for(const ty of ['sim','data','email','tel'])if(L.every(v=>!(ty==='sim'&&/^[01]$/.test(v))&&aceita(ty,v).ok))return ty;
 if(L.every(v=>!isNaN(num(v))))return L.some(v=>/^r\$/i.test(v)||/,\d{2}$/.test(v))?'valor':'numero';return 'texto'};
window.CAMPO={aceita,tipoDe};

/* ---------- ler o arquivo ---------- */
function csv(txt){txt=txt.replace(/^\ufeff/,'');const l1=txt.split(/\r?\n/)[0]||'',cont=c=>l1.replace(/"[^"]*"/g,'').split(c).length-1,sep=[';','\t',','].sort((a,b)=>cont(b)-cont(a))[0];
 const R=[];let r=[],c='',q=false;for(let i=0;i<txt.length;i++){const ch=txt[i];if(q){if(ch==='"'){if(txt[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"'&&!c)q=true;else if(ch===sep){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&txt[i+1]==='\n')i++;r.push(c);R.push(r);r=[];c=''}else c+=ch}
 if(c||r.length){r.push(c);R.push(r)}return tabela(R)}
function tabela(R){R=R.map(r=>r.map(v=>String(v==null?'':v).trim())).filter(r=>r.some(Boolean));if(R.length<2)throw Error('vazia');const head=R[0].slice();while(head.length&&!head[head.length-1])head.pop();if(!head.length)throw Error('vazia');
 return {head:head.map((h,i)=>h||'Coluna '+(i+1)),rows:R.slice(1).map(r=>head.map((_,i)=>r[i]||''))}}
/* Excel é um zip com XML dentro: abre só o que interessa, a primeira aba */
async function xlsx(buf){const d=new DataView(buf),u=new Uint8Array(buf),td=new TextDecoder();let e=buf.byteLength-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('formato');
 const F={};let p=d.getUint32(e+16,true);for(let i=0,n=d.getUint16(e+10,true);i<n;i++){const nl=d.getUint16(p+28,true);F[td.decode(u.subarray(p+46,p+46+nl))]={m:d.getUint16(p+10,true),s:d.getUint32(p+20,true),o:d.getUint32(p+42,true)};p+=46+nl+d.getUint16(p+30,true)+d.getUint16(p+32,true)}
 const le=async n=>{const f=F[n];if(!f)return null;const a=f.o+30+d.getUint16(f.o+26,true)+d.getUint16(f.o+28,true),b=u.subarray(a,a+f.s);const t=f.m?await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():td.decode(b);return new DOMParser().parseFromString(t,'application/xml')};
 const tx=x=>[...x.getElementsByTagName('t')].map(t=>t.textContent).join(''),ss=await le('xl/sharedStrings.xml'),S=ss?[...ss.getElementsByTagName('si')].map(tx):[];
 const st=await le('xl/styles.xml'),nfm={};let xf=[];if(st){[...st.getElementsByTagName('numFmt')].forEach(n=>nfm[n.getAttribute('numFmtId')]=n.getAttribute('formatCode'));const cx=st.getElementsByTagName('cellXfs')[0];xf=cx?[...cx.getElementsByTagName('xf')].map(x=>x.getAttribute('numFmtId')):[]}
 const dt=s=>{const k=xf[+s];return k&&((+k>=14&&+k<=17)||+k===22||/[dy]/i.test((nfm[k]||'').replace(/\[[^\]]*\]|"[^"]*"/g,'')))};
 const sh=await le(Object.keys(F).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))[0]);if(!sh)throw Error('formato');
 const R=[...sh.getElementsByTagName('row')].map(r=>{const o=[];[...r.getElementsByTagName('c')].forEach((c,i)=>{const ref=(c.getAttribute('r')||'').replace(/\d/g,'');let j=0;for(const ch of ref)j=j*26+ch.charCodeAt(0)-64;j=ref?j-1:i;const t=c.getAttribute('t'),v=(c.getElementsByTagName('v')[0]||{}).textContent;
   o[j]=t==='s'?S[+v]:t==='inlineStr'?tx(c):t==='b'?(v==='1'?'Sim':'Não'):v==null?'':t==='str'?v:dt(c.getAttribute('s'))?(z=>`${p2(z.getUTCDate())}/${p2(z.getUTCMonth()+1)}/${z.getUTCFullYear()}`)(new Date((+v-25569)*864e5)):v.replace('.',',')});return Array.from(o,x=>x||'')});
 return tabela(R)}
async function ler(f){if(f.size>5e6)throw Error('grande');const n=f.name.toLowerCase(),buf=await f.arrayBuffer(),u=new Uint8Array(buf);
 if(u[0]===0x50&&u[1]===0x4b)return {nome:f.name,...await xlsx(buf)};if(/\.xls$/.test(n)||u[0]===0xd0)throw Error('antigo');if(!/\.(csv|tsv|txt)$/.test(n))throw Error('formato');
 let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\ufffd'))t=new TextDecoder('windows-1252').decode(buf);return {nome:f.name,...csv(t)}}
const ERR={vazia:'A planilha está vazia ou só tem a linha dos nomes.',grande:'O arquivo passa de 5 MB. Divida em partes menores.',antigo:'Este é o Excel antigo (.xls). Salve como .xlsx ou CSV e escolha de novo.',formato:'Não consegui ler este arquivo. Use CSV ou Excel (.xlsx).'};
window.PLANILHA={ler,csv,erro:e=>ERR[e&&e.message]||ERR.formato};
}
