// OS VÍDEOS DA PRÓPRIA AGÊNCIA no site — peças que a casa fez sobre si (o
// depoimento de um cliente, o lançamento de um produto, a vitrine dos sites).
// Não são portfólio de cliente: o palco e a galeria do /portfolio seguem só com
// trabalho feito PARA o cliente (`PORTFOLIO_VIDEOS`, content/home.ts).
//
// Pedido do cliente (2026-10-11, rizzo-os → docs/AR_DUAS_MARCHAS_3D_MAPA.md
// §14.8): "coloca no site tb. além do depoimento do dr rogério que tinha ficado
// faltando. e o vídeo de sites novos tb." Onde cada um entra (decisão dele, no
// mesmo dia): o depoimento na seção de depoimentos (`Depoimentos`, em toda
// página que a mostra), o Duas Marchas na página de redes sociais e o dos sete
// sites na de site e SEO (`video` em content/cartas-molde.ts).
//
// Os arquivos são reexportes da ENTREGA aprovada de cada peça no rizzo-os
// (o sha256 da origem fica no registro, pra quem precisar refazer): 720×1280,
// H.264 Main/4.0 + faststart (`.mp4`) e VP9 + Opus (`.webm`), COM som, e a capa
// é o quadro 0 da própria peça. `preload="none"` no player: nada baixa antes
// do play.
export interface VideoCasa {
  mp4: string;
  /** Só onde ele sai menor que o MP4 (os clipes de 28 s não têm). */
  webm?: string;
  poster: string;
  /** O que o vídeo mostra, pro leitor de tela (lido pelo checar-texto). */
  alt: string;
  largura: number;
  altura: number;
  /** Duração em segundos, arredondada (o rótulo do player). */
  segundos: number;
  /** De onde o arquivo saiu: a entrega no rizzo-os e o sha256 dela. */
  origem: { arquivo: string; sha256: string };
}

export const VIDEOS_CASA = {
  "depoimento-rogerio-furtado": {
    mp4: "/video/casa/depoimento-rogerio-furtado.mp4",
    webm: "/video/casa/depoimento-rogerio-furtado.webm",
    poster: "/video/casa/depoimento-rogerio-furtado.webp",
    alt: "Depoimento em vídeo do Dr. Rogério Furtado, oftalmologista em Brasília, sobre o trabalho da Agência Rizzo no site, no tráfego pago, no Google, nas campanhas e na identidade visual dele",
    largura: 720,
    altura: 1280,
    segundos: 44,
    origem: {
      arquivo: "rizzo-os/videos/ar-depoimento-rf/entrega/ar-depoimento-rf-r1.mp4",
      sha256: "e9a94ac87931bb37a1505472d3cca45e129bc1e282926023cb68a7ecb217f6dc",
    },
  },
  "duas-marchas": {
    mp4: "/video/casa/duas-marchas.mp4",
    webm: "/video/casa/duas-marchas.webm",
    poster: "/video/casa/duas-marchas.webp",
    alt: "Animação do Duas Marchas: as peças de redes sociais de cada semana numa gôndola em 3D, a Constante com 6 e a Acelerada com 20, quem faz cada formato e a aprovação no RizzoOS",
    largura: 720,
    altura: 1280,
    segundos: 20,
    origem: {
      arquivo: "rizzo-os/videos/ar-duas-marchas-3d/entrega/ar-duas-marchas-3d-anuncio.mp4",
      sha256: "da738ece203befa922e3943f4c8d1581c4677cf2ee782bff688d8aef04546244",
    },
  },
  "sete-sites": {
    mp4: "/video/casa/sete-sites.mp4",
    webm: "/video/casa/sete-sites.webm",
    poster: "/video/casa/sete-sites.webp",
    alt: "Animação com sete sites de médicos e clínicas que a Agência Rizzo colocou no ar, e o que cada um faz por trás da tela",
    largura: 720,
    altura: 1280,
    segundos: 30,
    origem: {
      arquivo: "rizzo-os/videos/ar-sites-30s/entrega/ar-sites-30s-r1.mp4",
      sha256: "c4431161b5a52c703e8430dd6ea6e10a523b4db7bdb3774db0b4b5593f91f553",
    },
  },
  // 2026-11-30 — pedido do cliente: "coloca vídeo novo". O mais recente da casa,
  // aprovado (17/11) e publicado no Instagram: o RizzoOS em 30 s, na página /rizzoos.
  // rizzo-os → docs/AR_VEO_RIZZOOS_MAPA.md e SITE_MANIFESTO_MAPA §54.
  "rizzoos-voz-raphael": {
    mp4: "/video/casa/rizzoos-voz-raphael.mp4",
    webm: "/video/casa/rizzoos-voz-raphael.webm",
    poster: "/video/casa/rizzoos-voz-raphael.webp",
    alt: "Vídeo de 30 segundos do RizzoOS: a peça chega pronta e é aprovada no celular, o relatório do mês vem resumido e a TV da recepção entra no ar com um toque",
    largura: 720,
    altura: 1280,
    segundos: 31,
    origem: {
      arquivo: "rizzo-os/videos/ar-veo-rizzoos/entrega/ar-veo-rizzoos-r1.mp4",
      sha256: "2b9bc494f3ec848d62012e93f65f0f0a3141f939c14860d7cd60ecc9b9cc8af0",
    },
  },
  // 2026-12-23 — pedido do cliente: "publique esse e coloque no site e landing". O Raphael explica os
  // Códigos da semana, na linha do ticket; entra na home e na /para-medicos (content/video-codigos.ts). O MP4 é
  // a própria entrega aprovada, byte a byte (1080×1920): é o arquivo que as redes baixam, com a capa em
  // `codigos-da-semana-capa.jpg`. No navegador o WebM de 720 vem antes. A capa é a aprovada para as redes, não o quadro 0.
  "codigos-da-semana": {
    mp4: "/video/casa/codigos-da-semana.mp4",
    webm: "/video/casa/codigos-da-semana.webm",
    poster: "/video/casa/codigos-da-semana.webp",
    alt: "Vídeo em que Raphael Rizzo explica os Códigos da semana: a mensagem do paciente que veio do anúncio do Google traz um código, a clínica marca os que viraram consulta e as campanhas são otimizadas para esse perfil de público",
    largura: 1080,
    altura: 1920,
    segundos: 43,
    origem: {
      arquivo: "ar-codigos-da-semana-linha-do-ticket-amostra-4-sem-pergunta.mp4 (entrega de 2026-12-23, canal ar)",
      sha256: "7c803536f8a6445504caa540d9237b1625b0231bae523f6cce221ffde23e5f60",
    },
  },
  // 2026-12-26: os clipes de trabalho da agência (dono). Só MP4: toca em todo navegador e aqui sai menor que o WebM.
  "clipe-sites": {
    mp4: "/video/casa/clipe-sites.mp4",
    poster: "/video/casa/clipe-sites.webp",
    alt: "Clipe de 28 segundos com sites de médicos e clínicas feitos pela Agência Rizzo, a resposta do Google que cita o site de um cliente e a curva de impressões na pesquisa",
    largura: 720,
    altura: 1280,
    segundos: 28,
    origem: { arquivo: "ar-clipe-sites-9x16-r3.mp4 (entrega de 2026-12-26, canal ar)", sha256: "9e05055e895c76e14a9ee8e8d74aca5cd59c9006477699f63bbd587c1c4cb714" },
  },
  "clipe-anuncios": {
    mp4: "/video/casa/clipe-anuncios.mp4",
    poster: "/video/casa/clipe-anuncios.webp",
    alt: "Clipe de 28 segundos com anúncios feitos pela Agência Rizzo no Google, no Instagram e no Facebook, e os relatórios das campanhas",
    largura: 720,
    altura: 1280,
    segundos: 28,
    origem: { arquivo: "ar-clipe-anuncios-9x16-r2.mp4 (entrega de 2026-12-26, canal ar)", sha256: "c3483eb8babb94bd364eae27b5cab55342a4988eb4225052a427a0670e3e481c" },
  },
  "clipe-tv-recepcao": {
    mp4: "/video/casa/clipe-tv-recepcao.mp4",
    poster: "/video/casa/clipe-tv-recepcao.webp",
    alt: "Clipe de 28 segundos com a TV da recepção: trânsito, previsão do tempo, chamada de senha, encaixe disponível e conteúdo da clínica",
    largura: 720,
    altura: 1280,
    segundos: 28,
    origem: { arquivo: "ar-clipe-tv-recepcao-9x16-r2.mp4 (entrega de 2026-12-26, canal ar)", sha256: "8899676c18fd85b7e11ba52d1470b3e7de7b2f91af2003237386e52377995756" },
  },
  "clipe-reels": {
    mp4: "/video/casa/clipe-reels.mp4",
    poster: "/video/casa/clipe-reels.webp",
    alt: "Clipe de 28 segundos com Reels feitos pela Agência Rizzo: médicos em vídeo, mascote em 3D, joguinho de vacina, massinha em 3D e animações de saúde",
    largura: 720,
    altura: 1280,
    segundos: 28,
    origem: { arquivo: "ar-clipe-reels-9x16-r4.mp4 (entrega de 2026-12-27, canal ar)", sha256: "94a9fa2286f89a96ab3ccd83c4ea5c5e687a5414083d6ea7ea80d3e52ec34ca9" },
  },
  "clipe-artes": {
    mp4: "/video/casa/clipe-artes.mp4",
    poster: "/video/casa/clipe-artes.webp",
    alt: "Clipe de 28 segundos com artes feitas pela Agência Rizzo: outdoor, porta do aeroporto, sacola, pasta, posts, stories e destaques do Instagram",
    largura: 720,
    altura: 1280,
    segundos: 28,
    origem: { arquivo: "ar-clipe-artes-9x16-r3.mp4 (entrega de 2026-12-27, canal ar)", sha256: "1736c06a9e529440f98d14ec0f62b77adae3d459a04a52ffab7385a0856aa332" },
  },
} satisfies Record<string, VideoCasa>;

export type IdVideoCasa = keyof typeof VIDEOS_CASA;
