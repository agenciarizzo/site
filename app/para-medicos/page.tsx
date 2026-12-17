// /para-medicos — a LANDING DA CAMPANHA da AR (Google PMax + Meta).
// rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §3 A2.
//
// Por que é rota do Next e não uma cópia estática da /apresentacao: a
// /apresentacao é HTML em public/ e não carrega a medição (components/Medicao.tsx,
// que só o layout injeta). Landing de campanha sem a captura do gclid/fbclid/UTM
// e sem o `proposta_click` perde a atribuição que paga a própria campanha (§2 do
// mapa). Aqui a medição vem do layout, de graça.
//
// A SEQUÊNCIA é a das lâminas da /apresentacao (capa → números → clientes →
// peças → frentes → como trabalha → RizzoOS → quem faz → conversa), montada com
// as seções que o site já tem (`components/ar/home/**`, importadas sem
// alteração) e as peças próprias de `components/ar/para-medicos/`; as faixas da
// Linha Athos nova moram em `lib/athos/panos.ts` (regra 2).
//
// FORA DO GOOGLE (dono, 2026-12-16): noindex, fora do sitemap, canonical pra ela
// mesma. A busca orgânica segue na home.
import type { Metadata } from "next";
import "../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import { PORTFOLIO_MODO } from "@/content/home";
import {
  CHAMADAS_PARA_MEDICOS,
  HERO_PARA_MEDICOS,
  META_PARA_MEDICOS,
  ROTA_PARA_MEDICOS,
  WA_PARA_MEDICOS,
} from "@/content/para-medicos";
import { Topo } from "@/components/ar/home/Topo";
import { Autoridade, Clientes } from "@/components/ar/home/Prova";
import { Servicos } from "@/components/ar/home/Oferta";
import { Cases, Resultado } from "@/components/ar/home/Cases";
import { RizzoOS } from "@/components/ar/home/RizzoOS";
import { Depoimentos, Sobre } from "@/components/ar/home/Casa";
import { PortfolioSites } from "@/components/ar/home/PortfolioSites";
import { CtaFinal, Rodape } from "@/components/ar/home/Fecho";
import { Chamada } from "@/components/ar/home/Chamada";
import { Motor } from "@/components/ar/home/Motor";
import { HeroCampanha, Faixa, ModoDeTrabalhar } from "@/components/ar/para-medicos/ParaMedicos";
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
  const wa = WA_PARA_MEDICOS;
  const c = CHAMADAS_PARA_MEDICOS;
  return (
    <div className="dg">
      <Topo waText={wa} rota={ROTA_PARA_MEDICOS} />
      <HeroCampanha waText={wa} />
      <Faixa qual="topo" />
      <Autoridade />
      <Clientes />
      <PortfolioSites />
      <Chamada texto={c.depoisDoPortfolio} waText={wa} />
      <Servicos />
      <ModoDeTrabalhar />
      <Cases />
      <Resultado />
      <Chamada texto={c.depoisDosCases} waText={wa} />
      <RizzoOS />
      <Chamada texto={c.depoisDoRizzoOS} waText={wa} />
      <Depoimentos />
      <Sobre />
      <Faixa qual="fecho" />
      <CtaFinal waText={wa} />
      <Rodape waText={wa} rota={ROTA_PARA_MEDICOS} />
      <Motor cenas={[]} modo={PORTFOLIO_MODO} />
    </div>
  );
}
