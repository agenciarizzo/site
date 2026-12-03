// A porta SECUNDÁRIA do funil (dono, 2026-12-03): "Montar proposta", o
// qualificador que mora no app (`PROPOSTA_URL`). Um componente só, pra o
// rótulo, o destino e o `data-cta` (a medição: `proposta_click`, em
// components/Medicao.tsx) não divergirem entre herói, chamada, fecho e rodapé.
// Quem decide o visual é a `className` do lugar: sempre um degrau abaixo do
// WhatsApp do Mateus, que segue sendo o botão principal. SSG, zero JS.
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
