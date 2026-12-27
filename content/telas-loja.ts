// As fileiras da /para-medicos em telas, como os prints de uma loja de app (pedido do dono,
// 2026-12-26). Uma frase por tela, a peça em uso embaixo, especialidade e praça, sem nome nem logo
// de cliente. Só entra recurso que existe no RizzoOS e número com fonte e data.
export type TelaLoja = {
  id: string;
  /** celular = moldura no amarelo; tv = cena inteira no chumbo (TV, computador). */
  aparelho: "celular" | "tv";
  frase: string;
  linha: string;
  imagem: string;
  largura: number;
  altura: number;
  alt: string;
  video?: string;
  /** Vídeo inteiro (clipe de 28 s ou reel): toca com som e controles, uma vez, e abre em tela cheia. */
  clipe?: boolean;
};
const T = "/para-medicos/telas/";
/** Celular, com a imagem já na proporção exata da moldura. */
const cheio = { aparelho: "celular", largura: 540, altura: 886 } as const;
/** O clipe de trabalhos abre a fileira (dono, 2026-12-26). O MP4 é o mesmo da home (content/videos-casa.ts). */
const clipe = { ...cheio, clipe: true, linha: "Clipe de 28 segundos, com som" } as const;
/** Reel de cliente já publicado (os da v02), sem o logo e sem a cartela final: aqui a peça vai sem nome. */
const reel = (id: string) => ({ ...cheio, clipe: true, id: `reel-${id}`, imagem: `${T}tela-reel-${id}.webp`, video: `/para-medicos/reels/reel-${id}.mp4` }) as const;
const tv = { aparelho: "tv", largura: 600, altura: 800 } as const;

export const TELAS_LOJA: Record<string, { telas: TelaLoja[]; nota: string }> = {
  videos: {
    telas: [
      { ...clipe, id: "clipe-reels", frase: "Reels, do médico ao mascote em 3D", imagem: `${T}tela-clipe-reels.webp`, video: "/video/casa/clipe-reels.mp4", alt: "Apresentadora da Agência Rizzo com uma placa de embarque: Reels novos" },
      { ...clipe, id: "clipe-tv", frase: "A TV da recepção, ligada", imagem: `${T}tela-clipe-tv-recepcao.webp`, video: "/video/casa/clipe-tv-recepcao.mp4", alt: "Apresentadora da Agência Rizzo com uma placa de embarque: TV da recepção" },
      { ...cheio, id: "mascote", frase: "Reels sem você gravar toda semana", linha: "Mascote em 3D · Vacinação, Pará", imagem: `${T}tela-mascote.webp`, video: `${T}tela-mascote.mp4`, alt: "Celular com um reel do mascote em 3D de um centro médico: um pássaro de jaleco branco que pousa no balcão da sala de vacinas, abre as asas e acena" },
      { ...reel("laringe"), frase: "Exame explicado em animação", linha: "Otorrinolaringologia · Brasília/DF", alt: "Reel animado sobre a nasofibroscopia, com o desenho do nariz e da faringe" },
      { ...reel("pernas"), frase: "Legenda que acompanha a fala", linha: "Angiologia · Goiânia/GO", alt: "Reel sobre pernas pesadas no fim do dia, com legenda grande no meio da tela" },
      { ...reel("catarata"), frase: "Um desenho para cada sintoma", linha: "Oftalmologia · Brasília/DF", alt: "Reel desenhado sobre os sinais da catarata, com a pergunta Visão embaçada?" },
      { ...reel("mastologista"), frase: "A dúvida da paciente vira reel", linha: "Clínica médica · Brasília/DF", alt: "Reel sobre quando procurar o mastologista, com uma mulher no café da manhã" },
      { ...reel("noite"), frase: "A cena que o paciente já viveu", linha: "Clínica médica · Corrente/PI", alt: "Reel sobre acordar várias vezes à noite, com um homem sentado na cama" },
      { ...reel("texto"), frase: "Um reel inteiro só com texto", linha: "Urologia · Brasília/DF", alt: "Reel em texto animado: Mais comprimido não significa mais ereção" },
      { ...tv, id: "transito", frase: "O trânsito da volta para casa, ao vivo", linha: "Clínica médica · Brasília/DF", imagem: `${T}tela-transito.webp`, video: `${T}tela-transito.mp4`, alt: "TV em pé na recepção com o tempo de carro da clínica até cinco regiões de Brasília" },
      { ...tv, id: "senha", frase: "A recepção chama a senha pela TV", linha: "Tela de exemplo", imagem: `${T}tela-senha.webp`, video: `${T}tela-senha.mp4`, alt: "TV em pé na recepção chamando a senha A042 para o Consultório 3" },
      { ...tv, id: "encaixe", frase: "Abriu vaga? A TV avisa na hora", linha: "Tela de exemplo", imagem: `${T}tela-encaixe.webp`, video: `${T}tela-encaixe.mp4`, alt: "TV em pé na recepção com o aviso de encaixe disponível em dermatologia" },
      { ...tv, id: "tempo", frase: "A previsão do tempo entre os seus vídeos", linha: "Clínica médica · Brasília/DF", imagem: `${T}tela-tempo.webp`, video: `${T}tela-tempo.mp4`, alt: "TV em pé na recepção com a temperatura de Brasília e a previsão das próximas horas" },
    ],
    nota: "Trânsito (TomTom) e tempo (Open-Meteo) de 26/12/2026, em Brasília. Senha e encaixe são exemplos. Recepção em cena ilustrativa.",
  },
  sites: {
    telas: [
      { ...clipe, id: "clipe-sites", frase: "Sites novos, de várias especialidades", imagem: `${T}tela-clipe-sites.webp`, video: "/video/casa/clipe-sites.mp4", alt: "Apresentadora da Agência Rizzo com uma placa de embarque: Sites no ar" },
      { ...cheio, id: "google", frase: "O Google cita o site na resposta", linha: "Urologia · Brasília/DF", imagem: `${T}tela-google.webp`, alt: "Celular com uma pesquisa no Google em que o site de um urologista aparece como fonte da resposta" },
      { ...cheio, id: "impressoes", frase: "Mais vezes no Google, mês a mês", linha: "Urologia · Porto Alegre/RS", imagem: `${T}tela-impressoes.webp`, video: `${T}tela-impressoes.mp4`, alt: "Relatório com as vezes que um site de urologia apareceu no Google por mês: 135 em março e 8.188 em dezembro de 2026, até o dia 24" },
      { ...tv, id: "dupla", frase: "O mesmo cuidado no computador e no celular", linha: "Dermatologia · Goiânia/GO", imagem: `${T}tela-dupla.webp`, alt: "Site de dermatologia aberto no computador e no celular" },
      { ...cheio, id: "whats", frase: "A consulta começa no WhatsApp", linha: "Medicina reprodutiva · Brasília/DF", imagem: `${T}tela-whats.webp`, alt: "Celular com um site de medicina reprodutiva e o botão Agende sua consulta" },
      { ...cheio, id: "teste", frase: "Teste interativo dentro do site", linha: "Oftalmologia · Brasília/DF", imagem: `${T}tela-teste.webp`, alt: "Celular com um teste de cores de Ishihara dentro do site de um hospital de olhos" },
      { ...cheio, id: "desenho", frase: "Procedimento explicado com desenho", linha: "Angiologia · Brasília/DF", imagem: `${T}tela-desenho.webp`, alt: "Celular com o desenho da escleroterapia com espuma no site de uma clínica de angiologia" },
      { ...cheio, id: "pagina", frase: "A primeira tela já diz o que você trata", linha: "Cirurgia da mão · Porto Alegre/RS", imagem: `${T}tela-pagina.webp`, alt: "Celular com a página inicial de um cirurgião de mão e a lista do que ele trata" },
    ],
    nota: "Pesquisa feita em 26/12/2026. A resposta do Google muda com o tempo e com quem pesquisa. Relatório: Google Search Console, março a 24 de dezembro de 2026. Aparecer não é o mesmo que receber visita. Pessoas em imagem ilustrativa.",
  },
  redes: {
    telas: [
      { ...clipe, id: "clipe-artes", frase: "Artes, do post ao outdoor", imagem: `${T}tela-clipe-artes.webp`, video: "/video/casa/clipe-artes.mp4", alt: "Apresentadora da Agência Rizzo com uma placa de embarque: Artes novas" },
      { ...cheio, id: "vasectomia", frase: "Post que responde a dúvida do paciente", linha: "Urologia · Brasília/DF", imagem: `${T}tela-vasectomia.webp`, alt: "Post que pergunta se o clipe da vasectomia apita no aeroporto" },
      { ...cheio, id: "injecao", frase: "Carrossel que explica o procedimento", linha: "Oftalmologia · Brasília/DF", imagem: `${T}tela-injecao.webp`, alt: "Capa de carrossel sobre injeções intravítreas, com o desenho do olho por dentro" },
      { ...cheio, id: "fruta", frase: "O dia a dia do paciente vira assunto", linha: "Clínica médica · Brasília/DF", imagem: `${T}tela-fruta.webp`, alt: "Post sobre diabetes e fruta, com frutas variadas em fundo verde" },
      { ...cheio, id: "pele", frase: "A data do mês com o olhar da especialidade", linha: "Dermatologia · Brasília/DF", imagem: `${T}tela-pele.webp`, alt: "Post de Novembro Azul sobre sinais de alerta na pele" },
      { ...cheio, id: "story", frase: "Stories na cor da sua marca", linha: "Ginecologia · Araguaína/TO", imagem: `${T}tela-story.webp`, alt: "Story de ginecologia sobre o cuidado da puberdade ao climatério" },
      { ...cheio, id: "cigarro", frase: "Uma ideia visual em cada peça", linha: "Cirurgia oncológica · Rio de Janeiro/RJ", imagem: `${T}tela-cigarro.webp`, alt: "Post do dia de combate ao fumo com um cigarro sobre um traço que lembra fumaça" },
    ],
    nota: "Imagens ilustrativas.",
  },
  campanha: {
    telas: [
      { ...clipe, id: "clipe-anuncios", frase: "Anúncios que já rodaram", imagem: `${T}tela-clipe-anuncios.webp`, video: "/video/casa/clipe-anuncios.mp4", alt: "Apresentadora da Agência Rizzo com uma placa de embarque: Anúncios no ar" },
      { ...cheio, id: "busca", frase: "O anúncio aparece para quem já procura", linha: "Vacinação · Pará", imagem: `${T}tela-busca.webp`, alt: "Celular com um anúncio de vacinação no topo da pesquisa do Google" },
      { ...cheio, id: "cliques", frase: "Os cliques do anúncio, mês a mês", linha: "Cardiologia · Pará", imagem: `${T}tela-cliques.webp`, video: `${T}tela-cliques.mp4`, alt: "Relatório com os cliques de anúncio por mês em 2026: 1.108 em agosto, 1.232 em setembro, 1.416 em outubro e 2.373 em novembro" },
      { ...cheio, id: "mito", frase: "Vídeo feito para virar anúncio", linha: "Oftalmologia · Brasília/DF", imagem: `${T}tela-mito.webp`, video: `${T}tela-mito.mp4`, alt: "Celular com um vídeo de anúncio que desfaz um mito da cirurgia refrativa: O grau volta" },
      { ...cheio, id: "banner", frase: "Banner no site que o paciente lê", linha: "Vacinação · Pará", imagem: `${T}tela-banner.webp`, alt: "Banner de sala de vacinação no meio de uma página de notícia" },
      { ...cheio, id: "conversas", frase: "As conversas que vieram do anúncio", linha: "Soma de contas de clientes", imagem: `${T}tela-conversas.webp`, video: `${T}tela-conversas.mp4`, alt: "Relatório com 538 conversas no WhatsApp vindas de anúncio, de 6 a 25 de dezembro de 2026" },
    ],
    nota: "Cliques: relatórios da agência, Meta Ads, agosto a novembro de 2026; em novembro a verba também subiu. Conversas: Meta Ads, 6 a 25/12/2026. Página do banner em montagem ilustrativa.",
  },
};
