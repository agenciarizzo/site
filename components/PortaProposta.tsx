// A porta SECUNDÁRIA do funil (dono, 2026-12-03): "Montar proposta", o
// qualificador que mora no app (`PROPOSTA_URL`). Um componente só, pra o
// rótulo, o destino e o `data-cta` (a medição: `proposta_click`, em
// components/Medicao.tsx) não divergirem entre herói, chamada, fecho e rodapé.
// Quem decide o visual é a `className` do lugar. Desde 2026-12-13 (dono) ela é
// o botão PRINCIPAL na home e nas landings de cidade, as páginas que recebem Ads
// (o padrão da home de 2022, rizzo-os → DIAGNOSTICO_COMERCIAL_AR_MAPA §2.4); nas
// outras páginas segue um degrau abaixo do WhatsApp. SSG, zero JS.
import { PROPOSTA_URL } from "@/lib/site";
import { CTA_PROPOSTA } from "@/lib/nav";

export function PortaProposta({ className, seta = true }: { className?: string; seta?: boolean }) {
  return (
    <a className={className} data-cta="proposta" href={PROPOSTA_URL}>
      {CTA_PROPOSTA}
      {seta && (
        <>
          {" "}
          <span aria-hidden>→</span>
        </>
      )}
    </a>
  );
}
