// As peças da v03 da /para-medicos: a landing feita dos TICKETS do kit "Zero fricção" (dono,
// 2026-12-22: "essas são referências para a landing page"; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md
// §11). Cada bloco é um bilhete: moldura, picote, código de barras, a rota com o avião e o azulejo.
// O herói é o ticket 4 e a montagem é o canhoto dele. Duas cores por bilhete.
// SSG, zero "use client"; o encaixe é CSS puro.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { paredeKit, type CodigoKit } from "@/lib/athos/kit-zero-friccao";
import { ANCORA_MONTAR, CHAMADAS_PARA_MEDICOS, HERO_PARA_MEDICOS } from "@/content/para-medicos";
import { ASSINATURA_V03 } from "@/content/para-medicos-v03";
import { BotaoMontar, QuemProcura, RizzoosPorDentro } from "../ParaMedicos";
import { Passagem } from "./Passagem";

/** O avião da entrada do RizzoOS e dos banners (rizzo-os → src/components/login/voo/desenho.ts), verbatim. */
const AVIAO_D =
  "M50 3c3.2 0 5.4 6.5 5.4 17v20.5L92 61.5v6.2L55.4 56.4v21.4L66.5 87.5v4.3L50 87.2 33.5 91.8v-4.3l11.1-9.7V56.4L8 67.7v-6.2l36.6-21V20C44.6 9.5 46.8 3 50 3z";

/** A rota: o risco e o avião na ponta, como no bilhete. Decorativa. */
export function Rota() {
  return (
    <div className="v3-rota" aria-hidden>
      <i />
      <svg viewBox="0 0 100 100">
        <path transform="rotate(90 50 50)" d={AVIAO_D} />
      </svg>
    </div>
  );
}

function Azulejo({ codigo, semente, cols, rows, className = "" }: { codigo: CodigoKit; semente: number; cols: number; rows: number; className?: string }) {
  return (
    <div
      className={`v3-azulejo ${className}`}
      style={{ aspectRatio: `${cols} / ${rows}` }}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: paredeKit(codigo, semente, cols, rows) }}
    />
  );
}

type Cor = "ca" | "cb" | "ac" | "bc";

/** Um bilhete inteiro: corpo + canhoto com o código de barras. `cor` é a dupla do kit. */
function Bilhete({ cor, children }: { cor: Cor; children: ReactNode }) {
  return (
    <div className={`v3-moldura v3-${cor}`}>
      <div className="v3-bilhete">
        <div className="v3-corpo">{children}</div>
        <div className="v3-canhoto" aria-hidden>
          <span className="v3-barras" />
        </div>
      </div>
    </div>
  );
}

export function TopoV03({ comBotao = true }: { comBotao?: boolean }) {
  return (
    <header className="pm-topo">
      <Link className="pm-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image src="/logo_fundo_escuro_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={22} priority />
      </Link>
      {comBotao && <BotaoMontar lugar="topo" className="btn pm-topo-cta" />}
    </header>
  );
}

export function Assinatura() {
  return (
    <p className="v3-assinatura">
      <span>{ASSINATURA_V03.nome}</span> <b>{ASSINATURA_V03.mote}</b>
    </p>
  );
}

/** O herói é o ticket 4 (T05-CA): chumbo, com letra, azulejo e moldura amarelos. O canhoto é a montagem. */
export function HeroV03() {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="v3-moldura v3-ca v3-heroi" aria-labelledby="h1">
      <div className="v3-bilhete">
        <div className="v3-corpo">
          <Rota />
          <Assinatura />
          <h1 id="h1">
            {h.titulo} <span>{h.destaque}</span>
          </h1>
          <p className="pm-lede">{h.lede}</p>
          <Azulejo codigo="T05-CA" semente={1968} cols={12} rows={3} className="v3-encaixa" />
        </div>
        <div className="v3-canhoto pm-cartao" id={ANCORA_MONTAR}>
          <Passagem />
          <span className="v3-barras" aria-hidden />
        </div>
      </div>
    </section>
  );
}

/** Ticket 1 (chumbo com papel): o RizzoOS por dentro. */
export function RizzoosV03() {
  return (
    <Bilhete cor="cb">
      <Azulejo codigo="T01-CB" semente={1155} cols={20} rows={2} />
      <RizzoosPorDentro />
    </Bilhete>
  );
}

/** Ticket 3 (amarelo com chumbo): quem procura. */
export function QuemProcuraV03() {
  return (
    <Bilhete cor="ac">
      <QuemProcura />
      <Azulejo codigo="T03-AC" semente={1970} cols={20} rows={2} />
    </Bilhete>
  );
}

/** Ticket 2 (papel com chumbo): o fecho. */
export function FechoV03() {
  return (
    <Bilhete cor="bc">
      <section className="pm-fecho" aria-labelledby="h-fecho">
        <div>
          <Rota />
          <h2 id="h-fecho" className="h2">
            {CHAMADAS_PARA_MEDICOS.fecho}
          </h2>
          <BotaoMontar lugar="fecho" />
        </div>
        <Azulejo codigo="T06-BC" semente={1960} cols={6} rows={4} />
      </section>
    </Bilhete>
  );
}

/** O fim do pedido: o cartão de embarque, na dupla do ticket 4. */
export function CartaoEmbarque({ children }: { children: ReactNode }) {
  return (
    <Bilhete cor="ca">
      <section className="v3-embarque">
        <Rota />
        {children}
      </section>
      <Azulejo codigo="T05-CA" semente={1968} cols={20} rows={2} />
    </Bilhete>
  );
}
