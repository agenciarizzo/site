// HOME — o porte do Claude Design "AR HOME DIAGONAL".
//
// ⚠️ 3ª RODADA, e a fonte mudou de novo — desta vez pela mão do cliente. O
// pacote `design_handoff_home_diagonal/` (2026-09-14) abre dizendo: *"Este
// pacote substitui qualquer handoff anterior da Home."* As duas rodadas
// anteriores portaram o "AR Home Visual", outro protótipo, de outro pacote —
// e é por isso que a página não tinha relação com o desenho.
//
// OS 17 BLOCOS, na ordem fixa da §2 do README (não alterar):
//   0 topo pílula · 1 hero · 2 autoridade · 3 clientes · [4 exclusividade saiu
//   em 2026-11-30: o dono retirou a promessa, rizzo-os → SITE_MANIFESTO_MAPA] ·
//   5 serviços · 6 pacotes · 7 cases · 8 resultado · 9 RizzoOS · 10 depoimentos ·
//   11 sobre · 12 cidades + especialidades · 13 vinheta · 14 portfólio ·
//   15 FAQ · 16 CTA + rodapé.
// ⚠️ EXCEÇÃO DO DONO (2026-12-07): o 14 · portfólio roda logo depois do 3 ·
// clientes, em teste (ver o comentário no JSX). O resto da ordem segue fixo.
//
// O QUE A CASA IMPÔS SOBRE O HANDOFF (§44.21, que vence em portas, medição,
// prova, links e JSON-LD — o handoff vence no visual):
//  · zero `wa.me`: todo WhatsApp passa pelo portão `/whatsapp` com `data-wa`;
//  · as 6 frentes linkam `/cartas/<slug>` (as rotas do protótipo não existem);
//  · "+300%" e "500%+" não renderizam; "Google Partner" fica fora do selo;
//  · JSON-LD `Organization` (do layout), sem `aggregateRating` e sem `FAQPage`;
//  · o portfólio segue a ordem fixa do §44.19, não o resolvedor automático.
//
// DESVIO DECLARADO: a §44.21-11 mandava fazer a animação em CSS com ilhas
// mínimas. Os dois palcos sticky (RizzoOS e portfólio) sincronizam SEIS estados
// com a rolagem — isso é estado, não animação, e `animation-timeline` não
// resolve. O handoff pede um motor de scroll, e a precedência diz que ele vence
// no visual, "animação" incluída. Ficou UMA ilha (`components/ar/home/Motor.tsx`),
// sem re-render, sem runtime do Design, e a página inteira legível sem JS.
import type { Metadata } from "next";
import "./home-diagonal.css";
import { HOME_META, WA_HOME, PORTFOLIO_MODO } from "@/content/home";
import { Topo } from "@/components/ar/home/Topo";
import { Hero } from "@/components/ar/home/Hero";
import { Autoridade, Clientes } from "@/components/ar/home/Prova";
import { Servicos } from "@/components/ar/home/Oferta";
import { Clipes } from "@/components/ar/home/Clipes";
import { VideoCodigos } from "@/components/ar/home/VideoCodigos";
import { Cases, Resultado } from "@/components/ar/home/Cases";
import { RizzoOS } from "@/components/ar/home/RizzoOS";
import { Depoimentos, Sobre, Cidades, Vinheta } from "@/components/ar/home/Casa";
import { PortfolioSites } from "@/components/ar/home/PortfolioSites";
import { Faq, CtaFinal, Rodape } from "@/components/ar/home/Fecho";
import { Chamada } from "@/components/ar/home/Chamada";
import { ParceriaSbh } from "@/components/ar/home/Parceria";
import { Motor } from "@/components/ar/home/Motor";
import { ogDaRota } from "@/lib/og-rota";

export const metadata: Metadata = {
  title: HOME_META.title,
  description: HOME_META.descricao,
  alternates: { canonical: "/" },
  openGraph: ogDaRota("/", { ogPropria: true }),
};

export default function Home() {
  return (
    <div className="dg">
      <Topo waText={WA_HOME} rota="/" />
      <Hero waText={WA_HOME} />
      <Autoridade />
      <Clientes />
      {/* Os clipes de trabalho (dono, 2026-12-26) abrem o portfólio. */}
      <Clipes />
      {/* 14 · PORTFÓLIO SUBIU (dono, 2026-12-07): "quero testar o portfolio antes.
          acho que não estão chegando até ele". Era o 14º de 16 blocos, depois de
          RizzoOS, depoimentos, sobre, cidades e vinheta. Teste: logo depois da
          parede de clientes, com a chamada dele junto. Voltar = mover estas 2
          linhas pra antes do <Faq />. rizzo-os → docs/SITE_MANIFESTO_MAPA.md §55.
          No mesmo dia virou a grade CALMA de sites no ar (§56): o palco de
          700svh (<Portfolio /> + cenas no Motor) saiu da home por lentidão. */}
      <PortfolioSites />
      <Chamada texto="Peça desse nível, com o seu nome, todo mês." waText={WA_HOME} />
      <Servicos />
      {/* O vídeo dos Códigos da semana (dono, 2026-12-23), com a porta da home ao lado. */}
      <VideoCodigos />
      <Cases />
      <Resultado />
      {/* As 3 chamadas: uma por VAZIO medido, sempre logo depois de um bloco de
          prova — nunca no meio dele (o porquê e a medição em Chamada.tsx). */}
      <Chamada texto="O seu caso pode ser o próximo desta lista." waText={WA_HOME} />
      <RizzoOS />
      <Chamada texto="É isso rodando na sua clínica, com a sua marca." waText={WA_HOME} />
      <Depoimentos />
      <Sobre />
      <ParceriaSbh />
      <Cidades waText={WA_HOME} />
      <Vinheta waText={WA_HOME} />
      <Faq />
      <CtaFinal waText={WA_HOME} />
      <Rodape waText={WA_HOME} />
      {/* Sem palco de portfólio na home (§56): o motor segue pro resto (topo, reveal, RizzoOS, cases). */}
      <Motor cenas={[]} modo={PORTFOLIO_MODO} />
    </div>
  );
}
