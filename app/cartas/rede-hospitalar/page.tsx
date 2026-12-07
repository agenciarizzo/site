// `/cartas/rede-hospitalar` — a carta de rede hospitalar no molde do redesenho.
// Plano: rizzo-os → docs/CAPITULO_HOSPITALAR_MAPA.md §10 e §11.
//
// ROTA ESTÁTICA, mesma URL, zero 301 (D20): o registro `rede-hospitalar`
// continua em `content/cartas.ts` — alimentando menu, rodapé, hub
// `/marketing-medico`, sitemap e `ROTAS_COM_PANO` —, e o que muda é só quem
// RENDERIZA a rota. Quando existia `app/cartas/[slug]/page.tsx` (o corpo
// legado, removido em PR-C), ele já descartava este slug do
// `generateStaticParams` porque, medido no Next 16.2.2 (§12.3 do doc-mapa),
// segmento estático e parâmetro dinâmico de mesmo valor geram o caminho DUAS
// vezes, e quem vence é detalhe interno do build — não contrato da doc.
//
// Os metadados são os do registro, verbatim (D23): a SERP não muda, muda o
// corpo — e assim o efeito dele fica medível sem ruído.
//
// 2026-12-07 (rizzo-os → docs/AQUISICAO_AR_MAPA.md §15.6): o corpo passa a ser a
// LANDING B2B (destino do grupo "Hospitais e policlínicas" da Pesquisa
// 24144746065). O hospital-molde fica no repo, intacto; os tweaks do hero são os
// dele (`TWEAKS_HOSPITAL`), os mesmos que a OG desta rota lê.
import type { Metadata } from "next";
import { bySlug } from "@/content/cartas";
import { TWEAKS_HOSPITAL } from "@/components/ar/hospital/HospitalMolde";
import { LandingB2B } from "@/components/ar/b2b/LandingB2B";
import { LANDINGS_B2B } from "@/content/landing-b2b";
import { HOSPITALAR } from "@/content/hospitalar";
import { ogDaRota } from "@/lib/og-rota";

/** O registro da carta. Falta dele é erro de build, não 404 em produção. */
export const CARTA = (() => {
  const c = bySlug(HOSPITALAR.slug);
  if (!c) throw new Error(`[rede-hospitalar] o registro "${HOSPITALAR.slug}" sumiu de content/cartas.ts.`);
  return c;
})();

export const metadata: Metadata = {
  title: CARTA.titulo,
  description: CARTA.descricao,
  alternates: { canonical: `/cartas/${CARTA.slug}` },
  openGraph: ogDaRota(`/cartas/${CARTA.slug}`, { ogPropria: true }),
};

export default function RedeHospitalarPage() {
  return <LandingB2B c={CARTA} l={LANDINGS_B2B["rede-hospitalar"]} t={TWEAKS_HOSPITAL} />;
}
