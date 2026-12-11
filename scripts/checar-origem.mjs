// Gate do código curto da conversa (rizzo-os → docs/CRM_CODIGO_CURTO_MAPA.md §5.9, A-s1/A-s2).
//
// O portão monta a mensagem num `<script>` cru (components/PortaoGesto.tsx, zero
// "use client"), e o núcleo que decide a marca é a cópia LITERAL do kit da casa
// (`lib/origemWhatsapp.ts`, rizzo-os → scaffold/site-cliente/kit/src/lib/). Como um
// script inline não importa módulo, o JS dele mora em `lib/origemWhatsapp.inline.ts`,
// GERADO daqui a partir do `.ts`. Este gate prova, nesta ordem:
//
//   1. o teste do kit (`lib/origemWhatsapp.test.mjs`, `node --test`) passa;
//   2. o `.inline.ts` é exatamente o que o `.ts` gera hoje (mudou o kit, regenere com
//      `node scripts/checar-origem.mjs --gerar`; nunca edite o gerado à mão);
//   3. no HTML e no JS servidos (DEPOIS do `next build`): zero clique longo concatenado
//      ao texto (`ids.gclid ||`), zero código sorteado no navegador (o prefixo `'AR-'`),
//      zero leitura de `NEXT_PUBLIC_ORIGEM_MODO`; e o portão leva a edge + o id da AR.
//
// O `wa.me` direto no HTML já é do `checar-porta-unica.mjs`.
import { spawnSync } from "child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { join, relative } from "path";
import ts from "typescript";

const raiz = process.cwd();
const FONTE = join(raiz, "lib", "origemWhatsapp.ts");
const TESTE = join(raiz, "lib", "origemWhatsapp.test.mjs");
const GERADO = join(raiz, "lib", "origemWhatsapp.inline.ts");

/** O JS do núcleo, como uma função que devolve a API (o portão faz `var OW = (<isto>)();`). */
export function gerarInline(fonteTs) {
  const nomes = [...fonteTs.matchAll(/^export (?:async )?(?:function|const) (\w+)/gm)].map((m) => m[1]);
  const js = ts
    .transpileModule(fonteTs, {
      compilerOptions: { target: ts.ScriptTarget.ES2018, module: ts.ModuleKind.ESNext, removeComments: true },
    })
    .outputText.replace(/^export \{\};?\s*$/gm, "")
    .replace(/^export /gm, "")
    .trim();
  const api = nomes.map((n) => `${n}: ${n}`).join(", ");
  const corpo = `function () {\n"use strict";\n${js}\nreturn { ${api} };\n}`;
  return (
    "// GERADO por `node scripts/checar-origem.mjs --gerar` a partir de lib/origemWhatsapp.ts\n" +
    "// (cópia literal do kit da casa). NÃO editar à mão: o build compara e reprova.\n" +
    `export const ORIGEM_WHATSAPP_JS = ${JSON.stringify(corpo)};\n`
  );
}

const esperado = gerarInline(readFileSync(FONTE, "utf8"));
if (process.argv.includes("--gerar")) {
  writeFileSync(GERADO, esperado);
  console.log(`checar-origem: ${relative(raiz, GERADO)} gerado.`);
  process.exit(0);
}

const falhas = [];

// 1. O teste do kit.
const t = spawnSync(process.execPath, ["--test", TESTE], { encoding: "utf8" });
if (t.status !== 0) {
  falhas.push(`o teste do kit falhou (node --test ${relative(raiz, TESTE)}):\n${t.stdout}\n${t.stderr}`);
}

// 2. O gerado em dia com a fonte.
if (!existsSync(GERADO) || readFileSync(GERADO, "utf8") !== esperado) {
  falhas.push(`${relative(raiz, GERADO)} não bate com ${relative(raiz, FONTE)}: rode \`node scripts/checar-origem.mjs --gerar\`.`);
}

// 3. O servido.
const servidos = [];
for (const base of [join(raiz, ".next", "server", "app"), join(raiz, ".next", "static")]) {
  if (!existsSync(base)) continue;
  (function andar(d) {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) andar(p);
      else if (/\.(html|js)$/.test(n)) servidos.push(p);
    }
  })(base);
}
if (!servidos.some((p) => p.endsWith(".html"))) {
  falhas.push("nenhum HTML em .next/server/app: este gate roda DEPOIS do `next build`.");
}
const PROIBIDOS = [
  [/ids\.gclid\s*\|\|/, "clique longo concatenado ao texto (`ids.gclid ||`)"],
  [/['"]AR-['"]/, "código sorteado no navegador (prefixo 'AR-')"],
  [/NEXT_PUBLIC_ORIGEM_MODO/, "leitura de NEXT_PUBLIC_ORIGEM_MODO"],
];
let portaoOk = false;
for (const p of servidos) {
  const txt = readFileSync(p, "utf8");
  for (const [re, oque] of PROIBIDOS) if (re.test(txt)) falhas.push(`${relative(raiz, p)}: ${oque}`);
  if (/whatsapp\.html$/.test(p) && txt.includes("/functions/v1/crm-click-ref") && txt.includes("02b597e2-69b6-4fd3-b281-d0e867d01a4a")) {
    portaoOk = true;
  }
}
if (!portaoOk) falhas.push("o HTML do portão (/whatsapp) não leva a edge crm-click-ref com o id da AR.");

if (falhas.length) {
  console.error("checar-origem: VERMELHO\n- " + falhas.join("\n- "));
  process.exit(1);
}
console.log(`checar-origem: ok (teste do kit verde, gerado em dia, ${servidos.length} arquivos servidos limpos, portão com a edge).`);
