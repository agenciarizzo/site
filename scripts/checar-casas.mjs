// Checador: o número de casas atendidas é CALCULADO, nunca escrito à mão.
//
// Dono, 2026-12-16 (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §1-2 e §3 A1): o
// "259" ficou escrito à mão em 10 lugares enquanto a carteira medida já dava 280.
// A fonte única é `lib/casa.ts` (`CASAS`, `ESTADOS`, `CIDADES`).
//
// Dois passos:
//  1. FONTE: nenhum `.ts`/`.tsx` de app/, components/, content/ e lib/ escreve um
//     número de 3 dígitos colado em "médicos, clínicas…", "nomes reais",
//     "clientes atendidos" ou "MÉDICOS" (comentário não conta). Quem precisar do
//     número importa de `lib/casa.ts`.
//  2. HTML: as páginas que publicam o número (/, /clientes, /sobre e a landing
//     /para-medicos) trazem o MESMO valor, recontado aqui pelo critério do
//     `lib/casa.ts`, lido direto dos registros (sem importar TypeScript).
import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { join } from "path";

const raiz = process.cwd();
const erros = [];

// ── 1 · fonte ────────────────────────────────────────────────────────────────
const PADRAO = /\b\d{3}\s+(médicos,|nomes reais|clientes atendidos|MÉDICOS)/;
function anda(dir, fora = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) anda(p, fora);
    else if (/\.(ts|tsx)$/.test(f)) fora.push(p);
  }
  return fora;
}
for (const pasta of ["app", "components", "content", "lib"]) {
  for (const arq of anda(join(raiz, pasta))) {
    readFileSync(arq, "utf8").split("\n").forEach((linha, i) => {
      const t = linha.trim();
      if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return;
      if (PADRAO.test(linha)) erros.push(`${arq.slice(raiz.length + 1)}:${i + 1}: número de casas escrito à mão → use CASAS de lib/casa.ts`);
    });
  }
}

// ── 2 · HTML ─────────────────────────────────────────────────────────────────
// Recontagem independente: mesmo critério do lib/casa.ts e do medir-ar.mjs do rizzo-os.
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const carteira = readFileSync(join(raiz, "content", "carteira.ts"), "utf8");
const viva = readFileSync(join(raiz, "content", "carteira-viva.ts"), "utf8");
const chaveSrc = readFileSync(join(raiz, "content", "portfolio.ts"), "utf8");
if (!/export const chave/.test(chaveSrc) && !/export function chave/.test(chaveSrc)) {
  erros.push("content/portfolio.ts não exporta mais `chave` — revise a recontagem deste checador");
}
const blocoOcultos = carteira.match(/export const OCULTOS[^=]*=\s*\[([\s\S]*?)\];/);
const ocultos = new Set(blocoOcultos ? [...blocoOcultos[1].matchAll(/"([^"]+)"/g)].map((m) => norm(m[1])) : []);
const blocoCarteira = carteira.match(/export const CARTEIRA[^=]*=\s*\[([\s\S]*?)\n\];/);
const nomesCarteira = blocoCarteira ? [...blocoCarteira[1].matchAll(/nome:\s*"([^"]+)"/g)].map((m) => m[1]) : [];
const publicada = nomesCarteira.filter((n) => !ocultos.has(norm(n)));
const setPub = new Set(publicada.map(norm));
const vivas = [...viva.matchAll(/nome:\s*"([^"]+)",[\s\S]*?origem:\s*\n?\s*"([^"]*)"/g)].map((m) => ({ nome: m[1], origem: m[2] }));
const novas = vivas.filter((v) => !setPub.has(norm(v.nome)) && !/MESMA CASA/.test(v.origem));
const esperado = publicada.length + novas.length;
if (!nomesCarteira.length || !vivas.length) erros.push(`não consegui ler a carteira (${nomesCarteira.length}) ou a viva (${vivas.length}) — a forma dos registros mudou`);

const app = join(raiz, ".next", "server", "app");
const PAGINAS = { "/": "index.html", "/clientes": "clientes.html", "/sobre": "sobre.html", "/para-medicos": "para-medicos.html" };
for (const [rota, arq] of Object.entries(PAGINAS)) {
  const p = join(app, arq);
  if (!existsSync(p)) { erros.push(`${rota}: HTML não gerado (${arq})`); continue; }
  const html = readFileSync(p, "utf8").replace(/<!-- -->/g, "");
  const achados = [...html.matchAll(/\b(\d{3})\s+(?:médicos,|nomes reais|MÉDICOS)/g)].map((m) => Number(m[1]));
  if (!achados.length) erros.push(`${rota}: o número de casas não aparece no HTML`);
  for (const n of achados) if (n !== esperado) erros.push(`${rota}: publica ${n}, a carteira dá ${esperado}`);
}

if (erros.length) {
  console.error(`✗ Casas atendidas (esperado ${esperado}):`);
  for (const e of erros) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`✓ Casas atendidas: ${esperado} (${publicada.length} publicadas + ${novas.length} novas da viva), calculado em todas as páginas que publicam.`);
