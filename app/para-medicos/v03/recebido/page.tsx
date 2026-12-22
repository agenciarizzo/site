// /para-medicos/v03/recebido — o fim da v03: o cartão de embarque com o resumo do pedido. O resumo
// vem desta aba (sessionStorage), nunca da URL. A conversão é a mesma da /para-medicos/recebido
// (RECEBIDO_JS: só conta com o cookie que a rota de envio põe). Fora do Google e fora da malha.
import type { Metadata } from "next";
import Link from "next/link";
import "../../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v03/v03.css";
import { RECEBIDO_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { CARTAO_V03, PASSAGEM_V03, ROTA_PARA_MEDICOS_V03, ROTA_RECEBIDO_V03 } from "@/content/para-medicos-v03";
import { Rodape } from "@/components/ar/home/Fecho";
import { CartaoEmbarque, TopoV03 } from "@/components/ar/para-medicos/v03/ParaMedicosV03";
import { RECEBIDO_JS } from "@/components/ar/para-medicos/montagem.inline";
import { CARTAO_JS } from "@/components/ar/para-medicos/v03/passagem.inline";

export const metadata: Metadata = {
  title: CARTAO_V03.title,
  alternates: { canonical: ROTA_RECEBIDO_V03 },
  robots: { index: false, follow: false },
};

export default function RecebidoV03() {
  const campos: [string, string][] = [
    ["passageiro", PASSAGEM_V03.passageiro.rotulo],
    ["origem", PASSAGEM_V03.origem.rotulo],
    ["destino", PASSAGEM_V03.destino.rotulo],
  ];
  const resumo = `<dl id="v3-cartao" hidden>${campos.map(([id, rotulo]) => `<div><dt>${rotulo}</dt><dd data-c="${id}"></dd></div>`).join("")}</dl>`;
  return (
    <div className="dg pm v3">
      <TopoV03 comBotao={false} />
      <main>
        <CartaoEmbarque>
          <p className="rot">{CARTAO_V03.rotulo}</p>
          <h1>{CARTAO_V03.titulo}</h1>
          {/* HTML cru de propósito: o CARTAO_JS preenche antes da hidratação, e o React apagaria se fosse JSX. */}
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: resumo }} />
          <p>{RECEBIDO_PARA_MEDICOS.texto}</p>
          <Link className="btn" href="/portfolio">
            {RECEBIDO_PARA_MEDICOS.portfolio} <span aria-hidden>→</span>
          </Link>
        </CartaoEmbarque>
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS_V03} />
      <script dangerouslySetInnerHTML={{ __html: CARTAO_JS + RECEBIDO_JS }} />
    </div>
  );
}
