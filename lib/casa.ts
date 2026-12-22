// QUANTAS CASAS A AGÊNCIA JÁ ATENDEU — o número do site inteiro, CALCULADO.
//
// Dono, 2026-12-16 (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §1-2): o site
// publica a carteira publicada (`content/carteira.ts` menos `OCULTOS`) somada às
// casas NOVAS da carteira viva (`content/carteira-viva.ts`: nome fora da carteira
// e sem a marca "MESMA CASA"). É o critério do `scaffold/portfolio-b2b/medir-ar.mjs`
// do rizzo-os, o mesmo da `/apresentacao`, então as duas páginas nunca divergem.
//
// Por que existe: o "259" estava escrito à mão em 10 lugares (o número da página
// antiga) enquanto a carteira medida dava 280. Número escrito à mão envelhece
// sozinho. Agora toda página lê daqui, e `scripts/checar-casas.mjs` reprova o
// build se alguém escrever o número de novo.
//
// Sem import de `lib/praca.ts` de propósito: ele importa `content/home.ts`, que
// lê este arquivo (o import circular quebraria a ordem de inicialização).
// Estados e cidades usam a MESMA conta do `alcanceDaCasa()` de lá.
import { CARTEIRA, OCULTOS } from "@/content/carteira";
import { CARTEIRA_VIVA } from "@/content/carteira-viva";
import { chave } from "@/content/portfolio";

const ocultos = new Set(OCULTOS.map(chave));
const publicada = CARTEIRA.filter((c) => !ocultos.has(chave(c.nome)));
const nomes = new Set(publicada.map((c) => chave(c.nome)));
const novasDaViva = CARTEIRA_VIVA.filter((v) => !nomes.has(chave(v.nome)) && !/MESMA CASA/.test(v.origem));

/** Médicos, clínicas e hospitais atendidos desde 2012 (publicada + casas novas da viva). */
export const CASAS: number = publicada.length + novasDaViva.length;
/** Estados com casa na carteira publicada (= `alcanceDaCasa().estados`). */
export const ESTADOS: number = new Set(publicada.map((c) => c.uf)).size;
/** Cidades com casa na carteira publicada (= `alcanceDaCasa().cidades`). */
export const CIDADES: number = new Set(publicada.map((c) => c.cidade)).size;
/** Casas da carteira publicada numa cidade (mesma régua de cima: sem os `OCULTOS`). */
export const casasEm = (cidade: string): number => publicada.filter((c) => c.cidade === cidade).length;
