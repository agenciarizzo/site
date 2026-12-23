// O vídeo dos Códigos da semana na landing (dono, 2026-12-23), como bilhete: a primeira seção depois do
// herói, na dupla do ticket 2 (papel com chumbo), porque a capa do vídeo já é o ticket 4 (chumbo com amarelo).
// A porta é a da página (o pedido em três passos). SSG, zero JS; nada do vídeo baixa antes do play.
import { VideoCasa } from "@/components/ar/VideoCasa";
import { VIDEO_CODIGOS } from "@/content/video-codigos";
import { BotaoMontar } from "../ParaMedicos";
import { Bilhete } from "./ParaMedicosV03";

export function VideoV03() {
  const v = VIDEO_CODIGOS;
  return (
    <Bilhete cor="bc">
      <section className="cod-vid" aria-labelledby="h-codigos">
        <div className="cod-vid-texto">
          <p className="rot">{v.kicker}</p>
          <h2 id="h-codigos" className="h2">
            {v.titulo} <span className="leve">{v.acento}</span>
          </h2>
          <p className="cod-vid-prosa">{v.texto}</p>
          <p className="cod-vid-bordao">{v.bordao}</p>
          <BotaoMontar lugar="video" />
        </div>
        <VideoCasa id={v.id} className="cod-vid-player" />
      </section>
    </Bilhete>
  );
}
