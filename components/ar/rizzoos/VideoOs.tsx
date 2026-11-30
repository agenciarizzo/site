// O RizzoOS EM VÍDEO (2026-11-30, pedido do cliente: "coloca vídeo novo"): o
// vídeo mais recente da casa, aprovado e publicado em 17/11, logo depois do filme
// das sete telas. O filme mostra as telas paradas; o vídeo mostra o uso. Mesmo
// desenho do "Em vídeo" das cartas (components/ar/carta/VideoCarta.tsx): texto à
// esquerda, player 9:16 à direita. SSG, sem ilha (o <video> é nativo).
import { VideoCasa } from "@/components/ar/VideoCasa";

export function VideoOs() {
  return (
    <section className="os3-vid" aria-labelledby="h-os-vid" data-topo="claro">
      <div className="os3-vid-texto">
        <p className="os3-vid-rot">Em vídeo</p>
        <h2 id="h-os-vid">O RizzoOS em 30 segundos.</h2>
        <p>
          Enquanto o médico cuida do paciente, o marketing dele não pode parar. A peça chega pronta para aprovar
          no celular, o relatório do mês já vem resumido e a TV da recepção entra no ar com um toque.
        </p>
      </div>
      <VideoCasa id="rizzoos-voz-raphael" className="os3-vid-player" />
    </section>
  );
}
