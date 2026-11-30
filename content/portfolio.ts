// Portfólio do acervo — SÓ composição/mockup pronta; post cru de rede social NÃO
// entra (regra do cliente, 2026-08-11: "post antigo cru não pode entrar; o certo é
// composição/mockup; contexto bem pouco, mais pra marcar palavra-chave").
//
// Fonte da verdade da frente: rizzo-os → docs/ACERVO_PLANO_PAGINAS_MAPA.md §16.
// Regras de entrada (mecânicas — checar-portfolio.mjs derruba o build se quebrar):
//   1. Cliente é NOME PÚBLICO, grafia exata das listas do repo (§15.4/§20).
//   2. A atribuição saiu de LER A IMAGEM (marca/logo na arte) — §34.
//   3. `contexto` é UMA linha curta, escrita pra palavra-chave (serviço ·
//      especialidade · praça) — NUNCA taxonomia interna de sprint.
//   4. Arquivo em public/portfolio/ com NOME-SLUG DE PALAVRA-CHAVE (a convenção do
//      site antigo: _3 criativos/marketing-cirurgiao-vascular-…), webp ≤1200px.
//      É dele que sai a âncora da peça (#peca-<nome-do-arquivo>) — arquivo repetido
//      em duas pastas = âncora repetida, e o checador reprova.
//   5. `espec` de LISTA FECHADA (as `area` de clientes.ts normalizadas + a lista
//      ESPECIALIDADES_EXTRA), `servico` e `praca` (Cidade/UF) preenchidos: são o
//      agrupamento e a meta da parede — padrão de apresentação no handoff
//      design_handoff_parede_portfolio/ (rizzo-os), §16.5 do doc-mapa.
// Onde achar mais: gênero "Portfólio virtual - <Cliente>" + subpastas mockup/ dos
// sprints peca_grafica_portfolio (79 docs no índice). O one-pager LONGO não entra
// na grade — só a composição (celular/moldura); quando o cliente só tiver o longo,
// compor mockup novo com skill de design a partir dele.
// Lote = ADICIONAR linhas; tirar do ar = remover linha (ajuste no ar = revert).

export interface PecaPortfolio {
  /** Nome público, grafia EXATA da lista onde ele já aparece. */
  cliente: string;
  /** 1 linha curta de contexto, escrita pra palavra-chave — vira a legenda. */
  contexto: string;
  /**
   * Especialidade — o eixo do agrupamento da parede. LISTA FECHADA (ver
   * ESPECIALIDADES_EXTRA abaixo); `checar-portfolio.mjs` derruba o build no valor
   * de fora. NUNCA derivar do `contexto` por heurística (§24.9/§34: a arte é a
   * fonte, nome não se casa por adivinhação).
   */
  espec: string;
  /** Serviço entregue, como a agência nomeia. Com a praça, forma a meta da linha. */
  servico: string;
  /** Praça no formato `Cidade/UF`, igual ao cadastro público da carteira. */
  praca: string;
  /** Caminho em /public — nome do arquivo é slug de palavra-chave. */
  imagem: string;
  largura: number;
  altura: number;
  alt: string;
  /** Slugs de carta onde a peça aparece como prova (além do /clientes). */
  cartas: string[];
  /** Rastreabilidade no Dropbox (não renderiza). */
  origem: string;
}

/**
 * A lista fechada de `espec` é DERIVADA no build das `area` de content/clientes.ts,
 * normalizadas (o campo mistura especialidade e praça: "Oftalmologia · DF"). Quem
 * cobra é scripts/checar-portfolio.mjs — não existe cópia da lista aqui pra
 * dessincronizar.
 *
 * Aqui ficam SÓ as especialidades que a lista de clientes não tem termo pra dizer.
 * Linha nova aqui é decisão visível no diff; não é lugar de sinônimo do que a lista
 * já diz — cada uma abaixo entrou porque a ARTE de uma peça a nomeia e a lista
 * derivada de clientes.ts não tem como dizê-la.
 *
 * ⚠️ Aspas duplas NÃO entram nos comentários deste array: o checar-portfolio.mjs lê a
 * lista com /"([^"]+)"/g dentro dos colchetes, então qualquer trecho citado aqui
 * viraria espec válida em silêncio — o gate afrouxa sem ninguém ver.
 */
export const ESPECIALIDADES_EXTRA = [
  // ⚠️ 2026-08-18 — esta lista passou a ser a lista fechada INTEIRA.
  // Antes, metade do vocabulário vinha por tabela do `area` de content/clientes.ts,
  // que é o rótulo do carrossel de LOGOS do topo do /clientes. Aquele campo fazia
  // serviço duplo — enfeite e vocabulário — e a coisa estourou quando a grade foi
  // reenquadrada na categorização do oráculo: "Medicina do Sono" virou "Medicina
  // Especializada" no rótulo e três páginas da parede perderam o grupo delas.
  // Enfeite não pode definir vocabulário. As 11 abaixo vieram de lá e agora moram
  // aqui, onde são usadas.
  "Urologia",
  "Ortopedia e Traumatologia",
  "Oftalmologia",
  "Cardiologia",
  "Otorrinolaringologia",
  "Saúde da Mulher",
  "Angiologia e Vascular",
  "Dermatologia",
  "Medicina do Sono",
  "Diagnóstico por Imagem",
  "Hospital", // eixo de rede; não ganha página (§8-7), mas agrupa na parede
  // A S2 Medica está na carteira como Saúde Geral, balde genérico do gerador, não
  // especialidade. Também cobre centro médico/policlínica sem recorte único.
  "Clínica Médica",
  // Lote 2 (2026-08-11) — cada uma lida na ARTE da peça que a estreia:
  "Nefrologia", // Clínica do Rim e Hipertensão: folder lista nefrologia, diálise, hemodiálise
  "Gastroenterologia", // IMED: Instituto Médico Cirúrgico do Aparelho Digestivo, endoscopia
  "Cirurgia do Aparelho Digestivo", // Dr. Thiago Becker: cirurgia digestiva • bariátrica no logo
  "Oncologia", // CON (oncologia e hematologia) e Dra. Rayane Cardoso (cirurgia oncológica)
  "Nutrologia", // Dr. Celso Melo: Nutrólogo em Brasília no hero do site
  // Lote 2, rodada 2 (2026-08-11) — cada uma lida na ARTE da peça que a estreia:
  "Neurocirurgia", // Dr. Auricelio Batista Cezar Júnior: NEUROCIRURGIA no logo do site
  "Cirurgia Plástica", // Dra. Mariana Alcantara: pasta institucional de cirurgia plástica
  "Medicina da Dor", // Medicina da Dor, clínica da Dra. Ana Cristina Medanha em Araguaína
  // Rodada 16 (2026-08-20) — cada uma lida na ARTE da peça que a estreia. Grupo de
  // parede, NÃO página: especialidades.ts declara página uma a uma (precedente do
  // grupo Hospital, §16.8-5 do doc-mapa).
  "Psiquiatria", // Clínica Sponte & Bedenken: o tríptico titula Especialidades › Psiquiatria
  "Cirurgia de Cabeça e Pescoço", // Dr. Pedro Tolentino: é como a carteira o nomeia
  // Rodada 19 (2026-08-20) — lida na ARTE da peça que a estreia; aprovada pelo
  // cliente ciente de que abre grupo novo (outros zeros odonto — Fagundes,
  // Sorriso.com, Oral Prime — podem povoá-lo depois):
  "Odontologia", // Clínica Dimas Dutra: o lockup assina Ortodontia e Odontopediatria
  // Rodada 20 (2026-08-20) — cada uma lida na ARTE da peça que a estreia; o cliente
  // aprovou os 3 grupos novos em bloco na aprovação da rodada. Grupo de parede, NÃO
  // página (precedente Hospital/Psiquiatria/Odontologia).
  "Laboratório", // Bem Estar: a arte assina BEM ESTAR LABORATÓRIO (análises clínicas, Mineiros/GO)
  "Infectologia", // Dra. Nilse Querino: a capa assina DRA. NILSE QUERINO · INFECTOLOGISTA
  "Home Care", // MB Home Care: a arte assina MB HOME CARE · Assistência Médica Domiciliar
  // Rodada 22 (2026-08-24) — lida na ARTE da peça que a estreia; grupo de parede novo.
  "Saúde Ocupacional", // São José Gestão Ocupacional (Climepa Medicina Ocupacional rebatizada): área do cadastro
  // A lista fechada tinha "Neurocirurgia" (Sinapse Neurologia entrou nela por falta de
  // termo, r21 §16.8.21-2) mas não "Neurologia" pura — Dr. Valter Moura é neurologista
  // clínico/EEG, não cirurgião; force-fit em Neurocirurgia mis-representaria a área.
  "Neurologia", // Dr. Valter Moura: o trifold assina Consultas em Neurologia
  // Rodada 23 (2026-08-25) — REABERTO: existia até a v4.847.0, removido junto com a
  // única peça (Ana Laura de Souza) por qualidade de fonte (contact-sheet 1310×871).
  // Material em alta (2250×4000, 10 painéis discretos) apareceu no Dropbox da
  // agência — mesma casa, peça nova, grupo reaberto (precedente §⚖️: material fraco
  // não fecha o grupo pra sempre, só até aparecer fonte que preste).
  "Gerontologia", // Ana Laura: a capa assina ANA LAURA · GERONTÓLOGA & GESTORA EM SAÚDE
];

/**
 * Chave de comparação/âncora: sem acento, sem pontuação, minúscula. Mora aqui (e não
 * no page.tsx, de onde veio) porque agora tem DOIS consumidores: o `area-<chave>` da
 * carteira e o `parede-<chave>` desta parede. Uma função só = os dois nunca divergem.
 */
export const chave = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");

export const PORTFOLIO: PecaPortfolio[] = [
  {
    cliente: "Dr. Eder Nisi Ilario – Urologista/Uro-oncologista",
    contexto: "Marketing médico para urologia e cirurgia robótica · São Paulo",
    espec: "Urologia",
    servico: "Portfólio digital",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-urologia-sao-paulo-portfolio.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio digital do Dr. Eder Nisi Ilario, urologista e uro-oncologista em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/EN/sprint_5_EN_peca_grafica_portfolio/v2/apres/Mockup.png",
  },
  {
    cliente: "Urocentro",
    contexto: "Identidade digital para clínica de urologia · Brasília",
    espec: "Urologia",
    servico: "Identidade",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-mockup.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup de celular com o portfólio digital do Urocentro, clínica de urologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Urocentro/2023/UC/sprint_2_UC_peca_grafica_portfolio/v1/apres/compressed",
  },
  {
    cliente: "S2 Medica",
    contexto: "Redes sociais para clínica médica · Brasília",
    espec: "Clínica Médica",
    servico: "Redes sociais",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-redes-sociais-brasilia-mockup.webp",
    largura: 1200,
    altura: 900,
    alt: "Composição com posts de Instagram criados para a S2 Médica: datas de saúde e conteúdo educativo",
    cartas: ["redes-sociais", "clinicas-e-consultorios"],
    origem: "/Clientes/_insumos/_site_agencia_rizzo/_2 mockups/mockup_redes_sociais_1.jpg",
  },
  {
    cliente: "Casa de Saúde de Remanso",
    contexto: "Folder institucional para hospital · Remanso, Bahia",
    espec: "Hospital",
    servico: "Folder institucional",
    praca: "Remanso/BA",
    imagem: "/portfolio/marketing-hospital-remanso-bahia-folder-institucional.webp",
    largura: 1200,
    altura: 700,
    alt: "Folder institucional impresso da Casa de Saúde de Remanso, hospital em Remanso, na Bahia",
    cartas: ["rede-hospitalar"],
    origem: "/Clientes/2022/SR/sprint_9_SR_peca_grafica_portfolio/v1/apres/Mockup2.png",
  },
  {
    cliente: "Casa de Saúde de Remanso",
    contexto: "Cartão de visita para hospital · Remanso, Bahia",
    espec: "Hospital",
    servico: "Cartão de visita",
    praca: "Remanso/BA",
    imagem: "/portfolio/marketing-hospital-remanso-bahia-cartao-visita.webp",
    largura: 1200,
    altura: 892,
    alt: "Cartão de visita frente e verso da Casa de Saúde de Remanso, hospital em Remanso, na Bahia",
    cartas: ["rede-hospitalar"],
    origem: "/Clientes/2023/SR/sprint_17_SR_peca_grafica_cartao_visita_u0/mockup/mockup.jpg",
  },
  {
    cliente: "Clínica do Rim e Hipertensão",
    contexto: "Portfólio digital para clínica de nefrologia · Valparaíso de Goiás",
    espec: "Nefrologia",
    servico: "Portfólio digital",
    praca: "Valparaíso de Goiás/GO",
    imagem: "/portfolio/marketing-medico-nefrologia-valparaiso-goias-portfolio-digital.webp",
    largura: 1200,
    altura: 801,
    alt: "Mockup de celular com o portfólio digital da Clínica do Rim e Hipertensão, nefrologia em Valparaíso de Goiás",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2023/CR/sprint_13_CR_peca_grafica_portfolio/mockup/mockup_celular_mao.jpg",
  },
  {
    cliente: "Clínica do Rim e Hipertensão",
    contexto: "Folder de serviços para clínica de nefrologia e diálise · Valparaíso de Goiás",
    espec: "Nefrologia",
    servico: "Folder institucional",
    praca: "Valparaíso de Goiás/GO",
    imagem: "/portfolio/marketing-medico-nefrologia-valparaiso-goias-folder-servicos.webp",
    largura: 1200,
    altura: 840,
    alt: "Folder impresso da Clínica do Rim e Hipertensão com os serviços de nefrologia, diálise e hemodiálise",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2023/CR/sprint_13_CR_peca_grafica_portfolio/v1/apres/Mockup_folder.jpg",
  },
  {
    cliente: "IMED",
    contexto: "Portfólio digital para clínica de gastroenterologia · Brasília",
    espec: "Gastroenterologia",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-gastroenterologia-brasilia-portfolio-digital.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de celular com o portfólio digital do IMED, clínica de gastroenterologia e endoscopia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Imed - Endoscopia e Colonoscopia/2023/ED/sprint_17_ED_peca_grafica_portfolio/mockup/Mockup_Celular.png",
  },
  {
    cliente: "IMED",
    contexto: "Folder impresso para clínica de endoscopia e coloproctologia · Brasília",
    espec: "Gastroenterologia",
    servico: "Folder institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-gastroenterologia-brasilia-folder-impresso.webp",
    largura: 1200,
    altura: 795,
    alt: "Folder impresso de três dobras do IMED, com especialidades, exames e corpo clínico",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Imed - Endoscopia e Colonoscopia/2023/ED/sprint_17_ED_peca_grafica_portfolio/v1/apres/Mockup_folder.png",
  },
  {
    cliente: "Dra. Daniele Pollo – Oftalmologista",
    contexto: "Portfólio impresso para oftalmologista · Parauapebas",
    espec: "Oftalmologia",
    servico: "Portfólio impresso",
    praca: "Parauapebas/PA",
    imagem: "/portfolio/marketing-medico-oftalmologia-parauapebas-portfolio-impresso.webp",
    largura: 1200,
    altura: 783,
    alt: "Portfólio impresso da Dra. Daniele Pollo, oftalmologista em Parauapebas",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Daniele Carretero Pollo/2023/DE/sprint_14_DE_peca_grafica_portfolio/v1/apres/Mockup_impresso.png",
  },
  {
    cliente: "Centro Médico Navegantes",
    contexto: "Portfólio digital para centro médico · Rio de Janeiro",
    espec: "Clínica Médica",
    servico: "Portfólio digital",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-clinica-medica-rio-de-janeiro-portfolio-digital.webp",
    largura: 1200,
    altura: 801,
    alt: "Mockup de celular com o portfólio digital do Centro Médico Navegantes, no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Centro Médico Navegantes do Brasil/2023/NV/sprint_8_NV_peca_grafica_portfolio/mockup/mockup_hand_mobile.jpg",
  },
  {
    cliente: "Centro Médico Navegantes",
    contexto: "Folder institucional para centro médico e odontológico · Rio de Janeiro",
    espec: "Clínica Médica",
    servico: "Folder institucional",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-clinica-medica-rio-de-janeiro-folder-institucional.webp",
    largura: 1200,
    altura: 800,
    alt: "Folder impresso do Centro Médico Navegantes, com serviços prestados e corpo clínico",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Centro Médico Navegantes do Brasil/2023/NV/sprint_8_NV_peca_grafica_portfolio/mockup/mockup foler.png",
  },
  {
    cliente: "CLIAOD – Otorrinolaringologia",
    contexto: "Folder institucional para clínica de otorrinolaringologia · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Folder institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-folder-institucional.webp",
    largura: 1200,
    altura: 795,
    alt: "Folder impresso da CLIAOD, clínica de otorrinolaringologia e audiologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Cliaod/Design/2023/LI/sprint_2_LI_peca_grafica_portfolio_refacao/mockup/mockup_folder.jpg",
  },
  {
    cliente: "CLIAOD – Otorrinolaringologia",
    contexto: "Portfólio digital para clínica de otorrino e audiologia · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-portfolio-digital.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup de celular com o portfólio digital da CLIAOD, otorrinolaringologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Cliaod/Design/2022/LI/sprint_16_LI_peca_grafica_portfolio_refacao/v1/mockup/Sansung Galaxy S9 Mockup LI_2.jpg",
  },
  {
    cliente: "Dr. Thiago Becker – Cirurgia Gástrica e Bariátrica",
    contexto: "Portfólio digital para cirurgião do aparelho digestivo · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Portfólio digital",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-portfolio-digital.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio digital do Dr. Thiago Becker, cirurgião do aparelho digestivo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Thiago Becker/2023/CK/sprint_13_CK_portifolio/mockup/Mockup_phone.png",
  },
  {
    cliente: "Dr. Thiago Becker – Cirurgia Gástrica e Bariátrica",
    contexto: "Folder impresso para cirurgia digestiva e bariátrica · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Folder institucional",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-folder-impresso.webp",
    largura: 1200,
    altura: 795,
    alt: "Folder impresso do Dr. Thiago Becker, com especialidades e tratamentos em cirurgia digestiva e bariátrica",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Thiago Becker/2023/CK/sprint_13_CK_portifolio/v1/apres/folder_mockup.png",
  },
  {
    cliente: "Dr. Thiago Becker – Cirurgia Gástrica e Bariátrica",
    contexto: "E-book sobre pós-operatório da cirurgia bariátrica · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "E-book",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-bariatrica-goiania-ebook.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup de celular com a capa do e-book do Dr. Thiago Becker sobre suplementação no pós-operatório da cirurgia bariátrica",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Thiago Becker/2024/CK/sprint_17_CK_peca_grafica_ebook_u0/apres/iPhone_Mockup_1.png",
  },
  {
    cliente: "Dr. Fernando Ferro",
    contexto: "Pasta institucional para ortopedista · Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "Pasta institucional",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-pasta-institucional.webp",
    largura: 1200,
    altura: 900,
    alt: "Pasta institucional impressa do Dr. Fernando Ferro, ortopedia e traumatologia em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2024/FF/sprint_14_FF_peca_grafica_portfolio/insumos/sprint_14_FF_peca_grafica_portfolio_mockup.png",
  },
  {
    cliente: "Dr. Fernando Ferro",
    contexto: "Site para cirurgia do quadril · Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-site-cirurgia-quadril.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Fernando Ferro, cirurgia do quadril em Goiânia",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/FF/sprint_9_FF_site_prototipo_finalizacao_u0/v1/apres/site_mockup_FF.jpg",
  },
  {
    cliente: "Policlínica Corrente",
    contexto: "Outdoor para policlínica · Corrente, Piauí",
    espec: "Clínica Médica",
    servico: "Outdoor",
    praca: "Corrente/PI",
    imagem: "/portfolio/marketing-clinica-medica-corrente-piaui-outdoor.webp",
    largura: 1200,
    altura: 899,
    alt: "Outdoor da Policlínica de Corrente anunciando atendimento em especialidades e exames de imagem",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/PO/sprint_8_PO_peca_grafica_outdoor/apres/Billboard Mockup.png",
  },
  {
    cliente: "Incordis",
    contexto: "Folder institucional para clínica de cardiologia e cirurgia vascular · Brasília",
    espec: "Cardiologia",
    servico: "Folder institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cardiologia-brasilia-folder-institucional.webp",
    largura: 1200,
    altura: 964,
    alt: "Folder institucional da Incordis, cardiologia e cirurgia vascular em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/IN/sprint_4_IN_peca_grafica_folder/apres/Folder_completo_mockup.png",
  },
  {
    cliente: "Otoplus Saúde Plena – Otorrinolaringologia",
    contexto: "Sinalização de ambiente para clínica de otorrinolaringologia · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Sinalização",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-sinalizacao-clinica.webp",
    largura: 955,
    altura: 1200,
    alt: "Placas de sinalização de silêncio da Otoplus instaladas em ambiente de clínica",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/OtoPlus/2023/OP/sprint_12_OP_peca_grafica_placa_silencio_u0/v3/apres/mockup_1.png",
  },
  {
    cliente: "Clínica Renovare – Urologia e Andrologia",
    contexto: "Cartão de visita para clínica de urologia e andrologia · Brasília",
    espec: "Urologia",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-cartao-visita.webp",
    largura: 1200,
    altura: 800,
    alt: "Cartão de visita frente e verso da Clínica Renovare, urologia e andrologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Clínica Renovare/2023/sprint_8_RN_papelaria_nova_unidade_u0/mockup/mockup cartao de visita.png",
  },
  {
    cliente: "CON – Clínica Oncologia Hematologia",
    contexto: "Panfleto de nova unidade para clínica de oncologia · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Panfleto",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-oncologia-rio-de-janeiro-panfleto-unidade.webp",
    largura: 1200,
    altura: 1200,
    alt: "Panfleto impresso da CON anunciando a nova unidade de oncologia, hematologia e centro de infusão",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/CON – Oncologia, Hematologia e Centro de Infusão/2024/sprint_5_CO_peca_grafica_panfleto_sao_goncalo/mockup/mockup.png",
  },
  {
    cliente: "Dr. Douglas Pigosso",
    contexto: "E-book sobre descolamento de retina para oftalmologista · Brasília",
    espec: "Oftalmologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-retina.webp",
    largura: 1200,
    altura: 800,
    alt: "Tablet e celular com o e-book do Dr. Douglas Pigosso sobre descolamento de retina",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Douglas Pigosso/2025/DP/sprint_3_DP_peca_grafica_ebook/apres/Free iPhone & iPad Mockup.jpg",
  },
  {
    cliente: "Dr. Tiago Amaral",
    contexto: "Site para ortopedista de quadril e joelho · Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-site-quadril-joelho.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Tiago Amaral, ortopedista de quadril e joelho em Goiânia",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/TA/sprint_15_TA_site_landing/apres/site_mockup_TA.jpg",
  },
  {
    cliente: "Dra. Rayane Cardoso",
    contexto: "Site para cirurgia oncológica e laparoscópica · Brasília",
    espec: "Oncologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oncologia-brasilia-site-cirurgia-oncologica.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site da Dra. Rayane Cardoso, cirurgia oncológica e laparoscópica em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/RY/sprint_8_RY_landing_page_migracao_site_completo_u0/v1/apres/site_mockup_RY.jpg",
  },
  {
    cliente: "Dra. Rayane Cardoso",
    contexto: "E-book sobre câncer de colo do útero · Brasília",
    espec: "Oncologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oncologia-brasilia-ebook-cancer-colo-utero.webp",
    largura: 1200,
    altura: 800,
    alt: "Tablet com o e-book da Dra. Rayane Cardoso sobre a jornada do paciente com câncer de colo do útero",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/RY/sprint_4_RY_ebook_jornada_paciente/insumos/mockup/MockupMaison_Tablet_TB-E-03_preveiw2.png",
  },
  {
    cliente: "Dr. Rodrigo Villalva",
    contexto: "Site para urologia e cirurgia robótica · Brasília",
    espec: "Urologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-site-cirurgia-robotica.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Rodrigo Villalva, urologia e cirurgia robótica em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Rodrigo Villalva/2024/RV/sprint_8_RV_landing_page_migracao_site_completo_u0/v1/apres/mockup/site_mockup_RV.jpg",
  },
  {
    cliente: "Dra. Fabyanne Mazutti",
    contexto: "Site para reprodução humana e cirurgia laparoscópica · Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Fabyanne Mazutti, reprodução humana em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    // Rodada 29 (2026-11-04): o mockup de 2024 dá lugar ao site VIVO, mesmo arquivo
    // (as páginas de especialidade e de praça citam este basename).
    origem:
      "Vercel: projeto fz (drafabyannemazutti.com.br), deploy de produção dpl_8Csut88y5J4hkjKcuWgPx55YLUS7 = githubCommitSha 061753f; repo agenciarizzo/FZ. Capturado do domínio no ar, com o relógio do navegador em 20/01/2027 10h (fora da faixa do Novembro Azul, que o site liga de 01 a 30/11). O <title> assina Reprodução Humana em Brasília | Dra. Fabyanne Mazutti. Peça anterior: /Clientes/2024/FZ/sprint_17_FZ_site_prototipo_u0/apres/mockup/site_mockup_FZ.jpg",
  },
  {
    cliente: "Dr. Celso Melo – Nutrólogo",
    contexto: "Site para nutrologia · Brasília",
    espec: "Nutrologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-nutrologia-brasilia-site.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Celso Melo, nutrólogo em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Celso de Paiva Melo/2024/CE/sprint_9_CE_landing_page_u0/v1/apres/site_mockup_CE_Landing.jpg",
  },
  {
    cliente: "Clínica VivaVita",
    contexto: "Site para clínica de medicina integrativa · Pindamonhangaba",
    espec: "Clínica Médica",
    servico: "Site",
    praca: "Pindamonhangaba/SP",
    imagem: "/portfolio/marketing-clinica-medica-pindamonhangaba-site.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site da Clínica VivaVitá, medicina integrativa em Pindamonhangaba",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Clínica VivaVitá/2024/VT/sprint_1_VT_site_prototipo/v2/apres/site_mockup_VT_v3.jpg",
  },
  {
    cliente: "Instituto CV",
    contexto: "Landing page de tratamento para menopausa · Salvador",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Salvador/BA",
    imagem: "/portfolio/marketing-medico-menopausa-salvador-site.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com a landing page do Instituto CV sobre tratamento para menopausa em Salvador",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/CI/sprint_8_CI_landing_page_menopausa_salvador_u0/v1/apres/site_landing_mockup_CI_2.jpg",
  },
  {
    cliente: "Dr. Homero Ribeiro",
    contexto: "E-book sobre vasectomia para urologista · Brasília",
    espec: "Urologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-ebook-vasectomia.webp",
    largura: 1200,
    altura: 768,
    alt: "E-book impresso do Dr. Homero Ribeiro sobre vasectomia, urologia e sexologia",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2024/HR/sprint_8_HR_peca_grafica_ebook_atualizacao_refacao/v1/mockup/Horizontal_Book_Mockup_6.png",
  },
  {
    cliente: "Dra. Maria Eduarda Amaral",
    contexto: "E-book sobre fertilidade para ginecologia e reprodução humana · Brasília",
    espec: "Saúde da Mulher",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-reproducao-humana-brasilia-ebook-fertilidade.webp",
    largura: 1200,
    altura: 833,
    alt: "Mockup de celular com o e-book da Dra. Maria Eduarda Amaral sobre medidas para otimizar a fertilidade natural",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/ME/sprint_4_ME_peca_grafica_ebook/apres/mockup.png",
  },
  {
    cliente: "Dr. Antonio Carlos de Souza",
    contexto: "Folder educativo sobre lipedema para cirurgia vascular · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-vascular-brasilia-folder-lipedema.webp",
    largura: 1200,
    altura: 800,
    alt: "Folder educativo do Dr. Antonio Carlos de Souza sobre lipedema, angiologia e cirurgia vascular",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/AN/sprint_3_AN_folder_lipedema/mockup/mockup.png",
  },
  {
    cliente: "Cardio Clinic",
    contexto: "Papelaria para clínica de cardiologia · Parauapebas",
    espec: "Cardiologia",
    servico: "Papelaria",
    praca: "Parauapebas/PA",
    imagem: "/portfolio/marketing-medico-cardiologia-parauapebas-papelaria.webp",
    largura: 1200,
    altura: 900,
    alt: "Papel timbrado da Cardio Clinic, clínica de cardiologia em Parauapebas",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/CD/sprint_6_CD_peca_grafica_timbrado/apres/A4_Flyer_Mockup_2.jpg",
  },
  {
    cliente: "Instituto Sono e Neuro",
    contexto: "Padronização de redes sociais para instituto de medicina do sono · Balneário Camboriú",
    espec: "Medicina do Sono",
    servico: "Redes sociais",
    praca: "Balneário Camboriú/SC",
    imagem: "/portfolio/marketing-medico-medicina-do-sono-balneario-camboriu-redes-sociais.webp",
    largura: 1200,
    altura: 675,
    alt: "Mockup de notebook com a capa de Facebook padronizada do Instituto Sono e Neuro",
    cartas: ["redes-sociais", "clinicas-e-consultorios"],
    origem: "/Clientes/2025/SN/sprint_3_SN_padronizacao_redes_sociais/apres/mockup_capa_facebook.png",
  },
  // Lote 2, rodada 2 (2026-08-11) — busca do conector Dropbox (mockup/apres), não do
  // indice-sprints.csv (emenda §16.6-2 do doc-mapa).
  {
    cliente: "Dr. Felipe Mendonça",
    contexto: "Portfólio impresso para cirurgia vascular e endovascular · Goiânia",
    espec: "Angiologia e Vascular",
    servico: "Portfólio impresso",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-vascular-goiania-portfolio-impresso.webp",
    largura: 1200,
    altura: 780,
    alt: "Folder impresso do Dr. Felipe Mendonça, cirurgião vascular e endovascular em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2021/FM/sprint_8_FM_portfolio_servicos/apres/mockup/Mockup_01.png",
  },
  {
    cliente: "MaxiCor Clínica",
    contexto: "Portfólio impresso para clínica de cardiologia · Brasília",
    espec: "Cardiologia",
    servico: "Portfólio impresso",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cardiologia-brasilia-portfolio-impresso.webp",
    largura: 1200,
    altura: 793,
    alt: "Portfólio impresso da MaxiCor Clínica, cardiologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Maxicor Clínica/2021/AX/sprint_8_AX_portfolio_impresso_servicos/apres/Mockup/Mockup 1.png",
  },
  {
    cliente: "Dr. Auricelio Batista Cezar Júnior",
    contexto: "Site para neurocirurgia e tratamento de metástases cerebrais · Recife",
    espec: "Neurocirurgia",
    servico: "Site",
    praca: "Recife/PE",
    imagem: "/portfolio/marketing-medico-neurocirurgia-recife-site.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Auricelio Batista Cezar Júnior, neurocirurgia em Recife",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/AU/sprint_3_AU_site_landing/insumos/mockup1.jpg",
  },
  {
    cliente: "Via Oftalmocenter",
    contexto: "Banner de prevenção ao glaucoma para clínica de oftalmologia · Brasília",
    espec: "Oftalmologia",
    servico: "Banner",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-banner-glaucoma.webp",
    largura: 1099,
    altura: 1200,
    alt: "Banner da Via Oftalmocenter sobre prevenção de glaucoma, oftalmologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/VO/sprint_3_VO_peca_grafica_banner/insumos/mockup_banner.png",
  },
  {
    cliente: "Via Oftalmocenter",
    contexto: "Folder sobre trabeculoplastia a laser para tratamento de glaucoma · Brasília",
    espec: "Oftalmologia",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-folder-trabeculoplastia.webp",
    largura: 1200,
    altura: 840,
    alt: "Folder impresso da Via Oftalmocenter sobre trabeculoplastia seletiva a laser",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2021/VO/sprint_5_VO_folder_u0/mockup/Bifold_A4_Mockup.jpg",
  },
  {
    cliente: "Dr. Allan Garcia",
    contexto: "Conjunto de banners para cirurgia da coluna · Grande Vitória e Linhares",
    espec: "Ortopedia e Traumatologia",
    servico: "Banner",
    praca: "Vitória/ES",
    imagem: "/portfolio/marketing-medico-ortopedia-vitoria-banner-coluna.webp",
    largura: 1200,
    altura: 778,
    alt: "Conjunto de banners do Dr. Allan Garcia sobre cirurgia da coluna, hérnia de disco e escoliose",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/AL/sprint_3_AL_peca_grafica_banner_google/apres/mockup.jpg",
  },
  {
    cliente: "Dra. Rhaiana Gondim – Urologia e Uropediatria",
    contexto: "Cartão de visita para urologista e uropediatra · Brasília",
    espec: "Urologia",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-cartao-visita-uropediatria.webp",
    largura: 1200,
    altura: 900,
    alt: "Cartão de visita da Dra. Rhaiana Gondim, urologia e uropediatria em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Rhaiana Gondim/2021/RH/sprint_14_RH_peca_grafica_portfolio_u0/v1/apres/Mockup/Mockup-1.png",
  },
  {
    cliente: "Dr. Thiago Vergílio – Urologista",
    contexto: "Portfólio impresso para urologista especialista em uro-oncologia · Porto Velho",
    espec: "Urologia",
    servico: "Portfólio impresso",
    praca: "Porto Velho/RO",
    imagem: "/portfolio/marketing-medico-urologia-porto-velho-portfolio-impresso.webp",
    largura: 1200,
    altura: 900,
    alt: "Portfólio impresso do Dr. Thiago Vergílio, urologista especialista em uro-oncologia em Porto Velho",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Thiago Perondi Vergilio/2021/TH/sprint_5_TH_portfolio_servicos/apres/impresso/Mockup_01.jpg",
  },
  {
    cliente: "Dr. Renan R. Marangoni – Cirurgia do Aparelho Digestivo, Cirurgia Geral",
    contexto: "Site para cirurgia de diástase abdominal · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-site-diastase.webp",
    largura: 1200,
    altura: 500,
    alt: "Mockup de monitor com o site do Dr. Renan R. Marangoni sobre cirurgia de diástase abdominal em Goiânia",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem: "/Clientes/2024/RM/sprint_8_RM_site_landing/insumos/site_landing_mockup.jpg",
  },
  {
    cliente: "Dr. Renan R. Marangoni – Cirurgia do Aparelho Digestivo, Cirurgia Geral",
    contexto: "E-book sobre gastrite para cirurgia do aparelho digestivo · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "E-book",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-ebook-gastrite.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de celular com o e-book do Dr. Renan R. Marangoni sobre gastrite",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/RM/sprint_4_RM_peca_grafica_ebook/v1/insumos/mockup1.png",
  },
  {
    cliente: "Dra. Mariana Alcantara",
    contexto: "Papelaria para cirurgia plástica · São Paulo",
    espec: "Cirurgia Plástica",
    servico: "Papelaria",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-papelaria.webp",
    largura: 1200,
    altura: 840,
    alt: "Papelaria impressa da Dra. Mariana Alcantara, cirurgia plástica em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/MM/sprint_4_MM_peca_grafica_papelaria/v3/mockup/Pasta/pasta_mockup.png",
  },
  {
    cliente: "Dr. Rodolpho Lemes – Ortopedia e Traumatologia",
    contexto: "Cartão virtual de endereço para ortopedista · Uruaçu",
    espec: "Ortopedia e Traumatologia",
    servico: "Cartão virtual",
    praca: "Uruaçu/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-uruacu-cartao-virtual.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o cartão virtual de endereço do Dr. Rodolpho Lemes, ortopedista em Uruaçu",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/RL/sprint_2_RL_cartao_virtual_endereco_u0/insumos/mockup_phone_RL_1.png",
  },
  {
    cliente: "Dr. Gilvan Furtado",
    contexto: "E-book para urologia e cirurgia robótica · Brasília",
    espec: "Urologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-ebook-cirurgia-robotica.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o e-book do Dr. Gilvan Furtado, urologia e cirurgia robótica em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Gilvan Furtado/2025/GV/sprint_3_GV_peca_grafica_ebook/insumos/mockup_phone_GV.png",
  },
  {
    cliente: "Dr. Bruno Lorenção",
    contexto: "Cartão virtual para medicina vascular · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Cartão virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-vascular-brasilia-cartao-virtual.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o cartão virtual do Dr. Bruno Lorenção, medicina vascular em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Bruno Lorenção de Almeida/Design/2024/BL/sprint_1_BL_peca_grafica_cartao_virtual/insumos/mockup_phone.png",
  },
  {
    cliente: "Dra. Janina Huguenin",
    contexto: "Cartão virtual para cirurgia oncológica · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Cartão virtual",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-oncologia-rio-de-janeiro-cartao-virtual.webp",
    largura: 1080,
    altura: 1080,
    alt: "Mockup de celular com o cartão virtual da Dra. Janina Huguenin, cirurgia oncológica no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/JH/sprint_4_JH_peca_grafica_cartao_virtual_u0/v1/Mockup_phone_JH.jpg",
  },
  {
    cliente: "Clínica Medicina da Dor",
    contexto: "Site para clínica de medicina da dor · Araguaína",
    espec: "Medicina da Dor",
    servico: "Site",
    praca: "Araguaína/TO",
    imagem: "/portfolio/marketing-medico-medicina-da-dor-araguaina-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Clínica Medicina da Dor, medicina da dor em Araguaína",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    // Rodada 25 (2026-09-18): a peça de 2024 (mockup do Drive) deu lugar à composição
    // do site VIVO na Vercel — decisão do cliente: "o portfólio de site seja a partir
    // dos que estão na Vercel". A arte assina "Clínica Medicina da Dor" (logo MD); a
    // Dra. Ana Cristina Medanha é a responsável (carteira-viva.ts).
    origem:
      "Vercel: projeto md-medicina-da-dor (www.medicinador.com.br), último deploy de produção dpl_8BuC84T5EavNaBRprt6WH4nCwdJY; repo agenciarizzo/md-medicina_da_dor, commit f1b67b0 (buildado do clone, vite). Peça anterior: /Clientes/2024/NA/sprint_3_NA_site_finalizacao/insumos/site_landing_mockup.jpg. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dra. Daniela Machado",
    contexto: "Papelaria para dermatologia, estética e saúde capilar · Brasília",
    espec: "Dermatologia",
    servico: "Papelaria",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-dermatologia-brasilia-papelaria.webp",
    largura: 1200,
    altura: 900,
    alt: "Papel timbrado da Dra. Daniela Machado, dermatologia, estética e saúde capilar em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/DM/sprint_4_DM_peca_grafica_papelaria/insumos/Stationery_Mockup_3.jpg",
  },
  {
    cliente: "Hospital de Olhos do Distrito Federal",
    contexto: "Banner sobre prevenção de glaucoma para hospital de oftalmologia · Brasília",
    espec: "Oftalmologia",
    servico: "Banner",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-oftalmologia-brasilia-banner-glaucoma.webp",
    largura: 1200,
    altura: 933,
    alt: "Banner do Hospital de Olhos do Distrito Federal sobre prevenção de glaucoma",
    cartas: ["rede-hospitalar", "clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/HODF - Hospital de Olhos do Distrito Federal/Insumos/Design/2023/HO/sprint_1_HO_peca_grafica_banner_u0/insumos/banner mockup2.png",
  },
  {
    cliente: "Examine Agora – Imagem e Medicina",
    contexto: "Site para clínica de ultrassom e diagnóstico por imagem · Recanto das Emas, Brasília",
    espec: "Diagnóstico por Imagem",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-diagnostico-imagem-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Examine Agora, ultrassom e biópsia guiada no Recanto das Emas, Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    // Rodada 25 (2026-09-18): peça refeita do site VIVO na Vercel (o de 2024 era mockup do Drive).
    origem:
      "Vercel: projeto examine-agora (www.examineagora.com.br), deploy de produção dpl_EWyvLpzJUkvpGq3zaGrnFqvqg5W9; repo agenciarizzo/examine_agora (público), commit cfe9b2f (buildado do clone, next). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura. Peça anterior: /Clientes/2024/EA/sprint_6_EA_site_landing/insumos/site_landing_mockup.jpg",
  },
  {
    cliente: "Dr. Fernando Ferro",
    contexto: "E-book sobre artroplastia total de quadril para ortopedia · Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "E-book",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-ebook-artroplastia-quadril.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o e-book do Dr. Fernando Ferro sobre artroplastia total de quadril",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/FF/sprint_2_FF_peca_grafica_ebook_u0/insumos/mockup_phone_FF.png",
  },
  {
    cliente: "Dr. Homero Ribeiro",
    contexto: "Folder sobre andrologia e medicina sexual masculina · Brasília",
    espec: "Urologia",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-folder-andrologia.webp",
    largura: 1200,
    altura: 900,
    alt: "Folder impresso do Dr. Homero Ribeiro sobre andrologia e medicina sexual masculina",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/HR/sprint_10_HR_peca_grafica_folder/insumos/Free_Folded_A5_Flyer_Mockup_3.png",
  },
  {
    cliente: "Clínica Renovare – Urologia e Andrologia",
    contexto: "Banner de Novembro Azul para clínica de urologia e andrologia · Brasília",
    espec: "Urologia",
    servico: "Banner",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-banner-novembro-azul.webp",
    largura: 1200,
    altura: 1000,
    alt: "Banner da Clínica Renovare para a campanha de Novembro Azul, urologia e andrologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Clínica Renovare/2021/sprint_14_RN_campanha_novembro_azul/v1/apres/Banner/Mockup_Banner.png",
  },
  {
    cliente: "Incordis",
    contexto: "Cartão virtual para clínica de cardiologia e cirurgia vascular · Brasília",
    espec: "Cardiologia",
    servico: "Cartão virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cardiologia-brasilia-cartao-virtual.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o cartão virtual da Incordis, cardiologia e cirurgia vascular em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/IN/sprint_1_IN_peca_grafica_cartao_virtual_u0/insumos/mockup_phone_IN.png",
  },
  // Fatia 2 das páginas de especialidade (2026-08-13) — busca do conector Dropbox
  // (§16.6-2), uma peça por página pra cruzar as 4 e destravar o índice.
  {
    cliente: "Clínica Inspire",
    contexto: "Portfólio impresso para clínica de otorrinolaringologia e cirurgia de cabeça e pescoço · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Portfólio impresso",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-portfolio-impresso.webp",
    largura: 1200,
    altura: 874,
    alt: "Folder trifold impresso da Clínica Inspire, otorrinolaringologia e cirurgia de cabeça e pescoço em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/_clientes_inativos/Clínica Inspire/Insumos/Design/2024/IS/sprint_2_IS_peca_grafica_portfolio/v1/apres/Impresso/Portfólio impresso - Clínica Inspire - Otorrinolaringologia e Cirurgia de Cabeça e Pescoço.pdf",
  },
  {
    cliente: "Sense Ginecologia Ltda",
    contexto: "Portfólio impresso para clínica de ginecologia e obstetrícia · Brasília",
    espec: "Saúde da Mulher",
    servico: "Portfólio impresso",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-portfolio-impresso.webp",
    largura: 1200,
    altura: 805,
    alt: "Folder trifold impresso da Sense Ginecologia, clínica de ginecologia e obstetrícia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/_clientes_inativos/Sense Ginecologia/2022/SG/sprint_15_SG_peca_grafica_portfolio/insumos/sprint_15_SG_peca_grafica_portfolio_Prancheta 1.png",
  },
  {
    cliente: "Clínica de Veias",
    contexto: "Anúncio A3 sobre saúde vascular para clínica de angiologia e cirurgia vascular · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Anúncio",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-vascular-brasilia-anuncio.webp",
    largura: 867,
    altura: 1200,
    alt: "Anúncio A3 da Clínica de Veias sobre saúde vascular, angiologia e cirurgia vascular em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2023/CV/sprint_12_CV_peca_grafica_anuncio_a3_u0/v2/apres/Anúncio - Clínica de Veias A3.pdf",
  },
  // Rodada 3 (2026-08-15) — caça página-orientada do §16.8-8: alvos Nefrologia (seca,
  // ver mapa) · Gastroenterologia · Ortopedia (completa em 7). Atribuição pela ARTE.
  {
    cliente: "IMED",
    contexto: "Marca aplicada em sinalização de ambiente para clínica de gastroenterologia · Brasília",
    espec: "Gastroenterologia",
    servico: "Sinalização",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-gastroenterologia-brasilia-sinalizacao-marca.webp",
    largura: 1200,
    altura: 675,
    alt: "Logo do IMED aplicado em sinalização de parede de ambiente, ao lado dos painéis de cor da identidade da clínica",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/_clientes_inativos/Imed - Endoscopia e Colonoscopia/2023/ED/sprint_16_ED_criacao_logo_u0/1 - propostas/v1/Apres/sprint_16_ED_criacao_logo_u0_2.png",
  },
  {
    cliente: "Dr. Fernando Ferro",
    contexto: "Cartão virtual para ortopedista especializado em quadril · Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "Cartão virtual",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-cartao-virtual-quadril.webp",
    largura: 976,
    altura: 1200,
    alt: "Mockup de celular com o cartão virtual do Dr. Fernando Ferro, ortopedista especializado em quadril em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2024/FF/sprint_11_FF_peca_grafica_cartao_virtual/insumos/7fc616f24c9.png",
  },
  // Correção do lote 2 (2026-08-15) — a peça excluída por grafia no §16.7-3 volta.
  // A arte assina "Alfonso Soria Galvarro Vargas — Traumatologia e Cirurgia de Mão"
  // (sobrenome composto), e o cliente confirmou: é o "Dr. Alfonso Soria" da carteira.
  // Praça conferida na carteira (Porto Alegre/RS), não inferida da peça. Ver §16.9.
  {
    cliente: "Dr. Alfonso Soria",
    contexto: "Guia de pós-operatório de túnel do carpo para ortopedista e cirurgião de mão · Porto Alegre",
    espec: "Ortopedia e Traumatologia",
    servico: "Guia pós-operatório",
    praca: "Porto Alegre/RS",
    imagem: "/portfolio/marketing-medico-ortopedia-porto-alegre-guia-pos-operatorio.webp",
    largura: 960,
    altura: 1200,
    alt: "Mockup de celular com o guia pós-operatório de síndrome do túnel do carpo do Dr. Alfonso Soria, ortopedista e cirurgião de mão em Porto Alegre",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/AS/sprint_7_AS_peca_grafica_folder_pos_operatorio/insumos/mockup.png",
  },
  // RODADA 4 (§16.8.4) — a caça por página. Cirurgia Plástica sai de 1 para 4 peças, todas
  // do MESMO cliente: o acervo tem uma só pasta de cirurgião plástico (2022/MM), e as
  // outras ~19 casas de plástica das listas públicas são anteriores a 2021, onde o
  // Dropbox não alcança. É por isso que a página segue noindex mesmo com 4 — a régua
  // nova de ≥2 clientes está no checar-portfolio.mjs.
  {
    cliente: "Dra. Mariana Alcantara",
    contexto: "Portfólio virtual para cirurgia plástica · São Paulo",
    espec: "Cirurgia Plástica",
    servico: "Portfólio virtual",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-portfolio-virtual.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio virtual da Dra. Mariana Alcantara, cirurgia plástica em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/MM/sprint_5_MM_peca_grafica_portfolio/v4/apres/Mockup.png",
  },
  {
    cliente: "Dra. Mariana Alcantara",
    contexto: "Cartão de visita para cirurgia plástica · São Paulo",
    espec: "Cirurgia Plástica",
    servico: "Cartão de visita",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-cartao-de-visita.webp",
    largura: 1200,
    altura: 857,
    alt: "Cartões de visita impressos da Dra. Mariana Alcantara, cirurgia plástica em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/MM/sprint_4_MM_peca_grafica_papelaria/v3/mockup/Cartão de visita/cartão_de_visita_mockup.jpg",
  },
  {
    cliente: "Dra. Mariana Alcantara",
    contexto: "Envelope institucional para cirurgia plástica · São Paulo",
    espec: "Cirurgia Plástica",
    servico: "Papelaria",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-envelope.webp",
    largura: 1200,
    altura: 840,
    alt: "Envelope institucional da Dra. Mariana Alcantara, cirurgia plástica em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2022/MM/sprint_4_MM_peca_grafica_papelaria/v3/mockup/Envelopes/envelope_grande_mockup.jpg",
  },
  // Capa de rede social passa no §16.6-4 (a moldura não afirma nada do cliente); o que
  // não passa é tela de canal com contador. Aqui não há número no pixel.
  {
    cliente: "Dra. Daniela Machado",
    contexto: "Capa de redes sociais para dermatologia, estética e saúde capilar · Brasília",
    espec: "Dermatologia",
    servico: "Padronização de redes sociais",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-dermatologia-brasilia-capa-redes-sociais.webp",
    largura: 1200,
    altura: 457,
    alt: "Capa de rede social da Dra. Daniela Machado, dermatologia, estética e saúde capilar em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/DM/sprint_4_DM_padronizacao_redes_sociais/apres/sprint_4_DM_padronizacao_redes_sociais_1.jpg",
  },
  // Rodada 5 (§16.8.5) — caça página-orientada nos 3 indexáveis que estavam a 2 do teto.
  // A régua de número no pixel que vale aqui é a do §16.1-2 ④ (número SEM LASTRO), não
  // "dígito no pixel": o outdoor abaixo diz "+ de 40 anos" e a Policlínica de Corrente,
  // publicada desde o lote 1, diz "40 Anos cuidando da sua saúde". Medido, não suposto.
  {
    cliente: "Via Oftalmocenter",
    contexto: "Outdoor de cirurgia refrativa a laser para clínica de oftalmologia · Brasília",
    espec: "Oftalmologia",
    servico: "Outdoor",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-outdoor-cirurgia-refrativa.webp",
    largura: 1200,
    altura: 768,
    alt: "Outdoor da Via Oftalmocenter sobre cirurgia refrativa a laser, oftalmologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2026/VO/sprint_5_VO_peca_grafica_outdoor/insumos/outdoor com poste.jpg",
  },
  {
    cliente: "Dr. Thiago Becker – Cirurgia Gástrica e Bariátrica",
    contexto: "Landing page de jornada para pacientes de cirurgia bariátrica · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-site-jornada-bariatrica.webp",
    largura: 1200,
    altura: 500,
    alt: "Landing page do Dr. Thiago Becker para jornada de pacientes de cirurgia bariátrica em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/_clientes_inativos/Thiago Becker/2024/CK/sprint_17_CK_manutencao_site_jornada_online_u0/insumos/site_mockup_CK.jpg",
  },
  {
    cliente: "Policlínica Corrente",
    contexto: "Site de clínica multidisciplinar com consultas, exames e pequenas cirurgias · Corrente",
    espec: "Clínica Médica",
    servico: "Site",
    praca: "Corrente/PI",
    imagem: "/portfolio/marketing-clinica-medica-corrente-piaui-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Policlínica de Corrente, com busca por exame, especialidade ou médico, em Corrente, no Piauí",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    // Rodada 29 (2026-11-04): o mockup de 2024 dá lugar ao site VIVO, mesmo arquivo.
    origem:
      "Vercel: projeto po (policlinicadecorrente.com.br), deploy de produção dpl_H965ke5Hv7UW8jeLrwV6X4pgDdhn = githubCommitSha c895fe7; repo agenciarizzo/PO. Capturado do domínio no ar, com o relógio do navegador em 20/01/2027 10h (fora da faixa do Novembro Azul e com a clínica aberta). O logo e o <title> assinam Policlínica de Corrente. Peça anterior: /Clientes/2024/PO/sprint_7_PO_site_atualizacao/insumos/site_landing_mockup.jpg",
  },
  {
    cliente: "Via Oftalmocenter",
    contexto: "Guia de marca impresso para clínica de oftalmologia · Brasília",
    espec: "Oftalmologia",
    servico: "Manual da marca",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-manual-marca.webp",
    largura: 1200,
    altura: 900,
    alt: "Guia da marca da Via Oftalmocenter impresso, com logotipo, paleta de cores e tipografias",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/2026/VO/sprint_5_VO_criacao_manual/Guia da Marca Via Oftalmocenter - v1 Abril 2026/insumos/Free_Grid_Legal_Size_Flyer_Mockup_3.png",
  },
  {
    cliente: "Policlínica Corrente",
    contexto: "Outdoor de corpo clínico, exames e laboratório para policlínica · Corrente",
    espec: "Clínica Médica",
    servico: "Outdoor",
    praca: "Corrente/PI",
    imagem: "/portfolio/marketing-clinica-medica-corrente-piaui-outdoor-especialistas.webp",
    largura: 1200,
    altura: 799,
    alt: "Outdoor da Policlínica de Corrente sobre especialistas, exames e laboratório em Corrente, no Piauí",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2026/PO/sprint_7_PO_peca_grafica_outdoor/apres/7DiRzk0L8.png",
  },
  {
    cliente: "Dr. Renan R. Marangoni – Cirurgia do Aparelho Digestivo, Cirurgia Geral",
    contexto: "Pasta institucional impressa para consultório de cirurgia do aparelho digestivo · Goiânia",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Papelaria institucional",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-goiania-pasta-institucional.webp",
    largura: 1200,
    altura: 800,
    alt: "Pasta institucional impressa do Dr. Renan R. Marangoni, cirurgia do aparelho digestivo em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2021/RM/sprint_6_RM_papelaria_basica/apres/pasta/RM_pasta_frente-e-verso.jpg",
  },
  {
    cliente: "Clínica Lúmina",
    contexto: "Cartão de visita de clínica de ginecologia e saúde da mulher · Brasília",
    espec: "Saúde da Mulher",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-cartao-visita.webp",
    largura: 1200,
    altura: 800,
    alt: "Cartão de visita frente e verso da Clínica Lúmina, saúde da mulher na Asa Sul, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Clínica Lúmina/2025/CL/sprint_1_CL_peca_grafica_papelaria/insumos/mockup/CL_cartao visitas.png",
  },
  {
    cliente: "Clínica Lúmina",
    contexto: "Receituário impresso para consultório de ginecologia · Brasília",
    espec: "Saúde da Mulher",
    servico: "Papelaria institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-receituario.webp",
    largura: 1200,
    altura: 900,
    alt: "Receituário impresso da Clínica Lúmina com endereço do Centro Clínico Lúcio Costa, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Clínica Lúmina/2025/CL/sprint_1_CL_peca_grafica_papelaria/insumos/mockup/CL_receituario.png",
  },
  {
    cliente: "Dr. Carlos Portocarrero",
    contexto: "E-book sobre inseminação artificial para reprodução humana · Brasília",
    espec: "Saúde da Mulher",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-reproducao-humana-brasilia-ebook-inseminacao.webp",
    largura: 1200,
    altura: 800,
    alt: "Tablets com o e-book do Dr. Carlos Portocarrero sobre inseminação artificial, reprodução humana em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2021/CP/sprint_16_CP_peca_grafica_ebook/v2/mockup/mockup_e-book_CP.png",
  },
  // Rodada 8 (§16.8.8) — as 3 que subiram. O ano NÃO foi o índice: a papelaria da
  // Incordis está em 2025/IN, ano que nenhuma rodada tinha aberto (a rodada 7 mediu
  // 2021/IN e 2022/IN e concluiu "sem veio"); a do CON e a da CLIAOD estão em
  // _clientes_inativos/, entrada pelo NOME. Nos três casos o `apres` é PDF de gráfica e
  // a composição publicável está no `insumos/mockup/` — §16.8.7-3.
  {
    cliente: "Incordis",
    contexto: "Cartão de visita impresso para clínica de cardiologia · Brasília",
    espec: "Cardiologia",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cardiologia-brasilia-cartao-visita.webp",
    largura: 1200,
    altura: 800,
    alt: "Cartão de visita da Incordis, frente e verso, com endereço no Setor Médico Hospitalar Norte, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/IN/sprint_1_IN_peca_grafica_papelaria/insumos/mockup/cartao de visitas_IN.png",
  },
  {
    cliente: "Incordis",
    contexto: "Pasta institucional para clínica de cardiologia · Brasília",
    espec: "Cardiologia",
    servico: "Pasta institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cardiologia-brasilia-pasta-institucional.webp",
    largura: 1200,
    altura: 840,
    alt: "Pasta institucional da Incordis em degradê azul e cobre, cardiologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2025/IN/sprint_1_IN_peca_grafica_papelaria/insumos/pasta_bolso_IN.png",
  },
  {
    cliente: "CON – Clínica Oncologia Hematologia",
    contexto: "Folder de orientação ao paciente em quimioterapia oral · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Folder educativo",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-oncologia-rio-de-janeiro-folder-quimioterapia-oral.webp",
    largura: 1200,
    altura: 900,
    alt: "Folder do programa de adesão à quimioterapia oral da CON, aberto e fechado, com as unidades no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/CON – Oncologia, Hematologia e Centro de Infusão/2023/sprint_4_CO_peca_grafica_folder/insumos/mockup_folder_2dobras.png",
  },
  {
    cliente: "CLIAOD – Otorrinolaringologia",
    contexto: "Mousepad institucional para clínica de otorrinolaringologia · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Brinde institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-mousepad.webp",
    largura: 1200,
    altura: 835,
    alt: "Mousepad redondo da CLIAOD sobre mesa, com site e telefones da clínica de otorrinolaringologia em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Cliaod/Design/2023/LI/sprint_13_LI_peca_grafica_mousepad_u0/insumos/sprint_13_LI_peca_grafica_mousepad_u0.png",
  },
  {
    cliente: "CON – Clínica Oncologia Hematologia",
    contexto: "Cartão de visita para clínica de oncologia e hematologia · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Cartão de visita",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-oncologia-rio-de-janeiro-cartao-visita.webp",
    largura: 1200,
    altura: 900,
    alt: "Cartão de visita frente e verso da CON, com as quatro unidades de oncologia e hematologia no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/CON – Oncologia, Hematologia e Centro de Infusão/2022/sprint_16_CO_peca_grafica_cartao_visita_u0/v1/apres/Mockup cartão de visita.jpg",
  },
  {
    cliente: "CLIAOD – Otorrinolaringologia",
    contexto: "Panfleto de consultas, exames e cirurgias de otorrino · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Panfleto",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-panfleto.webp",
    largura: 1200,
    altura: 900,
    alt: "Panfleto frente e verso da CLIAOD, com a lista de exames e cirurgias de otorrinolaringologia e o endereço na Asa Sul",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Cliaod/Design/2022/LI/sprint_11_LI_peca_grafica_panfleto/v4/mockup/mockup_panfleto.png",
  },
  {
    cliente: "Dra. Janina Huguenin",
    contexto: "Envelope e papelaria de cirurgia oncológica · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Papelaria",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-oncologia-rio-de-janeiro-papelaria-envelope.webp",
    largura: 1200,
    altura: 800,
    alt: "Envelope frente e verso da Dra. Janina Huguenin, cirurgiã oncológica, com CRM-RJ, telefones e endereço do site",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/2026/JH/sprint_10_JH_papelaria_envelope/apres/envelope_22x11cm.png",
  },
  {
    cliente: "Otoplus Saúde Plena – Otorrinolaringologia",
    contexto: "Folder do exame de avaliação endoscópica da deglutição · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-folder-exame-degluticao.webp",
    largura: 1200,
    altura: 840,
    alt: "Folder da Otoplus sobre avaliação endoscópica da deglutição, com as unidades da Asa Sul e de Águas Claras e o responsável técnico",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/OtoPlus/2021/OP/sprint_8_OP_folder_u0/apres/_frente e verso.png",
  },
  {
    cliente: "Clínica Cirúrgica Taguatinga",
    contexto: "Folder de especialidades cirúrgicas e corpo clínico · Brasília",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Folder institucional",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-brasilia-folder-especialidades.webp",
    largura: 1200,
    altura: 795,
    alt: "Folder tri-fold aberto da Clínica Cirúrgica Taguatinga, com a lista de especialidades cirúrgicas e o corpo clínico",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Centro Digestivo de Brasília/2021/CC/sprint_6_CC_folder/apres/sprint_6_CC_folder_mockup.jpg",
  },
  {
    cliente: "Clínica Cirúrgica Taguatinga",
    contexto: "Portfólio impresso de cirurgia e exames · Brasília",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Portfólio impresso",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-brasilia-portfolio-impresso.webp",
    largura: 1200,
    altura: 900,
    alt: "Portfólio impresso aberto da Clínica Cirúrgica Taguatinga, com a apresentação da clínica e as vantagens da unidade",
    cartas: ["clinicas-e-consultorios"],
    origem: "/Clientes/_clientes_inativos/Centro Digestivo de Brasília/2021/CC/sprint_7_CC_portfolio_servicos/apres/Mockups/Mockup 2.png",
  },
  {
    cliente: "Meta Vita",
    contexto: "Cartão de visita de cirurgia bariátrica e do aparelho digestivo · Pelotas",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Cartão de visita",
    praca: "Pelotas/RS",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-pelotas-cartao-visita.webp",
    largura: 1200,
    altura: 900,
    alt: "Cartão de visita frente e verso do Meta Vita, com as especialidades cirúrgicas, o endereço em Pelotas e o responsável técnico com CRM-RS e RQE",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/2026/OL/sprint_8_OL_peca_grafica_papelaria/apres/cartão de vistas/cartao_visita_imagem_meramante_ilustrativa.png",
  },
  {
    cliente: "Dr. Thiago Hayashida",
    contexto: "Cartão de visita de nefrologia e transplante renal · Brasília",
    espec: "Nefrologia",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-nefrologia-brasilia-cartao-visita.webp",
    largura: 1200,
    altura: 900,
    alt: "Cartão de visita frente e verso do Dr. Thiago Hayashida, nefrologista, com o monograma dourado, o endereço no Brasil 21 em Brasília e o CRM-DF com RQE",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/2025/HY/sprint_6_HY_peca_grafica_papelaria/apres/cartao_visita_8,5x5,5cm_dr_thiago_hayashida.jpg",
  },
  {
    cliente: "Dr. Flávio Viana Aleixo",
    contexto: "Portfólio impresso de neurocirurgia e cirurgia da coluna · Rio Verde",
    espec: "Neurocirurgia",
    servico: "Portfólio impresso",
    praca: "Rio Verde/GO",
    imagem: "/portfolio/marketing-medico-neurocirurgia-rio-verde-portfolio-impresso.webp",
    largura: 1200,
    altura: 938,
    alt: "Portfólio impresso do Dr. Flávio Viana Aleixo, com a capa da clínica Neuro Medular e as páginas internas que listam as doenças neurológicas atendidas",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/2022/FA/sprint_9_FA_peca_grafica_portfolio/v2/apres/impresso/mockup_portfolio.png",
  },
  {
    cliente: "Dr. Flávio Viana Aleixo",
    contexto: "Portfólio virtual de medicina da dor e coluna · Rio Verde",
    espec: "Medicina da Dor",
    servico: "Portfólio virtual",
    praca: "Rio Verde/GO",
    imagem: "/portfolio/marketing-medico-medicina-da-dor-rio-verde-portfolio-virtual.webp",
    largura: 1200,
    altura: 780,
    alt: "Portfólio virtual do Dr. Flávio Viana Aleixo em três telas de celular, com a apresentação do médico e a tela de tratamento de dor na coluna",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "/Clientes/2022/FA/sprint_9_FA_peca_grafica_portfolio/v2/apres/virtual/mokup celular.png",
  },
  // Rodada 14 (2026-08-19) — a arte veio do GOOGLE DRIVE, não do Dropbox (§16.8.13-5
  // do doc-mapa): peça embutida no doc de sprint (export PDF → imagem original) ou,
  // na Dra. Aline Mello, no Dropbox alcançado pelo link `scl` vivo do doc. `origem`
  // registra o doc de sprint do Drive que prova a peça. Todas aprovadas pelo cliente
  // peça a peça em 2026-08-19; a divisão de especialidade da Dra. Aline Mello
  // (a arte assina Diagnóstico por Imagem E Medicina Fetal) foi decisão dele:
  // portfólio → Saúde da Mulher.
  {
    cliente: "Maximagem",
    contexto: "Panfleto de exames de imagem para clínica de diagnóstico · Valparaíso de Goiás",
    espec: "Diagnóstico por Imagem",
    servico: "Panfleto",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-diagnostico-imagem-valparaiso-goias-panfleto.webp",
    largura: 1200,
    altura: 960,
    alt: "Mockup frente e verso do panfleto 10x15 da Maximagem, com os exames de imagem da unidade Valparaíso de Goiás",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_1_MX_peca_grafica_panfleto_u0 (doc 1J944oIzJ7ukK10V4FQVK8t8grxXAu5IKAdAK1c2blgc, arte embutida)",
  },
  {
    cliente: "Centrus – Diagnóstico por imagem",
    contexto: "Panfleto de exames com a rede de convênios da clínica de imagem · Taguatinga",
    espec: "Diagnóstico por Imagem",
    servico: "Panfleto",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-diagnostico-imagem-taguatinga-panfleto-convenios.webp",
    largura: 1200,
    altura: 844,
    alt: "Mockup frente e verso do panfleto da Centrus em Taguatinga, com os exames de imagem e a lista de convênios atendidos",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_10_CT_peca_grafica_panfleto (doc 1iA1rDvVR-Rp2Uh95bLsV50frEBXRziDgtFLC8Jd4k_A, arte embutida)",
  },
  {
    cliente: "Centrus – Diagnóstico por imagem",
    contexto: "Adesivagem da porta principal da clínica de diagnóstico por imagem · Taguatinga",
    espec: "Diagnóstico por Imagem",
    servico: "Sinalização",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-diagnostico-imagem-taguatinga-adesivo-porta.webp",
    largura: 1200,
    altura: 842,
    alt: "Arte da adesivagem aplicada na foto da porta de entrada da Centrus em Taguatinga, na opção azul-marinho",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_10_CT_peca_grafica_adesivo_porta_principal_u0 (doc 1DXxUpNHMh6izfLzFhElCQXtZgtFaOYPc1fUbQl-Nkcc, arte embutida, opção marinho)",
  },
  {
    cliente: "CPAPS Terapia do Sono",
    contexto: "Cartão de visita para clínica de terapia do sono · Brasília",
    espec: "Medicina do Sono",
    servico: "Cartão de visita",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-medicina-do-sono-brasilia-cartao-visita.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup do cartão de visita da CPAPS Terapia do Sono, frente e verso, com as unidades Asa Sul e Taguatinga",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_1_CS_peca_grafica_cartao_visita (doc 1XB6pjPj2UhxXubvVKu59M1NVvr3DTZKCVyM2isRukfM, arte embutida)",
  },
  {
    cliente: "Dra. Aline Mello",
    contexto: "Portfólio impresso de ultrassonografia e medicina fetal · Ceres",
    espec: "Saúde da Mulher",
    servico: "Portfólio impresso",
    praca: "Ceres/GO",
    imagem: "/portfolio/marketing-medico-ultrassonografia-ceres-portfolio-impresso.webp",
    largura: 1200,
    altura: 805,
    alt: "Face externa do portfólio dobra-carteira da Dra. Aline Mello aberto, com a apresentação da ultrassonografista e as duas clínicas de Ceres",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_3_AM_peca_grafica_portfolio → Dropbox ns:3888366609//Portfólio impresso - Dra. Aline Mello.pdf (render da face externa)",
  },
  {
    cliente: "Gastrus Clínica",
    contexto: "Panfleto educativo sobre plicoma para clínica de gastroenterologia · Taguatinga",
    espec: "Gastroenterologia",
    servico: "Panfleto",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-gastroenterologia-brasilia-panfleto-plicoma.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup frente e verso do panfleto da Gastrus Clinic sobre plicoma, com a recepção da clínica em Taguatinga Norte no verso",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_7_GA_peca_grafica_panfleto (doc 1VaJd_D480FeyzEFFOFEJYWB9J5gMeuoTjciuVxU6_vc, arte embutida)",
  },
  {
    cliente: "Rodrigo Cruvinel – Cirurgião Plástico",
    contexto: "E-book sobre cirurgia plástica pós-gestacional · Brasília",
    espec: "Cirurgia Plástica",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cirurgia-plastica-brasilia-ebook-mommy-makeover.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup de celular com a capa do e-book do Dr. Rodrigo Cruvinel sobre Mommy Makeover, a cirurgia plástica pós-gestacional",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_16_RC_peca_grafica_ebook (doc 1b0xzaUqQLpr6icDWITZN9g25Vq18vPVzSZ2ZwPNNGhk, arte embutida)",
  },
  // ——— Rodada 16 (2026-08-20): o alvo virou CLIENTE, não página. As 4 abaixo são
  // casas que estavam com ZERO peça na parede — denominador medido: 298 nomes nas 4
  // listas do repo, 62 com prova viva antes desta leva. Achadas pela árvore por NOME
  // do Dropbox (_clientes_inativos) e extraídas do doc de sprint do Drive (§16.8.14-1).
  // Aprovadas pelo cliente peça a peça antes de entrar; 1 peça por cliente (decisão dele).
  {
    cliente: "Clínica Sponte & Bedenken – Psiquiatria e Psicologia",
    contexto: "Portfólio impresso de clínica de psiquiatria e psicologia · São Paulo",
    espec: "Psiquiatria",
    servico: "Portfólio impresso",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-clinica-psiquiatria-sao-paulo-portfolio-impresso.webp",
    largura: 1200,
    altura: 960,
    alt: "Mockup do portfólio impresso em tríptico da Clínica Sponte & Bedenken, aberto, com a lista de especialidades de psiquiatria e psicologia",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_8_SB_peca_grafica_portfolio (doc 19IjpOS_Cd-bgSciXa0C3C7Bv1E_eCOnm57NnRGa8bRI, arte embutida); indice: Dropbox _clientes_inativos/Clinica Nikolas Heine/2022/SB",
  },
  {
    cliente: "Dr. Osei Akuamoa Júnior – Urologia e Andrologia",
    contexto: "Folder impresso sobre urologia minimamente invasiva · Brasília",
    espec: "Urologia",
    servico: "Folder impresso",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-folder-urologia-para-todos.webp",
    largura: 1200,
    altura: 840,
    alt: "Mockup do folder impresso do Dr. Osei Akuamoa Júnior sobre urologia, aberto sobre uma mesa",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_4_OJ_dados_sensiveis_u0 (doc 1ITdc0GQP2gqYpYIvAssnrc0WthVbPvChGw5B0JQ6o_o, arte embutida); indice: Dropbox _clientes_inativos/Osei Akuamoa/2023/OJ",
  },
  {
    cliente: "Dr. Heder Murari Borba",
    contexto: "Portfólio virtual de urologista com expertise em transplante renal · Brasília",
    espec: "Urologia",
    servico: "Portfólio virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-brasilia-portfolio-virtual-transplante.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de celular nas mãos com o portfólio virtual do Dr. Heder Murari Borba, urologia",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_15_HM_peca_grafica_portfolio (doc 1cZOlDxPrUfBrOwZCq1jfJDGmdZwycKfBhiDDmIcbAbs, arte embutida); indice: Dropbox _clientes_inativos/Heder Murari Borba",
  },
  {
    cliente: "Dr. Pedro Tolentino – Cirurgia de Cabeça e Pescoço",
    contexto: "E-book sobre câncer de tireoide · Brasília",
    espec: "Cirurgia de Cabeça e Pescoço",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-cabeca-pescoco-brasilia-ebook-cancer-tireoide.webp",
    largura: 1200,
    altura: 840,
    alt: "Mockup de celular com a capa do e-book do Dr. Pedro Tolentino sobre câncer de tireoide",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_12_PL_peca_grafica_ebook (doc 1GdKH1ahvdG5_z3P_umys83cSneJFqrQSxBBPesyBzcc, arte embutida); indice: Dropbox _clientes_inativos/Pedro Tolentino/2024/PL",
  },
  // ── Rodada 17 (2026-08-20) — peça de SITE composta do site VIVO do cliente ───────
  // Fonte nova, aberta no §16.8.16-9: os ~15 projetos de SITE DE CLIENTE da conta
  // Vercel da agência. A peça NÃO é print cru: é o mesmo template de apresentação das
  // 8 peças `-site` que já estavam na parede (geometria medida em pixel na peça da
  // Policlínica Corrente), com o fundo na cor de marca lida do CSS do PRÓPRIO cliente.
  // O site foi buildado do repo do cliente no MESMO commit que o Vercel serve em
  // produção — no Eduardo Medeiros e na Elielma os hashes dos assets batem byte a
  // byte com o HTML de produção. Atribuição pela ARTE (§34): quem nomeia é o
  // <title>/<h1> do site, não o slug do projeto.
  {
    cliente: "Dr. Eduardo Medeiros",
    contexto: "Site para ortopedia e cirurgia do quadril · Mossoró",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Mossoró/RN",
    imagem: "/portfolio/marketing-medico-ortopedia-mossoro-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Eduardo Medeiros, ortopedista especialista em quadril em Mossoró",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto em-dr-eduardo-medeiros (www.dreduardoclrm.com.br), deploy de produção dpl_6XXdgAUkwnXNDyZsToKaB3YFDqGa = githubCommitSha f4a4ac4; repo agenciarizzo/EM---Dr.-Eduardo-Medeiros. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dr. Francisco José de Carvalho",
    contexto: "Site para ortopedia e cirurgia do joelho · Vitória",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Vitória/ES",
    imagem: "/portfolio/marketing-medico-ortopedia-vitoria-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Francisco José de Carvalho, ortopedista e cirurgião de joelho em Vitória",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto fc-dr-francisco-carvalho (www.drfranciscocarvalho.com), deploy de produção dpl_GsDpb8NNZMCXxSnsG3c6LAW7aW6Z; repo agenciarizzo/FC---Dr.-Francisco-Carvalho, commit b3ff7fd. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Hospital de Olhos Sobradinho",
    contexto: "Site para hospital de olhos · Sobradinho, Brasília",
    espec: "Oftalmologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-oftalmologia-sobradinho-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Hospital de Olhos Sobradinho, oftalmologia no DF",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto hos-sobradinho (www.hosobradinho.com.br), deploy de produção dpl_J4iPqTdLHUytJsJ1Eo8Kxh77HKWP; repo agenciarizzo/HOS-Sobradinho, commit 3fd49e0. O <title> do site assina \"Hospital de Olhos Salute Sobradinho (HOS)\" — confirma o rebrand do §15.1 que o clientes.ts já declara no `oraculo`. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Angiomedi – Centro Integrado de Angiologia",
    contexto: "Site para angiologia e tratamento de varizes · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-angiologia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Angiomedi, angiologia e tratamento de varizes na Asa Sul em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto angiomedi (www.angiomedi.com.br), deploy de produção dpl_45QE4NSDuzYt7cgKECo46aQJjZHG; repo agenciarizzo/Angiomedi, commit 9ddc8d0. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dra. Elielma Almeida",
    contexto: "Site para saúde da mulher e reprodução humana · Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-reproducao-humana-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Elielma Almeida, saúde da mulher e reprodução humana em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto el-elielma-almeida-ferreira-de-morais, deploy de produção dpl_1eDue52svVap1CTBVNccGxev6Ehe; repo agenciarizzo/EL---Elielma-Almeida-Ferreira-de-Morais, commit 884e387. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "InMed – Instituto de Medicina e Diagnóstico",
    contexto: "Site para clínica médica com 20 especialidades e exames · Recanto das Emas",
    espec: "Clínica Médica",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-medica-recanto-das-emas-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do inmed, clínica médica no Recanto das Emas em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto inmed (www.inmedonline.com.br), deploy de produção dpl_DQZDnP7Zshfny5HbAExYJ7GZoAeY; repo agenciarizzo/inmed, commit ab60a7b. Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura. Capturada com o relógio em 02/11/2026 (build e navegador): a camada do Outubro Rosa liga e desliga pela data, e a peça mostra a home de todo dia",
  },
  // Rodada 18 — fecha o instrumento Vercel (§16.8.17-10): os 3 projetos que faltavam
  // dos 15, no mesmo template medido da rodada 17 (clone no commit do deploy de
  // produção, buildado e servido em 127.0.0.1; cores do CSS do próprio cliente).
  // As 4 peças (3 sites + 1 folder do Drive) aprovadas pelo cliente nesta sessão.
  {
    cliente: "Dra. Larissa Fouad",
    contexto: "Site para oftalmologia e retina · Belo Horizonte",
    espec: "Oftalmologia",
    servico: "Site",
    praca: "Belo Horizonte/MG",
    imagem: "/portfolio/marketing-medico-oftalmologia-belo-horizonte-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Larissa Fouad, oftalmologista e especialista em retina em Belo Horizonte",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto li-dra-larissa (www.dralarissafouad.com.br), deploy de produção dpl_DJZnEim8cc9ux9nnAqWC1xQzqbeh = githubCommitSha db8e0ce; repo agenciarizzo/LI---Dra.-larissa (o HTML de produção referencia site.css?v=f0127456 e site.js?v=28d1c7d3, os mesmos hashes do clone). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dra. Marina Gressler",
    contexto: "Site para urologia e cirurgia robótica · Porto Alegre",
    espec: "Urologia",
    servico: "Site",
    praca: "Porto Alegre/RS",
    imagem: "/portfolio/marketing-medico-urologia-porto-alegre-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Marina Gressler, urologista especialista em cirurgia robótica em Porto Alegre",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto mg, deploy de produção dpl_D3DZqUWKhUxJFfCv2fuB1Ji6DnJ1 = githubCommitSha cab83e7; repo agenciarizzo/MG. O domínio dramarinagressleruro.com, que na rodada 18 era servido por host Google, hoje é servido pela Vercel com este build (index-HSo0GAv7.js e index-k7EGVVyl.css batem, conferido em 2026-10-04). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "UroClínica Rio",
    contexto: "Site para clínica de urologia e cirurgia robótica · Rio de Janeiro",
    espec: "Urologia",
    servico: "Site",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-clinica-urologia-rio-de-janeiro-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da UroClínica Rio, urologia e cirurgia robótica na Barra da Tijuca e em Bonsucesso",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto uroclinicario (uroclinicario.com.br), deploy de produção dpl_DavJutnkoWDg9WyefJcJXEQr4q8L = githubCommitSha 9ba077b; repo agenciarizzo/uroclinicario (público). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Centro Digestivo de Brasília",
    contexto: "Folder educativo de exames de endoscopia e colonoscopia · Brasília",
    espec: "Gastroenterologia",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-endoscopia-brasilia-folder-exames.webp",
    largura: 1200,
    altura: 1799,
    alt: "Mockup de folder impresso aberto sobre exames de endoscopia e colonoscopia, prevenção do câncer gástrico e colorretal",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_13_CC_peca_grafica_folder_exames_u0 (export docx, imagem embutida); índice Dropbox /Clientes/_clientes_inativos/Centro Digestivo de Brasília/2024/CC/. A arte interna não assina — atribuição confirmada pelo cliente na aprovação da rodada 18",
  },
  // Rodada 19 (2026-08-20) — o Drive minerado na faixa útil (~1–7MB) contra os 198
  // do ZERO; as 7 peças aprovadas pelo cliente uma a uma nesta sessão.
  {
    cliente: "Clínica Dimas Dutra",
    contexto: "Portfólio digital de ortodontia e odontopediatria · Brasília",
    espec: "Odontologia",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-odontologia-brasilia-portfolio-digital.webp",
    largura: 993,
    altura: 595,
    alt: "Mockup de tablet e páginas internas do portfólio digital da Clínica Dimas Dutra, ortodontia e odontopediatria em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_16_ΛΠ_peca_grafica_portfolio_dimas_dutra_u0 (export PDF, imagem embutida). O lockup do tablet assina Clínica Dimas Dutra · Ortodontia e Odontopediatria. Aprovada pelo cliente na rodada 19 ciente de que estreia o grupo Odontologia na parede",
  },
  {
    cliente: "Clínica Janice Lamas Radiologia",
    contexto: "Folder educativo de mamografia e câncer de mama · radiologia em Brasília",
    espec: "Diagnóstico por Imagem",
    servico: "Folder educativo",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-radiologia-brasilia-folder-cancer-de-mama.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup do folder tríptico sobre câncer de mama e mamografia da Clínica Janice Lamas Radiologia, capa e miolo abertos",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_13_JN_peca_grafica_folder_outubro_rosa_u0 (export PDF, imagem embutida 2048px). A arte assina o logo Clínica Janice Lamas · Radiologia na capa. Aprovada pelo cliente na rodada 19 (página + parede)",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Folder de cirurgia segura · protocolo OMS explicado ao paciente",
    espec: "Hospital",
    servico: "Folder",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-folder-cirurgia-segura.webp",
    largura: 1200,
    altura: 795,
    alt: "Mockup do folder tríptico Cirurgia Segura do Daher Hospital Lago Sul, capa com cirurgião paramentado e miolo aberto",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_5_HD_peca_grafica_folder_u0 (export PDF, imagem embutida 2048px). A sigla HD orienta e a ARTE atribui (§34): o logo da capa assina daher hospital lago sul. Aprovada pelo cliente na rodada 19 — e ele confirmou na aprovação que Hospital Daher e Daher Hospital Lago Sul são a MESMA casa (rebrand)",
  },
  {
    cliente: "Clínica Donna",
    contexto: "Cartão pré-natal de acompanhamento da gestação · Paracatu",
    espec: "Saúde da Mulher",
    servico: "Cartão pré-natal",
    praca: "Paracatu/MG",
    imagem: "/portfolio/marketing-clinica-ginecologia-paracatu-cartao-pre-natal.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup do cartão pré-natal em quatro dobras da Clínica Donna, capa escura com o logo e miolo de acompanhamento",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_5_DN_peca_grafica_panfleto_pre_natal_u0 (export PDF, imagem embutida 2048px). A arte assina DONNA na capa. Aprovada pelo cliente na rodada 19 com o caveat declarado (o miolo é formulário de acompanhamento)",
  },
  {
    cliente: "Dr. Rodolpho Lemes",
    contexto: "Outdoor de ortopedia · ombro e cotovelo em Uruaçu",
    espec: "Ortopedia e Traumatologia",
    servico: "Outdoor",
    praca: "Uruaçu/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-uruacu-goias-outdoor.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de outdoor do Dr. Rodolpho Lemes de Oliveira, ortopedista de ombro e cotovelo em Uruaçu, com CRM e RQE na arte",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_7_RL_peca_grafica_outdoor_u0 (export PDF, imagem embutida 2048px). A arte assina Dr Rodolpho Lemes de Oliveira, CRM 21.308 · RQE 13.909, e cita o Hospital Edmundo Fernandes como local de atendimento. Aprovada pelo cliente na rodada 19",
  },
  {
    cliente: "Visual Med Imperatriz",
    contexto: "Folder de especialidades do centro médico integrado · Imperatriz",
    espec: "Clínica Médica",
    servico: "Folder",
    praca: "Imperatriz/MA",
    imagem: "/portfolio/marketing-clinica-medica-imperatriz-folder-especialidades.webp",
    largura: 1200,
    altura: 795,
    alt: "Mockup do folder tríptico da Visual Med, centro médico integrado com oftalmologia e ginecologia e obstetrícia em Imperatriz",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_6_VM_peca_grafica_portfolio (export PDF, imagem embutida 2048px). A arte assina Visual Med · Centro Médico Integrado e lista Oftalmologia E Ginecologia/Obstetrícia — caso §16.8.11-7: o cliente decidiu Clínica Médica na aprovação da rodada 19",
  },
  {
    cliente: "UROS",
    contexto: "Folder da nova unidade de urologia em Taguatinga · robótica e oncologia",
    espec: "Urologia",
    servico: "Folder",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-urologia-brasilia-folder-nova-unidade.webp",
    largura: 1200,
    altura: 795,
    alt: "Mockup do folder tríptico da UROS sobre a nova unidade em Taguatinga, capa e miolo abertos sobre mármore",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_7_UR_peca_grafica_folder (export PDF, imagem embutida 2048px). A arte assina o logo UROS (§34 — em 2022 a sigla UR era a UROS; no cadastro atual UR é a UroClínica Rio: sigla troca de dono, a arte decide). Aprovada pelo cliente na rodada 19",
  },
  // Rodada 20 (2026-08-20) — as sondas do corpus doc a doc, com a arte decidindo
  // (§34); as 12 peças aprovadas pelo cliente em bloco nesta sessão, com os 3 grupos
  // novos (Laboratório · Infectologia · Home Care) e a versão digital do Edmundo
  // Fernandes escolhidos na aprovação.
  {
    cliente: "Dra. Marcela De Caroli",
    contexto: "Panfleto de cirurgia vascular e endovascular · São Paulo",
    espec: "Angiologia e Vascular",
    servico: "Panfleto",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-cirurgia-vascular-sao-paulo-panfleto.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup do panfleto frente e verso da Dra. Marcela De Caroli, cirurgia vascular e endovascular em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_10_ML_peca_grafica_panfleto (export PDF, imagem embutida 2048px). A sigla ML mentiu (hipótese Mulier) e a ARTE atribui (§34): o monograma MC assina Dra. Marcela De Caroli · Cirurgia Vascular & Endovascular, CRM-SP no verso. Aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Clínica IOT",
    contexto: "Folder institucional de ortopedia e traumatologia · Asa Norte, Brasília",
    espec: "Ortopedia e Traumatologia",
    servico: "Folder",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-ortopedia-brasilia-folder-institucional.webp",
    largura: 1080,
    altura: 1080,
    alt: "Mockup do folder tríptico da Clínica IOT, ortopedia e traumatologia em Brasília, capa e miolo abertos",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_4_IT_peca_grafica_portfolio (export PDF, imagem embutida 1080px). A sigla IT mentiu (hipótese Iturama) e a ARTE atribui (§34): o lockup da capa assina CLÍNICA IOT · Ortopedia e Traumatologia em Brasília. Aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Dr. Murilo Almeida",
    contexto: "Folder de cirurgia de prótese de quadril · ortopedia em Goiânia",
    espec: "Ortopedia e Traumatologia",
    servico: "Folder",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-ortopedia-goiania-folder-protese-quadril.webp",
    largura: 1200,
    altura: 840,
    alt: "Mockup do folder Cirurgia de Prótese de Quadril do Dr. Murilo Almeida, cirurgia do quadril",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_15_MA_peca_grafica_folder (export PDF, imagem embutida 2000px). A sigla MA mentiu (hipótese Maysa) e a ARTE atribui (§34): a capa assina Dr. Murilo Almeida · Cirurgia do Quadril; praça Goiânia pela carteira. Aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Salus Ortopedia",
    contexto: "E-book de doenças ortopédicas e tratamentos · Brasília",
    espec: "Ortopedia e Traumatologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-ortopedia-brasilia-ebook-doencas-ortopedicas.webp",
    largura: 1200,
    altura: 761,
    alt: "Mockup de dois celulares com o e-book de doenças ortopédicas da Salus Ortopedia, capa e página interna",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_1_SL_peca_grafica_ebook_u0 (export PDF, imagem embutida 2048px). A ARTE atribui (§34): o topo do e-book assina o logo Salus · Ortopedia. Aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Hospital Edmundo Fernandes",
    contexto: "Portfólio digital do hospital geral de Uruaçu · Goiás",
    espec: "Hospital",
    servico: "Portfólio digital",
    praca: "Uruaçu/GO",
    imagem: "/portfolio/marketing-hospital-uruacu-goias-portfolio-digital.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio digital do Hospital Edmundo Fernandes, hospital geral em Uruaçu, Goiás",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_3_HE_peca_grafica_folder (export PDF, imagem embutida 2048px). Hipótese HE confirmada pela ARTE (§34): a peça assina HOSPITAL EDMUNDO FERNANDES · Tecnologia a serviço da vida, Uruaçu (GO). O cliente escolheu na aprovação da rodada 20 a versão DIGITAL — o lockup do folder impresso do mesmo doc carrega o typo EDUMUNDO",
  },
  {
    cliente: "MB Home Care – Assistência Médica Domiciliar",
    contexto: "Panfleto de assistência médica domiciliar · home care em Brasília",
    espec: "Home Care",
    servico: "Panfleto",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-home-care-brasilia-panfleto.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup do panfleto frente e verso da MB Home Care, assistência médica domiciliar em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_12_MB_peca_grafica_panfleto_u0 (export PDF, imagem embutida 2048px). Hipótese MB confirmada pela ARTE (§34): o lockup assina MB HOME CARE · Assistência Médica Domiciliar, Guará-DF. Aprovada pelo cliente na rodada 20, estreando o grupo Home Care",
  },
  {
    cliente: "Dr. Tárik Jabour – Psiquiatra",
    contexto: "E-book sobre transtornos de humor · psiquiatria em Juiz de Fora",
    espec: "Psiquiatria",
    servico: "E-book",
    praca: "Juiz de Fora/MG",
    imagem: "/portfolio/marketing-medico-psiquiatria-juiz-de-fora-ebook-transtornos-humor.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de celular com o e-book Transtornos de Humor do Dr. Tárik Jabour, psiquiatra em Juiz de Fora",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_14_TJ_peca_grafica_ebook (export PDF, imagem embutida 1500px). Hipótese TJ confirmada pela ARTE (§34): o rodapé da capa assina DR. TÁRIK JABOUR · Médico Psiquiatra. 2ª peça do grupo Psiquiatria. Aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Dr. Manoel Ribeiro Jr",
    contexto: "E-book sobre uveítes · oftalmologia em Brasília",
    espec: "Oftalmologia",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-uveites.webp",
    largura: 1200,
    altura: 1306,
    alt: "Mockup de tablet e celular com o e-book sobre uveítes do Dr. Manoel Ribeiro Jr, oftalmologista em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_6_MR_peca_grafica_ebook (export PDF, imagem embutida 2048px). A capa carrega só o monograma C de íris; quem assina é a arte de divulgação do MESMO doc — Dr.Manoel Ribeiro Jr. (§34.4: a pasta herda). Aprovada pelo cliente na rodada 20 ciente do caveat",
  },
  {
    cliente: "Dra. Mirian Helena Hoeschl Abreu",
    contexto: "Folder de histeroscopia diagnóstica e cirúrgica · ginecologia em Brasília",
    espec: "Saúde da Mulher",
    servico: "Folder",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-folder-histeroscopia.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup do folder sobre histeroscopia da Dra. Mirian Hoeschl, ginecologista em Brasília, miolo aberto nas mãos",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_15_MH_peca_grafica_folder_histeroscopia_u0 (export PDF, imagem embutida 2048px). O miolo visível não carrega lockup; o RT impresso na arte assina Dra. Mirian Hoeschl - Ginecologia | CRM-DF 8899 (§34.4). Nome na grafia da carteira. Aprovada pelo cliente na rodada 20 ciente do caveat",
  },
  {
    cliente: "Bem Estar",
    contexto: "Cartaz de exames laboratoriais · laboratório de análises clínicas em Mineiros",
    espec: "Laboratório",
    servico: "Cartaz",
    praca: "Mineiros/GO",
    imagem: "/portfolio/marketing-laboratorio-mineiros-goias-cartaz-exames.webp",
    largura: 1200,
    altura: 1252,
    alt: "Mockup de dois cartazes do Bem Estar Laboratório sobre exames de análises clínicas em Mineiros, Goiás",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_2_BE_peca_grafica_cartaz_a3_EXTRA (export PDF, imagem embutida 1963px). A ARTE atribui (§34): assina BEM ESTAR LABORATÓRIO, e o DDD 64 da peça casa com Mineiros/GO da carteira. Aprovada pelo cliente na rodada 20, estreando o grupo Laboratório",
  },
  {
    cliente: "Dra. Nilse Querino – Infectologista",
    contexto: "Portfólio impresso de infectologia · Salvador",
    espec: "Infectologia",
    servico: "Portfólio impresso",
    praca: "Salvador/BA",
    imagem: "/portfolio/marketing-medico-infectologia-salvador-portfolio-impresso.webp",
    largura: 1200,
    altura: 795,
    alt: "Mockup do portfólio tríptico da Dra. Nilse Querino, infectologista, capa com monograma e miolo aberto",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_8_NQ_peca_grafica_portfolio (export PDF, mockups jpeg embutidos 2000px — doc de 0,34MB com arte, precedente dimas). A capa assina DRA. NILSE QUERINO · INFECTOLOGISTA (§34). Aprovada pelo cliente na rodada 20, estreando o grupo Infectologia",
  },
  {
    cliente: "Cardio Mulher",
    contexto: "Portfólio digital de cardiologia materno-fetal · mulheres e gestantes em Brasília",
    espec: "Cardiologia",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-cardiologia-brasilia-portfolio-digital.webp",
    largura: 1200,
    altura: 800,
    alt: "Mockup de celular com o portfólio digital da Cardio Mulher, saúde cardiovascular de mulheres e gestantes em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_1_CM_peca_grafica_portfolio (2024-25, export PDF, imagem embutida 2048px). A ARTE atribui (§34): o lockup assina CARDIO MULHER · Cardiologia Materno-Fetal. Casa fora das 4 listas (LIMBO §16.8.18-1) — entra pela carteira-viva, aprovada pelo cliente na rodada 20",
  },
  {
    cliente: "Otorrino Center",
    contexto: "Cartão virtual de otorrinolaringologista · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Cartão virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-cartao-virtual.webp",
    largura: 1200,
    altura: 982,
    alt: "Mockup de celular com o cartão virtual da Dra. Danielle Ramos Videira, otorrinolaringologista do Otorrino Center, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_17_OC_peca_grafica_cartao_virtual (export PDF, 4 cartões embutidos 677×2048 cada, cru — sem mockup). A ARTE atribui (§34): assina OTORRINO CENTER, Asa Norte, Brasília. Cartão 1 (Dra. Danielle Ramos Videira) de 4; mockup de celular composto nesta rodada (moldura flat, sem foto de mão) a partir da arte longa, aprovado pelo cliente na rodada 21. Otorrino Center aprovado pra compor mockup na rodada 20",
  },
  {
    cliente: "Sinapse Neurologia",
    contexto: "Portfólio digital de neurologia e neurocirurgia · Brasília",
    espec: "Neurocirurgia",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-neurologia-brasilia-portfolio-digital.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio digital da Sinapse Neurologia, clínica de neurologia, neurocirurgia, medicina do sono e psiquiatria em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_16_SN_peca_grafica_portfolio_u0 (export PDF, mockup de celular já pronto embutido 2048px). A ARTE atribui (§34): assina SINAPSE neurologia. Espec Neurocirurgia por decisão do cliente na rodada 21 (grupo já existente na parede)",
  },
  {
    cliente: "Dr. Pedro Rosa – Ginecologia e Obstetrícia, Histeroscopia e Reprodução Humana",
    contexto: "Portfólio digital de ginecologia e obstetrícia · Brasília",
    espec: "Saúde da Mulher",
    servico: "Portfólio digital",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-ginecologia-brasilia-portfolio-digital.webp",
    largura: 1200,
    altura: 900,
    alt: "Mockup de celular com o portfólio digital do Dr. Pedro Rosa, ginecologia e obstetrícia, histeroscopia e reprodução humana em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_7_PR_peca_grafica_portfolio (export PDF, mockup de celular já pronto embutido 2048px). A ARTE atribui (§34): assina DR. PEDRO ROSA · Ginecologia & Obstetrícia · Histeroscopia e Reprodução Humana",
  },
  {
    cliente: "Dr. Rodrigo Petros – Ortopedista e Traumatologista, Ombro e Cotovelo",
    contexto: "Portfólio digital de ortopedia, ombro e cotovelo · Rio de Janeiro",
    espec: "Ortopedia e Traumatologia",
    servico: "Portfólio digital",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-ortopedia-rio-de-janeiro-portfolio-digital.webp",
    largura: 1200,
    altura: 1200,
    alt: "Mockup de celular com o portfólio digital do Dr. Rodrigo Petros, ortopedista especializado em ombro e cotovelo, no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_6_RP_peca_grafica_portfolio (export PDF, mockup de celular já pronto embutido 2048px). A ARTE atribui (§34): assina Dr. Rodrigo Petros, ombro e cotovelo, com o Cristo Redentor ao fundo",
  },
  {
    cliente: "Dr. Carlos Magno",
    contexto: "Portfólio digital de cirurgia do aparelho digestivo · Uruaçu",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Portfólio digital",
    praca: "Uruaçu/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-digestiva-uruacu-portfolio-digital.webp",
    largura: 1200,
    altura: 801,
    alt: "Mockup de celular com o portfólio digital do Dr. Carlos Magno, cirurgião do aparelho digestivo, em Uruaçu",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_3_MG_peca_grafica_portfolio (export PDF, mockup de celular já pronto embutido 2048px). A ARTE atribui (§34): assina DR. CARLOS MAGNO · Seu cirurgião do aparelho digestivo",
  },
  {
    cliente: "Dr. Davi Heckmann",
    contexto: "E-book sobre tratamentos para doenças vasculares · Brasília",
    espec: "Angiologia e Vascular",
    servico: "E-book",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-vascular-brasilia-ebook.webp",
    largura: 1200,
    altura: 700,
    alt: "Mockup de e-book do Dr. Davi Heckmann sobre tratamentos para doenças vasculares, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_16_DH_peca_grafica_portfolio_u0 (export PDF, capa de e-book já pronta embutida 2048px). A ARTE atribui (§34): assina Dr. Davi Heckmann · Angiorradiologia, Cirurgia Vascular e Endovascular",
  },
  // Rodada 22 (2026-08-24) — Otorrino Center: card 3 do doc que já deu o card 1 (r21).
  {
    cliente: "Dr. Silvio Holenbach – Otorrinolaringologista",
    contexto: "Cartão virtual de otorrinolaringologista · Brasília",
    espec: "Otorrinolaringologia",
    servico: "Cartão virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-brasilia-cartao-virtual-silvio-holenbach.webp",
    largura: 1200,
    altura: 981,
    alt: "Mockup de celular com o cartão virtual do Dr. Silvio Holenbach, otorrinolaringologista do Otorrino Center, em Brasília",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_17_OC_peca_grafica_cartao_virtual (mesmo doc do cartão 1 da Dra. Danielle Ramos Videira, r21). A ARTE atribui (§34): cartão 3 de 4, assina DR. SILVIO DELMAR HOLENBACH JUNIOR · Otorrinolaringologia · CRM-DF 10408 | RQE 6381 · Otorrino Center, Asa Norte, Brasília — mesma pessoa que \"Dr. Silvio Holenbach – Otorrinolaringologista\" já cadastrado (mesma cidade/especialidade, achado bônus da r21). Mockup de celular composto nesta rodada (moldura flat, sem foto de mão) a partir da arte longa, aprovado pelo cliente na rodada 22",
  },
  // Rodada 22 — as 6 casas que tinham export travado (session expired) na API do
  // Drive; destravadas com download manual do cliente pela interface do Docs.
  {
    cliente: "Clínica Appia",
    contexto: "Portfólio digital para clínica de dermatologia e cirurgia plástica · Rio de Janeiro",
    espec: "Dermatologia",
    servico: "Portfólio digital",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-dermatologia-rio-de-janeiro-portfolio-digital.webp",
    largura: 611,
    altura: 517,
    alt: "Mockup de celular com o portfólio digital da Clínica Appia, dermatologia e cirurgia plástica na Barra da Tijuca, Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_8_PP_peca_grafica_portfolio (export via API travado — session expired mesmo em cópia nova do doc; arte obtida por download manual do cliente pela interface do Docs). A ARTE atribui (§34): assina Clínica Appia, dermatologistas Dra. Ana Pia Gomes Coelho, Dra. Juliana Esporcatte e Dra. Daniella Esporcatte, Barra da Tijuca, Rio de Janeiro",
  },
  {
    cliente: "Clínica Appia",
    contexto: "Folder trifold impresso para clínica de dermatologia e cirurgia plástica · Rio de Janeiro",
    espec: "Dermatologia",
    servico: "Folder institucional",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-dermatologia-rio-de-janeiro-folder-institucional.webp",
    largura: 707,
    altura: 506,
    alt: "Folder trifold impresso da Clínica Appia, com o corpo clínico de dermatologia e cirurgia plástica, no Rio de Janeiro",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_8_PP_peca_grafica_portfolio (mesmo doc do portfólio digital acima; export via API travado — arte obtida por download manual do cliente)",
  },
  {
    cliente: "Clínica CAPELLI Bauru – Transplante Capilar",
    contexto: "Portfólio impresso para clínica de tricologia e cirurgia capilar · Bauru",
    espec: "Dermatologia",
    servico: "Portfólio impresso",
    praca: "Bauru/SP",
    imagem: "/portfolio/marketing-medico-dermatologia-bauru-portfolio-impresso.webp",
    largura: 600,
    altura: 403,
    alt: "Portfólio impresso da Clínica Capelli Bauru, com o corpo clínico de tricologia e cirurgia capilar",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_6_LL_peca_grafica_portfolio_u0 (export via API travado — session expired; arte obtida por download manual do cliente). A ARTE atribui (§34): PDF nomeado \"Clínica Cappelli - Portfólio virtual\", assina Clínica Capelli, responsável técnico Dr. Rodrigo Redondo (CRM-SP 183765), Bauru/SP",
  },
  {
    cliente: "Dr. Valter Moura – Neurologia e Eletroencefalografia",
    contexto: "Folder trifold impresso sobre consultas em neurologia · Juazeiro do Norte",
    espec: "Neurologia",
    servico: "Folder institucional",
    praca: "Juazeiro do Norte/CE",
    imagem: "/portfolio/marketing-medico-neurologia-juazeiro-do-norte-folder-institucional.webp",
    largura: 584,
    altura: 559,
    alt: "Folder trifold impresso do Dr. Valter Moura sobre consultas em neurologia, em Juazeiro do Norte",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_11_VR_peca_grafica_portfolio (export via API travado — session expired; arte obtida por download manual do cliente). A ARTE atribui (§34): assina Consultas em Neurologia · Dr. Valter Moura",
  },
  {
    cliente: "Dr. Ramon Teles – Otorrinolaringologia e Cirurgia Craniomaxilofacial",
    contexto: "Folder trifold impresso sobre otorrinolaringologia e cirurgia crânio-maxilo-facial · Crato",
    espec: "Otorrinolaringologia",
    servico: "Folder institucional",
    praca: "Crato/CE",
    imagem: "/portfolio/marketing-medico-otorrinolaringologia-crato-folder-institucional.webp",
    largura: 1077,
    altura: 621,
    alt: "Folder trifold impresso do Dr. Ramon Teles, otorrinolaringologista e cirurgião crânio-maxilo-facial, em Crato",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_11_FR_peca_grafica_portfolio (export via API travado — session expired mesmo em cópia nova do doc; arte obtida por download manual do cliente). A ARTE atribui (§34): assina Dr. Ramon Teles · Otorrinolaringologista e Cirurgião crânio-maxilo-facial",
  },
  {
    cliente: "Dr. Cláudio Costa Neto",
    contexto: "Folder trifold impresso sobre cirurgia ortopédica da coluna · Recife",
    espec: "Ortopedia e Traumatologia",
    servico: "Folder institucional",
    praca: "Recife/PE",
    imagem: "/portfolio/marketing-medico-ortopedia-recife-folder-institucional.webp",
    largura: 772,
    altura: 575,
    alt: "Folder trifold impresso do Dr. Cláudio Costa Neto, cirurgião ortopédico especialista em coluna, em Recife",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_15_NO_peca_grafica_portfolio (export via API travado — session expired; arte obtida por download manual do cliente). A ARTE atribui (§34): assina Dr. Cláudio Costa Neto, Real Hospital Português de Recife + Memorial Traumatologia e Ortopedia, membro SBOT e SBC. Casa LIMBO — ver content/carteira-viva.ts",
  },
  {
    cliente: "São José Gestão Ocupacional",
    contexto: "Folder institucional para clínica de saúde ocupacional · Parauapebas",
    espec: "Saúde Ocupacional",
    servico: "Folder institucional",
    praca: "Parauapebas/PA",
    imagem: "/portfolio/marketing-medico-saude-ocupacional-parauapebas-folder-institucional.webp",
    largura: 771,
    altura: 435,
    alt: "Folder institucional da São José Gestão Ocupacional, clínica de saúde ocupacional em Parauapebas",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_15_CM_peca_grafica_portfolio (export via API travado — session expired; arte obtida por download manual do cliente). A ARTE atribui (§34): assina SÃO JOSÉ · Gestão Ocupacional — mesma clínica de \"Climepa Medicina Ocupacional\" (carteira.ts) rebatizada, confirmado pelo cliente. Ver content/carteira-viva.ts",
  },
  // Rodada 23 (2026-08-25) — Ana Laura REABERTA: material em alta no Dropbox da
  // agência (10 painéis discretos, 2250×4000px cada), ao contrário do contact-sheet
  // 1310×871 que causou a remoção na v4.847.0. Painel 1/10 (capa) aprovado pelo
  // cliente entre 2 opções mostradas (capa × diferencial/credenciais).
  {
    cliente: "Ana Laura de Souza",
    contexto: "Portfólio digital para gerontologia · Goiânia",
    espec: "Gerontologia",
    servico: "Portfólio digital",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-gerontologia-goiania-portfolio-digital.webp",
    largura: 1200,
    altura: 1900,
    alt: "Mockup de celular com o portfólio digital de Ana Laura, gerontóloga e gestora em saúde, em Goiânia",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Dropbox da agência: Clientes/2025/LU/sprint_16_LU_peca_grafica_portfolio/insumos/ (10 painéis JPG discretos, 2250×4000px cada — achado de um tronco paralelo na r22, §16.8.22-11, verificado e baixado nesta rodada). A ARTE atribui (§34): capa assina ANA LAURA · GERONTÓLOGA & GESTORA EM SAÚDE. Painel 1/10 (mãos com paciente + logo + nome/título) aprovado pelo cliente entre 2 opções. Casa LIMBO já registrada — ver content/carteira-viva.ts",
  },
  // Rodada 23 (2026-08-25) — Dr. Luciano Onofre: casa nova (LIMBO), confirmada pelo
  // cliente na r21 ("tem logo e mais coisas, iniciou no fim do ano passado").
  // PDFs anexados pelo cliente no chat depois que a política de rede do ambiente
  // (proxy) foi liberada para *.dropboxusercontent.com — rota do Drive travava
  // (session expired) e o link do Dropbox achado na r22 seguia bloqueado até então.
  {
    cliente: "Dr. Luciano Onofre",
    contexto: "Portfólio digital para urologia pediátrica · São Paulo",
    espec: "Urologia",
    servico: "Portfólio digital",
    praca: "São Paulo/SP",
    imagem: "/portfolio/marketing-medico-urologia-pediatrica-sao-paulo-portfolio-digital.webp",
    largura: 1200,
    altura: 1900,
    alt: "Mockup de celular com o portfólio digital do Dr. Luciano Onofre, urologista pediátrico e especialista em hipospádia, em São Paulo",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Drive: sprint_7_LO_peca_grafica_portfolio (doc trava no export — session expired; PDFs anexados pelo cliente no chat: \"Portfólio Virtual - Dr. Luciano Onofre.pdf\", one-pager 1080×11076, hero recortado do topo). A ARTE atribui (§34): assina DR. LUCIANO ONOFRE · Urologista Pediátrico · Especialista em Hipospádia, CRM-SP 104.007 | RQE 36369. Casa LIMBO — ver content/carteira-viva.ts",
  },
  // Rodada 24 (2026-08-25) — Fila 3: sonda pelo NOME nos clientes ativos mais
  // recentes sem peça (sigla MO, contrato desde 2025-12-07). Par medido com "Dr.
  // Mohamad Omairi" de carteira.ts — ver content/carteira-viva.ts.
  {
    cliente: "Dr. Mohamad Walid Omairi",
    contexto: "Portfólio digital para cirurgia do aparelho digestivo e bariátrica · Foz do Iguaçu",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Portfólio digital",
    praca: "Foz do Iguaçu/PR",
    imagem: "/portfolio/marketing-medico-cirurgia-aparelho-digestivo-foz-do-iguacu-cartao-virtual.webp",
    largura: 1200,
    altura: 1899,
    alt: "Mockup de celular com o portfólio digital do Dr. Mohamad Walid Omairi, cirurgião do aparelho digestivo e bariátrica em Foz do Iguaçu",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Dropbox da agência: Clientes/2026/MO/sprint_2_MO_peca_grafica_cartao_virtual/apres/Cartão Virtual - Dr. Mohamad Walid Omairi.pdf (achado por sonda pelo NOME — Fila 3 da r24). Hero recortado do topo (header+fotos+bio, cortado em fim de parágrafo), one-pager 1080×6139pt original. A ARTE atribui (§34): assina DR. MOHAMAD WALID OMAIRI, CRM-PR 29116, RQE 17511 e 23951. Par medido com \"Dr. Mohamad Omairi\" (carteira.ts, Cirurgia Geral, Foz do Iguaçu/PR) — mesma casa, ver content/carteira-viva.ts",
  },
  // Rodada 24 (2026-08-25) — Fila 3: sonda pelo NOME nos clientes ativos mais
  // recentes sem peça (sigla BB, contrato desde 2025-12-05). Casa NOVA fora das 4
  // listas — ver content/carteira-viva.ts.
  {
    cliente: "Sousa Brunelli",
    contexto: "Cartão virtual de clínica de psiquiatria e saúde mental · Brasília",
    espec: "Psiquiatria",
    servico: "Cartão virtual",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-psiquiatria-brasilia-cartao-virtual.webp",
    largura: 1200,
    altura: 2133,
    alt: "Mockup de celular com o cartão virtual da Sousa Brunelli, clínica de psiquiatria e saúde mental em Brasília, com o Dr. Bruno Brunelli",
    cartas: ["clinicas-e-consultorios"],
    origem:
      "Dropbox da agência: Clientes/2025/BB/sprint_4_BB_peca_grafica_cartao_virtual/apres/Dr. Bruno Brunelli - Cartão Virtual.pdf (achado por sonda pelo NOME — Fila 3 da r24; ⚠️ o sprint_4_BB_peca_grafica_portfolio irmão é pitch de parceria pra médico associar-se à clínica, não portfólio de cliente — vetado, não confundir). A ARTE atribui (§34): logo assina SOUSA BRUNELLI · Qualidade de Vida & Saúde Mental; CRM-DF 24351 (Dr. Bruno Brunelli), Águas Claras, Brasília/DF. Casa NOVA — ver content/carteira-viva.ts",
  },
  // ── Rodada 25b (2026-09-18) — o FORMATO da peça de site muda: vertical 4:5 ─────────
  // Cliente: "essa versão horizontal não pega bem; talvez focar na home antes da dobra,
  // apenas, ou versão de celular pra colocar na vertical". As 15 peças de site da linha
  // Vercel foram recompostas em 1200×1500 (scripts/compor-peca-site.mjs, modo vertical):
  // a home ANTES DA DOBRA numa janela de navegador + o celular por cima com a home
  // mobile (iPhone 13, 390×844), fundo na cor de marca do próprio site. Mesmo arquivo,
  // mesma origem — só largura/altura e o alt mudam.
  // ── Rodada 25 (2026-09-18) — o portfólio de SITE passa a sair da Vercel ────────
  // Decisão do cliente: "quero que o portfólio de site seja a partir dos que estão na
  // Vercel, pois são os mais modernos e recentes". Mesmo instrumento das rodadas 17/18:
  // repo do cliente clonado e buildado local (os domínios não passam pela rede da
  // sessão), captura em 1440px, composição no template medido na peça da Angiomedi
  // (duas colunas da página + monitor, fundo na cor de marca lida do CSS do próprio
  // site — scripts/compor-peca-site.mjs). Atribuição pela ARTE (§34): quem nomeia é o
  // <title>/<h1>/logo do site; a praça vem do cadastro do RizzoOS quando a carteira
  // antiga diverge (Luciano Morais: a carteira.ts diz São Paulo/SP, o site e o cadastro
  // dizem São Lourenço/MG). Fora desta rodada, de propósito: fz, cn, bb e homero-ribeiro
  // — projetos Vercel SEM domínio do cliente (só *.vercel.app), ou seja, site ainda não
  // entregue no endereço final; entra quando publicar (§3.3, ausência honesta).
  {
    cliente: "ECOA Otorrinolaringologia",
    contexto: "Site para clínica de otorrinolaringologia e doenças do ouvido · Asa Norte, Brasília",
    espec: "Otorrinolaringologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-otorrinolaringologia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da ECOA Otorrinolaringologia, clínica de otorrino e doenças do ouvido na Asa Norte, Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto ecoa (www.ecoaotorrinolaringologia.com.br), deploy de produção dpl_EuKQrbXNCxZGBiZPuwRHcSSiDKZ4; repo agenciarizzo/ecoa, commit 21fadf9 (buildado do clone, vite). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura. Cliente no cadastro do RizzoOS como \"Ecoa Otorrino\" (carteira-viva.ts)",
  },
  {
    cliente: "Casa de Saúde de Remanso",
    contexto: "Site para hospital com consultas, exames e laboratório · Remanso, Bahia",
    espec: "Hospital",
    servico: "Site",
    praca: "Remanso/BA",
    imagem: "/portfolio/marketing-hospital-remanso-bahia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Casa de Saúde de Remanso, hospital com consultas, exames e laboratório em Remanso, Bahia",
    cartas: ["site-seo", "rede-hospitalar"],
    origem:
      "Vercel: projeto sr (www.csremanso.med.br), deploy de produção dpl_J1HD8fWLkwSNB2t15AWByjFHuvEt; repo agenciarizzo/SR, commit ed8ff46 (buildado do clone, vite). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dr. Carlos Portocarrero",
    contexto: "Site para reprodução assistida e endometriose · Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-reproducao-assistida-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Carlos Portocarrero, reprodução assistida e endometriose em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto cp-carlos-portocarrero (www.carlosportocarrero.com.br), deploy de produção dpl_DZqyNCQkg9XpQeNZxgdKxLUotboG; repo agenciarizzo/CP---Carlos-Portocarrero., commit fdecca3 (buildado do clone, vite). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura.",
  },
  {
    cliente: "Dr. Luciano Morais",
    contexto: "Site para cirurgia vascular, endovascular e hemodinâmica · São Lourenço, Minas Gerais",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "São Lourenço/MG",
    imagem: "/portfolio/marketing-medico-cirurgia-vascular-sao-lourenco-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Luciano Morais, cirurgião vascular e endovascular em São Lourenço, Minas Gerais",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto lm-dr-luciano-morais (www.drlucianomorais.com.br), deploy de produção dpl_Hy3NCHpfJKQG5vE79vbFKsjaHZhc; repo agenciarizzo/lm-dr-luciano-morais, commit 8fb6a1f (buildado do clone, next). Rodada 28 (2026-10-03): peça refeita do SHA de produção, com o celular preenchendo a moldura. Praça pelo cadastro do RizzoOS (São Lourenço/MG) — carteira.ts registra São Paulo/SP",
  },
  // ── Hospital Daher, 12 peças (2026-09-27) — rizzo-os →
  // docs/SITE_HANDOFF_HOSPITAIS_RIZZOOS_MAPA.md §4. Ex-cliente (2011→2023) entra pelo
  // nome real (regra 9); a grafia é a da carteira. Cada `contexto`/`alt` foi escrito
  // com a arte aberta (§34); onde a arte contradisse o plano, a arte venceu — o
  // `origem` diz onde. Três são reservas do §4.1 (SIPAT, agenda cultural e placas do
  // centro cirúrgico não têm arte em lugar nenhum).
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "TV interna para hospital · recepção, Brasília",
    espec: "Hospital",
    servico: "TV interna",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-tv-interna-recepcao.webp",
    largura: 1024,
    altura: 701,
    alt: "TV corporativa na parede da recepção do Daher Hospital Lago Sul, com o vídeo institucional em exibição e a legenda em uma estrutura completa",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/2021/AR/sprint_2_AR_atualizacao_site/mockups/Tv/Hospital Daher TV.png (568.753 B, mockup da própria agência pro site de 2021). A ARTE atribui (§34): o lockup na tela lê daher · Hospital Lago Sul",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "TV interna para centro de oncologia · Brasília",
    espec: "Oncologia",
    servico: "TV interna",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-tv-interna-oncologia.webp",
    largura: 1024,
    altura: 768,
    alt: "TV corporativa suspensa no teto da recepção do Centro de Oncologia e Terapia Infusional do Daher, com o vídeo institucional e a legenda garante um atendimento diferenciado",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/2021/AR/sprint_2_AR_atualizacao_site/mockups/Tv/Hospital Daher TV 1.png (1.424.156 B, mockup da própria agência pro site de 2021). A ARTE atribui (§34): o lockup na tela lê daher · Centro de Oncologia e Terapia Infusional — por isso espec Oncologia, e não Hospital como o plano previa",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "TV interna com campanha de saúde do homem · sala de infusão, Brasília",
    espec: "Hospital",
    servico: "TV interna",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-tv-interna-campanha-novembro-azul.webp",
    largura: 1200,
    altura: 818,
    alt: "Sala de infusão do Daher Hospital Lago Sul com poltronas azuis e duas TVs exibindo as telas da campanha Novembro Azul",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/2021/AR/sprint_2_AR_atualizacao_site/mockups/Tv/Hospital Daher TV 2.png (1.396.707 B, 1280×872 → 1200px; mockup da própria agência pro site de 2021). A ARTE atribui (§34): o logo daher assina as duas telas da campanha",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Google Ads para hospital · anúncio de busca, Brasília",
    espec: "Hospital",
    servico: "Anúncio",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-google-ads.webp",
    largura: 800,
    altura: 800,
    alt: "Mockup de notebook com o anúncio de busca do Google Ads para hospital Lago Sul, com o título Hospital Daher Lago Sul - Mais que um hospital",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/2021/AR/sprint_2_AR_atualizacao_site/mockups/Anúncio Google/anúncio_google_oncologia_hospital_daher.png (125.114 B). O NOME do arquivo diz oncologia, mas a ARTE mostra o anúncio institucional (hospitaldaher.com.br, Mais que um hospital) — espec Hospital pela arte (§34), não Oncologia como o plano previa pelo nome",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Totem para centro de oncologia · Fevereiro Verde, Brasília",
    espec: "Oncologia",
    servico: "Totem",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-totem-oncologia-fevereiro-verde.webp",
    largura: 800,
    altura: 800,
    alt: "Mockup de totem roll-up do Daher Centro de Oncologia para o Fevereiro Verde, sobre câncer de vesícula biliar, com laço verde e telefones de contato",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/2021/AR/sprint_2_AR_atualizacao_site/mockups/peças gráficas/Daher-Centro-de-Oncologia-Totém.jpg (41.956 B, mockup da própria agência pro site de 2021). A ARTE atribui (§34): o rodapé assina daher · Centro de Oncologia",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Wallpaper de campanha para colaboradores de hospital · Novembro Azul, Brasília",
    espec: "Hospital",
    servico: "Wallpaper",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-wallpaper-novembro-azul.webp",
    largura: 1200,
    altura: 675,
    alt: "Wallpaper do Novembro Azul do Daher Hospital Lago Sul, com laço azul, bigode e a frase sua saúde merece atenção e cuidado",
    cartas: ["rede-hospitalar"],
    origem:
      "Dropbox: /Agência Rizzo/Clientes/6144125f5a83-wallpaper-novembro-azul-hospital-daher.png (1.831.632 B, 1920×1080 → 1200px). A ARTE atribui (§34): o logo daher hospital lago sul no topo",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Boletim trimestral do RH para hospital · comunicação interna, Brasília",
    espec: "Hospital",
    servico: "Boletim",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-boletim-rh.webp",
    largura: 595,
    altura: 842,
    alt: "Primeira página do Boletim RH Daher do 4º trimestre de 2021, com as ações de outubro: Outubro Rosa e simulado de abandono no Centro de Imagem",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_17_HD(I)_peca_grafica_boletim_RH_4_trimestre (export zip do Google Doc, images/image2.png, 595×842 — a resolução embutida no doc; a pasta do sprint não existe mais no Dropbox). A ARTE atribui (§34): o rodapé assina daher hospital lago sul",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Cartaz de conquista para hospital · Selo de Segurança do Paciente, Brasília",
    espec: "Hospital",
    servico: "Cartaz",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-selo-seguranca-do-paciente.webp",
    largura: 596,
    altura: 842,
    alt: "Cartaz A4 do Hospital Daher anunciando a conquista do Selo de Segurança do Paciente 2023 da Epimed e do IBSP",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_11_HD(I)_peca_grafica_selo_seguranca_paciente_u0 (export zip do Google Doc, images/image1.png — a peça A4 da dupla A4 + WhatsApp; 596×842, resolução embutida no doc). A ARTE atribui (§34): o rodapé assina daher hospital lago sul. Serviço Cartaz pela arte (é um comunicado A4), não Identidade como o plano previa",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Folder de pesquisa de satisfação para hemodinâmica · Brasília",
    espec: "Cardiologia",
    servico: "Folder",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-folder-hemodinamica.webp",
    largura: 1200,
    altura: 795,
    alt: "Mockup do folder tríptico Pesquisa de Satisfação da Hemodinâmica do Daher Hospital Lago Sul, capa com a equipe e miolo com o questionário",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_13_HD_peca_grafica_folder_hemodinamica (export zip do Google Doc, images/image2.png, 1999×1325 → 1200px). A ARTE atribui (§34): a capa assina daher hospital lago sul",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Redes sociais para hospital · campanha de medicina hiperbárica, Brasília",
    espec: "Hospital",
    servico: "Redes sociais",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-redes-sociais-medicina-hiperbarica.webp",
    largura: 1200,
    altura: 516,
    alt: "Composição com três cartões do carrossel de Instagram sobre oxigenoterapia hiperbárica do Daher Hospital Lago Sul: capa, cicatrização de feridas e infecções ósseas",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_12_HD_campanha_hiperbarica_u0 (export zip do Google Doc; cartões image5/image6/image8, 1600×1999 cada, compostos lado a lado sobre fundo papel — precedente da composição da S2 Médica). Reserva §4.1 no lugar do cronograma da SIPAT, cujo doc não traz arte. A ARTE atribui (§34): cada cartão assina daher hospital lago sul",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Anúncio de revista para hospital · página inteira, Brasília",
    espec: "Hospital",
    servico: "Anúncio",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-anuncio-revista.webp",
    largura: 1200,
    altura: 776,
    alt: "Composição com as duas versões do anúncio de página inteira do Daher Hospital Lago Sul, mais que um hospital, um centro de hospitalidade, com fotos das instalações e os selos ONA e ISO",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_13_HD_peca_grafica_anuncio_revista_u0 (export zip do Google Doc; images/image1.png e image2.png, 596×766 cada — os 2 anúncios 21×27 que o doc declara, compostos lado a lado). Reserva §4.1 no lugar da agenda cultural QualiDaher, cujo doc não traz arte. A ARTE atribui (§34): o topo assina daher · Hospital Lago Sul",
  },
  {
    cliente: "Daher Hospital Lago Sul",
    contexto: "Redes sociais para hospital · certificação das UTIs, Brasília",
    espec: "Hospital",
    servico: "Redes sociais",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-hospital-brasilia-redes-sociais-certificacao-uti.webp",
    largura: 1200,
    altura: 427,
    alt: "Composição com três cartões do carrossel de Instagram sobre a cerimônia de entrega dos certificados UTIs Brasileiras e UTI Eficiente ao Hospital Daher Lago Sul",
    cartas: ["rede-hospitalar"],
    origem:
      "Drive: sprint_10_HD_peca_grafica_certificacao_UTI_u0 (export zip do Google Doc; cartões image13/image7/image15, 1080×1080 cada, compostos lado a lado). Reserva §4.1 no lugar das placas do centro cirúrgico, cujo doc só traz miniaturas de 426×284. A ARTE atribui (§34): cada cartão assina daher hospital lago sul",
  },
  // ── Rodada 26 (2026-10-02) — os últimos sites entregues, do deploy Vercel ─────────
  // Pedido do cliente: "quero atualizar o site da agência com os últimos sites". Os 5
  // escolhidos por ele, todos clientes ATIVOS no cadastro do RizzoOS e no ar em domínio
  // próprio. Mesmo instrumento das rodadas 25/25b: repo de cada cliente clonado no
  // commit que a Vercel serve em produção, buildado e servido local (os domínios não
  // passam pela rede da sessão), captura e composição vertical 1200×1500 de
  // scripts/compor-peca-site.mjs, fundo na cor de marca lida do CSS do próprio site.
  // Duas correções do instrumento entram nesta rodada (ver o commit do script): o
  // celular agora preenche a moldura (antes o terço de baixo saía branco) e o fecho de
  // aviso de cookies não clica mais em pergunta de FAQ. Atribuição pela ARTE (§34):
  // logo e <title> do site. Centro Médico de Curionópolis estava fora da rodada 25 por
  // não ter domínio; desde 27/09 responde em www.centromedicocurionopolis.com.br.
  {
    cliente: "Dr. Rogério Furtado",
    contexto: "Site para oftalmologia, catarata e cirurgia refrativa · Asa Sul, Brasília",
    espec: "Oftalmologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-oftalmologia-asa-sul-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Rogério Furtado, oftalmologista de córnea, catarata e cirurgia refrativa na Asa Sul, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto rf (www.drrogeriofurtado.com.br), deploy de produção dpl_8oV4xqoK49SnQQYqphaVpMRdzhWh = githubCommitSha 60df738; repo agenciarizzo/RF (buildado do clone, vite + prerender). A arte assina Dr. Rogério Furtado · Oftalmologista · Asa Sul no logo e no <title>; casa nova, ver content/carteira-viva.ts",
  },
  {
    cliente: "Cardio Clinic",
    contexto: "Site para clínica de cardiologia com consultas e exames · Parauapebas",
    espec: "Cardiologia",
    servico: "Site",
    praca: "Parauapebas/PA",
    imagem: "/portfolio/marketing-clinica-cardiologia-parauapebas-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Cardio Clinic, clínica de cardiologia com consultas e exames em Parauapebas, no Pará",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto cd-2 (cardioclinicparauapebas.com.br), deploy de produção dpl_A4VnLuZTLWYVaDRiXqmt3Ryw1ASq = githubCommitSha dfd3c87; repo agenciarizzo/CD2 (buildado do clone, vite + prerender). O logo do site assina CARDIO CLINIC em duas palavras, a mesma grafia de content/carteira.ts (Cardio Clinic, Cardiologia, Parauapebas/PA) e da peça de papelaria desta casa; o <title> escreve CardioClinic. Cadastro do RizzoOS: sigla CD, razão Rr Clinica Cirurgica LTDA, fantasy_name CardioClinic Parauapebas, status active",
  },
  {
    cliente: "Centro Médico de Curionópolis",
    contexto: "Site para centro médico com especialistas, exames e ultrassom · Curionópolis",
    espec: "Clínica Médica",
    servico: "Site",
    praca: "Curionópolis/PA",
    imagem: "/portfolio/marketing-clinica-medica-curionopolis-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Centro Médico de Curionópolis, com especialistas e exames em Curionópolis, no Pará",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto cn (www.centromedicocurionopolis.com.br), deploy de produção dpl_4XrafSgSBWxvhocmwFvcYURfLeWC = githubCommitSha 53e8220; repo agenciarizzo/CN (buildado do clone, astro). O logo assina CMC · Centro Médico de Curionópolis; casa nova, ver content/carteira-viva.ts",
  },
  {
    cliente: "Via Oftalmocenter",
    contexto: "Site para clínica de oftalmologia, catarata e glaucoma · Asa Sul, Brasília",
    espec: "Oftalmologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-oftalmologia-asa-sul-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Via Oftalmocenter, clínica de oftalmologia na Asa Sul, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto vo (www.viaoftalmocenter.com.br), deploy de produção dpl_43MvZGeRXXioHpdQeUheMYDgJ6Ee = githubCommitSha cd6bb44; repo agenciarizzo/VO (buildado do clone, vite + prerender). O logo assina VIA Oftalmocenter, a mesma grafia de content/carteira.ts e das outras peças desta casa",
  },
  {
    cliente: "Dra. Maria Eduarda Amaral",
    contexto: "Site para reprodução humana e ginecologia · Asa Sul, Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-reproducao-humana-asa-sul-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Maria Eduarda Amaral, reprodução humana e ginecologia na Asa Sul, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto me (dramariaeduardaamaral.com.br), deploy de produção dpl_859zRnFqbNuCwFSRJZrPppbXFaTG = githubCommitSha 7235dc1; repo agenciarizzo/ME (buildado do clone, vite + prerender). O logo assina Dra. Maria Eduarda Amaral, a mesma grafia de content/carteira.ts e content/cidades.ts",
  },
  // ── Rodada 27 (2026-10-03) — o site do Dr. Homero Ribeiro, no ar desde hoje ──────
  // Mesmo instrumento da rodada 26 (clone no commit de produção, build local, composição
  // vertical de scripts/compor-peca-site.mjs). Estava fora da rodada 25 por não ter
  // domínio do cliente; desde 03/10 responde em drhomeroribeiro.com.br. A captura foi
  // feita com a medição (GA/Ads/Meta/Clarity) bloqueada, pra não mandar hit ao Analytics
  // do cliente. Atribuição pela ARTE (§34): o logo assina HOMERO RIBEIRO · Urologia e
  // Andrologia, a mesma casa das peças de e-book e folder acima.
  {
    cliente: "Dr. Homero Ribeiro",
    contexto: "Site para urologia e saúde sexual masculina · Asa Norte, Brasília",
    espec: "Urologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-urologia-asa-norte-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Homero Ribeiro, urologista e andrologista na Asa Norte, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto homero-ribeiro (drhomeroribeiro.com.br), deploy de produção dpl_CDmhzKsugWagsjsVmP7uRrohnFXF = githubCommitSha a0175aa; repo agenciarizzo/dominancia-urologia-dr-homero (buildado do clone, vite + prerender). O logo e o <title> assinam Homero Ribeiro, urologia e andrologia, CRM-DF 15092; mesma grafia de content/carteira.ts",
  },
  // ── Rodada 30 (2026-11-30) — os sites entregues desde a rodada 29 ──────────────
  // Pedido do cliente (29/11): "renova o portfólio. coloca link externo nos sites
  // novos no ar". Os projetos do time rizzoos na Vercel com domínio próprio servido
  // pela Vercel, crédito da agência no HTML e sem peça de site aqui. Fora, com
  // motivo: São Bernardo (Cloudflare, sem o crédito da agência) e CRH Nefro (ainda
  // no servidor antigo, LiteSpeed). rizzo-os → docs/SITE_MANIFESTO_MAPA.md §54.
  {
    cliente: "Dr. Antônio Vieira",
    contexto: "Site para psiquiatria · Belo Horizonte",
    espec: "Psiquiatria",
    servico: "Site",
    praca: "Belo Horizonte/MG",
    imagem: "/portfolio/marketing-medico-psiquiatria-belo-horizonte-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Antônio Vieira, psiquiatra em Belo Horizonte",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto av (consultorioantoniovieira.com.br), deploy de produção dpl_7FFc6aGVJwHJY24uXw64NfjVMVkD = githubCommitSha 95c5668; repo agenciarizzo/AV. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Dr. Antônio Vieira | Psiquiatra em Belo Horizonte; no cadastro do RizzoOS, sigla AV, ativo",
  },
  {
    cliente: "Bonvena",
    contexto: "Site para medicina reprodutiva e endometriose · Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-medicina-reprodutiva-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Bonvena, medicina reprodutiva e centro de referência em endometriose em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto bv (bonvena.med.br), deploy de produção dpl_HxCgMgMhnPrVGBRgKJoUcqfBuX2W = githubCommitSha 210143a; repo agenciarizzo/bv. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Medicina reprodutiva em Brasília | Sejam bem-vindos à BONVENA!; no cadastro do RizzoOS, sigla BV, ativo",
  },
  {
    cliente: "Dr. Felipe Mendonça",
    contexto: "Site para cirurgia vascular e endovascular · Goiânia",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-cirurgia-vascular-goiania-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Felipe Mendonça, cirurgião vascular e endovascular em Goiânia",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto fm (drfelipevascular.com.br), deploy de produção dpl_4oVJNuqPjokUGoh8FdmZVEDmcjC4 = githubCommitSha 347281a; repo agenciarizzo/fm. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Dr. Felipe Mendonça | Cirurgia Vascular em Goiânia; no cadastro do RizzoOS, sigla FM, ativo",
  },
  {
    cliente: "Dra. Janina Huguenin",
    contexto: "Site para cirurgia oncológica · Rio de Janeiro",
    espec: "Oncologia",
    servico: "Site",
    praca: "Rio de Janeiro/RJ",
    imagem: "/portfolio/marketing-medico-cirurgia-oncologica-rio-de-janeiro-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Janina Huguenin, cirurgiã oncológica no Rio de Janeiro",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto jh (janinahuguenin.com.br), deploy de produção dpl_DpLpSfKrAooxKUer6wZicnyxxTD7 = githubCommitSha 2daf493; repo agenciarizzo/JH. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Cirurgia oncológica no Rio de Janeiro | Dra. Janina Huguenin; no cadastro do RizzoOS, sigla JH, ativo",
  },
  {
    cliente: "Dra. Patrícia Ferreira",
    contexto: "Site para dermatologia clínica e estética · Goiânia",
    espec: "Dermatologia",
    servico: "Site",
    praca: "Goiânia/GO",
    imagem: "/portfolio/marketing-medico-dermatologia-goiania-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Patrícia Ferreira, dermatologista em Goiânia",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto pa (patriciaferreiradermato.com.br), deploy de produção dpl_CCS6pftgQoDaeN2K942hDVZijaHx = githubCommitSha 043a786; repo agenciarizzo/PA. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Dermatologista em Goiânia | Dra. Patrícia Ferreira; no cadastro do RizzoOS, sigla PA, ativo",
  },
  {
    cliente: "Vascular Brasília – Cirurgia Vascular e Endovascular",
    contexto: "Site para clínica de cirurgia vascular e endovascular · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-cirurgia-vascular-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Vascular Brasília, cirurgia vascular e endovascular no Distrito Federal",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto vb (vascularbrasilia.com.br), deploy de produção dpl_Gjy1TZYuKM98KoQu7aWQMWRNcNMk = githubCommitSha f055e16; repo agenciarizzo/VB. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, em 30/11/2026. O <title> assina Vascular Brasília | Cirurgia Vascular no DF; no cadastro do RizzoOS, sigla VB, ativo",
  },
  // ── Rodada 29 (2026-11-04) — os sites entregues desde a rodada 27 ──────────────
  // Pedido do cliente: "atualizar portfólio de sites da agência rizzo". Os 12 projetos
  // da Vercel com domínio próprio servido pela Vercel que ainda não estavam aqui, mais
  // as 2 trocas de mockup acima (FZ, PO). Medido em 04/11: São Bernardo e CRH Nefro
  // ainda respondem pelo servidor antigo (LiteSpeed) e ficam fora; vb e pa não têm
  // domínio. Instrumento: o mesmo scripts/compor-peca-site.mjs, agora contra o
  // DOMÍNIO no ar (a rede da sessão passou a alcançá-los; nas rodadas 25 a 28 o site
  // era buildado do clone), com a medição bloqueada e o relógio do navegador em
  // 20/01/2027 10h: 7 desses sites ligam a faixa do Novembro Azul de 01 a 30/11 e a
  // Policlínica mostra "fechado agora" à noite; a peça fica meses na parede e mostra
  // a home de todo dia. Todos são clientes ativos no cadastro do RizzoOS (siglas BB,
  // AS, TM, AN, FD, DM, ON, OL, CV, JB, MH), exceto a Dra. Valéria Campos, que não tem
  // linha própria: ver content/carteira-viva.ts.
  {
    cliente: "Sousa Brunelli",
    contexto: "Site para clínica de psiquiatria e saúde mental · Brasília",
    espec: "Psiquiatria",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-psiquiatria-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Clínica Sousa Brunelli, psiquiatria e saúde mental em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto bb (clinicasousabrunelli.com.br), deploy de produção dpl_8uuG1g1iQfxzSmQxDNncFjDL8sRp = githubCommitSha 5c544cc; repo agenciarizzo/BB. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O logo e o <title> assinam Clínica Sousa Brunelli; no cadastro do RizzoOS, sigla BB, ativo",
  },
  {
    cliente: "Dr. Alfonso Soria",
    contexto: "Site para cirurgia da mão e ortopedia · Porto Alegre e Canoas",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Porto Alegre/RS",
    imagem: "/portfolio/marketing-medico-cirurgia-da-mao-porto-alegre-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Alfonso Soria Galvarro, cirurgião de mão e ortopedista em Porto Alegre e Canoas",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto as (drgalvarro.com.br), deploy de produção dpl_6hYDhwAEgrj1VrjwTq65NEj5mjey = githubCommitSha 9ae9072; repo agenciarizzo/AS. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O <title> assina Dr. Alfonso S. Galvarro; no cadastro do RizzoOS, sigla AS, Alfonso Soria Galvarro Vargas, fantasy_name Dr. Alfonso Soria, ativo (a grafia de content/carteira.ts)",
  },
  {
    cliente: "Dra. Tânia Mara",
    contexto: "Site para ginecologia e cirurgia minimamente invasiva · Imperatriz",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Imperatriz/MA",
    imagem: "/portfolio/marketing-medico-ginecologia-imperatriz-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Tânia Mara, ginecologista em Imperatriz, no Maranhão",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto tm (drataniamaragineco.com.br), deploy de produção dpl_6q5BaYCb2GVH3HqfYKwJdRbo997m = githubCommitSha 63f699d; repo agenciarizzo/TM. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h, fundo na cor de marca do site (COR_tm=194,158,135, o bronze da faixa do topo; a leitura automática pegava o verde do botão do WhatsApp). O <title> assina Dra. Tânia Mara",
  },
  {
    cliente: "Dr. Antonio Carlos de Souza",
    contexto: "Site para angiologia e cirurgia vascular · Brasília",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-angiologia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Antonio Carlos de Souza, angiologista e cirurgião vascular em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto an (drantoniocarlos.com.br), deploy de produção dpl_FYAuZbZY2rQ99Thhf1Nwq8RG9WtK = githubCommitSha ecf3207; repo agenciarizzo/AN---Antonio-Carlos-Souza. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O <title> assina Dr. Antonio Carlos de Souza | Angiologista em Brasília",
  },
  {
    cliente: "Dr. Francisco Carneiro",
    contexto: "Site para cirurgia do pé e tornozelo · Linhares",
    espec: "Ortopedia e Traumatologia",
    servico: "Site",
    praca: "Linhares/ES",
    imagem: "/portfolio/marketing-medico-ortopedia-pe-tornozelo-linhares-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Francisco Carneiro, cirurgia do pé e tornozelo em Linhares, no Espírito Santo",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto fd (drfranciscocarneiro.com.br), deploy de produção dpl_Btz56wfRaZvVqMhabPrbq1vXdudW = githubCommitSha 18e5907; repo agenciarizzo/FD. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O logo e o <title> assinam Dr. Francisco Carneiro",
  },
  {
    cliente: "Dra. Valéria Campos",
    contexto: "Site para cardiologia do esporte · Parauapebas",
    espec: "Cardiologia",
    servico: "Site",
    praca: "Parauapebas/PA",
    imagem: "/portfolio/marketing-medico-cardiologia-do-esporte-parauapebas-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Valéria Campos, cardiologista do esporte em Parauapebas, no Pará",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto vl (dravaleriacampos.com.br), deploy de produção dpl_86ycsBBe3Jb685tmkiMAj7ftBfmt = githubCommitSha 92424bc; repo agenciarizzo/VL. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O h1 assina Dra. Valéria Campos, Cardiologista",
  },
  {
    cliente: "Dra. Daniela Machado",
    contexto: "Site para dermatologia clínica, estética e capilar · Asa Sul, Brasília",
    espec: "Dermatologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-dermatologia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Daniela Machado, dermatologia clínica, estética e saúde capilar na Asa Sul, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto dm (dradanielamachado.com.br), deploy de produção dpl_6qHEMu3eukHnvoji3SghGQHEpeEw = githubCommitSha 40df89a; repo agenciarizzo/DM. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O logo e o <title> assinam Dra. Daniela Machado",
  },
  {
    cliente: "Clínica de Otorrino da Asa Norte",
    contexto: "Site para clínica de otorrino, fono e psicologia · Asa Norte, Brasília",
    espec: "Otorrinolaringologia",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-otorrino-asa-norte-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Clínica de Otorrino da Asa Norte, com otorrino, fonoaudiologia e psicologia em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto on (clinicadeotorrino.med.br), deploy de produção dpl_FQpHDbPc6iPFWSPtBqUiHnch2sUm = githubCommitSha 70d33ac; repo agenciarizzo/ON. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O <title> assina Clínica de Otorrino Asa Norte; grafia de content/carteira.ts",
  },
  {
    cliente: "Meta Vita",
    contexto: "Site para cirurgia bariátrica e robótica · Pelotas",
    espec: "Cirurgia do Aparelho Digestivo",
    servico: "Site",
    praca: "Pelotas/RS",
    imagem: "/portfolio/marketing-clinica-cirurgia-bariatrica-pelotas-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Instituto Meta Vita, cirurgia bariátrica e robótica em Pelotas, no Rio Grande do Sul",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto ol (institutometavita.com.br; omarloyola.com.br redireciona pra ele), deploy de produção dpl_CyBuE1J5h4ezYmqF3sfm3w8Xqvbm = githubCommitSha 923aaab; repo agenciarizzo/OL. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O logo assina META VITA e o <title> Instituto Meta Vita; a mesma casa do cartão de visita acima",
  },
  {
    cliente: "Clínica de Veias",
    contexto: "Site para angiologia e cirurgia vascular · Asa Sul, Brasília",
    espec: "Angiologia e Vascular",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-clinica-angiologia-asa-sul-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Clínica de Veias, angiologia e cirurgia vascular na Asa Sul, em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto cv (clinicadeveias.com.br), deploy de produção dpl_BJbwP3aezesDg6V7ih5hMGcsyaeR = githubCommitSha fea2250; repo agenciarizzo/CV. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O logo e o <title> assinam Clínica de Veias",
  },
  {
    cliente: "Dr. Juliano Borges",
    contexto: "Site para oftalmologia · Imperatriz",
    espec: "Oftalmologia",
    servico: "Site",
    praca: "Imperatriz/MA",
    imagem: "/portfolio/marketing-medico-oftalmologia-imperatriz-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site do Dr. Juliano Borges, oftalmologista em Imperatriz, no Maranhão",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto jb (www.drjulianoborgesoft.com.br), deploy de produção dpl_7RPuQ3kbm87HFvWbu1NCZcnoe1uG = githubCommitSha e7d323b; repo agenciarizzo/jb. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. O h1 e o <title> assinam Dr. Juliano Borges, Oftalmologista em Imperatriz",
  },
  {
    cliente: "Dra. Mirian Helena Hoeschl Abreu",
    contexto: "Site para histeroscopia e colposcopia · Asa Norte, Brasília",
    espec: "Saúde da Mulher",
    servico: "Site",
    praca: "Brasília/DF",
    imagem: "/portfolio/marketing-medico-histeroscopia-brasilia-site.webp",
    largura: 1200,
    altura: 1500,
    alt: "Janela de navegador e celular com a home do site da Dra. Mirian Hoeschl, histeroscopia e colposcopia em Brasília",
    cartas: ["site-seo", "clinicas-e-consultorios"],
    origem:
      "Vercel: projeto mh (mhoeschl.com.br), deploy de produção dpl_9jwn5XHhx2t6niA8kzq4msSeWEoQ = githubCommitSha c87b41b; repo agenciarizzo/MH. Capturado do domínio no ar (scripts/compor-peca-site.mjs), com o relógio do navegador em 20/01/2027 10h. Entrou nesta rodada por decisão do Raphael (04/11), com o site já servido pela Vercel no domínio. O <title> assina Dra. Mirian Hoeschl; grafia de content/carteira.ts",
  },
];

/** Peças de uma carta, na ordem do registry. */
export const pecasDaCarta = (slug: string) => PORTFOLIO.filter((p) => p.cartas.includes(slug));

/* ════════════════════════════════════════════════════════════════════════════
   BALDE E ORIENTAÇÃO — D2 do redesenho (rizzo-os →
   docs/SITE_REDESENHO_HANDOFF_MAPA.md §2), fatia 3.
   ────────────────────────────────────────────────────────────────────────────
   O handoff do /portfolio agrupa a peça por `grupo` (7 baldes) e a encaixa na
   moldura por `orient` (h/q/v). As 156 linhas acima NÃO ganham campo novo: o
   `grupo` sai desta tabela DECLARADA a partir do `servico` que toda peça já
   tem, e o `orient` sai de `largura`/`altura`, que toda peça já tem. Cobre as
   156, não as 61 que casariam por nome com o `portfolio.json` do pacote.

   `scripts/checar-portfolio.mjs` reprova o build no `servico` sem balde —
   serviço novo não entra em silêncio como "Outro".
   ════════════════════════════════════════════════════════════════════════════ */
export const GRUPOS = ["Site", "Vídeo", "Redes", "Impresso", "Identidade", "Mídia externa", "Outro"] as const;
export type Grupo = (typeof GRUPOS)[number];

/**
 * Serviço → balde. Os 27 pares que o `portfolio.json` do pacote revela entram
 * VERBATIM (inclusive "Padronização de redes sociais" → "Outro", que é como o
 * pacote o classifica); "Portfólio digital" aparece lá 7× como Redes e 1× como
 * Impresso — vale a maioria. Os 5 últimos são serviços do repo que o pacote
 * não tem, mapeados um a um, visíveis aqui.
 *
 * ⚠️ Chave sempre entre aspas: o checar-portfolio.mjs lê a tabela com
 * /"([^"]+)":\s*"([^"]+)"/g, e chave sem aspas ficaria invisível pro gate.
 */
export const SERVICO_PARA_GRUPO: Record<string, Grupo> = {
  "Anúncio": "Mídia externa",
  "Banner": "Mídia externa",
  "Cartaz": "Impresso",
  "Cartão de visita": "Identidade",
  "Cartão pré-natal": "Impresso",
  "Cartão virtual": "Redes",
  "E-book": "Impresso",
  "Folder": "Impresso",
  "Folder educativo": "Impresso",
  "Folder institucional": "Impresso",
  "Guia pós-operatório": "Impresso",
  "Manual da marca": "Identidade",
  "Outdoor": "Mídia externa",
  "Padronização de redes sociais": "Outro",
  "Panfleto": "Impresso",
  "Papelaria": "Identidade",
  "Pasta institucional": "Identidade",
  "Portfólio digital": "Redes",
  "Portfólio impresso": "Impresso",
  "Redes sociais": "Redes",
  "Reels": "Vídeo",
  "Sinalização": "Mídia externa",
  "Site": "Site",
  "Story em vídeo": "Vídeo",
  "Vinheta": "Vídeo",
  "Vídeo": "Vídeo",
  // serviços do repo sem par no pacote:
  "Brinde institucional": "Identidade",
  "Folder impresso": "Impresso",
  "Identidade": "Identidade",
  "Papelaria institucional": "Identidade",
  "Portfólio virtual": "Redes",
  // Comunicação interna de hospital (Daher, 2026-09-27 — rizzo-os →
  // docs/SITE_HANDOFF_HOSPITAIS_RIZZOOS_MAPA.md §4.2): a tabela nasceu do vocabulário
  // de clínica e não tinha balde pra TV interna, boletim, totem e wallpaper.
  "TV interna": "Vídeo",
  "Boletim": "Impresso",
  "Totem": "Mídia externa",
  "Wallpaper": "Outro",
};

/** O balde da peça. Serviço fora da tabela quebra o render de propósito — o
 *  gate já teria reprovado o build antes; aqui é a segunda trava, não a primeira. */
export function grupoDe(p: Pick<PecaPortfolio, "servico">): Grupo {
  const g = SERVICO_PARA_GRUPO[p.servico];
  if (!g) throw new Error(`serviço "${p.servico}" sem balde em SERVICO_PARA_GRUPO (content/portfolio.ts)`);
  return g;
}

export type Orient = "h" | "q" | "v";

/**
 * Orientação pela proporção declarada. Medido no acervo (2026-09-20): os sites
 * são 2,4 (paisagem) ou 0,8 (a composição vertical de home + celular); as
 * composições de celular 0,56–0,67; o grosso dos mockups 1,22–1,78; e um bloco
 * de 1,0–1,04 (quadrados). Os cortes: ≥ 1,15 é paisagem, ≤ 0,7 é retrato, o
 * resto é quadrado — o 0,8 do site vertical cai em quadrado de propósito
 * (numa vaga 9:16 ele perderia 30% das laterais; numa 1:1 perde 20% de altura).
 */
export function orientDe(p: Pick<PecaPortfolio, "largura" | "altura">): Orient {
  const r = p.largura / p.altura;
  return r >= 1.15 ? "h" : r <= 0.7 ? "v" : "q";
}
