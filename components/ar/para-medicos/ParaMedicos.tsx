// As peças PRÓPRIAS da landing /para-medicos (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §3 A2).
// Todo o resto da página é importado sem alteração de `components/ar/home/**`.
//
// · HeroCampanha: as mesmas classes do herói da home (`.capa`, `.hero-*`), com o
//   texto da campanha e a MESMA malha geométrica (`Malha`, exportada do herói). Porta principal = a proposta; o WhatsApp,
//   pelo portão, um degrau abaixo (regra 4 do CLAUDE.md do site: página de Ads).
// · Faixa: a linha contínua / o positivo e negativo, desenhados pelo MOTOR
//   (`lib/athos/athosPatterns.js`, regra 2: nunca à mão), HTML estático.
// · ModoDeTrabalhar: os 4 pilares da linha de 07/12, com a lista `.pilares` da home.
import Link from "next/link";
import { PortaProposta } from "@/components/PortaProposta";
import { Malha } from "@/components/ar/home/Hero";
import { ROTA_PORTAO } from "@/lib/nav";
import { panoLinhaParaMedicos, PANOS_PARA_MEDICOS } from "@/lib/athos/panos";
import { HERO_PARA_MEDICOS, MODO_PARA_MEDICOS } from "@/content/para-medicos";

export function HeroCampanha({ waText }: { waText: string }) {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="capa pm-capa" aria-labelledby="h1" data-topo="escuro">
      <div className="hero-texto">
        <p className="rot">{h.kicker}</p>
        <h1 id="h1">
          {h.titulo} <span>{h.destaque}</span>
        </h1>
        <p className="hero-lede">{h.lede}</p>
        <div className="hero-acoes">
          <PortaProposta className="btn" />
          <Link className="hero-zap" href={ROTA_PORTAO} data-wa={waText}>
            Falar no WhatsApp <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      <Malha rows={5} classe="geo-larga" />
      <Malha rows={4} classe="geo-estreita" />
    </section>
  );
}

export function Faixa({ qual }: { qual: keyof typeof PANOS_PARA_MEDICOS }) {
  const html = panoLinhaParaMedicos(qual);
  return <div className="band pm-faixa" aria-hidden dangerouslySetInnerHTML={{ __html: html }} />;
}

export function ModoDeTrabalhar() {
  const m = MODO_PARA_MEDICOS;
  return (
    <section className="pm-modo" aria-labelledby="h-modo" data-topo="claro">
      <p className="rot">{m.kicker}</p>
      <h2 id="h-modo" className="h2" data-reveal>
        {m.titulo}
      </h2>
      <ul className="pilares pm-pilares">
        {m.pilares.map((p) => (
          <li key={p.num}>
            <b>{p.num}</b>
            <div>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
