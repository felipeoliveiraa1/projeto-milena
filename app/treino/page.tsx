"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRightLeft, CheckCircle2, Clock, Dumbbell, Lightbulb, Repeat } from "lucide-react";
import { Eyebrow } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExerciseVideo } from "@/components/exercise-video";
import {
  TREINOS,
  TREINO_PADRAO,
  ehTreinoId,
  ehVersaoTreino,
  exercicioNaVersao,
  type ItemDoTreino,
  type Treino,
  type VersaoTreino,
} from "@/data/treino";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Escolhas guardadas no aparelho                                             */
/* -------------------------------------------------------------------------- */

// O último treino aberto e a aba (halteres ou aparelhos) ficam no aparelho,
// como a divisão da Lista: lidos por useSyncExternalStore, sem setState em
// efeito. No servidor e no primeiro render vale o padrão. Se o navegador não
// deixar gravar, a escolha vale até fechar a página — fica na memória.
const CHAVE_TREINO = "mais-leve-treino-escolhido";
const CHAVE_VERSAO = "mais-leve-treino-versao";

const naMemoria = new Map<string, string>();
const ouvintes = new Set<() => void>();

function lerEscolha(chave: string): string | null {
  const daMemoria = naMemoria.get(chave);
  if (daMemoria !== undefined) return daMemoria;
  try {
    return window.localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function gravarEscolha(chave: string, valor: string): void {
  naMemoria.set(chave, valor);
  try {
    window.localStorage.setItem(chave, valor);
  } catch {
    // sem localStorage — segue com a memória
  }
  ouvintes.forEach((l) => l());
}

function assinarEscolhas(callback: () => void): () => void {
  ouvintes.add(callback);
  return () => {
    ouvintes.delete(callback);
  };
}

function useEscolha<T extends string>(
  chave: string,
  valida: (valor: unknown) => valor is T,
  padrao: T,
): [T, (valor: T) => void] {
  const cru = useSyncExternalStore(
    assinarEscolhas,
    () => lerEscolha(chave),
    () => null,
  );
  return [valida(cru) ? cru : padrao, (valor) => gravarEscolha(chave, valor)];
}

/* -------------------------------------------------------------------------- */
/* Página                                                                     */
/* -------------------------------------------------------------------------- */

export default function TreinoPage() {
  const [treinoId, setTreinoId] = useEscolha(CHAVE_TREINO, ehTreinoId, TREINO_PADRAO);
  const [versao, setVersao] = useEscolha(CHAVE_VERSAO, ehVersaoTreino, "halteres");
  const treino = TREINOS.find((t) => t.id === treinoId) ?? TREINOS[0];

  return (
    <div className="stagger space-y-5">
      <header>
        <Eyebrow className="text-brand">Treino da personal</Eyebrow>
        <h2 className="font-display mt-2 text-4xl leading-none text-ink">Treino</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Musculação e funcional, 3 vezes por semana, na fase de adaptação. Escolha o treino do dia
          e como fazer: com halteres, do jeito que a personal passou, ou com aparelhos.
        </p>
      </header>

      <div role="radiogroup" aria-label="Treino do dia" className="grid grid-cols-3 gap-2">
        {TREINOS.map((t) => {
          const ativo = t.id === treino.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={ativo}
              onClick={() => setTreinoId(t.id)}
              className={cn(
                "flex min-h-[4.5rem] flex-col items-start justify-start rounded-2xl border px-3 py-2.5 text-left transition active:scale-[0.98]",
                ativo
                  ? "border-brand bg-brand text-bone shadow-[0_8px_18px_-12px_rgba(20,80,63,0.9)]"
                  : "border-line bg-surface text-ink hover:border-brand/40",
              )}
            >
              <span className="text-sm font-bold">{t.nome}</span>
              <span
                className={cn(
                  "mt-0.5 text-[0.6875rem] leading-snug",
                  ativo ? "text-bone/80" : "text-ink-muted",
                )}
              >
                {t.foco}
              </span>
            </button>
          );
        })}
      </div>

      <Tabs
        value={versao}
        onValueChange={(v) => {
          if (ehVersaoTreino(v)) setVersao(v);
        }}
        className="w-full"
      >
        <TabsList>
          <TabsTrigger value="halteres" className="flex-1">
            Halteres
          </TabsTrigger>
          <TabsTrigger value="aparelhos" className="flex-1">
            Aparelhos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="halteres" className="space-y-3">
          <p className="px-1 text-xs leading-relaxed text-ink-muted">
            Do jeito que a personal passou: {treino.itens.length} exercícios, na ordem.
          </p>
          <ListaDeExercicios treino={treino} versao="halteres" />
        </TabsContent>

        <TabsContent value="aparelhos" className="space-y-3">
          <p className="rounded-xl2 bg-brand-soft/60 px-3.5 py-3 text-xs leading-relaxed text-brand-deep">
            Halteres e caneleira viram um aparelho que trabalha o mesmo músculo; os exercícios de
            peso do corpo ficam iguais. Séries e intervalo são os da personal. A carga do aparelho é
            outra: comece leve e ajuste com ela. Não tem o aparelho? Faça a versão da aba Halteres.
          </p>
          <ListaDeExercicios treino={treino} versao="aparelhos" />
        </TabsContent>
      </Tabs>

      <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-ink-muted">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
        <span>
          Terminou? Marque “Fazer a atividade física do dia” na{" "}
          <Link href="/rotina" className="font-semibold text-brand underline-offset-2 hover:underline">
            Rotina
          </Link>{" "}
          — conta como o treino do dia.
        </span>
      </p>
    </div>
  );
}

function ListaDeExercicios({ treino, versao }: { treino: Treino; versao: VersaoTreino }) {
  return (
    <ol className="space-y-3">
      {treino.itens.map((item, i) => (
        <CardExercicio key={`${treino.id}-${i}`} item={item} versao={versao} numero={i + 1} />
      ))}
    </ol>
  );
}

function Selo({
  icone: Icone,
  forte,
  children,
}: {
  icone: typeof Repeat;
  forte?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold",
        forte ? "bg-brand-soft text-brand" : "bg-line-soft text-ink-soft",
      )}
    >
      <Icone className="h-3 w-3 shrink-0" /> {children}
    </span>
  );
}

function CardExercicio({
  item,
  versao,
  numero,
}: {
  item: ItemDoTreino;
  versao: VersaoTreino;
  numero: number;
}) {
  const ex = exercicioNaVersao(item, versao);
  const trocou = versao === "aparelhos" && item.aparelho !== undefined;
  const igual = versao === "aparelhos" && item.aparelho === undefined;

  return (
    <li className="rounded-card border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(25,21,18,0.04),0_14px_30px_-20px_rgba(25,21,18,0.3)]">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand"
        >
          {numero}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.9375rem] font-bold leading-snug text-ink">{ex.nome}</p>
          {trocou && (
            <p className="mt-1 flex items-start gap-1 text-[0.6875rem] leading-snug text-ink-muted">
              <ArrowRightLeft className="mt-px h-3 w-3 shrink-0" />
              No lugar de {item.personal.nome}
            </p>
          )}
          {igual && (
            <p className="mt-1 text-[0.6875rem] leading-snug text-ink-muted">
              Igual à aba Halteres
            </p>
          )}

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <Selo icone={Repeat} forte>
              {ex.series}
            </Selo>
            {trocou ? (
              <Selo icone={Dumbbell}>comece leve</Selo>
            ) : (
              ex.carga && <Selo icone={Dumbbell}>{ex.carga}</Selo>
            )}
            {ex.intervalo && <Selo icone={Clock}>{ex.intervalo} de descanso</Selo>}
          </div>

          {ex.dica && (
            <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink-soft">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              {ex.dica}
            </p>
          )}

          <ExerciseVideo nome={ex.nome} videoId={ex.videoId} rotulo="Ver vídeo" />
        </div>
      </div>
    </li>
  );
}
