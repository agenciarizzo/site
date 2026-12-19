// As peças da v02 da /para-medicos (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §10):
// barra de topo (praças, telefone, WhatsApp pelo portão), herói PARADO sobre a arte do
// mapa, "quem procura" e o fecho. O resto da página reaproveita as seções da atual
// (serviços e o RizzoOS por dentro) com o botão trocado pelo link do app. SSG, zero JS.
import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortaProposta } from "@/components/PortaProposta";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { ROTA_PORTAO, CTA_WHATSAPP } from "@/lib/nav";
import { BARRA_V02, BOTAO_V02, FECHO_V02, HERO_V02, QUEM_PROCURA_V02, WA_PARA_MEDICOS_V02 } from "@/content/para-medicos-v02";

export function BarraV02() {
  const b = BARRA_V02;
  return (
    <div className="v2-barra">
      <p className="v2-pracas">
        {b.pracas.join(" · ")} <span>{b.brasil}</span>
      </p>
      <p className="v2-contato">
        <a href={b.telefoneHref} data-cta="telefone">
          {b.telefone}
        </a>
        {/* `data-wa`: o texto que a conversa abre; quem entrega ao portão é o GuardaOrigem. */}
        <Link className="v2-zap" href={ROTA_PORTAO} data-wa={WA_PARA_MEDICOS_V02} aria-label={`Falar no ${CTA_WHATSAPP}`}>
          <IconeWhats /> <span>{CTA_WHATSAPP}</span>
        </Link>
      </p>
    </div>
  );
}

export function HeroV02() {
  const h = HERO_V02;
  return (
    <section className="v2-hero" aria-labelledby="h1" style={{ "--v2-fundo": `url(${h.fundo})`, "--v2-fundo-cel": `url(${h.fundoCelular})` } as React.CSSProperties}>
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

export function FechoV02() {
  return (
    <section className="pm-fecho" aria-labelledby="h-fecho">
      <h2 id="h-fecho" className="h2">
        {FECHO_V02.titulo}
      </h2>
      <PortaProposta className="btn" rotulo={BOTAO_V02} />
    </section>
  );
}
