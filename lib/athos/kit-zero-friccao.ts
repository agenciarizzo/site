// O KIT DE COR do "Zero fricção" (dono, 21 e 22/12/2026), em duas cores por peça. Fonte: rizzo-os →
// scripts/ads-specs/ar-azulejos-duplas.mjs e docs/AR_LINHA_ATHOS_NOVA_MAPA.md §12.
// Azulejo + dupla = código (`T05-CA`). A geometria é sempre do motor; aqui moram só os
// pares de cor aprovados que a página usa.
import { byId, pano } from "./athosPatterns";

const CHUMBO = "#323C46";
const PAPEL = "#F4EFE6";
const AMARELO = "#FFD200";

/** [cor do azulejo, chão] */
const DUPLAS = {
  CB: [PAPEL, CHUMBO],
  CA: [AMARELO, CHUMBO],
  BC: [CHUMBO, PAPEL],
  AC: [CHUMBO, AMARELO],
} as const;
const AZULEJOS = { T01: "trevo", T03: "circulo-triangulo", T05: "arco", T06: "concentricos" } as const;

export type CodigoKit = `${keyof typeof AZULEJOS}-${keyof typeof DUPLAS}`;

/** A parede do código, na semente pedida (cada faixa com a sua). */
export function paredeKit(codigo: CodigoKit, semente: number, cols: number, rows: number): string {
  const [azulejo, dupla] = codigo.split("-") as [keyof typeof AZULEJOS, keyof typeof DUPLAS];
  const [cor, chao] = DUPLAS[dupla];
  const motivo = AZULEJOS[azulejo];
  if (!byId(motivo)) throw new Error(`Azulejo fora do motor: ${codigo}`);
  return pano(motivo, [cor], "longe", semente, cols, rows, { fundo: chao });
}
