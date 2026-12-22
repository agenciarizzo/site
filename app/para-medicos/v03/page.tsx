// /para-medicos/v03: a landing da campanha na linha do kit "Zero fricção" (dono, 2026-12-22),
// para COMPARAR com a atual. A /para-medicos segue no ar como está; esta URL não recebe anúncio.
// Mesmas seções (com 4 trilhos de trabalhos no lugar de 8) e mesmos textos no corpo; o pedido virou
// uma passagem em três passos (Passagem.tsx), com rota de envio e página do fim próprias. Muda o
// desenho: os blocos são os quatro tickets dos banners. Saem o voo de drone e o relevo do Teatro.
// Da v02 vêm as setas e a galeria dos trilhos, os vídeos, as redes no topo, os lasers e a vinheta do fecho.
//
// Fora do Google (noindex, fora do sitemap e da malha do checar-navegacao).
import type { Metadata } from "next";
import "../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v02/v02.css";
import "@/components/ar/para-medicos/v03/v03.css";
import { HERO_PARA_MEDICOS, META_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { ROTA_PARA_MEDICOS_V03, SAIR_V03, TRILHOS_V03 } from "@/content/para-medicos-v03";
import { VIDEOS_V02 } from "@/content/para-medicos-v02";
import { Rodape } from "@/components/ar/home/Fecho";
import { Fatos, JanelaSair, Servicos } from "@/components/ar/para-medicos/ParaMedicos";
import { FechoV03, HeroV03, QuemProcuraV03, RizzoosV03, TopoV03 } from "@/components/ar/para-medicos/v03/ParaMedicosV03";
import { MONTAGEM_JS } from "@/components/ar/para-medicos/montagem.inline";
import { GUARDA_CARTAO_JS } from "@/components/ar/para-medicos/v03/passagem.inline";
import { TRILHO_V02_JS } from "@/components/ar/para-medicos/v02/trilho.inline";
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
      <main>
        <HeroV03 />
        <TopoV03 />
        <Fatos />
        <Servicos so={TRILHOS_V03} trilho={{ videos: VIDEOS_V02, setas: true }} />
        <RizzoosV03 />
        <QuemProcuraV03 />
        <FechoV03 />
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS_V03} />
      <JanelaSair texto={SAIR_V03} />
      <script dangerouslySetInnerHTML={{ __html: MONTAGEM_JS + GUARDA_CARTAO_JS + TRILHO_V02_JS }} />
    </div>
  );
}
