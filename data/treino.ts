/**
 * Treino da personal, de 22/11/2026: musculação e funcional, 3 vezes por
 * semana, na fase de adaptação, para reduzir gordura. São 3 treinos, na ordem
 * em que vieram (A, B e C), cada exercício com as séries, a carga e o
 * intervalo que a personal passou. "0 kg" virou "Peso do corpo".
 *
 * A versão com aparelhos foi pedida em 22/11: a personal passou o treino com
 * halteres e caneleira, e a Milena queria também a opção de fazer na máquina.
 * Só trocam os exercícios com peso de fora (halteres e caneleira), cada um por
 * um aparelho ou polia que trabalha o mesmo músculo, no mesmo sentido do
 * movimento. Os de peso do corpo e a bicicleta ficam iguais nas duas abas — a
 * personal os deixou sem carga de propósito na adaptação. Séries e intervalo
 * seguem os da personal; a carga do aparelho fica sem número: começa leve.
 * Polia, voador e cadeira flexora existem até na academia do prédio; quando a
 * academia não tiver o aparelho, vale a versão com halteres.
 *
 * Os vídeos são do YouTube e foram conferidos em 22/11: existem, deixam tocar
 * dentro do app e mostram o exercício do nome, na posição da foto do treino.
 */

export type VersaoTreino = "halteres" | "aparelhos";

export type Exercicio = {
  nome: string;
  /** Do jeito da personal: "3x12", "3x12 cada perna", "4x 1 min", "20 min". */
  series: string;
  /** "5 kg", "5 kg cada lado" ou "Peso do corpo". Sem o campo, não se aplica (bicicleta). */
  carga?: string;
  /** Descanso entre as séries. */
  intervalo?: string;
  /** ID do vídeo no YouTube. */
  videoId: string;
  /** Uma linha de execução, só quando ajuda a acertar o aparelho. */
  dica?: string;
};

export type ItemDoTreino = {
  /** Como a personal passou. */
  personal: Exercicio;
  /** A troca por aparelho. Sem ela, o exercício é o mesmo nas duas abas. */
  aparelho?: Exercicio;
};

export type TreinoId = "a" | "b" | "c";

export type Treino = {
  id: TreinoId;
  nome: string;
  /** O que o treino trabalha, para ela escolher o do dia. */
  foco: string;
  itens: ItemDoTreino[];
};

const INTERVALO = "40 s";
const PESO_DO_CORPO = "Peso do corpo";
const BICICLETA: ItemDoTreino = {
  personal: { nome: "Bicicleta", series: "20 min", videoId: "dMJ5LO5NwY8" },
};

export const TREINOS: Treino[] = [
  {
    id: "a",
    nome: "Treino A",
    foco: "Pernas, bíceps e ombros",
    itens: [
      {
        personal: {
          nome: "Abdominal Remador com Apoio",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "6C3KOYr_J0k",
        },
      },
      {
        personal: {
          nome: "Afundo com Halteres",
          series: "3x12 cada perna",
          carga: "5 kg cada lado",
          intervalo: INTERVALO,
          videoId: "7MKHBgJcX5I",
        },
        aparelho: {
          nome: "Afundo no Smith",
          series: "3x12 cada perna",
          intervalo: INTERVALO,
          videoId: "qoB-mdm4hYU",
        },
      },
      {
        personal: {
          nome: "Agachamento Livre",
          series: "3x12",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "umv7w9BgZbo",
        },
      },
      {
        personal: {
          nome: "Agachamento Isométrico na Parede",
          series: "4x 1 min",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "p1KsWs_SNjg",
        },
      },
      {
        personal: {
          nome: "Rosca Concentrada",
          series: "3x12",
          carga: "5 kg",
          intervalo: INTERVALO,
          videoId: "EEpvOQAAtRo",
        },
        aparelho: {
          nome: "Rosca Unilateral na Polia Baixa",
          series: "3x12 cada braço",
          intervalo: INTERVALO,
          videoId: "D0vVhZw9iAo",
        },
      },
      {
        personal: {
          nome: "Rosca Martelo Sentado com Halteres",
          series: "3x12",
          carga: "5 kg",
          intervalo: INTERVALO,
          videoId: "zJgwwvS2pBc",
        },
        aparelho: {
          nome: "Rosca Martelo na Polia com Corda",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "pHfjOl6JUSg",
        },
      },
      {
        personal: {
          nome: "Desenvolvimento Sentado com Halteres (Pegada Neutra)",
          series: "3x12",
          carga: "4 kg",
          intervalo: INTERVALO,
          videoId: "c2ZwgNWd21k",
        },
        aparelho: {
          nome: "Desenvolvimento na Máquina",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "Xd5bgkvYdfk",
          dica: "Se a máquina tiver pegada neutra (palmas uma de frente para a outra), use essa — é a da personal.",
        },
      },
      {
        personal: {
          nome: "Elevação Lateral Sentado com Halteres",
          series: "3x12",
          carga: "4 kg",
          intervalo: INTERVALO,
          videoId: "YsfdRrrKKcc",
        },
        aparelho: {
          nome: "Elevação Lateral na Polia Baixa",
          series: "3x12 cada braço",
          intervalo: INTERVALO,
          videoId: "1OjCf6JyGuU",
        },
      },
    ],
  },
  {
    id: "b",
    nome: "Treino B",
    foco: "Peito, tríceps e parte interna da coxa",
    itens: [
      {
        personal: {
          nome: "Abdominal Supra Solo",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "fhGI76QdK2A",
        },
      },
      {
        personal: {
          nome: "Supino Inclinado com Halteres",
          series: "3x12",
          carga: "3 kg",
          intervalo: INTERVALO,
          videoId: "RGeSgQmO1EU",
        },
        aparelho: {
          nome: "Supino Inclinado na Máquina",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "BQUTDJgOnvw",
        },
      },
      {
        personal: {
          nome: "Flexão de Braços na Parede",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "msMPUMk8Z7U",
        },
      },
      {
        personal: {
          nome: "Crucifixo com Halteres",
          series: "3x12",
          carga: "5 kg",
          intervalo: INTERVALO,
          videoId: "uDMmccuPVPQ",
        },
        aparelho: {
          nome: "Voador (Peck Deck)",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "QJT52jGuyVE",
        },
      },
      {
        personal: {
          nome: "Tríceps Francês com Halteres",
          series: "3x12",
          carga: "5 kg",
          intervalo: INTERVALO,
          videoId: "qLnV4qPXeSw",
        },
        aparelho: {
          nome: "Tríceps Francês na Polia com Corda",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "PlQOxSm_ZWI",
        },
      },
      {
        personal: {
          nome: "Adução Simultânea com Caneleira",
          series: "3x12",
          carga: "2 kg",
          intervalo: INTERVALO,
          videoId: "zAuFuBlCT8w",
        },
        aparelho: {
          nome: "Cadeira Adutora",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "Wf602gn_9zU",
        },
      },
      {
        personal: {
          nome: "Adução de Quadril com Caneleira",
          series: "3x12",
          carga: "3 kg cada perna",
          intervalo: INTERVALO,
          videoId: "Vgw2jCzpyxY",
        },
        aparelho: {
          nome: "Adução em Pé na Polia Baixa",
          series: "3x12 cada perna",
          intervalo: INTERVALO,
          videoId: "ivCztwt2Vdo",
        },
      },
      BICICLETA,
    ],
  },
  {
    id: "c",
    nome: "Treino C",
    foco: "Costas, posterior da coxa e pernas",
    itens: [
      {
        personal: {
          nome: "Abdominal Oblíquo Alternado",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "y6IxHcU52mI",
        },
      },
      {
        personal: {
          nome: "Remada Unilateral com Halteres — Pegada Supinada (Serrote)",
          series: "3x12",
          carga: "4 kg",
          intervalo: INTERVALO,
          videoId: "uJn4Nr-uXfM",
        },
        aparelho: {
          nome: "Remada Baixa na Polia — Pegada Supinada",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "R_a8kgA6cPY",
          dica: "Palmas para cima, como na remada da personal.",
        },
      },
      {
        personal: {
          nome: "Crucifixo Inverso com Halteres",
          series: "3x12",
          carga: "4 kg",
          intervalo: INTERVALO,
          videoId: "5P0DUzvhITA",
        },
        aparelho: {
          nome: "Voador Inverso",
          series: "3x12",
          intervalo: INTERVALO,
          videoId: "wjlX-5DTjBQ",
        },
      },
      {
        // Pela foto do treino: em pé, pés afastados e braços cruzados no
        // peito — o "bom dia" sem carga.
        personal: {
          nome: "Posterior de Coxa",
          series: "3x12",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "WyotNB7wXxo",
        },
      },
      {
        personal: {
          nome: "Stiff com Halteres",
          series: "3x15",
          carga: "5 kg",
          intervalo: INTERVALO,
          videoId: "zPhI_hpBuZE",
        },
        aparelho: {
          nome: "Cadeira Flexora",
          series: "3x15",
          intervalo: INTERVALO,
          videoId: "Zss6E3VU6X0",
        },
      },
      {
        personal: {
          nome: "Panturrilha Unilateral no Step",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "sv-eyvgdruo",
        },
      },
      {
        personal: {
          nome: "Agachamento Lateral Alternado",
          series: "3x15 cada lado",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "hkL3HYAgjDk",
        },
      },
      {
        personal: {
          nome: "Agachamento Sumô",
          series: "3x15",
          carga: PESO_DO_CORPO,
          intervalo: INTERVALO,
          videoId: "n8NCoU0ZiMo",
        },
      },
      BICICLETA,
    ],
  },
];

export const TREINO_PADRAO: TreinoId = "a";

export function ehTreinoId(valor: unknown): valor is TreinoId {
  return valor === "a" || valor === "b" || valor === "c";
}

export function ehVersaoTreino(valor: unknown): valor is VersaoTreino {
  return valor === "halteres" || valor === "aparelhos";
}

/** O exercício na versão pedida: na aba de aparelhos, a troca — se houver. */
export function exercicioNaVersao(item: ItemDoTreino, versao: VersaoTreino): Exercicio {
  return versao === "aparelhos" && item.aparelho ? item.aparelho : item.personal;
}

/** Quantos exercícios trocam na versão com aparelhos. */
export function trocasPorAparelho(treino: Treino): number {
  return treino.itens.filter((i) => i.aparelho).length;
}
