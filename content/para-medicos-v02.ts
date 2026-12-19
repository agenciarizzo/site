// A v02 da landing da campanha (/para-medicos/v02), pedida pelo dono em 2026-12-19 para
// COMPARAR com a atual, lado a lado: a atual fica no ar como está. Base: a home de
// 2022/2023, a que mais convertia (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §10).
// Herói parado sobre a arte escura do mapa, barra de topo com praças, telefone e
// WhatsApp, e UM botão: o qualificador do app (PortaProposta), repetido.
export const ROTA_PARA_MEDICOS_V02 = "/para-medicos/v02";

/** O texto que o WhatsApp da barra abre (atribuição: diferente do da /para-medicos). */
export const WA_PARA_MEDICOS_V02 = "Olá! Vim pela página para médicos da Agência Rizzo e quero conversar.";

export const META_PARA_MEDICOS_V02 = {
  title: "Marketing médico digital | Agência Rizzo",
  descricao: "Site, Google, Meta e WhatsApp cuidados por uma equipe só, dentro das normas do CFM. Monte sua proposta em 1 minuto.",
};

export const BOTAO_V02 = "Monte sua proposta em 1 minuto";

/** A barra do topo: as praças, o telefone e o WhatsApp (pelo portão). */
export const BARRA_V02 = {
  pracas: ["Anápolis", "Brasília", "Goiânia", "Aracaju"],
  brasil: "Atendimento em todo o Brasil",
  telefone: "4003-7253",
  telefoneHref: "tel:40037253",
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

export const FECHO_V02 = {
  titulo: "Em 1 minuto você monta a proposta da sua clínica.",
};
