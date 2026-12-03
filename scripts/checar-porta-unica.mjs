// Gate da porta principal e do preço fora do site (rizzo-os →
// docs/SITE_MANIFESTO_MAPA.md §52).
//
// Histórico: até 2026-11-19 o site tinha DUAS portas, a fria ("Montar
// proposta", o qualificador com preço no app) e a quente (WhatsApp), e a
// tabela de Pacotes com CHs em seis moldes. Em 2026-11-19 o dono pediu
// "remover preço do site, tabelas etc." e o site virou porta única. Em
// 2026-12-03 o dono trouxe de volta SÓ o botão "Montar proposta", como porta
// SECUNDÁRIA ao WhatsApp do Mateus: o preço continua morando no app, nunca na
// página. Este gate garante que a tabela e o texto de preço não voltem pelo
// próximo import de protótipo do Claude Design, que ainda os desenha.
//
// O que ele prova, no HTML GERADO de TODA página:
//   1. Toda âncora `data-cta="proposta"` aponta pro `PROPOSTA_URL` do app (e
//      só ela leva até lá: link pro app sem `data-cta` some da medição).
//   2. Nas rotas de `ROTAS_SO_WHATSAPP` (lib/nav.ts), zero porta de proposta.
//   3. Zero texto de preço ou da tabela: "preço aberto", "calculadora",
//      "CHs" e a seção `id="pacotes"`.
//   4. Zero `wa.me` direto (regra 4: todo WhatsApp passa pelo portão).
// Números de CASO (custo por contato, verba de exemplo nas telas do app) não
// são preço da agência e não entram aqui.
//
// Roda DEPOIS do `next build`. Vermelho quando qualquer um cai.
import { readdirSync, readFileSync, statSync } from "fs";
import { join, relative, sep } from "path";

const app = join(process.cwd(), ".next", "server", "app");
const htmls = [];
(function andar(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) andar(p);
    else if (n.endsWith(".html")) htmls.push(p);
  }
})(app);
if (htmls.length === 0) {
  console.error("checar-porta-unica: nenhum HTML em .next/server/app (rodou depois do next build?)");
  process.exit(1);
}

const PROIBIDOS = [
  [/id="pacotes"/, "a seção de Pacotes"],
  [/href=["'][^"']*wa\.me|https?:\/\/wa\.me/, "link direto pro wa.me (regra 4)"],
];
const TEXTOS = [/preço aberto/i, /calculadora/i, /\b\d+\s?CHs\b/];

// Lidos dos registros (lib/site.ts e lib/nav.ts) como texto: o gate é .mjs e
// não importa TypeScript. Falta deles é erro, não silêncio.
const siteTs = readFileSync(join(process.cwd(), "lib", "site.ts"), "utf8");
const navTs = readFileSync(join(process.cwd(), "lib", "nav.ts"), "utf8");
const PROPOSTA_URL = siteTs.match(/export const PROPOSTA_URL = "([^"]+)"/)?.[1];
const SO_WHATS = [...(navTs.match(/ROTAS_SO_WHATSAPP[^=]*=\s*\[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
if (!PROPOSTA_URL || SO_WHATS.length === 0) {
  console.error("checar-porta-unica: não achei PROPOSTA_URL (lib/site.ts) ou ROTAS_SO_WHATSAPP (lib/nav.ts)");
  process.exit(1);
}

const erros = [];
for (const f of htmls) {
  const rota = "/" + relative(app, f).split(sep).join("/").replace(/(index)?\.html$/, "");
  const html = readFileSync(f, "utf8");
  for (const [re, oque] of PROIBIDOS) if (re.test(html)) erros.push(`${rota}: ${oque}`);
  const ancoras = html.match(/<a\b[^>]*>/g) ?? [];
  for (const a of ancoras) {
    const proposta = /data-cta="proposta"/.test(a);
    const href = a.match(/href="([^"]*)"/)?.[1] ?? "";
    const praApp = href.includes("agenciarizzo.com.br/proposta");
    if (proposta && href !== PROPOSTA_URL) erros.push(`${rota}: porta de proposta fora do PROPOSTA_URL: ${a.slice(0, 90)}`);
    if (praApp && !proposta) erros.push(`${rota}: link pro app sem \`data-cta="proposta"\` (some da medição): ${a.slice(0, 90)}`);
    if (proposta && SO_WHATS.includes(rota)) erros.push(`${rota}: porta de proposta numa rota só WhatsApp (D12)`);
  }
  // só o texto que o leitor vê: fora de <script>/<style> e sem as tags
  const texto = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  for (const re of TEXTOS) {
    const m = texto.match(re);
    if (m) erros.push(`${rota}: texto da porta fria/tabela no ar: "${m[0]}"`);
  }
}

if (erros.length) {
  console.error(`checar-porta-unica: ${erros.length} problema(s) — porta principal WhatsApp, preço só no app (§52)`);
  for (const e of erros) console.error("  · " + e);
  process.exit(1);
}
console.log(`checar-porta-unica: ${htmls.length} páginas, zero preço no site, proposta só pelo app ✓`);
