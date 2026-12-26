// Os clipes de trabalho na home (dono, 2026-12-26), logo antes da grade de sites: a grade só mostra site, e
// aqui aparecem também os anúncios e a TV da recepção. Cada clipe leva à página do serviço.
// SSG, zero JS; nenhum vídeo baixa antes do play (components/ar/VideoCasa.tsx).
import Link from "next/link";
import { VideoCasa } from "@/components/ar/VideoCasa";
import { CLIPES_TRABALHO } from "@/content/clipes-trabalho";

export function Clipes() {
  const c = CLIPES_TRABALHO;
  return (
    <section className="clp" aria-labelledby="h-clipes" data-topo="claro">
      <div className="clp-cabeca">
        <div>
          <p className="rot">{c.kicker}</p>
          <h2 id="h-clipes" className="h2">
            {c.titulo} <span className="leve">{c.acento}</span>
          </h2>
        </div>
        <p className="clp-lede">{c.lede}</p>
      </div>
      <ul className="clp-faixa" tabIndex={0} aria-label="Clipes de trabalho">
        {c.itens.map((i) => (
          <li key={i.id}>
            <VideoCasa id={i.id} className="clp-player" />
            <Link href={i.href}>
              {i.nome} <span aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
