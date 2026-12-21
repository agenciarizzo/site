// /para-medicos/v02 — a v02 da landing da campanha, para COMPARAR com a atual lado a lado
// (dono, 2026-12-19; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §10). A /para-medicos
// segue no ar como está; esta URL não recebe anúncio.
//
// Molde da home de 2022/2023 (a que mais convertia). Rodada de 21/12 (dono): a barra do
// topo ficou só com as redes (Instagram, YouTube quando houver endereço, WhatsApp pelo
// portão); herói com lasers em CSS; trilhos com setas e arrasto; vídeos novos, um por
// cliente (VIDEOS_V02); fecho na vinheta da home. Base: herói sobre a arte do mapa; UM botão só, o qualificador
// do app (PortaProposta, medição `proposta_click`), repetido; "quem procura" logo abaixo;
// depois os serviços e o RizzoOS por dentro da atual, com o mesmo botão. Sem os números
// da faixa de fatos (o pedido: nada de número sem fonte) e sem a montagem embutida.
//
// Fora do Google (noindex, fora do sitemap e da malha do checar-navegacao).
import type { Metadata } from "next";
import "../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v02/v02.css";
import { Rodape } from "@/components/ar/home/Fecho";
import { RizzoosPorDentro, Servicos } from "@/components/ar/para-medicos/ParaMedicos";
import { BarraV02, FechoV02, HeroV02, QuemProcuraV02 } from "@/components/ar/para-medicos/v02/ParaMedicosV02";
import { TRILHO_V02_JS } from "@/components/ar/para-medicos/v02/trilho.inline";
import { BOTAO_V02, HERO_V02, META_PARA_MEDICOS_V02, ROTA_PARA_MEDICOS_V02, VIDEOS_V02, WA_PARA_MEDICOS_V02 } from "@/content/para-medicos-v02";
import { ogDaRota } from "@/lib/og-rota";

/** A OG lê daqui (regra 11: o H1 da página). */
export const H1_PARA_MEDICOS_V02 = { titulo: HERO_V02.titulo, destaque: HERO_V02.destaque };

export const metadata: Metadata = {
  title: META_PARA_MEDICOS_V02.title,
  description: META_PARA_MEDICOS_V02.descricao,
  alternates: { canonical: ROTA_PARA_MEDICOS_V02 },
  robots: { index: false, follow: false },
  openGraph: ogDaRota(ROTA_PARA_MEDICOS_V02, { ogPropria: true }),
};

export default function ParaMedicosV02() {
  return (
    <div className="dg pm">
      <BarraV02 />
      <main>
        <HeroV02 />
        <QuemProcuraV02 />
        <Servicos rotuloProposta={BOTAO_V02} trilho={{ videos: VIDEOS_V02, setas: true }} />
        <RizzoosPorDentro />
        <FechoV02 />
      </main>
      <Rodape waText={WA_PARA_MEDICOS_V02} rota={ROTA_PARA_MEDICOS_V02} />
      <script dangerouslySetInnerHTML={{ __html: TRILHO_V02_JS }} />
    </div>
  );
}
