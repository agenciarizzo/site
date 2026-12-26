// /para-medicos — a LANDING DA CAMPANHA da AR (Google PMax, Display e Meta).
// rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §11.
//
// Desde 2026-12-22 (dono: "Trocar pela v03") é a v03, na linha do kit "Zero fricção": os blocos são os
// quatro tickets dos banners e o pedido é uma passagem em três passos (v03/Passagem.tsx), que grava o
// lead pela edge `proposta-entrada` do RizzoOS (rota do servidor em ./enviar/route.ts). A anterior (o
// voo de drone e a montagem em quatro passos, §7 e §9) saiu do ar; voltar é reverter este commit.
//
// A /para-medicos/v03 abre ESTA página: há anúncio apontando pra lá (AQUISICAO_AR_MAPA §15.35).
//
// Autoridade (dono, no mesmo dia): as seis frentes, os clientes e os números da carteira vieram da
// /apresentacao (v03/Autoridade.tsx); os depoimentos e o Sobre são os da home, o mesmo componente.
//
// Sem WhatsApp no corpo (dono, 17/12): a única porta é a proposta. É rota do Next (e não HTML em
// public/) porque a medição vem do layout (components/Medicao.tsx): a captura do gclid/fbclid/UTM é o
// que paga a campanha.
//
// FORA DO GOOGLE (dono, 2026-12-16): noindex, fora do sitemap, canonical pra ela mesma.
import type { Metadata } from "next";
import "../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v02/v02.css";
import "@/components/ar/para-medicos/v03/v03.css";
import "@/components/ar/para-medicos/v03/autoridade.css";
import "@/components/ar/para-medicos/v03/apresentadora.css";
import { HERO_PARA_MEDICOS, META_PARA_MEDICOS, ROTA_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { SAIR_V03, TRILHOS_V03 } from "@/content/para-medicos-v03";
import { TELAS_LOJA } from "@/content/telas-loja";
import { TELAS_LOJA_JS } from "@/components/ar/para-medicos/TelasLoja";
import { VIDEOS_V02 } from "@/content/para-medicos-v02";
import { Depoimentos, Sobre } from "@/components/ar/home/Casa";
import { Rodape } from "@/components/ar/home/Fecho";
import { JanelaSair, Servicos } from "@/components/ar/para-medicos/ParaMedicos";
import { FechoV03, HeroV03, QuemProcuraV03, TopoV03 } from "@/components/ar/para-medicos/v03/ParaMedicosV03";
import { VideoV03 } from "@/components/ar/para-medicos/v03/VideoV03";
import { ClientesV03, FrentesV03, RizzoosV03 } from "@/components/ar/para-medicos/v03/Autoridade";
import { MONTAGEM_JS } from "@/components/ar/para-medicos/montagem.inline";
import { GUARDA_CARTAO_JS } from "@/components/ar/para-medicos/v03/passagem.inline";
import { TRILHO_V02_JS } from "@/components/ar/para-medicos/v02/trilho.inline";
import { ogDaRota } from "@/lib/og-rota";
import { PANOS_PARA_MEDICOS } from "@/lib/athos/panos";

/** A OG lê daqui (regra 11: o H1 da página e o pano da rota). */
export const H1_PARA_MEDICOS = { titulo: HERO_PARA_MEDICOS.titulo, destaque: HERO_PARA_MEDICOS.destaque };
export const SEMENTE_PARA_MEDICOS = PANOS_PARA_MEDICOS.topo.semente;

export const metadata: Metadata = {
  title: META_PARA_MEDICOS.title,
  description: META_PARA_MEDICOS.descricao,
  alternates: { canonical: ROTA_PARA_MEDICOS },
  robots: { index: false, follow: true },
  openGraph: ogDaRota(ROTA_PARA_MEDICOS, { ogPropria: true }),
};

export default function ParaMedicos() {
  return (
    <div className="dg pm v3">
      <main>
        <HeroV03 />
        <TopoV03 />
        <VideoV03 />
        <Depoimentos />
        <FrentesV03 />
        <Servicos so={TRILHOS_V03} trilho={{ videos: VIDEOS_V02, setas: true, telas: TELAS_LOJA }} semTitulo />
        <ClientesV03 />
        <RizzoosV03 />
        <Sobre />
        <QuemProcuraV03 />
        <FechoV03 />
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS} />
      <JanelaSair texto={SAIR_V03} />
      <script dangerouslySetInnerHTML={{ __html: MONTAGEM_JS + GUARDA_CARTAO_JS + TRILHO_V02_JS + TELAS_LOJA_JS }} />
    </div>
  );
}
