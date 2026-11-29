// O formulário de contato só aparece quando ele CONSEGUE entregar (§⚖️ das regras
// da casa: ausência honesta > presença defeituosa). O site é SSG, então isto é
// lido no BUILD: com `RESEND_API_KEY` e `CONTATO_PARA` no ambiente da Vercel, o
// formulário, os links "Prefere escrever?" e a seção dele na política de
// privacidade entram no HTML; sem eles, nenhum dos três existe, e o
// /api/contato devolve "não enviado". Ligou a chave? Basta o próximo deploy.
// Detalhe: rizzo-os → docs/SITE_MANIFESTO_MAPA.md §53.
export const FORMULARIO_ATIVO = Boolean(process.env.RESEND_API_KEY && process.env.CONTATO_PARA);
