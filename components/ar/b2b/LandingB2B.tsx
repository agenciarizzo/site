// A LANDING B2B — `/cartas/clinicas-e-consultorios` e `/cartas/rede-hospitalar`
// viram landing de venda pra clínica com vários médicos, policlínica e hospital
// pequeno: blocos curtos, prova por nome real, UMA porta (o WhatsApp, pelo
// portão). Plano e porquê: rizzo-os → docs/AQUISICAO_AR_MAPA.md §15.6.
//
// Por que um componente NOVO (aditivo > reescrita): o carta-molde segue servindo
// as outras 7 rotas de `paginaCarta`, e o hospital-molde fica no repo intacto
// (nenhuma rota o renderiza mais; voltar a ele é trocar uma linha no page.tsx).
//
// O que NÃO muda, de propósito, pra o efeito da página nova ser medível e a
// busca não perder nada: a URL, o `title`/`description`, o H1 (`head` do
// registro, que a OG de rede-hospitalar também lê, regra 11), os tweaks do
// hero (o mesmo campo de azulejos de antes), e o FAQ inteiro com o `FAQPage`.
//
// PORTA ÚNICA: as duas rotas estão em `ROTAS_SO_WHATSAPP` (lib/nav.ts), então
// Topo e Rodape já tiram a proposta sozinhos; o corpo daqui só tem o WhatsApp.
// O formulário entra no fecho como linha de apoio (regra 4: "tem empresa que se
// comunica apenas assim"), depois do botão, nunca ao lado.
//
// SSG puro, zero "use client" aqui. A única ilha é o `Motor` da linha, o mesmo
// de toda página `.dg`: é ele que abre as peças do hero (nascem com
// `clip-path: inset(100%)`, medido em 2026-12-07) e vira o topo em pílula. Sem
// palco nesta página, ele recebe zero cenas.
import Link from "next/link";
import Image from "next/image";
import "@/app/home-diagonal.css";
import "@/components/ar/cidade/cidade-molde.css";
import "./landing-b2b.css";
import { Topo } from "@/components/ar/home/Topo";
import { Autoridade } from "@/components/ar/home/Prova";
import { Rodape } from "@/components/ar/home/Fecho";
import { Malha } from "@/components/ar/cidade/Praca";
import { Motor } from "@/components/ar/home/Motor";
import { PORTFOLIO_MODO } from "@/content/home";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { cartaJsonLd } from "@/lib/carta-jsonld";
import type { Tweaks } from "@/lib/tweaks.mjs";
import { ROTA_PORTAO, CTA_FALAR_EQUIPE, ROTA_FORMULARIO, CTA_FORMULARIO } from "@/lib/nav";
import { FORMULARIO_ATIVO } from "@/lib/contato";
import type { Carta } from "@/content/cartas";
import { PORTFOLIO, type PecaPortfolio } from "@/content/portfolio";
import { GRUPOS_B2B, PASSOS_B2B, B2B_CTA, type LandingB2B as Landing } from "@/content/landing-b2b";

function Porta({ waText, classe = "btn" }: { waText: string; classe?: string }) {
  return (
    <Link className={classe} href={ROTA_PORTAO} data-wa={waText}>
      <span className="zap">
        <IconeWhats />
      </span>
      {CTA_FALAR_EQUIPE}
    </Link>
  );
}

/** A 1ª peça do acervo de cada nome, na ordem da lista. Nome sem peça é erro de build (§⚖️: prova não some calada). */
function pecasDaProva(nomes: string[]): PecaPortfolio[] {
  return nomes.map((n) => {
    const p = PORTFOLIO.find((x) => x.cliente === n);
    if (!p) throw new Error(`[landing-b2b] "${n}" não tem peça em content/portfolio.ts — a prova é nome real com peça publicada.`);
    return p;
  });
}

export function LandingB2B({ c, l, t }: { c: Carta; l: Landing; t: Tweaks }) {
  const rota = `/cartas/${c.slug}`;
  const prova = pecasDaProva(l.prova);

  return (
    <div className="dg cid b2b" data-b2b={c.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cartaJsonLd(c)) }} />
      <Topo waText={c.waText} rota={rota} />

      <section className="capa" aria-labelledby="h1" data-topo="escuro">
        <div className="hero-texto">
          <p className="rot">{l.kicker}</p>
          <h1 id="h1">
            {c.head[0]} {c.head[1]} <span>{c.head[2]}</span>
          </h1>
          <p className="hero-lede">{l.lede}</p>
          <div className="hero-acoes">
            <Porta waText={c.waText} />
          </div>
          <p className="b2b-praquem">{l.praQuem}</p>
        </div>
        <Malha t={t} rows={5} classe="geo-larga" />
        <Malha t={t} rows={4} classe="geo-estreita" />
      </section>

      <Autoridade />

      {GRUPOS_B2B.map((g, i) => (
        <section className="b2b-grupo" key={g.rot} aria-labelledby={`h-b2b-${i}`} data-topo="claro">
          <p className="rot">{g.rot}</p>
          <h2 id={`h-b2b-${i}`} className="h2">
            {g.titulo}
          </h2>
          <ul className="b2b-blocos">
            {g.blocos.map((b) => (
              <li key={b.t}>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="b2b-prova" aria-labelledby="h-b2b-prova" data-topo="claro">
        <h2 id="h-b2b-prova" className="h2">
          {l.provaTitulo}
        </h2>
        <ul className="b2b-pecas">
          {prova.map((p) => (
            <li key={p.cliente}>
              <Image src={p.imagem} alt={p.alt} width={p.largura} height={p.altura} sizes="(max-width: 760px) 100vw, 25vw" loading="lazy" />
              <p className="b2b-cliente">{p.cliente}</p>
              <p>{p.contexto}</p>
            </li>
          ))}
        </ul>
        <Link className="b2b-mais" href="/clientes">
          Ver a lista completa de clientes <span aria-hidden>→</span>
        </Link>
      </section>

      <section className="b2b-grupo b2b-passos" aria-labelledby="h-b2b-passos" data-topo="claro">
        <h2 id="h-b2b-passos" className="h2">
          Como começa
        </h2>
        <ol className="b2b-blocos">
          {PASSOS_B2B.map((b) => (
            <li key={b.t}>
              <h3>{b.t}</h3>
              <p>{b.d}</p>
            </li>
          ))}
        </ol>
        <Porta waText={c.waText} />
      </section>

      <section className="cid-qn" aria-labelledby="h-qn" data-topo="escuro">
        <h2 id="h-qn">{c.quandoNaoTitulo}</h2>
        <div>
          {c.quandoNao.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      {/* As perguntas DO REGISTRO, verbatim — a MESMA lista que o `FAQPage` publica. */}
      <section className="perguntas" aria-labelledby="h-faq" id="perguntas" data-topo="escuro">
        <h2 id="h-faq" className="h2">
          Perguntas que sempre chegam
        </h2>
        <div className="faq-lista">
          {c.faq.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <i aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="b2b-cta" aria-labelledby="h-b2b-cta" data-topo="escuro">
        <h2 id="h-b2b-cta" className="h2">
          {B2B_CTA.titulo}
        </h2>
        <Porta waText={c.waText} />
        <p>{B2B_CTA.apoio}</p>
        {FORMULARIO_ATIVO && (
          <p className="b2b-form">
            <Link href={ROTA_FORMULARIO}>{CTA_FORMULARIO} →</Link>
          </p>
        )}
      </section>

      <Rodape waText={c.waText} rota={rota} />
      <Motor cenas={[]} focos={[]} modo={PORTFOLIO_MODO} />
    </div>
  );
}
