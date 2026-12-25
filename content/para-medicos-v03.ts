// O texto próprio da landing na linha do kit "Zero fricção" (dono, 2026-12-22: "vamos colocar a
// landing page no bojo"), que nasceu como v03 e é a /para-medicos desde o mesmo dia. Os demais
// textos moram em content/para-medicos.ts; de texto novo só entra a assinatura
// dos banners, que é o mote público da agência (dono, 2026-12-21).
export const ASSINATURA_V03 = { nome: "Agência Rizzo.", mote: "Zero fricção." };

/**
 * Os quatro serviços da PEÇA (dono, 2026-12-22), na mesma ordem e com os mesmos nomes: o anúncio
 * simula este menu, então o que ele mostra tem de existir aqui. As opções (`niveis`) são o 2º passo, só dos
 * serviços marcados (dono, mesmo dia: "não ficou claro que tem possibilidade de escolher item" e "ficou
 * espremido"); `curto` é o que cabe no botão, `rotulo` é o que o leitor de tela diz. `blocos` são os ids do funil
 * do RizzoOS (os mesmos de BLOCOS_MONTAGEM); a rota de envio traduz.
 */
export const DESTINOS_V03: { id: string; rotulo: string; niveis: { id: string; rotulo: string; curto: string; blocos: { id: string; nivel?: string }[] }[] }[] = [
  {
    id: "site",
    rotulo: "Site e landing pages",
    niveis: [
      { id: "pagina_unica", rotulo: "Uma página só", curto: "Uma página", blocos: [{ id: "site", nivel: "pagina_unica" }] },
      { id: "site_completo", rotulo: "Site completo", curto: "Site completo", blocos: [{ id: "site", nivel: "site_completo" }] },
    ],
  },
  {
    id: "trafego",
    rotulo: "Tráfego pago",
    niveis: [
      { id: "os_dois", rotulo: "Google, Instagram e Facebook", curto: "Google e Meta", blocos: [{ id: "google" }, { id: "meta" }] },
      { id: "google", rotulo: "Só Google", curto: "Só Google", blocos: [{ id: "google" }] },
      { id: "meta", rotulo: "Só Instagram e Facebook", curto: "Só Meta", blocos: [{ id: "meta" }] },
    ],
  },
  {
    id: "redes",
    rotulo: "Redes sociais",
    niveis: [
      { id: "1_post", rotulo: "1 post por semana", curto: "1 post por semana", blocos: [{ id: "redes", nivel: "1_post" }] },
      { id: "2_posts", rotulo: "2 posts por semana", curto: "2 posts por semana", blocos: [{ id: "redes", nivel: "2_posts" }] },
      { id: "constante", rotulo: "Reels, carrosséis e stories toda semana", curto: "Reels e stories", blocos: [{ id: "redes", nivel: "constante" }] },
    ],
  },
  {
    id: "videos",
    rotulo: "Vídeos",
    niveis: [
      { id: "edicao", rotulo: "Eu gravo e vocês editam", curto: "Eu gravo, vocês editam", blocos: [{ id: "videos", nivel: "edicao" }] },
      { id: "animacoes", rotulo: "Animações", curto: "Animações", blocos: [{ id: "videos", nivel: "animacoes" }] },
    ],
  },
];

/** O pedido como compra de passagem, em três passos (dono, 2026-12-22). */
export const PASSAGEM_V03 = {
  destino: { rotulo: "Destino", pergunta: "O que você precisa?", dica: "Escolha um ou mais.", escolher: "Escolher", escolhido: "Escolhido" },
  classe: { rotulo: "Classe", pergunta: "Como você quer?", tipo: "O projeto é", medico: "Para médico(a)", clinica: "Para clínica ou hospital" },
  origem: { rotulo: "Origem", especialidade: "Especialidade", cidade: "Cidade e estado" },
  passageiro: { rotulo: "Passageiro", pergunta: "Em nome de quem?" },
  enviar: "Receber proposta",
};

export const CARTAO_V03 = {
  title: "Cartão de embarque",
  titulo: "Pedido recebido.",
  rotulo: "Cartão de embarque",
};

/** Os trilhos à vista na v03 (dono, 2026-12-22: 4 no lugar de 8): um por serviço do menu acima, na
 *  ordem do registro. O resto do acervo fica em "Ver o portfólio completo". */
export const TRILHOS_V03 = ["sites", "videos", "redes", "campanha"] as const;

/** O pedido tem três passos; a montagem anterior tinha "quatro perguntas" (dono, 2026-12-22). */
export const FECHO_V03 = "Três passos e a proposta chega no seu e-mail.";
export const SAIR_V03 = "São três passos e ela chega no seu e-mail.";

/** A barra de autoridade do herói: parceiro do Google e recomendada pelo SBH
 *  (dono, 2026-12-22). A Meta entra quando a casa tiver o selo dela. */
export const PARCEIROS_V03 = { google: "Parceiro", sbh: "Recomendado por" };

/**
 * A apresentadora (dono, 2026-12-25: "Levar para a página"). No herói ela estende a mão pro formulário, e cada
 * serviço marcado vira um bilhete na mão dela; no fim, com o envio confirmado, ela sorri e o avião decola.
 * `noHeroi` desliga só o herói: é a chave da comparação, uma semana com ela e uma sem.
 * `mao` é a ordem da pilha, de cima pra baixo: o bilhete mais largo não fica na altura do rosto.
 */
export const APRESENTADORA_V03 = {
  noHeroi: true,
  alt: "Apresentadora da Agência Rizzo, de uniforme, com a mão estendida para o formulário",
  altFim: "Apresentadora da Agência Rizzo, de uniforme, sorrindo",
  bilhete: "Proposta em 1 minuto",
  mao: ["redes", "trafego", "site", "videos"],
};
