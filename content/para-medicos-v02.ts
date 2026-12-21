// A v02 da landing da campanha (/para-medicos/v02), pedida pelo dono em 2026-12-19 para
// COMPARAR com a atual, lado a lado: a atual fica no ar como está. Base: a home de
// 2022/2023, a que mais convertia (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §10).
// Herói sobre a arte escura do mapa (com os lasers de 21/12), barra de topo só com as
// redes, e UM botão: o qualificador do app (PortaProposta), repetido.
export const ROTA_PARA_MEDICOS_V02 = "/para-medicos/v02";

/** O texto que o WhatsApp da barra abre (atribuição: diferente do da /para-medicos). */
export const WA_PARA_MEDICOS_V02 = "Olá! Vim pela página para médicos da Agência Rizzo e quero conversar.";

export const META_PARA_MEDICOS_V02 = {
  title: "Marketing médico digital | Agência Rizzo",
  descricao: "Site, Google, Meta e WhatsApp cuidados por uma equipe só, dentro das normas do CFM. Monte sua proposta em 1 minuto.",
};

export const BOTAO_V02 = "Monte sua proposta em 1 minuto";

/** A barra do topo (dono, 2026-12-21): só as redes, em ícone. Saíram as praças e o
 *  telefone. Instagram vem de `SOCIAIS` (lib/site.ts, a mesma fonte do rodapé); o WhatsApp
 *  passa pelo portão, como todo link do site. O YouTube só aparece quando tiver endereço
 *  do cadastro da agência (regra 9: zero endereço adivinhado): em 21/12 não havia link
 *  do canal no repo, no Drive, no Gmail nem no Dropbox. Preencher `youtube` liga o ícone. */
export const REDES_V02 = {
  youtube: null as string | null,
};

/**
 * Os vídeos do trilho "Vídeo e TV da recepção" da v02 (dono, 2026-12-21: "os vídeos estão
 * repetidos; temos muitos vídeos novos de clientes"). A atual mostra 7 vídeos de 2 casas
 * (5 do Dr. Homero, 2 da InMed); aqui é UM por cliente, sete casas. Todos são reels com
 * `status = PUBLICADO` na tabela `jobs` do RizzoOS (conferido em 21/12), arquivo final
 * do próprio job, reexportados em 720×1280 (H.264 + VP9, com áudio, poster do quadro
 * indicado). Ficou de fora o reel do Dr. Fernando Ferro (mostra paciente no pós-operatório:
 * régua CFM). A /para-medicos segue com `PORTFOLIO_VIDEOS` (content/home.ts).
 * Nome do cliente, especialidade e praça: como o acervo (`content/portfolio.ts`) escreve.
 */
const V = (id: string) => ({
  src: `/portfolio/video/${id}.mp4`,
  webm: `/portfolio/video/${id}.webm`,
  poster: `/portfolio/video/${id}.webp`,
  servico: "Vídeo",
  largura: 720,
  altura: 1280,
});
export const VIDEOS_V02 = {
  "hs-refrativa-mitos": {
    ...V("hs-refrativa-mitos"),
    alt: "Reel do Hospital de Olhos Sobradinho com um médico desfazendo mitos da cirurgia refrativa",
    espec: "Oftalmologia",
    praca: "Brasília/DF",
    cliente: "Hospital de Olhos Sobradinho",
    contexto: "Reel para Instagram · 3 mitos da cirurgia refrativa",
  },
  "inmed-mastologista": {
    ...V("inmed-mastologista"),
    alt: "Reel da InMed sobre quando procurar o mastologista",
    espec: "Clínica Médica",
    praca: "Brasília/DF",
    cliente: "InMed – Instituto de Medicina e Diagnóstico",
    contexto: "Reel para Instagram · só precisa de mastologista quem tem nódulo?",
  },
  "on-laringoscopia": {
    ...V("on-laringoscopia"),
    alt: "Reel animado da Clínica de Otorrino da Asa Norte explicando a laringoscopia e a nasofibroscopia",
    espec: "Otorrinolaringologia",
    praca: "Brasília/DF",
    cliente: "Clínica de Otorrino da Asa Norte",
    contexto: "Reel animado · laringoscopia e nasofibroscopia",
  },
  "vo-cores-menos-vivas": {
    ...V("vo-cores-menos-vivas"),
    alt: "Reel animado da Via Oftalmocenter sobre os sinais discretos da catarata",
    espec: "Oftalmologia",
    praca: "Brasília/DF",
    cliente: "Via Oftalmocenter",
    contexto: "Reel animado · catarata, os sinais discretos",
  },
  "fm-pernas-pesadas": {
    ...V("fm-pernas-pesadas"),
    alt: "Reel do Dr. Felipe Mendonça sobre pernas pesadas no fim do dia",
    espec: "Angiologia e Vascular",
    praca: "Goiânia/GO",
    cliente: "Dr. Felipe Mendonça",
    contexto: "Reel para Instagram · pernas pesadas no fim do dia",
  },
  "po-tres-vezes-por-noite": {
    ...V("po-tres-vezes-por-noite"),
    alt: "Reel da Policlínica de Corrente sobre acordar várias vezes à noite para urinar e a avaliação com o urologista",
    espec: "Clínica Médica",
    praca: "Corrente/PI",
    cliente: "Policlínica Corrente",
    contexto: "Reel para Instagram · três vezes por noite",
  },
  /** O único da atual que fica: um só do Dr. Homero, pra não repetir casa. */
  "hr-dose-maxima": {
    ...V("hr-dose-maxima"),
    alt: "Reel do Dr. Homero Ribeiro sobre a dose máxima da medicação para disfunção erétil",
    espec: "Urologia",
    praca: "Brasília/DF",
    cliente: "Dr. Homero Ribeiro",
    contexto: "Reel para Instagram · quando a dose máxima não resolve, investigar a causa",
  },
};

export const HERO_V02 = {
  titulo: "Marketing médico digital",
  destaque: "Do anúncio ao paciente na recepção.",
  texto: "Site, Google, Meta e WhatsApp cuidados por uma equipe só, dentro das normas do CFM.",
  /** A arte do herói (mandada pelo dono em 19/12): preto, quartos de círculo teal à esquerda
   *  e amarelos à direita, mapa da América do Sul à noite com os pinos. Larga no computador,
   *  em pé no celular (a versão em pé já vem escurecida para o texto por cima). */
  fundo: "/AR-BG-1920-x-1080-px.webp",
  fundoCelular: "/AR-BG-1080-x-1920-px-v02.webp",
};

export const QUEM_PROCURA_V02 = {
  kicker: "Para quem é",
  titulo: "Quem procura a Agência Rizzo?",
  perfis: [
    "Clínica que já passou por outras agências.",
    "Clínica recém-inaugurada que precisa de pacientes.",
    "Médico decano que decidiu investir no digital.",
    "Referência regional no interior.",
    "Médico que já produz conteúdo nas redes.",
    "Hospital que quer ser referência no digital.",
  ],
  chamada: "Você se viu em algum destes?",
};

/** O fecho, na vinheta da home (21/12): o acento sai em amarelo sobre o chumbo (A2 ok). */
export const FECHO_V02 = {
  antes: "Em 1 minuto você monta",
  acento: "a proposta da sua clínica.",
};
