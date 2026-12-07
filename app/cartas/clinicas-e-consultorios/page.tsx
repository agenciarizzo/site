// `/cartas/clinicas-e-consultorios` — a LANDING B2B de clínicas (2026-12-07,
// rizzo-os → docs/AQUISICAO_AR_MAPA.md §15.6): o destino do grupo "Clínicas" da
// Pesquisa 24144746065. Até aqui renderizava o carta-molde pela fábrica
// `paginaCarta` (que continua servindo as outras cartas); a URL, os metadados e
// o H1 são os do registro, verbatim, como antes — muda só o corpo.
//
// O registro em content/cartas-molde.ts fica (o `checar-cartas.mjs` cobra rota
// pra cada carta de content/cartas.ts, e voltar ao molde é trocar o `Pagina`).
import type { Metadata } from "next";
import { bySlug } from "@/content/cartas";
import { LANDINGS_B2B } from "@/content/landing-b2b";
import { LandingB2B } from "@/components/ar/b2b/LandingB2B";
import { tweaksDe } from "@/lib/tweaks.mjs";
import { ogDaRota } from "@/lib/og-rota";

const L = LANDINGS_B2B["clinicas-e-consultorios"];
const CARTA = (() => {
  const c = bySlug(L.slug);
  if (!c) throw new Error(`[clinicas-e-consultorios] o registro "${L.slug}" sumiu de content/cartas.ts.`);
  return c;
})();

export const metadata: Metadata = {
  title: CARTA.titulo,
  description: CARTA.descricao,
  alternates: { canonical: `/cartas/${CARTA.slug}` },
  openGraph: ogDaRota(`/cartas/${CARTA.slug}`),
};

export default function ClinicasPage() {
  // Os tweaks de antes (`paginaCarta` → CartaMolde chamava o mesmo `tweaksDe`): o hero mantém o campo de azulejos.
  return <LandingB2B c={CARTA} l={L} t={tweaksDe(`cartas/${CARTA.slug}`)} />;
}
