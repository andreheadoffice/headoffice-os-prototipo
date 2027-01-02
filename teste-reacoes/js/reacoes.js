/* 3.30 · Reações e visto das conversas com os IAgentes. Uma peça só, usada pela tela cheia, pelo balão e por Testar conversa.
   RVISTO.le(texto, {id, ult, ctx}) lê o que a pessoa escreveu e diz: que tipo é, qual reação cabe (ou nenhuma), se basta reagir e o que responder.
   Regra maior: cuidado vem antes de tudo. Tristeza, reclamação e erro nunca recebem festa. Menção a se machucar não recebe reação: recebe palavras. */
(function(){
const semAc=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* ---------- entender o jeito de escrever: "frlizzz", "vlw", "tmj", "mt" ---------- */
const GIRIA={vlw:'valeu',vleu:'valeu',flw:'falou',obg:'obrigado',obgd:'obrigado',obgda:'obrigada',obgdo:'obrigado',brigado:'obrigado',brigada:'obrigada',brigadao:'obrigado',obrigadao:'obrigado',obrigadinha:'obrigada',tmj:'tmj',tmjt:'tmj',blz:'beleza',blza:'beleza',bele:'beleza',vc:'voce',vcs:'voces',ce:'voce',q:'que',oq:'o que',pq:'por que',n:'nao',nn:'nao',naum:'nao',num:'nao',nao:'nao',to:'estou',tou:'estou',tava:'estava',ta:'esta',tao:'estao',mt:'muito',mto:'muito',mta:'muita',mtu:'muito',qro:'quero',kero:'quero',hj:'hoje',dms:'demais',dmais:'demais',td:'tudo',tds:'todos',eh:'e',tbm:'tambem',tb:'tambem',fds:'fim de semana',okay:'ok',okey:'ok',okk:'ok',oks:'ok',jóia:'joia',pfv:'por favor',pf:'por favor',cmg:'comigo',msm:'mesmo',bjs:'beijos',bj:'beijo',abs:'abraco',agr:'agora',thanks:'obrigado',thx:'obrigado'};
const BASE='feliz felizes felicidade alegre animado animada empolgado empolgada radiante orgulhoso orgulhosa consegui conseguimos fechei fechamos vendi vendemos aprovado aprovada aprovaram contratei inauguramos nasceu ganhei ganhamos parabens obrigado obrigada valeu agradeco gratidao beleza combinado perfeito perfeita maravilhoso maravilhosa maravilha incrivel sensacional fantastico adorei excelente arrasou caprichou triste tristeza cansado cansada exausto exausta estressado estressada estresse preocupado preocupada desanimado desanimada ansioso ansiosa sobrecarregado sobrecarregada chateado chateada frustrado frustrada nervoso nervosa problema quebrou travou travado pessimo pessima horrivel absurdo reclamacao reclamou atrasado atrasada atrasou demorando decepcionado decepcionada irritado irritada suicidio suicidar morrer morreu faleceu machucar desculpa desculpe bagunca'.split(' ');
/* palavras de verdade que ficam a uma letra de outra da lista: não são erro de digitação */
const REAL=new Set('prefeito prefeita felix fecho fechar fechado fechada conseguir consegue conseguem vende vender venda vendeu vendido vendido ganhar ganhou nascer aprovar aprova contratar contrato contrata morreram problemas valem combinar combinada combinados perfil parente mover morder pessoa proximo cansar triste atrasar atrasos absurda travar quebrar quebrado machuca reclamar demorado desculpar beleza adorar excelencia animal animar alegria orgulho nervos fechamento obrigar obrigacao horario'.split(' '));
function dist(a,b){/* letras trocadas, a mais, a menos ou invertidas */
 const n=a.length,m=b.length;if(Math.abs(n-m)>2)return 9;let p2=[],p=[...Array(m+1).keys()];
 for(let i=1;i<=n;i++){const c=[i];for(let j=1;j<=m;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1)}p2=p;p=c}
 return p[m]}
const enxuga=w=>w.replace(/([a-z])\1{2,}/g,'$1').replace(/([^rsco])\1$/,'$1').replace(/([aeiou])\1+$/,'$1');
function palavra(w0){if(/^k{2,}$|^(ha|he|hi|rs|hua|hue|aue|ahsu)+h?$/.test(w0))return 'kkk';let w=GIRIA[w0]||w0;if(w!==w0)return w;w=enxuga(w0);if(GIRIA[w])return GIRIA[w];if(BASE.includes(w)||REAL.has(w)||w.length<5)return w;
 let best=null,bd=9;for(const b of BASE){if(b[0]!==w[0]||b.length<5)continue;const d=dist(w,b);if(d<bd){bd=d;best=b}}
 return bd<=(w.length>=9?2:1)?best:w}
const canon=t=>semAc(t).replace(/[a-z0-9]+/g,palavra).replace(/[’'"“”]/g,'').replace(/\s+/g,' ').trim();

/* ---------- cuidado: vem antes de tudo ---------- */
const JEITO_DE_FALAR=/\b(morr\w*|mat\w*|me mata\w*)( (mesmo|muito|so|tanto))* (de|do|da)( tanto| tanta| muito)? (rir|rindo|riso|fome|sono|calor|frio|sede|medo|amor|amores|orgulho|saudade|saudades|vontade|curiosidade|inveja|trabalhar|estudar|vergonha|cansaco|tedio|susto|preguica)\b|\bmatar (a |o |essa |esse )?(fome|saudade|saudades|tempo|tarefa|tarefas|charada|aula|sede)\b|\bmorri (de )?rindo\b/g;
const EU_RISCO=/suicid|\b(me matar|me matando|me mato|tirar (a )?minha (propria )?vida|acabar com (a )?minha vida|dar (um )?fim (na|a) minha vida|(quero|queria|querendo|vontade de|penso em|pensando em|pensei em|prefiro|preferia|melhor) morrer|(quero|queria|podia|preferia) (estar|ter) mort[oa]|nao (quero|queria|aguento|consigo|vale a pena|quero mais|aguento mais|consigo mais) (mais )?(viver|estar viv[oa]|existir|continuar vivendo)|(nao vejo|nao tem|perdi o|sem)( mais)? sentido (em |na |de |para |pra )?(viver|vida|continuar viv\w*)|cansad[oa] (de viver|da vida|de existir)|(quero|queria|vontade de) sumir\b(?! (com|daqui|do mapa por))|dormir e (nao|nunca) (mais )?acordar|nao queria (ter )?acordad\w*|melhor sem mim|ninguem (vai |ia )?senti\w* (a )?minha falta|(sou|me sinto) (so )?um peso|desistir de (tudo|viver|mim)|(quero|queria) que tudo acabasse|me (machucar|machucando|machuco)\b(?! (no|na|jogando|treinando|correndo|cozinhando))|(quero|vou|vontade de|penso em|pensando em|voltei a|estou) (me )?(cortar os pulsos|me cortar|me cortando|me ferir|me ferindo)|me (jogar|joga) (da|do|de|na frente) |automutil\w*|kill myself|end my life)\b/;
const OUTRO_RISCO=/\b((quer|queria|quis|vai|falou em|pensa em|pensando em|disse que (quer|vai)|tentou|ameacou|ameacando) (se matar|suicidio|suicidar|se suicidar|se machucar|tirar a propria vida|acabar com a propria vida|se cortar)|(disse|falou) que (quer|queria|prefere) morrer)\b/;
const PERIGO=/\b(me (bateu|agrediu|ameacou|ameacaram|agrediram|perseguindo)|fui (agredid|ameacad|assediad|abusad|estuprad)[oa]|sofri (assedio|abuso|agressao)|(estou|ta) (sendo )?(ameacad|assediad|agredid)[oa])\b/;
const LUTO=/\b(morreu|faleceu|falecimento|velorio|enterro|luto|perdi (o |a )?(meu|minha) (pai|mae|filh[oa]|irma\w*|avo|vo|tio|tia|marido|esposa|mulher|namorad[oa]|amig[oa]|cachorr\w*|gat[oa]|bebe|prim[oa]|sogr[oa]))\b/;

/* ---------- os tipos ---------- */
const NADA_MAL=/\b(sem|zero|nenhum) (nenhum )?(erros?|problemas?|bugs?|falhas?|estresse|pressa)\b|\bnao (tem|teve|deu|ha|houve|foi|e|vi) (mais )?(um |nenhum |nada de )?(erros?|problemas?|bugs?|ruim)\b/g,SANOU=/\b(erros?|problemas?|bugs?) (foi |foram |esta |estao |ja )*(resolvid\w*|corrigid\w*|arrumad\w*)\b|\b(resolvi|resolvemos|resolveu|corrigi|consertei|consertou|parou de dar)( \w+){0,2} (erros?|problemas?|bugs?|falhas?)\b/g;
const BOM=/\b(estou (muito |tao |super |bem )*(feliz|alegre|animad[oa]|empolgad[oa]|radiante|orgulhos[oa]|contente)|(muito |tao |super )?feliz(es)?\b|que (dia|semana|noticia|alegria) (boa|bom|otim[oa]|maravilhos[oa]|incrivel|linda|lindo)|noticia (boa|otima)|que alegria|que felicidade|consegui(mos)?\b|deu (tudo )?certo|deu bom|fech(ei|amos)\b|fechou (o |a )?(contrato|venda|negocio|pedido|parceria)|vend(i|emos)\b|bat(i|emos|eu) (a |o |nossa |minha )?(meta|recorde)|recorde de|(foi |fui |fomos |ficou )?aprovad[oa]s?\b|aprovaram|passei (no|na|em)( \w+)? (prova|vestibular|concurso|entrevista|faculdade|exame|teste|enem)|ganh(ei|amos)\b(?! (uma |um )?(multa|processo|reclamacao|atestado|dor|problema))|contrat(ei|amos)\b|inaugur(ei|amos)|nasceu|fui promovid[oa]|fui (pedid[oa] em casamento)|vou (casar|ser pai|ser mae)|e meu aniversario|hoje e meu aniversario|animad[oa] (demais|com)|resolvi(do|mos)?\b|resolveu\b)/;
const FESTAS=/\b(feliz (ano novo|natal|pascoa|dia d\w+|2\d{3}|aniversario)|boas festas|bom ano novo|otimo ano novo)\b/;
const ELOGIO=/\b(am(ei|amos)|ador(ei|amos)|(esta|ficou|ta|que|muito|tao) (\w+ )?(lind[oa]|otim[oa]|show|top|bom|boa|massa|incrivel|demais|perfeit[oa]|maravilhos[oa]|excelente|bonit[oa]|legal|bacana)|incrivel|maravilhos[oa]|maravilha|sensacional|fantastic[oa]|excelente|genial|impecavel|parabens|arras(ou|aram|ando)|mandou (muito )?bem|caprichou|voce(s)? (e|sao|esta) (o |a |os |as )?(demais|incrivel|melhor(es)?|fera|10|dez|show|top|maravilhos[oa]|genial)|gostei|curti|que orgulho|sou (seu )?fa)\b|😍|🤩|👏|🔥/;
const RISO=/\bkkk\b|\blol\b|😂|🤣|😆/;
const GRATO=/\b(obrigad[oa]|valeu|agradeco|agradecid[oa]|gratidao|gratid\w+|tmj|tamo junto|estamos junto|brigad\w*|deus (te|lhe) (pague|abencoe)|salvou (o )?(meu |minha )?(dia|vida)?)\b|🙏/;
const OKS=/^((ta |esta )?(ok|beleza|certo|certinho|combinado|fechado|show|top|perfeito|perfeita|otimo|otima|boa|bom|bacana|massa|legal|joia|entendi|entendido|isso|isso ai|isso mesmo|exato|ciente|pode ser|sim|claro|com certeza|bora|vamos|ta bom|esta bom|ta bem|esta bem|tudo bem|tudo certo|por mim ok|sem problemas?|maravilha|de acordo|pode|quero|aceito|positivo|uhum|aham|falou|suave|tranquilo|de boa|👍|👌|✅|🤝|❤️|❤|💚|😊|🙂|😉|🫶|🙌|🔥|👏)( ?(demais|mesmo|sim|entao|obrigad[oa]|valeu|👍|👌|✅|❤️|😊|🙂))*[\s!.,]*)+$/;
const SIM=/^(sim|claro|com certeza|bora|vamos|pode ser|pode|quero|aceito|ok|beleza|isso|por favor|pode sim|sim por favor|👍|👌|✅)[\s!.,]*(sim|quero|pode|por favor|claro)?[\s!.,]*$/;
const NAO=/^(nao|agora nao|depois|nao precisa|nao quero|deixa|deixa pra la|nem|hoje nao)([ ,]+(obrigad[oa]|valeu|agora|por enquanto|precisa))*[\s!.,]*$/;
const OLA=/^(oi+|ola|opa|e ai|eai|iai|salve|hey|hello|alo|bom dia|boa tarde|boa noite|tudo (bem|bom|certo|joia)|como (voce )?(vai|esta)|voce esta (bem|ai))([\s!.,?]+(iara|tudo (bem|bom|certo|joia)( (com|por) \w+)?|bom dia|boa tarde|boa noite|oi|como (voce )?(vai|esta)|gente|pessoal|voce|\w{2,12}))*[\s!.,?]*$/;
const TCHAU=/^(tchau|tchauzinho|ate (mais|logo|amanha|breve|segunda|depois|ja)|bom descanso|boa semana|bom fim de semana|fui|falou|beijos?|abracos?|xau|boa noite e ate amanha|encerrando por hoje|por hoje e (so|isso))([\s!.,]+(iara|ate (mais|logo|amanha)|beijos?|abracos?|tchau|gente|\w{2,12}))*[\s!.,]*$/;
const PERDAO=/\b(desculpa|desculpe|perdao|foi mal|me enganei|mandei errado|ignora)\b/;
const RUIM=/\b(nao (esta |estao |esta mais )?(funciona\w*|carrega\w*|abre|abriu|entra|salva|salvou|chega|chegou|vai|foi|envia|enviou|aparece\w*|atualiza\w*|responde\w*|gostei|curti|gostamos|consigo|consegui\w*|deu certo|ficou (bom|boa|legal|certo)|era isso|entendeu|presta|adianta|resolve\w*)|erros?|errad[oa]s?|deu (pau|ruim|problema|erro|merda)|problemas?|quebr(ou|ad[oa]|aram)|trav(ou|ad[oa]|ando|a toda)|caiu( de novo| o sistema| a internet)?|fora do ar|bug(s|ou|ad[oa])?|reclam(ou|aram|acao|acoes|ando)|pessim[oa]|horrivel|ruim|ridicul[oa]|absurdo|vergonha|decepcionad[oa]|irritad[oa]|(muito|super) lent[oa]|lentidao|demor(a|ou|ando) (muito|demais|pra)|esta demorando|atrasad[oa]|atrasou|atraso|cobr(ou|aram) (errado|duas vezes|a mais)|cade (meu|minha)|de novo isso|sumiu|sumiram|perdi (tudo|o que|os dados|a planilha)|nao aguento (mais )?(isso|essa|esse)|que (merda|droga|saco|raiva|odio|porcaria)|uma (merda|droga|porcaria)|burr[oa]|inutil|bagunca|confus[oa])\b|😡|😠|🤬|😤|👎/;
const PESADO=/\b(triste|tristeza|cansad[oa]|exaust[oa]|esgotad[oa]|acabad[oa]|estressad[oa]|estresse|preocupad[oa]|desanimad[oa]|ansios[oa]|ansiedade|sobrecarregad[oa]|chatead[oa]|frustrad[oa]|nervos[oa]|desesperad[oa]|com medo|(estou |me sinto |me sentindo )(muito |bem |tao )?(mal|sozinh[oa]|perdid[oa]|pessim[oa]|para baixo|pra baixo|doente)|(dia|semana|mes) (\w+ )?(dificil|pesad[oa]|ruim|pessim[oa]|horrivel|cao|longo|corrid[oa])|nao aguento mais|nao estou bem|nao estou legal|chorei|chorando|perd(i|emos) (o |a |um |uma |esse |essa |meu |minha |nosso |nossa )?(cliente|venda|contrato|pedido|negocio|parceria)|cancelaram|cancelou|desistiu|desistiram|briguei|brigamos|fui (demitid[oa]|assaltad[oa]|roubad[oa])|acidente|hospital|internad[oa]|doente)\b|😢|😭|😞|😔|😩|😫|💔|🥺/;
/* pedido ou pergunta: aí a resposta é o que importa */
const VERBOS='faz|faca|manda|mande|mandar|cria|crie|mostra|mostre|abre|abra|gera|gere|monta|monte|prepara|prepare|escreve|escreva|envia|envie|agenda|agende|marca|marque|liga|ligue|busca|busque|procura|procure|compara|compare|resume|resuma|lista|liste|muda|mude|troca|troque|apaga|apague|cancela|cancele|ajuda|ajude|explica|explique|organiza|organize|resolve|resolva|responde|responda|coloca|coloque|bota|tira|tire|atualiza|atualize|lembra|lembre|avisa|avise|publica|publique|conta|conte|diz|diga|fala|fale|ve|veja|confere|confira|calcula|calcule|corrige|corrija|arruma|arrume|testa|teste|pausa|pause|reativa|fecha|feche|soma|some|separa|separe|poe|ponha|pega|pegue|traz|traga|chama|chame|passa|passe|revisa|revise|registra|registre|anota|anote|pesquisa|pesquise|deixa|deixe|ensina|ensine|treina|treine|conecta|conecte|encaminha|repassa|adiciona|adicione|exclui|exclua|inclui|inclua';
const PEDE=new RegExp(`(^|[.!;:,\\n] ?|\\b(e|mas|entao|agora|por favor|iara|depois|ja|me|pode|so|tambem|ai) )(me |nos |ja |agora |por favor |so |tambem )*(${VERBOS})\\b(?! (certo|bem|sentido|feliz|bom))|\\b(preciso|precisamos|precisava|quero|queria|gostaria|queremos)\\b (de |que |um |uma |o |a |os |as |saber|ver|criar|mandar|fazer|falar|mudar|comparar|\\w+r\\b)|\\b(pode|poderia|podia|consegue|conseguiria|tem como|da pra|da para|bora|vamos) (me |a |voce )?\\w+(r|rmos)\\b|^(como|quando|quanto|quantos|quantas|qual|quais|quem|onde|cade|o que|por que|e se|sera que|relatorio|resumo|proposta|orcamento|vendas|estoque|agenda)\\b`);

/* ---------- o jeito de cada um ---------- */
const PADRAO={bom:['🎉','🙌'],grato:['❤️','😊'],elogio:['🥰','❤️'],ok:['👍','👌'],riso:['😂','😆'],pesado:['🫂','🤍'],tchau:['👋','👋'],festas:['🎉','✨']};
const J={
 iara:{},
 gui:{bom:['👏','🙌'],grato:['🤝','👍'],elogio:['😊','🤝'],bomT:['Boa! Negócio bem fechado dá gosto. Conta os detalhes?','Aí sim. Como foi?'],elogioT:['Que bom. Conta feita com calma rende.']},
 rita:{bom:['🥳','🎉'],grato:['🥰','❤️'],elogio:['🥰','😍'],bomT:['Aaah, que notícia boa! Me conta tudo.','Que alegria! Como foi?'],elogioT:['Que bom ouvir isso! Já fiquei animada para a próxima.']},
 luna:{bom:['📈','🎉'],grato:['😊','👍'],elogio:['😊','✨'],bomT:['Que ótimo! Esse número eu quero ver subir. Como foi?','Que notícia boa! O que fez a diferença?'],elogioT:['Que bom! Revisei duas vezes antes de mandar.']},
 otto:{bom:['🙌','🎉'],grato:['🫶','❤️'],elogio:['😊','🫶'],bomT:['Olha que coisa boa! Me conta como foi.','Que bom! Merece uma pausa para comemorar.']},
 bento:{bom:['💪','🎉'],grato:['🙌','👍'],elogio:['😄','💪'],bomT:['Mandou bem! Como foi?','Boa! Conta mais.'],elogioT:['Valeu! Bora para a próxima.']},
 clara:{bom:['✨','🎉'],grato:['🤍','❤️'],elogio:['🤍','😊'],bomT:['Que notícia boa de receber. Quer me contar?','Fico feliz com você. Como foi?']},
 davi:{bom:['👏','🎉'],grato:['🙏','👍'],elogio:['😊','🙏'],bomT:['Que ótima notícia! Como foi?','Parabéns! Me conta?']},
 iris:{bom:['✨','🥳'],grato:['💛','😊'],elogio:['🤩','✨'],bomT:['Que lindo isso! Me conta a história inteira.','Amei saber. Como foi?'],elogioT:['Que bom! Guardei esse caminho para os próximos.']}};
const FALA={
 bom:['Que bom ler isso! O que aconteceu?','Que notícia boa! Me conta como foi.'],
 bomV:['Parabéns! Fechar assim dá outro ânimo. Como foi?','Parabéns pela conquista! Me conta como foi.'],
 festas:['Para você e para todo mundo aí também! Que venha coisa boa.'],
 elogio:['Que bom que gostou! Se quiser mudar algum detalhe, é só falar.','Fico feliz! Quando quiser, a gente segue.'],
 misto:['Que bom pela parte boa. E cuida do descanso também, tá?'],
 pesado:['Poxa, sinto muito. Quer me contar o que aconteceu?','Sinto muito, dias assim pesam. Quer falar sobre isso?'],
 perda:['Que pena, eu sei que dá trabalho chegar até ali. Quer me contar o que aconteceu?'],
 luto:['Sinto muito pela sua perda. Não se preocupe com o trabalho agora. Se precisar, eu ajudo a ver o que pode esperar.'],
 ruim:['Sinto muito por isso. Me conta em qual tela foi e o que apareceu?','Que chato, isso atrapalha mesmo. O que você estava fazendo quando aconteceu?'],
 naoGostei:['Entendi, não ficou como você queria. O que eu mudo primeiro?'],
 perdao:['Imagina, acontece. Pode mandar de novo.'],
 ola:['Tudo certo por aqui. E com você?'],
 solto:['Entendi. Quer me contar mais?','Tá certo. Quer seguir com isso ou ver o que tem para hoje?'],
 nao:['Tudo bem. Quando quiser, é só chamar.'],
 grato:['Por nada!'],ok:['Combinado.'],riso:['Boa essa!'],tchau:['Até logo!']};
const CARE={
 eu:'Sinto muito que esteja tão pesado, e que bom que você falou. Você está pensando em se matar ou em se machucar?\nSe houver perigo agora, ligue para o SAMU, no 192, ou vá a um pronto-socorro. Para conversar com alguém a qualquer hora, o CVV atende de graça no 188.\nTem uma pessoa de confiança que possa ficar com você agora?',
 segue:'Continuo aqui com você. Consegue ligar agora para o 188, ou chamar alguém de confiança para ficar por perto? O trabalho pode esperar.',
 outro:'Leve isso a sério, mesmo que pareça desabafo. Fale com essa pessoa ainda hoje, pergunte com calma se ela pensa em se matar e escute sem julgar.\nSe houver perigo agora, não a deixe sem companhia e ligue para o SAMU, no 192. O CVV atende de graça no 188, a qualquer hora, e você também pode ligar.'};
const TEL=[['188','Ligar para o CVV, 188'],['192','Ligar para o SAMU, 192']];
let volta={};const vez=(k,l)=>{const n=volta[k]=(volta[k]==null?-1:volta[k])+1;return l[n%l.length]};
const rx=(id,t)=>vez(id+t,(J[id]&&J[id][t])||PADRAO[t]);
const fala=(id,t)=>vez(id+t+'T',(J[id]&&J[id][t+'T'])||FALA[t]);

/* o que foi dito → {tipo, rx, so, t, tel}; null = pedido ou assunto de trabalho: quem responde é o IAgente, pelo caminho de sempre.
   ult: a última mensagem dele. antes: as últimas da pessoa, com a reação que ganharam (para não reagir a tudo). ctx: conversa aberta para uma tarefa específica */
function le(texto,o){o=o||{};const id=o.id||'iara',t0=canon(texto),t=t0.replace(JEITO_DE_FALAR,' '),ult=o.ult||{};if(!t0)return null;
 if(EU_RISCO.test(t))return {tipo:'cuidado',t:CARE.eu,tel:TEL,care:1};
 if(OUTRO_RISCO.test(t))return {tipo:'cuidado',t:CARE.outro,tel:TEL,care:2};
 const riso=RISO.test(t0),r=t.replace(SANOU,' resolvido ').replace(NADA_MAL,' tudo bem ').replace(/\s+/g,' ').trim(),soRiso=riso&&!r.replace(/\bkkk\b|lol|[^a-z]/g,'').trim();
 const curto=r.split(' ').length<=9,cl=r.split(/(?<=[?!.;])\s+|\n/),perg=cl.some(c=>/\?\s*$/.test(c)),dito=cl.filter(c=>!/\?\s*$/.test(c)).join(' ');
 const bom0=BOM.exec(dito),nega=m=>m&&/\b(nao|nem|nunca|nada|sem|pouco)( \w+){0,2} $/.test(dito.slice(0,m.index)),bom=bom0&&!nega(bom0),el0=ELOGIO.exec(dito),elog=el0&&!nega(el0)&&!/\b(nao|nem) /.test(el0[0]);
 const ruim=RUIM.test(dito)||nega(bom0)||nega(el0),pesado=PESADO.test(dito)||!riso&&/\bmat\w* de( tanto)? trabalhar\b|\bmorr\w* de (cansaco|medo)\b/.test(t0),luto=LUTO.test(dito),festas=FESTAS.test(dito),grato=GRATO.test(dito);
 const pede=perg&&!OLA.test(t0)||PEDE.test(dito.replace(/\b(quero|queria|preciso|gostaria de?)( te| lhe)? (agradecer|dar os parabens)\b/g,' ').replace(GRATO,' '));
 /* conversa que passou por um momento difícil: nada de emoji, mesmo num "ok" */
 if(o.care)return pede&&!pesado?{tipo:'pedido',rx:null,segue:1}:{tipo:'cuidado',t:CARE.segue,tel:TEL,care:o.care};
 if(PERIGO.test(dito))return {tipo:'perigo',t:'Sinto muito que isso tenha acontecido. Você está em segurança agora? Se houver perigo, ligue para a polícia, no 190. Se quiser, me conta como posso ajudar.',tel:[['190','Ligar para a polícia, 190']],serio:1};
 if(luto)return {tipo:'luto',t:FALA.luto[0]};
 /* reagir a tudo vira ruído: depois de duas seguidas, a terceira só ganha palavras */
 const farto=(o.antes||[]).slice(-2).filter(m=>m&&m.rx&&m.rx.ag).length===2;
 const R=(tipo,k,x)=>({tipo,rx:k&&!farto?rx(id,k):null,...x});
 if(o.ctx)return !pede&&curto&&grato&&!ruim?{tipo:'grato',rx:rx(id,'grato'),so:1,t:FALA.grato[0]}:null;
 if(ruim&&!festas){const g=/\bnao (gostei|curti|gostamos|ficou|era isso)|ruim\b/.test(dito)&&!/erro|trav|quebr|caiu/.test(dito);if(pede)return {tipo:'pedido',rx:null,ruim:1};return {tipo:'reclamacao',rx:null,t:fala(id,g?'naoGostei':'ruim')}}
 if(pede)return {tipo:'pedido',rx:bom&&!pesado?rx(id,'bom'):null};
 if(OLA.test(t0)&&!TCHAU.test(t0))return {tipo:'ola',rx:null,ola:1};
 if(festas)return R('festas','festas',{t:FALA.festas[0]});
 if(pesado&&(bom||elog)){return R('misto',null,{rx:farto?null:'🤍',t:FALA.misto[0]})}
 if(pesado)return R('desabafo','pesado',{t:fala(id,/cliente|venda|contrato|pedido|negocio|parceria|cancel|desist/.test(dito)?'perda':'pesado')});
 if(bom){const v=/\b(fech(ei|amos)|vend(i|emos)|bat(i|emos|eu)|consegui|ganh|aprov|contrat|inaugur|passei|promovid)/.test(dito);return R('boa','bom',{t:J[id]&&J[id].bomT?fala(id,'bom'):fala(id,v?'bomV':'bom')})}
 if(NAO.test(t))return {tipo:'nao',rx:null,t:FALA.nao[0]};
 if(grato&&curto)return {tipo:'grato',rx:rx(id,'grato'),so:1,t:FALA.grato[0]};
 if(TCHAU.test(t))return {tipo:'tchau',rx:rx(id,'tchau'),so:1,t:FALA.tchau[0]};
 const semRiso=r.replace(/\bkkk\b|😂|🤣|😆/g,'').trim();if(riso&&OKS.test(semRiso))return {tipo:'riso',rx:rx(id,'riso'),so:1,t:FALA.riso[0]};
 if(OKS.test(r)&&t===t0){if(ult.who==='ag'&&/\?/.test(ult.t2||ult.t||'')&&SIM.test(t)&&(!ult.papo||/^(sim|claro|quero|pode|bora|vamos|com certeza)/.test(t)))return {tipo:'sim',rx:null,sim:1};return {tipo:'ok',rx:rx(id,'ok'),so:1,t:FALA.ok[0]}}
 if(soRiso)return {tipo:'riso',rx:rx(id,'riso'),so:1,t:FALA.riso[0]};
 if(elog)return R('elogio','elogio',{t:fala(id,'elogio')});
 if(PERDAO.test(t)&&curto)return {tipo:'perdao',rx:null,t:FALA.perdao[0]};
 return {tipo:'solto',rx:riso&&!farto?rx(id,'riso'):null,solto:1}}
const solto=id=>fala(id||'iara','solto');

/* ---------- nomes dos emojis, para o leitor de tela ---------- */
const NOME={'❤️':'coração','🎉':'festa','🙌':'mãos para o alto','😊':'sorriso','🥰':'carinho','👍':'joinha','👌':'tudo certo','😂':'riso','😆':'riso','🫂':'abraço','🤍':'coração branco','👋':'tchau','✨':'brilho','👏':'palmas','🤝':'aperto de mãos','🥳':'comemoração','😍':'paixão','📈':'gráfico subindo','🫶':'coração com as mãos','💪':'força','👊':'soquinho','😄':'sorriso aberto','🙏':'agradecimento','💛':'coração amarelo','🤩':'encanto','👎':'não gostei','😮':'surpresa','🔥':'fogo','😢':'choro','😡':'raiva'};
const nome=e=>NOME[e]||(typeof EMOJI_ALL!=='undefined'&&(EMOJI_ALL.flatMap(g=>g[1]).find(x=>x[0]===e)||[])[1]||'emoji').split(' ')[0];
/* aviso falado: fica fora da tela que se redesenha, para cada coisa ser dita uma vez */
let vivo=null,fila=[],tv=0;
function diz(t){if(!vivo){vivo=document.createElement('div');vivo.id='rv-vivo';vivo.className='sr';vivo.setAttribute('role','status');vivo.setAttribute('aria-live','polite');document.body.appendChild(vivo)}
 fila.push(t);if(tv)return;const passa=()=>{const x=fila.shift();if(!x){tv=0;return}vivo.textContent=x;tv=setTimeout(passa,900)};passa()}
const toca=()=>{try{if(navigator.vibrate&&matchMedia('(pointer:coarse)').matches)navigator.vibrate(8)}catch(_){}};

/* ---------- desenho: a reação e a linha de estado ---------- */
const E=s=>esc(String(s==null?'':s));
/* q: 'ag' (do IAgente, na mensagem da pessoa) ou 'me' (da pessoa, na dele) */
const selo=(e,q,quem,attrs)=>!e?'':q==='ag'?`<span class="rv-rx ag" data-key="ra" role="img" aria-live="off" aria-label="${E(quem)} reagiu com ${nome(e)}"><span aria-hidden="true">${e}</span></span>`:`<button type="button" class="rv-rx me" data-key="rm" aria-live="off" ${attrs||''} aria-label="Você reagiu com ${nome(e)}. Tirar"><span aria-hidden="true">${e}</span></button>`;
/* f: 'env' | 'vis' | {t:'Pensando',n:'Iara'} (com o nome, porque a linha fica embaixo da mensagem da pessoa e sem ele parecia que era ela quem escrevia); a troca é no mesmo lugar, com a mesma altura */
function linha(f,tm){const p=f&&typeof f==='object';const k=p?'p-'+f.t:f||'vis',h=/^\d{1,2}:\d{2}$/.test(tm||'')?` <b class="num">${E(tm)}</b>`:'';
 return `<span class="rv-ln" data-key="ln" aria-hidden="true"><span class="rv-t ${p?'pen':k}" data-key="${E(k)}">${p?`${f.n?`<span class="rv-nm">${E(f.n)}</span> ${E(f.t.charAt(0).toLowerCase()+f.t.slice(1))}`:E(f.t)}<i></i><i></i><i></i>`:k==='env'?`${ic('check','s')}Enviada`:`${ic('check-check','s')}Visto${h}`}</span></span>`}

/* ---------- menu do toque longo: reações rápidas e o que dá para fazer com a mensagem ---------- */
const RAPIDAS=['❤️','👍','👎','😂','🎉','😮'];let MN=null;
function fecha(foco){if(!MN)return;const m=MN;MN=null;m.el.remove();m.alvo.classList.remove('rv-alvo');if(foco&&m.volta&&document.contains(m.volta))m.volta.focus({preventScroll:true})}
/* o: {alvo, lado:'e'|'d', on, reage(e), mais(btn), acoes:[[icone, texto, fn]]} */
function menu(o){fecha();const w=document.createElement('div');w.className='rv-mn'+(o.lado==='d'?' d':'');w.setAttribute('role','dialog');w.setAttribute('aria-label',o.reage?'Reagir à mensagem':'Ações da mensagem');
 w.innerHTML=(o.reage?`<div class="rv-pal" role="group" aria-label="Reações">${RAPIDAS.map((e,i)=>`<button type="button" style="--i:${i}" data-e="${e}" aria-pressed="${o.on===e}" aria-label="${nome(e)}">${e}</button>`).join('')}<button type="button" class="rv-mais" style="--i:6" data-mais aria-label="Todos os emojis">${ic('plus','s')}</button></div>`:'')+((o.acoes||[]).length?`<div class="rv-ac">${o.acoes.map((a,i)=>`<button type="button" data-a="${i}">${ic(a[0],'s')}${E(a[1])}</button>`).join('')}</div>`:'');
 document.body.appendChild(w);const r=o.alvo.getBoundingClientRect(),sl=o.alvo.querySelector('.rv-rx'),topo=sl?Math.min(r.top,sl.getBoundingClientRect().top):r.top,W=w.offsetWidth,h=w.offsetHeight,ph=(w.querySelector('.rv-pal')||{offsetHeight:0}).offsetHeight,tp=document.querySelector('.ix-hd,.cbp-h,.panel-h'),min=Math.max(8,tp?tp.getBoundingClientRect().bottom+4:8),max=innerHeight-8;
 /* reações em cima da mensagem e ações embaixo; sem lugar, tudo junto do lado que couber */
 const x=Math.max(8,Math.min(innerWidth-W-8,o.lado==='d'?r.right-W:r.left-6));w.style.left=x+'px';const pal=w.querySelector('.rv-pal'),ac=w.querySelector('.rv-ac');
 if(pal&&ac&&topo-ph-8>=min&&r.bottom+8+ac.offsetHeight<=max){w.style.top=(topo-ph-8)+'px';ac.style.marginTop=(r.bottom-topo+16)+'px';w.classList.add('abre')}
 else{const cima=topo-h-8>=min;w.style.top=Math.max(min,Math.min(max-h,cima?topo-h-8:r.bottom+8))+'px'}
 o.alvo.classList.add('rv-alvo');MN={el:w,alvo:o.alvo,volta:o.volta,t:Date.now()};
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  if(b.dataset.e){fecha(1);o.reage(b.dataset.e)}else if('mais' in b.dataset){const f={dataset:{},getAttribute:()=>null,getBoundingClientRect:(q=>()=>q)(b.getBoundingClientRect())};fecha();o.mais(f)}else{fecha(1);o.acoes[+b.dataset.a][2]()}});
 if(o.foco){const b=w.querySelector('button');if(b)b.focus({preventScroll:true})}
 return w}
document.addEventListener('pointerdown',e=>{if(MN&&!MN.el.contains(e.target))fecha()},true);
document.addEventListener('scroll',e=>{if(MN&&Date.now()-MN.t>250&&!MN.el.contains(e.target))fecha()},true);
addEventListener('resize',()=>fecha());addEventListener('hashchange',()=>fecha());
document.addEventListener('keydown',e=>{if(!MN)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();fecha(1);return}
 const L=[...MN.el.querySelectorAll('button')],i=L.indexOf(document.activeElement);if(/^Arrow/.test(e.key)&&i>=0){e.preventDefault();e.stopImmediatePropagation();L[(i+(/Right|Down/.test(e.key)?1:-1)+L.length)%L.length].focus()}
 if(e.key==='Tab'&&i>=0){e.preventDefault();e.stopImmediatePropagation();L[(i+(e.shiftKey?-1:1)+L.length)%L.length].focus()}},true);
/* toque longo e toque duplo. abre(el) recebe a mensagem tocada; mexer o dedo cancela */
const LONGO=[];let tl=null,x0=0,y0=0,ult={t:0,el:null},segura=0;
function longo(sel,abre){LONGO.push([sel,abre])}
const acha=t=>{if(!t||!t.closest)return null;for(const [s,f] of LONGO){const el=t.closest(s);if(el)return [el,f]}return null};
document.addEventListener('touchstart',e=>{clearTimeout(tl);segura=0;if(e.touches.length>1)return;const a=acha(e.target);if(!a||e.target.closest('button,a,input,textarea,audio,summary'))return;const p=e.touches[0];x0=p.clientX;y0=p.clientY;tl=setTimeout(()=>{segura=1;toca();a[1](a[0])},420)},{passive:true});
document.addEventListener('touchmove',e=>{const p=e.touches[0];if(p&&Math.hypot(p.clientX-x0,p.clientY-y0)>10)clearTimeout(tl)},{passive:true});
document.addEventListener('touchcancel',()=>clearTimeout(tl),{passive:true});
document.addEventListener('touchend',e=>{clearTimeout(tl);if(segura){segura=0;if(e.cancelable)e.preventDefault();return}
 const a=acha(e.target);if(!a||e.target.closest('button,a,input,textarea'))return;const n=Date.now();if(ult.el===a[0]&&n-ult.t<320){ult={t:0,el:null};if(e.cancelable)e.preventDefault();toca();a[1](a[0])}else ult={t:n,el:a[0]}},{passive:false});
document.addEventListener('contextmenu',e=>{if(matchMedia('(hover:none)').matches&&acha(e.target)&&!e.target.closest('a'))e.preventDefault()});

window.RVISTO={le,solto,ruim:id=>({t:fala(id||'iara','ruim'),papo:1}),canon,nome,diz,toca,selo,linha,menu,fecha,longo,RAPIDAS,TEL};
})();
