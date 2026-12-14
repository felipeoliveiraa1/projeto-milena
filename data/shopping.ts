/**
 * Catálogo de compras do plano de 20 dias da nutricionista (dezembro/2026).
 *
 * A lista é de uma semana da fase que ela escolher na tela: a semana 1
 * (líquida) ou uma das semanas 2 e 3 (sólidas). A quantidade de cada
 * ingrediente é a soma de (porção × dias) nas refeições da fase; na refeição
 * com duas opções, ela diz em quantos dias come a primeira. As porções moram no
 * próprio plano (data/meals.ts), na unidade daqui: `un`, `g` ou `ml`.
 *
 * Os ids ficam gravados nas marcas de "já comprado" (shopping_state.items), por
 * isso um id antigo só volta para o mesmo alimento. Os que eram de alimentos que
 * saíram do plano (ovos, peixe, quinoa, whey, kefir…) não voltam para outra
 * coisa: a marca antiga passaria a valer para o item novo.
 */

import { FASES, REFEICOES_ORDEM, type FaseId, type RefeicaoPlanoId } from "./meals";

export type Unidade = "un" | "g" | "ml";

export type ShoppingItem = {
  id: string;
  nome: string;
  /** A unidade das porções no plano (data/meals.ts). */
  unidade: Unidade;
  /** Aviso de rótulo ou de preparo que importa na hora de comprar. */
  nota?: string;
  /** Despensa: entra em toda lista, mesmo que a semana não use. */
  essencial?: boolean;
  /** Quantidade escrita à mão — a dos essenciais, que não sai da conta. */
  quantidade?: string;
  /**
   * Como o total da semana vira texto de compra ("2 latas", "1 dúzia e meia").
   * Sem ela, vale o arredondamento padrão da unidade.
   */
  formato?: (total: number) => string;
};

export type ShoppingCategory = {
  id: string;
  nome: string;
  icone: string;
  itens: ShoppingItem[];
};

/* -------------------------------------------------------------------------- */
/* Arredondamento                                                             */
/* -------------------------------------------------------------------------- */

// A divisão em ponto flutuante pode passar um fio do inteiro: 2,0000000001 não
// vira 3 maços.
const acima = (n: number, passo = 1) => Math.ceil(n / passo - 1e-9) * passo;

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

/**
 * Arredonda para cima no passo do tamanho — de 10 em 10 até 100, de 50 em 50
 * até 1.000, depois de 100 em 100 — e escreve em g/kg ou ml/L. A troca de
 * unidade é depois do arredondamento: 980 g vira "1 kg", nunca "1000 g".
 */
function formatarMedida(total: number, pequena: string, grande: string): string {
  if (total <= 0) return `0 ${pequena}`;
  const passo = total < 100 ? 10 : total < 1000 ? 50 : 100;
  const n = acima(total, passo);
  if (n < 1000) return `${n} ${pequena}`;
  return `${String(n / 1000).replace(".", ",")} ${grande}`;
}

export const formatarGramas = (total: number) => formatarMedida(total, "g", "kg");
const formatarMl = (total: number) => formatarMedida(total, "ml", "L");

const unidades = (total: number) => plural(acima(total), "unidade", "unidades");

/** Colheres de sopa de 10 g — a medida da chia no plano. */
const colheres = (total: number) =>
  `${formatarGramas(total)} (${plural(acima(total / 10), "colher de sopa", "colheres de sopa")})`;

export function formatarQuantidade(item: ShoppingItem, total: number): string {
  if (item.formato && total > 0) return item.formato(total);
  if (item.quantidade) return item.quantidade;
  if (item.unidade === "g") return formatarGramas(total);
  if (item.unidade === "ml") return formatarMl(total);
  return unidades(total);
}

/* -------------------------------------------------------------------------- */
/* Catálogo                                                                   */
/* -------------------------------------------------------------------------- */

export const SHOPPING_LIST: ShoppingCategory[] = [
  {
    id: "proteinas",
    nome: "Carnes",
    icone: "🍗",
    itens: [
      {
        id: "pr-frango-peito",
        nome: "Peito de frango ou carne bovina magra",
        unidade: "g",
        nota: "200 g por porção, como está no plano. A carne encolhe no preparo: compre com folga.",
      },
    ],
  },
  {
    id: "frutas",
    nome: "Frutas",
    icone: "🍍",
    itens: [
      {
        id: "fr-abacaxi",
        nome: "Abacaxi",
        unidade: "g",
        // Um abacaxi médio dá uns 700 g de fruta já descascada.
        formato: (g) =>
          `${plural(acima(g / 700), "abacaxi médio", "abacaxis médios")} (uns ${formatarGramas(g)} já descascado)`,
        nota: "2 fatias (140 g) por suco.",
      },
      {
        id: "fr-kiwi",
        nome: "Kiwi ou mamão",
        unidade: "un",
        formato: (n) => plural(acima(n), "kiwi", "kiwis"),
        nota: "1 por suco. No lugar de cada kiwi, vale 1 fatia média de mamão (50 g).",
      },
      {
        id: "fr-limao",
        nome: "Limão",
        unidade: "un",
        quantidade: "6 unidades",
        nota: "Para a água da manhã e para temperar.",
        essencial: true,
      },
    ],
  },
  {
    id: "folhas",
    nome: "Folhas e cheiro-verde",
    icone: "🥬",
    itens: [
      {
        id: "fo-couve",
        nome: "Couve",
        unidade: "un",
        // Um maço de couve tem umas 10 folhas.
        formato: (n) => `${plural(acima(n / 10), "maço", "maços")} (${acima(n)} folhas na semana)`,
        nota: "3 folhas por suco. Compre metade agora e metade no meio da semana.",
      },
      {
        id: "fo-alface",
        nome: "Alface ou mix de folhas",
        unidade: "g",
        // Um pé de alface dá uns 300 g de folha limpa.
        formato: (g) => `${formatarGramas(g)} de folhas (uns ${plural(acima(g / 300), "pé", "pés")} de alface)`,
        nota: "No plano a salada crua é à vontade; a conta usa 100 g por refeição. Lavada e bem seca, dura uns 4 dias.",
      },
      {
        id: "fo-salsinha",
        nome: "Salsinha",
        unidade: "un",
        formato: () => "1 maço",
        nota: "1 colher de sopa por caldinho.",
      },
    ],
  },
  {
    id: "legumes",
    nome: "Legumes",
    icone: "🥒",
    itens: [
      {
        id: "le-abobrinha",
        nome: "Abobrinha média",
        unidade: "un",
        formato: unidades,
        nota: "1 por caldinho.",
      },
      {
        id: "le-batata",
        nome: "Batata pequena",
        unidade: "un",
        formato: unidades,
        nota: "1 por caldinho.",
      },
      {
        id: "le-abobora",
        nome: "Abóbora ou mandioquinha",
        unidade: "g",
        nota: "60 g por refeição: 1/4 de xícara de abóbora ou 2 colheres de sopa de mandioquinha.",
      },
      {
        id: "le-cozidos",
        nome: "Vegetais para cozinhar (brócolis, vagem, chuchu, cenoura…)",
        unidade: "g",
        nota: "80 g por refeição, 1/2 xícara já cozido.",
      },
    ],
  },
  {
    id: "extras",
    nome: "Chia, psyllium e azeite",
    icone: "🫒",
    itens: [
      {
        id: "se-chia",
        nome: "Chia",
        unidade: "g",
        formato: colheres,
        nota: "1 colher de sopa por dia, hidratada por pelo menos 6 horas.",
      },
      {
        id: "ex-psyllium",
        nome: "Psyllium (casca) em pó",
        unidade: "un",
        quantidade: "1 pote",
        nota: "Veja quanto ainda tem em casa: é o mesmo da Farmácia.",
        essencial: true,
      },
      {
        // Mesmo alimento do catálogo antigo: o id continua.
        id: "go-azeite",
        nome: "Azeite de oliva extravirgem",
        unidade: "ml",
        essencial: true,
        quantidade: "1 garrafa",
        formato: (ml) => `1 garrafa (o plano usa uns ${formatarMl(ml)} na semana)`,
      },
    ],
  },
  {
    id: "temperos",
    nome: "Temperos",
    icone: "🌿",
    itens: [
      {
        id: "te-alho",
        nome: "Alho",
        unidade: "un",
        quantidade: "1 cabeça",
        formato: (n) => `1 cabeça (${plural(acima(n), "dente", "dentes")} nos caldinhos)`,
        essencial: true,
      },
      {
        id: "te-gengibre",
        nome: "Gengibre",
        unidade: "un",
        // No plano, 1 cm por caldinho: a conta da semana sai em centímetros.
        formato: (cm) => `1 pedaço (uns ${acima(cm)} cm para os caldinhos)`,
        nota: "Serve também para o chá.",
      },
      { id: "te-cebola", nome: "Cebola", unidade: "un", quantidade: "3 unidades", essencial: true },
      { id: "te-sal", nome: "Sal", unidade: "un", quantidade: "1 pacote", essencial: true },
    ],
  },
  {
    id: "bebidas",
    nome: "Água de coco, chás e rituais",
    icone: "🍵",
    itens: [
      {
        id: "be-agua-coco",
        nome: "Água de coco sem açúcar (opcional)",
        unidade: "un",
        quantidade: "se quiser: 300 ml por suco",
        nota: "No lugar da água do Suco Detox. Aberta, dura poucos dias na geladeira.",
        essencial: true,
      },
      {
        // Id novo: o "be-cha" de antes era só chá sem cafeína.
        id: "be-chas",
        nome: "Chás da nutricionista, e um calmante para a noite",
        unidade: "un",
        quantidade: "1 ou 2 caixas",
        nota: "Sem açúcar, até 1 litro por dia somando todos. O verde tem cafeína: à noite, só o calmante.",
        essencial: true,
      },
      {
        id: "be-propolis",
        nome: "Própolis",
        unidade: "un",
        quantidade: "1 frasco",
        nota: "Ritual da manhã, junto com o limão — só se cair bem. Compre quando estiver acabando.",
        essencial: true,
      },
    ],
  },
];

export const CATALOGO = new Map(
  SHOPPING_LIST.flatMap((c) =>
    c.itens.map((i) => [i.id, { ...i, categoriaId: c.id, categoria: c.nome, icone: c.icone }] as const),
  ),
);

export const ESSENCIAIS = SHOPPING_LIST.flatMap((c) => c.itens.filter((i) => i.essencial).map((i) => i.id));

/* -------------------------------------------------------------------------- */
/* A conta da semana                                                          */
/* -------------------------------------------------------------------------- */

const DIAS_DA_SEMANA = 7;

/**
 * Em quantos dias da semana ela come a opção 1 de cada refeição; o resto é a
 * opção 2. Só conta nas refeições com duas opções.
 */
export type DiasDaOpcao1 = Record<RefeicaoPlanoId, number>;

export const DIAS_PADRAO: DiasDaOpcao1 = { cafe: 4, almoco: 4, lanche: 4 };

/**
 * Chave do localStorage: a divisão é do aparelho, como uma preferência de tela.
 * Mudou com o plano de 20 dias: "opção 1 do lanche" passou a ser outra comida.
 */
export const CHAVE_DIAS_LISTA = "mais-leve-lista-dias-20";

/** Aceita qualquer coisa (o que estava gravado) e devolve uma divisão válida, de 0 a 7. */
export function normalizaDias(valor: unknown): DiasDaOpcao1 {
  const dias = { ...DIAS_PADRAO };
  if (!valor || typeof valor !== "object") return dias;
  for (const id of REFEICOES_ORDEM) {
    const n = (valor as Record<string, unknown>)[id];
    if (typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= DIAS_DA_SEMANA) dias[id] = n;
  }
  return dias;
}

/** Total da semana de cada ingrediente na fase: Σ (porção × dias da opção). */
export function totaisDaSemana(fase: FaseId, dias: DiasDaOpcao1): Map<string, number> {
  const totais = new Map<string, number>();
  for (const refeicao of FASES[fase].refeicoes) {
    const daOpcao1 = refeicao.opcoes.length > 1 ? dias[refeicao.id] : DIAS_DA_SEMANA;
    for (const opcao of refeicao.opcoes) {
      const n = opcao.numero === 1 ? daOpcao1 : DIAS_DA_SEMANA - daOpcao1;
      if (n <= 0) continue;
      for (const item of opcao.itens) {
        for (const { id, qtd } of item.ingredientes ?? []) {
          totais.set(id, (totais.get(id) ?? 0) + qtd * n);
        }
      }
    }
  }
  return totais;
}

export type LinhaDaLista = { item: ShoppingItem; total: number; quantidade: string };

/**
 * A lista da semana, por categoria, na ordem do catálogo. Entra o que a semana
 * usa e os essenciais de despensa; categoria sem nada some.
 */
export function listaDaSemana(
  fase: FaseId,
  dias: DiasDaOpcao1,
): { categoria: ShoppingCategory; itens: LinhaDaLista[] }[] {
  const totais = totaisDaSemana(fase, dias);
  return SHOPPING_LIST.map((categoria) => ({
    categoria,
    itens: categoria.itens
      .map((item) => {
        const total = totais.get(item.id) ?? 0;
        return { item, total, quantidade: formatarQuantidade(item, total) };
      })
      .filter((l) => l.total > 0 || l.item.essencial),
  })).filter((g) => g.itens.length > 0);
}
