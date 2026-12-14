/**
 * Em que dia do plano de 20 dias ela está e o que se come nele. Só conta, sem
 * React: quem chama passa a data e o dia 1 (Preferencias.planoInicio).
 */

import {
  DIAS_DO_PLANO,
  FASES,
  PLANO_DE_18_10,
  type FaseId,
  type RefeicaoPlano,
} from "@/data/meals";
import { diasAte, somarDias } from "./lembretes";

export type SituacaoDoPlano = {
  /** Dia do plano, contando do 1. Passa de 20 quando ele termina. */
  dia: number;
  fase: FaseId;
  /** Os 20 dias acabaram: vale a última fase até a nutricionista passar outro. */
  terminou: boolean;
};

/** Onde a data cai no plano de 20 dias, ou null antes de ele começar. */
export function situacaoDoPlano(data: string, inicio: string): SituacaoDoPlano | null {
  const dia = diasAte(data, inicio) + 1;
  if (dia < 1) return null;
  return {
    dia,
    fase: dia <= FASES.liquida.ate ? "liquida" : "solida",
    terminou: dia > DIAS_DO_PLANO,
  };
}

/** As refeições que valem na data: as da fase ou, antes do dia 1, as do plano de 18/10. */
export function planoDaData(data: string, inicio: string): RefeicaoPlano[] {
  const situacao = situacaoDoPlano(data, inicio);
  return situacao ? FASES[situacao.fase].refeicoes : PLANO_DE_18_10;
}

/** Primeiro e último dia da fase no calendário (AAAA-MM-DD). */
export function datasDaFase(fase: FaseId, inicio: string): { de: string; ate: string } {
  return {
    de: somarDias(inicio, FASES[fase].de - 1),
    ate: somarDias(inicio, FASES[fase].ate - 1),
  };
}
