// As peças da v02 da /para-medicos (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §10):
// barra de topo só com as redes (21/12), herói sobre a arte do mapa com lasers em CSS
// (21/12), "quem procura" e o fecho com a vinheta da home (21/12). O resto reaproveita as
// seções da atual (serviços com os trilhos de setas e os vídeos da v02, e o RizzoOS por
// dentro) com o botão trocado pelo link do app. SSG, zero "use client"; o único JS é o
// dos trilhos (trilho.inline.ts), e sem ele a página funciona inteira.
import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortaProposta } from "@/components/PortaProposta";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { IconesSociais } from "@/components/athos/IconesSociais";
import { ROTA_PORTAO, CTA_WHATSAPP } from "@/lib/nav";
import { BOTAO_V02, FECHO_V02, HERO_V02, QUEM_PROCURA_V02, REDES_V02, WA_PARA_MEDICOS_V02 } from "@/content/para-medicos-v02";

const GLIFO_YOUTUBE =
  "M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z";

/** A barra do topo (dono, 2026-12-21): só as redes, em ícone. Instagram, YouTube (quando
 *  houver endereço, ver `REDES_V02`) e WhatsApp, este pelo portão como todo o site. */
export function BarraV02() {
  return (
    <div className="v2-barra">
      <div className="v2-redes">
        <IconesSociais className="v2-redes-lista" />
        {REDES_V02.youtube && (
          <a href={REDES_V02.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube da Agência Rizzo">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
              <path fillRule="evenodd" d={GLIFO_YOUTUBE} />
            </svg>
          </a>
        )}
        {/* `data-wa`: o texto que a conversa abre; quem entrega ao portão é o GuardaOrigem. */}
        <Link className="v2-zap" href={ROTA_PORTAO} data-wa={WA_PARA_MEDICOS_V02} aria-label={`Falar no ${CTA_WHATSAPP}`}>
          <IconeWhats />
        </Link>
      </div>
    </div>
  );
}

/** Os lasers do herói (dono, 2026-12-21: "animar o Hero com lasers, sem exagerar"). Só CSS
 *  (transform + opacity, na GPU), decorativo. No celular ficam 2 dos 5 feixes, mais lentos;
 *  com `prefers-reduced-motion` param. */
export function Lasers() {
  return (
    <div className="v2-lasers" aria-hidden>
      <i className="v2-laser l1" />
      <i className="v2-laser l2" />
      <i className="v2-laser l3" />
      <i className="v2-laser l4" />
      <i className="v2-laser l5" />
    </div>
  );
}

export function HeroV02() {
  const h = HERO_V02;
  return (
    <section className="v2-hero" aria-labelledby="h1" style={{ "--v2-fundo": `url(${h.fundo})`, "--v2-fundo-cel": `url(${h.fundoCelular})` } as React.CSSProperties}>
      <Lasers />
      <Link className="v2-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image src="/logo_fundo_escuro_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={22} priority />
      </Link>
      <div className="v2-hero-texto">
        <h1 id="h1">{h.titulo}</h1>
        <p className="v2-destaque">{h.destaque}</p>
        <p className="v2-frase">{h.texto}</p>
        <PortaProposta className="btn" rotulo={BOTAO_V02} />
      </div>
    </section>
  );
}

export function QuemProcuraV02() {
  const q = QUEM_PROCURA_V02;
  return (
    <section className="pm-quem" aria-labelledby="h-quem">
      <p className="rot">{q.kicker}</p>
      <h2 id="h-quem" className="h2">
        {q.titulo}
      </h2>
      <ol className="pm-perfis">
        {q.perfis.map((t, i) => (
          <li key={t}>
            <b aria-hidden>{String(i + 1).padStart(2, "0")}</b>
            <p>{t}</p>
          </li>
        ))}
      </ol>
      <div className="pm-chamada">
        <p>{q.chamada}</p>
        <PortaProposta className="btn" rotulo={BOTAO_V02} />
      </div>
    </section>
  );
}

/** O fecho da proposta (dono, 2026-12-21: "trazer um efeito que já existe na home"): a
 *  VINHETA da home, as 4 camadas de faixas diagonais deslizando (classes do
 *  home-diagonal.css, que a v02 já carrega). Só CSS; para com `prefers-reduced-motion`. */
export function FechoV02() {
  return (
    <section className="vinheta v2-vinheta" aria-labelledby="h-fecho">
      <i className="v1" aria-hidden />
      <i className="v2" aria-hidden />
      <i className="v3" aria-hidden />
      <i className="v4" aria-hidden />
      <i className="v-veu" aria-hidden />
      <div className="vinheta-corpo">
        <h2 id="h-fecho">
          {FECHO_V02.antes} <span className="ouro">{FECHO_V02.acento}</span>
        </h2>
        <div className="vinheta-acoes">
          <PortaProposta className="btn" rotulo={BOTAO_V02} />
        </div>
      </div>
    </section>
  );
}
