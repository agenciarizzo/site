# PARKING — SEO técnico do site

O que a manutenção de SEO encontrou e **não decidiu sozinha**, com a recomendação já
escrita. Item daqui não bloqueia entrega: ou depende de decisão de negócio/marca, ou
é tronco próprio que meia-feito fica pior que não feito (§🌿-3 do `CLAUDE.md`).

Aberto em 2026-08-23, na entrega **F1 · SEO técnico** (rizzo-os →
`docs/SITE_MANIFESTO_MAPA.md` §42).

---

## [CC-AR] O código curto entrou no lugar do gclid na mensagem (2026-12-11)

- **O que mudou:** a conversa do portão termina em `(ref: XXXX)` de qualquer origem,
  com o código nascido no banco do RizzoOS (edge `crm-click-ref`). Saíram o modo
  `gclid` (o clique cru na última linha, desde 01/10) e o modo `codigo` (sorteava
  `AR-XXXXX` no navegador). Mapa: rizzo-os → `docs/CRM_CODIGO_CURTO_MAPA.md` §5.9.
- **Sobra, 1 linha, sem pressa:** se existirem na Vercel (projeto `ar`), as env vars
  `NEXT_PUBLIC_ORIGEM_MODO` e `NEXT_PUBLIC_ORIGEM_ENDPOINT` podem ser apagadas: o código
  não as lê mais (o `checar-origem.mjs` reprova o build se voltarem a ser lidas).
- **Decisão registrada:** quem chegou por anúncio ANTES desta troca e volta depois
  dela sai sem o clique antigo (a captura nova não herda o `ar_gclid` da medição). O
  AR não teve lead com clique do Google nos 30 dias antes (rizzo-os §5.9.1): não
  valeu o código de herança.

---

## [K-11] Os 4 vídeos da casa sem página própria (régua "um vídeo, uma página")

- **Estado (30/11):** o site não declara `VideoObject` em lugar nenhum (o
  `par-jsonld.ts` tira vídeo de propósito: o acervo não guarda a data de
  publicação). Os 4 vídeos da casa (`content/videos-casa.ts`) tocam dentro das
  páginas (home, cartas, /rizzoos), e nenhum tem página própria. Não há erro no
  Search Console a corrigir: o vídeo só não aparece na busca de vídeos.
- **Por que não decidi:** página por vídeo é rota nova (sitemap, menu, OG, trilha)
  para 4 peças, e 2 delas (Duas Marchas, sete sites) são anúncio, não conteúdo.
- **Minha recomendação:** fazer quando houver 6 ou mais vídeos de conteúdo (a
  linha narrada dos mapas é a candidata): `/videos/<slug>` com o player antes do
  `<h1>`, `uploadDate` com `-03:00` e `author` Person em linha, e a `/videos` como
  `ItemList`. Até lá, os vídeos seguem só dentro das páginas.
- **Custo de não decidir:** os vídeos não entram na aba Vídeos do Google.
- **Prazo sugerido:** junto com a próxima leva de vídeos de conteúdo.

---

## [I-01] Bing mostra 1 domínio de referência, e 36 sites de cliente linkam pra cá

- **Estado (medido em 2026-11-25, HTML servido de 41 sites do cadastro):** 36 têm o
  link da assinatura no HTML, seguível (sem `nofollow`), 27 apontando pra
  `www.agenciarizzo.com.br` e 9 pro apex. O Bing Webmaster Tools mostra **1** domínio
  (ortopedista.digital, cuja home de hoje nem tem o link). O link existe; o Bing é
  que não o atribui.
- **Causa provável, em ordem:**
  1. **A propriedade do Bing é o apex** (a tela mostra `agenciarizzo.com.br/`), e o
     host canônico é o `www` (o apex faz 308). O Bing credita o backlink ao host
     exato que o link aponta: os 27 que apontam pro `www` caem numa propriedade que
     não está cadastrada.
  2. **O Bing só conta link de página que ele rastreou e indexou.** Site de cliente
     que não está no índice do Bing (ou entrou há pouco) não gera backlink. O
     relatório de backlinks do Bing é conhecido por ser esparso e atrasar semanas.
- **Por que não decidi:** é configuração de conta no Bing (ação humana, fora do repo)
  e código de OUTROS repositórios (fora do escopo desta sessão).
- **Minha recomendação:**
  1. No Bing Webmaster Tools, **adicionar `https://www.agenciarizzo.com.br/`** (ou
     importar do Search Console, que traz o host certo) e enviar o sitemap nele. Os
     backlinks aparecem na propriedade `www` em algumas semanas.
  2. Em cada site de cliente, conferir `site:<domínio>` no Bing; o que der "Não há
     resultados" entra no Bing Webmaster Tools do cliente (importar do GSC) e ganha
     IndexNow. Sem isso não há backlink nem citação no ChatGPT/Copilot (§I).
  3. Na próxima manutenção de cada repo, padronizar a assinatura (§K-8 da skill):
     - **apontam pro apex:** bonvena.med.br, cardioclinicparauapebas.com.br,
       clinicadeveias.com.br, policlinicadecorrente.com.br, sbhdf.org.br,
       carlosportocarrero.com.br, draelielma.com.br, medicinador.com.br;
     - **`nofollow` e rota antiga** (`/home/`, 3 saltos até a home): drfernandoferro.com.br;
     - **sem link no HTML servido:** drafabyannemazutti.com.br, inmedonline.com.br,
       uroclinicario.com.br, csremanso.med.br, ortopedista.digital (home),
       drfranciscocarvalho.com (SPA: o link só nasce no JavaScript).
- **Custo de não decidir:** o relatório segue dizendo 1; o link continua lá, só não
  aparece no Bing (nem pesa no índice que o ChatGPT e o Copilot leem).
- **Prazo sugerido:** item 1 hoje (5 minutos); itens 2 e 3 na manutenção de cada site.

---

## [C-03] Letreiro de clientes: o leitor de tela só ouve 1/3 das marcas

- **Estado:** desde o #95 (2026-09-20) as faixas 2 e 3 do letreiro são `aria-hidden`.
  Elas não são cópia da faixa 1: são marcas DIFERENTES (a carteira é dividida em
  três). O leitor de tela ouve ~70 das ~210 marcas. Em 2026-11-25 o `alt` vazio saiu
  (toda imagem com "Logo <nome>"), mas o que o leitor de tela lê ficou como estava.
- **Por que não decidi:** é escolha de experiência, não bug. 210 nomes seguidos é
  cansativo de ouvir, e o link "Ver a lista completa de clientes" já leva à lista.
- **Minha recomendação:** tirar o `aria-hidden` das faixas 2 e 3 e deixar só nas
  cópias (a 2ª volta de cada faixa), pra cada marca ser lida uma vez. É uma `<ul>`:
  o leitor anuncia o tamanho e quem quer pula.
- **Custo de não decidir:** baixo; nenhum efeito em SEO (o `alt` já está lá).
- **Prazo sugerido:** quando o cliente olhar acessibilidade da home.

---

## [C-01] Teto de description: 180 nesta entrega × 155 no Padrão Rizzo

- **Estado:** a skill `seo-manutencao` (§C e "critério de pronto") manda `description`
  ≤ 155 em toda página. Esta entrega levou as **6 acima de 180** para ≤155 e deixou as
  demais como estavam — hoje **20 páginas** ficam entre 156 e 180. O passo 5 do
  `scripts/checar-navegacao.mjs` reprova acima de 180 e **conta em voz alta** quantas
  estão na banda, pra escolha não virar dívida silenciosa.
- **Por que não decidi:** o escopo da entrega disse, com motivo escrito, que as entre
  161 e 177 ficam — description não é fator de ranqueamento, o Google reescreve na
  maioria das vezes, e a voz editorial vale mais que os caracteres a mais. Reescrever
  20 descrições por conta própria seria exatamente a normalização de voz que a regra
  §G da skill proíbe.
- **Minha recomendação:** manter 180 como teto **duro** (o que reprova o build) e
  tratar 155 como conforto. Se o padrão da casa tiver que ser 155 em todo repo,
  isso é uma entrega de copy própria, com as 20 revisadas uma a uma — não uma
  varrida automática.
- **Custo de não decidir:** nenhum mensurável. A SERP corta o excedente; o gancho já
  está na primeira metade em todas.
- **Prazo sugerido:** só se o cliente quiser uniformidade entre os repos.

## [C-02] H1 de combo: "categoria + gancho" × "fala com o médico"

- **Estado:** o Padrão Rizzo (§C) manda H1 = **categoria somada ao gancho**, e a
  landing de cidade cumpre ("Marketing médico em Brasília. Aqui, região é tudo."). O
  combo `/marketing-medico-goiania/vascular` **saiu** desse formato nesta entrega:
  virou "Em Goiânia, o paciente de vascular decide perto — e decide antes de te
  ligar.", sem a categoria.
- **Por que não decidi:** as duas regras se contradizem justamente no combo. O H1
  antigo trazia a categoria na forma da **query do paciente** ("Cirurgião vascular em
  Goiânia"), e a página cita o Dr. Felipe Mendonça, cliente da casa com site próprio
  — a agência ranqueando ali disputa busca com o próprio cliente. Somar a categoria
  de volta em 3 linhas (A5) só cabe repetindo o kicker que já está imediatamente
  acima ("Marketing médico · Goiânia–GO · desde 2012").
- **Minha recomendação:** o Padrão Rizzo ganha uma exceção nomeada — **em combo
  (especialidade × cidade), o H1 fala com o médico e a keyword comercial mora no
  `<title>`**; categoria + gancho segue valendo para home, hub e landing de cidade,
  que não citam cliente com site próprio. A régua já está escrita no campo `head` de
  `content/combos.ts` e no §42 do mapa.
- **Custo de não decidir:** cresce com a Fase 2 — o próximo combo (`ortopedista ×
  Goiânia`) precisa saber qual das duas regras seguir antes de nascer.
- **Prazo sugerido:** antes do próximo combo.

## [A-01] ✅ RESOLVIDO em 2026-11-04 · `og:url` em toda página

- **Ficou:** a condição ("o tronco da OG por rota") estava cumprida desde a regra 11
  do `CLAUDE.md` e o item seguia aqui. Medido em produção: 46 das 48 URLs do sitemap
  sem `og:url`. A base do `openGraph` passou a morar em `lib/og-rota.ts` (`OG_BASE`,
  que o layout usa) e cada página declara `openGraph: ogDaRota(<a rota do canonical>)`.
  O passo 7 do `scripts/checar-navegacao.mjs` reprova o build se uma URL do sitemap
  sair sem `og:url` ou com ele diferente do canonical (controle negativo rodado:
  tirar o da `/sobre` reprova). Rizzo-os → `docs/SITE_MANIFESTO_MAPA.md` §50.

### Como era (registro)

- **Estado:** dos cinco sinais de host do §A, quatro estão alinhados no `www`
  (redirect do servidor, `canonical`, `Host`/`Sitemap` do robots, URLs do sitemap e o
  `@id` do JSON-LD). O **`og:url` simplesmente não existe** — o `openGraph` do
  `app/layout.tsx` não declara `url`, e o Next não o deriva do canonical.
- **Por que não decidi:** `og:url` mora no mesmo bloco `openGraph` do `og:image`, e
  `og:image` está **explicitamente fora** desta entrega — é o tronco parqueado
  ("OG por rota, gerada em build pelo motor Athos"). Mexer só no `url` agora é
  abrir o bloco duas vezes.
- **Minha recomendação:** entra junto com o tronco da OG por rota, onde cada página
  passa a declarar `openGraph.url` com a própria rota — a mesma origem do canonical.
- **Custo de não decidir:** baixo. Ausência, não divergência: nenhum scraper recebe
  host errado, só não recebe a dica.
- **Prazo sugerido:** no tronco da OG por rota.

## [E-01] ✅ RESOLVIDO em 2026-09-18 — Consent Mode nas três tags

- **Era:** o site rodava **GA4 + Meta Pixel + Bing UET** sem nenhum consentimento. O §E
  do Padrão Rizzo bloqueia entrega nessa situação. A recomendação parada aqui era
  "banner ou carregar só após consentimento", e as duas custavam o "zero JS".
- **Ficou:** **Consent Mode v2 com default NEGADO**, num `<script>` cru no topo do
  `<body>` — antes do `gtag.js` e do `bat.js`. Verificado no HTML gerado: a negação sai
  no **byte 5.833** (gtag) e **6.008** (uetq), e a primeira tag só aparece no **226.358**.
  Default que chega depois da tag não vale nada; por isso foi medido, não presumido.
  - **GA4** — `gtag('consent','default')` com os 4 sinais v2.
  - **Bing** — `window.uetq.push('consent','default')` **enfileirado** antes do `bat.js`:
    o snippet faz `o.q = w.uetq` e a UET repassa a fila antes do `pageLoad`.
  - **Pixel** — `fbq('consent','revoke')` antes do `init` (só existe depois do snippet
    dele, então mora lá dentro).
- **O aviso:** faixa discreta no pé da tela, **não modal** — modal tapa a primeira dobra,
  atrasa o LCP e vira reflexo de fechar janela. Alvo de toque de 44px, some pra quem já
  decidiu, e **zero `"use client"`**: é JS de página, não componente. A exceção ao
  "zero JS" que a recomendação temia **não foi necessária**.
- **O que isto NÃO fecha:** a revisão da `/politica-privacidade` contra o que é de fato
  coletado — GA4, Pixel, Bing, clique no WhatsApp e os `gclid/gbraid/wbraid/fbclid/msclkid`
  no `localStorage`. **Continua gated no cliente**, porque é texto jurídico no nome dele.
  Isso vira item novo abaixo.
- **Consequência esperada:** conversão reportada cai até a pessoa aceitar. É o Consent
  Mode funcionando, não regressão.

## [E-02] A política de privacidade não lista tudo que é coletado

- **Estado:** a `/politica-privacidade` existe e é alcançável de qualquer página, mas foi
  escrita antes do Bing UET e antes da captura de `msclkid`. O consentimento agora existe
  (E-01); o texto que ele referencia é que ficou para trás.
- **Por que não decidi:** é texto jurídico no nome do cliente. Não se escreve por conta
  própria.
- **Minha recomendação:** revisar contra a lista literal do que o site coleta hoje — GA4,
  Meta Pixel, Bing UET, clique no WhatsApp, e os identificadores de anúncio
  (`gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`) guardados no `localStorage`.
- **Custo de não decidir:** o aviso de consentimento aponta pra um texto incompleto.
- **Prazo sugerido:** próxima conversa com o cliente.


## [D-01] ✅ RESOLVIDO em 2026-11-04 · `provider` por `@id`

- **Ficou:** a condição era o F-01 destravar, e destravou (o validator.schema.org
  responde da sessão). Validado antes de entrar: o JSON-LD de um par com
  `provider: { "@id": ".../#organizacao" }` dá 0 erro e 0 aviso. Os 5 `provider`
  (especialidade, par, combo, cidade, `/rizzoos`) usam `ORG_REF` de `lib/site.ts`.

### Como era (registro)

- **Estado:** o `ORG_JSONLD` ganhou `@id` (`.../#organizacao`) na F1, mas os 23 blocos
  `Service` seguem repetindo `provider: { "@type": "Organization", name, url }` em vez
  de apontar pro `@id`. **Ainda não fechado na F2** — motivo abaixo, ligado ao F-01.
- **Por que não decidi:** o escopo da F1 mandava alterar **só o primeiro objeto** do
  array de `especialidadeJsonLd()`, e trocar a forma do `provider` mexeria em
  `CidadeLanding`, `ComboLanding` e `/rizzoos` junto — vassoura fora da entrega. A F2
  recebeu instrução explícita de só fechar isto **se o validador hospedado confirmar**
  que uma referência por `@id` resolve limpa dentro do mesmo documento — e não forçar
  se ele reclamar de entidade não encontrada. Como o F-01 deixa **os dois validadores
  hospedados inalcançáveis** neste ambiente, não há como cumprir essa condição agora:
  forçar sem a confirmação seria exatamente o "meia-boca com critério verde" que a
  régua §⚖️ do `CLAUDE.md` proíbe.
- **Minha recomendação:** trocar os quatro `provider` por `{ "@id": "${SITE_URL}/#organizacao" }`,
  num commit só, **assim que o F-01 destravar** (validador rodado pelo cliente, ou
  sessão com o host liberado no proxy). É o que o `@id` existe pra permitir: uma
  entidade, referenciada, em vez de quatro cópias parciais.
- **Custo de não decidir:** baixo. Repetição é válida em schema.org; a referência é
  mais limpa e um pouco mais leve.
- **Prazo sugerido:** assim que o F-01 resolver — não precisa de nova manutenção de
  SEO só pra isto, é um commit de ~10 linhas.

## [F-01] ✅ DESTRAVADO em 2026-11-04 (validator.schema.org e o teste de resultado avançado respondem 200 da sessão; o JSON-LD novo dos pares foi validado lá, 0 erro) · Os validadores HOSPEDADOS (Schema.org Validator, Rich Results Test) seguem inalcançáveis deste ambiente — mesmo com `schema.org` liberado

- **Estado:** a F2 partiu da premissa "agora o schema.org está liberado" — e o domínio
  **nu** `schema.org` de fato está (usado aqui pra conferir a lista fechada de
  propriedades §42.8 direto na fonte). Mas os dois validadores pedidos são hosts
  **diferentes**, e os dois seguem bloqueados pela política de egresso do ambiente:
  `validator.schema.org` (`CONNECT` → 403) e `search.google.com` (`CONNECT` → 403,
  onde mora o Rich Results Test). Testado por dois caminhos — `curl` direto e a
  ferramenta de fetch da sessão — com o mesmo resultado: `EGRESS_BLOCKED`, "not
  allowed by your organization's egress policy". Não é flake pra repetir: a régua do
  proxy deste ambiente é explícita — "do not retry organization policy denials".
- **Achado extra, independente:** mesmo destravando o proxy, o **preview da Vercel
  também não seria alcançável de fora sem autenticação** — a URL do handoff
  (`site-git-claude-site-seo-tecnico-eaux0j-rizzoos.vercel.app`) está atrás de Vercel
  Authentication (SSO), confirmado tentando o fetch autenticado da própria integração
  Vercel (`web_fetch_vercel_url` + `get_access_to_vercel_url`, com link de
  compartilhamento gerado): a resposta é sempre um 302 pro `vercel.com/sso-api`, sem
  completar o login. Um validador externo (Google, schema.org) bateria na mesma parede
  — a menos que rode contra a **produção** depois do merge, que não carrega proteção.
- **O que eu fiz no lugar (não é substituto, é o melhor disponível):** com
  `schema.org` de fato alcançável, conferi manualmente — direto na fonte, não via
  `schema-dts` gerado — **os 19 tipos e todas as propriedades em uso nos 135 blocos do
  site inteiro** (não só as 6 páginas pedidas): `Organization`, `Service`, `ItemList`,
  `BreadcrumbList`, `ListItem`, `Article`, `FAQPage`, `Question`, `Answer`,
  `CollectionPage`, `AboutPage`, `WebSite`, `Audience`, `City`, `AdministrativeArea`,
  `Country`, `Person`, `PostalAddress`, `ImageObject`. **Zero propriedade inválida em
  qualquer um.** Isso é mais forte que o que o `schema-dts` da F1 provou (tipagem
  gerada, podendo divergir da fonte) mas é **vocabulário, não elegibilidade de rich
  result** — não confirma coisas que só o Rich Results Test vê (ex.: imagem mínima
  pro rich result de `Article`, avisos de campo recomendado ausente).
- **Minha recomendação:** isto é "ponto-chave que só olho humano valida" (gatilho de
  checkpoint do `PRONTO_CHECKPOINTS_MAPA.md` no rizzo-os) — pede o **navegador do
  cliente**, não uma sessão de agente. Depois do merge, com a `main` em produção:
  colar `https://www.agenciarizzo.com.br/` (e as outras 5 URLs do §42, fatia 2, no
  domínio de produção) em `validator.schema.org` e no Rich Results Test
  (`search.google.com/test/rich-results`), e reportar erro × aviso. Alternativa mais
  rápida pro agente: se um admin liberar `validator.schema.org` e `search.google.com`
  no proxy de egresso desta conta, uma sessão futura roda os dois em minutos.
- **Custo de não decidir agora:** o vocabulário está confirmado (o risco que o F-01 da
  F1 descreveu — propriedade inexistente colada num tipo — está coberto pela conferência
  manual acima). O que fica sem prova é a camada de cima: elegibilidade de rich result
  e avisos que só o crawler do Google detecta.
- **Prazo sugerido:** checkpoint pro cliente logo após o merge desta entrega.

---

# PARKING — redesenho do site (handoff do Claude Design)

O que o cidade-molde (fatia 4) deixou **sem decidir sozinho** — e o que o
cliente decidiu depois. Os itens `[H-*]` seguem a numeração do doc-mapa do
tronco (rizzo-os → `docs/SITE_REDESENHO_HANDOFF_MAPA.md` §5), que é a fonte da
verdade.

## [H-09] ✅ O mapa real do pôster de cidade — DECIDIDO pelo cliente em 2026-09-20

- **Decisão:** *"eu quero o mapa … o mapa é hardcodado na página específica …
  e lá quero o mapa do jeito que desenhei."* Entrou na rodada seguinte da
  fatia 4 (site #94).
- **Como entrou:** uma **imagem por praça** (`public/mapas/<mapa>-{largo,alto}.webp`),
  montada UMA vez com os mesmos tiles toner do MapTiler que o Leaflet do
  protótipo pedia, no mesmo centro e zoom do `mapa-cidade.html`
  (`scripts/gerar-mapas.mjs`, `MAPTILER_KEY` no ambiente — nunca no repo), e
  servida pelo próprio site em `multiply` sobre o papel
  (`components/ar/cidade/MapaPraca.tsx`). O visitante não fala com terceiro
  nenhum (a razão do parqueamento, a D6, fica de pé), não baixa biblioteca de
  mapa, e a atribuição © MapTiler © OpenStreetMap fica no canto, como no
  Leaflet. Praça nova = gerar as duas imagens antes do build
  (`scripts/checar-praca.mjs` reprova sem elas).
- **Aberto, só se o cliente quiser:** mapa **interativo** (arrastar, zoom) — o
  protótipo também não tem. Se um dia tiver, é MapLibre com chave própria, e a
  política de privacidade muda no mesmo PR.

## [H-10] ✅ São Paulo é a terceira praça — ENTREGUE em 2026-09-20

- **Estado:** `/marketing-medico-sao-paulo` (site #94, mesma rodada). Passa a
  régua §3.3 — contado pelo motor no build: 26 clientes em 9 cidades, 15 áreas
  na carteira, 10 peças no acervo. URL nova, sem histórico no site antigo —
  sem 301 a fazer. Tweaks do protótipo dela (`Pagina Cidade - Sao
  Paulo.dc.html`): elemento `paulista` no hero e na exclusividade, mapa da
  zona oeste (`saopaulo-oeste`). Sem captação (é sob demanda em SP).
- 🧪 **Checkpoint do cliente (D4):** a copy da praça vem do registro que o
  próprio handoff traz (`cidades.js` › saopaulo — tese, método, regiões, FAQ);
  os 2 parágrafos de posição a mais, o "quando NÃO" e o texto do RizzoOS foram
  escritos na mesma voz. Pedir reescrita é rodada, não bug.
- **Anápolis** segue em 301 pra home: zero cliente na carteira pública e zero
  peça no acervo com essa praça (regra 8).

## [T-01] ✅ RESOLVIDO em 2026-09-28 · travessão fora do site inteiro

- **Era:** na primeira entrega (2026-09-27, site #104) só a página de hospitais
  e o que ela divide com o site saíram limpos, e sobraram **767 travessões em
  54 rotas**, parqueados aqui como "entrega de copy própria". O cliente
  perguntou que regra impedia a correção: nenhuma. Foi excesso de cautela de
  escopo, e a regra dele já estava escrita desde agosto (V1 do rizzo-os,
  `docs/VOZ_CONTEUDO_V2_MAPA.md`).
- **Ficou:** o site inteiro reescrito pela V1, frase a frase: pausa forte
  virou ponto, pausa fraca virou vírgula, com dois-pontos e parênteses onde a
  frase pedia; intervalo com "a"/"às" e cidade/UF com barra. Hífen no lugar do
  travessão foi descartado pelo cliente ("a solução prévia documentada é mais
  rica e sobressai"). O `scripts/checar-texto.mjs` passou a tolerância zero:
  travessão, meia-risca fora de nome cadastrado e hífen solto reprovam o build
  em qualquer página. A dívida declarada (`scripts/divida-travessao.json`) saiu
  junto, porque não há mais dívida.
- **Fica como está, de propósito:** a meia-risca dos nomes cadastrados de
  cliente (regra 9), que é grafia do cadastro e chave de casamento entre os
  registros. Mudá-la é decisão do cadastro (doc "AR - Clientes"), não do site.

## [D-02] ✅ DECIDIDO E FEITO em 2026-11-04 · Carta como `Article` (regra 5 do `CLAUDE.md`) × serviço como `Service` (Padrão Rizzo §D)

- **Decisão do cliente (`AskUserQuestion` de 04/11): "Somar Service".** As 8 cartas de mídia e de segmento publicam
  `Article` + `Service` (nome = `titulo` do registro, `provider: ORG_REF`); a carta-guia fica só `Article`.
  `lib/carta-jsonld.ts` (`servicoDaCarta`) e o `scripts/checar-cartas.mjs` cobram as 9 (controle negativo: tirar o
  `Service` reprova 8×). Validado no validator.schema.org: 0 erro, 0 aviso.

### Como era (registro)

- **Estado:** as 9 cartas (`/cartas/google-ads`, `/cartas/site-seo`…) e o hub
  `/marketing-medico` publicam `Article` + `FAQPage`, como manda a regra 5 do
  `CLAUDE.md` do site. O Padrão Rizzo (skill `seo-manutencao` §D) diz o contrário
  pro site da agência: "página de serviço usa `Service`, nunca `Article`;
  `Article` só em conteúdo editorial de verdade". As especialidades, as cidades, os
  pares e a `/rizzoos` já são `Service`.
- **Por que não decidi:** as duas regras são do cliente e se contradizem nas cartas.
  A carta nasceu como texto assinado ("tempo de leitura = autoridade", §1 do mapa),
  e isso é editorial; mas a `/cartas/google-ads` é também a página do serviço
  Google Ads, a que o anúncio e o sitelink abrem.
- **Minha recomendação:** manter o `Article` (é o que a carta é) e SOMAR um
  `Service` por carta de mídia, com `provider: ORG_REF` e o nome da mídia; o
  `checar-cartas.mjs` passa a exigir os dois. Não tira nada do que já está
  indexado e dá ao Google e às IAs a leitura de oferta que hoje só as
  especialidades têm.
- **Custo de não decidir:** baixo; é sinal a mais, não erro.
- **Prazo sugerido:** próxima manutenção de SEO do site.

