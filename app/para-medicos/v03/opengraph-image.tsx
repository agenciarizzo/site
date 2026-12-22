// A OG da v03. Regra 11 do CLAUDE.md do site: o H1 DA PÁGINA, lido da mesma fonte que a
// página renderiza. Sem ela, a rota herdaria a OG da /para-medicos, com outro endereço.
import { imagemOg, TAMANHO_OG } from "@/lib/og";
import { SEMENTE_PARA_MEDICOS } from "../page";
import { H1_PARA_MEDICOS_V03 } from "./page";

export const alt = `${H1_PARA_MEDICOS_V03.titulo}. ${H1_PARA_MEDICOS_V03.destaque}`;
export const size = TAMANHO_OG;
export const contentType = "image/png";

export default async function Og() {
  return imagemOg({ titulo: H1_PARA_MEDICOS_V03.titulo, destaque: H1_PARA_MEDICOS_V03.destaque, semente: SEMENTE_PARA_MEDICOS });
}
