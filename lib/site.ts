import { CASAS, ESTADOS } from "@/lib/casa";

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
 * O código curto da conversa (rizzo-os → `docs/CRM_CODIGO_CURTO_MAPA.md` §5.9, 2026-12-11).
 *
 * Toda conversa que sai do portão termina em `(ref: XXXX)`, de QUALQUER origem: o
 * portão pede o código à edge `crm-click-ref` do RizzoOS no gesto humano, e o
 * comercial cola o código no lead (o app troca pelo clique do Google, ou grava a
 * origem). O gclid inteiro nunca mais viaja na mensagem.
 *
 * Os dois NÃO são segredo (rizzo-os → `CRM_CODIGO_CURTO_MAPA.md` §2.3): rodam no
 * navegador, como o GA4. A edge é pública por desenho e só emite código pra cliente
 * com `crm.short_ref` ligado no banco (a AR, desde a F3 de 10/12).
 *
 * Saíram daqui o `ORIGEM_MODO` ("gclid" mandava o clique cru) e o `ORIGEM_ENDPOINT`
 * (o modo "codigo" sorteava `AR-XXXXX` no navegador e mandava um corpo que nenhuma
 * edge entendia). As env vars `NEXT_PUBLIC_ORIGEM_*` da Vercel deixaram de ser lidas
 * (PARKING.md).
 */
export const AR_CLIENT_ID = "02b597e2-69b6-4fd3-b281-d0e867d01a4a";
export const CRM_CLICK_REF_URL = "https://dpxcrdzgouqusvyqjivl.supabase.co/functions/v1/crm-click-ref";

export const ENDERECO = "Rua Barão do Rio Branco, 531, sala 101 · Anápolis/GO";
export const CNPJ = "15.728.480/0001-89";

// Redes da agência: FONTE ÚNICA dos ícones do topo, do menu e dos dois rodapés
// (`components/athos/IconesSociais.tsx`) e do `sameAs` do JSON-LD abaixo, então
// tela e schema não divergem (rizzo-os → seo-manutencao §K-1). `rotulo` é o
// `aria-label` do ícone: sem texto visível, é ele que nomeia o link.
// Só o Instagram, por decisão do cliente (2026-10-28): Facebook e LinkedIn saíram
// da tela e, com eles, do `sameAs` (o schema só cita perfil que a tela linka).
// O YouTube entrou em 2026-12-22, a pedido do cliente ("Põe no rodapé"): `soRodape`
// tira o ícone do topo e do menu.
export const SOCIAIS = [
  { nome: "Instagram", url: "https://www.instagram.com/agencia.rizzo/", rotulo: "Instagram da Agência Rizzo", soRodape: false },
  { nome: "YouTube", url: "https://www.youtube.com/@agenciarizzo", rotulo: "YouTube da Agência Rizzo", soRodape: true },
] as const;

export const FATOS =
  `DESDE 2012 · ${CASAS} MÉDICOS, CLÍNICAS E HOSPITAIS · ${ESTADOS} ESTADOS · GOOGLE PARTNER · FUNDADOR VINDO DE HOSPITAL CERTIFICADO ONA/ISO · ANÁPOLIS/GO · ATUAÇÃO NACIONAL`;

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
  // Sede em Anápolis–GO, atendimento nacional: é o que a tarja `Fatos` já diz.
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
