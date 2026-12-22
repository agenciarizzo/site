// As peças da v03 da /para-medicos: a landing feita dos TICKETS do kit "Zero fricção" (dono,
// 2026-12-22: "essas são referências para a landing page"; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md
// §11). Cada bloco é um bilhete: moldura, picote, código de barras, a rota com o avião e o azulejo.
// O herói é o ticket 4 e a montagem é o canhoto dele. Duas cores por bilhete.
// SSG, zero "use client"; o encaixe é CSS puro.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { paredeKit, type CodigoKit } from "@/lib/athos/kit-zero-friccao";
import { ANCORA_MONTAR, HERO_PARA_MEDICOS, WA_PARA_MEDICOS } from "@/content/para-medicos";
import { ASSINATURA_V03, FECHO_V03, PARCEIROS_V03 } from "@/content/para-medicos-v03";
import { SELOS } from "@/content/landing-v3";
import { SBH_PARCERIA } from "@/content/home";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { IconesSociais } from "@/components/athos/IconesSociais";
import { CTA_WHATSAPP, ROTA_PORTAO } from "@/lib/nav";
import { BotaoMontar, QuemProcura, RizzoosPorDentro } from "../ParaMedicos";
import { Lasers } from "../v02/ParaMedicosV02";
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

/** Na landing o topo vem DEPOIS do herói (dono, 2026-12-22: "faz sentido após a dobra"): o `sticky`
 *  só gruda quando a rolagem chega nele, sem JS. As redes são as da v02. */
export function TopoV03({ comBotao = true }: { comBotao?: boolean }) {
  return (
    <header className="pm-topo">
      <Link className="pm-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image src="/logo_fundo_escuro_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={22} priority />
      </Link>
      {comBotao && (
        <div className="v3-topo-lado">
          <div className="v3-redes">
            <IconesSociais className="v3-redes-lista" />
            <Link href={ROTA_PORTAO} data-wa={WA_PARA_MEDICOS} aria-label={`Falar no ${CTA_WHATSAPP}`}>
              <IconeWhats />
            </Link>
          </div>
          <BotaoMontar lugar="topo" className="btn pm-topo-cta" />
        </div>
      )}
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

/** A barra de autoridade no canhoto (dono, 2026-12-22). O selo do Google é a imagem oficial, com o link
 *  do snippet: a regra do programa proíbe mudar cor ou proporção e pede meia altura livre em volta. A
 *  Meta entra em texto: o selo dela é só de quem tem o nível "com selo", e a casa é membro. */
function Parceiros() {
  const google = SELOS.find((s) => "selo" in s);
  const meta = SELOS.find((s) => s.rotulo === "Meta Business Partners");
  if (!google || !("selo" in google) || !meta) throw new Error("[para-medicos/v03] SELOS sem Google ou Meta");
  const sbh = SBH_PARCERIA;
  return (
    <div className="v3-parceiros">
      <a className="v3-google" href={google.href} target="_blank" rel="noopener">
        <img src={google.selo} alt="Selo Google Partner" width={67} height={64} />
      </a>
      <div>
        <p>{PARCEIROS_V03.rotulo}</p>
        <a href={sbh.link.href} target="_blank" rel="noopener">
          <img src={sbh.logo.src} alt={sbh.logo.alt} width={sbh.logo.w} height={sbh.logo.h} />
        </a>
        <a href={meta.href} target="_blank" rel="noopener">
          {meta.rotulo} · {PARCEIROS_V03.nivelMeta}
        </a>
      </div>
    </div>
  );
}

/** O herói é o ticket 4 (T05-CA): chumbo, com letra, azulejo e moldura amarelos. O canhoto é a montagem. */
export function HeroV03() {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="v3-moldura v3-ca v3-heroi" aria-labelledby="h1">
      <div className="v3-bilhete">
        <Lasers />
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
          <Parceiros />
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

/** Ticket 2 (papel com chumbo): o fecho. As fileiras do azulejo correm em sentidos opostos: é a vinheta
 *  da home, que a v02 usa, feita com as peças do kit. Só CSS; para com movimento reduzido. */
export function FechoV03() {
  return (
    <Bilhete cor="bc">
      <section className="pm-fecho" aria-labelledby="h-fecho">
        <div>
          <Rota />
          <h2 id="h-fecho" className="h2">
            {FECHO_V03}
          </h2>
          <BotaoMontar lugar="fecho" />
        </div>
        <Azulejo codigo="T06-BC" semente={1960} cols={8} rows={4} className="v3-corre" />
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
