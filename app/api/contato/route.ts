// /api/contato — o formulário de contato do site (pedido do dono, 2026-11-29:
// "tem empresa que se comunica apenas assim"). É a SEGUNDA porta do site, ao
// lado do WhatsApp do Mateus (rizzo-os → docs/SITE_MANIFESTO_MAPA.md §53).
//
// Zero JS no cliente: o `<form>` de /contato posta nativo aqui, e a resposta é
// um 303 de volta pra /contato com a âncora `#enviado` (ou `#nao-enviado`). A
// página é estática e mostra o aviso por `:target` — nenhuma rota nova, nenhuma
// ilha React. Quem conta a conversão (`formulario_contato`) é o
// components/Medicao.tsx, ao ver a âncora `#enviado`.
//
// O e-mail sai pelo Resend (domínio agenciarizzo.com.br, verificado) com chave
// SÓ de envio, restrita ao domínio, guardada na Vercel (`RESEND_API_KEY`).
// Destino: `CONTATO_PARA` (produção: o Mateus, com cópia pro atendimento@;
// preview: rizzo@, o endereço de teste liberado). `reply_to` = o e-mail de quem
// escreveu, então "Responder" no Gmail já fala com o lead.
//
// Anti-robô sem captcha (mesma régua do portão do WhatsApp: nada de terceiro
// recebendo dado de quem visita): campo-isca escondido, conferência de origem
// do POST, limites de tamanho e o filtro de conteúdo de lib/antispam.ts (inglês,
// marca de disparo em massa, link no nome, mais de 2 links). Robô que cai em
// qualquer um recebe o MESMO "enviado" de quem é gente, e nada sai; o motivo
// fica no log da Vercel pra conferir falso positivo.
import { NextResponse, type NextRequest } from "next/server";
import { motivoSpam } from "@/lib/antispam";

export const dynamic = "force-dynamic";

const LIMITES = { nome: 120, email: 160, telefone: 40, empresa: 160, mensagem: 4000, origem: 200 } as const;
type Campo = keyof typeof LIMITES;

const EMAIL_OK = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function volta(req: NextRequest, ancora: "enviado" | "nao-enviado") {
  return NextResponse.redirect(new URL(`/contato#${ancora}`, req.url), 303);
}

/** POST de outro site (formulário clonado, script) não passa. Sem cabeçalho de
 *  origem (alguns navegadores antigos), deixa seguir: os outros filtros valem. */
function origemValida(req: NextRequest) {
  const origem = req.headers.get("origin");
  if (!origem) return true;
  try {
    return new URL(origem).host === req.nextUrl.host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!origemValida(req)) return volta(req, "nao-enviado");

  let dados: FormData;
  try {
    dados = await req.formData();
  } catch {
    return volta(req, "nao-enviado");
  }

  // a isca: invisível pra gente, irresistível pra robô
  if (String(dados.get("site") ?? "").trim() !== "") return volta(req, "enviado");

  const v = {} as Record<Campo, string>;
  for (const k of Object.keys(LIMITES) as Campo[]) {
    v[k] = String(dados.get(k) ?? "").trim().slice(0, LIMITES[k]);
  }
  if (!v.nome || !EMAIL_OK.test(v.email) || v.mensagem.length < 5) return volta(req, "nao-enviado");
  const spam = motivoSpam(v);
  if (spam) {
    console.warn(`api/contato: descartado (${spam}) — ${v.email.split("@")[1] ?? "?"}`);
    return volta(req, "enviado");
  }

  const chave = process.env.RESEND_API_KEY;
  const para = (process.env.CONTATO_PARA ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const copia = (process.env.CONTATO_COPIA ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!chave || para.length === 0) {
    console.error("api/contato: RESEND_API_KEY ou CONTATO_PARA ausente — mensagem não enviada");
    return volta(req, "nao-enviado");
  }

  const linhas: [string, string][] = [
    ["Nome", v.nome],
    ["E-mail", v.email],
    ["Telefone", v.telefone || "não informado"],
    ["Clínica ou empresa", v.empresa || "não informada"],
    ["Página de origem", v.origem || "/contato"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#16130E;line-height:1.5">
<p style="margin:0 0 16px">Nova mensagem pelo formulário do site.</p>
<table style="border-collapse:collapse">${linhas
    .map(([k, x]) => `<tr><td style="padding:4px 16px 4px 0;color:#6b6556">${k}</td><td style="padding:4px 0"><b>${esc(x)}</b></td></tr>`)
    .join("")}</table>
<p style="margin:20px 0 6px;color:#6b6556">Mensagem</p>
<div style="white-space:pre-wrap;border-left:3px solid #FFD200;padding:8px 14px;background:#F4EFE6">${esc(v.mensagem)}</div>
<p style="margin:20px 0 0;color:#6b6556;font-size:13px">Responda este e-mail para falar direto com ${esc(v.nome)}.</p>
</div>`;
  const text = `${linhas.map(([k, x]) => `${k}: ${x}`).join("\n")}\n\nMensagem:\n${v.mensagem}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Site Agência Rizzo <site@agenciarizzo.com.br>",
        to: para,
        ...(copia.length ? { cc: copia } : {}),
        reply_to: v.email,
        subject: `Contato pelo site: ${v.nome}${v.empresa ? ` (${v.empresa})` : ""}`,
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error("api/contato: Resend respondeu", r.status, await r.text());
      return volta(req, "nao-enviado");
    }
  } catch (e) {
    console.error("api/contato: falha ao chamar o Resend", e);
    return volta(req, "nao-enviado");
  }
  return volta(req, "enviado");
}
