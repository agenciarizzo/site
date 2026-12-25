// /para-medicos/recebido — o fim do pedido: o cartão de embarque com o resumo. O resumo vem desta aba
// (sessionStorage), nunca da URL.
// É aqui que a conversão `proposta_enviada` é contada (RECEBIDO_JS), e só quando a
// rota do servidor confirmou o envio. A lição de 2023 (rizzo-os →
// DIAGNOSTICO_COMERCIAL_AR_MAPA §2.4): o Ads ficou cego quando o endereço do fim
// mudou. Este endereço não muda sem levar a conversão junto.
// Fora do Google e fora da malha: só se chega aqui enviando o formulário.
import type { Metadata } from "next";
import Link from "next/link";
import "../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import "@/components/ar/para-medicos/v03/v03.css";
import "@/components/ar/para-medicos/v03/apresentadora.css";
import { RECEBIDO_PARA_MEDICOS, ROTA_PARA_MEDICOS, ROTA_RECEBIDO_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { CARTAO_V03, PASSAGEM_V03 } from "@/content/para-medicos-v03";
import { Rodape } from "@/components/ar/home/Fecho";
import { CartaoEmbarque, TopoV03 } from "@/components/ar/para-medicos/v03/ParaMedicosV03";
import { RECEBIDO_JS } from "@/components/ar/para-medicos/montagem.inline";
import { CARTAO_JS, DECOLA_JS } from "@/components/ar/para-medicos/v03/passagem.inline";

export const metadata: Metadata = {
  title: CARTAO_V03.title,
  alternates: { canonical: ROTA_RECEBIDO_PARA_MEDICOS },
  robots: { index: false, follow: false },
};

export default function Recebido() {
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
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS} />
      <script dangerouslySetInnerHTML={{ __html: CARTAO_JS + DECOLA_JS + RECEBIDO_JS }} />
    </div>
  );
}
