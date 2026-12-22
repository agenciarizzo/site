// /para-medicos/enviar — o servidor do site recebe o PEDIDO da landing e repassa
// à edge `proposta-entrada` do RizzoOS (rizzo-os → supabase/functions/proposta-entrada,
// viva desde 13/12; esta rota USA a edge, não muda nada nela).
//
// O `<form>` posta nativo (funciona sem JS). A resposta é sempre um 303:
//   · gravou        → /para-medicos/recebido, com o cookie de vida curta que libera a
//                     contagem da conversão `proposta_enviada` na página do fim;
//   · campo errado  → /para-medicos#nao-enviado (o aviso aparece por `:target`);
//   · teto por IP   → /para-medicos#muitas-tentativas.
// Nada de preço nem de veredito volta ao navegador: a edge devolve só o resultado.
//
// Fora de produção (preview e dev) todo envio vai com `test_to`: o e-mail da proposta
// cai na caixa de teste da casa e o WhatsApp no número da agência, nunca no lead.
//
// Anti-robô sem captcha, a régua do /api/contato: campo-isca, conferência de origem
// do POST e limites de tamanho. O teto por IP (5/h) e por e-mail mora na edge, que
// recebe o IP de quem preencheu em `x-lead-ip` (só o hash é gravado).
import { NextResponse, type NextRequest } from "next/server";
import { BLOCOS_MONTAGEM, ROTA_PARA_MEDICOS, ROTA_RECEBIDO_PARA_MEDICOS } from "@/content/para-medicos";
import { DESTINOS_V03 } from "@/content/para-medicos-v03";

export const dynamic = "force-dynamic";

const EDGE = "https://dpxcrdzgouqusvyqjivl.supabase.co/functions/v1/proposta-entrada";
const TESTE_PARA = process.env.PROPOSTA_TEST_TO ?? "rizzo@agenciarizzo.com.br";
const PRODUCAO = process.env.VERCEL_ENV === "production";

const CLIQUE = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function volta(req: NextRequest, ancora: "nao-enviado" | "muitas-tentativas") {
  return NextResponse.redirect(new URL(`${ROTA_PARA_MEDICOS}#${ancora}`, req.url), 303);
}

function recebido(req: NextRequest, conta: boolean) {
  const r = NextResponse.redirect(new URL(ROTA_RECEBIDO_PARA_MEDICOS, req.url), 303);
  // Lido pelo script da página do fim (por isso sem HttpOnly) e apagado na 1ª leitura.
  if (conta) r.cookies.set("pm_enviado", "1", { path: ROTA_PARA_MEDICOS, maxAge: 120, sameSite: "lax", secure: PRODUCAO });
  return r;
}

/** POST de outro site (formulário clonado, script) não passa. */
function origemValida(req: NextRequest) {
  const origem = req.headers.get("origin");
  if (!origem) return true;
  try {
    return new URL(origem).host === req.nextUrl.host;
  } catch {
    return false;
  }
}

const campo = (d: FormData, k: string, max: number) => String(d.get(k) ?? "").trim().slice(0, max);

export async function POST(req: NextRequest) {
  if (!origemValida(req)) return volta(req, "nao-enviado");

  let d: FormData;
  try {
    d = await req.formData();
  } catch {
    return volta(req, "nao-enviado");
  }

  // a isca: quem preenche é robô, e recebe a mesma página de quem é gente (sem contar conversão)
  if (campo(d, "site", 200) !== "") return recebido(req, false);

  // Os serviços: só os que a página oferece, traduzidos pros blocos do funil (o resto mora no banco do RizzoOS).
  const marcados = new Set(d.getAll("bloco").map((v) => String(v)));
  const blocos = DESTINOS_V03.filter((x) => marcados.has(x.id)).flatMap((x) => {
    const nivel = campo(d, `nivel_${x.id}`, 40);
    return (x.niveis.find((n) => n.id === nivel) ?? x.niveis[0]).blocos;
  });
  // Quem abriu a página ANTES da troca de 22/12 ainda envia a montagem antiga: os blocos que o menu novo não
  // tem (google, meta, artigos, marca, tv) entram pelo id, e o CRM ou CNPJ que ela pedia vai junto (abaixo).
  for (const b of BLOCOS_MONTAGEM) {
    if (marcados.has(b.id) && !DESTINOS_V03.some((x) => x.id === b.id)) blocos.push({ id: b.id });
  }
  const tipo = campo(d, "tipo", 10);
  if (blocos.length === 0 || (tipo !== "medico" && tipo !== "clinica")) return volta(req, "nao-enviado");

  const corpo: Record<string, unknown> = {
    nome: campo(d, "nome", 120),
    email: campo(d, "email", 160),
    whatsapp: campo(d, "whatsapp", 20),
    tipo,
    // só a montagem antiga manda (acima); o pedido em três passos não pede registro (dono, 22/12)
    ...(d.has("crm") || d.has("cnpj") ? (tipo === "medico" ? { crm: campo(d, "crm", 10), uf: campo(d, "uf", 2) } : { cnpj: campo(d, "cnpj", 18) }) : {}),
    blocos,
    aceita_noticias: d.get("aceita_noticias") === "sim",
    pagina: ROTA_PARA_MEDICOS,
    especialidade: campo(d, "especialidade", 80),
    cidade: campo(d, "cidade", 80),
    ...(PRODUCAO ? {} : { test_to: TESTE_PARA }),
  };
  for (const k of CLIQUE) {
    const v = campo(d, k, 255);
    if (v) corpo[k] = v;
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  try {
    const r = await fetch(EDGE, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(ip ? { "x-lead-ip": ip } : {}) },
      body: JSON.stringify(corpo),
      cache: "no-store",
    });
    if (r.status === 429) return volta(req, "muitas-tentativas");
    const j = (await r.json().catch(() => ({}))) as { success?: boolean; error?: string; campos?: string[]; resultado?: string };
    if (!r.ok || !j.success) {
      console.error(`para-medicos/enviar: a edge respondeu ${r.status} ${j.error ?? ""} ${(j.campos ?? []).join(",")}`);
      return volta(req, "nao-enviado");
    }
    // `ja_recebido` = o mesmo e-mail pedindo de novo em minutos: mostra o fim, não conta de novo.
    return recebido(req, j.resultado !== "ja_recebido");
  } catch (e) {
    console.error("para-medicos/enviar: falha ao chamar a edge", e);
    return volta(req, "nao-enviado");
  }
}
