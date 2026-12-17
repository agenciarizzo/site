// /para-medicos/recebido — a página do fim da montagem da proposta.
// É aqui que a conversão `proposta_enviada` é contada (RECEBIDO_JS), e só quando a
// rota do servidor confirmou o envio. A lição de 2023 (rizzo-os →
// DIAGNOSTICO_COMERCIAL_AR_MAPA §2.4): o Ads ficou cego quando o endereço do fim
// mudou. Este endereço não muda sem levar a conversão junto.
// Fora do Google e fora da malha: só se chega aqui enviando o formulário.
import type { Metadata } from "next";
import Link from "next/link";
import "../../home-diagonal.css";
import "@/components/ar/para-medicos/para-medicos.css";
import { RECEBIDO_PARA_MEDICOS, ROTA_PARA_MEDICOS, ROTA_RECEBIDO_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { Rodape } from "@/components/ar/home/Fecho";
import { TopoCampanha } from "@/components/ar/para-medicos/ParaMedicos";
import { RECEBIDO_JS } from "@/components/ar/para-medicos/montagem.inline";

export const metadata: Metadata = {
  title: RECEBIDO_PARA_MEDICOS.title,
  alternates: { canonical: ROTA_RECEBIDO_PARA_MEDICOS },
  robots: { index: false, follow: false },
};

export default function Recebido() {
  const r = RECEBIDO_PARA_MEDICOS;
  return (
    <div className="dg pm">
      <TopoCampanha />
      <main>
        <section className="pm-recebido" aria-labelledby="h1">
          <h1 id="h1">{r.titulo}</h1>
          <p>{r.texto}</p>
          <Link className="btn" href="/portfolio">
            {r.portfolio} <span aria-hidden>→</span>
          </Link>
        </section>
      </main>
      <Rodape waText={WA_PARA_MEDICOS} rota={ROTA_PARA_MEDICOS} />
      <script dangerouslySetInnerHTML={{ __html: RECEBIDO_JS }} />
    </div>
  );
}
