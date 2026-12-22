// /para-medicos/v03: a landing da campanha na linha do kit "Zero fricção" (dono, 2026-12-22),
// para COMPARAR com a atual. A /para-medicos segue no ar como está; esta URL não recebe anúncio.
// Mesmas seções, mesmos textos e a mesma montagem (é a mesma rota de envio). Mudam o herói, as
// faixas de azulejo e a cor. Saem o voo de drone e o relevo do Teatro: o herói é o bilhete.
//
// Fora do Google (noindex, fora do sitemap e da malha do checar-navegacao).
import type { Metadata } from "next";
import "../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v03/v03.css";
import { HERO_PARA_MEDICOS, META_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { ROTA_PARA_MEDICOS_V03 } from "@/content/para-medicos-v03";
import { Rodape } from "@/components/ar/home/Fecho";
import { Fatos, JanelaSair, QuemProcura, RizzoosPorDentro, Selos, Servicos } from "@/components/ar/para-medicos/ParaMedicos";
import { FaixaKit, FechoV03, HeroV03, TopoV03 } from "@/components/ar/para-medicos/v03/ParaMedicosV03";
import { MONTAGEM_JS } from "@/components/ar/para-medicos/montagem.inline";
import { ogDaRota } from "@/lib/og-rota";

/** A OG lê daqui (regra 11: o H1 da página). */
export const H1_PARA_MEDICOS_V03 = { titulo: HERO_PARA_MEDICOS.titulo, destaque: HERO_PARA_MEDICOS.destaque };

export const metadata: Metadata = {
  title: META_PARA_MEDICOS.title,
  description: META_PARA_MEDICOS.descricao,
  alternates: { canonical: ROTA_PARA_MEDICOS_V03 },
  robots: { index: false, follow: false },
  openGraph: ogDaRota(ROTA_PARA_MEDICOS_V03, { ogPropria: true }),
};

export default function ParaMedicosV03() {
  return (
    <div className="dg pm v3">
      <TopoV03 />
      <main>
        <HeroV03 />
        <FaixaKit codigo="T05-CA" semente={1968} encaixa />
        <Fatos />
        <Servicos />
        <FaixaKit codigo="T10-TC" semente={1958} />
        <RizzoosPorDentro />
        <FaixaKit codigo="T08-AC" semente={1960} />
        <QuemProcura />
        <Selos />
        <FaixaKit codigo="T01-TB" semente={1155} />
        <FechoV03 />
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS_V03} />
      <JanelaSair />
      <script dangerouslySetInnerHTML={{ __html: MONTAGEM_JS }} />
    </div>
  );
}
