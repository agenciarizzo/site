// O vídeo dos Códigos da semana na home (dono, 2026-12-23), logo depois de Serviços e antes dos cases: o
// serviço diz o que a casa faz, o vídeo mostra como o anúncio aprende com quem virou consulta. Mesmo desenho
// do "Em vídeo" da /rizzoos e das cartas (texto à esquerda, player 9:16 à direita), com a porta da home.
// SSG, zero JS; nada do vídeo baixa antes do play (components/ar/VideoCasa.tsx).
import { PortaProposta } from "@/components/PortaProposta";
import { VideoCasa } from "@/components/ar/VideoCasa";
import { VIDEO_CODIGOS } from "@/content/video-codigos";

export function VideoCodigos() {
  const v = VIDEO_CODIGOS;
  return (
    <section className="cod-vid" aria-labelledby="h-codigos" data-topo="claro">
      <div className="cod-vid-texto">
        <p className="rot">{v.kicker}</p>
        <h2 id="h-codigos" className="h2">
          {v.titulo} <span className="leve">{v.acento}</span>
        </h2>
        <p className="cod-vid-prosa">{v.texto}</p>
        <p className="cod-vid-bordao">{v.bordao}</p>
        <PortaProposta className="btn" />
      </div>
      <VideoCasa id={v.id} className="cod-vid-player" />
    </section>
  );
}
