// /para-medicos — a LANDING DA CAMPANHA (Google PMax + Meta), num lugar só.
//
// REFEITA em 2026-12-17 no molde que convertia em 2022 (rizzo-os →
// docs/AR_LANDING_CAMPANHA_MAPA.md §7): a 1ª versão, montada a partir da
// /apresentacao, foi reprovada pelo dono ("parece a home de novo, longa demais").
// O molde: a MONTAGEM DA PROPOSTA no topo (o gesto do site da ON: o formulário
// mora no herói), com "clínica ou médico?" no 1º passo e o contato no 2º, como
// no Typeform jOxhqcjt de 2022; abaixo, os serviços com trabalhos reais por
// categoria, "quem procura a Rizzo?", o botão da proposta repetido e a janela
// ao sair. A ÚNICA porta é a proposta: sem WhatsApp no corpo (dono, 17/12).
//
// URL fora do Google (dono, 2026-12-16): noindex, fora do sitemap, canonical pra
// ela mesma. Voz V1: sem travessão, sem meia-risca. Zero preço, zero promessa de
// resultado, zero "em 1 minuto" (o tempo não foi cronometrado: promessa sem
// medida, regra 1 do site).
//
// ⚠️ Texto novo só vai ao ar com o ok do Raphael (antes → depois no
// AskUserQuestion, antes do merge). O número de casas vem de `lib/casa.ts`.
import { CASAS, ESTADOS } from "@/lib/casa";

export const ROTA_PARA_MEDICOS = "/para-medicos";
/** Pra onde o `<form>` posta (rota do servidor do site, que repassa à edge do RizzoOS). */
export const ROTA_ENVIAR_PARA_MEDICOS = "/para-medicos/enviar";
/** A página do fim: é nela que a conversão (`proposta_enviada`) é contada. */
export const ROTA_RECEBIDO_PARA_MEDICOS = "/para-medicos/recebido";
/** A âncora da montagem: é pra ela que todo botão de proposta da página aponta. */
export const ANCORA_MONTAR = "montar";

/** O texto do WhatsApp do RODAPÉ GERAL (que não muda, dono 17/12): a atribuição da página. */
export const WA_PARA_MEDICOS = "Olá! Vi a página da Agência Rizzo para médicos e quero conversar.";

export const META_PARA_MEDICOS = {
  title: "Monte a sua proposta de marketing médico",
  descricao: `Diga se o projeto é para clínica ou para médico, escolha os serviços e receba a proposta da Agência Rizzo no seu e-mail. ${CASAS} médicos, clínicas e hospitais atendidos desde 2012.`,
};

export const HERO_PARA_MEDICOS = {
  kicker: "Marketing médico para clínicas e médicos",
  titulo: "Monte a sua proposta",
  destaque: "de marketing médico.",
  lede: "Escolha os serviços, diga para onde enviar e receba a proposta no seu e-mail. Site, Google, redes, vídeo e marca numa equipe só, dentro das normas do CFM.",
};

/** A tarja de fatos sob o herói: curta, uma linha no computador. */
export const FATOS_PARA_MEDICOS = [
  "Desde 2012",
  `${CASAS} médicos, clínicas e hospitais`,
  `${ESTADOS} estados`,
  "Dentro das normas do CFM",
];

/* ───────────────────────────────────────────────────────────── a montagem ── */

/**
 * Os blocos da montagem. Os `id` e os `nivel` são os MESMOS da tabela `BLOCOS` do
 * funil por blocos do RizzoOS (rizzo-os → supabase/functions/_shared/funilBlocos.ts):
 * a edge `proposta-entrada` só aceita esses. Bloco novo lá = linha nova aqui.
 */
export type BlocoMontagem = { id: string; rotulo: string; niveis?: { id: string; rotulo: string }[] };

export const BLOCOS_MONTAGEM: BlocoMontagem[] = [
  { id: "google", rotulo: "Ser encontrado no Google" },
  {
    id: "site",
    rotulo: "Ter um site",
    niveis: [
      { id: "pagina_unica", rotulo: "Uma página só" },
      { id: "site_completo", rotulo: "Site completo" },
    ],
  },
  {
    id: "redes",
    rotulo: "Redes sociais",
    niveis: [
      { id: "1_post", rotulo: "1 post por semana" },
      { id: "2_posts", rotulo: "2 posts por semana" },
      { id: "constante", rotulo: "Reels, carrosséis e stories toda semana" },
    ],
  },
  { id: "meta", rotulo: "Anúncios no Instagram e no Facebook" },
  {
    id: "videos",
    rotulo: "Vídeos",
    niveis: [
      { id: "edicao", rotulo: "Eu gravo e vocês editam" },
      { id: "animacoes", rotulo: "Animações" },
    ],
  },
  { id: "artigos", rotulo: "Artigos no site" },
  { id: "marca", rotulo: "Marca e apresentação" },
  { id: "tv", rotulo: "TV na recepção" },
];

/** As 27 UFs do `<select>` do CRM (a edge confere contra a mesma lista). */
export const UFS_MONTAGEM = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

export const MONTAGEM = {
  passos: {
    tipo: {
      pergunta: "O projeto é para clínica ou para médico(a)?",
      medico: "Para médico(a)",
      clinica: "Para clínica ou hospital",
    },
    contato: {
      pergunta: "Para onde enviamos a proposta?",
      nome: "Nome",
      whatsapp: "WhatsApp com DDD",
      email: "E-mail",
    },
    registro: {
      perguntaMedico: "Qual é o seu CRM?",
      notaMedico: "Serve só para confirmar que você é médico(a).",
      perguntaClinica: "Qual é o CNPJ da clínica?",
      notaClinica: "Serve só para confirmar que a clínica é da área da saúde.",
      crm: "CRM",
      uf: "UF",
      cnpj: "CNPJ",
    },
    blocos: {
      pergunta: "O que você quer na proposta?",
      nota: "Marque um ou mais.",
      falta: "Marque pelo menos um serviço.",
    },
  },
  continuar: "Continuar",
  voltar: "Voltar",
  enviar: "Receber a proposta",
  /**
   * O texto EXATO da caixa de notícias: é o `TEXTO_CONSENTIMENTO_NOTICIAS` do RizzoOS
   * (rizzo-os → supabase/functions/_shared/propostaEntrada.ts), que fica gravado junto
   * do "sim". Mudou lá, muda aqui. Nasce desmarcada.
   */
  noticias: "Quero receber por e-mail as novidades da Agência Rizzo. Posso cancelar quando quiser.",
  privacidade: "Seus dados são usados só para montar e enviar a proposta.",
  privacidadeLink: "Como tratamos seus dados",
  erro: "Não foi possível enviar. Confira os campos e tente de novo.",
  muitas: "Recebemos pedidos demais deste endereço. Tente de novo mais tarde.",
};

export const RECEBIDO_PARA_MEDICOS = {
  title: "Pedido recebido",
  titulo: "Pedido recebido.",
  texto:
    "A proposta vai para o e-mail que você informou. Quando é preciso, a equipe confere os dados antes de enviar.",
  portfolio: "Ver o portfólio enquanto isso",
};

/* ───────────────────────────────────────── serviços com trabalhos reais ── */

/**
 * As categorias da prova. As peças NÃO são listadas aqui: saem do acervo
 * (`content/portfolio.ts`) pelo `servico` da peça, na ordem do registro, uma por
 * cliente primeiro (regra 9: nome real, peça real). `sites: true` começa pelos
 * sites curados da home (`PORTFOLIO_SITES_HOME`); `videos: true` soma os vídeos
 * publicados (`PORTFOLIO_VIDEOS`).
 */
export type CategoriaParaMedicos = {
  id: string;
  titulo: string;
  linha: string;
  servicos: string[];
  sites?: boolean;
  videos?: boolean;
  /**
   * A CURADORIA (refino de 2026-12-18, rizzo-os → AR_LANDING_CAMPANHA_MAPA §9): as peças
   * escolhidas a olho, na ordem em que aparecem, uma por cliente. Quando existe, é a
   * lista inteira da categoria (nada entra pela ordem do registro). Saíram do trilho o
   * que não vende consultório: print de busca, boletim interno, placa, adesivo,
   * panfleto e a mesma casa repetida.
   */
  destaques?: string[];
};

export const SERVICOS_PARA_MEDICOS = {
  kicker: "O que a gente faz",
  titulo: "Serviços, com trabalhos que foram ao ar",
  /** Quantas peças por categoria (o trilho corre de lado). */
  porCategoria: 10,
  categorias: [
    {
      id: "sites",
      titulo: "Sites",
      linha: "Site rápido, feito para o paciente encontrar no Google e marcar a consulta.",
      servicos: ["Site"],
      sites: true,
    },
    {
      id: "videos",
      titulo: "Vídeo e TV da recepção",
      linha: "Reels, animações e a programação da TV da sala de espera.",
      servicos: ["TV interna"],
      videos: true,
    },
    {
      id: "redes",
      titulo: "Redes sociais e cartão virtual",
      linha: "Perfil organizado, posts revisados pelas normas do CFM e o cartão que o paciente salva no celular.",
      servicos: ["Redes sociais", "Padronização de redes sociais", "Cartão virtual"],
      destaques: [
        "/portfolio/marketing-medico-oncologia-rio-de-janeiro-cartao-virtual.webp",
        "/portfolio/marketing-medico-ortopedia-goiania-cartao-virtual-quadril.webp",
        "/portfolio/marketing-medico-redes-sociais-brasilia-mockup.webp",
        "/portfolio/marketing-medico-psiquiatria-brasilia-cartao-virtual.webp",
        "/portfolio/marketing-medico-otorrinolaringologia-brasilia-cartao-virtual-silvio-holenbach.webp",
        "/portfolio/marketing-medico-dermatologia-brasilia-capa-redes-sociais.webp",
        "/portfolio/marketing-medico-medicina-do-sono-balneario-camboriu-redes-sociais.webp",
        "/portfolio/marketing-medico-ortopedia-uruacu-cartao-virtual.webp",
      ],
    },
    {
      id: "marca",
      titulo: "Marca e papelaria",
      linha: "Logotipo, manual da marca, cartão e papelaria.",
      servicos: ["Identidade", "Manual da marca", "Cartão de visita", "Papelaria", "Papelaria institucional", "Pasta institucional", "Brinde institucional"],
      destaques: [
        "/portfolio/marketing-medico-cirurgia-plastica-sao-paulo-cartao-de-visita.webp",
        "/portfolio/marketing-medico-cirurgia-digestiva-pelotas-cartao-visita.webp",
        "/portfolio/marketing-medico-nefrologia-brasilia-cartao-visita.webp",
        "/portfolio/marketing-medico-dermatologia-brasilia-papelaria.webp",
        "/portfolio/marketing-medico-cirurgia-digestiva-goiania-pasta-institucional.webp",
        "/portfolio/marketing-hospital-remanso-bahia-cartao-visita.webp",
        "/portfolio/marketing-medico-oncologia-rio-de-janeiro-cartao-visita.webp",
        "/portfolio/marketing-medico-urologia-brasilia-cartao-visita.webp",
        "/portfolio/marketing-medico-ginecologia-brasilia-cartao-visita.webp",
        "/portfolio/marketing-medico-medicina-do-sono-brasilia-cartao-visita.webp",
      ],
    },
    {
      id: "portfolio",
      titulo: "Portfólio do médico e da clínica",
      linha: "A apresentação de quem atende, no celular e no papel.",
      servicos: ["Portfólio digital", "Portfólio virtual", "Portfólio impresso"],
      destaques: [
        "/portfolio/marketing-medico-otorrinolaringologia-brasilia-portfolio-impresso.webp",
        "/portfolio/marketing-medico-ginecologia-brasilia-portfolio-impresso.webp",
        "/portfolio/marketing-medico-medicina-da-dor-rio-verde-portfolio-virtual.webp",
        "/portfolio/marketing-medico-ortopedia-rio-de-janeiro-portfolio-digital.webp",
        "/portfolio/marketing-clinica-neurologia-brasilia-portfolio-digital.webp",
        "/portfolio/marketing-medico-gerontologia-goiania-portfolio-digital.webp",
        "/portfolio/marketing-clinica-psiquiatria-sao-paulo-portfolio-impresso.webp",
        "/portfolio/marketing-medico-urologia-sao-paulo-portfolio.webp",
        "/portfolio/marketing-medico-ultrassonografia-ceres-portfolio-impresso.webp",
        "/portfolio/marketing-medico-dermatologia-bauru-portfolio-impresso.webp",
      ],
    },
    {
      id: "paciente",
      titulo: "E-books e materiais para o paciente",
      linha: "Conteúdo que orienta antes e depois da consulta.",
      servicos: ["E-book", "Folder educativo", "Guia pós-operatório", "Cartão pré-natal"],
      destaques: [
        "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-uveites.webp",
        "/portfolio/marketing-medico-reproducao-humana-brasilia-ebook-inseminacao.webp",
        "/portfolio/marketing-medico-urologia-brasilia-ebook-vasectomia.webp",
        "/portfolio/marketing-medico-oncologia-brasilia-ebook-cancer-colo-utero.webp",
        "/portfolio/marketing-medico-oncologia-rio-de-janeiro-folder-quimioterapia-oral.webp",
        "/portfolio/marketing-clinica-radiologia-brasilia-folder-cancer-de-mama.webp",
        "/portfolio/marketing-medico-cirurgia-plastica-brasilia-ebook-mommy-makeover.webp",
        "/portfolio/marketing-medico-reproducao-humana-brasilia-ebook-fertilidade.webp",
        "/portfolio/marketing-medico-ortopedia-porto-alegre-guia-pos-operatorio.webp",
        "/portfolio/marketing-medico-oftalmologia-brasilia-ebook-retina.webp",
      ],
    },
    {
      id: "impressos",
      titulo: "Impressos",
      linha: "Folder, panfleto e cartaz para a recepção e para eventos.",
      servicos: ["Folder institucional", "Folder", "Panfleto", "Cartaz", "Folder impresso", "Boletim"],
      destaques: [
        "/portfolio/marketing-clinica-ortopedia-brasilia-folder-institucional.webp",
        "/portfolio/marketing-medico-neurologia-juazeiro-do-norte-folder-institucional.webp",
        "/portfolio/marketing-medico-cardiologia-brasilia-folder-institucional.webp",
        "/portfolio/marketing-medico-ortopedia-goiania-folder-protese-quadril.webp",
        "/portfolio/marketing-clinica-urologia-brasilia-folder-nova-unidade.webp",
        "/portfolio/marketing-medico-nefrologia-valparaiso-goias-folder-servicos.webp",
        "/portfolio/marketing-medico-otorrinolaringologia-crato-folder-institucional.webp",
        "/portfolio/marketing-clinica-medica-imperatriz-folder-especialidades.webp",
      ],
    },
    {
      id: "campanha",
      titulo: "Anúncios e mídia externa",
      linha: "Peça de campanha, banner, outdoor e sinalização.",
      servicos: ["Anúncio", "Banner", "Outdoor", "Sinalização", "Totem"],
      destaques: [
        "/portfolio/marketing-clinica-medica-corrente-piaui-outdoor-especialistas.webp",
        "/portfolio/marketing-medico-oftalmologia-brasilia-outdoor-cirurgia-refrativa.webp",
        "/portfolio/marketing-medico-ortopedia-uruacu-goias-outdoor.webp",
        "/portfolio/marketing-hospital-oftalmologia-brasilia-banner-glaucoma.webp",
        "/portfolio/marketing-medico-vascular-brasilia-anuncio.webp",
        "/portfolio/marketing-medico-urologia-brasilia-banner-novembro-azul.webp",
        "/portfolio/marketing-medico-ortopedia-vitoria-banner-coluna.webp",
      ],
    },
  ] as CategoriaParaMedicos[],
  completo: "Ver o portfólio completo",
};

/** As chamadas com o botão da proposta (o botão aparece 4 vezes no corpo, como em 2022). */
export const CHAMADAS_PARA_MEDICOS = {
  depoisDosSites: "Quer um destes para o seu consultório?",
  depoisDosServicos: "Escolha os serviços e receba a proposta no seu e-mail.",
  depoisDeQuemProcura: "Você se viu em algum destes?",
  fecho: "Quatro perguntas e a proposta chega no seu e-mail.",
};

/**
 * "O RizzoOS por dentro" (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §9.3): prints do
 * portal do cliente, capturados do app de verdade (build de produção) com o banco
 * SIMULADO e uma clínica fictícia. Nenhum dado de cliente: o nome é "Clínica Exemplo",
 * as artes dos cards são peças publicadas no Instagram da própria AR e os números do
 * relatório são de exemplo (sobem e descem; a nota diz que é exemplo). Imagens em
 * public/rizzoos/<id>-computador.webp (1440×900) e <id>-celular.webp (iPhone 13).
 */
export interface TelaRizzoos {
  id: string;
  titulo: string;
  texto: string;
  /** alt do print do computador e do celular (o mesmo momento, nos dois tamanhos). */
  alt: string;
}

export const RIZZOOS_PARA_MEDICOS = {
  kicker: "O RizzoOS por dentro",
  titulo: "Tudo o que a gente faz por você, num app só.",
  texto:
    "Você aprova, acompanha e conversa com a equipe pelo celular ou pelo computador, sem planilha e sem grupo de WhatsApp lotado.",
  nota: "Telas de exemplo, com uma clínica fictícia.",
  telas: [
    {
      id: "aprovacao",
      titulo: "Aprovar a peça",
      texto: "A arte chega em tela cheia. Um toque aprova, outro pede ajuste, e a equipe leva pra publicação.",
      alt: "Tela de aprovação do RizzoOS: a arte de um post em tela cheia, com os botões Aprovar e ir pra próxima e Pedir ajuste",
    },
    {
      id: "calendario",
      titulo: "Calendário de conteúdo",
      texto: "O mês inteiro numa tela: o que já foi publicado, o que está em arte e o que espera o seu ok.",
      alt: "Calendário de conteúdo do RizzoOS em dezembro, com as publicações do mês marcadas como publicado ou em arte",
    },
    {
      id: "relatorio",
      titulo: "Relatório do mês",
      texto: "Google, Meta, site, Instagram e a ficha do Google num painel ao vivo, canal a canal.",
      alt: "Painel de resultados do RizzoOS com os últimos 28 dias de Google Ads, Meta Ads, site, Instagram e Meu Negócio",
    },
    {
      id: "chat",
      titulo: "Conversa com a equipe",
      texto: "Dúvida, ajuste ou pedido novo vão direto pra quem cuida da sua conta, dentro do app.",
      alt: "Conversa da clínica com a equipe Rizzo dentro do RizzoOS, combinando o ajuste de um vídeo",
    },
  ] as TelaRizzoos[],
};

export const QUEM_PROCURA = {
  kicker: "Para quem é",
  titulo: "Quem procura a Rizzo?",
  perfis: [
    "Médico(a) que vai abrir o consultório e precisa da marca, do site e das redes desde o começo.",
    "Médico(a) que quer ser encontrado no Google por quem procura a sua especialidade.",
    "Clínica que cresceu e precisa de uma equipe só cuidando do site, dos anúncios e das redes.",
    "Hospital ou rede com várias unidades e linhas de serviço para comunicar.",
    "Quem já tem agência e quer aprovar cada peça e acompanhar cada entrega.",
    "Quem não tem tempo de gravar toda semana e precisa de conteúdo dentro das normas do CFM.",
  ],
};

export const SELOS_PARA_MEDICOS = { kicker: "Parcerias e selos" };

/** A janela ao sair (só no computador, uma vez por visita; quem já enviou não vê). */
export const JANELA_SAIR = {
  titulo: "Antes de sair, monte a sua proposta.",
  texto: "São quatro perguntas e ela chega no seu e-mail.",
  fica: "Montar proposta",
  sai: "Agora não",
};
