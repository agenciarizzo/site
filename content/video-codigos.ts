// O texto ao lado do vídeo dos Códigos da semana (dono, 2026-12-23: "publique esse e coloque no site e
// landing"). Um texto só para a home e para a /para-medicos: o título é o da capa do vídeo, o parágrafo é o
// da legenda que o dono aprovou para as redes, e o fecho é o bordão da agência ("tem que usar em tudo").
import type { IdVideoCasa } from "@/content/videos-casa";

export const VIDEO_CODIGOS: { id: IdVideoCasa; kicker: string; titulo: string; acento: string; texto: string; bordao: string } = {
  id: "codigos-da-semana",
  kicker: "Em vídeo",
  titulo: "Clique não senta",
  acento: "na cadeira.",
  texto:
    "O paciente que chama pelo anúncio do Google traz um código no fim da mensagem. O doutor ou a equipe marca os que viraram consulta, e as campanhas são otimizadas para esse perfil de público.",
  bordao: "Zero fricção e paciente na recepção.",
};
