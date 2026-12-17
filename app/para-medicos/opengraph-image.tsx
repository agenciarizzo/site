// A OG desta rota. Regra 11 do CLAUDE.md do site: o H1 DA PÁGINA e o PANO DA
// PÁGINA, lidos da mesma fonte que a página renderiza.
import { imagemOg, TAMANHO_OG } from "@/lib/og";
import { H1_PARA_MEDICOS, SEMENTE_PARA_MEDICOS } from "./page";

export const alt = `${H1_PARA_MEDICOS.titulo} ${H1_PARA_MEDICOS.destaque}`;
export const size = TAMANHO_OG;
export const contentType = "image/png";

export default async function Og() {
  return imagemOg({ titulo: H1_PARA_MEDICOS.titulo, destaque: H1_PARA_MEDICOS.destaque, semente: SEMENTE_PARA_MEDICOS });
}
