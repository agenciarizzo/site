// HOME — os dados do Claude Design "AR Home Diagonal".
//
// ⚠️ FONTE DA VERDADE (3ª rodada, 2026-09-14): o pacote
// `design_handoff_home_diagonal/` ("AR Home Diagonal.dc.html" + README hifi),
// que o cliente mandou dizendo, com todas as letras: *"Este pacote substitui
// qualquer handoff anterior da Home."* As duas rodadas anteriores portaram
// OUTRO protótipo do pacote velho ("AR Home Visual"), que não é esta peça.
//
// O QUE MORA AQUI: só o que é da HOME. Tudo que é da AGÊNCIA (pacotes, cases,
// FAQ, métricas, depoimentos, atributos, sobre, vinheta, CTA)
// mora em `content/landing-v3.ts` e é o MESMO dado da landing de praça — a home
// e a landing são a mesma peça no Design, e o site não pode divergir de si
// mesmo sobre preço, fidelidade ou posse dos ativos.
//
// PRECEDÊNCIA aplicada (§44.21 do SITE_MANIFESTO_MAPA, que vence o handoff em
// portas, medição, prova, links e JSON-LD; o handoff vence no visual):
//  · rotas inventadas do protótipo → mapa fixo do §44.21-2 (as 6 frentes viram
//    `/cartas/<slug>`), porque `checar-navegacao` reprova link morto;
//  · "+300%" e "500%+" NÃO renderizam (§44.21-4) — a métrica é o 85%;
//  · "Google Partner" fica FORA até a URL do selo chegar (§44.21-4);
//  · todo WhatsApp passa pelo portão `/whatsapp` (§44.21-1) — zero `wa.me`;
//  · a ordem do portfólio é LISTA FIXA (§44.19), não o `pfResolver` automático.

import { CARTAS_MIDIA } from "./cartas";
import { ESPECIALIDADES, rotaEspecialidade } from "./especialidades";
import { SELOS } from "./landing-v3";
import type { ModoPortfolio } from "@/lib/tweaks.mjs";
import { CASAS, ESTADOS } from "@/lib/casa";

/** Texto que abre a conversa quando a pessoa sai da home pelo portão. */
export const WA_HOME = "Olá! Estava no site da agência e quero conversar sobre a minha clínica.";

/**
 * O `<title>` do protótipo tem 79 caracteres e o `checar-navegacao` corta em
 * 60 — fica o núcleo, que é o que aparece no resultado de busca de qualquer
 * jeito. A description é a do protótipo, aparada pro teto de 180.
 */
export const HOME_META = {
  // 2026-12-10 (estudo do Search Console, 90 dias): "agência de marketing médico"
  // soma ~1.250 impressões nas duas grafias e estava entre as posições 12 e 15,
  // enquanto a variante com "digital" (98 impressões) era a única na posição 5.
  // O título passa a mirar o termo que vende; o H1 do herói segue como está.
  // A descrição ganha "saúde", termo descoberto (posição 17 sem clique).
  title: "Agência de Marketing Médico | Agência Rizzo",
  descricao:
    "Agência de marketing médico e de saúde desde 2012: site, SEO, Google Ads, redes sociais e TV corporativa para médicos, clínicas e hospitais, dentro das regras do CFM.",
};

/* ──────────────────────────────────────────────────────────────── hero ───── */

/**
 * Os `data-props` do Design viram campos fixos aqui: o desenho é DETERMINÍSTICO
 * pela seed, então roda igual em build, preview e produção — é o que permite a
 * home seguir SSG sem a composição mudar a cada deploy.
 */
export const HERO = {
  kicker: "Marketing para clínicas e marketing para hospitais",
  titulo: "Agência de",
  destaque: "marketing médico digital",
  lede: "Site, Google, Meta, vídeo e a TV da sala de espera cuidados por uma única equipe, dentro das normas do CFM, com o médico e a clínica no centro da estratégia.",
  tweaks: { elemento: "triangulo", pano: "diagonal", cores: "cinza · ouro", seed: 5 },
};

/* ───────────────────────────────────────────────────────────── serviços ──── */

/**
 * As 6 frentes da grade-azulejo. `href` sai do mapa fixo do §44.21-2: o
 * protótipo linka `/site-para-medicos/` e amigos, que NÃO EXISTEM — quem
 * existe é a carta de cada frente.
 */
export const SERVICOS_HOME = [
  {
    num: "01",
    nome: "Site & SEO",
    frase: "O site voltou a ser o centro da decisão do paciente. Otimizado para responder com precisão ao Google e aos novos motores de busca por IA.",
    recebe: "Site próprio, páginas por especialidade, conteúdo mensal e relatório do Google.",
    href: "/cartas/site-seo",
  },
  {
    num: "02",
    nome: "Google Ads",
    frase: "Anúncio não conserta base ruim. Com estrutura boa, o clique fica barato.",
    recebe: "Campanhas por especialidade e procedimento, com custo por contato visível no RizzoOS.",
    href: "/cartas/google-ads",
  },
  {
    num: "03",
    nome: "Meta Ads",
    frase: "O desejo se planta antes da busca. Aqui é onde ele germina.",
    recebe: "Instagram e Facebook com criativos da equipe, dentro das regras do CFM.",
    href: "/cartas/meta-ads",
  },
  {
    num: "04",
    nome: "Redes Sociais",
    frase: "Autoridade se constrói em série, com constância, não em post solto.",
    recebe: "Linha editorial, design e publicação, com aprovação sua em um toque.",
    href: "/cartas/redes-sociais",
  },
  {
    num: "05",
    nome: "Vídeo",
    frase: "Quem explica bem atende paciente que já chega confiando.",
    recebe: "Roteiro, gravação e edição; formatos que não dependem de você gravar toda semana.",
    href: "/cartas/video",
  },
  {
    num: "06",
    nome: "TV Corporativa",
    frase: "Sua sala de espera é mídia própria. A mais desperdiçada do consultório.",
    recebe: "Sala de espera com conteúdo seu, no ar, automático.",
    href: "/cartas/tv-corporativa",
  },
];

export const SERVICOS_TITULO = {
  kicker: "Serviços",
  h2: "Marketing médico feito por quem viveu a rotina de um hospital",
  lede: "Seis frentes, uma equipe. Cada uma tem página própria. Clique pra ver o que entra, o que não entra e o que a gente mede.",
  /** O protótipo mandava pra `/servicos/`, que não existe; o hub das frentes é este. */
  todos: { rotulo: "Todos os serviços", href: "/marketing-medico" },
  /** 2026-12-10 (estudo do Search Console): as duas páginas de público só
   *  recebiam link da home pelo menu e pelo rodapé. Aqui elas ganham link no
   *  corpo, com o termo que a pessoa busca no texto do link. */
  publicos: [
    { rotulo: "Marketing para hospitais", href: "/cartas/rede-hospitalar" },
    { rotulo: "Marketing para clínicas e consultórios", href: "/cartas/clinicas-e-consultorios" },
  ],
};

/* ────────────────────────────────────────────────────────────── RizzoOS ──── */

/**
 * Os 6 estados do palco sticky. `dores` é o que o médico conta (itálico, cinza)
 * e `solucao` é a resposta do painel (check verde) — é o par que faz o bloco.
 *
 * §44.21-5: a aprovação é "aviso no celular, aprovação no RizzoOS", nunca
 * "aprovação pelo WhatsApp".
 */
export const OS_ITENS = [
  {
    num: "01",
    curto: "Aprovação",
    nome: "Aprovação em um clique",
    dores: ["A peça chega por e-mail e aprovar é um sofrimento.", "Ninguém sabe dizer quem aprovou aquilo."],
    solucao:
      "Desliza pra aprovar no celular e desenha o ajuste em cima da própria arte. Quem aprovou o quê, e quando, fica registrado. A legenda já chega passada pela trava do CFM: o que fere a norma nem chega até você.",
  },
  {
    num: "02",
    curto: "Relatório vivo",
    nome: "Relatório vivo, não PDF de fim de mês",
    dores: ["O relatório chega em PDF, semanas depois.", "Minha agência só me traz boa notícia."],
    solucao: "Números lidos direto da fonte, por integração. O painel é um semáforo, e ele tem vermelho.",
  },
  {
    num: "03",
    curto: "Equipe",
    nome: "Conversa com a equipe que produz",
    dores: ["Minha agência some.", "Minha agência some no fim de semana."],
    solucao:
      "Você abre o aplicativo e vê o que foi ao ar, o que vem esta semana e o que espera você. Quando precisa ser gente, o Mateus Rizzo recebe pelo WhatsApp.",
  },
  {
    num: "04",
    curto: "Campanhas",
    nome: "Campanhas por especialidade, no seu controle",
    dores: ["Demora demais pra ligar e desligar a especialidade da campanha.", "Minha agência não me mostra os gastos."],
    solucao: "A vitrine de campanhas fica no seu acesso: você liga, pausa e acompanha o gasto de cada uma, ao vivo.",
  },
  {
    num: "05",
    curto: "TV e rádio",
    nome: "TV corporativa e Rádio Rizzo",
    dores: ["A TV da recepção passa o mesmo vídeo há dois anos.", "Minha agência publica só no Instagram."],
    solucao:
      "A tela da recepção vira canal por um link, com prova do que ficou no ar. A peça aprovada vai pra todas as redes e pro Google Meu Negócio.",
  },
  {
    num: "06",
    curto: "Calendário",
    nome: "O ano inteiro na tela, e cada peça com o link do que foi ao ar",
    dores: ["Minha agência me manda cronograma em Excel.", "Não sei o que a agência faz o mês todo."],
    solucao:
      "O planejamento dos 12 meses está no app desde o primeiro dia, peça por peça. Cada peça publicada carrega o link do post no ar. E tudo o que já saiu fica em Meus materiais, pronto pra baixar.",
  },
];

export const OS_CABECA = {
  h2a: "Rizzo",
  h2b: "OS",
  lede: "O painel onde a sua clínica acompanha, aprova e conversa com a agência. Nada vai ao ar sem você.",
  meta: ["RizzoOS", "Painel do cliente", "Incluso em todos os planos"],
};

/* ──────────────────────────────────────────────────────── sobre (faixas) ─── */

export const SOBRE_HOME = {
  anos: "5",
  anosRot: "anos dentro de um hospital //",
  etiqueta: ["Agência", "Rizzo"],
  chamada: { kicker: "Sobre //", linhas: ["Sobre a", "agência"], acento: "Rizzo", href: "/sobre" },
  manifesto: { antes: "Nossa metodologia não nasceu ", marca: "em sala de reunião", depois: ", mas na rotina de um hospital" },
  fundador: {
    antes: "Raphael Rizzo foi gerente de comunicação de hospital por cinco anos (de 2007 a 2012), na época das certificações ONA e ISO, e desde então só trabalha com saúde. Esse é o rigor da casa: marketing ",
    marca: "seguro, ético e medido",
    depois: ".",
  },
  pilares: [
    { num: "01", t: "Especialização em saúde", d: "100% focados em marketing médico, com equipe de vivência hospitalar real e conhecimento profundo do CFM." },
    { num: "02", t: "Rigor de hospital certificado", d: "O método vem de um hospital certificado ONA/ISO, onde o fundador foi gerente de comunicação, e a aprovação de conteúdo é em um toque no RizzoOS." },
    { num: "03", t: "Resultados medidos", d: `${CASAS} médicos, clínicas e hospitais em ${ESTADOS} estados, com cases documentados conta a conta.` },
  ],
  legenda: { nome: "Raphael Rizzo", cargo: "// fundador" },
};

/* ───────────────────────────────────────────── cidades e especialidades ──── */

export const CIDADES_BLOCO = {
  numero: "53",
  antes: "cidades em 21 estados. Atendimento presencial em Anápolis (sede), ",
  meio: " e ",
  depois: ", e remoto em 53 cidades de 21 estados.",
  goiania: { rotulo: "Goiânia", href: "/marketing-medico-goiania" },
  brasilia: { rotulo: "Brasília", href: "/marketing-medico-brasilia" },
  h2: "Marketing médico na sua cidade e na sua especialidade",
};

export const ESPECIALIDADES_BLOCO = {
  lede: "Marketing digital para a sua especialidade médica, com experiência comprovada em diversas áreas.",
  kicker: "Especialidades atendidas",
  rodape: { antes: "55 áreas na carteira. Não achou a sua? ", link: "Fale com a gente." },
};

/**
 * As 19 páginas de especialidade que existem de verdade (`content/especialidades.ts`).
 * O rótulo é o do EIXO quando existe (`nomeEixo`): ginecologia e reprodução
 * humana partilham o `espec` "Saúde da Mulher", e a lista mostrava o mesmo
 * nome duas vezes (achado no rodapé, 2026-09-20).
 */
export const ESPECIALIDADES_HOME = ESPECIALIDADES.map((e) => ({ nome: e.nomeEixo ?? e.espec, href: rotaEspecialidade(e.slug) }));

/* ──────────────────────────────────────────────────────────── portfólio ──── */

export const PORTFOLIO_CABECA = {
  kicker: "Portfólio",
  h2: "O trabalho, do jeito que o cliente recebeu",
  lede: "Site, campanha, vídeo, conteúdo e identidade de consultórios, clínicas e hospitais. Continue rolando.",
  faixa: "Todas as peças",
  /** A parede de peças inteira mora em `/portfolio` (desde a entrega de 2026-09-18). */
  completo: { rotulo: "Ver o portfólio completo", href: "/portfolio" },
};

/**
 * O PORTFÓLIO CALMO da home (dono, 2026-12-07): "quero acalmar esse portfolio,
 * mais funcional e com as melhores peças, com link blank para ver o site no ar.
 * essa versão está moderna demais, difícil e fica lenta a navegação". O palco
 * de 700svh com motor de rolagem (`Portfolio.tsx` + `PF_CENAS`) sai da home e
 * fica no repo sem uso (voltar = 1 linha no `app/page.tsx`); no lugar, uma
 * grade estática de sites, cada cartão abrindo o site no ar em nova aba.
 * A peça é a `imagem` do acervo (`content/portfolio.ts`); o link sai do
 * cadastro de endereços (`lib/enderecos.ts`, regra 9). Peça sem endereço
 * quebra o build, em `PortfolioSites.tsx`: aqui só entra site que está no ar.
 * rizzo-os → docs/SITE_MANIFESTO_MAPA.md §56.
 */
export const PORTFOLIO_SITES_HOME = {
  kicker: "Portfólio",
  h2: "Sites que estão no ar",
  lede: "Consultórios, clínicas e hospitais. Clique no site e veja funcionando, em outra aba.",
  // 16 sites, 8 clínicas (C) e 8 médicos (M) em XADREZ (dono, 2026-12-07: "coloca
  // mais site" + "mistura clínica com médico"): cada linha de 4 alterna, e a seguinte
  // começa pelo outro tipo, então nem a coluna do computador nem a de 2 do celular
  // vira uma fila só de clínica. Todos 4:5 e com endereço no cadastro.
  pecas: [
    "/portfolio/marketing-clinica-medicina-reprodutiva-brasilia-site.webp", // C · Bonvena
    "/portfolio/marketing-medico-cirurgia-vascular-goiania-site.webp", // M · Dr. Felipe Mendonça
    "/portfolio/marketing-clinica-cirurgia-vascular-brasilia-site.webp", // C · Vascular Brasília
    "/portfolio/marketing-medico-dermatologia-goiania-site.webp", // M · Dra. Patrícia Ferreira
    "/portfolio/marketing-medico-cirurgia-oncologica-rio-de-janeiro-site.webp", // M · Dra. Janina Huguenin
    "/portfolio/marketing-clinica-otorrino-asa-norte-brasilia-site.webp", // C · Clínica de Otorrino da Asa Norte
    "/portfolio/marketing-medico-psiquiatria-belo-horizonte-site.webp", // M · Dr. Antônio Vieira
    "/portfolio/marketing-clinica-cirurgia-bariatrica-pelotas-site.webp", // C · Meta Vita
    "/portfolio/marketing-clinica-psiquiatria-brasilia-site.webp", // C · Sousa Brunelli
    "/portfolio/marketing-medico-cirurgia-da-mao-porto-alegre-site.webp", // M · Dr. Alfonso Soria
    "/portfolio/marketing-clinica-medica-corrente-piaui-site.webp", // C · Policlínica Corrente
    "/portfolio/marketing-medico-ginecologia-imperatriz-site.webp", // M · Dra. Tânia Mara
    "/portfolio/marketing-medico-ortopedia-pe-tornozelo-linhares-site.webp", // M · Dr. Francisco Carneiro
    "/portfolio/marketing-clinica-medica-recanto-das-emas-site.webp", // C · InMed
    "/portfolio/marketing-medico-histeroscopia-brasilia-site.webp", // M · Dra. Mirian Helena Hoeschl Abreu
    "/portfolio/marketing-clinica-cardiologia-parauapebas-site.webp", // C · Cardio Clinic
  ],
  completo: { rotulo: "Ver o portfólio completo", href: "/portfolio" },
};

/**
 * O tweak `portfolio` do painel do Design (`Pagina - Home.dc.html`, seção
 * "Portfólio" — handoff `design_handoff_site_rizzo/`, rizzo-os, 2026-09-20): o
 * MODO do palco. O protótipo oferece `morfo | assimetrico | moldura` e nasce em
 * `moldura`; o porte de 14/09 ("AR Home Diagonal") só tinha trazido o `morfo`,
 * e a fatia 1 do redesenho (#92) foi só tipografia. O enum mora em
 * `lib/tweaks.mjs` (`OPCOES.portfolio` — `assimetrico` não foi portado, então
 * não está lá); a geometria do moldura, em `lib/ar/moldura.mjs`; quem a aplica
 * é o `Motor.tsx`, e o `<section class="pf">` carrega o modo em `data-pf-modo`.
 */
export const PORTFOLIO_MODO: ModoPortfolio = "moldura";

/**
 * Achados #10-#13 (§44.24): a lista fixa tinha 9 peças pra 30 vagas em 6 cenas
 * — repetição inevitável. Cada vaga abaixo aponta pra UMA peça (imagem do
 * acervo ou `"video:<id>"` de `PORTFOLIO_VIDEOS`), então:
 *   - zero repetição em lugar NENHUM (30 vagas, 30 peças distintas — mais
 *     forte que "só não repete na mesma cena");
 *   - a 1ª cena (achado #11) prioriza os melhores SITES feitos pela casa —
 *     e os 2 sites de maior peso entram logo depois, na cena 2, porque o
 *     acervo de sites é sempre paisagem (1200×500) e a cena 1 só tem UMA
 *     vaga larga o bastante (a 4×4); as outras 3 são quadradas/verticais e o
 *     acervo de sites não tem nenhum quadrado nem vertical;
 *   - orientação casada com a vaga (achado #12): `largura/altura` da peça
 *     contra `w/h` da vaga — cada peça abaixo foi conferida (nenhuma vertical
 *     entra em vaga horizontal, nenhuma horizontal em vaga vertical; vaga
 *     QUADRADA aceita qualquer uma, inclusive um site em paisagem recortado,
 *     porque a régua do achado só proíbe o par vertical×horizontal);
 *   - os 3 vídeos verticais publicados (achado #13, ver `PORTFOLIO_VIDEOS`)
 *     abrem as 3 maiores vagas verticais do palco (cena 1, 2 e novamente 2).
 *
 * Feedback do cliente (14/09, rodada pós-#44.24): "poucos sites" — a régua da
 * vaga quadrada aceitando site em paisagem (acima) valia pra QUALQUER cena,
 * não só a "Sites", e só tinha sido usada lá + numa vaga 2×1 do Impresso
 * (Examine Agora) até então. Reaplicando a mesma régua em vagas
 * quadradas/2×1 de Vídeo, Redes, Impresso e Identidade — sempre TROCANDO uma
 * peça existente (nunca crescendo o total de 30) — o site foi de 5 pra 11
 * das 30 peças, mantendo os outros 19 formatos como maioria: "mais sites",
 * não "só sites".
 */
export const PF_CENAS: { nome: string; vagas: [number, number, number, number][]; pecas: string[] }[] = [
  // 2026-09-18 (cliente): "o portfólio de site seja a partir dos que estão na Vercel"
  // (rodada 25) + "essa versão horizontal não pega bem — a home antes da dobra, ou a
  // versão de celular na vertical" (rodada 25b: a peça de site virou 4:5, 1200×1500) +
  // "traga os vídeos que foram postados… em slots verticais, pra ir rodando". Então:
  //  · site (agora VERTICAL) só entra em vaga quadrada ou vertical — nunca em 2×1/6×3;
  //  · os 7 vídeos 9:16 (`PORTFOLIO_VIDEOS`) ocupam as 7 vagas mais verticais do palco
  //    (1×2, 2×4) e tocam só na cena ativa (Motor.tsx, achado #13);
  //  · as vagas largas (2×1, 4×2, 6×3) voltam pra peças em paisagem do acervo.
  //  9 sites (todos Vercel) + 7 vídeos + 14 outros formatos = 30 vagas, 30 peças.
  // 2026-10-02 (cliente, rodada 26): "quero atualizar o site da agência com os últimos
  // sites". Os 5 sites novos entram nas vagas dos 5 sites MAIS ANTIGOS do palco, os da
  // rodada 17 (2026-08-20): Angiomedi, Hospital de Olhos Sobradinho, InMed, Dr. Eduardo
  // Medeiros e Dra. Elielma Almeida. As peças deles seguem no /portfolio; só saem do
  // palco. Mesma vaga, mesma orientação, mesmo total: 9 sites, 30 vagas, 30 peças.
  // 2026-10-03 (rodada 27): o site do Dr. Homero Ribeiro (no ar desde 03/10) entra na
  // vaga do site mais antigo que ainda estava no palco. Os dois mais antigos eram da
  // rodada 18 (2026-08-20), empatados no acervo: Dra. Larissa Fouad e Dra. Marina
  // Gressler. Desempate pela idade do SITE: o projeto Vercel da Marina (mg) é de março
  // de 2026 e o da Larissa (li-dra-larissa) é de junho. Sai a Marina; a peça dela segue
  // no /portfolio. Mesma vaga (1×1), mesmo total.
  // 2026-12-07 (dono): "traga os últimos sites… quero testar o portfolio antes. acho que
  // não estão chegando até ele". As 9 vagas de site do palco (rodadas 18 a 27) passam
  // pros mais novos: os 6 da rodada 30 e 3 clínicas da rodada 29 (Otorrino da Asa Norte,
  // Meta Vita, Dra. Daniela Machado). Mesma vaga, mesma orientação (todas 4:5), mesmo
  // total; as peças que saem seguem no /portfolio. O bloco subiu na home (app/page.tsx).
  {
    nome: "Sites",
    vagas: [[0, 0, 4, 4], [4, 0, 2, 3], [4, 3, 1, 1], [5, 3, 1, 1]],
    pecas: [
      "/portfolio/marketing-clinica-medicina-reprodutiva-brasilia-site.webp", // Bonvena (rodada 30) — na maior vaga (quadrada)
      "/portfolio/marketing-clinica-cirurgia-vascular-brasilia-site.webp", // Vascular Brasília (rodada 30) — vaga 2×3, vertical como a peça
      "/portfolio/marketing-medico-cirurgia-vascular-goiania-site.webp", // Dr. Felipe Mendonça (rodada 30)
      "/portfolio/marketing-medico-dermatologia-goiania-site.webp", // Dra. Patrícia Ferreira (rodada 30)
    ],
  },
  {
    nome: "Vídeo",
    vagas: [[0, 0, 2, 4], [2, 0, 4, 2], [2, 2, 2, 2], [4, 2, 1, 2], [5, 2, 1, 2]],
    pecas: [
      "video:hr-dose-maxima", // Dr. Homero Ribeiro — reel publicado (HR-DE-121)
      "/portfolio/marketing-medico-urologia-brasilia-ebook-vasectomia.webp", // e-book do mesmo cliente, na vaga larga 4×2
      "/portfolio/marketing-medico-cirurgia-oncologica-rio-de-janeiro-site.webp", // Dra. Janina Huguenin (rodada 30) — vaga quadrada
      "video:hr-vmi-convenio", // HR-VMI-020
      "video:hr-vmi-recuperacao", // HR-VMI-022
    ],
  },
  {
    nome: "Redes",
    vagas: [[0, 0, 2, 2], [2, 0, 2, 2], [4, 0, 2, 2], [0, 2, 2, 2], [2, 2, 1, 2], [3, 2, 1, 2], [4, 2, 2, 2]],
    pecas: [
      "/portfolio/marketing-medico-cirurgia-digestiva-goiania-portfolio-digital.webp",
      "/portfolio/marketing-medico-psiquiatria-belo-horizonte-site.webp", // Dr. Antônio Vieira (rodada 30) — vaga quadrada
      "/portfolio/marketing-clinica-otorrino-asa-norte-brasilia-site.webp", // Clínica de Otorrino da Asa Norte (rodada 29) — idem
      "/portfolio/marketing-medico-oncologia-rio-de-janeiro-cartao-virtual.webp",
      "video:hr-preench-treino", // HR-PREENCH-088 — arquivo enviado pelo cliente (18/09), publicado
      "video:hr-ondas-de-choque", // reel enviado pelo cliente (18/09), publicado
      "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-portfolio-virtual.webp",
    ],
  },
  {
    nome: "Impresso",
    vagas: [[0, 0, 6, 3], [0, 3, 2, 1], [2, 3, 2, 1], [4, 3, 2, 1]],
    pecas: [
      "/portfolio/marketing-medico-oftalmologia-brasilia-outdoor-cirurgia-refrativa.webp", // outdoor na vaga 6×3 — paisagem de verdade
      "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-retina.webp",
      "/portfolio/marketing-medico-otorrinolaringologia-brasilia-folder-institucional.webp", // CLIAOD — 2×1 é paisagem
      "/portfolio/marketing-hospital-brasilia-folder-cirurgia-segura.webp", // Daher — idem
    ],
  },
  {
    nome: "Vertical",
    vagas: [[0, 0, 2, 4], [2, 0, 1, 4], [3, 0, 1, 4], [4, 0, 2, 4]],
    pecas: [
      "video:inmed-institucional", // InMed — institucional 9:16 da TV da sala de espera
      "/portfolio/marketing-medico-gerontologia-goiania-portfolio-digital.webp",
      "/portfolio/marketing-medico-urologia-pediatrica-sao-paulo-portfolio-digital.webp",
      "video:inmed-identidade", // InMed — animação da identidade 9:16
    ],
  },
  {
    nome: "Identidade",
    vagas: [[0, 0, 2, 2], [2, 0, 2, 2], [4, 0, 2, 2], [0, 2, 2, 2], [2, 2, 2, 2], [4, 2, 2, 2]],
    pecas: [
      "/portfolio/marketing-clinica-ortopedia-brasilia-folder-institucional.webp",
      "/portfolio/marketing-clinica-cirurgia-bariatrica-pelotas-site.webp", // Meta Vita (rodada 29) — vaga quadrada
      "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-uveites.webp",
      "/portfolio/marketing-laboratorio-mineiros-goias-cartaz-exames.webp",
      "/portfolio/marketing-medico-dermatologia-brasilia-site.webp", // Dra. Daniela Machado (rodada 29) — idem
      "/portfolio/marketing-medico-ortopedia-rio-de-janeiro-portfolio-digital.webp",
    ],
  },
];


/**
 * Achado #13 (§44.24): "busque tb vídeos que estão no rizzoos e foram
 * postados". A parte QUE DEU CERTO — a máquina de vídeo no morfo existe e
 * funciona (Portfolio.tsx resolve `"video:<id>"` daqui, Motor.tsx dá play só
 * na peça da cena ativa, testado com Playwright).
 *
 * Histórico: em 14/09 os 7 renders `rizzo-os/videos/hr-<slug>/renders/video.mp4`
 * falhavam no `<video>` do Chromium do Playwright com
 * `DEMUXER_ERROR_NO_SUPPORTED_STREAMS` e não havia `ffmpeg` na sessão pra
 * apurar — as vagas voltaram pra imagem. Em 18/09, com `ffmpeg-static`, os
 * arquivos decodificaram sem erro: o defeito era do PLAYER (o Chromium do
 * Playwright não traz H.264), não do mux. Ver o comentário em `PORTFOLIO_VIDEOS`.
 */
export const PORTFOLIO_VIDEOS: Record<
  string,
  { src: string; webm?: string; poster?: string; alt: string; servico: string; espec: string; praca: string; cliente: string; contexto: string; largura: number; altura: number }
> = {
  // 2026-09-18 — os vídeos voltam. O que destravou: `ffmpeg` (pacote ffmpeg-static
  // via npm) decodificou os 7 renders sem erro e reexportou cada um em 720×1280,
  // H.264 Main/4.0 + faststart (o `.mp4`) e VP9 (o `.webm`, que o Chromium do
  // Playwright toca — o headless não traz H.264), ambos SEM áudio (~1–2 MB cada),
  // com poster do 1,5 s. `<video>` do Portfolio.tsx serve os dois `<source>`.
  // Publicação: dose-maxima / vmi-convenio / vmi-recuperacao com `status: PUBLICADO`
  // na tabela jobs do RizzoOS (apuração de 14/09); preench-treino e ondas-de-choque
  // enviados pelo próprio cliente em 18/09 como postados; os dois da InMed são o
  // institucional da TV da sala de espera e a animação da identidade — o cliente
  // pediu "animação inmed" nominalmente em 18/09.
  "hr-dose-maxima": {
    src: "/portfolio/video/hr-dose-maxima.mp4",
    webm: "/portfolio/video/hr-dose-maxima.webm",
    poster: "/portfolio/video/hr-dose-maxima.webp",
    alt: "Reel do Dr. Homero Ribeiro sobre a dose máxima da medicação para disfunção erétil",
    servico: "Vídeo",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · quando a dose máxima não resolve, investigar a causa",
    largura: 720,
    altura: 1280,
  },
  "hr-vmi-convenio": {
    src: "/portfolio/video/hr-vmi-convenio.mp4",
    webm: "/portfolio/video/hr-vmi-convenio.webm",
    poster: "/portfolio/video/hr-vmi-convenio.webp",
    alt: "Reel do Dr. Homero Ribeiro explicando por que não atende pelo convênio",
    servico: "Vídeo",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · por que não faço pelo convênio",
    largura: 720,
    altura: 1280,
  },
  "hr-vmi-recuperacao": {
    src: "/portfolio/video/hr-vmi-recuperacao.mp4",
    webm: "/portfolio/video/hr-vmi-recuperacao.webm",
    poster: "/portfolio/video/hr-vmi-recuperacao.webp",
    alt: "Reel do Dr. Homero Ribeiro sobre a recuperação rápida após o procedimento",
    servico: "Vídeo",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · recuperação rápida",
    largura: 720,
    altura: 1280,
  },
  "hr-preench-treino": {
    src: "/portfolio/video/hr-preench-treino.mp4",
    webm: "/portfolio/video/hr-preench-treino.webm",
    poster: "/portfolio/video/hr-preench-treino.webp",
    alt: "Reel do Dr. Homero Ribeiro sobre a volta ao treino após o preenchimento",
    servico: "Vídeo",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · volta ao treino depois do preenchimento",
    largura: 720,
    altura: 1280,
  },
  "hr-ondas-de-choque": {
    src: "/portfolio/video/hr-ondas-de-choque.mp4",
    webm: "/portfolio/video/hr-ondas-de-choque.webm",
    poster: "/portfolio/video/hr-ondas-de-choque.webp",
    alt: "Reel do Dr. Homero Ribeiro sobre a terapia por ondas de choque",
    servico: "Vídeo",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · terapia por ondas de choque",
    largura: 720,
    altura: 1280,
  },
  "inmed-institucional": {
    src: "/portfolio/video/inmed-institucional.mp4",
    webm: "/portfolio/video/inmed-institucional.webm",
    poster: "/portfolio/video/inmed-institucional.webp",
    alt: "Vídeo institucional vertical da InMed para a TV da sala de espera",
    servico: "Vídeo",
    espec: "Clínica Médica",
    praca: "Brasília/DF",
    cliente: "InMed – Instituto de Medicina e Diagnóstico",
    contexto: "Vídeo institucional 9:16 para a TV da sala de espera",
    largura: 720,
    altura: 1280,
  },
  "inmed-identidade": {
    src: "/portfolio/video/inmed-identidade.mp4",
    webm: "/portfolio/video/inmed-identidade.webm",
    poster: "/portfolio/video/inmed-identidade.webp",
    alt: "Animação da identidade visual da InMed",
    servico: "Vídeo",
    espec: "Clínica Médica",
    praca: "Brasília/DF",
    cliente: "InMed – Instituto de Medicina e Diagnóstico",
    contexto: "Animação da identidade visual, 9:16",
    largura: 720,
    altura: 1280,
  },
};

/* ─────────────────────────────────────────────────────────────── rodapé ──── */

export const RODAPE = {
  razao: ["Agência Rizzo Marketing Médico Digital Ltda", "CNPJ 15.728.480/0001-89", "Rua Barão do Rio Branco, 531, sala 101", "Anápolis/GO · CEP 75020-020"],
  atendimento: "Atendimento presencial em Anápolis, Goiânia e Brasília",
  telefone: "WhatsApp (62) 99544-2347",
  horario: "seg a sex, 9h às 18h",
  /**
   * As 6 frentes do rodapé são as MESMAS cartas do menu — fonte única. O
   * rótulo é o nome curto (`midia`), não o `titulo`, que é a headline de
   * busca: "Google Ads para Médicos: Estratégia e Gestão" num item de menu
   * é o que deixava este rodapé discrepante do de sempre (components/athos/
   * FooterMapa.tsx), que sempre usou o nome curto.
   */
  servicos: CARTAS_MIDIA.map((c) => ({ rotulo: c.midia, href: `/cartas/${c.slug}` })),
  /** Os 3 selos com link (content/landing-v3.ts → SELOS; §44.21-4 revogado pelo cliente em 2026-09-20). */
  selos: SELOS,
};

/**
 * A parceria com o SBH (dono, 2026-12-03): seção azul da home, no MARINHO DA
 * MARCA DO SBH (#211261, o `--color-marinho` do portal `agenciarizzo/bh`), não
 * no navy da casa, que segue exclusivo do bloco RizzoOS (regra 2). Fatos da
 * página da agência no próprio portal do sindicato (sbhdf.org.br/sbh_plus/
 * agencia-rizzo/): parceria desde 2012. O link abre o portal em nova aba.
 */
export const SBH_PARCERIA = {
  kicker: "Parceria institucional",
  titulo: "Agência parceira do Sindicato Brasiliense de Hospitais",
  acento: "desde 2012.",
  texto:
    "O SBH representa hospitais, casas de saúde e clínicas do Distrito Federal. A parceria está registrada no portal do sindicato.",
  link: { rotulo: "Ver a parceria no portal do SBH", href: "https://sbhdf.org.br/sbh_plus/agencia-rizzo/" },
  logo: {
    src: "/parceiros/sbh-horizontal-branco.svg",
    alt: "SBH, Sindicato Brasiliense de Hospitais, Casas de Saúde e Clínicas",
    w: 924,
    h: 122,
  },
};
