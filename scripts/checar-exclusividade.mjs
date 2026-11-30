// Gate de build da exclusividade. Nasceu do rizzo-os →
// docs/TAXONOMIA_PRACAS_SITE_MAPA.md §6.3 + §11-6 ("reprova o build se alguma
// página afirmar exclusividade para um par (eixo, praça) que o snapshot não
// sustenta"). Desde 2026-11-30 a régua é mais dura: a agência não promete
// exclusividade em página nenhuma, com ou sem lastro (SITE_MANIFESTO_MAPA.md, § "Sem exclusividade").
// Vigia duas coisas:
//   B1 · todo `eixoSlug` declarado existe no snapshot (vínculo por especialidade);
//   B2 · nenhum HTML gerado declara exclusividade (atributo) nem a promete no
//        texto (exclusividade, "sua vaga", concorrente direto, um por especialidade).
//
// Roda DEPOIS do `next build`, no mesmo padrão do checar-navegacao.mjs: a fonte
// da verdade é o HTML gerado em .next/server/app, nunca uma lista paralela.
import { readdirSync, readFileSync, statSync, existsSync } from "fs";
import { join } from "path";
import { semComentarios } from "./lib/sem-comentarios.mjs";

const raizApp = join(process.cwd(), ".next", "server", "app");
const snapshotPath = join(process.cwd(), "content", "clientes-snapshot.json");

if (!existsSync(snapshotPath)) {
  console.error("checar-exclusividade: content/clientes-snapshot.json não existe — rode scripts/gerar-snapshot-clientes.mjs primeiro.");
  process.exit(1);
}

const { linhas } = JSON.parse(readFileSync(snapshotPath, "utf8"));

// ── B1 (§26.3/§28 do mapa): todo `eixoSlug` DECLARADO em content/especialidades.ts
// precisa existir em alguma linha do snapshot — senão QuemAtendeAqui
// casariam com um eixo que o banco não conhece, e a seção sumiria em silêncio (§⚖️),
// exatamente o defeito que esta fatia cura. Só valida quem DECLARA o campo — página
// sem `eixoSlug` continua usando `slug`, como sempre (comportamento intacto).
//
// ⚠️ DUAS travas que este bloco nasceu SEM, e que a F3 pôs (§33 do mapa):
//   1. `semComentarios()` — content/especialidades.ts tem comentários com `{...}`
//      (o raciocínio das grades de vitrine), e a chave deles dessincronizava o
//      casamento de blocos: 24 "blocos" para 20 páginas, e o `eixoSlug` de
//      `cirurgia-do-aparelho-digestivo` ficava FORA da varredura — o gate
//      validava 4 das 5 páginas e anunciava sucesso. Comentário nunca é dado.
//   2. A trava de forma do checar-portfolio.mjs: bloco(s) ≠ `slug:` ⇒ reprova.
//      Sem ela, qualquer escorregão futuro da regex volta a validar metade
//      achando que validou tudo.
{
  const eixosConhecidos = new Set(linhas.map((l) => l.especialidadeSlug));
  const especialidadesSrc = semComentarios(readFileSync(join(process.cwd(), "content", "especialidades.ts"), "utf8"));
  const corpo = especialidadesSrc.slice(especialidadesSrc.indexOf("export const ESPECIALIDADES"));
  const arrayEspecialidades = corpo.slice(0, corpo.indexOf("\n];"));
  const blocos = [...arrayEspecialidades.matchAll(/\{[^{}]*\}/g)].map((m) => m[0]);
  const quantosSlugs = [...arrayEspecialidades.matchAll(/\bslug:\s*"/g)].length;
  const errosEixo = [];
  if (blocos.length === 0 || blocos.length !== quantosSlugs)
    errosEixo.push(
      `content/especialidades.ts: li ${blocos.length} bloco(s) para ${quantosSlugs} slug(s) — ` +
        "a forma do registry mudou; ajuste este checador antes de publicar",
    );
  for (const b of blocos) {
    const slug = b.match(/\bslug:\s*"([^"]*)"/)?.[1];
    const eixoSlug = b.match(/\beixoSlug:\s*"([^"]*)"/)?.[1];
    if (!eixoSlug) continue;
    if (!eixosConhecidos.has(eixoSlug))
      errosEixo.push(`/marketing-medico/${slug}: eixoSlug "${eixoSlug}" não existe em nenhuma linha do snapshot`);
  }
  if (errosEixo.length > 0) {
    console.error(`✗ checar-exclusividade: ${errosEixo.length} eixoSlug inválido(s):`);
    for (const e of errosEixo) console.error("  - " + e);
    process.exit(1);
  }
}

if (!existsSync(raizApp)) {
  console.error("checar-exclusividade: .next/server/app não existe — rode depois do `next build`.");
  process.exit(1);
}

const htmls = [];
(function anda(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) anda(p);
    else if (f.endsWith(".html")) htmls.push(p);
  }
})(raizApp);

// ── 2026-11-30: a agência NÃO promete exclusividade (rizzo-os →
// SITE_MANIFESTO_MAPA.md, § "Sem exclusividade"). O dono retirou a promessa de tudo: a carteira
// ativa já tem dois clientes de oftalmologia e dois de otorrino em Brasília, e
// os contratos não têm a cláusula. Antes, este gate aceitava uma declaração de
// exclusividade COM lastro no snapshot (o BlocoExclusividade, que nunca chegou a
// renderizar); agora qualquer declaração reprova, com ou sem lastro, e o texto
// da promessa também. A parte de cima (B1, o vínculo eixoSlug × snapshot) segue
// igual: é a régua de vínculo por especialidade, não a promessa.
const ATRIBUTO = /data-exclusividade-[a-z]+=/g;
const PROMESSA = [
  /exclusividade/i,
  /\b(?:sua|minha) vaga\b/i,
  /vaga da (?:sua|minha) especialidade/i,
  /concorrentes? diretos?/i,
  /um cliente por especialidade/i,
  /atendem o meu concorrente/i,
];

let violacoes = 0;
for (const arquivo of htmls) {
  const html = readFileSync(arquivo, "utf8");
  const rel = arquivo.replace(process.cwd(), "");
  if (ATRIBUTO.test(html)) {
    console.error(`✗ ${rel}: declara exclusividade (atributo data-exclusividade-*).`);
    violacoes++;
  }
  ATRIBUTO.lastIndex = 0;
  for (const re of PROMESSA) {
    const m = html.match(re);
    if (m) {
      const i = m.index ?? 0;
      console.error(`✗ ${rel}: promessa de exclusividade no texto ("${html.slice(Math.max(0, i - 60), i + 60).replace(/\s+/g, " ")}").`);
      violacoes++;
    }
  }
}

if (violacoes > 0) {
  console.error(`\nExclusividade: ${violacoes} ocorrência(s) — a agência não promete exclusividade (2026-11-30) — build reprovado.`);
  process.exit(1);
}
console.log(`✓ Exclusividade: nenhuma das ${htmls.length} páginas promete exclusividade, vaga ou concorrente fora (2026-11-30).`);
