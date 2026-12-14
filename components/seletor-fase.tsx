"use client";

import { useState } from "react";
import { FASES, FASES_ORDEM, type FaseId } from "@/data/meals";
import { hojeKey } from "@/lib/date";
import { dataCurtaDe } from "@/lib/lembretes";
import { useAgoraVivo } from "@/lib/now";
import { datasDaFase, situacaoDoPlano } from "@/lib/plano";
import { usePreferencias } from "@/lib/settings";
import { cn } from "@/lib/utils";

/**
 * A fase que a tela mostra: a que ela tocou ou, sem toque, a de hoje. Antes de
 * o plano começar é a líquida, que é a próxima.
 */
export function useFaseNaTela() {
  const { prefs, carregando } = usePreferencias();
  const agora = useAgoraVivo();
  const [escolhida, setEscolhida] = useState<FaseId | null>(null);
  const situacao =
    agora && !carregando ? situacaoDoPlano(hojeKey(agora), prefs.planoInicio) : null;
  return {
    fase: escolhida ?? situacao?.fase ?? "liquida",
    situacao,
    inicio: prefs.planoInicio,
    esperando: carregando,
    mudar: setEscolhida,
  };
}

/**
 * As duas fases do plano de 20 dias, lado a lado, com as datas de cada uma. A
 * mesma escolha na Dieta e na Lista: abre na fase de hoje, e ela pode olhar a
 * outra — a compra da semana que vem, por exemplo.
 */
export function SeletorFase({
  fase,
  situacao,
  inicio,
  esperando,
  mudar,
}: ReturnType<typeof useFaseNaTela>) {
  const faseDeHoje = situacao && !situacao.terminou ? situacao.fase : null;
  return (
    <div role="group" aria-label="Fase do plano" className="grid grid-cols-2 gap-2">
      {FASES_ORDEM.map((id) => {
        const ativa = id === fase;
        const { de, ate } = datasDaFase(id, inicio);
        return (
          <button
            key={id}
            type="button"
            aria-pressed={ativa}
            onClick={() => mudar(id)}
            className={cn(
              "rounded-xl2 border px-3.5 py-3 text-left transition",
              ativa
                ? "border-clay bg-clay text-bone"
                : "border-line bg-surface text-ink-soft hover:border-clay/40",
            )}
          >
            <span className="block text-sm font-bold">{FASES[id].quando}</span>
            <span className={cn("block text-xs", ativa ? "text-bone/85" : "text-ink-muted")}>
              {FASES[id].nome}
            </span>
            <span
              className={cn(
                "mt-1 block text-[0.6875rem] font-semibold tabular",
                ativa ? "text-bone/85" : "text-ink-muted",
                // As datas guardam o lugar até o dia 1 dela chegar.
                esperando && "invisible",
              )}
            >
              {dataCurtaDe(de)} a {dataCurtaDe(ate)}
              {faseDeHoje === id && " · agora"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
