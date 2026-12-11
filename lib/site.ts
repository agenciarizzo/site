// Constantes do site — contatos, WhatsApp por página, flags e schema.org base.

// Host canônico = o que o servidor realmente devolve 200. Hoje o apex
// `agenciarizzo.com.br` faz 308 pro `www` (redirect de domínio da Vercel), então o
// canonical/sitemap/JSON-LD tem que apontar pro `www` — canonical que aponta pra URL
// que redireciona é sinal fraco e gasta um hop em cada página. Se o primário virar o
// apex no painel da Vercel, é só trocar esta linha (ou setar NEXT_PUBLIC_SITE_URL).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.agenciarizzo.com.br";

// Indexável em PRODUÇÃO; preview e dev nascem noindex.
// A flag continua mandando quando presente: "false" trava até em produção (rollback
// de emergência sem deploy), "true" libera em qualquer ambiente. Sem flag, quem decide
// é o ambiente — assim o domínio real nunca mais nasce bloqueado por engano.
const FLAG_INDEX = process.env.NEXT_PUBLIC_SITE_INDEXABLE;
export const INDEXABLE =
  FLAG_INDEX === "true" ? true : FLAG_INDEX === "false" ? false : process.env.VERCEL_ENV === "production";

// O WhatsApp comercial é o do Raphael desde 2026-12-07 (dono: "eu vou voltar a ser comercial. o mateus
// quando voltar volta como concierge e interno"). Antes era o 6600 do Mateus.
export const WHATS_NUMBER = "5562995442347";
export const WHATS_LABEL = "(62) 99544-2347";

// Medição — IDs PÚBLICOS (aparecem no HTML de qualquer site que os use; não são segredo).
// O token da Conversions API do Meta é SEGREDO e NÃO mora aqui: vai em env var da Vercel,
// só server-side, quando a CAPI for ligada.
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "G-M3F6YFGBKF";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "570897230132103";
// UET (Universal Event Tracking) do Microsoft Advertising — a medição do Bing Ads.
// Mesmo estatuto dos dois de cima: ID público, sai no HTML de quem usa. O que o
// Bing tem e os outros não é o `msclkid`, que também entra na captura do clique pago
// (components/Medicao.tsx) — sem ele a campanha do Bing não sabe qual anúncio gerou
// a conversa numa visita posterior.
export const BING_UET_ID = process.env.NEXT_PUBLIC_BING_UET_ID ?? "199018628";
/** Só mede em produção — preview e dev não sujam o relatório. */
export const MEDIR = INDEXABLE;

/** CTA único do site: WhatsApp com texto pré-preenchido POR PÁGINA (atribuição humana). */
export function wa(text: string): string {
  return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * 2ª porta do funil: o qualificador 24/7 que mora no APP, não no site (o site
 * continua SSG puro e só aponta; o preço fica lá, nunca aqui). Saiu em
 * 2026-11-19 (porta única, §52) e voltou em 2026-12-03 por decisão do dono,
 * SECUNDÁRIA ao WhatsApp do Mateus, que segue sendo o botão principal.
 */
export const PROPOSTA_URL = "https://app.agenciarizzo.com.br/proposta";

/**
 * Onde o portão registra o par `{código → gclid}` (CRM_PLUGADO_MAPA §3, Trilho A.4).
 *
 * VAZIO = DESLIGADO, e isso é de propósito: sem endpoint, o código NÃO entra na
 * mensagem. Código que ninguém consegue resolver é pior que código nenhum — a
 * secretária digitaria caractere à toa e o médico veria ruído na própria frase.
 * No dia que a edge subir, é só setar a env var; nenhum deploy do site precisa
 * mudar de forma.
 *
 * Não é segredo (roda no navegador, como o GA4): a edge é pública por desenho,
 * igual à `client-door`. O que ela grava não é PII — é um código opaco e um
 * identificador de clique que o próprio Google devolveu na URL.
 */
export const ORIGEM_ENDPOINT = process.env.NEXT_PUBLIC_ORIGEM_ENDPOINT ?? "";

/**
 * COMO o identificador viaja na mensagem. Os dois modos existem porque as duas
 * pontas são diferentes, não porque um é melhor (dono, 2026-09-17):
 *
 *  • "codigo" — manda AR-XXXXX e registra o par no ORIGEM_ENDPOINT. Mensagem
 *    limpa, 8 caracteres. Só funciona onde EXISTE backend pra resolver o par —
 *    aqui existe. Exige ORIGEM_ENDPOINT, senão cai em desligado.
 *
 *  • "gclid" — manda o identificador cru. AUTO-CONTIDO: carrega o próprio dado,
 *    não precisa de endpoint, de tabela de tradução nem de backend. É o modo dos
 *    SITES DE CLIENTE, que não têm onde guardar par nenhum — e é por isso que o
 *    RizzoOS tem que aceitar os dois na mesma caixa.
 *
 *  • vazio — desligado: nada entra na mensagem.
 *
 * O custo do modo "gclid", declarado: são ~90 caracteres visíveis na mensagem
 * que o médico ainda pode apagar antes de enviar. O que ele NÃO tem é erro de
 * transcrição, porque a secretária copia, não digita.
 */
//
// LIGADO em "gclid" desde 2026-10-01 (pedido do cliente: "para a conversa do WhatsApp
// chegar com gclid"). Medido antes de ligar: o modo "codigo" não tem onde resolver o
// par AR-XXXXX (nenhuma edge do RizzoOS registra `{código → gclid}`), então ligar
// "codigo" seria mandar código que ninguém consegue traduzir, que é o pior dos três.
// O "gclid" é auto-contido. Visitante sem clique de anúncio continua sem linha extra.
// A env var segue mandando: `NEXT_PUBLIC_ORIGEM_MODO=""` na Vercel desliga sem deploy.
export const ORIGEM_MODO = process.env.NEXT_PUBLIC_ORIGEM_MODO ?? "gclid";

export const ENDERECO = "Rua Barão do Rio Branco, 531, sala 101 · Anápolis/GO";
export const CNPJ = "15.728.480/0001-89";

// Redes da agência: FONTE ÚNICA dos ícones do topo, do menu e dos dois rodapés
// (`components/athos/IconesSociais.tsx`) e do `sameAs` do JSON-LD abaixo, então
// tela e schema não divergem (rizzo-os → seo-manutencao §K-1). `rotulo` é o
// `aria-label` do ícone: sem texto visível, é ele que nomeia o link.
// Só o Instagram, por decisão do cliente (2026-10-28): Facebook e LinkedIn saíram
// da tela e, com eles, do `sameAs` (o schema só cita perfil que a tela linka).
export const SOCIAIS = [
  { nome: "Instagram", url: "https://www.instagram.com/agencia.rizzo/", rotulo: "Instagram da Agência Rizzo" },
] as const;

// A cidade da sede saiu da tarja (dono, 2026-12-05): "ANÁPOLIS/GO" lia como agência
// de Anápolis, e o atendimento é nacional. O endereço segue no Contato, no rodapé e
// no ORG_JSONLD (sinal de confiança e o mesmo da ficha do Google).
export const FATOS =
  "DESDE 2012 · 259 MÉDICOS, CLÍNICAS E HOSPITAIS · 21 ESTADOS · GOOGLE PARTNER · FUNDADOR VINDO DE HOSPITAL CERTIFICADO ONA/ISO · ATUAÇÃO NACIONAL";

/**
 * Organization schema — SEM aggregateRating fabricado (§12.3 do mapa: o
 * "5.0 / 200 reviews" inventado estava nas 11 versões das páginas antigas, e
 * marcação de avaliação fabricada é o que expõe a ação manual).
 *
 * Segue `Organization`, e NÃO `ProfessionalService`: esse tipo é deprecado no
 * schema.org — trocar seria piorar com cara de melhoria.
 */
export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  // Âncora de entidade: URI estável que outros blocos podem referenciar sem
  // repetir a organização inteira. Fica no `#` da home porque a entidade é o
  // negócio, não a página.
  "@id": `${SITE_URL}/#organizacao`,
  name: "Agência Rizzo Marketing Médico Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/logo_horizontal.png`,
  // Uma linha, no tom da casa: o que a agência faz e pra quem. Sem promessa de
  // resultado e sem número inventado (os dois antipadrões do §12.3).
  description:
    "Agência de marketing médico desde 2012: site, busca, anúncio e conteúdo para médicos, clínicas e hospitais, dentro das regras do CFM.",
  // E.164, derivado do número único da casa — o mesmo que abre a conversa.
  telephone: `+${WHATS_NUMBER}`,
  // Sede em Anápolis–GO (o `address` abaixo), atendimento nacional (a tarja `Fatos`).
  areaServed: { "@type": "Country", name: "Brasil" },
  founder: { "@type": "Person", name: "Raphael Rizzo" },
  foundingDate: "2012",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Barão do Rio Branco, 531, sala 101",
    addressLocality: "Anápolis",
    addressRegion: "GO",
    postalCode: "75020-020",
    addressCountry: "BR",
  },
  sameAs: SOCIAIS.map((s) => s.url),
};

/**
 * A organização por REFERÊNCIA, pro `provider` dos blocos `Service` (PARKING [D-01],
 * fechado em 2026-11-04): uma entidade só, apontada pelo `@id`, em vez de uma cópia
 * parcial por página. Validado no validator.schema.org (0 erro, 0 aviso) antes de
 * entrar; o F-01 que travava isto deixou de valer (o validador responde da sessão).
 */
export const ORG_REF = { "@id": ORG_JSONLD["@id"] };
