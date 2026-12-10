// As 6 cartas — o conteúdo editorial do site (camada 1 do mapa).
// Esqueleto canônico (rizzo-os → docs/SITE_MANIFESTO_MAPA.md §2):
// posição → como fazemos → RizzoOS → "quando NÃO contratar" → FAQ → conversa.
// Régua de tom: auto-referência zero; CFM-safe (zero promessa de resultado/número
// inventado); claims verificáveis. Headline: 3 linhas, última em acento (A5).

export interface Carta {
  slug: string;
  num: string;
  midia: string;
  /**
   * "midia" = uma das 6 mídias da casa; entra na grade "O que pensamos de cada mídia"
   * da home. "segmento" = recorte de público (rede hospitalar), que segue o MESMO
   * esqueleto mas não é mídia — fica fora daquela grade pra não desmentir o título dela.
   * "guia" = conteúdo de orientação (como escolher agência) — mesmo esqueleto, mas não
   * é mídia nem recorte de público; fica fora das duas grades e é linkada por parágrafo.
   * Ausente = "midia" (as 6 originais não precisaram mudar).
   */
  eixo?: "midia" | "segmento" | "guia";
  titulo: string; // <title>/H1 SEO
  descricao: string; // meta description
  cardP: string; // frase-posição no card da home
  head: [string, string, string]; // headline 3 linhas (última em acento teal)
  lede: string;
  posicao: string[]; // parágrafos "o que pensamos"
  como: { t: string; d: string }[];
  os: string; // parágrafo do bloco RizzoOS
  quandoNaoTitulo: string;
  quandoNao: string[]; // parágrafos honestos
  faq: { q: string; a: string }[];
  waText: string;
}

export const CARTAS: Carta[] = [
  {
    slug: "site-seo",
    num: "01",
    midia: "Site & SEO",
    titulo: "Site e SEO para Médicos",
    descricao:
      "O site voltou a ser o centro do marketing médico: é ele que o Google lê e que as IAs citam. Como construímos sites médicos rápidos, estruturados e encontráveis.",
    cardP: "O site voltou a ser o centro. Agora ele responde ao Google. E às IAs.",
    head: ["O site voltou", "a ser o centro.", "Agora com as IAs."],
    lede: "Durante anos, o site do médico foi tratado como cartão de visita: fazia, esquecia. Esse tempo acabou. Hoje ele é o órgão central do seu marketing.",
    posicao: [
      "Quando um paciente pergunta ao Google ou a uma inteligência artificial “qual o melhor especialista em…?”, a resposta sai do que essas máquinas conseguem ler. Elas leem estrutura: velocidade, organização, conteúdo verdadeiro e consistente. Site lento, montado em plataforma genérica e sem manutenção técnica, simplesmente não entra na conversa.",
      "Por isso deixamos de desenvolver sites em WordPress e passamos a construir em Next.js ou React pré-renderizado, hospedados na Vercel: páginas que saem do servidor prontas, carregam em milissegundos e entregam ao Google e às IAs exatamente o que elas precisam pra entender quem você é (especialidades, procedimentos, endereços, dúvidas respondidas).",
      "E tem um efeito colateral que pouca gente conta: site rápido e bem estruturado barateia o seu anúncio. O Índice de Qualidade do Google premia quem entrega boa experiência: o mesmo orçamento passa a render mais.",
    ],
    como: [
      { t: "Base técnica de verdade", d: "Next.js ou React pré-renderizado, na Vercel: carregamento em milissegundos em qualquer cidade e zero plugin quebrando." },
      { t: "Estrutura que máquina lê", d: "Dados organizados por especialidade, procedimento e unidade (schema.org), sitemap limpo, cada página com sua função: o formato que Google e IAs entendem." },
      { t: "Conteúdo que responde ao paciente", d: "As páginas nascem das perguntas reais da sua especialidade: o que as pessoas buscam é o que o site responde, com a sua voz e dentro do CFM." },
      { t: "Medição e evolução contínua", d: "Search Console e Analytics dizem o que sobe e o que falta; o site nunca fica parado: vira rotina mensal, não projeto de gaveta." },
    ],
    os: "O conteúdo do seu site não sai de achismo: o RizzoOS cruza tendências e dados de busca da sua especialidade pra dizer o que o site precisa responder, e os relatórios mensais de site chegam pra você dentro dele, sem planilha.",
    quandoNaoTitulo: "Quando NÃO refazer o site",
    quandoNao: [
      "Se o seu site atual já carrega rápido, rankeia bem e converte consulta, refazer agora é vaidade. A gente te diz isso na cara e mexe só no que precisa.",
      "E se a ideia é “só um site bonito” pra ter um endereço no ar, sem conteúdo nem manutenção, também não é com a gente: site sem estrutura viva não aparece. E a gente não vende fachada.",
    ],
    faq: [
      { q: "Em quanto tempo o site começa a rankear?", a: "SEO é construção: os primeiros movimentos aparecem em semanas, posições relevantes levam meses. Depende da concorrência da especialidade e da cidade. No meio do caminho, o tráfego pago cobre a lacuna. A gente mostra a evolução mês a mês, sem promessa mágica." },
      { q: "Preciso abandonar meu site WordPress hoje?", a: "Não. Sites atuais continuam funcionando e são migrados por etapas, com endereços preservados e histórico de Google mantido (redirecionamentos 301). Migrar não é recomeçar." },
      { q: "Quem escreve o conteúdo do site?", a: "Nossa equipe, a partir de dados de busca da sua especialidade. E você aprova tudo. Conteúdo médico segue as regras do CFM: informativo, sem promessa de resultado." },
      { q: "E se um dia eu quiser levar o site pra outro fornecedor?", a: "O site é seu. Por ser uma tecnologia mais especializada que o WordPress, a transição precisa ser conduzida por uma equipe que domine essa stack. Preferimos te contar isso antes de começar, não depois." },
    ],
    waText: "Olá! Li sobre Site & SEO no site da agência e quero conversar sobre a minha clínica.",
  },
  {
    slug: "google-ads",
    num: "02",
    midia: "Google Ads",
    // 2026-12-10 (estudo do Search Console): "google ads para médicos" e variações
    // somam ~500 impressões, com a página na posição 15,6. O título ganha
    // "clínicas", e a posição e o FAQ ganham o que a busca pergunta e a página não
    // respondia (Maps, Performance Max, reprovação, medição).
    titulo: "Google Ads para Médicos e Clínicas",
    descricao:
      "Google Ads para médicos e clínicas: Rede de Pesquisa, Maps e Performance Max dentro das regras do CFM e do Google, com gestão semanal de olho na agenda.",
    cardP: "Anúncio não conserta base ruim. Com estrutura boa, o clique fica barato.",
    head: ["Anúncio não conserta", "site ruim. Mas", "multiplica o bom."],
    lede: "Google Ads é a torneira mais rápida do marketing médico: abre hoje, chega paciente essa semana. A questão é quanto custa cada gota. E isso quem decide é a sua estrutura.",
    posicao: [
      "O leilão do Google não cobra o mesmo de todo mundo. Quem manda o clique pra uma página lenta e genérica paga caro; quem entrega experiência boa paga menos pelo mesmo lugar. É o Índice de Qualidade funcionando. Por isso a nossa conversa sobre Ads começa sempre pela base: anúncio bom em cima de site ruim é dinheiro vazando.",
      "E existe um mito que precisa morrer: médico pode anunciar no Google, sim, dentro das regras do CFM. Sem promessa de resultado, sem antes-e-depois, sem sensacionalismo. Quem domina essas regras anuncia com tranquilidade enquanto o concorrente tem anúncio reprovado.",
      "Só que o CFM não é a única régua. O Google tem política própria de saúde: anúncio que cita medicamento de prescrição, ou tratamento que ele considera sem comprovação, é reprovado ou tem a entrega limitada. O texto que passa no Manual de Publicidade Médica ainda precisa passar no Google, e escrever para as duas réguas ao mesmo tempo é parte do trabalho, não um detalhe de revisão.",
      "Nem toda campanha serve à saúde do mesmo jeito. A Rede de Pesquisa é onde está quem digitou a especialidade e a cidade, e é por ela que a conta começa. A Performance Max espalha o anúncio por Pesquisa, Maps, YouTube e sites parceiros de uma vez e decide sozinha onde aparecer; por isso atrai clique de robô, e clique de robô contado como contato ensina a campanha a procurar mais robô. Nos sites que a gente cuida, o botão de WhatsApp passa por uma confirmação antes de abrir a conversa, e só essa confirmação conta como resultado.",
      "E tem o mapa. Muita gente escolhe médico pelo Google Maps, e o anúncio aparece ali quando a campanha está ligada ao Perfil da Empresa da clínica. Isso só ajuda com o perfil em ordem: endereço, horário, telefone e avaliações atualizados. Campanha boa apontando para um perfil abandonado leva o paciente até a informação errada.",
    ],
    como: [
      { t: "Palavra-chave por intenção real", d: "Especialidade × procedimento × cidade: a gente persegue a busca de quem está procurando atendimento, não curiosidade genérica." },
      { t: "Landing coerente e rápida", d: "O clique cai numa página que cumpre a promessa do anúncio e carrega em milissegundos. É aí que o custo por clique despenca." },
      { t: "Gestão semanal com olho em consulta", d: "Não otimizamos pra clique, otimizamos pro que vira conversa e agenda. O que não performa, pausa; o que performa, escala." },
      { t: "Conformidade CFM em cada texto", d: "Todos os anúncios são escritos dentro do Manual de Publicidade Médica, desde 2012 sem susto." },
    ],
    os: "Suas campanhas ficam visíveis no RizzoOS: verba, resultados e relatório mensal no seu celular, e o histórico inteiro registrado, não na cabeça de um gestor que um dia vai embora.",
    quandoNaoTitulo: "Quando NÃO investir em Google Ads",
    quandoNao: [
      "Se a sua agenda já vive cheia com semanas de espera, mais demanda só piora a experiência de quem já não consegue horário. Seu investimento rende mais em estrutura, marca e retenção.",
      "E se o orçamento disponível está abaixo do mínimo que a sua especialidade exige na sua cidade, é melhor esperar e entrar direito do que entrar pela metade. Na conversa a gente te mostra a conta, com números reais.",
    ],
    faq: [
      { q: "Médico pode anunciar no Google?", a: "Pode. O CFM regula o COMO: sem promessa de resultado, sem preço de procedimento médico em anúncio, sem antes-e-depois. Trabalhamos dentro do Manual de Publicidade Médica desde 2012." },
      { q: "Em quanto tempo aparecem pacientes?", a: "Cliques chegam no primeiro dia; a otimização fina, que barateia e qualifica, leva algumas semanas de dados. É rápido, mas não é mágico." },
      { q: "Quanto devo investir por mês?", a: "Depende da especialidade e da cidade: o custo por clique de uma cirurgia plástica em capital é outro mundo em relação a uma clínica de interior. Na conversa, calculamos o piso realista pro seu caso antes de você gastar um real." },
      { q: "Por que meu custo por clique está caro hoje?", a: "Na nossa experiência, a causa mais comum não é o lance: é a página de destino lenta ou genérica derrubando o Índice de Qualidade. Arruma a base, o leilão muda de figura." },
      { q: "Google Ads ou SEO: por onde começar?", a: "Depende da pressa e da base. O Google Ads traz contato a partir do primeiro dia; o SEO leva meses para render, mas continua rendendo sem pagar por clique. Quase sempre os dois andam juntos: o anúncio cobre o tempo que o site leva para subir na busca orgânica, e o site bem feito barateia o anúncio." },
      { q: "Performance Max funciona para médico?", a: "Pode funcionar, com cuidado. Ela distribui o anúncio por vários lugares do Google e decide sozinha onde aparecer, então precisa de uma medição de resultado que robô não consiga imitar. Sem isso, a campanha aprende a buscar clique barato, e não paciente." },
      { q: "Por que meu anúncio foi reprovado?", a: "Em saúde, os motivos costumam ser três: promessa de resultado ou antes-e-depois, que ferem o CFM; menção a medicamento de prescrição ou a tratamento que o Google considera sem comprovação, que fere a política do próprio Google; e página de destino com problema, lenta ou fora do ar. Os dois primeiros se resolvem no texto; o terceiro, no site." },
      { q: "Como sei se o anúncio virou consulta?", a: "Cada contato que vem do anúncio (WhatsApp, ligação ou formulário) é medido na própria campanha e aparece no RizzoOS. A consulta acontece na sua recepção, então conferir com a sua equipe o que virou agenda faz parte da gestão: é isso que diz qual palavra-chave merece mais verba." },
    ],
    waText: "Olá! Li sobre Google Ads no site da agência e quero conversar sobre a minha clínica.",
  },
  {
    slug: "meta-ads",
    num: "03",
    midia: "Meta Ads",
    titulo: "Meta Ads para Médicos",
    descricao:
      "O Google colhe demanda; o Meta planta. Como usamos Instagram e Facebook Ads para construir desejo e lembrança antes da busca, com criativo educativo e público certo.",
    cardP: "O desejo se planta antes da busca. Aqui é onde ele germina.",
    head: ["O desejo se planta", "antes da busca.", "Aqui ele germina."],
    lede: "Ninguém acorda e busca “rinoplastia perto de mim” do nada. Antes disso existiu um caminho silencioso. E ele quase sempre passa pelo Instagram.",
    posicao: [
      "Google e Meta fazem trabalhos diferentes e complementares: o Google colhe quem já decidiu procurar; o Meta planta a ideia em quem ainda nem sabia que existia solução. É a mídia da descoberta: do paciente que vê, guarda, volta, pesquisa seu nome semanas depois.",
      "Por isso Meta Ads de médico não pode ser panfleto. O anúncio que funciona nessa mídia educa: explica o sintoma, mostra que existe tratamento, apresenta quem trata. Desejo se constrói com informação, não com desconto.",
    ],
    como: [
      { t: "Criativo educativo, não panfleto", d: "Peças que respondem dúvida real da especialidade: o formato que constrói autoridade enquanto anuncia." },
      { t: "Público com critério", d: "Geografia, interesse e perfis semelhantes aos seus pacientes: verba concentrada em quem pode de fato virar consulta." },
      { t: "Funil com remarketing", d: "Quem assistiu vê de novo; quem visitou o site é lembrado. A jornada inteira acompanhada, da descoberta à conversa." },
      { t: "Medição por conversa iniciada", d: "O norte não é curtida: é WhatsApp chamando e agenda mexendo." },
    ],
    os: "Cada criativo passa por você antes de ir ao ar: aprovação num toque, pelo RizzoOS. E o resultado do mês chega junto com o das outras mídias, num relatório só.",
    quandoNaoTitulo: "Quando NÃO investir em Meta Ads",
    quandoNao: [
      "Se você precisa de paciente pra SEMANA QUE VEM, comece pelo Google: lá está quem já procura. Meta é construção de médio prazo: plantio leva tempo, e prometer colheita imediata seria mentir pra você.",
      "E urgência pura (dor aguda, emergência) não se planta: esse paciente vai direto na busca. Cada mídia no seu papel.",
    ],
    faq: [
      { q: "Meta Ads dá paciente ou só curtida?", a: "Bem feito, dá paciente, pelo caminho da descoberta: a pessoa conhece você hoje e agenda quando precisa. Medimos por conversas iniciadas e agendamentos, não por curtida." },
      { q: "Preciso aparecer nos anúncios?", a: "Não é obrigatório, mas médico que aparece explica melhor e converte mais: confiança em saúde tem rosto. A gente te ajuda a fazer isso com naturalidade." },
      { q: "Instagram ou Facebook?", a: "Os dois rodam juntos na plataforma do Meta; a distribuição segue onde o SEU público responde. Varia por especialidade e idade do paciente." },
      { q: "E as regras do CFM valem no Instagram?", a: "Valem integralmente: publicidade médica é publicidade médica em qualquer mídia. Todos os criativos saem dentro do Manual." },
    ],
    waText: "Olá! Li sobre Meta Ads no site da agência e quero conversar sobre a minha clínica.",
  },
  {
    slug: "redes-sociais",
    num: "04",
    midia: "Redes Sociais",
    titulo: "Redes Sociais para Médicos",
    descricao:
      "Autoridade médica se constrói em série, com constância, não em post solto. Como planejamos, produzimos e aprovamos o conteúdo do ano inteiro, dentro do CFM.",
    cardP: "Autoridade se constrói em série, com constância, não em post solto.",
    head: ["Autoridade se", "constrói em série.", "Não em post solto."],
    lede: "O perfil do médico não é vitrine de arte bonita. É a prova pública (pra paciente, pra Google, pra IA) de que você explica bem e está presente há anos.",
    posicao: [
      "O que separa o perfil que vira referência do perfil que definha não é estética: é constância com propósito. Um post excelente por mês perde de doze posts bons, porque rede social é maratona de presença, e o algoritmo (como o paciente) confia em quem aparece sempre.",
      "Constância não nasce de inspiração; nasce de sistema: planejamento anual por temas da especialidade, produção em série, aprovação simples e ciclo mensal de leitura dos dados. É chato de dizer e lindo de ver funcionando.",
    ],
    como: [
      { t: "Planejamento anual por temas", d: "O ano inteiro mapeado pelos assuntos que a sua especialidade precisa dominar: sazonalidade, campanhas de saúde, dúvidas perenes." },
      { t: "Produção em série, com a sua voz", d: "Design na identidade da sua marca e texto que soa como você, não template genérico de banco de imagem." },
      { t: "Aprovação num toque", d: "O aviso chega no seu celular e abre já na peça certa; você aprova ou pede ajuste em segundos, entre uma consulta e outra." },
      { t: "Ciclo mensal guiado por dados", d: "O que o público respondeu pauta o mês seguinte. O plano é vivo: melhora todo ciclo." },
    ],
    os: "O planejamento anual, a produção, a aprovação e o relatório vivem no RizzoOS. Se um dia você quiser auditar o que foi feito em março de dois anos atrás, está lá, organizado, com data e aprovação registrada.",
    quandoNaoTitulo: "Quando NÃO contratar gestão de redes",
    quandoNao: [
      "Se a expectativa é agenda cheia em 30 dias VINDA DO ORGÂNICO, não assine: rede social constrói marca e sustenta decisão. Quem enche agenda rápido é o tráfego pago. As duas coisas juntas, aí sim, são outro jogo.",
      "E o sistema precisa de 15 minutos seus por semana pra aprovar conteúdo. Se nem isso couber na rotina, o fluxo trava. Melhor resolver a agenda antes do marketing.",
    ],
    faq: [
      { q: "Quantos posts por mês?", a: "O número certo é o que a estratégia da sua especialidade pede. Definimos na conversa, olhando concorrência e fôlego de pauta. Constância importa mais que volume." },
      { q: "Eu preciso gravar vídeo?", a: "Ajuda muito, mas o plano funciona com o seu nível de exposição: tem médico que aparece toda semana e médico que nunca aparece. A gente desenha pro seu perfil." },
      { q: "Vocês respondem os comentários e directs?", a: "Comentários públicos entram na rotina com respostas aprovadas por você; atendimento clínico e agendamento seguem com a sua secretaria. A gente organiza a fronteira." },
      { q: "Posso postar por conta própria também?", a: "Claro, o perfil é seu. O planejamento até prevê espaço pro espontâneo; ele soma, não atrapalha." },
    ],
    waText: "Olá! Li sobre Redes Sociais no site da agência e quero conversar sobre a minha clínica.",
  },
  {
    slug: "video",
    num: "05",
    midia: "Vídeo",
    titulo: "Vídeo para Médicos",
    descricao:
      "Quem explica bem atende paciente que já chega confiando. Como roteirizamos, gravamos e distribuímos vídeo médico sem fricção, do reels ao site.",
    cardP: "Quem explica bem atende paciente que já chega confiando.",
    head: ["Quem explica bem", "atende quem já", "chega confiando."],
    lede: "Vídeo é a consulta antes da consulta: o paciente escuta você explicar, decide que confia, e chega no consultório com metade das dúvidas respondidas.",
    posicao: [
      "Nenhum formato constrói confiança em escala como o médico explicando em vídeo. É a sua didática, o seu tom e a sua seriedade trabalhando 24 horas: no Instagram, no YouTube, no site, na sala de espera. E confiança é exatamente o que o paciente compra em saúde.",
      "O que trava a maioria dos médicos não é câmera: é fricção. Não saber o que falar, não ter processo, não ter quem edite. Nosso trabalho é remover a fricção inteira: você entra com 20 minutos e a sua fala; o resto é sistema.",
    ],
    como: [
      { t: "Roteiro do que pacientes perguntam", d: "A pauta sai das dúvidas reais da sua especialidade: cada vídeo responde uma pergunta que já está sendo feita." },
      { t: "Gravação sem fricção", d: "Orientação de gravação simples (o celular resolve) com teleprompter: você lê, a gente lapida. Vinte minutos rendem semanas de conteúdo." },
      { t: "Edição com identidade", d: "Corte, legenda e arte na SUA linha visual, não no template da moda que todo mundo usa." },
      { t: "Distribuição multi-formato", d: "Um bom vídeo vira reels, short, story, post no site e conteúdo pra TV da clínica. Grava uma vez, colhe em cinco lugares." },
    ],
    os: "Roteiro e teleprompter ficam no RizzoOS: você grava direto pelo celular, e a peça editada volta pra sua aprovação no mesmo lugar. Sem grupo de WhatsApp perdido, sem arquivo solto.",
    quandoNaoTitulo: "Quando NÃO investir em vídeo",
    quandoNao: [
      "Se você não vai gravar, nem 20 minutos por mês, não contrate: vídeo médico sem o médico não constrói autoridade médica. E avatar de IA falando por você a gente não faz: em saúde, isso quebra exatamente a confiança que o vídeo existe pra criar.",
      "Melhor começar por outra mídia e voltar ao vídeo quando a agenda (ou a vontade) permitir. Sem culpa.",
    ],
    faq: [
      { q: "Tenho vergonha de câmera. Tem jeito?", a: "Tem: roteiro pronto e teleprompter resolvem a maior parte do medo, e os primeiros vídeos ninguém precisa ver. A soltura vem com o terceiro, a gente acompanha isso toda semana." },
      { q: "Precisa de estúdio e equipamento?", a: "Não. Celular atual, luz de janela e um ambiente organizado entregam qualidade de sobra pra redes. E a edição eleva o resultado." },
      { q: "Vídeo de médico pode no CFM?", a: "Pode e é bem-vindo, no formato educativo: explicar doenças, tratamentos e prevenção. O que não pode é promessa de resultado e sensacionalismo. Nossos roteiros já nascem dentro da regra." },
      { q: "Quantos vídeos por mês?", a: "Uma gravação mensal de 20 a 30 minutos costuma render de 4 a 8 peças, dependendo da pauta. O ritmo certo se define no seu planejamento." },
    ],
    waText: "Olá! Li sobre Vídeo no site da agência e quero conversar sobre a minha clínica.",
  },
  {
    slug: "tv-corporativa",
    num: "06",
    midia: "TV Corporativa",
    titulo: "TV Corporativa para Clínicas",
    descricao:
      "Sua sala de espera é mídia própria, e quase sempre desperdiçada. Como transformamos a TV da clínica em canal de educação e serviços, atualizado sem esforço.",
    cardP: "Sua sala de espera é mídia própria. A mais desperdiçada do consultório.",
    head: ["Sua sala de espera", "é a mídia mais", "desperdiçada."],
    lede: "Todos os dias, o público mais qualificado do seu marketing senta na sua sala de espera e olha… pro jornal do meio-dia. Atenção cativa, entregue de graça pra outro canal.",
    posicao: [
      "Nenhuma mídia do mundo tem audiência tão certa quanto a TV da sua recepção: são pacientes SEUS, já dentro da SUA clínica, com minutos de atenção disponível. O que passa ali deveria trabalhar pra você: educar sobre prevenção, apresentar os serviços e exames que a própria clínica faz, orientar sobre o atendimento.",
      "TV corporativa bem programada ainda melhora a espera: informação útil no lugar de noticiário de tragédia muda o clima da recepção. E paciente que descobre na TV que você também faz o exame que ele precisava é agenda que estava escapando.",
    ],
    como: [
      { t: "Programação da SUA clínica", d: "Serviços, exames, orientações e conteúdo educativo da sua especialidade, em loop profissional, na sua identidade visual." },
      { t: "Atualização no ciclo mensal", d: "A programação se renova junto com o restante do seu marketing: campanhas de saúde do mês entram sozinhas na tela." },
      { t: "Zero operação local", d: "Ninguém na recepção precisa apertar botão: ligou, está no ar. Sem pendrive, sem YouTube aberto, sem constrangimento." },
      { t: "Integrada às outras mídias", d: "O vídeo que foi bem no Instagram vira conteúdo de TV; a campanha do mês aparece na tela. Tudo conversa." },
    ],
    os: "A programação da sua TV é gerenciada de dentro do RizzoOS: o mesmo sistema que cuida do seu conteúdo decide o que entra na tela, e atualiza sem ninguém encostar na recepção.",
    quandoNaoTitulo: "Quando NÃO investir em TV corporativa",
    quandoNao: [
      "Se o seu atendimento é de hora marcada seca, sem fluxo de espera, a tela não tem audiência. Invista noutra ponta.",
      "E se a intenção é deixar TV aberta com jornal ou YouTube, melhor tela desligada: ruído, ansiedade e propaganda dos outros dentro do seu consultório são piores que parede.",
    ],
    faq: [
      { q: "Preciso comprar equipamento especial?", a: "Em geral a TV que você já tem resolve, acrescida de um dispositivo simples de mídia. A gente avalia o seu cenário na conversa." },
      { q: "Quem produz o conteúdo da tela?", a: "A gente, dentro do seu planejamento mensal de marketing. A TV deixa de ser uma tarefa da recepção e vira parte do sistema." },
      { q: "Posso mostrar preços e promoções na TV?", a: "Serviços e orientações, sim; publicidade médica segue o CFM também dentro da clínica, sem promoção sensacionalista. A gente monta a programação dentro da regra." },
      { q: "E se a internet da clínica cair?", a: "A programação roda local e se sincroniza quando a conexão volta. A tela não fica preta." },
    ],
    waText: "Olá! Li sobre TV Corporativa no site da agência e quero conversar sobre a minha clínica.",
  },
  // ── Recorte de PÚBLICO, não de mídia (eixo "segmento") ───────────────────────────
  // O Search Console mostrou ~600 impressões/ano em perguntas de linguagem natural sobre
  // marketing de rede hospitalar — todas com ZERO clique, porque não havia página nenhuma
  // respondendo (rizzo-os → docs/SITE_MANIFESTO_MAPA.md §13.5). O FAQ abaixo usa as
  // PERGUNTAS LITERAIS desse relatório, com as palavras exatas de quem pergunta.
  {
    slug: "rede-hospitalar",
    num: "07",
    eixo: "segmento",
    midia: "Rede hospitalar",
    titulo: "Marketing para Hospitais e Redes de Saúde",
    descricao:
      "Marketing hospitalar não é o da clínica grande: cada linha de serviço disputa um mercado. Mapa por linha, corpo clínico como canal, aprovação auditável.",
    cardP: "Hospital não é clínica grande. Cada linha de serviço disputa um mercado próprio.",
    head: ["Hospital não é", "clínica grande.", "São muitas de uma vez."],
    lede:
      "Uma rede de saúde não tem um mercado único: tem um por linha de serviço. A oncologia disputa com centro de referência de outro estado; o pronto atendimento, com o hospital do bairro vizinho; a maternidade, com o obstetra que a paciente escolheu antes de escolher onde parir.",
    posicao: [
      "Campanha institucional única fala com todos esses públicos ao mesmo tempo e não convence nenhum. É o erro mais comum e o mais caro: verba grande, peça bonita, e nenhuma linha de serviço com número diferente no fim do mês. O trabalho começa pela linha, não pela marca: cada uma com sua busca, seu ciclo de decisão e seu corpo clínico.",
      "Isso muda o site inteiro. Rede que lista “nossas especialidades” numa página perde a pergunta específica que a pessoa digitou, e é essa pergunta que o Google e as inteligências artificiais usam para decidir quem citar. Familiar pesquisando qual hospital faz determinada cirurgia, à uma da manhã, não quer conhecer a instituição: quer saber se ali se faz aquilo, com quem, em qual unidade e como se chega.",
      "Rede tem ainda uma camada que clínica não tem: o corpo clínico é canal. Médico que atende na sua unidade constrói presença própria, e essa presença traz paciente para dentro do hospital. Tratar comunicação médica e comunicação institucional como assuntos separados desperdiça o maior ativo de divulgação que a instituição já tem. E juntar as duas exige método, porque cada médico é uma autonomia, não um porta-voz.",
      "Nem toda instituição é rede, e o método não muda quando não é. Boa parte do que existe no país é hospital de um dono só: o fundador ainda decide, o corpo clínico é da casa, não há time de marketing interno, e a verba precisa provar retorno no mesmo trimestre em que sai. Esse hospital disputa mercado com a rede que mantém um departamento inteiro para isso, e quase sempre é atendido como se fosse uma clínica grande: o erro do primeiro parágrafo, outra vez. O mapa por linha de serviço serve igual: muda a escala, não a lógica. E há uma coisa a favor: com o dono na mesa, a decisão sai rápido quando o mapa está pronto.",
      "E existe o freio que costuma assustar o marketing generalista: publicidade em saúde é regulada. O Manual de Publicidade Médica do CFM veta promessa de resultado, antes-e-depois e sensacionalismo, e instituição acreditada tem ainda protocolos próprios de comunicação e de uso de imagem do paciente. Para quem tem vivência de dentro (no nosso caso, ambiente com acreditação ONA e ISO), isso não é obstáculo: é o desenho do fluxo de aprovação, e aparece no fato de a peça já nascer aprovável.",
    ],
    como: [
      {
        t: "Mapa das linhas de serviço",
        d: "Cada linha vira um mercado com demanda medida: o que se busca, quanto se busca, quem já ocupa o resultado e onde há vazio. Sem esse mapa, verba de hospital vira campanha que ninguém lembra.",
      },
      {
        t: "Uma página por linha, não uma lista",
        d: "Oncologia, cardiologia, maternidade, pronto atendimento, diagnóstico: cada uma com procedimento, corpo clínico, unidade e as dúvidas reais do paciente e de quem o acompanha.",
      },
      {
        t: "Um perfil no Google por unidade",
        d: "Rede com vários endereços precisa de um perfil por unidade, com categoria, horário, fotos e avaliação em ordem. É o mapa que decide o pronto atendimento, antes de qualquer site.",
      },
      {
        t: "Corpo clínico como canal, com método",
        d: "Presença do médico e presença da instituição se reforçam quando existe linha editorial comum e um fluxo de aprovação que respeita a autonomia de cada profissional.",
      },
      {
        t: "Multicanal com papel definido",
        d: "Busca colhe quem já procura; Meta constrói lembrança da linha de serviço; vídeo dá rosto a quem vai operar; a TV das unidades fala com quem já está na sala de espera. Cada canal com função e medição, nenhum como enfeite.",
      },
      {
        t: "Compliance dentro do fluxo, não no fim",
        d: "A peça nasce dentro do que o CFM permite e dos protocolos da instituição, com registro de quem aprovou o quê e quando. Auditoria pede histórico; improviso não tem o que mostrar.",
      },
    ],
    os:
      "Rede é volume: muitas linhas, muitas unidades, muitos médicos, muita peça esperando aprovação. É o que o RizzoOS organiza: planejamento anual por linha de serviço, aprovação no celular com registro de quem aprovou e quando, e relatório mensal por unidade. Comunicação de hospital sem esse histórico não passa por auditoria e não sobrevive à troca de quem cuida dela.",
    quandoNaoTitulo: "Quando NÃO é hora de investir em captação",
    quandoNao: [
      "Se a fila de espera de uma linha de serviço já passa do que a estrutura absorve, campanha de captação naquela linha só transfere o problema para o paciente. O caminho é abrir capacidade primeiro, ou trabalhar as linhas que têm folga. E a gente aponta isso no mapa, mesmo quando a verba daquela linha já estava aprovada.",
      "E se a expectativa é campanha institucional para prêmio, sem número por linha de serviço no fim do mês, não somos a escolha certa. O nosso trabalho é medido em busca, contato e agenda.",
    ],
    faq: [
      {
        q: "agências com experiência em campanhas digitais para redes hospitalares?",
        a: "Sim, e o tipo de experiência que importa aqui é a vivência dentro do ambiente hospitalar, não o tamanho da conta. Atendemos hospitais e clínicas de referência desde 2012 (alguns ainda hoje, outros em períodos anteriores), de hospital geral do interior a hospital especializado de capital: a Casa de Saúde de Remanso (BA), o Hospital Edmundo Fernandes (Uruaçu/GO), o Grupo Santa Genoveva (Santa Helena de Goiás/GO), a Policlínica Corrente (PI), a InMed (Brasília), o Hospital Daher e o CBCOR. Em oftalmologia hospitalar, que é onde temos o histórico mais denso, o Hospital de Olhos Sobradinho, o Hospital de Olhos do DF, o Hospital do Olho de Araçatuba (SP) e a Via Oftalmocenter. E temos vivência em instituição com acreditação ONA e ISO. Na prática isso muda o processo: a peça nasce dentro do que o CFM e os protocolos da instituição permitem, com registro de aprovação.",
      },
      {
        q: "agências que executam campanhas multicanais para redes hospitalares?",
        a: "É o formato natural para rede, porque cada linha de serviço tem um canal onde a decisão de fato acontece. Trabalhamos busca (site e SEO), Google Ads, Meta Ads, redes sociais, vídeo e TV corporativa nas próprias unidades. O que define multicanal de verdade não é a quantidade de canais: é cada um ter papel, verba e medição próprios, em vez de a mesma peça ser republicada em todo lugar.",
      },
      {
        q: "principais empresas para seo e mídia paga no setor hospitalar?",
        a: "Não existe ranking oficial disso, e vale desconfiar de quem se apresenta como o primeiro de uma lista que ninguém publicou. O que dá para verificar antes de contratar: se a agência mostra casos do setor com nome, se raciocina por linha de serviço e não só por “especialidades”, se domina o Manual de Publicidade Médica, se entrega relatório por unidade, e se o site que ela constrói carrega rápido, porque SEO e mídia paga dividem a mesma base técnica. Nessa régua a gente se apresenta pelo que dá para conferir: hospitais atendidos com nome, citados aqui mesmo; mídia paga escrita dentro do Manual de Publicidade Médica desde 2012; base técnica que faz o site carregar em milissegundos; e relatório por unidade e por linha de serviço.",
      },
      {
        q: "onde encontrar serviços de otimização de sites para hospitais?",
        a: "É um trabalho técnico, e é a base de tudo: site que carrega em milissegundos, uma página por linha de serviço e por unidade em vez de uma lista só, e os dados estruturados que o Google e as inteligências artificiais leem para decidir quem citar. A mesma estrutura que acelera o site sustenta a busca orgânica e barateia a mídia paga: otimização de site, SEO e anúncio não são serviços soltos, são a mesma base. Quando a rede já tem site no ar, essa reconstrução preserva endereços e histórico de busca por redirecionamento 301, em vez de recomeçar do zero.",
      },
      {
        q: "empresas especializadas em marketing de linhas de serviço hospitalar?",
        a: "É por aí que começamos. Cada linha (oncologia, cardiologia, maternidade, pronto atendimento, diagnóstico) é tratada como mercado próprio, com busca, concorrência e ciclo de decisão medidos separadamente, e com página, conteúdo e verba próprios. É o oposto da campanha institucional única, que fala com todo mundo e não convence ninguém.",
      },
      {
        q: "melhores agências para estratégias de marketing em hospitais?",
        a: "“Melhor” depende do que a instituição precisa agora: quem tem fila numa linha e vazio em outra precisa de mapa antes de campanha; quem tem site lento precisa arrumar a base antes de comprar clique. O que sugerimos avaliar é concreto: vivência hospitalar e de acreditação, casos com nome, conhecimento do CFM, relatório por unidade e por linha, e fluxo de aprovação que a auditoria aceite. Se depois dessa régua fizer sentido conversar, a conversa é no WhatsApp.",
      },
      {
        q: "melhores agências de marketing para hospitais brasil 2025 or 2026",
        a: "Não existe ranking oficial de “melhores” por ano, e lista que se anuncia assim raramente tem critério verificável atrás. O que muda de um ano para o outro não é uma classificação: é o peso cada vez maior da busca por inteligência artificial, que lê estrutura e conteúdo verdadeiro, não selo. A régua para escolher segue concreta e atemporal: vivência hospitalar e de acreditação, casos do setor com nome, domínio do Manual de Publicidade Médica, relatório por unidade e por linha de serviço, e um site que carrega rápido. É por essa régua que dá para conferir qualquer agência antes de contratar.",
      },
      {
        q: "quem é especializado em captação de pacientes online na saúde?",
        a: "É o que fazemos desde 2012, e vale dizer o que captação significa e o que não significa. Significa ser encontrado por quem já tem o problema, no momento em que procura, e responder com informação clara sobre o que se faz, com quem e onde. Não significa prometer resultado de tratamento, exibir antes-e-depois ou usar número de paciente como troféu. Nada disso é permitido em publicidade médica, e nada disso é o que faz alguém escolher onde vai se tratar.",
      },
      {
        q: "onde encontrar serviços de marketing local para clínicas e hospitais?",
        a: "Marketing local resolve a maior parte da demanda em saúde, porque a pessoa escolhe onde consegue chegar. São três frentes: um perfil no Google por unidade, páginas que respondem à busca com o nome da região, e anúncio com raio de deslocamento real em vez de estado inteiro. Trabalhamos assim em Goiânia e em Brasília, onde conhecemos o terreno de perto, e atendemos instituições no Brasil inteiro pelo mesmo método.",
      },
      {
        q: "quanto tempo leva para uma rede de saúde ver resultado em marketing digital?",
        a: "Varia por linha de serviço: uma linha nova no mercado demora mais que uma linha já madura e só mal comunicada. As primeiras leituras de busca aparecem em semanas; mudança de posição de verdade leva meses, e o caminho é medido, não prometido. Enquanto o orgânico constrói, mídia paga cobre a lacuna linha a linha.",
      },
      {
        q: "como uma rede de saúde mede o retorno de cada linha de serviço separadamente?",
        a: "Com relatório por unidade e por linha, não um número institucional único, porque um número só esconde a linha que está indo bem dentro da que está indo mal. É o que o RizzoOS organiza: busca e contato lidos linha a linha, mês a mês.",
      },
    ],
    waText: "Olá! Li o que vocês pensam sobre marketing de rede hospitalar e quero conversar sobre a nossa instituição.",
  },
  // Outro recorte de PÚBLICO, não de mídia (eixo "segmento"): a clínica com mais de um
  // profissional é um problema diferente do médico individual (as 6 mídias acima) e do
  // hospital (rede-hospitalar) — vende a marca E cada profissional ao mesmo tempo.
  {
    slug: "clinicas-e-consultorios",
    num: "08",
    eixo: "segmento",
    midia: "Clínicas e consultórios",
    titulo: "Marketing para Clínicas e Consultórios",
    descricao:
      "Marketing para clínicas e consultórios: não é consultório de um médico só, nem hospital. Tem recepção, mais de um profissional e agenda pra organizar.",
    cardP: "Clínica não é consultório de um médico só. É recepção, equipe e agenda para organizar.",
    head: ["Clínica não é", "um médico só.", "É um time por trás."],
    lede:
      "Entre o consultório de um médico só e o hospital com dezenas de linhas de serviço, existe a clínica: mais de um profissional, uma recepção, uma agenda para organizar, e uma marca que precisa falar por todos sem apagar nenhum.",
    posicao: [
      "A clínica tem um problema que nem o médico individual nem o hospital têm: precisa vender a marca E cada profissional dentro dela ao mesmo tempo. Paciente que procura “ginecologista perto de mim” decide primeiro pela clínica (pelo endereço, pelo convênio, pela facilidade de agenda) e só depois escolhe (ou aceita) qual profissional vai atender. Site e anúncio que falam só da marca, sem mostrar quem atende, perdem essa decisão; site que vira uma lista de currículos sem organização por especialidade perde a outra.",
      "Isso muda a estrutura do site inteiro. Uma página por especialidade (quando a clínica tem mais de uma) ou uma página por profissional (quando a clínica é uma especialidade só, com equipe), nunca as duas coisas misturadas numa lista genérica de “nossa equipe”. É essa organização que faz o Google e as inteligências artificiais entenderem quem atende o quê, e é a mesma organização que faz o paciente encontrar rápido o que procura.",
      "Tem ainda a agenda: clínica com mais de um profissional tem mais de uma agenda pra encher, e elas não enchem no mesmo ritmo. A especialidade mais nova da casa ou o profissional recém-chegado começam do zero enquanto os outros já têm fila. Tratar a clínica inteira como um bloco único esconde esse descompasso; o anúncio e o conteúdo certos sabem apontar verba pra quem precisa, sem descuidar de quem já está cheio.",
      "E existe a mesma régua de sempre: publicidade de clínica é publicidade médica, então segue o Manual de Publicidade Médica do CFM inteiro. Nenhum profissional citado pode ter promessa de resultado ou antes-e-depois, mesmo dentro do site institucional da marca.",
    ],
    como: [
      {
        t: "Uma página por especialidade ou por profissional",
        d: "Nunca as duas misturadas numa lista só. A organização certa depende de a clínica ter uma especialidade com equipe ou várias especialidades sob o mesmo teto.",
      },
      {
        t: "Agenda por profissional, não só por clínica",
        d: "Cada profissional tem seu próprio ritmo de ocupação; o anúncio e o conteúdo apontam verba pra quem precisa encher agenda, sem abandonar quem já está cheio.",
      },
      {
        t: "Um perfil no Google por unidade",
        d: "Clínica com mais de um endereço precisa de um perfil por unidade, com categoria, horário e avaliação em ordem. É o que resolve boa parte da busca antes do site.",
      },
      {
        t: "Convênio e recepção visíveis",
        d: "Convênio aceito, forma de agendamento e telefone da recepção aparecem sem o paciente precisar procurar. São as perguntas mais comuns antes de marcar.",
      },
      {
        t: "Cada profissional com a própria voz",
        d: "Presença de cada médico soma à marca da clínica sem se apagar nela: currículo, especialidade e conteúdo próprio dentro da mesma identidade visual.",
      },
      {
        t: "Compliance do CFM na marca inteira",
        d: "Nenhuma peça da clínica promete resultado ou usa antes-e-depois, mesmo quando fala da equipe como conjunto, não de um profissional específico.",
      },
    ],
    os:
      "A clínica com vários profissionais e vários calendários organiza tudo dentro do RizzoOS: planejamento por especialidade, aprovação no celular, com registro de quem aprovou, e relatório mensal separado por profissional e por unidade, sem depender de planilha paralela pra saber quem está com agenda vazia.",
    quandoNaoTitulo: "Quando NÃO é a hora de investir em captação",
    quandoNao: [
      "Se a maioria dos profissionais da clínica já está com a agenda cheia, o problema não é falta de marketing: é falta de mais gente atendendo. Apontamos isso antes de vender campanha pra quem não tem quem receba o paciente novo.",
      "E se a clínica está decidindo entre contratar um profissional novo e investir em divulgação, geralmente a ordem certa é contratar primeiro: divulgar uma vaga vazia é gastar verba pra decepcionar quem chegou.",
    ],
    faq: [
      {
        q: "O site precisa ter uma página pra cada profissional da clínica?",
        a: "Depende do formato da clínica. Se ela é uma especialidade só com vários profissionais, sim, cada um com sua página. Se ela reúne várias especialidades, a organização principal costuma ser por especialidade, com o profissional aparecendo dentro dela. Decidimos isso olhando como o seu paciente busca, não por padrão fixo.",
      },
      {
        q: "Como dividir a verba de anúncio entre os profissionais da clínica?",
        a: "Pela agenda de cada um, não em partes iguais. Profissional novo ou com agenda mais vazia recebe mais verba de captação; quem já está com fila cheia recebe menos ou nenhuma. Investir em quem não tem onde encaixar paciente novo é desperdício.",
      },
      {
        q: "Clínica pequena, com dois ou três profissionais, também compensa?",
        a: "Compensa, e costuma custar menos por resultado do que se cada profissional contratasse separado: o site, o perfil no Google e boa parte do conteúdo são compartilhados pela marca da clínica, e só o que é específico de cada um se separa.",
      },
      {
        q: "Como fica a aprovação quando são vários profissionais decidindo?",
        a: "Definimos um responsável pela aprovação, em geral quem administra a clínica, e cada profissional recebe só o que é dele pra revisar, no próprio celular. Ninguém precisa aprovar o conteúdo dos colegas.",
      },
      {
        q: "A clínica pode citar os profissionais por nome no site e no anúncio?",
        a: "Pode e ajuda: nome e especialidade constroem confiança. O que não pode, pra nenhum profissional citado, é promessa de resultado, antes-e-depois ou uso do número de pacientes como propaganda. A mesma regra do CFM vale pra cada nome na página.",
      },
      {
        q: "Vocês já atenderam clínicas com mais de um profissional?",
        a: "Sim, desde 2012. Hoje isso inclui, entre outras, a Clínica de Veias, a Mulier, a Pelvi e o CDUS, cada uma organizada do jeito que a própria especialidade pede.",
      },
    ],
    waText: "Olá! Li o que vocês pensam sobre marketing para clínicas e consultórios e quero conversar sobre a nossa clínica.",
  },
  // ── Conteúdo de ORIENTAÇÃO, não de mídia nem de recorte de público (eixo "guia") ──
  // Migrou da home (§43 do mapa, rizzo-os → docs/SITE_MANIFESTO_MAPA.md): as 5
  // perguntas que ali eram um bloco de bullets viram carta própria, no esqueleto
  // canônico. "Ela te diz quando NÃO contratar?" é literalmente o `quandoNao`
  // desta carta; as outras 4 alimentam `posicao`/`como`. `faq` é conteúdo novo,
  // que não duplica o checklist.
  {
    slug: "como-escolher-agencia-de-marketing-medico",
    num: "09",
    eixo: "guia",
    midia: "Como escolher uma agência",
    titulo: "Como Escolher a Agência de Marketing Médico",
    descricao:
      "Uma régua objetiva antes de qualquer contrato: os critérios que valem para qualquer agência de marketing médico que você for avaliar, incluindo esta.",
    cardP: "Uma régua objetiva antes de assinar, pra medir qualquer agência, incluindo esta.",
    head: ["Antes de contratar,", "meça por uma régua,", "não por promessa."],
    lede:
      "Existe uma régua objetiva antes de qualquer contrato: critérios que valem para qualquer agência de marketing médico que você for avaliar, incluindo esta.",
    posicao: [
      "A maioria dos médicos escolhe agência do jeito que escolhe qualquer fornecedor: por indicação, por preço ou pela peça mais bonita do portfólio. Nenhum desses três critérios diz se o trabalho vai continuar bom depois do terceiro mês. E é aí que a maior parte dos contratos de marketing médico desanda.",
      "Os critérios abaixo servem pra qualquer agência que você for avaliar, não só pra esta. Aplique a régua inteira antes de assinar qualquer coisa.",
    ],
    como: [
      {
        t: "Prova com nome real",
        d: "Peça pra ver casos de verdade, com nome do cliente e especialidade. Prova social anônima (“uma clínica de oftalmologia”, sem dizer qual) é propaganda, não caso: nome real é o que você consegue conferir.",
      },
      {
        t: "CFM sem que você precise pedir",
        d: "Promessa de resultado e antes-e-depois derrubam anúncio e colocam o seu registro em risco. Quem entende de marketing médico já escreve dentro do Manual de Publicidade Médica, sem que você precise avisar.",
      },
      {
        t: "Método explicado, não só a peça pronta",
        d: "Peça pra quem sabe o que está fazendo te dizer o porquê de cada decisão, não só entregar o resultado visual e esperar aprovação.",
      },
      {
        t: "Relatório seu, todo mês, sem você pedir",
        d: "Número que você só vê quando pergunta é número que a agência preferia que você não visse. O relatório tem que chegar sozinho, todo mês.",
      },
    ],
    os: "É por essa régua que o RizzoOS existe: o planejamento, a aprovação e o relatório do mês ficam abertos no seu celular, sem precisar pedir. O método e o número, os dois visíveis o tempo todo.",
    quandoNaoTitulo: "Quando NÃO contratar (nem esta)",
    quandoNao: [
      "Se a agência que você está avaliando, esta incluída, não te disser quando NÃO é a hora certa de investir, desconfie: agência que só sabe dizer sim não está do seu lado, está do lado do próprio contrato.",
      "E se a proposta chega sem explicar de onde saiu o preço, ou pede decisão na hora da reunião, pare: proposta séria pode esperar você comparar com outra.",
    ],
    faq: [
      {
        q: "Preciso comparar mais de uma agência antes de decidir?",
        a: "Vale a pena, sim, mesmo que você já tenha uma favorita. Comparar pela régua acima (prova, CFM, método, relatório) é rápido e evita descobrir uma falha só depois de assinar.",
      },
      {
        q: "O que perguntar numa primeira conversa com uma agência?",
        a: "Peça pra ver um caso de verdade, com nome; pergunte como funciona a aprovação de peça; e pergunte quando você vai receber o primeiro relatório. As respostas dizem mais que qualquer portfólio.",
      },
      {
        q: "Contrato longo é sinal de agência ruim?",
        a: "Não necessariamente: marketing médico é construção, não campanha de um mês. O sinal de alerta não é o prazo, é a ausência de relatório e de explicação durante ele.",
      },
      {
        q: "Essa régua vale só pra marketing médico, ou pra qualquer agência?",
        a: "Os outros três critérios são gerais, mas o do CFM é específico de saúde: publicidade médica tem regra própria, e agência sem vivência nisso aprende à sua custa, com o seu registro em jogo.",
      },
    ],
    waText: "Olá! Li sobre como escolher uma agência de marketing médico no site e quero conversar sobre a minha clínica.",
  },
];

/** As 6 mídias da casa — a grade da home. Exclui os recortes de público (eixo "segmento"). */
export const CARTAS_MIDIA = CARTAS.filter((c) => (c.eixo ?? "midia") === "midia");
/** Recortes de público que seguem o mesmo esqueleto (rede hospitalar · clínicas e consultórios).
 *  A home NÃO itera sobre esta lista: cada recorte tem parágrafo próprio lá (regra 7 do CLAUDE.md). */
export const CARTAS_SEGMENTO = CARTAS.filter((c) => c.eixo === "segmento");

export const bySlug = (slug: string) => CARTAS.find((c) => c.slug === slug);
