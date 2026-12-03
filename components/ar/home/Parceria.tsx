// Parceria SBH (dono, 2026-12-03): a seção azul da home com a parceria
// institucional com o Sindicato Brasiliense de Hospitais. Server component,
// zero JS. O texto mora em `content/home.ts` (SBH_PARCERIA); o estilo, em
// `app/home-diagonal.css` (`.dg .sbh`), no marinho da marca do SBH.
import Image from "next/image";
import { SBH_PARCERIA } from "@/content/home";

export function ParceriaSbh() {
  const p = SBH_PARCERIA;
  return (
    <section className="sbh" aria-labelledby="h-sbh" data-topo="escuro">
      <div className="sbh-caixa">
        <Image className="sbh-logo" src={p.logo.src} alt={p.logo.alt} width={p.logo.w} height={p.logo.h} />
        <div className="sbh-texto">
          <p className="rot">{p.kicker}</p>
          <h2 id="h-sbh" className="h2">
            {p.titulo} <span className="leve">{p.acento}</span>
          </h2>
          <p className="sbh-lede">{p.texto}</p>
          <a className="sbh-link" href={p.link.href} target="_blank" rel="noopener">
            {p.link.rotulo} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
