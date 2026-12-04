// Filtro de conteúdo do formulário de contato (/api/contato). Complementa a
// isca: ela pega o robô cego; isto pega o disparo em massa de quem LÊ o
// formulário e escreve no campo certo (caso real, 2026-12-04: "Boost Lead Gen",
// em inglês, 2 links e um "Not interested? Unsubscribe").
//
// Régua: o público do site é médico e gestor de saúde no Brasil. Quem escreve
// aqui escreve em português, não manda link de descadastro e não põe URL no
// próprio nome. Nada disso é palpite sobre o lead: é a assinatura do spam.
// Puro, sem rede, sem terceiro (mesma régua do portão do WhatsApp).

export type Contato = { nome: string; email: string; empresa: string; mensagem: string };

/** Palavras curtas que só o inglês usa com essa frequência (nada que exista em PT). */
const EN = new Set(
  "the you your we our and is are if could would they them who it this that with for of be been have has was were will can not just about from what when there their here hello hi team please".split(
    " ",
  ),
);
/** O mesmo, do lado do português. */
const PT = new Set(
  "de que os as para com um uma não nao você voce vocês meu minha é do da dos das em no na nos nas por se mais como mas ao à sou tenho gostaria clínica clinica olá ola bom dia boa tarde obrigado obrigada".split(
    " ",
  ),
);

/** Assinatura de disparo em massa: descadastro, teste grátis, oferta de SEO/lead. */
const MARCA_MASSA =
  /\bunsubscribe\b|\bopt[\s-]?out\b|not interested\?|\bfree trial\b|\b14 days? (are )?free\b|\bbacklinks?\b|\bguest post\b|\blead ?gen\b|\bseo (services|agency|expert)\b|\bwhite[\s-]?label\b|\bdescadastr/i;

const LINK = /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|io|co|ai|biz|info|xyz)\b/i;

/** Proporção de inglês no texto: só decide com amostra suficiente. */
export function pareceIngles(texto: string): boolean {
  const palavras = texto.toLowerCase().match(/[a-zà-ú]+/g) ?? [];
  if (palavras.length < 12) return false;
  let en = 0;
  let pt = 0;
  for (const p of palavras) {
    if (EN.has(p)) en++;
    else if (PT.has(p)) pt++;
  }
  return en >= 6 && en > pt * 3;
}

/** Devolve o motivo (pro log) se a mensagem é spam; `null` se é gente. */
export function motivoSpam(c: Contato): string | null {
  if (LINK.test(c.nome) || LINK.test(c.empresa)) return "link no nome/empresa";
  if (MARCA_MASSA.test(c.mensagem)) return "marca de disparo em massa";
  if (pareceIngles(c.mensagem)) return "mensagem em inglês";
  const links = (c.mensagem.match(/https?:\/\/|www\./gi) ?? []).length;
  if (links > 2) return "links demais";
  return null;
}
