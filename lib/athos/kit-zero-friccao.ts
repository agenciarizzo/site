// O KIT DE COR do "Zero fricção" (dono, 21 e 22/12/2026). Fonte: rizzo-os →
// scripts/ads-specs/ar-azulejos-duplas.mjs e docs/AR_LINHA_ATHOS_NOVA_MAPA.md §12.
// Azulejo + dupla = código (`T05-CA`). A geometria é sempre do motor; aqui moram só os
// pares de cor aprovados. Amarelo com teal no azulejo está reprovado: não há dupla pra isso.
import { byId, pano } from "./athosPatterns";

const CHUMBO = "#323C46";
const PAPEL = "#F4EFE6";
const AMARELO = "#FFD200";
const TEAL = "#0097A7";
const BRANCO = "#FFFFFF";

/** [cor do azulejo, chão] */
const DUPLAS = {
  CB: [PAPEL, CHUMBO],
  CA: [AMARELO, CHUMBO],
  AC: [CHUMBO, AMARELO],
  TB: [BRANCO, TEAL],
  TC: [TEAL, CHUMBO],
} as const;
const AZULEJOS = { T01: "trevo", T05: "arco", T08: "quarto", T10: "triangulo" } as const;

export type CodigoKit = `${keyof typeof AZULEJOS}-${keyof typeof DUPLAS}`;

/** A parede do código, na semente pedida (cada faixa com a sua). */
export function paredeKit(codigo: CodigoKit, semente: number, cols: number, rows: number): string {
  const [azulejo, dupla] = codigo.split("-") as [keyof typeof AZULEJOS, keyof typeof DUPLAS];
  const [cor, chao] = DUPLAS[dupla];
  const motivo = AZULEJOS[azulejo];
  if (!byId(motivo)) throw new Error(`Azulejo fora do motor: ${codigo}`);
  return pano(motivo, [cor], "longe", semente, cols, rows, { fundo: chao });
}
