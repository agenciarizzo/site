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
import { ASSINATURA_V03, FECHO_V03, PARCEIROS_V03, ZERO_FRICCAO_V03 } from "@/content/para-medicos-v03";
import { SELOS } from "@/content/landing-v3";
import { SBH_PARCERIA } from "@/content/home";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { IconesSociais } from "@/components/athos/IconesSociais";
import { CTA_WHATSAPP, ROTA_PORTAO } from "@/lib/nav";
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
 *  do snippet: a regra do programa proíbe mudar cor ou proporção e pede meia altura livre em volta. O
 *  SBH recomenda a agência (dono, 2026-12-22). A Meta fica fora até a casa ter o selo dela. */
function Parceiros() {
  const google = SELOS.find((s) => "selo" in s);
  if (!google || !("selo" in google)) throw new Error("[para-medicos/v03] SELOS sem o selo do Google");
  const sbh = SBH_PARCERIA;
  return (
    <div className="v3-parceiros">
      <a className="v3-google" href={google.href} target="_blank" rel="noopener">
        <img src={google.selo} alt="Selo Google Partner" width={67} height={64} />
      </a>
      <div>
        <p>{PARCEIROS_V03.sbh}</p>
        <a href={sbh.link.href} target="_blank" rel="noopener">
          <img src={sbh.logo.src} alt={sbh.logo.alt} width={sbh.logo.w} height={sbh.logo.h} />
        </a>
      </div>
    </div>
  );
}

/** A abertura (dono, 2026-12-22): o hangar, feito dos arcos do azulejo, abre as portas e o avião decola. Duas
 *  rotas: na tela larga ele sobe ao lado do texto; no celular, dentro da própria faixa. */
const ROTAS = {
  larga: "M300 232H700C900 232 1040 150 1085 -120",
  celular: "M300 232H690C860 232 960 190 1090 84",
};
function Decolagem() {
  return (
    <svg className="v3-cena" viewBox="0 0 1200 300" aria-hidden focusable="false">
      <clipPath id="v3-vao">
        <path d="M130 300A170 170 0 0 1 470 300Z" />
      </clipPath>
      <g className="v3-portas" clipPath="url(#v3-vao)">
        {[130, 300].map((x) => (
          <path key={x} d={[0, 1, 2, 3, 4].map((k) => `M${x + 2 + k * 34} 120h30v180h-30z`).join("")} />
        ))}
      </g>
      <g className="v3-hangar">
        <path d="M22 300A278 278 0 0 1 300 22" />
        <path d="M294 22.1A278 278 0 0 1 578 300" />
        <path d="M110 300A190 190 0 0 1 300 110" />
        <path d="M294 110.1A190 190 0 0 1 490 300" />
      </g>
      {(["larga", "celular"] as const).map((tela) => (
        <g key={tela} className={`v3-voo v3-voo-${tela}`}>
          <path className="v3-rastro" d={ROTAS[tela]} pathLength={1} />
          <g className="v3-aviao" style={{ offsetPath: `path("${ROTAS[tela]}")` }}>
            <path transform="rotate(90) scale(1.5) translate(-50 -50)" d={AVIAO_D} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** A abertura roda uma vez por visita: na segunda carga a capa já chega montada. */
const CAPA_JS = `try{if(sessionStorage.getItem("v3capa"))document.documentElement.setAttribute("data-capa","pronta");sessionStorage.setItem("v3capa","1")}catch(e){}`;

/** O herói é a capa: a moldura amarela fecha na tela, em qualquer aparelho. Chumbo com amarelo (ticket 4),
 *  e o canhoto é a montagem, livre desde o primeiro instante. A animação é CSS puro. */
export function HeroV03() {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="v3-moldura v3-ca v3-heroi" aria-labelledby="h1">
      <script dangerouslySetInnerHTML={{ __html: CAPA_JS }} />
      <div className="v3-bilhete">
        <div className="v3-corpo">
          <Assinatura />
          <p className="v3-zero">
            {ZERO_FRICCAO_V03.map((t) => (
              <span key={t}>{t} </span>
            ))}
          </p>
          <h1 id="h1">
            {h.titulo} <span>{h.destaque}</span>
          </h1>
          <Decolagem />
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
