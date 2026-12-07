/* eslint-disable @next/next/no-img-element */
// 14 · PORTFÓLIO CALMO (dono, 2026-12-07): a grade de sites no ar que substitui,
// na home, o palco de 700svh do `Portfolio.tsx` ("moderna demais, difícil e
// fica lenta a navegação"). SSG puro, zero JS: nada de trilho, cena, motor ou
// vídeo. Cada cartão é UM link, em nova aba, pro site do cliente no ar.
//
// O link, como no /portfolio (`gal-site`): `target="_blank"` com `rel="noopener"`,
// sem `nofollow` e sem `noreferrer` (a visita chega ao GA do cliente com a
// origem). O domínio fica à vista: quem clica sabe pra onde vai.
//
// <img> cru, como no /portfolio: a composição já vem otimizada (webp 1200×1500)
// e o site é SSG ~zero JS; `width`/`height` reservam o espaço (zero salto).
import Link from "next/link";
import { PORTFOLIO_SITES_HOME } from "@/content/home";
import { PORTFOLIO } from "@/content/portfolio";
import { enderecoDe } from "@/lib/enderecos";

const dominio = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** As peças da home com o endereço do site no ar. Peça fora do acervo ou sem
 *  endereço no cadastro quebra o build (§⚖️: link adivinhado não entra). */
function sitesNoAr() {
  return PORTFOLIO_SITES_HOME.pecas.map((imagem) => {
    const p = PORTFOLIO.find((x) => x.imagem === imagem);
    if (!p) throw new Error(`[portfolio-home] "${imagem}" não está em content/portfolio.ts`);
    const url = enderecoDe(p.cliente);
    if (!url) throw new Error(`[portfolio-home] "${p.cliente}" não tem endereço no cadastro (lib/enderecos.ts) — sem link, não entra na home`);
    return { p, url };
  });
}

export function PortfolioSites() {
  const sites = sitesNoAr();
  return (
    <section className="pfs" aria-labelledby="h-pf" data-topo="claro">
      <div className="pfs-cabeca">
        <div>
          <p className="rot">{PORTFOLIO_SITES_HOME.kicker}</p>
          <h2 id="h-pf" className="h2">
            {PORTFOLIO_SITES_HOME.h2}
          </h2>
        </div>
        <p>{PORTFOLIO_SITES_HOME.lede}</p>
      </div>
      <ul className="pfs-grade">
        {sites.map(({ p, url }) => (
          <li key={p.imagem}>
            <a href={url} target="_blank" rel="noopener" title={`Abrir ${dominio(url)} em nova aba`}>
              <img src={p.imagem} alt={p.alt} loading="lazy" decoding="async" width={p.largura} height={p.altura} />
              <span className="pfs-nome">{p.cliente}</span>
              <span className="pfs-ctx">
                {p.espec} · {p.praca}
              </span>
              <span className="pfs-dom">
                {dominio(url)} <span aria-hidden>↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Link className="pf-completo" href={PORTFOLIO_SITES_HOME.completo.href}>
        {PORTFOLIO_SITES_HOME.completo.rotulo} <span aria-hidden>→</span>
      </Link>
    </section>
  );
}
