// As seções de autoridade da /para-medicos, trazidas da /apresentacao (dono, 2026-12-22: "querro
// trazer da página /apresentacao as seções… melhora a autoridade"; rizzo-os →
// docs/AR_LANDING_CAMPANHA_MAPA.md §11, 8ª rodada). O texto é o de lá; os números NÃO são copiados:
// saem de lib/casa.ts e do acervo a cada build, e a data ao lado deles é a do build (é quando
// foram contados).
import { existsSync } from "fs";
import { join } from "path";
import { CASAS, CIDADES, ESTADOS, casasEm } from "@/lib/casa";
import { poolGaleria } from "@/lib/portfolio-galeria";

const acervo = poolGaleria();
const PECAS = acervo.length;
const ESPECIALIDADES_ACERVO = new Set(acervo.map((p) => p.espec)).size;
const HOJE = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" }).format(new Date());

export const ONDE_ESTA = {
  kicker: "Onde a agência está",
  titulo: "De Anápolis",
  acento: "para o país",
  paradas: [
    {
      img: "/para-medicos/parada-a.webp",
      w: 960,
      h: 720,
      alt: "Mapa das ruas do Centro de Anápolis com a sede da Agência Rizzo marcada",
      titulo: "Rua Barão do Rio Branco, 531, sala 101",
      texto: "A sede fica no Centro de Anápolis, em Goiás. Daqui a equipe atende médicos, clínicas e hospitais desde 2012.",
    },
    {
      img: "/para-medicos/parada-b.webp",
      w: 960,
      h: 720,
      alt: "Mapa de Anápolis no meio do caminho entre Brasília e Goiânia",
      titulo: "Entre Brasília e Goiânia",
      texto: `As duas capitais têm mais casas na carteira do que qualquer outra cidade: ${casasEm("Brasília")} em Brasília e ${casasEm("Goiânia")} em Goiânia.`,
    },
    {
      img: "/para-medicos/parada-c.webp",
      w: 900,
      h: 915,
      alt: `Mapa do Brasil com os ${ESTADOS} estados que têm casa atendida pela agência preenchidos`,
      titulo: `${ESTADOS} estados e ${CIDADES} cidades`,
      texto: "Os estados preenchidos têm pelo menos uma casa atendida. Depois do DF e de Goiás, São Paulo é o estado com mais casas.",
    },
  ],
  fontes: "Mapas: © colaboradores do OpenStreetMap (ODbL), relevo SRTM/USGS e limites do IBGE.",
};

export const CARTEIRA_NUMEROS = {
  kicker: "A carteira",
  titulo: "Do consultório",
  acento: "ao hospital",
  texto: "Os números saem do cadastro de clientes e do portfólio publicados no site, contados na data abaixo.",
  dados: [
    { n: CASAS, t: "médicos, clínicas e hospitais atendidos", f: `cadastro da agência, ${HOJE}` },
    { n: ESTADOS, t: "estados", f: `carteira publicada, ${HOJE}` },
    { n: CIDADES, t: "cidades", f: `carteira publicada, ${HOJE}` },
    { n: PECAS, t: `peças no portfólio, de ${ESPECIALIDADES_ACERVO} especialidades`, f: `portfólio do site, ${HOJE}` },
  ],
};

export const FRENTES = {
  kicker: "Serviços",
  titulo: "Seis frentes,",
  acento: "uma equipe",
  itens: [
    { t: "Site e SEO", d: "Site próprio, páginas por especialidade, conteúdo mensal e relatório do Google." },
    { t: "Google Ads", d: "Campanhas por especialidade e procedimento, com custo por contato visível no RizzoOS." },
    { t: "Meta Ads", d: "Instagram e Facebook com criativos da equipe, dentro das regras do CFM." },
    { t: "Redes sociais", d: "Linha editorial, design e publicação, com aprovação sua em um toque." },
    { t: "Vídeo", d: "Roteiro, gravação e edição; formatos que não dependem de você gravar toda semana." },
    { t: "TV corporativa", d: "Sala de espera com conteúdo seu, no ar, automático." },
  ],
};

const logo = (arquivo: string, nome: string) => {
  const src = `/logos/${arquivo}.webp`;
  if (!existsSync(join(process.cwd(), "public", src))) throw new Error(`[para-medicos] logo ausente: ${src}`);
  return { src, nome };
};

export const CLIENTES_AUTORIDADE = {
  kicker: "Clientes",
  titulo: "Quem já trabalhou",
  acento: "com a gente",
  logos: [
    logo("angiomedi-centro-integrado-de-angiologia", "AngioMedi"),
    logo("oculare-oftalmologia", "Oculare"),
    logo("maxicor-clinica", "MaxiCor"),
    logo("cpaps-terapia-do-sono", "CPAPS"),
    logo("otoplus-saude-plena-otorrinolaringologia", "Otoplus"),
    logo("mulier-laboratorio-clinico", "Mulier"),
    logo("cdus-medicina-de-precisao", "CDUS"),
    logo("pelvi-uroginecologia-e-cirurgia-ginecologica", "Pelvi"),
    logo("clinica-janice-lamas-radiologia", "Janice Lamas"),
    logo("maximagem-diagnostico-por-imagem", "Maximagem"),
    logo("otonorte-otorrinolaringologia", "Otonorte"),
    logo("clinica-iot", "IOT"),
    logo("urocentro", "Urocentro"),
    logo("daher-hospital-lago-sul", "Daher Hospital Lago Sul"),
    logo("grupo-santa-genoveva", "Grupo Santa Genoveva"),
    logo("hospital-de-olhos-do-distrito-federal", "Hospital de Olhos do Distrito Federal"),
    logo("icb-instituto-de-cancer-de-brasilia", "ICB Instituto de Câncer de Brasília"),
    logo("casa-de-saude-de-remanso", "Casa de Saúde de Remanso"),
    logo("con-clinica-oncologia-hematologia", "CON Clínica Oncologia Hematologia"),
    logo("cardiolago-instituto-de-cardiologia-do-lago", "Cardiolago"),
    logo("visual-med-imperatriz", "Visual Med"),
    logo("core-cardiologia", "CORE Cardiologia"),
    logo("icmo-instituto-de-clinica-e-microcirurgia-ocular", "ICMO"),
    logo("via-oftalmocenter", "Via Oftalmocenter"),
  ],
  nomes: "Hospital de Olhos Sobradinho · Clínica de Veias · Bonvena · Ecomed · Hospital Edmundo Fernandes",
  link: "Ver a lista inteira, por especialidade e estado",
};

export const QUEM_FAZ = {
  kicker: "Quem faz",
  titulo: "Uma equipe",
  acento: "em Anápolis",
  textos: [
    "Raphael Rizzo foi gerente de comunicação de hospital por cinco anos (de 2007 a 2012), na época das certificações ONA e ISO, e desde então só trabalha com saúde.",
    "A metodologia não nasceu em sala de reunião, mas na rotina de um hospital.",
  ],
  fatos: [
    { t: "2007 a 2012", d: "gerente de comunicação de hospital certificado ONA/ISO" },
    { t: "Desde 2012", d: "marketing médico, e só saúde" },
    { t: "Anápolis/GO", d: "sede e equipe, com atendimento em todo o país" },
  ],
  foto: { src: "/sobre/equipe-agencia-rizzo-anapolis.webp", alt: "Equipe da Agência Rizzo no escritório em Anápolis", w: 1360, h: 1020, legenda: "Equipe, Anápolis/GO" },
};

/**
 * O RizzoOS como ficha de loja de aplicativo, com as funções em três colunas (dono, 2026-12-22:
 * "faz 3 colunas no rizzoos assim ficam 56 features. apresentar como tela de app na play store").
 * Cada função existe no portal do cliente ou já está descrita na /rizzoos (content/rizzoos.ts);
 * as que ainda dependem de liberação por cliente ficaram fora. O total é CONTADO da lista.
 * Sem nota, avaliação, download nem marca de loja: o app não está numa loja, e isso seria inventar.
 */
export const LOJA_RIZZOOS = {
  nome: "RizzoOS",
  autor: "Agência Rizzo",
  resumo: "Marketing médico no seu bolso",
  icone: "/rizzoos/app-icone.webp",
  sobre: "Sobre este app",
  grupos: [
    {
      t: "Aprovação",
      f: ["Aprovar em um toque", "Pedir ajuste", "Desenhar em cima da arte", "Arte em tela cheia", "Revisão em sequência", "Aviso no celular", "Conferência das regras do CFM", "Responsável técnico na peça", "Registro de quem aprovou", "Teleprompter por link"],
    },
    {
      t: "Calendário e publicação",
      f: ["Calendário do ano", "Mapa estratégico", "Publicação na hora marcada", "Reagendamento", "Conferência da conta certa", "Instagram e Facebook", "YouTube e TikTok", "LinkedIn", "Google Meu Negócio", "Site e WordPress"],
    },
    {
      t: "Marca, acervo e recepção",
      f: ["Acervo de materiais", "Baixar os arquivos", "Ficha de cada médico", "Fotos do seu corpo clínico", "Aceite de imagem por médico", "Acesso por pessoa da equipe", "Contrato e renovação", "TV da recepção", "Chamada de senha na TV", "Rádio Rizzo"],
    },
    {
      t: "Anúncios",
      f: ["Google Ads por campanha", "Meta Ads por campanha", "Saldo ao vivo", "Gasto ao vivo", "Ligar e pausar campanha", "Alerta de verba acabando", "Aviso de queda", "Boletos no seu nome", "Notas fiscais no seu nome"],
    },
    {
      t: "Relatórios",
      f: ["Painel ao vivo", "Visitas do site", "Buscas no Google", "Ficha do Google", "Redes sociais", "Vídeos", "TV corporativa", "Resumo escrito do mês", "Link de cada post no ar"],
    },
    {
      t: "Conversa",
      f: ["Chat com a equipe", "Plantonista urgente", "Central de comentários", "Avaliações do Google", "Resposta já rascunhada", "Sugestão da semana", "Vídeos no seu WhatsApp", "Alerta no fim de semana"],
    },
  ],
};
export const FUNCOES_RIZZOOS: number = LOJA_RIZZOOS.grupos.reduce((n, g) => n + g.f.length, 0);
export const FICHA_RIZZOOS = [
  { b: String(FUNCOES_RIZZOOS), t: "funções" },
  { b: "Celular", t: "e computador" },
  { b: "Incluso", t: "em todos os planos" },
];
