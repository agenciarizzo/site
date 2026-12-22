// As peças da v03 da /para-medicos: a landing na linha do kit "Zero fricção" (rizzo-os →
// docs/AR_LINHA_ATHOS_NOVA_MAPA.md §12). O herói é o bilhete dos banners: cabeça chumbo com
// a assinatura, a parede de azulejo que se encaixa uma vez e a montagem num bilhete com
// picote. O resto da página é o da atual, só com a cor trocada (v03.css).
// SSG, zero "use client"; o encaixe é CSS puro.
import Image from "next/image";
import Link from "next/link";
import { paredeKit, type CodigoKit } from "@/lib/athos/kit-zero-friccao";
import { ANCORA_MONTAR, CHAMADAS_PARA_MEDICOS, HERO_PARA_MEDICOS } from "@/content/para-medicos";
import { ASSINATURA_V03 } from "@/content/para-medicos-v03";
import { BotaoMontar } from "../ParaMedicos";
import { Montagem } from "../Montagem";

export function FaixaKit({ codigo, semente, encaixa = false }: { codigo: CodigoKit; semente: number; encaixa?: boolean }) {
  return (
    <div
      className={encaixa ? "v3-faixa v3-encaixa" : "v3-faixa"}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: paredeKit(codigo, semente, 16, 2) }}
    />
  );
}

export function TopoV03() {
  return (
    <header className="pm-topo">
      <Link className="pm-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image src="/logo_fundo_escuro_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={22} priority />
      </Link>
      <BotaoMontar lugar="topo" className="btn pm-topo-cta" />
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

export function HeroV03() {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="pm-hero" aria-labelledby="h1">
      <div className="pm-hero-texto">
        <Assinatura />
        <h1 id="h1">
          {h.titulo} <span>{h.destaque}</span>
        </h1>
        <p className="pm-lede">{h.lede}</p>
      </div>
      <div className="pm-cartao" id={ANCORA_MONTAR}>
        <Montagem />
      </div>
    </section>
  );
}

export function FechoV03() {
  return (
    <section className="pm-fecho" aria-labelledby="h-fecho">
      <h2 id="h-fecho" className="h2">
        {CHAMADAS_PARA_MEDICOS.fecho}
      </h2>
      <BotaoMontar lugar="fecho" />
    </section>
  );
}
