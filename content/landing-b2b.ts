// A LANDING B2B — o pitch pra clínica com vários médicos, policlínica e hospital
// pequeno, nas duas URLs que os anúncios de Pesquisa apontam (campanha
// 24144746065, grupos "Clínicas" e "Hospitais e policlínicas"):
// `/cartas/clinicas-e-consultorios` e `/cartas/rede-hospitalar`. Plano e régua:
// rizzo-os → docs/AQUISICAO_AR_MAPA.md §15.5 · o pitch: rizzo-os →
// docs/DIFERENCIAIS_PITCH_MAPA.md §2 (as 3 promessas), §4 (o top 7), §5 (a régua
// de honestidade) e §12 (o que o código sustenta).
//
// O que mora AQUI é só o que é novo (lede de venda, os blocos, a prova curada, os
// passos). O H1, a meta, o FAQ e o "quando não" continuam LIDOS do registro da
// rota em `content/cartas.ts` (uma fonte só: a SERP, o `FAQPage` e a imagem de
// compartilhamento não mudam).
//
// Régua de cada frase (a origem de cada bloco está no comentário dele):
//   · a lista do dono de 2026-12-07 ("as coisas que nós fazemos que são muito
//     boas") é o eixo; nenhum bloco entra sem lastro no rizzo-os;
//   · fora, de propósito: "monitoramento 24h" (§5.3), automação de WhatsApp
//     como recurso (§5.2), "o Google otimiza por paciente que marcou" (CRM
//     ação "Agendou consulta" é secundária, fora da meta de lance; a MEDIÇÃO por
//     campanha entra, ver o bloco), número de clientes (nenhum aqui: a tarja de atributos
//     e /clientes já dizem), promessa de resultado (CFM), preço (regra 4);
//   · nenhum bloco passa de 3 linhas (§11.4 do mapa: bloco > carta).

export type BlocoB2B = { t: string; d: string };
export type GrupoB2B = { rot: string; titulo: string; blocos: BlocoB2B[] };

export type LandingB2B = {
  /** O registro da rota em content/cartas.ts. */
  slug: "clinicas-e-consultorios" | "rede-hospitalar";
  kicker: string;
  /** O abre-alas de venda, sob o H1 do registro. */
  lede: string;
  /** Pra quem é, numa linha (o teste das 3 sócias, §11.1 do mapa). */
  praQuem: string;
  /** Clientes cuja peça vira prova, pelo nome EXATO de content/portfolio.ts. */
  prova: string[];
  provaTitulo: string;
};

/**
 * Os quatro grupos, iguais nas duas páginas: velocidade, organização, mídia e
 * legislação, que é como o dono pediu o pitch ("velocidade, organização, dados,
 * legislação"). O orgânico fecha porque é a tese de custo: menos clique pago.
 */
export const GRUPOS_B2B: GrupoB2B[] = [
  {
    rot: "Velocidade",
    titulo: "O que muda na clínica muda em todo lugar, no mesmo passo",
    blocos: [
      {
        // Dono, 2026-12-07: "rapidez em trocar endereço, convênio, telefone, corpo clínico de todos os lugares".
        t: "Telefone, convênio, endereço ou médico novo",
        d: "Você avisa uma vez. A gente troca no site, no perfil do Google, nas redes e na TV da recepção, de uma vez, sem a informação velha ficar esquecida em algum canto.",
      },
      {
        // rizzo-os → CN_AGENDA_VIVA_MAPA (no ar no CMC desde 13/10) · AGENDA_VIVA_PO_IM_MAPA (PO e IM).
        t: "O story do dia sai da agenda do dia",
        d: "A recepção diz quem atende hoje e o story sai de manhã com os médicos da casa. Se ninguém responde, não sai nada: nunca uma agenda inventada.",
      },
      {
        // DIFERENCIAIS §3.1 + §12.3 (35 clientes decidindo as próprias peças em 30 dias).
        t: "Aprovação no celular, entre um atendimento e outro",
        d: "O aviso chega no telefone e abre já na peça certa. Cada profissional aprova só o que é dele; ninguém precisa de reunião pra liberar o mês.",
      },
      {
        // DIFERENCIAIS §3.10 (sem "24h", §5.3).
        t: "Nenhuma avaliação fica sem resposta",
        d: "A avaliação do Google chega com a resposta rascunhada no tom da clínica. Nota baixa não sai no automático: passa por gente, e a gestão fica sabendo.",
      },
    ],
  },
  {
    rot: "Organização",
    titulo: "O ano inteiro escrito, e a casa inteira dentro dele",
    blocos: [
      {
        // DIFERENCIAIS §3.2 + §12.4 ("o doc planejamento estratégico é a base de tudo").
        t: "Mapa estratégico do ano, peça por peça",
        d: "O planejamento de 12 meses fica aberto pra gestão desde o primeiro dia, com o calendário de datas da saúde. Cada peça publicada carrega o link do post no ar.",
      },
      {
        // Lede do registro + dono, 2026-12-07: "o médico que não quer, não usamos".
        t: "O corpo clínico vira canal",
        d: "Cada médico com página, conteúdo e voz próprios dentro da marca da clínica. E quem não quer aparecer não aparece: nada sai com o rosto ou o nome de quem não autorizou.",
      },
      {
        // Dono, 2026-12-07: "capacidade de desenvolver material sem os médicos".
        t: "O conteúdo não para quando o médico está no centro cirúrgico",
        d: "A produção sai do planejamento, do corpo clínico e do que a casa já tem. O médico entra quando quer gravar ou revisar, não como gargalo do mês.",
      },
      {
        // Dono, 2026-12-07: "peças gráficas, outdoors". Prova no acervo: outdoor da Policlínica Corrente.
        t: "Da tela ao outdoor, a mesma linha visual",
        d: "Folder, cartão, outdoor e a TV da sala de espera saem do mesmo pacote visual das redes e do site. A clínica parece uma só em todo lugar.",
      },
    ],
  },
  {
    rot: "Mídia",
    titulo: "Campanha por linha de serviço, ajustada toda semana",
    blocos: [
      {
        // Dono: "granularidade das campanhas" + DIFERENCIAIS §3.4 / §12.2 (segmentação à vista, pausa pelo app).
        t: "Uma campanha por especialidade",
        d: "A verba vai pra linha de serviço que tem agenda pra encher, não pra marca em bloco. Lotou? A gestão pausa pelo app e religa quando quiser paciente de novo.",
      },
      {
        // Dono: "palavra negativa semanal" · rizzo-os → ROTINAS_MAPA §R5 (sessão semanal do Google Ads).
        t: "Toda semana, o que não é paciente sai",
        d: "Os termos que dispararam o anúncio são revistos toda semana. Busca de emprego, de curso, de outra cidade vira palavra negativa e para de gastar.",
      },
      {
        // Dono: "novos criativos semanais" · CLAUDE.md do rizzo-os §🔧 "Meta sempre fresca" (META_ADS_EDICAO_AGENTE_MAPA §14.4).
        t: "Criativo novo no Instagram toda semana",
        d: "Quem anuncia no Meta ganha anúncio novo toda semana, a partir do que a clínica já publicou. O público não cansa da mesma peça.",
      },
      {
        // Dono: "parte fiscal, boletos" · DIFERENCIAIS §3.5.
        t: "A verba é da clínica, e o boleto fica à vista",
        d: "O dinheiro do anúncio sai direto pro Google e pro Meta, sem repasse. Boleto e nota fiscal ficam no app, e o saldo avisa antes de acabar.",
      },
    ],
  },
  {
    rot: "Dados e legislação",
    titulo: "Tudo medido num lugar só, e nada fora do CFM",
    blocos: [
      {
        // Dono: "big data e hub com o RizzoOS" · DIFERENCIAIS §12.3 (GA4, Search Console, GMB e Ads ligados).
        t: "Os números da clínica numa tela",
        d: "Google Ads, Meta, Google Analytics, Search Console e o perfil do Google no mesmo relatório, campanha por campanha e unidade por unidade.",
      },
      {
        // Dono, 2026-12-07 ("vc cortou sem necessidade"): o código curto do CRM plugado está no ar em 29 sites
        // desde 02/12 (rizzo-os → CRM_CODIGO_CURTO_MAPA §5.8.6). A ação "Agendou consulta" é SECUNDÁRIA, valor 0,
        // fora da meta de lance (§5.7.4): a casa MEDE o agendamento por campanha; o Google ainda não dá lance por ele.
        t: "Você sabe qual anúncio virou consulta",
        d: "A recepção cola no RizzoOS o código que chega na conversa do paciente, e o agendamento volta pro Google Ads ligado à campanha que o trouxe. A conta deixa de ser clique e passa a ser consulta marcada.",
      },
      {
        // Dono: "trava de CFM" · DIFERENCIAIS §3.8 + §12.1 (a regra mora na geração; validador + revisão por cima).
        t: "A regra do CFM é trava, não lembrete",
        d: "O texto já nasce dentro do Manual de Publicidade Médica: sem promessa de resultado, sem antes e depois, com o responsável técnico. E a equipe confere antes de sair.",
      },
      {
        // Dono: "trava de IA" · DIFERENCIAIS §3.9 (consentimento por profissional, trava no motor).
        t: "Inteligência artificial com autorização",
        d: "A IA não gera o rosto de nenhum médico sem a autorização dele, registrada. Não é um aviso na tela: sem consentimento, o sistema não faz.",
      },
    ],
  },
  {
    rot: "Orgânico",
    titulo: "Menos clique pago, mais paciente que chega pela busca",
    blocos: [
      {
        // Dono: "foco no orgânico e em IA para diminuir custo de tráfego pago" · posição das duas cartas (página por linha).
        t: "Uma página por linha de serviço",
        d: "Quem pesquisa um exame ou uma cirurgia cai na página daquilo, não numa lista de especialidades. É o que faz o Google mostrar a clínica sem cobrar o clique.",
      },
      {
        t: "Pronta pra ser citada pelas IAs",
        d: "ChatGPT, Gemini e a busca do Google com IA citam trecho, não página. Site organizado por pergunta e perfil do Google em ordem é o que entra na resposta.",
      },
      {
        t: "Anúncio pra acelerar, não pra sustentar",
        d: "Com a base orgânica de pé, a campanha paga entra onde a agenda pede, e a clínica não fica refém da verba pra aparecer.",
      },
    ],
  },
];

export const LANDINGS_B2B: Record<LandingB2B["slug"], LandingB2B> = {
  "clinicas-e-consultorios": {
    slug: "clinicas-e-consultorios",
    kicker: "Marketing para clínicas e policlínicas",
    lede: "Médico que entra, convênio que muda, agenda que lota numa especialidade e sobra na outra. A gente cuida do marketing da clínica no ritmo da casa: do story de hoje ao planejamento do ano.",
    praQuem: "Pra clínica com vários médicos, policlínica e centro de diagnóstico, de uma unidade ou de várias.",
    // Nomes publicados no acervo (content/portfolio.ts), perfil do anúncio (AQUISICAO_AR_MAPA §15.2).
    prova: ["Policlínica Corrente", "InMed – Instituto de Medicina e Diagnóstico", "Centro Médico Navegantes", "Clínica Cirúrgica Taguatinga"],
    provaTitulo: "Clínicas que já trabalham assim",
  },
  "rede-hospitalar": {
    slug: "rede-hospitalar",
    kicker: "Marketing para hospitais e policlínicas",
    lede: "Cada linha de serviço disputa um mercado: o pronto atendimento, a maternidade, a cirurgia eletiva. A gente organiza o marketing do hospital por linha, com o corpo clínico como canal e a gestão vendo tudo.",
    praQuem: "Pra hospital de pequeno e médio porte, policlínica e casa de saúde, na capital ou no interior.",
    prova: ["Casa de Saúde de Remanso", "Daher Hospital Lago Sul", "Policlínica Corrente", "Hospital Edmundo Fernandes"],
    provaTitulo: "Hospitais e policlínicas que já trabalham assim",
  },
};

/** Os 3 passos do começo (§11.4-4 do mapa: a oferta clara, sem preço no site). */
export const PASSOS_B2B: BlocoB2B[] = [
  { t: "Uma conversa de 15 minutos", d: "No WhatsApp, com o Mateus. Você conta como a clínica está hoje; ninguém pede reunião." },
  { t: "A gente olha o que já existe", d: "Site, perfil do Google, redes e campanhas, antes de falar em escopo." },
  { t: "O ano entra no app", d: "Fechado o escopo, o planejamento de 12 meses abre pra gestão e a produção começa." },
];

export const B2B_CTA = {
  titulo: "Vamos olhar a sua clínica?",
  apoio: "Uma conversa de 15 minutos com o Mateus, sem compromisso.",
};
