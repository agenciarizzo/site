// /para-medicos — a LANDING DA CAMPANHA (Google PMax + Meta), num lugar só.
//
// Dono, 2026-12-16 (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §1): URL nova,
// fora do Google (noindex, fora do sitemap, canonical pra ela mesma; a busca
// orgânica segue na home), montada a partir da /apresentacao, com a copy na
// linha de 07/12: integração, governança, transparência, trabalho humano e
// "SEO + SEO para IA". A IA fica do lado do paciente ("o paciente pergunta pra
// IA"), nunca "a agência usa IA"; "zero fricção" não vira frase pública
// (rizzo-os → casos §44). Voz V1: sem travessão, sem meia-risca.
//
// ⚠️ Texto novo só vai ao ar com o ok do Raphael (antes → depois no
// AskUserQuestion, antes do merge). O número de casas vem de `lib/casa.ts`.
import { CASAS, ESTADOS } from "@/lib/casa";

export const ROTA_PARA_MEDICOS = "/para-medicos";

/** O texto que abre a conversa quando a pessoa sai POR AQUI: é a atribuição (regra 4). */
export const WA_PARA_MEDICOS = "Olá! Vi a página da Agência Rizzo para médicos e quero conversar.";

export const META_PARA_MEDICOS = {
  title: "Marketing médico integrado, do site à IA",
  descricao: `Site, SEO e SEO para IA, Google, Meta e vídeo numa equipe só, dentro das normas do CFM. ${CASAS} médicos, clínicas e hospitais atendidos desde 2012.`,
};

export const HERO_PARA_MEDICOS = {
  kicker: "Para médicos, clínicas e hospitais",
  titulo: "Site, Google, Meta e IA trabalhando juntos,",
  destaque: "com gente cuidando de cada peça.",
  lede:
    "Uma equipe só cuida do site, do SEO e do SEO para IA, dos anúncios, das redes, do vídeo e da TV da sala de espera, dentro das normas do CFM. Você aprova cada peça e acompanha cada entrega no RizzoOS.",
};

/** A seção "Como a gente trabalha": os 4 pilares da linha de 07/12. */
export const MODO_PARA_MEDICOS = {
  kicker: "Como a gente trabalha",
  titulo: "Integrado, transparente e feito por gente",
  pilares: [
    {
      num: "01",
      t: "Integração",
      d: "Site, Google, Meta, redes e vídeo falam a mesma língua, com uma agenda só e o mesmo objetivo: o paciente certo chegando ao seu consultório.",
    },
    {
      num: "02",
      t: "SEO e SEO para IA",
      d: "O paciente pesquisa no Google e pergunta para a IA. O site é preparado para ser encontrado nos dois, com conteúdo que responde o que ele quer saber.",
    },
    {
      num: "03",
      t: "Governança e transparência",
      d: "Cada peça passa pela sua aprovação em um toque no RizzoOS, e cada entrega fica registrada no mesmo painel que a equipe usa.",
    },
    {
      num: "04",
      t: "Trabalho humano",
      d: `Quem escreve, desenha e revisa é gente da equipe, que conhece o CFM e a sua especialidade. São ${CASAS} médicos, clínicas e hospitais atendidos em ${ESTADOS} estados desde 2012.`,
    },
  ],
};

/** As chamadas entre os blocos de prova (mesma régua da home: uma por vazio, depois da prova). */
export const CHAMADAS_PARA_MEDICOS = {
  depoisDoPortfolio: "Cada peça passa por gente antes de ir ao ar.",
  depoisDosCases: "O paciente pergunta para a IA. Ela responde com o seu nome?",
  depoisDoRizzoOS: "Você vê tudo o que foi feito, no mesmo painel da equipe.",
};
