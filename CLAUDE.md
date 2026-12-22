@AGENTS.md

# Site da Agência Rizzo — regras da casa

**O que é:** o site público da agência (`agenciarizzo.com.br`), o "livro de cartas" —
SSG-first, ~zero JS no cliente, Linha Athos. **Fonte da verdade da frente:** repo
`agenciarizzo/rizzo-os` → `docs/SITE_MANIFESTO_MAPA.md` (conceito, decisões, roadmap
da fase 2 — SEO programático por tags). Em divergência, o mapa vence.

## Regras que não podem quebrar

1. **Tom (§2 do mapa):** o conceito é estrutura, não assunto. A página NUNCA fala de
   si — proibido no copy público: "manifesto", "carta(s)" como autorreferência, "sem
   proposta", "SEO programático", "tags", seeds/nomes de pano. A voz aponta pro mundo
   do médico. CFM-safe: zero promessa de resultado, zero número inventado.
   **Zero promessa de exclusividade** (dono, 2026-11-30 · rizzo-os →
   `SITE_MANIFESTO_MAPA.md`, § "Sem exclusividade"): nada de "um cliente por especialidade",
   "sua vaga está aberta?", "não atendemos concorrente direto". A carteira ativa
   já tem dois clientes da mesma especialidade na mesma praça e os contratos não
   têm a cláusula. `scripts/checar-exclusividade.mjs` reprova o build se o HTML
   gerado prometer.
2. **Panos SEMPRE pelo motor** (`lib/athos/athosPatterns.js` — cópia VERBATIM do
   rizzo-os; nunca editar a geometria aqui). Todo pano declarado em
   `lib/athos/panos.ts` com pattern + 1–2 cores + escala + seed (A1/A3); **A2 é
   validada em build** (`coresValidas` → throw): amarelo `#FFD200` NUNCA sobre papel;
   fundo navy é EXCLUSIVO do bloco RizzoOS (A4). Azulejo desenhado à mão = violação.
   **Exceção declarada — os componentes do redesenho (2026-09-20, fatia 2):** o
   cliente decidiu que **o protótipo do handoff sobrepõe qualquer regra anterior**
   (rizzo-os → `SITE_REDESENHO_HANDOFF_MAPA.md` §4, fatia 2). Em
   `components/secoes/PanoHeader.tsx` e `components/CtaConversa.tsx` vale a paleta
   do `.dc.html`: o que o pacote chama de "ouro" é `#FFD200`, e o amarelo pode ser
   **azulejo** do header (as 7 paletas do protótipo, escolhidas POR INSTÂNCIA — motivo,
   cores e semente são props, como no `data-props`) e **fundo sangrado** do CTA.
   Continua proibido como **texto** sobre papel (regra do próprio handoff), o motor
   `athosPatterns.js` continua verbatim (a tabela de paletas mora no componente,
   `assertA2` não roda nele), `trevo` continua fora, e fundo navy segue exclusivo do
   bloco RizzoOS. Fora desses dois arquivos, A2 é lei como sempre foi.
   **Azul do SBH (dono, 2026-12-03):** a seção da parceria com o Sindicato
   Brasiliense de Hospitais na home (`components/ar/home/Parceria.tsx`) usa o
   marinho DA MARCA DO SBH (`#211261`, o do portal `agenciarizzo/bh`), não o navy
   da casa: é a cor do parceiro, só nessa seção, e o navy segue exclusivo do RizzoOS.
   A mesma seção entra na landing de Brasília desde 2026-12-10 (dono: prova local do
   DF, `parceriaSbh: true` em `content/cidades.ts`), e só em praça do DF. O caminho
   derivado (`chave` → `panoDe`) continua existindo neles como fallback.
   (A seção Exclusividade, que tinha a mesma exceção com o pano das quadras de
   `lib/ar/conquista.mjs`, saiu do site inteiro em 2026-11-30: ver regra 1.)
   **Cada página com o SEU pano, sem repetir** (mesma régua da fila de e-mails —
   rizzo-os → `ACESSO_MENU_CLIENTE_MAPA.md` §D.7): a distribuição roda de uma vez
   sobre `ROTAS_COM_PANO` e só repete motivo depois de gastar a biblioteca inteira,
   e aí com outro par de cores; `trevo` é reservado à tira do bloco RizzoOS e não
   vira faixa de página. `scripts/checar-panos.mjs` reprova o build no repetido.
3. **Tipografia oficial:** Geist (display e corpo) · JetBrains Mono (kickers) — via
   `next/font`, self-hosted. Rockwell só no logo real (`public/logo_horizontal.png`).
   **Geist assumiu o display em 2026-09-20** (decisão do cliente, handoff do Claude
   Design): Roboto Slab saiu do `app/layout.tsx` (deixou de ser baixado); no `:root`
   do `app/globals.css`, `--font-slab: var(--font-geist);` — os tokens `--slab-*`
   **conservam o nome de propósito** (o papel continua "display", só a fonte por
   trás mudou; renomear seria vassoura, §🌿-2 do rizzo-os). Pesos do Geist
   carregados no `layout.tsx`: `200 · 300 · 400 · 500 · 600 · 700 · 800` — peso
   fora desta lista é sintético e proibido. Ink sobre papel `#16130E`; corpo
   `#3A3628`. **Tamanho e tracking saem da ESCALA** declarada no `:root` do
   `app/globals.css` (`--slab-*`, `--corpo-*`, `--mono-*`, `--ls-*`, `--lh-*`) —
   base: a peça Athos·Papel do e-mail (rizzo-os → `COMUNICADO_NOVA_STACK_MAPA.md`
   §4). Nada de número solto no meio do CSS nem de tipo inline no `.tsx`:
   `scripts/checar-tipografia.mjs` reprova o build (font-size/letter-spacing —
   font-weight não é vigiado pelo gate; confira por grep antes de somar peso novo).
   Degrau novo só com motivo, declarado no `:root`. Teal é acento raro (A11):
   headline, links e foco — rótulo e kicker são cinza, como o eyebrow do e-mail.
4. **PORTA PRINCIPAL: o WhatsApp comercial, o do Raphael** (dono, 2026-11-19 · rizzo-os →
   `SITE_MANIFESTO_MAPA.md` §52; antes eram duas portas, `FUNIL_ENTRADA_MAPA.md` §5).
   **Desde 2026-12-07 o comercial é o Raphael** (dono: *"eu vou voltar a ser comercial. o
   mateus quando voltar volta como concierge e interno"*): a porta saiu do 6600 do Mateus.
   O copy público não põe nome de pessoa na porta ("a gente", "com a equipe").
   **"Montar proposta" voltou em 2026-12-03 (dono) como porta SECUNDÁRIA**: o link
   pro qualificador do app (`PROPOSTA_URL` em `lib/site.ts`, `data-cta="proposta"`,
   sempre pelo componente `components/PortaProposta.tsx`). **Nas barras** (topo,
   barra fixa do celular, topo Athos) e no item amarelo do menu aberto, a proposta é
   a pílula/botão e o WhatsApp vira **ícone** redondo, sempre pelo portão (dono,
   2026-12-03). **No corpo** (heróis, chamadas, fechos, rodapés) o WhatsApp segue
   como botão principal e a proposta fica um degrau abaixo, **salvo na home e nas
   landings de cidade** (as páginas que recebem Ads): lá a proposta é o botão
   principal e o WhatsApp vem um degrau abaixo, sempre pelo portão (dono, 2026-12-13:
   a home de 2022, o auge dos leads, tinha a proposta como porta, e a queda de
   nov/2023 começa na troca desse formulário; rizzo-os →
   `DIAGNOSTICO_COMERCIAL_AR_MAPA.md` §2.4). As rotas de
   `ROTAS_SO_WHATSAPP` (`lib/nav.ts`, hoje a rede hospitalar, D12, e, desde
   2026-12-07, clínicas e consultórios: as duas landings B2B da Pesquisa, rizzo-os →
   `AQUISICAO_AR_MAPA.md` §15.6) não têm proposta nenhuma: lá a pílula volta a ser o
   WhatsApp.
   **Exceção declarada: a landing da campanha `/para-medicos`** (dono, 2026-12-17 ·
   rizzo-os → `AR_LANDING_CAMPANHA_MAPA.md` §11, na linha do kit "Zero fricção" desde 2026-12-22): lá a ÚNICA
   porta é o PEDIDO em três passos, um formulário no herói que posta em
   `/para-medicos/enviar` e grava o lead pela edge `proposta-entrada` do RizzoOS. Sem
   WhatsApp no topo nem no corpo (o rodapé geral não muda). É a única página com
   formulário de proposta embutido e com `<script>` próprio (os passos e a janela ao
   sair, `components/ar/para-medicos/montagem.inline.ts` e `v03/passagem.inline.ts`; sem JS o formulário funciona
   inteiro). Conversão: `proposta_enviada`, contada em `/para-medicos/recebido` só
   quando o servidor confirmou o envio; `montagem_inicio`, `montagem_passo`,
   `montar_click` e `janela_sair` são passos de funil e não viram conversão.
   **Zero preço no site**: o preço mora só no app. Nem tabela de Pacotes/CHs, nem
   "preço aberto", nem "calculadora"; `scripts/checar-porta-unica.mjs` reprova o build.
   Registro único da porta + do menu do topo: **`lib/nav.ts`** — item de menu, rótulo
   de CTA e rota do portão entram AÍ, nunca no componente. A porta é o WhatsApp
   `(62) 99544-2347` (`WHATS_NUMBER` em `lib/site.ts`) com **texto pré-preenchido POR PÁGINA** — é a atribuição.
   **NENHUM link do site aponta direto pro `wa.me`:** todo caminho passa pelo portão
   anti-robô **`/whatsapp`** (`noindex, nofollow` + `Disallow` no robots.txt), que só
   revela o destino depois da confirmação humana — o texto da página viaja no
   `data-wa` do botão e o portão o resgata (`GuardaOrigem`). Em Ads/Meta, **conversão
   é `whatsapp_click` (disparado DENTRO do portão)**; `portao_whatsapp` é passo de
   funil e **não pode ser marcado como conversão** — é justamente o clique que um robô
   de campanha dá. `proposta_click` é conversão também, da porta secundária. Sem
   simulador de proposta no site. **Segunda porta: o formulário de
   contato** (dono, 2026-11-29 · rizzo-os → `SITE_MANIFESTO_MAPA.md` §53: "tem empresa
   que se comunica apenas assim") — UM só, em `/contato#formulario`
   (`components/ar/contato/FormularioContato.tsx` → `app/api/contato/route.ts` →
   e-mail pelo Resend pro comercial), sem JS no cliente; os fechos de página linkam
   pra ele DEPOIS do WhatsApp, em tom de apoio (`ROTA_FORMULARIO` em `lib/nav.ts`).
   Conversão: `formulario_contato` (só quando o e-mail saiu). Formulário que pede
   preço/orçamento ou dado de saúde continua proibido.
5. **SSG puro, zero `"use client"`** salvo necessidade real justificada. Toda página:
   `metadata` + canonical + JSON-LD (cartas = Article + FAQPage; org SEM
   aggregateRating).
6. **O domínio JÁ é este site** (desde 25/07/2026 — o apex faz 308 pro `www`). Produção
   indexa; preview e dev nascem `noindex` (`INDEXABLE` em `lib/site.ts`, decide por
   `VERCEL_ENV`). Trava de emergência sem deploy: `NEXT_PUBLIC_SITE_INDEXABLE=false`.
   **URL nova ou renomeada = 301 da antiga em `next.config.ts` no MESMO PR** — o que
   restou do site velho está indexado, e 404 em URL indexada joga o histórico dela
   fora. Canonical/sitemap/JSON-LD saem de `SITE_URL`, que precisa ser o host que
   devolve 200 (hoje `www`). `CUTOVER_CHECKLIST.md` está **defasado** (foi escrito com
   18 regras e sem medição) — em divergência, o mapa vence.
7. **Conteúdo das cartas** vive em `content/cartas.ts` (esqueleto: posição → como
   fazemos → RizzoOS → "quando NÃO contratar" → FAQ → conversa); a PÁGINA é o molde
   (`components/ar/carta/CartaMolde.tsx`), e a copy que só o molde usa (sobrancelha,
   tese, método, filtro do acervo) mora em `content/cartas-molde.ts`. Carta nova =
   registro nos DOIS arquivos + uma rota de poucas linhas pela fábrica `paginaCarta`
   (`app/cartas/<slug>/page.tsx`); `scripts/checar-cartas.mjs` reprova o build se
   alguma carta de `content/cartas.ts` ficar sem essa rota. Carta nova segue o
   esqueleto e o tom; mudanças de copy = commit próprio, fácil de revisar. Carta de
   **mídia** entra na grade da home; recorte de **público** (`eixo: "segmento"`, hoje
   rede hospitalar) fica fora dela e é linkado por parágrafo próprio.
8. **Landings de cidade moram NA URL antiga** (`content/cidades.ts` +
   `components/ar/cidade/CidadeMolde.tsx`, o cidade-molde da fatia 4 do redesenho;
   schema `Service` + `ItemList`, sem `FAQPage`). **O molde é do layout, nunca do
   conteúdo** (rizzo-os → `SITE_REDESENHO_HANDOFF_MAPA.md` §6): o que está escrito
   é o registro da cidade (posição, método, FAQ da praça, prova curada); o que é
   contado — os 3 números do pôster, o histórico local por especialidade e o acervo
   do palco — sai de `lib/praca.ts` a partir de `carteira.ts`, `portfolio.ts` e das
   declarações de `cidades.ts` (`alcance`, `areasCarteira`, `carteira:` — vínculo
   declarado, zero heurística). `scripts/checar-praca.mjs` reconta tudo no HTML
   gerado e reprova o build no número que a carteira não sustenta.
   `/marketing-medico-goiania` e `/marketing-medico-brasilia` são **páginas de verdade**
   porque carregam 17.208 e 9.290 impressões de histórico — recriar na URL antiga
   preserva mais que qualquer 301. **Nunca transformá-las de volta em origem de
   redirect**: só a variante `.html` delas redireciona (o `mesmaRota` do
   `next.config.ts` cuida disso), e as canibais consolidam nelas. Praça nova só ganha
   landing com a **prova mínima real** da régua §3.3 — Anápolis e Aracaju seguem em 301
   pra home justamente por não terem; `/marketing-medico-sao-paulo` (2026-09-20) é a
   terceira praça porque passa (URL nova, sem histórico — sem 301).
   **Os tweaks de cada praça são os do SEU protótipo** (`Pagina Cidade -
   <cidade>.dc.html` › `data-props`, D5): hero (`tweaks`), mapa (`mapa`) e captação (`captacao`) moram no registro da
   cidade; o sorteio por slug de `lib/tweaks.mjs` só vale pra praça que não declara.
   O elemento `paulista` (banda em Z, `lib/ar/heroGeo.mjs`) só em São Paulo. **O mapa
   do pôster é uma imagem por praça** (`public/mapas/<mapa>-{largo,alto}.webp`),
   gerada UMA vez por `scripts/gerar-mapas.mjs` com `MAPTILER_KEY` no ambiente (nunca
   no repo), com os mesmos tiles, centro e zoom do `mapa-cidade.html` do handoff —
   zero tile de terceiro em tempo de visita, atribuição no canto.
9. **Prova = nome real de quem foi cliente de verdade.** A fonte é o cadastro da
   própria agência: o §12.2 do mapa, `content/clientes.ts` e a **lista viva de clientes
   do Drive** (doc "AR - Clientes", que é mais nova e mais completa que a página antiga).
   ⚠️ **`site_showcase` NÃO decide portfólio.** É campo de cliente **vivo** — governa a
   vitrine automática do RizzoOS (`lib/showcase.ts`), que lê dado comercial do cadastro.
   Trabalho entregue a **ex-cliente** entra pelo nome real do mesmo jeito: a agência fez
   a peça, a peça é dela, e o acervo é a prova. Ex-cliente não vira anônimo. **Link vivo
   só quando existe endereço no cadastro da agência** — nome sem endereço fica sem link.
   Zero domínio adivinhado, zero `placehold.co`, zero foto relabelada, zero
   `aggregateRating` (§12.3: foi isso que derrubou as páginas antigas).
10. **Fase 2 (não iniciar sem o cliente pedir):** landings programáticas
    serviço×especialidade×cidade com prova real do RizzoOS (Supabase) — régua
    anti-doorway no §3.3 do mapa. Próxima da fila: `ortopedista × Goiânia` como
    página-**filha** da landing de Goiânia, nunca como raiz.
11. **A imagem de compartilhamento (OG) usa o H1 DA PÁGINA e o PANO DA PÁGINA**
    — regra do cliente, 2026-09-14 (`design_handoff_og_share/README.md`).
    Nunca copy própria, nunca um pano diferente do que aparece no site: se o
    cartão do WhatsApp promete uma frase e a página abre com outra, o cartão
    mentiu. Uma OG **por rota**, gerada no build (`lib/og.tsx` +
    `app/**/opengraph-image.tsx`), lendo o h1 da MESMA fonte que a página
    renderiza — sem segunda cópia do texto pra divergir. Fundo papel
    `#F4EFE6`, tinta `#323C46`, amarelo só o do logo; três elementos e só
    (logo, h1, pano) — sem kicker, sem URL, sem CTA. Rota nova que queira a sua
    OG adiciona um `opengraph-image.tsx` de ~6 linhas; sem ele, cai na capa
    estática do `app/layout.tsx`, que segue valendo como padrão do site.
    O desenho comporta três linhas de H1 entre o logo e o pano: H1 mais
    comprido que isso encolhe os dois corpos juntos até caber (`escalaH1` em
    `lib/og.tsx`, medindo pela própria fonte em `lib/og-medida.ts`), nunca
    corta texto e nunca invade o pano. H1 que cabe sai nos 84/97px do handoff.
12. **Texto importado passa por revisão; travessão e meia-risca não entram**
    (cliente, 2026-09-27: "estamos importando erro chumbado e não corrigindo").
    Doc-mapa, protótipo e `data-props` trazem o texto E os erros dele:
    "verbatim" vale pro layout, pros números e pra decisão de copy, nunca pro
    erro de português. Todo texto que entra passa por revisão (concordância,
    regência, crase) no mesmo PR, venha de onde vier. A régua de pontuação é a
    **V1 do rizzo-os** (`docs/VOZ_CONTEUDO_V2_MAPA.md`), porque travessão é
    marca de texto de IA: **sem travessão (—) nem meia-risca (–)** no texto
    público (corpo, alt, aria-label, title, meta, JSON-LD). Pausa forte vira
    ponto, pausa fraca vira vírgula (dois-pontos e parênteses quando a frase
    pedir), frase a frase, nunca por substituição automática. **Hífen só em
    palavra composta, nunca no lugar do travessão** (cliente, 2026-09-28).
    Intervalo leva "a"/"às" ("9h às 18h"), cidade e UF levam barra
    ("Anápolis/GO"). Exceções: citação literal de terceiro (`CITACOES`) e nome
    cadastrado de cliente, que fica como o cadastro escreve (regra 9: "InMed –
    Instituto…"). `scripts/checar-texto.mjs` reprova o build com um traço só,
    em qualquer página, e em todo erro que o cliente já apontou (`APONTADOS`,
    forma errada → certa: correção pedida vira linha lá, no mesmo PR).

## Fluxo de desenvolvimento (adaptado das regras do rizzo-os — 2026-08-07)

O `rizzo-os` roda um ciclo de 3 fases em 3 conversas/modelos; aqui a régua é a mesma,
**adaptada ao site**: repo menor, SSG, e os checadores de build já mecanizam boa parte
da revisão — então pode rodar num flow só.

1. **Sempre pra `main`.** Toda entrega vai pra produção: `npm run build` **verde** (os 4
   checadores — tipografia · navegação · panos · vitrine — são a rede de segurança que o
   preview daria) → merge na `main`. O cliente valida **em produção**; produção indexa.
   Trava de emergência sem deploy: `NEXT_PUBLIC_SITE_INDEXABLE=false`.
2. **As 3 fases, como disciplina:** **Plano** (a solicitação vira plano contra o mapa —
   rizzo-os → `SITE_MANIFESTO_MAPA.md`, a fonte da verdade da frente — com critério de
   aceite e os arquivos que vai tocar) → **Execução** (implementa no escopo; **aditivo >
   reescrita**: arquivo novo em vez de reescrever, registry cresce ADICIONANDO linha,
   proibido "passar a vassoura" fora da entrega) → **Revisão** (relê o diff COMPLETO
   contra o critério + build verde ANTES do merge).
3. **Se não dá pra fazer corretamente, não faz.** Ausência honesta > presença defeituosa
   — é a mesma régua anti-doorway (§3.3). Recurso meia-boca sai de escopo e o motivo vai
   pro mapa; critério de aceite verde num resultado ruim = o critério estava errado.
4. **Autônomo e contínuo:** ao concluir uma entrega, seguir pro próximo passo de maior
   valor; só pausar em ambiguidade real de produto ou risco irreversível.
5. **Pedido que bate de frente com este arquivo: pergunte antes** (dono, 2026-12-03).
   Quando uma solicitação contrariar uma regra do CLAUDE.md, não recuse calado nem
   contorne: pergunte ao dono se ele quer mudar o CLAUDE.md, citando a regra. Com o
   sim, a regra é reescrita no MESMO PR da entrega, com data e motivo.
6. **Fonte da verdade dura no doc, não no chat:** decisão que precisa sobreviver vai pro
   mapa (rizzo-os → `SITE_MANIFESTO_MAPA.md`) + `MAPAS.md` — a conversa é efêmera.

## Comandos

```bash
npm run dev         # dev server
npm run build       # build + os checadores (valida A2 dos panos em build)
npm run build:prod  # o MESMO build com VERCEL_ENV=production
npm run lint        # eslint
```

Sempre `npm run build` antes de commitar — e **`npm run build:prod` antes de
mergear**. Os dois não são o mesmo build: com `VERCEL_ENV=production` o site
nasce indexável (`INDEXABLE` em `lib/site.ts`), o sitemap passa a ser cruzado
de verdade e as tags de medição (`components/Medicao.tsx`) entram no HTML —
markup que o build local não gera e que os checadores, portanto, não veem.
Foi assim que a produção ficou vermelha em 2026-09-21 com todo build local
verde: o `checar-praca` procurava `wa.me` no HTML inteiro e encontrava o
seletor do próprio medidor, que só existe em produção.
