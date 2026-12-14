/**
 * Planos alimentares da nutricionista.
 *
 * O de agora é o de 20 dias (dezembro/2026), em duas fases: a semana 1 é
 * líquida; as semanas 2 e 3 têm refeições sólidas. O de 18/10 — três refeições
 * com duas opções em cada — fica só para mostrar os dias em que ele valia. Qual
 * plano vale em cada data é conta de lib/plano.ts, a partir do dia em que ela
 * começou (Preferencias.planoInicio).
 *
 * Os textos dos itens são os da prescrição: não se reescreve dose de comida.
 * As regras em volta (metas, jejum, o que evitar e o que mudou) moram em
 * data/alimentacao.ts; a lista de compras (data/shopping.ts) e o preparo
 * (data/prep.ts) saem daqui.
 *
 * Até 17/10 o app seguia um cardápio de 7 dias com quatro refeições. Os ids das
 * refeições continuam os de sempre — o histórico de refeições marcadas depende
 * deles —, e "jantar" fica só para mostrar os dias antigos: era o id da quarta
 * refeição, a que fechava a janela.
 */

export type RefeicaoId = "cafe" | "almoco" | "lanche" | "jantar";

/** As refeições do plano atual: "jantar" não entra mais. */
export type RefeicaoPlanoId = Exclude<RefeicaoId, "jantar">;

/**
 * Dia em que o primeiro plano da nutricionista entrou. Daqui em diante o dia
 * tem três refeições, no plano de 20 dias também; antes, quatro — e os dias
 * antigos continuam contando as quatro, para o histórico não mudar de nota.
 */
export const PLANO_ATUAL_DESDE = "2026-10-18";

/** As refeições do plano atual, na ordem do dia. */
export const REFEICOES_ORDEM: RefeicaoPlanoId[] = ["cafe", "almoco", "lanche"];

/** As quatro refeições do cardápio de 29/09 a 17/10. */
const REFEICOES_ANTES_DO_PLANO: RefeicaoId[] = ["cafe", "almoco", "lanche", "jantar"];

/**
 * Quais refeições valem numa data "AAAA-MM-DD". Comparar o texto basta: nesse
 * formato, a ordem alfabética é a ordem do calendário. Sai uma cópia, para
 * quem usa não mexer na lista de todo mundo.
 */
export function refeicoesDaData(data: string): RefeicaoId[] {
  return data >= PLANO_ATUAL_DESDE ? [...REFEICOES_ORDEM] : [...REFEICOES_ANTES_DO_PLANO];
}

/**
 * Nome de cada refeição. O horário não mora aqui: vem de horariosDaJanela()
 * (lib/janela.ts), porque ela pode mudar a janela em /ajustes.
 */
export const REFEICOES_META: Record<RefeicaoId, { nome: string }> = {
  cafe: { nome: "Café da manhã" },
  almoco: { nome: "Almoço" },
  // A última refeição do dia desde 18/10.
  lanche: { nome: "Lanche da tarde" },
  // Só nos dias antigos: a refeição que fechava a janela até 17/10.
  jantar: { nome: "Fecha a janela" },
};

/* -------------------------------------------------------------------------- */
/* Tipos do plano                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Ingrediente de um item, por porção, na unidade do catálogo de compras
 * (data/shopping.ts): `un`, `g` ou `ml`. Quando a prescrição diz "X ou Y", vai
 * para a compra o X, e a nota do item da lista lembra o Y.
 */
export type Ingrediente = { id: string; qtd: number };

export type ItemPlano = {
  /** Como está na prescrição — não reescrever. */
  texto: string;
  /** Só no plano de agora: a lista de compras não olha para o anterior. */
  ingredientes?: Ingrediente[];
};

export type OpcaoRefeicao = {
  id: string;
  numero: 1 | 2;
  /** Nome curto, para o botão e o título da opção. */
  nome: string;
  itens: ItemPlano[];
  /**
   * Proteína da opção, em gramas — estimativa do app a partir de tabelas de
   * alimentos comuns, não um número da prescrição. Na tela sempre vem com
   * "(estimativa)".
   */
  proteina: number;
  nota?: string;
};

export type RefeicaoPlano = {
  id: RefeicaoPlanoId;
  nome: string;
  /** O horário escrito na prescrição. O do app sai da janela dela (lib/janela.ts). */
  horarioNoPlano?: string;
  nota?: string;
  /** Uma opção só, ou duas para ela escolher. */
  opcoes: OpcaoRefeicao[];
};

export type FaseId = "liquida" | "solida";

export type FasePlano = {
  id: FaseId;
  /** "Semana 1" | "Semanas 2 e 3". */
  quando: string;
  nome: string;
  /** Dias do plano em que a fase vale, contando do 1. */
  de: number;
  ate: number;
  refeicoes: RefeicaoPlano[];
};

/* -------------------------------------------------------------------------- */
/* O plano de 20 dias                                                         */
/* -------------------------------------------------------------------------- */

/** Quantos dias o plano dura, contando o primeiro. */
export const DIAS_DO_PLANO = 20;

/**
 * Dia 1 do plano, se ela não disser outro em Ajustes. A prescrição não traz a
 * data de começo: 14/12 é a segunda-feira seguinte ao dia em que ela mandou.
 */
export const PLANO_20_DIAS_DESDE = "2026-12-14";

/*
 * Como as porções viraram ingredientes (para a lista de compras):
 * - "1 kiwi ou 1 fatia de mamão", "frango ou carne", "abóbora ou mandioquinha":
 *   vale o primeiro, e a nota do item da lista lembra o outro;
 * - 1 colher de sopa de chia conta 10 g, e a de sobremesa de azeite, 10 ml;
 * - "salada crua à vontade" conta 100 g de folhas, só para ter um número;
 * - a "versão menor da refeição sólida" não diz quanto menor: a compra conta a
 *   porção do almoço, para não faltar.
 * A proteína é estimativa arredondada: 200 g de frango ou carne magra ~45 g — a
 * conta do peso cru, porque o plano não diz se é cru ou pronto (pronto, passa
 * disso) —, e o resto do prato de 1 a 4 g. Varia com a marca e o preparo.
 */

const SUCO_DETOX: Ingrediente[] = [
  { id: "fr-abacaxi", qtd: 140 },
  { id: "fr-kiwi", qtd: 1 },
  { id: "fo-couve", qtd: 3 },
];

const CALDINHO_DETOX: Ingrediente[] = [
  { id: "le-abobrinha", qtd: 1 },
  { id: "le-batata", qtd: 1 },
  { id: "te-alho", qtd: 1 },
  { id: "te-gengibre", qtd: 1 },
  { id: "fo-salsinha", qtd: 1 },
];

const CARNE: Ingrediente[] = [{ id: "pr-frango-peito", qtd: 200 }];
const CHIA: Ingrediente[] = [{ id: "se-chia", qtd: 10 }];

// A Farmácia já tem psyllium antes do almoço e do lanche. O plano não diz se o
// da refeição substitui aquele, e somar os dois por conta própria pesa no
// intestino: quem responde é a nutricionista.
const NOTA_PSYLLIUM =
  "Este psyllium é do plano alimentar. A Farmácia também tem psyllium, de 10 g, antes do almoço e do lanche: pergunte à nutricionista se um fica no lugar do outro, antes de tomar os dois. Sempre bem diluído e com bastante água.";

export const FASES: Record<FaseId, FasePlano> = {
  liquida: {
    id: "liquida",
    quando: "Semana 1",
    nome: "Fase líquida",
    de: 1,
    ate: 7,
    refeicoes: [
      {
        id: "cafe",
        nome: REFEICOES_META.cafe.nome,
        horarioNoPlano: "7h/8h",
        opcoes: [
          {
            id: "liquida-cafe",
            numero: 1,
            nome: "Suco Detox (500 ml)",
            proteina: 3,
            itens: [
              { texto: "2 fatias de abacaxi (140 g)", ingredientes: [SUCO_DETOX[0]] },
              { texto: "1 kiwi ou 1 fatia média de mamão (50 g)", ingredientes: [SUCO_DETOX[1]] },
              { texto: "3 folhas de couve", ingredientes: [SUCO_DETOX[2]] },
              { texto: "300 ml de água ou água de coco" },
            ],
          },
        ],
      },
      {
        id: "almoco",
        nome: REFEICOES_META.almoco.nome,
        horarioNoPlano: "12h/13h",
        nota: NOTA_PSYLLIUM,
        opcoes: [
          {
            id: "liquida-almoco",
            numero: 1,
            nome: "Caldinho Detox",
            proteina: 48,
            itens: [
              { texto: "1 abobrinha média", ingredientes: [CALDINHO_DETOX[0]] },
              { texto: "1 batata pequena cozida", ingredientes: [CALDINHO_DETOX[1]] },
              { texto: "1 dente de alho", ingredientes: [CALDINHO_DETOX[2]] },
              { texto: "1 pedaço pequeno de gengibre", ingredientes: [CALDINHO_DETOX[3]] },
              { texto: "Salsinha a gosto, sal e água", ingredientes: [CALDINHO_DETOX[4]] },
              { texto: "200 g de frango ou carne vermelha magra", ingredientes: CARNE },
              { texto: "Adicionar 1 colher de chá de psyllium" },
            ],
          },
        ],
      },
      {
        id: "lanche",
        nome: REFEICOES_META.lanche.nome,
        horarioNoPlano: "16h/17h",
        nota: "Última refeição do dia, até as 17h.",
        opcoes: [
          {
            id: "liquida-lanche",
            numero: 1,
            nome: "Suco Detox e Gel de Chia",
            proteina: 5,
            itens: [
              {
                texto: "Suco Detox (500 ml), conforme a receita do café da manhã",
                ingredientes: SUCO_DETOX,
              },
              {
                texto:
                  "Gel de Chia: 1 colher de sopa de chia hidratada em 100 ml de água ou água de coco",
                ingredientes: CHIA,
              },
              { texto: "Chá calmante, se desejar" },
            ],
          },
        ],
      },
    ],
  },
  solida: {
    id: "solida",
    quando: "Semanas 2 e 3",
    nome: "Refeições sólidas",
    de: 8,
    ate: DIAS_DO_PLANO,
    refeicoes: [
      {
        id: "cafe",
        nome: REFEICOES_META.cafe.nome,
        horarioNoPlano: "7h/8h",
        nota: NOTA_PSYLLIUM,
        opcoes: [
          {
            id: "solida-cafe",
            numero: 1,
            nome: "Suco Detox com psyllium",
            proteina: 3,
            itens: [
              {
                texto:
                  "Suco Detox (500 ml): 2 fatias médias de abacaxi (140 g), 1 kiwi ou 1 fatia média de mamão (50 g), 3 folhas de couve e 300 ml de água ou água de coco",
                ingredientes: SUCO_DETOX,
              },
              { texto: "1 colher de sobremesa de psyllium diluído" },
            ],
          },
        ],
      },
      {
        id: "almoco",
        nome: REFEICOES_META.almoco.nome,
        horarioNoPlano: "12h/13h",
        opcoes: [
          {
            id: "solida-almoco",
            numero: 1,
            nome: "Refeição sólida",
            proteina: 48,
            itens: [
              {
                texto:
                  "60 g de carboidrato leve: 1/4 de xícara de abóbora ou 2 colheres de sopa de mandioquinha",
                ingredientes: [{ id: "le-abobora", qtd: 60 }],
              },
              { texto: "200 g de frango ou carne bovina magra", ingredientes: CARNE },
              {
                texto: "80 g de vegetais cozidos (1/2 xícara)",
                ingredientes: [{ id: "le-cozidos", qtd: 80 }],
              },
              {
                texto: "Salada crua à vontade + 1 colher de sobremesa de azeite",
                ingredientes: [
                  { id: "fo-alface", qtd: 100 },
                  { id: "go-azeite", qtd: 10 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "lanche",
        nome: REFEICOES_META.lanche.nome,
        horarioNoPlano: "16h/17h",
        nota: "Última refeição do dia, até as 17h.",
        opcoes: [
          {
            id: "solida-lanche-1",
            numero: 1,
            nome: "Caldinho Detox",
            proteina: 49,
            itens: [
              { texto: "Caldinho Detox", ingredientes: CALDINHO_DETOX },
              { texto: "200 g de frango ou carne bovina magra", ingredientes: CARNE },
              { texto: "1 colher de sopa de chia hidratada", ingredientes: CHIA },
              { texto: "Chá calmante antes de dormir" },
            ],
          },
          {
            id: "solida-lanche-2",
            numero: 2,
            nome: "Refeição sólida menor",
            proteina: 49,
            itens: [
              {
                texto:
                  "Versão menor da refeição sólida, mantendo os ingredientes e proporções previstos",
                ingredientes: [
                  { id: "le-abobora", qtd: 60 },
                  { id: "le-cozidos", qtd: 80 },
                  { id: "fo-alface", qtd: 100 },
                  { id: "go-azeite", qtd: 10 },
                ],
              },
              { texto: "200 g de frango ou carne bovina magra", ingredientes: CARNE },
              { texto: "1 colher de sopa de chia hidratada", ingredientes: CHIA },
              { texto: "Chá calmante antes de dormir" },
            ],
          },
        ],
      },
    ],
  },
};

export const FASES_ORDEM: FaseId[] = ["liquida", "solida"];

export type Receita = { id: string; nome: string; itens: string[]; preparo?: string };

/** As receitas que vieram com o plano, em medidas caseiras. */
export const RECEITAS: Receita[] = [
  {
    id: "suco-detox",
    nome: "Suco Detox (500 ml)",
    itens: [
      "2 fatias médias de abacaxi (espessura de aproximadamente 1 dedo cada)",
      "1 kiwi ou 1 fatia média de mamão",
      "3 folhas de couve",
      "300 ml de água ou água de coco",
      "Gelo opcional",
    ],
  },
  {
    id: "caldinho-detox",
    nome: "Caldinho Detox",
    itens: [
      "1 abobrinha média picada",
      "1 batata pequena cozida",
      "1 dente de alho",
      "1 pedaço de gengibre (1 cm)",
      "1 colher de sopa de salsinha",
      "Água suficiente para cobrir (aproximadamente 500 ml)",
      "Sal em quantidade moderada",
    ],
    preparo: "No almoço da semana 1 entram também os 200 g de frango ou carne e o psyllium.",
  },
  {
    id: "gel-de-chia",
    nome: "Gel de Chia",
    itens: ["1 colher de sopa de chia", "100 ml de água"],
    preparo: "Deixe hidratar por pelo menos 6 horas antes de consumir.",
  },
];

/** As observações que vieram com o plano, como a nutricionista escreveu. */
export const OBSERVACOES_NUTRI: string[] = [
  "Manter a última refeição até as 17h.",
  "Evitar açúcar, mel, refrigerantes, embutidos, doces e ultraprocessados.",
  "Utilizar temperos naturais, como alho, cebola, ervas e limão.",
  "Manter a chia hidratada por pelo menos 6 horas.",
  "Consumir o psyllium diluído em água e manter hidratação adequada.",
  "Água ao longo do dia. Café, água de coco e chás são permitidos, todos sem açúcar.",
];

/** O aviso de segurança do plano. Fica em destaque, e não no meio das observações. */
export const ALERTA_DO_PLANO =
  "Em caso de tontura importante, tremores, palpitações, fraqueza intensa ou mal-estar, interrompa a estratégia e busque avaliação profissional.";

/* -------------------------------------------------------------------------- */
/* O plano de 18/10, para os dias em que ele valia                            */
/* -------------------------------------------------------------------------- */

// Na proteína, a mesma estimativa de antes: ovo ~6,5 g, 150 g de frango
// grelhado ~45 g, 140 g de peixe ~28 g, 30 g de whey isolado ~25 g.
export const PLANO_DE_18_10: RefeicaoPlano[] = [
  {
    id: "cafe",
    nome: REFEICOES_META.cafe.nome,
    opcoes: [
      {
        id: "cafe-1",
        numero: 1,
        nome: "Omelete com proteína",
        proteina: 40,
        itens: [
          { texto: "Omelete: 2 ovos inteiros + 2 claras (total ~160 g preparado)" },
          { texto: "50 g de sardinha ou atum ou 80 g de peito de frango desfiado" },
          { texto: "1 colher de sopa de azeite de oliva (10 g)" },
          { texto: "1 porção de queijo branco sem lactose 50 g" },
          { texto: "Chá verde sem açúcar" },
        ],
      },
      {
        id: "cafe-2",
        numero: 2,
        nome: "Shake com fruta",
        proteina: 30,
        itens: [
          {
            texto:
              "Shake (pré/pós-treino opcional): 30 g de whey protein isolado sem lactose + 200 ml de bebida vegetal sem açúcar",
          },
          { texto: "1 colher de sopa de linhaça moída (10 g)" },
          { texto: "10 g de pasta de amendoim natural (sem açúcar)" },
          { texto: "1 maçã pequena (80–100 g)" },
        ],
      },
    ],
  },
  {
    id: "almoco",
    nome: REFEICOES_META.almoco.nome,
    opcoes: [
      {
        id: "almoco-1",
        numero: 1,
        nome: "Frango com salada",
        proteina: 50,
        itens: [
          { texto: "Peito de frango grelhado 150 g" },
          { texto: "Mix de folhas e legumes crus (200–250 g) — alface, tomate, pepino, cenoura ralada" },
          {
            texto:
              "Quinoa cozida 60 g (peso cozido ≈ 120 g) OU 100 g de batata-doce assada (se preferir mais carboidrato)",
          },
          { texto: "Molho: 1 colher de sopa de azeite de oliva + limão" },
          { texto: "1 porção de legumes cozidos 100 g" },
        ],
      },
      {
        id: "almoco-2",
        numero: 2,
        nome: "Peixe com grão-de-bico",
        proteina: 40,
        itens: [
          { texto: "Peixe grelhado ou assado 140 g" },
          { texto: "Salada de folhas (200 g) com 1 colher de sopa de azeite" },
          { texto: "150 g de grão-de-bico cozido (opção moderada de carboidrato) OU 60 g de arroz integral" },
          { texto: "1 colher de sopa de sementes (linhaça) 10 g" },
        ],
      },
    ],
  },
  {
    id: "lanche",
    nome: REFEICOES_META.lanche.nome,
    nota: "Última refeição do dia, até as 17h–18h.",
    opcoes: [
      {
        id: "lanche-1",
        numero: 1,
        nome: "Whey com ovos",
        proteina: 36,
        itens: [
          {
            texto:
              "Whey protein isolado sem lactose 25–30 g, shake em água (logo após o treino, se houver)",
          },
          { texto: "5 amêndoas ou 5 castanhas-do-pará" },
          { texto: "2 ovos mexidos ou cozidos + 1 fio de azeite" },
        ],
      },
      {
        id: "lanche-2",
        numero: 2,
        nome: "Kefir com frutas vermelhas",
        proteina: 23,
        itens: [
          { texto: "Iogurte tipo kefir ou iogurte natural sem lactose 150 g" },
          {
            texto:
              "30 g de frutas vermelhas (morangos, mirtilo ou uvas roxas) e 1 colher de sopa de chia (10 g)",
          },
          { texto: "1 omelete com 2 ovos inteiros + 1 clara + 1 fio de azeite" },
        ],
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* A opção escolhida no dia                                                   */
/* -------------------------------------------------------------------------- */

/**
 * A opção que ela comeu fica gravada como texto do dia (setTextoDoDia em
 * lib/storage.ts), com este id: "opcao-cafe", "opcao-almoco", "opcao-lanche".
 * Texto, e não um campo novo, para não precisar mexer no banco.
 */
export function chaveOpcao(id: RefeicaoPlanoId): string {
  return `opcao-${id}`;
}

/** Lê o que está gravado: "1" ou "2" valem; qualquer outra coisa é "sem opção". */
export function lerOpcao(valor: string | undefined): 1 | 2 | null {
  return valor === "1" ? 1 : valor === "2" ? 2 : null;
}

/**
 * Proteína de uma refeição marcada. Com duas opções e nenhuma escolhida, conta
 * a menor: melhor a estimativa ficar curta do que prometer o que não entrou.
 */
export function proteinaDaRefeicao(refeicao: RefeicaoPlano, opcao: 1 | 2 | null): number {
  const escolhida = refeicao.opcoes.find((o) => o.numero === opcao);
  return escolhida?.proteina ?? Math.min(...refeicao.opcoes.map((o) => o.proteina));
}

/* -------------------------------------------------------------------------- */
/* Orientações do médico que seguem valendo                                   */
/* -------------------------------------------------------------------------- */

export const ORIENTACOES_MEDICO = {
  medico: "Dr. Henry Adur Gebenlian — CRM/SP 70202",
  especialidade: "Endocrinologia e Metabologia (SBEM)",
  pontos: [
    "Disciplina em 90% das situações — 100% poucos alcançam. É estilo de vida, não dieta passageira.",
    "Priorizar alimentos in natura: folhas verdes, legumes, frutas, peixe e frango.",
    "Compra na feira ou sacolão em vez de supermercado e delivery.",
    "Salada como entrada em todas as refeições principais — bate com a ordem do prato.",
    "Diminuir a quantidade de carboidrato, e quase nunca à noite — com o jejum, à noite não entra comida.",
    "Pouca comida no prato.",
    "Cortar o açúcar refinado.",
    "Atividade física: chegar a 5–6 h por semana.",
    "Por menor que seja a perda, ela melhora saúde e autoestima.",
  ],
  /** Onde ele e o plano atual não dizem a mesma coisa — e o que vale. */
  emConflito: [
    // O mesmo que MUDANCAS → lanchinho (data/alimentacao.ts): o plano tem as
    // quantidades contadas, e lanche a mais passa pela nutricionista.
    "Ele sugeria um lanchinho a cada 2–3 h se batesse fome. O plano da nutricionista tem três refeições, com as quantidades contadas: se a fome apertar entre elas, pergunte a ela o que pode entrar. Depois que a janela fecha, é jejum.",
    "Ele falava em começar com 3 h de atividade física por semana e chegar a 5–6 h. O volume do treino agora fica com você e com quem acompanha o seu treino — vale mostrar a ele na próxima consulta.",
  ],
};
