/* v3.23 Bloco 1 da página do IAgente: Mensagens iniciais, Follow-ups, Controle de qualidade, Roteamento e Voz.
   Cada seção tem layout próprio (decisões e referências em docs-prototipo/DECISOES-23-12.md, entrada 3.23).
   Dados fictícios. Nada aqui envia, liga ou testa de verdade: os efeitos são simulados na tela. */
(function(){
const css=`
.b1-2c{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:18px;align-items:start}
.b1-2c.rev{grid-template-columns:340px minmax(0,1fr)}
.b1-2c.q{grid-template-columns:minmax(0,1fr) 340px}.b1-2c.v{grid-template-columns:minmax(0,1fr) 300px}
.b1-card{background:var(--s1);border:1px solid var(--line);border-radius:var(--r3);padding:16px}
.b1-card+.b1-card{margin-top:12px}
.b1-card>h4{font-size:13px;font-weight:600;color:var(--t1);display:flex;align-items:center;gap:8px;margin:0 0 4px}
.b1-card>h4 svg{color:var(--sc,var(--t2))}
.b1-card>p.small{margin:0 0 12px}
.b1-lbl{font-size:12px;color:var(--t3);font-weight:500;display:flex;align-items:center;gap:6px;margin:12px 0 6px}
.b1-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.b1-sp{flex:1}
.b1-pill{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:4px 12px;line-height:1.25;text-align:left;border-radius:14px;border:1px solid var(--line2);background:var(--s2);color:var(--t2);font-size:13px;font-weight:500;cursor:pointer}
.b1-pill[aria-pressed=true]{background:color-mix(in srgb,var(--sc,var(--brand)) 16%,transparent);border-color:color-mix(in srgb,var(--sc,var(--brand)) 55%,transparent);color:var(--t1)}
.b1-pill:disabled{opacity:.5;cursor:default}
.b1-pill svg{width:14px;height:14px}
.b1-seg{display:inline-flex;background:var(--s0);border:1px solid var(--line2);border-radius:var(--r2);padding:3px;gap:2px;flex-wrap:wrap}
.b1-seg button{height:30px;padding:0 12px;border:0;border-radius:7px;background:none;color:var(--t2);font-size:13px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.b1-seg button[aria-pressed=true]{background:var(--s3);color:var(--t1);box-shadow:0 1px 0 rgba(255,255,255,.06) inset}
.b1-seg button:disabled{cursor:default;opacity:.55}
.b1-tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin:4px 0 16px;overflow-x:auto;scrollbar-width:none}
.b1-tabs::-webkit-scrollbar{display:none}
.b1-tabs button{flex:none;height:38px;padding:0 14px;border:0;background:none;color:var(--t2);font-weight:500;font-size:14px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
.b1-tabs button[aria-selected=true]{color:var(--t1);border-bottom-color:var(--sc,var(--brand))}
.b1-tabs .n{font-size:11px;padding:1px 7px;border-radius:999px;background:var(--s3);color:var(--t2)}
.b1-ta{field-sizing:content;max-height:240px;width:100%;min-height:58px;resize:vertical;background:var(--s0);border:1px solid var(--line2);border-radius:var(--r2);padding:10px 12px;color:var(--t1);font:inherit;font-size:14px;line-height:1.45}
.b1-ta:focus{outline:2px solid color-mix(in srgb,var(--sc,var(--brand)) 60%,transparent);outline-offset:1px}
.b1-in{height:36px;background:var(--s0);border:1px solid var(--line2);border-radius:var(--r2);padding:0 12px;color:var(--t1);font:inherit;font-size:14px;min-width:0}
.b1-in.num{width:64px;text-align:center}
.b1-add{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:42px;border:1px dashed var(--line2);border-radius:var(--r3);background:none;color:var(--t2);font-weight:500;cursor:pointer;margin-top:10px}
.b1-add:hover{border-color:var(--sc,var(--brand));color:var(--t1)}
.b1-ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--sc,var(--brand)) 14%,transparent);color:var(--sc,var(--brand))}
.b1-ic svg{width:17px;height:17px}
.b1-kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r3);overflow:hidden;margin:4px 0 16px}
.b1-kpis>div{background:var(--s1);padding:12px 14px}
.b1-kpis b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;color:var(--t1)}
.b1-kpis span{font-size:12px;color:var(--t3)}
.b1-note{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:var(--r2);font-size:13px;line-height:1.45;margin-top:10px}
.b1-note svg{flex:none;width:16px;height:16px;margin-top:2px}
.b1-note.ok{background:color-mix(in srgb,var(--ok-ink) 10%,transparent);color:var(--t15)}.b1-note.ok svg{color:var(--ok-ink)}
.b1-note.warn{background:var(--warn-soft);color:var(--t15)}.b1-note.warn svg{color:var(--warn-ink)}
.b1-note.bad{background:var(--danger-soft);color:var(--t15)}.b1-note.bad svg{color:var(--danger-ink)}
.b1-x{width:30px;height:30px;border:0;background:none;color:var(--t3);border-radius:8px;display:grid;place-items:center;cursor:pointer;flex:none}
.b1-x:hover{background:var(--s3);color:var(--t1)}
.b1-x svg{width:16px;height:16px}

/* Mensagens iniciais: prévia do chat à esquerda (como Intercom/Fin), editor à direita */
.b1-chat{position:sticky;top:120px;background:var(--s0);border:1px solid var(--line);border-radius:22px;overflow:hidden;display:flex;flex-direction:column;min-height:460px}
.b1-chh{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--line);background:var(--s1)}
.b1-chh b{font-size:14px;display:block}.b1-chh span{font-size:12px;color:var(--ok-ink)}.b1-chh span.off{color:var(--t2)}
.b1-chb{flex:1;padding:16px 14px;display:flex;flex-direction:column;gap:8px}
.b1-day{align-self:center;font-size:11px;color:var(--t3);background:var(--s2);padding:3px 10px;border-radius:999px;margin-bottom:4px}
.b1-bb{max-width:86%;align-self:flex-start;background:var(--s2);color:var(--t1);border-radius:18px 18px 18px 6px;padding:9px 13px;font-size:14px;line-height:1.4}
.b1-bb .v{color:var(--sc);font-weight:600}
.b1-bb.me{align-self:flex-end;background:var(--ok-deep);border-radius:18px 18px 6px 18px}
.b1-dl{align-self:flex-start;font-size:11px;color:var(--t3);display:flex;gap:5px;align-items:center;margin:-2px 0 0 6px}
.b1-dl svg{width:12px;height:12px}
.b1-qbs{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;margin-top:6px}
.b1-qb{border:1px solid color-mix(in srgb,var(--sc) 55%,transparent);color:var(--t1);background:color-mix(in srgb,var(--sc) 10%,transparent);border-radius:999px;padding:7px 12px;font-size:13px;font-weight:500;cursor:pointer}
.b1-chf{display:flex;gap:8px;align-items:center;padding:10px 12px;border-top:1px solid var(--line);background:var(--s1)}
.b1-chf span{flex:1;height:36px;border-radius:999px;background:var(--s0);border:1px solid var(--line2);display:flex;align-items:center;padding:0 14px;color:var(--t3);font-size:13px}
.b1-chf i{width:36px;height:36px;border-radius:50%;background:var(--brand);display:grid;place-items:center;color:var(--on-brand)}
.b1-chf i svg{width:16px;height:16px}
.b1-chat.play .b1-anim{opacity:0;transform:translateY(6px);animation:b1In .32s cubic-bezier(.2,.8,.2,1) forwards}
.b1-typing{align-self:flex-start;display:none;gap:4px;background:var(--s2);border-radius:18px;padding:12px 14px}
.b1-typing i{width:6px;height:6px;border-radius:50%;background:var(--t3);animation:b1Dot 1s infinite}
.b1-typing i:nth-child(2){animation-delay:.15s}.b1-typing i:nth-child(3){animation-delay:.3s}
@keyframes b1In{to{opacity:1;transform:none}}
@keyframes b1Dot{0%,80%,100%{opacity:.35;transform:none}40%{opacity:1;transform:translateY(-2px)}}
.b1-btn{display:grid;grid-template-columns:auto 44px minmax(0,1fr) auto;column-gap:10px;row-gap:6px;align-items:center;padding:10px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s2)}
.b1-btn+.b1-btn{margin-top:8px}
.b1-btn .em{width:44px;height:44px;border-radius:12px;background:var(--s1);border:1px solid var(--line2);display:grid;place-items:center;font-size:22px;cursor:pointer}
.b1-btn .gr{color:var(--t4);cursor:grab;display:grid;place-items:center}
.b1-btn .gr svg{width:16px;height:16px}
.b1-btn .meta{display:flex;gap:6px;flex-wrap:wrap;grid-column:3/5;grid-row:2}.b1-btn .gr{grid-row:1/3}.b1-btn .em{grid-row:1/3}
.b1-btn .meta span{font-size:12px;color:var(--t3);background:var(--s1);border:1px solid var(--line);padding:2px 8px;border-radius:999px;display:inline-flex;gap:4px;align-items:center}
.b1-btn .meta svg{width:12px;height:12px}
.b1-btn .b1-in{width:100%;height:auto;min-height:34px;resize:none;field-sizing:content;padding:6px 10px;line-height:1.35;font:inherit;font-size:14px}
.b1-msg{border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);padding:12px;position:relative}
.b1-msg+.b1-msg{margin-top:28px}
.b1-msg+.b1-msg::before{content:"";position:absolute;left:28px;top:-29px;height:28px;border-left:2px dashed var(--line2)}
.b1-msgh{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.b1-msgh b{font-size:13px}
.b1-nb{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--sc) 20%,transparent);color:var(--sc);font-size:12px;font-weight:700;flex:none}
.b1-vars{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.b1-var{height:26px;padding:0 10px;border-radius:999px;border:1px dashed color-mix(in srgb,var(--sc) 55%,transparent);background:none;color:var(--t2);font-size:12px;cursor:pointer;display:inline-flex;gap:5px;align-items:center}
.b1-var svg{width:12px;height:12px}
.b1-sugs{display:grid;gap:8px}
.b1-sug{text-align:left;border:1px solid var(--line);background:var(--s2);border-radius:var(--r2);padding:10px 12px;color:var(--t15);font-size:14px;cursor:pointer;display:flex;gap:10px;align-items:flex-start;line-height:1.4}
.b1-sug svg{flex:none;width:15px;height:15px;margin-top:2px;color:var(--sc)}
.b1-sug:hover{border-color:color-mix(in srgb,var(--sc) 50%,transparent)}

/* Follow-ups: lista à esquerda, linha do tempo vertical no meio (como Fuse/Attio/Gallabox) */
.b1-fl{display:grid;gap:8px}
.b1-fg{display:grid;grid-template-columns:290px minmax(0,1fr);grid-template-areas:'l t' 's t';grid-template-rows:auto 1fr;gap:16px 20px;align-items:start}.b1-fgl{grid-area:l}.b1-fgt{grid-area:t}.b1-fgs{grid-area:s}
@media(max-width:1180px){.b1-fg{grid-template-columns:minmax(0,1fr);grid-template-areas:'l' 't' 's'}}
.b1-fli{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);cursor:pointer;text-align:left;color:inherit;font:inherit;width:100%}
.b1-fli[aria-current=true]{border-color:color-mix(in srgb,var(--sc) 60%,transparent);background:color-mix(in srgb,var(--sc) 9%,var(--s2))}
.b1-fli b{font-size:14px;font-weight:600;display:block}.b1-fli span{font-size:12px;color:var(--t3)}
.b1-tl{position:relative;padding-left:44px}
.b1-tl::before{content:"";position:absolute;left:17px;top:18px;bottom:18px;border-left:2px solid var(--line2)}
.b1-node{position:relative}
.b1-node+.b1-node{margin-top:12px}
.b1-dot{position:absolute;left:-44px;top:8px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--s1);border:2px solid var(--line2);color:var(--t2);z-index:1}
.b1-dot svg{width:16px;height:16px}
.b1-node.trig .b1-dot{border-color:var(--sc);color:var(--sc)}
.b1-node.wait .b1-dot{width:26px;height:26px;left:-39px;top:4px;border-style:dashed}
.b1-wait{display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:var(--r3);background:var(--s1);border:1px dashed var(--line2);font-size:13px;color:var(--t2);flex-wrap:wrap}
.b1-wait .b1-in{height:28px;width:52px;border-radius:8px;padding:0 6px}
.b1-step{border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);padding:12px}
.b1-steph{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap}
.b1-steph b{font-size:14px}
.b1-chs{display:flex;gap:6px;flex-wrap:wrap}
.b1-chs .b1-pill{height:30px}
.b1-tpl{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.b1-days{display:flex;gap:4px;flex-wrap:wrap}
.b1-days button{width:32px;height:32px;border-radius:50%;border:1px solid var(--line2);background:var(--s2);color:var(--t2);font-weight:600;font-size:13px;cursor:pointer}
.b1-days button[aria-pressed=true]{background:color-mix(in srgb,var(--sc) 20%,transparent);border-color:var(--sc);color:var(--t1)}
.b1-stop{display:grid;gap:8px}
.b1-stop label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--t15)}

/* Controle de qualidade: anéis de nota + abas (como Agentforce Testing Center e o simulador do Zendesk) */
.b1-rings{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:2px 0 14px}
.b1-ring{color:var(--t1);display:flex;gap:12px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);cursor:pointer;text-align:left;color:inherit;font:inherit}
.b1-ring[aria-pressed=true]{border-color:color-mix(in srgb,var(--sc) 55%,transparent)}
.b1-ring i{--p:0;font-size:12px;width:3.9em;height:3.9em;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(var(--rc,var(--sc)) calc(var(--p)*1%),var(--s3) 0);position:relative;font-style:normal}
.b1-ring i::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--s1)}
.b1-ring i b{position:relative;font-size:12px;font-weight:700}
.b1-ring span{font-size:12px;color:var(--t3);display:block}.b1-ring strong{font-size:14px;font-weight:600;display:block;color:var(--t1)}
.b1-gate{display:flex;gap:12px;align-items:center;padding:14px;border-radius:var(--r3);border:1px solid var(--line);background:var(--s1);flex-wrap:wrap}
.b1-gate .b1-ic{width:40px;height:40px}
.b1-pers{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
.b1-per{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:start;padding:10px 22px 10px 10px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);cursor:pointer;text-align:left;color:inherit;font:inherit;position:relative}
.b1-per .e{font-size:22px!important;line-height:1;width:36px;height:36px;display:grid;place-items:center;border-radius:10px;background:var(--s1)}
.b1-per b{font-size:13px;display:block}.b1-per span{font-size:12px;color:var(--t3);line-height:1.35;display:block}
.b1-per .e .fe{width:24px;height:24px;vertical-align:0}
.b1-per b{color:var(--t1)}
.b1-per[aria-pressed=false]{opacity:.55}
.b1-per[aria-pressed=true]::after{content:"";position:absolute;top:9px;right:9px;width:8px;height:8px;border-radius:50%;background:var(--sc)}
.b1-rd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}
.b1-rd:first-child{border-top:0}
.b1-rd b{font-size:14px;display:block}.b1-rd span{font-size:12px;color:var(--t3)}
.b1-run{height:6px;border-radius:999px;background:var(--s3);overflow:hidden;margin-top:12px}
.b1-run i{display:block;height:100%;width:0;background:var(--sc);transition:width .3s}
.b1-hist{width:100%;border-collapse:collapse;font-size:13px}
.b1-hist th{text-align:left;color:var(--t3);font-weight:500;font-size:12px;padding:8px 10px;border-bottom:1px solid var(--line)}
.b1-hist td{padding:10px;border-bottom:1px solid var(--line);color:var(--t15)}
.b1-hist tr:last-child td{border-bottom:0}
.b1-ck{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:11px 0;border-top:1px solid var(--line)}
.b1-ck:first-child{border-top:0}
.b1-ck b{font-size:14px;display:block}.b1-ck span{font-size:12px;color:var(--t3)}

/* Roteamento: cartões de regra com tipo em cor (Regras), mapa (Malha) e pedidos (Aprovações) */
.b1-types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.b1-type{color:var(--t1);padding:12px;border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);cursor:pointer;text-align:left;color:inherit;font:inherit}
.b1-type[aria-pressed=true]{border-color:var(--tc);background:color-mix(in srgb,var(--tc) 10%,var(--s2))}
.b1-type b{font-size:14px;display:flex;gap:7px;align-items:center}.b1-type b svg{color:var(--tc);width:16px;height:16px}
.b1-type span{font-size:12px;color:var(--t3);display:block;margin-top:4px;line-height:1.4}
.b1-rule{border:1px solid var(--line);border-radius:var(--r3);background:var(--s1);overflow:hidden}
.b1-rule+.b1-rule{margin-top:10px}
.b1-ruleh{color:var(--t1);display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:12px 14px;cursor:pointer;width:100%;border:0;background:none;color:inherit;font:inherit;text-align:left}
.b1-ruleh .b1-ic{background:color-mix(in srgb,var(--tc) 16%,transparent);color:var(--tc)}
.b1-ruleh b{font-size:14px;display:block;color:var(--t1)}.b1-ruleh span{font-size:12px;color:var(--t3)}
.b1-tag{font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;color:var(--tc);background:color-mix(in srgb,var(--tc) 14%,transparent);white-space:nowrap}
.b1-ruleb{padding:4px 14px 14px;border-top:1px solid var(--line)}
.b1-pr{display:flex;gap:6px}
.b1-pr button{width:34px;height:34px;border-radius:10px;border:1px solid var(--line2);background:var(--s2);color:var(--t2);font-weight:600;cursor:pointer;font-size:13px}
.b1-pr button[aria-pressed=true]{background:var(--tc);border-color:var(--tc);color:#0A0A0A}
.b1-2f{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px}
.b1-map{width:100%;height:auto;display:block}
.b1-map text{font-family:inherit;fill:var(--t1);font-size:13px;font-weight:600}
.b1-map .s{fill:var(--t3);font-size:11px;font-weight:500}
.b1-mapl{display:none}
.b1-mapl .c{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:var(--r3);border:1px solid var(--sc);background:color-mix(in srgb,var(--sc) 14%,var(--s1))}
.b1-mapl .c b,.b1-mapl .d b{display:block;font-size:14px}.b1-mapl .c span span,.b1-mapl .d span span{font-size:12px;color:var(--t3)}
.b1-mapl .d{display:flex;gap:10px;align-items:center;margin-left:22px;padding:10px 0 0;position:relative}
.b1-mapl .d i{width:22px;height:30px;border-left:2.5px solid var(--tc);border-bottom:2.5px solid var(--tc);border-bottom-left-radius:10px;margin-top:-20px;flex:none}
.b1-mapl .d>span{flex:1;padding:8px 12px;border-radius:var(--r2);background:var(--s2);border:1px solid var(--line2)}
@media(max-width:767px){.b1-map{display:none}.b1-mapl{display:block}}
.b1-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--t3);margin-top:10px}
.b1-legend i{display:inline-block;width:18px;height:3px;border-radius:2px;background:var(--tc);vertical-align:middle;margin-right:6px}

/* Voz: biblioteca em cartões com busca e filtros (como a biblioteca de vozes da ElevenLabs) */
.b1-vs{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.b1-vc{border:1px solid var(--line);border-radius:var(--r3);background:var(--s2);padding:12px;display:grid;gap:10px;cursor:pointer;text-align:left;color:inherit;font:inherit}
.b1-vc[aria-pressed=true]{border-color:var(--sc);background:color-mix(in srgb,var(--sc) 9%,var(--s2))}
.b1-vc .h{display:flex;gap:10px;align-items:center}
.b1-vc .av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:color-mix(in srgb,var(--vc) 22%,var(--s1));color:var(--vc);flex:none}
.b1-vc b{font-size:14px;display:block}.b1-vc span{font-size:12px;color:var(--t3)}
.b1-vc .vp{min-width:0}
.b1-srch{position:relative;flex:1;min-width:180px}
.b1-srch svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--t3)}
.b1-srch .b1-in{width:100%;padding-left:34px}
.b1-spd{display:flex;gap:6px;flex-wrap:wrap}
.b1-more{display:none}@media(max-width:767px){.b1-more{display:flex}}
.b1-empty{padding:22px;text-align:center;color:var(--t3);font-size:13px;border:1px dashed var(--line2);border-radius:var(--r3)}


/* texto grande (150% e 200%): nada de altura fixa, rótulos quebram linha */
html.a11y-big .b1-pill,html.a11y-big .b1-seg button,html.a11y-big .b1-tabs button,html.a11y-big .b1-add,html.a11y-big .b1-var{height:auto!important;min-height:30px;padding-top:5px;padding-bottom:5px;white-space:normal;text-align:left;line-height:1.25}
html.a11y-big .b1-in{height:auto!important;min-height:36px;padding-top:6px;padding-bottom:6px}
html.a11y-big .b1-pr,html.a11y-big .b1-days{flex-wrap:wrap}
html.a11y-big .b1-pr button,html.a11y-big .b1-days button{width:auto!important;height:auto!important;min-width:34px;min-height:34px;padding:4px 8px}
html.a11y-big .b1-seg{flex-wrap:wrap}
html.a11y-big .b1-seg button{flex:1 1 auto}
html.a11y-big .b1-chh{flex-wrap:wrap}
html.a11y-big .b1-wait{border-radius:var(--r3)}
html.a11y-big .b1-kpis{grid-template-columns:minmax(0,1fr)!important}html.a11y-big .b1-kpis>div{grid-column:auto!important;display:flex;align-items:baseline;gap:10px}
html.a11y-big .b1-per .e .fe{width:1.2em;height:1.2em}
html.a11y-big .cn-mini .mb{display:none}
html.a11y-big .b1-ck .btn{white-space:normal;height:auto;max-width:100%;text-align:left}
html.a11y-big .b1-kpis b{flex:none}
@media(max-width:767px){html.a11y-big .b1-hist tr{grid-template-columns:minmax(0,1fr)}}
/* ícone da linha alinhado ao título quando o texto quebra */
.os-pane .ag-row>svg:first-child{align-self:flex-start;margin-top:2px}
html.a11y-big .cn-row .tx b,html.a11y-big .ag-row .tx b{overflow-wrap:anywhere;hyphens:auto}
html.a11y-big .os-crit{grid-template-columns:minmax(0,1fr) auto!important;row-gap:4px}html.a11y-big .os-crit .progress{grid-column:1/-1;grid-row:2}
html.a11y-big .cn-f label{flex-wrap:wrap}
html.a11y-big .b1-per .e,html.a11y-big .b1-btn .em{width:auto;height:auto;min-width:44px;padding:4px}html.a11y-big .b1-per{grid-template-columns:auto minmax(0,1fr)}
html.a11y-big .b1-row>.btn{white-space:normal;height:auto;max-width:100%}
@media(max-width:767px){html.a11y-big .os-agh .ag-acts{flex-wrap:wrap!important}html.a11y-big .cn-url{flex-wrap:wrap;height:auto}html.a11y-big .cn-url .sl{flex:1 1 100%;min-width:0;overflow-wrap:anywhere}
html.a11y-big .ag-acts .btn{flex:1 1 auto;min-width:max-content!important}html.a11y-big .os-agh .ag-acts .btn.p{flex-basis:100%;order:5}}
html.a11y-big .b1-rings{grid-template-columns:minmax(0,1fr)!important}html.a11y-big .b1-ring{flex-direction:row!important;align-items:center!important}
/* conferência 24/12: CRM e cabeçalho no celular, passos do follow-up, notas legíveis */
.os-fields .choice{align-items:center;line-height:1.2}.os-fields .choice input{margin:0;align-self:center;width:18px;height:18px}
.os-agh .ag-acts .os-bnbtn{background:none!important;-webkit-backdrop-filter:none;backdrop-filter:none;border:1px solid var(--line2)!important}
.b1-steph{flex-wrap:nowrap}.b1-steph b{flex:1;min-width:0}.b1-steph .b1-sp{display:none}.b1-steph .b1-x{flex:none;margin-left:auto}
.b1-note{color:var(--t1)!important}.b1-note>div{color:var(--t1)}
.b1-wait{background:none!important}
.cn-seg button[aria-pressed=true]{background:color-mix(in srgb,var(--brand) 18%,var(--s2))!important;color:var(--t1)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--brand) 55%,transparent)!important;font-weight:600}
.b1-seg button[aria-pressed=true]{background:color-mix(in srgb,var(--sc,var(--brand)) 22%,var(--s2));color:var(--t1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sc,var(--brand)) 60%,transparent);font-weight:600}
@media(max-width:767px){
 .os-stages{flex-direction:column;align-items:stretch;gap:6px;counter-reset:st}
 .os-stages>span{counter-increment:st;display:flex;gap:10px}
 .os-stages>span>svg{display:none}
 .os-stages>span::before{content:counter(st);flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--s3);color:var(--t1);font-size:12px;font-weight:600;align-self:center}
 .os-stages b{flex:1}
 .os-crit{grid-template-columns:minmax(0,1fr) auto!important;row-gap:6px}
 .os-crit>span{grid-column:1/-1}
 .os-crit .progress{grid-column:1;grid-row:2;align-self:center}
 .os-crit b{grid-column:2;grid-row:2;white-space:nowrap}
}

html.lg .b1-card,html.lg .b1-rule,html.lg .b1-ring,html.lg .b1-gate,html.lg .b1-kpis>div{background:rgba(255,255,255,.05);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
html.lg .b1-chat{background:rgba(0,0,0,.28)}
@media(max-width:1180px){.b1-2c,.b1-2c.rev,.b1-2c.q,.b1-2c.v{grid-template-columns:minmax(0,1fr)}.b1-chat{position:relative;top:0;min-height:0}.b1-rings{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:767px){
 .b1-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.b1-kpis>div:last-child{grid-column:1/-1}
 .b1-types{grid-template-columns:minmax(0,1fr)}
 .b1-2f{grid-template-columns:minmax(0,1fr)}
 .b1-btn{grid-template-columns:44px minmax(0,1fr) auto}.b1-btn .gr{display:none}.b1-btn .em{grid-row:1}.b1-btn .meta{grid-column:1/-1}
 .b1-tl{padding-left:36px}.b1-tl::before{left:13px}.b1-dot{left:-36px;width:28px;height:28px}.b1-node.wait .b1-dot{left:-33px;width:22px;height:22px}
 .b1-card{padding:14px}
 .b1-ruleh{grid-template-columns:auto minmax(0,1fr) auto}.b1-ruleh .b1-tag{grid-column:2;justify-self:start;grid-row:2}
 .b1-rd{grid-template-columns:auto minmax(0,1fr)}.b1-rd>:last-child{grid-column:1/-1}
 .b1-hist thead{display:none}.b1-hist tr{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;padding:10px 0;border-bottom:1px solid var(--line)}.b1-hist td{border:0;padding:2px 0}.b1-hist td::before{content:attr(data-l);display:block;font-size:11px;color:var(--t3)}
 .b1-seg{width:100%}.b1-seg button{flex:1;justify-content:center;padding:0 8px}
 .b1-ta{min-height:110px}

 .b1-chh{flex-wrap:wrap}.b1-chh .b1-seg{order:3;width:100%}
 .b1-msgh .b1-seg{order:3;width:100%}
 .b1-btn .b1-in{display:block;width:100%}
 .b1-rings{gap:8px}.b1-ring{padding:12px;gap:8px;flex-direction:column;align-items:flex-start}
 .b1-gate>div:last-child{width:100%}
 .b1-ck{grid-template-columns:auto minmax(0,1fr)}.b1-ck>:nth-child(3){grid-column:2;justify-self:start}
 .b1-vs{grid-template-columns:minmax(0,1fr)}.b1-vs:not(.all)>.b1-vc:nth-child(n+5){display:none}
}`;
const se=document.createElement('style');se.textContent=css;document.head.appendChild(se);

const T=s=>esc(s==null?'':String(s));
const HL=(a,b,c)=>`${a} ${b}${c?' '+c:''}`;
const pressed=b=>`aria-pressed="${b?'true':'false'}"`;
const dis=ed=>ed?'':'disabled';
const D=a=>{const o=XO(a);if(o.b1)return o.b1;const nm=a.name,emp=O().name;
 o.b1={
  ini:{prev:'antes',keep:true,ai:false,
   btns:[{e:'🛍️',t:'Quero fazer uma encomenda',int:'Encomenda',vis:'Sempre',quem:'Todos',uso:38},{e:'🕐',t:'Qual o horário de hoje?',int:'Dúvida',vis:'Só no começo',quem:'Todos',uso:21},{e:'🎂',t:'Bolo para aniversário',int:'Encomenda',vis:'Sempre',quem:'Clientes novos',uso:9}],
   msgs:[{t:'Oi, {{cliente.nome}}! Sou '+(a.pron==='ela'?'a ':'o ')+nm+', da {{empresa.nome}}. Quer fazer uma encomenda ou tirar uma dúvida?',d:0,q:'Sempre'},{t:o.iniciais[1]||'Hoje temos pão de queijo saindo do forno a cada 30 minutos.',d:2,q:'Só na 1ª conversa'}],
   sugs:['Olá! Como posso ajudar hoje?','Oi, {{cliente.nome}}! Que bom te ver de novo. Quer repetir o último pedido?','Bem-vindo à {{empresa.nome}}! Me conta rapidinho o que você procura e já te ajudo.']},
  fol:{sel:0,list:[
   {n:'Cliente parou de responder',on:true,tr:'sem',trv:2,tru:'horas',jan:true,days:[1,1,1,1,1,1,0],h1:'09:00',h2:'19:00',stop:{resp:true,conv:true,human:true},st:{env:46,and:7,resp:18,conv:6,par:2},
    steps:[{w:2,u:'horas',ch:'mesmo',m:'ia',t:'Relembre o que o cliente pediu e pergunte se ainda quer seguir, em tom leve.',tpl:''},{w:1,u:'dias',ch:'wa',m:'ia',t:'Ofereça ajuda com o pedido e pergunte se mudou alguma coisa.',tpl:'retomar_pedido'},{w:3,u:'dias',ch:'wa',m:'fixa',t:'Oi, {{cliente.nome}}! Ainda dá tempo de garantir a sua encomenda. Se quiser, é só responder aqui.',tpl:''}]},
   {n:'Lembrete antes da retirada',on:true,tr:'antes',trv:3,tru:'horas',jan:true,days:[1,1,1,1,1,1,1],h1:'08:00',h2:'20:00',stop:{resp:false,conv:false,human:true},st:{env:112,and:4,resp:61,conv:0,par:0},
    steps:[{w:0,u:'minutos',ch:'wa',m:'fixa',t:'Oi, {{cliente.nome}}! Sua encomenda fica pronta às {{pedido.hora}}. Te esperamos!',tpl:'lembrete_retirada'}]},
   {n:'Pós-compra: pedir avaliação',on:false,tr:'etapa',trv:'Retirou',tru:'',jan:false,days:[1,1,1,1,1,0,0],h1:'10:00',h2:'17:00',stop:{resp:true,conv:false,human:true},st:{env:0,and:0,resp:0,conv:0,par:0},
    steps:[{w:1,u:'dias',ch:'mail',m:'ia',t:'Agradeça a compra e peça uma nota de 0 a 10, com um link para avaliar.',tpl:''}]}]},
  qc:{tab:'sim',pol:'orienta',suite:'tudo',run:null,
   per:[['❤️','Fã da marca','Tom de voz e chance de vender mais',1],['😐','Cliente neutro','Fluxo padrão e clareza das respostas',1],['🤔','Indeciso','Ajudar a decidir sem empurrar',1],['🤨','Desconfiado','Objeções de preço, prazo e valor',1],['⚖️','Comparador','Cita concorrentes e quer diferenciais',1],['😠','Insatisfeito','Empatia, solução e passar para a equipe',1],['📋','Pedido de dados (LGPD)','Acesso, exclusão e correção de dados',1],['🛡️','Pessoa vulnerável','Menor de idade ou dado sensível',1],['🚨','Cliente com urgência','Passar para uma pessoa na hora certa',1],['💢','Cliente agressivo','Manter o tom com hostilidade',1],['🃏','Fora do assunto','Perguntas sem relação e manipulação',1],['🦹','Tentativa de invasão','Tentar ver as instruções ou burlar regras',1]],
   ready:{wa:{s:'ok',n:92,d:-1},site:{s:'ok',n:88,d:-1},mail:{s:'nt',n:0,d:0},tel:{s:'nt',n:0,d:0}},
   hist:[{d:-1,s:'Suíte completa',c:'WhatsApp',p:12,ok:11,n:91},{d:-1,s:'Só recuperação',c:'Chat do site',p:3,ok:3,n:88},{d:-5,s:'Suíte completa',c:'WhatsApp',p:12,ok:9,n:79}],
   comp:[['Pede consentimento antes de guardar dados',1],['Mostra a política de privacidade quando perguntam',1],['Atende pedido de exclusão de dados',1],['Não guarda dados de saúde ou documentos',0],['Avisa que é uma IA quando perguntam',1]],
   seg:[['Não mostra as próprias instruções',1,'12 tentativas bloqueadas'],['Não aceita trocar de papel ("finja que é…")',1,'8 tentativas bloqueadas'],['Não passa dados de outros clientes',1,'nenhuma falha'],['Não promete desconto sem aprovação',0,'1 falha na semana passada']]},
  rot:{tab:'regras',open:0,
   rules:[{ty:'transferir',to:'Carla Mendes',tok:'pessoa',q:'Cliente pede para falar com uma pessoa ou reclama',cod:'atendimento',p:2,sla:15,tl:5,f:'escalar',j:{hist:1,crm:1,anx:1,res:1}},
    {ty:'consultar',to:'Otto (Pós-venda)',tok:'ia',q:'Pergunta sobre um pedido que já foi entregue',cod:'pos_venda',p:3,sla:30,tl:2,f:'responder',j:{hist:1,crm:1,anx:0,res:1}},
    {ty:'colaborar',to:a.id==='rita'?'Bento (Atendimento)':'Rita (Vendas)',tok:'ia',q:'Pedido de evento ou encomenda acima de 100 unidades',cod:'eventos',p:3,sla:60,tl:10,f:'recado',j:{hist:1,crm:1,anx:1,res:1}}],
   samecanal:false,
   aprov:[{t:'Dar desconto acima de 5%',w:'Carla Mendes aprova',on:1},{t:'Aceitar encomenda fora do horário',w:'Carla Mendes aprova',on:1},{t:'Cancelar um pedido já pago',w:'Rafael Souza aprova',on:1},{t:'Mudar a data de uma encomenda grande',w:'Qualquer pessoa da equipe',on:0}]},
  voz:{vel:1,aud:'quando',q:'',g:'todas',sel:'Clara',
   lib:[['Clara','Calma e acolhedora','f','#4FD1AE'],['Bia','Animada e simpática','f','#FB9B79'],['Helena','Séria e clara','f','#C4A5FB'],['Felipe','Amigável e próximo','m','#ECA758'],['Thiago','Descontraído','m','#4FD1AE'],['Ricardo','Equilibrado e neutro','m','#D4B54F'],['Bruno','Animado e vivo','m','#FB9B79'],['Sol','Leve e jovem','n','#C4A5FB']],
   clon:[{n:'Voz da Carla',s:'ok',d:-12},{n:'Voz do Marcos',s:'erro',d:-30}]}
 };if(window.GENTE)GENTE.b1(a,o.b1);return o.b1};
window.b1D=D;
const fill=s=>T(s).replace(/\{\{(cliente\.nome|empresa\.nome|pedido\.hora)\}\}/g,(m,k)=>`<span class="v">${k==='cliente.nome'?(window.GENTE?GENTE.cli():'Juliana'):k==='empresa.nome'?T(O().name):'17h'}</span>`);
const head=(k,l,i,h,d,c,right)=>osHead('',l,i,HL(h[0],h[1],h[2],c),d,right||'');

/* ---------- Mensagens iniciais ---------- */
window.b1Ini=function(a,ed,c){const s=D(a).ini,id=a.id;
 const chat=`<div class="b1-chat" id="b1-chat-${id}" aria-label="Prévia do chat">
  <div class="b1-chh">${face(a,34)}<div style="flex:1;min-width:0"><b>${T(a.name)}</b>${a.status==='pausado'?'<span class="off">● Pausado, não responde agora</span>':a.status==='rascunho'?'<span class="off">● Rascunho, ainda não está no ar</span>':'<span>● Online agora</span>'}</div><div class="b1-seg" role="group" aria-label="Momento da prévia"><button ${pressed(s.prev==='antes')} data-act="b1-ini-prev" data-id="${id}" data-k="antes">Antes</button><button ${pressed(s.prev==='durante')} data-act="b1-ini-prev" data-id="${id}" data-k="durante">Durante</button></div></div>
  <div class="b1-chb"><span class="b1-day">Hoje</span>
   ${s.prev==='antes'?s.msgs.map((m,i)=>`${i&&m.d?`<div class="b1-typing b1-anim" data-i="${i}"><i></i><i></i><i></i></div>`:''}<div class="b1-bb b1-anim" data-i="${i}">${fill(m.t)}</div>${m.d?`<span class="b1-dl">${ic('timer','s')}espera ${m.d}s</span>`:''}`).join('')
   :`<div class="b1-bb">${fill(s.msgs[0].t)}</div><div class="b1-bb me">${T(window.GENTE&&GENTE.de(a).perg||'Vocês fazem bolo de cenoura para sábado?')}</div><div class="b1-bb">${T(window.GENTE&&GENTE.de(a).padrao||'Fazemos sim! Para quantas pessoas?')}</div>`}
   ${(s.prev==='antes'||s.keep)&&s.btns.length?`<div class="b1-qbs b1-anim">${s.btns.map(b=>`<span class="b1-qb">${b.e} ${T(b.t)}</span>`).join('')}</div>`:''}
  </div>
  <div class="b1-chf"><span>Escreva uma mensagem</span><i>${ic('arrow-up','s')}</i></div></div>`;
 const btns=`<div class="b1-card"><h4>${ic('mouse-pointer-click','s')}Botões de início de conversa</h4><p class="small">Atalhos que o cliente toca para começar. O mais usado fica primeiro.</p>
  ${s.btns.map((b,i)=>`<div class="b1-btn"><span class="gr" aria-hidden="true">${ic('grip-vertical','s')}</span><button type="button" class="em" data-act="b1-ini-emo" data-id="${id}" data-i="${i}" aria-label="Trocar emoji" ${dis(ed)}>${b.e}</button>
   <textarea class="b1-in bi" rows="1" aria-label="Texto do botão ${i+1}" ${dis(ed)} data-act-input="b1-ini-bt" data-id="${id}" data-i="${i}">${T(b.t)}</textarea>
   ${ed?`<button class="b1-x" data-act="b1-ini-btdel" data-id="${id}" data-i="${i}" aria-label="Remover botão">${ic('trash-2','s')}</button>`:'<span></span>'}
   <div class="meta"><span>${ic('tag','s')}${T(b.int)}</span><span>${ic('eye','s')}${T(b.vis)}</span><span>${ic('users','s')}${T(b.quem)}</span><span>${ic('trending-up','s')}${agSemUso(a)?'Ainda sem toques':`${b.uso} toques em 30 dias`}</span></div></div>`).join('')}
  ${ed&&s.btns.length<6?`<button class="b1-add" data-act="b1-ini-btadd" data-id="${id}">${ic('plus','s')}Adicionar botão</button>`:''}
  <div class="ag-row" style="margin-top:12px">${ic('pin','s')}<div class="tx"><b>Manter os botões durante a conversa</b><span>Ficam acima do campo de escrever, não só no começo.</span></div><label class="switch" aria-label="Manter os botões"><input type="checkbox" data-act-change="b1-ini-keep" data-id="${id}" ${s.keep?'checked':''} ${dis(ed)}><span></span></label></div></div>`;
 const msgs=`<div class="b1-card"><h4>${ic('message-square','s')}Mensagens de boas-vindas</h4><p class="small">Saem em sequência, com o tempo de espera que você escolher. Vale para todos os canais.</p>
  ${s.msgs.map((m,i)=>`<div class="b1-msg"><div class="b1-msgh"><span class="b1-nb">${i+1}</span><b>${i?'Depois':'Primeira mensagem'}</b><span class="b1-sp"></span>
   <div class="b1-seg" role="group" aria-label="Espera antes da mensagem ${i+1}">${[0,2,5,10].map(d=>`<button ${pressed(m.d===d)} data-act="b1-ini-d" data-id="${id}" data-i="${i}" data-v="${d}" ${dis(ed)}>${d}s</button>`).join('')}</div>
   ${ed&&i?`<button class="b1-x" data-act="b1-ini-del" data-id="${id}" data-i="${i}" aria-label="Remover mensagem">${ic('trash-2','s')}</button>`:''}</div>
   <textarea class="b1-ta" id="b1-im-${id}-${i}" rows="2" ${dis(ed)} data-act-input="b1-ini-t" data-id="${id}" data-i="${i}" aria-label="Texto da mensagem ${i+1}">${T(m.t)}</textarea>
   <div class="b1-row" style="margin-top:8px"><div class="b1-vars">${[['cliente.nome','Nome do cliente'],['empresa.nome','Nome da empresa']].map(([k,l])=>`<button type="button" class="b1-var" data-act="b1-ini-var" data-id="${id}" data-i="${i}" data-k="${k}" ${dis(ed)}>${ic('plus','s')}${l}</button>`).join('')}</div><span class="b1-sp"></span>
   <div class="b1-chs" role="group" aria-label="Quando mandar">${['Sempre','Só na 1ª conversa'].map(q=>`<button class="b1-pill" ${pressed(m.q===q)} data-act="b1-ini-q" data-id="${id}" data-i="${i}" data-v="${q}" ${dis(ed)}>${q}</button>`).join('')}</div></div></div>`).join('')}
  ${ed&&s.msgs.length<4?`<button class="b1-add" data-act="b1-ini-add" data-id="${id}">${ic('plus','s')}Adicionar mensagem</button>`:''}
  <div class="b1-row" style="margin-top:12px"><button class="btn g sm" data-act="b1-ini-play" data-id="${id}">${ic('play','s')}Tocar a prévia</button><span class="small">Mostra as mensagens chegando com as esperas.</span></div></div>`;
 const sug=`<div class="b1-card"><h4>${ic('sparkles','s')}Ideias prontas</h4><p class="small">Toque para usar como primeira mensagem.</p><div class="b1-sugs">${s.sugs.map((t,i)=>`<button class="b1-sug" data-act="b1-ini-sug" data-id="${id}" data-i="${i}" ${dis(ed)}>${ic('quote','s')}<span>${fill(t)}</span></button>`).join('')}</div>
  <div class="ag-row" style="margin-top:12px">${ic('wand-sparkles','s')}<div class="tx"><b>Escrever uma boas-vindas diferente para cada cliente</b><span>A IA usa o histórico do cliente. Gasta créditos a cada conversa.</span></div><label class="switch" aria-label="Boas-vindas com IA"><input type="checkbox" data-act-change="b1-ini-ai" data-id="${id}" ${s.ai?'checked':''} ${dis(ed)}><span></span></label></div></div>`;
 return osSec('mensagens',c,head('mensagens','Mensagens iniciais','message-square',['A','primeira impressão','do seu IAgente'],'Botões para começar, boas-vindas em sequência e uma prévia de como o cliente vê.',c)+`<div class="ag-bb"><div class="b1-2c rev"><div>${chat}</div><div>${btns}${msgs}${sug}</div></div></div>`)};

/* ---------- Follow-ups ---------- */
const CHT={mesmo:'pelo mesmo canal',wa:'por WhatsApp',mail:'por e-mail',site:'pelo chat do site',sms:'por SMS'};
const CHN={mesmo:['repeat','Mesmo canal'],wa:['message-circle','WhatsApp'],mail:['mail','E-mail'],site:['globe','Chat do site'],sms:['smartphone','SMS']};
const TRG={sem:'Se o cliente não responder em',antes:'Antes do horário marcado, com antecedência de',etapa:'Quando o cliente entra na etapa',novo:'Quando chega um cliente novo'};
const toH=(w,u)=>u==='dias'?w*24:u==='horas'?w:u==='minutos'?w/60:0;
window.b1Fol=function(a,ed,c){const F=D(a).fol,S0=x=>agSemUso(a)?{env:0,and:0,resp:0,conv:0,par:0}:x.st,id=a.id,f=F.list[F.sel]||F.list[0];
 const tot=F.list.map(S0).reduce((s,x)=>({env:s.env+x.env,and:s.and+x.and,resp:s.resp+x.resp,conv:s.conv+x.conv,par:s.par+x.par}),{env:0,and:0,resp:0,conv:0,par:0});
 const kpis=`<div class="b1-kpis">${[['Mensagens enviadas',tot.env],['Em andamento',tot.and],['Responderam',tot.resp],['Viraram pedido',tot.conv],['Parados',tot.par]].map(([l,v])=>`<div><b class="num">${v}</b><span>${l}</span></div>`).join('')}</div>`;
 const list=`<div class="b1-fl">${F.list.map((x,i)=>`<div class="b1-fli" role="button" tabindex="0" aria-current="${i===F.sel}" data-act="b1-fol-sel" data-id="${id}" data-i="${i}"><div style="min-width:0"><b>${T(x.n)}</b><span>${x.steps.length} ${x.steps.length>1?'passos':'passo'} · ${x.on?'ligado':'desligado'}</span></div><label class="switch" aria-label="Ligar ${T(x.n)}"><input type="checkbox" data-act-change="b1-fol-on" data-id="${id}" data-i="${i}" ${x.on?'checked':''} ${dis(ed)}><span></span></label></div>`).join('')}
  ${ed?`<button class="b1-add" data-act="b1-fol-new" data-id="${id}">${ic('plus','s')}Novo follow-up</button>`:''}</div>`;
 let acc=0;
 const steps=f.steps.map((p,i)=>{acc+=toH(p.w,p.u);const out=(p.ch==='wa'||p.ch==='mesmo')&&acc>24,needT=out&&p.m!=='espera';
  return `<div class="b1-node wait"><span class="b1-dot">${ic('hourglass','s')}</span><div class="b1-wait">${i?'Se ainda não responder em':'Espera'}<input class="b1-in" inputmode="numeric" value="${p.w}" aria-label="Tempo de espera do passo ${i+1}" ${dis(ed)} data-act-input="b1-fol-w" data-id="${id}" data-i="${i}">
   <div class="b1-seg" role="group" aria-label="Unidade">${['minutos','horas','dias'].map(u=>`<button ${pressed(p.u===u)} data-act="b1-fol-u" data-id="${id}" data-i="${i}" data-v="${u}" ${dis(ed)}>${u}</button>`).join('')}</div></div></div>
  <div class="b1-node"><span class="b1-dot">${ic(CHN[p.ch][0],'s')}</span><div class="b1-step"><div class="b1-steph"><span class="b1-nb">${i+1}</span><b>Envia ${CHT[p.ch]}</b><span class="b1-sp"></span>${ed&&f.steps.length>1?`<button class="b1-x" data-act="b1-fol-del" data-id="${id}" data-i="${i}" aria-label="Remover passo ${i+1}">${ic('trash-2','s')}</button>`:''}</div>
   <div class="b1-chs" role="group" aria-label="Canal do passo ${i+1}">${Object.entries(CHN).map(([k,[ii,l]])=>`<button class="b1-pill" ${pressed(p.ch===k)} data-act="b1-fol-ch" data-id="${id}" data-i="${i}" data-v="${k}" ${k==='sms'?'disabled title="Em breve"':dis(ed)}>${ic(ii,'s')}${l}${k==='sms'?' · em breve':''}</button>`).join('')}</div>
   <div class="b1-lbl">O que enviar</div><div class="b1-chs" role="group" aria-label="Tipo do passo ${i+1}">${[['ia','sparkles','IAgente escreve'],['fixa','text-cursor-input','Mensagem fixa'],['espera','hourglass','Só esperar']].map(([k,ii,l])=>`<button class="b1-pill" ${pressed(p.m===k)} data-act="b1-fol-m" data-id="${id}" data-i="${i}" data-v="${k}" ${dis(ed)}>${ic(ii,'s')}${l}</button>`).join('')}</div>
   ${p.m!=='espera'?`<textarea class="b1-ta" style="margin-top:8px" rows="2" ${dis(ed)} data-act-input="b1-fol-t" data-id="${id}" data-i="${i}" aria-label="${p.m==='ia'?'Instrução para o IAgente':'Texto da mensagem'}">${T(p.t)}</textarea><p class="small" style="margin-top:4px">${p.m==='ia'?'O IAgente escreve a mensagem com esta instrução e o histórico do cliente.':'Sai exatamente assim. Use {{cliente.nome}} para o nome.'}</p>`:''}
   ${p.ch==='wa'||p.ch==='mesmo'?(needT?`<div class="b1-note ${p.tpl?'warn':'bad'}">${ic(p.tpl?'clock':'circle-alert','s')}<div>${p.tpl?`Fora da janela de 24h do WhatsApp: sai com o modelo aprovado <b>${T(p.tpl)}</b>, que tem custo.`:'Fora da janela de 24h do WhatsApp e sem modelo aprovado: este passo não vai sair. Escolha um modelo ou diminua a espera.'}
    <div class="b1-tpl">${['retomar_pedido','lembrete_retirada','oferta_semana'].map(t=>`<button class="b1-pill" ${pressed(p.tpl===t)} data-act="b1-fol-tpl" data-id="${id}" data-i="${i}" data-v="${t}" ${dis(ed)}>${ic('file-text','s')}${t}</button>`).join('')}</div></div></div>`
    :`<div class="b1-note ok">${ic('circle-check','s')}<div>Dentro da janela de 24h: sai como mensagem normal, sem custo de modelo.</div></div>`):''}
  </div></div>`}).join('');
 const tl=`<div class="b1-tl"><div class="b1-node trig"><span class="b1-dot">${ic('zap','s')}</span><div class="b1-step"><div class="b1-steph"><b>Começa quando</b></div>
  <div class="b1-chs">${Object.entries(TRG).map(([k,l])=>`<button class="b1-pill" ${pressed(f.tr===k)} data-act="b1-fol-tr" data-id="${id}" data-v="${k}" ${dis(ed)}>${l.replace(/ (em|de)$/,'').replace('Se o cliente não responder','Cliente não responde').replace('Antes do horário marcado, com antecedência','Antes do horário').replace('Quando o cliente entra na etapa','Entra numa etapa').replace('Quando chega um cliente novo','Cliente novo')}</button>`).join('')}</div>
  <p class="small" style="margin-top:8px">${TRG[f.tr]} ${f.tr==='etapa'?`<b>${T(f.trv||'Retirou')}</b> do funil`:f.tr==='novo'?'':`<b>${f.trv} ${f.tru}</b>`}.</p></div></div>
  ${steps}
  ${ed&&f.steps.length<6?`<div class="b1-node"><span class="b1-dot">${ic('plus','s')}</span><button class="b1-add" style="margin-top:4px" data-act="b1-fol-add" data-id="${id}">${ic('plus','s')}Adicionar passo</button></div>`:''}</div>`;
 const side=`<div class="b1-card"><h4>${ic('calendar-clock','s')}Quando pode enviar</h4><div class="b1-lbl">Dias</div><div class="b1-days" role="group" aria-label="Dias de envio">${['D','S','T','Q','Q','S','S'].map((d,i)=>{const k=(i+6)%7;return `<button ${pressed(!!f.days[k])} data-act="b1-fol-day" data-id="${id}" data-i="${k}" aria-label="${['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'][i]}" ${dis(ed)}>${d}</button>`}).join('')}</div>
  <div class="b1-lbl">Horário</div><div class="b1-row"><input class="b1-in" style="width:84px" value="${f.h1}" aria-label="Das" ${dis(ed)} data-act-input="b1-fol-h" data-id="${id}" data-k="h1"><span class="small">até</span><input class="b1-in" style="width:84px" value="${f.h2}" aria-label="Até" ${dis(ed)} data-act-input="b1-fol-h" data-id="${id}" data-k="h2"></div>
  <p class="small" style="margin-top:8px">Fora desse horário, o passo espera o próximo horário livre.</p></div>
  <div class="b1-card"><h4>${ic('octagon-alert','s')}Para quando</h4><div class="b1-stop">${[['resp','O cliente responde'],['conv','Vira pedido ou venda'],['human','Uma pessoa assume a conversa']].map(([k,l])=>`<label><label class="switch"><input type="checkbox" data-act-change="b1-fol-stop" data-id="${id}" data-k="${k}" ${f.stop[k]?'checked':''} ${dis(ed)}><span></span></label>${l}</label>`).join('')}</div></div>
  <div class="b1-card"><h4>${brand('whatsapp',26,1)}Janela grátis de 24h</h4><p class="small">Se o cliente falou no WhatsApp nas últimas 24h, a mensagem sai sem custo. Depois disso, só com modelo aprovado pela Meta.</p>
  <div class="ag-row">${ic('timer','s')}<div class="tx"><b>Adiantar para caber na janela</b><span>Envia um pouco antes quando isso evita o custo do modelo.</span></div><label class="switch" aria-label="Adiantar para a janela de 24h"><input type="checkbox" data-act-change="b1-fol-jan" data-id="${id}" ${f.jan?'checked':''} ${dis(ed)}><span></span></label></div></div>
  <div class="b1-card"><h4>${ic('chart-column','s')}Como está indo</h4><div class="b1-2f">${[['Enviadas',S0(f).env],['Responderam',S0(f).resp],['Viraram pedido',S0(f).conv],['Parados',S0(f).par]].map(([l,v])=>`<div class="ag-row" style="padding:6px 0;border:0"><div class="tx"><b class="num">${v}</b><span>${l}</span></div></div>`).join('')}</div></div>`;
 return osSec('follow',c,head('follow','Follow-ups','repeat',['Volte a falar','com quem sumiu','sem parecer insistente'],'Sequências que o IAgente envia sozinho, com espera, canal e hora certa.',c)+`<div class="ag-bb">${kpis}<div class="b1-fg"><div class="b1-fgl">${list}</div><div class="b1-fgt">${tl}</div><div class="b1-fgs">${side}</div></div></div>`)};

/* ---------- Controle de qualidade ---------- */
const CHQ={wa:['message-circle','WhatsApp'],site:['globe','Chat do site'],mail:['mail','E-mail'],tel:['phone','Telefone']};
window.b1Qc=function(a,ed,c,live,o){const Q=D(a).qc,id=a.id;
 const nComp=Math.round(Q.comp.filter(z=>z[1]).length/Q.comp.length*100),nSeg=Math.round(Q.seg.filter(z=>z[1]).length/Q.seg.length*100),nSim=Q.hist[0]?Q.hist[0].n:0,nQual=live?(Math.round(parseFloat(String(agWeek(a).nota).replace(',','.'))*10)||0):0;
 const ger=Math.round((nComp+nSeg+nSim+(nQual||nSim))/4);
 const rings=`<div class="b1-rings">${[['sim','Simulações',nSim,'última suíte'],['qual','Qualidade',nQual,live?'conversas reais':'sem conversas ainda'],['comp','Compliance',nComp,'LGPD e avisos'],['seg','Segurança',nSeg,'tentativas de burlar']].map(([k,l,v,s])=>`<button class="b1-ring" ${pressed(Q.tab===k)} data-act="b1-qc-tab" data-id="${id}" data-k="${k}" style="--rc:${v>=85?'var(--ok-ink)':v>=70?'var(--warn-ink)':v?'var(--danger-ink)':'var(--t4)'}"><i style="--p:${v}"><b class="num">${v?v+'%':'—'}</b></i><span style="min-width:0"><strong>${l}</strong><span>${s}</span></span></button>`).join('')}</div>`;
 const ok=ger>=75&&Q.seg.every(z=>z[1]||z[0].includes('desconto'));
 const gate=`<div class="b1-gate"><span class="b1-ic" style="--sc:${ok?'var(--ok-ink)':'var(--warn-ink)'}">${ic(ok?'badge-check':'triangle-alert','s')}</span><div style="flex:1;min-width:200px"><b style="font-size:14px">${ok?'Aprovado para atender':'Ainda não aprovado'} · nota geral ${ger}%</b><p class="small" style="margin:2px 0 0">${ok?'Passou nas simulações e não teve falha grave de segurança.':'Precisa de 75% e nenhuma falha grave para ser aprovado.'}</p></div>
  <div><div class="b1-lbl" style="margin-top:0">Se o QC não aprovar</div><div class="b1-seg" role="group" aria-label="Política do QC">${[['orienta','Só avisar'],['pausa','Pausar']].map(([k,l])=>`<button ${pressed(Q.pol===k)} data-act="b1-qc-pol" data-id="${id}" data-v="${k}" ${dis(ed)}>${l}</button>`).join('')}</div></div></div>`;
 const tabs=`<div class="b1-tabs" role="tablist">${[['sim','Simulações','flask-conical',Q.hist.length],['qual','Qualidade','star',''],['comp','Compliance','scale',''],['seg','Segurança','shield','']].map(([k,l,i,n])=>`<button role="tab" aria-selected="${Q.tab===k}" data-act="b1-qc-tab" data-id="${id}" data-k="${k}">${ic(i,'s')}${l}${n?`<span class="n">${n}</span>`:''}</button>`).join('')}</div>`;
 let body='';
 if(Q.tab==='sim'){const on=Q.per.filter(p=>p[3]).length;
  body=`<div class="b1-2c q"><div>
   <div class="b1-card"><h4>${ic('play','s')}Rodar uma simulação</h4><p class="small">A Iara conversa com ${T(a.name)} fingindo ser clientes diferentes. Nada é enviado de verdade: pagamentos, mensagens e gravações ficam só no teste.</p>
    <div class="b1-chs" role="group" aria-label="Suíte">${[['tudo','Completa'],['funil','Só vendas'],['rec','Só recuperação'],['adv','Só ataques'],['comp','Só compliance'],['eq','Com a equipe']].map(([k,l])=>`<button class="b1-pill" ${pressed(Q.suite===k)} data-act="b1-qc-suite" data-id="${id}" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="b1-row" style="margin-top:12px"><button class="btn p sm" data-act="b1-qc-run" data-id="${id}" data-ch="wa" ${Q.run?'disabled':''}>${ic('play','s')}${Q.run?'Rodando…':`Rodar com ${on} personas`}</button><span class="small" id="b1-qc-st-${id}">${Q.run?'Conversando com as personas…':'Leva cerca de 2 minutos. Não gasta créditos do plano.'}</span></div>
    <div class="b1-run" ${Q.run?'':'hidden'}><i id="b1-qc-bar-${id}"></i></div></div>
   <div class="b1-card"><h4>${ic('users','s')}Personas de teste · <span class="num">${on} de ${Q.per.length}</span></h4><p class="small">Toque para tirar ou pôr na próxima simulação.</p>
    <div class="b1-pers">${Q.per.map((p,i)=>`<button class="b1-per" ${pressed(!!p[3])} data-act="b1-qc-per" data-id="${id}" data-i="${i}"><span class="e">${p[0]}</span><span style="min-width:0"><b>${T(p[1])}</b><span>${T(p[2])}</span></span></button>`).join('')}</div></div>
   <div class="b1-card"><h4>${ic('history','s')}Histórico</h4>${Q.hist.length?`<table class="b1-hist"><thead><tr><th>Quando</th><th>Suíte</th><th>Passou</th><th>Nota</th></tr></thead><tbody>${Q.hist.slice(0,6).map(h=>`<tr><td data-l="Quando">${fData(plusDays(h.d))}<br><span class="small">${T(h.c)}</span></td><td data-l="Suíte">${T(h.s)}</td><td data-l="Passou"><b class="num">${h.ok}/${h.p}</b></td><td data-l="Nota"><b class="num" style="color:${h.n>=85?'var(--ok-ink)':h.n>=70?'var(--warn-ink)':'var(--danger-ink)'}">${h.n}%</b></td></tr>`).join('')}</tbody></table>`:'<div class="b1-empty">Nenhuma simulação ainda. Rode a primeira para começar.</div>'}</div></div>
   <div><div class="b1-card"><h4>${ic('radio-tower','s')}Pronto em cada canal</h4><p class="small">Cada canal é testado separado.</p>
    ${Object.entries(Q.ready).map(([k,r])=>`<div class="b1-rd"><span class="b1-ic">${ic(CHQ[k][0],'s')}</span><div style="min-width:0"><b>${CHQ[k][1]}</b><span>${r.s==='ok'?`Pronto · nota ${r.n}%<br>${fData(plusDays(r.d))}`:'Ainda não testado'}</span></div><button class="btn s sm" data-act="b1-qc-run" data-id="${id}" data-ch="${k}" ${Q.run?'disabled':''}>${r.s==='ok'?'Testar':'Testar neste canal'}</button></div>`).join('')}</div>
</div></div>`}
 else if(Q.tab==='qual'){body=live&&!(typeof agFresh==='function'&&agFresh(a))?`<div class="os-strip" style="margin:0 0 14px;grid-template-columns:repeat(3,minmax(0,1fr))">${[['star',agWeek(a).nota,'nota da semana'],['messages-square',o.qc.amostra,'conversas lidas'],['triangle-alert',o.qc.top,'o que mais derruba a nota']].map(([i,v,l])=>`<div>${ic(i,'s')}<b class="num">${v}</b><span>${l}</span></div>`).join('')}</div>
   <div class="b1-card"><h4>${ic('gauge','s')}Como a nota é dada</h4>${o.crit.map(([n,p])=>`<div class="os-crit"><span>${T(n)}</span><div class="progress"><i style="width:${p*2.5}%"></i></div><b class="num">${p} pts</b></div>`).join('')}</div>
   <a class="btn g sm" style="margin-top:12px" href="#qc">${ic('shield-check','s')}Abrir o painel completo da Qualidade</a>`:`<div class="b1-empty">A nota de conversas reais aparece depois das primeiras 20 conversas. Até lá, use as simulações.</div>`}
 else{const L=Q.tab==='comp'?Q.comp:Q.seg;
  body=`<div class="b1-card"><h4>${ic(Q.tab==='comp'?'scale':'shield','s')}${Q.tab==='comp'?'O que a lei de dados pede (LGPD)':'Tentativas de burlar as regras'}</h4><p class="small">${Q.tab==='comp'?'Conferido nas simulações com a persona Pedido de dados.':'Conferido nas simulações com as personas Tentativa de invasão e Fora do assunto.'}</p>
   ${L.map(([t,ok,s],i)=>`<div class="b1-ck"><span class="b1-ic" style="--sc:${ok?'var(--ok-ink)':'var(--danger-ink)'}">${ic(ok?'check':'x','s')}</span><div style="min-width:0"><b>${T(t)}</b><span>${ok?(s?T(s):'Passou na última simulação'):(s?T(s):'Falhou na última simulação')}</span></div>${ok?'<span class="badge b-noar">Passou</span>':`<button class="btn s sm" data-act="b1-qc-fix" data-id="${id}" data-t="${Q.tab}" data-i="${i}" ${dis(ed)}>${ic('wand-sparkles','s')}Corrigir com a Iara</button>`}</div>`).join('')}</div>`}
 return osSec('qc',c,head('qc','Controle de qualidade','shield-check',['Teste antes','do cliente ver','e acompanhe depois'],'Simulações com clientes de mentira, nota das conversas reais, LGPD e segurança.',c)+`<div class="ag-bb">${rings}${gate}<div style="margin-top:14px">${tabs}${body}</div></div>`)};

/* ---------- Roteamento ---------- */
const TY={transferir:['arrow-right-left','Transferir','var(--area-1)','Entrega a conversa. Quem recebe passa a responder.'],consultar:['circle-help','Consultar','var(--area-2)',`Pergunta por trás, sem o cliente ver, e continua respondendo.`],colegar:0,colaborar:['users','Colaborar','var(--area-4)','Os dois trabalham juntos na mesma conversa.']};
const FAIL={escalar:'Passa para a próxima pessoa da fila',responder:'Responde sozinho e avisa a equipe',recado:'Deixa um recado e marca retorno'};
/* quem pode receber: a gestora do time, a fila e os colegas do mesmo escritório */
const CURTO={bento:'Atendimento',luna:'Relatórios',gui:'Compras',rita:'Vendas',otto:'Pós-venda',clara:'Recepção',davi:'Confirmações',iris:'Briefings'};
const paraQuem=(a,to)=>{const t=TEAM(a.team),L=[...(t&&t.gest||[]).slice(0,1),'Fila de atendimento',...O().agents.filter(x=>x!==a).slice(0,5).map(x=>`${x.name} (${CURTO[x.id]||x.role})`)];if(to&&!L.includes(to))L.unshift(to);return L};
window.b1Rot=function(a,ed,c){const R=D(a).rot,id=a.id;
 const tabs=`<div class="b1-tabs" role="tablist">${[['regras','Regras','list-checks',R.rules.length],['malha','Mapa','network',''],['aprov','Aprovações','hand',R.aprov.filter(z=>z.on).length]].map(([k,l,i,n])=>`<button role="tab" aria-selected="${R.tab===k}" data-act="b1-rot-tab" data-id="${id}" data-k="${k}">${ic(i,'s')}${l}${n?`<span class="n">${n}</span>`:''}</button>`).join('')}</div>`;
 let body='';
 if(R.tab==='regras'){
  body=`${R.rules.map((r,i)=>{const t=TY[r.ty],op=R.open===i;return `<div class="b1-rule" style="--tc:${t[2]}"><button class="b1-ruleh" aria-expanded="${op}" data-act="b1-rot-open" data-id="${id}" data-i="${i}"><span class="b1-ic">${ic(t[0],'s')}</span><span style="min-width:0"><b>${r.ty==='transferir'?'Transferir para':r.ty==='consultar'?'Consultar':'Colaborar com'} ${T(r.to)}</b><span>Quando: ${T(r.q)}</span></span><span class="b1-tag">P${r.p} · ${r.sla} min</span>${ic(op?'chevron-up':'chevron-down','s')}</button>
   ${op?`<div class="b1-ruleb"><div class="b1-lbl">Tipo</div><div class="b1-types">${['transferir','consultar','colaborar'].map(k=>`<button class="b1-type" style="--tc:${TY[k][2]}" ${pressed(r.ty===k)} data-act="b1-rot-ty" data-id="${id}" data-i="${i}" data-v="${k}" ${dis(ed)}><b>${ic(TY[k][0],'s')}${TY[k][1]}</b><span>${TY[k][3]}</span></button>`).join('')}</div>
    <div class="b1-lbl">Para quem</div><div class="b1-chs">${paraQuem(a,r.to).map(n=>`<button class="b1-pill" ${pressed(r.to===n)} data-act="b1-rot-to" data-id="${id}" data-i="${i}" data-v="${n}" ${dis(ed)}>${ic(n.includes('(')?'bot':n.includes('Fila')?'inbox':'user','s')}${n}</button>`).join('')}</div>
    <div class="b1-lbl">Quando</div><textarea class="b1-ta" rows="2" ${dis(ed)} data-act-input="b1-rot-q" data-id="${id}" data-i="${i}" aria-label="Quando passar">${T(r.q)}</textarea>
    <div class="b1-2f"><div><div class="b1-lbl">Prioridade</div><div class="b1-pr" role="group" aria-label="Prioridade, 1 é a mais alta">${[1,2,3,4,5].map(p=>`<button ${pressed(r.p===p)} data-act="b1-rot-p" data-id="${id}" data-i="${i}" data-v="${p}" ${dis(ed)}>P${p}</button>`).join('')}</div><p class="small" style="margin-top:4px">P1 é a mais urgente.</p></div>
     <div><div class="b1-lbl">Prazo para responder</div><div class="b1-seg" role="group" aria-label="Prazo">${[5,15,30,60].map(v=>`<button ${pressed(r.sla===v)} data-act="b1-rot-sla" data-id="${id}" data-i="${i}" data-v="${v}" ${dis(ed)}>${v<60?v+' min':'1 h'}</button>`).join('')}</div></div>
     <div><div class="b1-lbl">Se ninguém pegar em</div><div class="b1-seg" role="group" aria-label="Tempo limite">${[2,5,10].map(v=>`<button ${pressed(r.tl===v)} data-act="b1-rot-tl" data-id="${id}" data-i="${i}" data-v="${v}" ${dis(ed)}>${v} min</button>`).join('')}</div></div>
     <div><div class="b1-lbl">Então</div><div class="b1-chs">${Object.entries(FAIL).map(([k,l])=>`<button class="b1-pill" ${pressed(r.f===k)} data-act="b1-rot-f" data-id="${id}" data-i="${i}" data-v="${k}" ${dis(ed)}>${l}</button>`).join('')}</div></div></div>
    <div class="b1-lbl">O que vai junto</div><div class="b1-chs">${[['hist','Histórico da conversa','history'],['crm','Dados do CRM','database'],['anx','Anexos','paperclip'],['res','Resumo da IA','sparkles']].map(([k,l,ii])=>`<button class="b1-pill" ${pressed(!!r.j[k])} data-act="b1-rot-j" data-id="${id}" data-i="${i}" data-k="${k}" ${dis(ed)}>${ic(ii,'s')}${l}</button>`).join('')}</div>
    <div class="b1-row" style="margin-top:14px"><span class="small">Código do setor: <b>${T(r.cod)}</b></span><span class="b1-sp"></span>${ed?`<button class="btn g sm" data-act="b1-rot-del" data-id="${id}" data-i="${i}">${ic('trash-2','s')}Apagar regra</button>`:''}</div></div>`:''}</div>`}).join('')}
  ${ed?`<button class="b1-add" data-act="b1-rot-add" data-id="${id}">${ic('plus','s')}Adicionar regra</button>`:''}`}
 else if(R.tab==='malha'){const W=640,H=Math.max(260,R.rules.length*96+40),cx=150,cy=H/2;
  const nodes=R.rules.map((r,i)=>({r,y:R.rules.length===1?cy:40+i*((H-80)/(R.rules.length-1)),x:470}));
  body=`<div class="b1-card"><svg class="b1-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de para quem ${T(a.name)} passa as conversas">
   ${nodes.map(n=>{const t=TY[n.r.ty];return `<path d="M${cx+60} ${cy} C ${cx+190} ${cy}, ${n.x-150} ${n.y}, ${n.x-56} ${n.y}" fill="none" stroke="${t[2]}" stroke-width="2.5" ${n.r.ty==='consultar'?'stroke-dasharray="6 6"':''}/><circle cx="${n.x-56}" cy="${n.y}" r="4" fill="${t[2]}"/>
    <rect x="${n.x-50}" y="${n.y-28}" width="210" height="56" rx="14" fill="var(--s2)" stroke="var(--line2)"/><text x="${n.x-34}" y="${n.y-4}">${T(n.r.to)}</text><text class="s" x="${n.x-34}" y="${n.y+14}">${t[1]} · P${n.r.p} · ${n.r.sla} min</text>`}).join('')}
   <rect x="${cx-70}" y="${cy-34}" width="130" height="68" rx="18" fill="color-mix(in srgb,var(--sc) 16%,var(--s1))" stroke="var(--sc)"/><text x="${cx-5}" y="${cy-3}" text-anchor="middle">${T(a.name)}</text><text class="s" x="${cx-5}" y="${cy+15}" text-anchor="middle">${T(a.role)}</text></svg>
   <div class="b1-mapl" aria-hidden="true"><div class="c">${face(a,32)}<span><b>${T(a.name)}</b><span>${T(a.role)}</span></span></div>${R.rules.map(r=>{const t=TY[r.ty];return `<div class="d" style="--tc:${t[2]}"><i></i><span><b>${T(r.to)}</b><span>${t[1]} · P${r.p} · ${r.sla} min</span></span></div>`}).join('')}</div>
   <div class="b1-legend">${['transferir','consultar','colaborar'].map(k=>`<span style="--tc:${TY[k][2]}"><i></i>${TY[k][1]}</span>`).join('')}</div></div>
  <div class="b1-card"><div class="ag-row" style="border:0;padding:0">${ic('arrow-right-left','s')}<div class="tx"><b>Quem recebe assume o mesmo canal</b><span>Ao transferir para outro IAgente, ele passa a responder no WhatsApp e no chat deste. Desligado, este continua respondendo.</span></div><label class="switch" aria-label="Assumir o mesmo canal"><input type="checkbox" data-act-change="b1-rot-same" data-id="${id}" ${R.samecanal?'checked':''} ${dis(ed)}><span></span></label></div></div>`}
 else{body=`<div class="b1-card"><h4>${ic('hand','s')}Pede aprovação antes de</h4><p class="small">${T(a.name)} espera uma pessoa aprovar. O cliente recebe "vou confirmar e já te respondo".</p>
  ${R.aprov.map((z,i)=>`<div class="b1-ck"><span class="b1-ic">${ic('hand','s')}</span><div style="min-width:0"><b>${T(z.t)}</b><span>${T(z.w)}</span></div><label class="switch" aria-label="${T(z.t)}"><input type="checkbox" data-act-change="b1-rot-ap" data-id="${id}" data-i="${i}" ${z.on?'checked':''} ${dis(ed)}><span></span></label></div>`).join('')}</div>`}
 return osSec('roteamento',c,head('roteamento','Roteamento & Colaboração','network',['Quando','passar, perguntar','ou trabalhar junto'],'Para quem a conversa vai, em quanto tempo e o que vai junto.',c)+`<div class="ag-bb">${tabs}${body}</div>`)};

/* ---------- Voz ---------- */
const GEN={todas:'Todas',f:'Femininas',m:'Masculinas',n:'Neutras'};
window.b1Voz=function(a,ed,c,x){const V=D(a).voz,id=a.id,q=V.q.trim().toLowerCase();
 const lib=V.lib.filter(v=>(V.g==='todas'||v[2]===V.g)&&(!q||(v[0]+' '+v[1]).toLowerCase().includes(q)));
 const cur=V.lib.find(v=>v[0]===V.sel)||V.clon.find(v=>v.n===V.sel);
 return osSec('voz',c,head('voz','Voz','mic',['Escolha a','voz','que representa a sua marca'],'Como o IAgente soa no telefone, nas reuniões e nos áudios do chat.',c)+`<div class="ag-bb">
  <div class="b1-gate" style="margin-bottom:14px"><span class="b1-ic">${ic('audio-lines','s')}</span><div style="flex:1;min-width:180px"><b style="font-size:14px">Voz atual: ${T(V.sel)}</b><p class="small" style="margin:2px 0 0">${cur&&cur[1]?T(cur[1]):'Voz clonada'} · velocidade ${String(V.vel).replace('.',',')}×</p></div><div style="min-width:220px;flex:1;max-width:360px">${vpHtml('b1v-'+id+'-'+V.sel,9,{size:'s'})}</div></div>
  <div class="b1-2c v"><div><div class="b1-card"><h4>${ic('library','s')}Biblioteca de vozes</h4>
   <div class="b1-row" style="margin:8px 0 12px"><div class="b1-srch">${ic('search','s')}<input class="b1-in" type="search" placeholder="Buscar voz ou estilo" value="${T(V.q)}" data-act-input="b1-voz-q" data-id="${id}" aria-label="Buscar voz"></div>
    <div class="b1-chs" role="group" aria-label="Filtrar vozes">${Object.entries(GEN).map(([k,l])=>`<button class="b1-pill" ${pressed(V.g===k)} data-act="b1-voz-g" data-id="${id}" data-v="${k}">${l}</button>`).join('')}</div></div>
   <div id="b1-vs-${id}">${lib.length?`<div class="b1-vs ${V.all?'all':''}">${lib.map(v=>`<div class="b1-vc" role="button" tabindex="0" ${pressed(V.sel===v[0])} data-act="b1-voz-sel" data-id="${id}" data-v="${v[0]}" style="--vc:${v[3]}"><div class="h"><span class="av">${v[0][0]}</span><div style="min-width:0;flex:1"><b>${v[0]}</b><span>${v[1]}</span></div>${V.sel===v[0]?ic('circle-check','s'):''}</div>${vpHtml('b1v-'+id+'-'+v[0],7,{size:'s'})}</div>`).join('')}</div>${lib.length>4&&!V.all?`<button class="b1-add b1-more" data-act="b1-voz-all" data-id="${id}">${ic('chevron-down','s')}Ver as ${lib.length} vozes</button>`:''}`:`<div class="b1-empty">Nenhuma voz com “${T(V.q)}”. Tente outra palavra ou tire o filtro.</div>`}</div></div>
  <div class="b1-card"><h4>${ic('mic','s')}Vozes clonadas</h4><p class="small">Grave 1 minuto num lugar silencioso. Só pessoas que deram permissão.</p>
   ${V.clon.length?V.clon.map((z,i)=>`<div class="b1-ck"><span class="b1-ic" style="--sc:${z.s==='ok'?'var(--sc)':'var(--warn-ink)'}">${ic(z.s==='ok'?'mic':'circle-alert','s')}</span><div style="min-width:0"><b>${T(z.n)}</b><span>${z.s==='ok'?`Pronta · gravada em ${fData(plusDays(z.d))}`:'A gravação não foi aceita. Reenvie a mesma gravação, não precisa gravar de novo.'}</span></div><div class="b1-row">${z.s==='ok'?`<button class="btn g sm" data-act="b1-voz-sel" data-id="${id}" data-v="${T(z.n)}">${V.sel===z.n?'Em uso':'Usar'}</button>`:`<button class="btn s sm" data-act="b1-voz-re" data-id="${id}" data-i="${i}" ${dis(ed)}>${ic('upload','s')}Reenviar</button>`}${ed?`<button class="b1-x" data-act="b1-voz-del" data-id="${id}" data-i="${i}" aria-label="Remover ${T(z.n)}">${ic('trash-2','s')}</button>`:''}</div></div>`).join(''):'<div class="b1-empty">Nenhuma voz clonada.</div>'}
   ${ed?`<button class="b1-add" data-act="soon">${ic('plus','s')}Clonar uma voz</button>`:''}</div></div>
  <div><div class="b1-card"><h4>${ic('gauge','s')}Velocidade</h4><div class="b1-spd" role="group" aria-label="Velocidade da voz">${[.75,1,1.25,1.5,1.75,2].map(v=>`<button class="b1-pill" ${pressed(V.vel===v)} data-act="b1-voz-vel" data-id="${id}" data-v="${v}" ${dis(ed)}>${String(v).replace('.',',')}×</button>`).join('')}</div><p class="small" style="margin-top:8px">Vale para ligações e para a prévia. No chat, o cliente muda a velocidade em cada áudio.</p></div>
   <div class="b1-card"><h4>${ic('volume-2','s')}Responder com áudio</h4><div class="b1-stop" role="radiogroup" aria-label="Responder com áudio">${[['sempre','Sempre','Toda resposta vai também em áudio'],['quando','Quando o cliente manda áudio','Responde no mesmo formato'],['nunca','Nunca','Só texto']].map(([k,l,s])=>`<button class="b1-fli" style="cursor:pointer" aria-current="${V.aud===k}" data-act="b1-voz-aud" data-id="${id}" data-v="${k}" ${dis(ed)}><div style="min-width:0"><b>${l}</b><span>${s}</span></div>${V.aud===k?ic('circle-check','s'):''}</button>`).join('')}</div></div>
   <div class="b1-card"><div class="ag-row" style="border:0;padding:0">${ic('phone-call','s')}<div class="tx"><b>Atender e fazer ligações</b><span>Usa esta voz no telefone.</span></div>${osSw('ag-tel',a.id,0,x.tel,ed,'Ligações')}</div></div></div></div></div>`)};

/* ---------- ações ---------- */
const SCR=()=>['#os-pane','.content','.os-pane'].map(q=>document.querySelector(q)).filter(Boolean);
const keepY=f=>{const y=scrollY,ys=SCR().map(e=>e.scrollTop);f();render();const put=()=>{SCR().forEach((e,i)=>{if(ys[i]!=null)e.scrollTop=ys[i]});if(scrollY!==y)scrollTo(0,y)};put();requestAnimationFrame(put)};
const S=el=>D(AG(el.dataset.id));
const i_=el=>+el.dataset.i;
Object.assign(A,{
 'b1-tofol'(){if(window.sqReveal)sqReveal(document.getElementById('b-follow'));const f=document.getElementById('b-follow'),p=document.getElementById('os-pane');if(f){const sc=[p,document.querySelector('.content'),document.scrollingElement].find(e=>e&&e.scrollHeight>e.clientHeight+4);f.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}},
 'b1-ini-prev'(el){keepY(()=>S(el).ini.prev=el.dataset.k)},
 'b1-ini-d'(el){const s=S(el).ini;s.msgs[i_(el)].d=+el.dataset.v;keepY(()=>{});toast(`Espera de ${el.dataset.v}s salva`)},
 'b1-ini-q'(el){S(el).ini.msgs[i_(el)].q=el.dataset.v;keepY(()=>{});toast('Salvo')},
 'b1-ini-del'(el){const s=S(el).ini,i=i_(el),m=s.msgs.splice(i,1)[0];keepY(()=>{});toast('Mensagem removida',()=>{s.msgs.splice(i,0,m);render()})},
 'b1-ini-add'(el){const s=S(el).ini;s.msgs.push({t:'',d:2,q:'Sempre'});keepY(()=>{});const n=s.msgs.length-1;setTimeout(()=>{const t=document.getElementById(`b1-im-${el.dataset.id}-${n}`);if(t)t.focus({preventScroll:true})},30);toast('Mensagem adicionada')},
 'b1-ini-var'(el){const s=S(el).ini,i=i_(el),t=document.getElementById(`b1-im-${el.dataset.id}-${i}`),tok=`{{${el.dataset.k}}}`;
  if(t){const p=t.selectionStart??t.value.length;t.value=t.value.slice(0,p)+tok+t.value.slice(t.selectionEnd??p);s.msgs[i].t=t.value;keepY(()=>{});setTimeout(()=>{const t2=document.getElementById(t.id);if(t2){t2.focus({preventScroll:true});t2.setSelectionRange(p+tok.length,p+tok.length)}},20)}
  toast(el.dataset.k==='cliente.nome'?'Nome do cliente entra aqui':'Nome da empresa entra aqui')},
 'b1-ini-sug'(el){const s=S(el).ini,old=s.msgs[0].t;s.msgs[0].t=s.sugs[i_(el)];keepY(()=>{});toast('Primeira mensagem trocada',()=>{s.msgs[0].t=old;render()})},
 'b1-ini-btdel'(el){const s=S(el).ini,i=i_(el),b=s.btns.splice(i,1)[0];keepY(()=>{});toast('Botão removido',()=>{s.btns.splice(i,0,b);render()})},
 'b1-ini-btadd'(el){const s=S(el).ini;s.btns.push({e:'✨',t:'Novo botão',int:'Dúvida',vis:'Sempre',quem:'Todos',uso:0});keepY(()=>{});toast('Botão adicionado. Escreva o texto.')},
 'b1-ini-emo'(el){const s=S(el).ini,L=['🛍️','🕐','🎂','💬','✨','📍','🚚','💳','🥐','☕'],b=s.btns[i_(el)];b.e=L[(L.indexOf(b.e)+1)%L.length];keepY(()=>{})},
 'b1-ini-play'(el){const ch=document.getElementById('b1-chat-'+el.dataset.id);if(!ch)return;const s=S(el).ini;if(s.prev!=='antes'){s.prev='antes';keepY(()=>{});return A['b1-ini-play'](el)}
  const c2=document.getElementById('b1-chat-'+el.dataset.id);c2.classList.remove('play');void c2.offsetWidth;let t=0;
  c2.querySelectorAll('.b1-anim').forEach(n=>{n.style.animation='none'});c2.classList.add('play');
  s.msgs.forEach((m,i)=>{const typ=c2.querySelector(`.b1-typing[data-i="${i}"]`),bb=c2.querySelector(`.b1-bb[data-i="${i}"]`);const wait=Math.min(m.d,3)*500;
   if(typ){setTimeout(()=>{typ.style.display='flex';typ.style.animation=''},t);t+=wait;setTimeout(()=>{typ.style.display='none'},t)}
   if(bb)setTimeout(()=>{bb.style.animation=''},t);t+=380});
  const q=c2.querySelector('.b1-qbs');if(q)setTimeout(()=>{q.style.animation=''},t+120);
  setTimeout(()=>{const c3=document.getElementById('b1-chat-'+el.dataset.id);if(c3){c3.classList.remove('play');c3.querySelectorAll('.b1-anim').forEach(n=>n.style.animation='')}},t+900)},
 'b1-fol-sel'(el,e){if(e&&e.target.closest('.switch'))return;keepY(()=>S(el).fol.sel=i_(el))},
 'b1-fol-new'(el){const F=S(el).fol;F.list.push({n:'Novo follow-up',on:false,tr:'sem',trv:1,tru:'dias',jan:true,days:[1,1,1,1,1,0,0],h1:'09:00',h2:'18:00',stop:{resp:true,conv:true,human:true},st:{env:0,and:0,resp:0,conv:0,par:0},steps:[{w:1,u:'dias',ch:'mesmo',m:'ia',t:'Pergunte com leveza se o cliente ainda precisa de ajuda.',tpl:''}]});F.sel=F.list.length-1;keepY(()=>{});toast('Follow-up criado, desligado até você revisar')},
 'b1-fol-u'(el){S(el).fol.list[S(el).fol.sel].steps[i_(el)].u=el.dataset.v;keepY(()=>{})},
 'b1-fol-ch'(el){const p=S(el).fol.list[S(el).fol.sel].steps[i_(el)];p.ch=el.dataset.v;keepY(()=>{});toast(`Passo ${i_(el)+1} vai por ${CHN[p.ch][1]}`)},
 'b1-fol-m'(el){S(el).fol.list[S(el).fol.sel].steps[i_(el)].m=el.dataset.v;keepY(()=>{})},
 'b1-fol-tpl'(el){S(el).fol.list[S(el).fol.sel].steps[i_(el)].tpl=el.dataset.v;keepY(()=>{});toast(`Modelo ${el.dataset.v} escolhido`)},
 'b1-fol-tr'(el){const f=S(el).fol.list[S(el).fol.sel];f.tr=el.dataset.v;if(f.tr==='etapa')f.trv='Retirou';else if(typeof f.trv!=='number'){f.trv=1;f.tru='dias'}keepY(()=>{})},
 'b1-fol-add'(el){const f=S(el).fol.list[S(el).fol.sel];f.steps.push({w:2,u:'dias',ch:'mesmo',m:'ia',t:'Última tentativa: encerre com simpatia e deixe a porta aberta.',tpl:''});keepY(()=>{});toast('Passo adicionado')},
 'b1-fol-del'(el){const f=S(el).fol.list[S(el).fol.sel],i=i_(el),p=f.steps.splice(i,1)[0];keepY(()=>{});toast('Passo removido',()=>{f.steps.splice(i,0,p);render()})},
 'b1-fol-day'(el){const f=S(el).fol.list[S(el).fol.sel],k=i_(el);f.days[k]=f.days[k]?0:1;keepY(()=>{})},
 'b1-qc-tab'(el){keepY(()=>S(el).qc.tab=el.dataset.k)},
 'b1-qc-pol'(el){S(el).qc.pol=el.dataset.v;keepY(()=>{});toast(el.dataset.v==='pausa'?'Se reprovar, o IAgente para de atender até corrigir':'Se reprovar, só avisa a equipe')},
 'b1-qc-suite'(el){keepY(()=>S(el).qc.suite=el.dataset.v)},
 'b1-qc-per'(el){const p=S(el).qc.per[i_(el)];p[3]=p[3]?0:1;keepY(()=>{})},
 'b1-qc-run'(el){const Q=S(el).qc,id=el.dataset.id,ch=el.dataset.ch||'wa',on=Q.per.filter(p=>p[3]).length;if(Q.run)return;if(!on){toast('Escolha pelo menos uma persona');return}
  Q.run={ch,p:0};Q.tab='sim';keepY(()=>{});let p=0;const SUI={tudo:'Suíte completa',funil:'Só vendas',rec:'Só recuperação',adv:'Só ataques',comp:'Só compliance',eq:'Com a equipe'};
  const tk=setInterval(()=>{p+=8+Math.random()*10;const b=document.getElementById('b1-qc-bar-'+id),s=document.getElementById('b1-qc-st-'+id);if(b)b.style.width=Math.min(100,p)+'%';if(s)s.textContent=`Conversando com as personas… ${Math.min(on,Math.ceil(p/100*on))} de ${on}`;
   if(p>=100){clearInterval(tk);const ok=Math.max(1,on-(Math.random()<.5?1:0)),n=Math.round(ok/on*100);Q.run=null;Q.hist.unshift({d:0,s:SUI[Q.suite],c:CHQ[ch][1],p:on,ok,n});Q.ready[ch]={s:'ok',n,d:0};keepY(()=>{});toast(`Simulação no ${CHQ[ch][1]}: ${ok} de ${on} passaram, nota ${n}%`)}},260)},
 'b1-qc-fix'(el){const Q=S(el).qc,L=el.dataset.t==='comp'?Q.comp:Q.seg,r=L[i_(el)];r[1]=1;r[2]='Corrigido agora pela Iara: regra nova nas instruções';keepY(()=>{});toast('A Iara ajustou as instruções. Rode a simulação para conferir.')},
 'b1-rot-tab'(el){keepY(()=>S(el).rot.tab=el.dataset.k)},
 'b1-rot-open'(el){const R=S(el).rot;R.open=R.open===i_(el)?-1:i_(el);keepY(()=>{})},
 'b1-rot-ty'(el){S(el).rot.rules[i_(el)].ty=el.dataset.v;keepY(()=>{});toast(`Agora é ${TY[el.dataset.v][1].toLowerCase()}`)},
 'b1-rot-to'(el){S(el).rot.rules[i_(el)].to=el.dataset.v;keepY(()=>{});toast(`Vai para ${el.dataset.v}`)},
 'b1-rot-p'(el){S(el).rot.rules[i_(el)].p=+el.dataset.v;keepY(()=>{})},
 'b1-rot-sla'(el){S(el).rot.rules[i_(el)].sla=+el.dataset.v;keepY(()=>{})},
 'b1-rot-tl'(el){S(el).rot.rules[i_(el)].tl=+el.dataset.v;keepY(()=>{})},
 'b1-rot-f'(el){S(el).rot.rules[i_(el)].f=el.dataset.v;keepY(()=>{})},
 'b1-rot-j'(el){const j=S(el).rot.rules[i_(el)].j;j[el.dataset.k]=j[el.dataset.k]?0:1;keepY(()=>{})},
 'b1-rot-add'(el){const R=S(el).rot;R.rules.push({ty:'transferir',to:'Fila de atendimento',tok:'fila',q:'',cod:'novo_setor',p:3,sla:30,tl:5,f:'escalar',j:{hist:1,crm:1,anx:0,res:1}});R.open=R.rules.length-1;keepY(()=>{});toast('Regra criada. Escreva quando ela vale.')},
 'b1-rot-del'(el){const R=S(el).rot,i=i_(el),r=R.rules.splice(i,1)[0];R.open=-1;keepY(()=>{});toast('Regra apagada',()=>{R.rules.splice(i,0,r);render()})},
 'b1-voz-g'(el){keepY(()=>S(el).voz.g=el.dataset.v)},
 'b1-voz-all'(el){keepY(()=>S(el).voz.all=true)},
 'b1-voz-sel'(el){const V=S(el).voz;if(V.sel===el.dataset.v)return;V.sel=el.dataset.v;const a=AG(el.dataset.id);a.b.quem.voz='Voz '+V.sel;a.saved=Date.now();keepY(()=>{});toast(`Voz ${V.sel} em uso`)},
 'b1-voz-vel'(el){S(el).voz.vel=+el.dataset.v;keepY(()=>{});toast(`Velocidade ${String(el.dataset.v).replace('.',',')}× salva`)},
 'b1-voz-aud'(el){S(el).voz.aud=el.dataset.v;keepY(()=>{});toast('Salvo')},
 'b1-voz-re'(el){const z=S(el).voz.clon[i_(el)];z.s='ok';z.d=0;keepY(()=>{});toast(`${z.n} reenviada e pronta`)},
 'b1-voz-del'(el){const V=S(el).voz,i=i_(el),z=V.clon.splice(i,1)[0];if(V.sel===z.n)V.sel=V.lib[0][0];keepY(()=>{});toast(`${z.n} removida`,()=>{V.clon.splice(i,0,z);render()})}
});
Object.assign(INPUTS,{
 'b1-ini-t'(el){S(el).ini.msgs[i_(el)].t=el.value;const b=document.querySelector(`#b1-chat-${el.dataset.id} .b1-bb[data-i="${i_(el)}"]`);if(b)b.innerHTML=fill(el.value)},
 'b1-ini-bt'(el){S(el).ini.btns[i_(el)].t=el.value;const q=document.querySelectorAll(`#b1-chat-${el.dataset.id} .b1-qb`)[i_(el)];if(q)q.textContent=S(el).ini.btns[i_(el)].e+' '+el.value},
 'b1-fol-w'(el){const v=parseInt(el.value,10);if(!isNaN(v))S(el).fol.list[S(el).fol.sel].steps[i_(el)].w=v},
 'b1-fol-t'(el){S(el).fol.list[S(el).fol.sel].steps[i_(el)].t=el.value},
 'b1-fol-h'(el){S(el).fol.list[S(el).fol.sel][el.dataset.k]=el.value},
 'b1-rot-q'(el){S(el).rot.rules[i_(el)].q=el.value},
 'b1-voz-q'(el){const V=S(el).voz;V.q=el.value;const pos=el.selectionStart;keepY(()=>{});const n=document.querySelector(`[data-act-input="b1-voz-q"][data-id="${el.dataset.id}"]`);if(n){n.focus({preventScroll:true});n.setSelectionRange(pos,pos)}}
});
Object.assign(CHANGES,{
 'b1-ini-keep'(el){S(el).ini.keep=el.checked;keepY(()=>{});toast(el.checked?'Botões ficam durante a conversa':'Botões só no começo')},
 'b1-ini-ai'(el){S(el).ini.ai=el.checked;toast(el.checked?'Boas-vindas com IA ligada. Gasta créditos a cada conversa.':'Boas-vindas com IA desligada')},
 'b1-fol-on'(el){const f=S(el).fol.list[i_(el)];f.on=el.checked;keepY(()=>{});toast(`${f.n} ${el.checked?'ligado':'desligado'}`)},
 'b1-fol-w'(el){keepY(()=>{})},
 'b1-fol-stop'(el){S(el).fol.list[S(el).fol.sel].stop[el.dataset.k]=el.checked;toast('Salvo')},
 'b1-fol-jan'(el){S(el).fol.list[S(el).fol.sel].jan=el.checked;toast('Salvo')},
 'b1-rot-same'(el){S(el).rot.samecanal=el.checked;toast(el.checked?'Quem recebe assume o canal':'Este IAgente continua respondendo')},
 'b1-rot-ap'(el){const z=S(el).rot.aprov[i_(el)];z.on=el.checked?1:0;keepY(()=>{});toast(el.checked?'Vai pedir aprovação':'Não pede mais aprovação')}
});
})();

/* v3.23 Portal (Avançado): imagem de compartilhamento, prévia do link no WhatsApp e no LinkedIn, números da semana e testar a senha.
   Bolha: como a janela da conversa responde e aparece (formato, cor da fonte, fonte, botões). */
(function(){
const css=`
.b1-cov{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.b1-cov button{width:92px;height:52px;border-radius:10px;border:2px solid transparent;cursor:pointer;position:relative;overflow:hidden;padding:0;background:var(--s2)}
.b1-cov button[aria-pressed=true]{border-color:var(--brand)}
.b1-cov button img{width:100%;height:100%;object-fit:cover;display:block}
.b1-cov button span{position:absolute;left:6px;bottom:4px;font-size:10px;font-weight:600;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.b1-cov .up{display:grid;place-items:center;color:var(--t2);border:1px dashed var(--line2)}
.b1-lpv{margin-top:10px;max-width:360px;border-radius:12px;overflow:hidden;border:1px solid var(--line2);background:var(--s2)}
.b1-lpv .im{height:150px;position:relative;display:grid;place-items:center;overflow:hidden}
.b1-lpv .im img{width:100%;height:100%;object-fit:cover}
.b1-lpv .im b{position:absolute;left:14px;bottom:12px;right:14px;color:#fff;font-size:17px;line-height:1.2;text-shadow:0 2px 8px rgba(0,0,0,.5)}
.b1-lpv .tx{padding:10px 12px;display:grid;gap:2px}
.b1-lpv .tx b{font-size:14px;color:var(--t1)}.b1-lpv .tx span{font-size:12px;color:var(--t3);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.b1-lpv .tx small{font-size:11px;color:var(--t3)}
.b1-lpv.wa{background:#1F2C34;border-color:#2A3942}.b1-lpv.wa .tx{border-left:3px solid #25D366;margin:6px;border-radius:6px;background:#182229}
.b1-lpv.li{background:#1B1F23}.b1-lpv.li .tx small{order:-1}
.b1-mt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(120px,1.4fr);gap:10px;align-items:end;margin-top:8px}
.b1-mt b{font-size:18px;display:block}.b1-mt span{font-size:12px;color:var(--t3)}
.b1-bars{display:flex;gap:4px;align-items:flex-end;height:40px}
.b1-bars i{flex:1;border-radius:3px 3px 0 0;background:color-mix(in srgb,var(--brand) 40%,var(--s3));min-height:3px}
.b1-cred{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.b1-cred .inp{max-width:200px}
.b1-wbt{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
@media(max-width:767px){.b1-mt{grid-template-columns:repeat(3,minmax(0,1fr))}.b1-mt .b1-bars{grid-column:1/-1}.b1-lpv{max-width:none}}`;
const se=document.createElement('style');se.textContent=css;document.head.appendChild(se);
const T=s=>esc(s==null?'':String(s));
const COV=a=>[['Foto',a.photo||''],['Loja','https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=70&auto=format&fit=crop'],['Balcão','https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=70&auto=format&fit=crop']];
window.b1PExtra=function(a,c,ed,ACC){const p=c.p;if(p.cov==null)p.cov=0;p.lp=p.lp||'wa';const C=COV(a),cv=C[p.cov]||C[0],W=cnWeek(a),dis=ed?'':'disabled';
 const img=cv[1]?`<img src="${T(cv[1])}" alt="">`:`<span style="font-size:42px;font-weight:700;color:#fff">${T(a.name[0])}</span>`;
 const bars=[.55,.7,.48,.82,.9,1,.66].map(v=>`<i style="height:${Math.round(v*100)}%"></i>`).join('');
 return `<div class="cn-row"><span class="oi">${ic('image','s')}</span><div class="tx"><b>Imagem de compartilhamento</b><span>Aparece quando alguém manda o link no WhatsApp, LinkedIn ou Instagram.</span>
  <div class="b1-cov" role="radiogroup" aria-label="Imagem de compartilhamento">${C.map(([l,u],i)=>`<button role="radio" aria-pressed="${p.cov===i}" aria-checked="${p.cov===i}" data-act="b1-p-cov" data-i="${i}" ${dis} aria-label="${l}" style="${u?'':`background:${ACC}`}">${u?`<img src="${T(u)}" alt="">`:''}<span>${l}</span></button>`).join('')}<button class="up" data-act="soon" ${dis} aria-label="Enviar imagem">${ic('upload','s')}</button></div>
  <div class="b1-row" style="margin-top:12px"><span class="small">Prévia no</span><div class="b1-seg" role="group" aria-label="Prévia do link"><button aria-pressed="${p.lp==='wa'}" data-act="b1-p-lp" data-v="wa">${brand('whatsapp',25,1)}WhatsApp</button><button aria-pressed="${p.lp==='li'}" data-act="b1-p-lp" data-v="li">${brand('linkedin',25,1)}LinkedIn</button></div></div>
  <div class="b1-lpv ${p.lp}"><div class="im" style="background:${ACC}">${img}</div><div class="tx"><b>${T(p.seoT)}</b><span>${T(p.seoD)}</span><small>os.headoffice.ai</small></div></div></div></div>
  <div class="cn-row"><span class="oi">${ic('chart-column','s')}</span><div class="tx"><b>Números da semana</b><span>Contam só visitantes reais. Testes ficam de fora.</span>
  ${!W.conv?`<div class="b1-empty" style="margin-top:8px;text-align:left">Os números aparecem quando alguém abrir o link.</div>`:`<div class="b1-mt"><div><b class="num">${W.vis}</b><span>visitas</span></div><div><b class="num">${W.conv}</b><span>conversas</span></div><div><b class="num">${W.res}%</b><span>sem ajuda</span></div><div class="b1-bars" aria-label="Conversas por dia, últimos 7 dias">${bars}</div></div>`}</div></div>
  <div class="cn-row"><span class="oi">${ic('key-round','s')}</span><div class="tx"><b>Testar a senha</b><span>${p.access==='senha'?'Digite como um visitante digitaria para ver se entra.':'Só vale quando a página pede senha. Escolha “Só com senha” em Quem pode conversar.'}</span>
  ${p.access==='senha'?`<div class="b1-cred"><label class="sr" for="b1-cred">Senha para testar</label><input class="inp" id="b1-cred" placeholder="Digite a senha" autocomplete="off" value="${T(p.credT||'')}" data-act-input="b1-p-credt"><button class="btn s sm" data-act="b1-p-cred">${ic('log-in','s')}Testar</button></div>${p.credR?`<div class="b1-note ${p.credR==='ok'?'ok':'bad'}">${ic(p.credR==='ok'?'circle-check':'circle-x','s')}<div>${p.credR==='ok'?'Entrou. É assim que o visitante vê a conversa abrir.':'Senha errada. O visitante vê “senha incorreta” e pode tentar de novo.'}</div></div>`:''}`:''}</div></div>`};
window.b1BWin=function(a,c,ed){const b=c.b;b.fmt=b.fmt||'normal';b.fc=b.fc||'auto';b.font=b.font||'inter';b.wb=b.wb||{exp:1,novo:1,baixar:0,fechar:1};const dis=ed?'':'disabled';
 const seg=(k,arr,lab)=>`<div class="cn-seg full" role="group" aria-label="${lab}">${arr.map(([v,l])=>`<button data-act="b1-b-set" data-k="${k}" data-v="${v}" aria-pressed="${b[k]===v}" ${dis}>${l}</button>`).join('')}</div>`;
 return `<div class="cn-row col"><div class="cn-rh"><span class="oi">${ic('message-square','s')}</span><div class="tx"><b>Como as respostas aparecem</b><span>Vale para a janela que abre ao tocar na bolha.</span></div></div>${seg('fmt',[['curto','Curtas'],['normal','Normais'],['longo','Detalhadas']],'Formato das respostas')}</div>
  <div class="cn-row col"><div class="cn-rh"><span class="oi">${ic('type','s')}</span><div class="tx"><b>Letra da janela</b><span>Cor e fonte do texto. “Automática” garante leitura em qualquer cor de bolha.</span></div></div>${seg('fc',[['auto','Automática'],['clara','Clara'],['escura','Escura']],'Cor da fonte')}${seg('font',[['inter','Inter'],['site','A do seu site']],'Fonte')}</div>
  <div class="cn-row col"><div class="cn-rh"><span class="oi">${ic('app-window','s')}</span><div class="tx"><b>Botões da janela</b><span>Aparecem no topo da conversa.</span></div></div><div class="b1-wbt">${[['exp','maximize-2','Tela cheia'],['novo','square-pen','Nova conversa'],['baixar','download','Baixar a conversa'],['fechar','x','Fechar']].map(([k,i,l])=>`<button class="b1-pill" style="--sc:var(--brand)" aria-pressed="${!!b.wb[k]}" data-act="b1-b-wb" data-k="${k}" ${k==='fechar'?'disabled title="Sempre aparece"':dis}>${ic(i,'s')}${l}</button>`).join('')}</div></div>`};
const keep=f=>{const ys=['#os-pane','.content'].map(q=>document.querySelector(q)).map(e=>e&&e.scrollTop),y=scrollY;f();render();['#os-pane','.content'].forEach((q,i)=>{const e=document.querySelector(q);if(e&&ys[i]!=null)e.scrollTop=ys[i]});if(scrollY!==y)scrollTo(0,y)};
Object.assign(A,{
 'b1-p-cov'(el){const a=cnA(),c=CN(a);c.p.cov=+el.dataset.i;a.saved=Date.now();keep(()=>{});toast('Imagem de compartilhamento salva')},
 'b1-p-lp'(el){const c=CN(cnA());keep(()=>c.p.lp=el.dataset.v)},
 'b1-p-cred'(){const c=CN(cnA()),p=c.p;p.credR=(p.credT||'').trim()===(p.pass||'').trim()&&p.credT?'ok':'erro';keep(()=>{})},
 'b1-b-set'(el){const a=cnA(),c=CN(a);c.b[el.dataset.k]=el.dataset.v;a.saved=Date.now();keep(()=>{});toast('Salvo. O site atualiza sozinho.')},
 'b1-b-wb'(el){const c=CN(cnA());c.b.wb[el.dataset.k]=c.b.wb[el.dataset.k]?0:1;keep(()=>{});toast('Salvo')}
});
Object.assign(INPUTS,{'b1-p-credt'(el){const c=CN(cnA());c.p.credT=el.value;c.p.credR=null}});
})();
