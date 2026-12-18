// /para-medicos — a LANDING DA CAMPANHA da AR (Google PMax + Meta).
// rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §7 (a refação de 2026-12-17).
//
// O MOLDE é o da home de 2022, o auge dos leads (rizzo-os →
// DIAGNOSTICO_COMERCIAL_AR_MAPA §2.4): uma porta só, a proposta, repetida; prova de
// trabalho real por categoria; "quem procura"; janela ao sair. A porta deixou de ser
// um link: a MONTAGEM mora no herói (o gesto do site da ON) e grava o lead pela edge
// `proposta-entrada` do RizzoOS (rota do servidor em ./enviar/route.ts).
//
// Não é a home de novo: nenhuma seção da home entra aqui, só o rodapé geral do site.
// Sem WhatsApp no corpo (dono, 17/12): a única porta é a proposta.
//
// É rota do Next (e não HTML em public/) porque a medição vem do layout
// (components/Medicao.tsx): a captura do gclid/fbclid/UTM é o que paga a campanha.
//
// FORA DO GOOGLE (dono, 2026-12-16): noindex, fora do sitemap, canonical pra ela mesma.
import type { Metadata } from "next";
import "../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import { HERO_PARA_MEDICOS, META_PARA_MEDICOS, ROTA_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { Rodape } from "@/components/ar/home/Fecho";
import {
  Faixa,
  Fatos,
  FechoMontar,
  HeroMontagem,
  JanelaSair,
  QuemProcura,
  RizzoosPorDentro,
  Selos,
  Servicos,
  TopoCampanha,
} from "@/components/ar/para-medicos/ParaMedicos";
import { MONTAGEM_JS } from "@/components/ar/para-medicos/montagem.inline";
import { VOO_JS } from "@/components/ar/para-medicos/voo.inline";
import { ogDaRota } from "@/lib/og-rota";
import { PANOS_PARA_MEDICOS } from "@/lib/athos/panos";

/** A OG lê daqui (regra 11: o H1 da página e o pano da página). */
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
    <div className="dg pm">
      <TopoCampanha />
      <main>
        <HeroMontagem />
        {/* o voo de drone do herói (§9.4): logo depois do herói, pra marcar a espera antes da 1ª pintura */}
        <script dangerouslySetInnerHTML={{ __html: VOO_JS }} />
        <Faixa qual="topo" />
        <Fatos />
        <Servicos />
        <RizzoosPorDentro />
        <QuemProcura />
        <Selos />
        <Faixa qual="fecho" />
        <FechoMontar />
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS} />
      <JanelaSair />
      <script dangerouslySetInnerHTML={{ __html: MONTAGEM_JS }} />
    </div>
  );
}
