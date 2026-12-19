// A OG da v02. Regra 11 do CLAUDE.md do site: o H1 DA PÁGINA, lido da mesma fonte que a
// página renderiza. Sem ela, a rota herdaria a OG da /para-medicos, com outro H1.
import { imagemOg, TAMANHO_OG } from "@/lib/og";
import { SEMENTE_PARA_MEDICOS } from "../page";
import { H1_PARA_MEDICOS_V02 } from "./page";

export const alt = `${H1_PARA_MEDICOS_V02.titulo}. ${H1_PARA_MEDICOS_V02.destaque}`;
export const size = TAMANHO_OG;
export const contentType = "image/png";

export default async function Og() {
  return imagemOg({ titulo: H1_PARA_MEDICOS_V02.titulo, destaque: H1_PARA_MEDICOS_V02.destaque, semente: SEMENTE_PARA_MEDICOS });
}
