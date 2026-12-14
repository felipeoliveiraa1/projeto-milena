/**
 * Preparo e conservação do plano de 20 dias da nutricionista (dezembro/2026).
 *
 * O que congela, o que só refrigera e o que precisa ser feito na hora — para o
 * caldinho, a carne e os sucos da semana caberem numa sessão de preparo. As
 * porções são as do plano (data/meals.ts).
 *
 * As validades são as regras gerais de segurança dos alimentos: comida pronta
 * fica até 3 dias na geladeira e até 3 meses no congelador, bem fechada. O
 * rótulo do produto vale mais que a regra geral.
 */

export type PrepItem = {
  id: string;
  nome: string;
  como: string;
  /** Quanto tempo dura depois de pronto, quando isso importa. */
  validade?: string;
  /** Alerta que muda a decisão (textura, segurança, sabor). */
  alerta?: string;
};

export type PrepGrupo = {
  id: "congelar" | "refrigerar" | "hora";
  titulo: string;
  descricao: string;
  icone: "snow" | "fridge" | "flame";
  itens: PrepItem[];
};

export const ESTRATEGIA = {
  titulo: "Uma sessão de preparo na semana",
  texto:
    "O caldinho, a carne e os kits do suco saem de uma vez, no dia da compra. Na geladeira fica o que você toma ou come em até 3 dias; o resto vai congelado em porções.",
  passos: [
    "Faça a compra pela lista, na fase certa: a semana 1 ou uma das semanas 2 e 3.",
    "Cozinhe o frango ou a carne magra e separe em porções de 200 g.",
    "Faça os caldinhos da semana: para cada um, 1 abobrinha, 1 batata pequena, 1 dente de alho, 1 cm de gengibre e água até cobrir.",
    "Monte os kits do Suco Detox, um por saquinho: 2 fatias de abacaxi, 1 kiwi (ou 1 fatia de mamão) e 3 folhas de couve lavadas.",
    "Nas semanas 2 e 3, cozinhe também a abóbora ou a mandioquinha (60 g por porção) e os vegetais (80 g por porção), e lave e seque as folhas da salada.",
    "Resfrie rápido antes de guardar e etiquete tudo com nome e data.",
    "Toda noite, deixe a chia do dia seguinte de molho na geladeira: ela precisa de pelo menos 6 horas.",
  ],
  dica: "Uma balança de cozinha ajuda na medida que mais importa: os 200 g de frango ou carne de cada porção.",
};

export const PREPARO: PrepGrupo[] = [
  {
    id: "congelar",
    titulo: "Pode congelar",
    descricao: "Prepare, resfrie rápido, porcione e etiquete com nome e data.",
    icone: "snow",
    itens: [
      {
        id: "p-caldinho",
        nome: "Caldinho Detox",
        como: "Cozinhe, resfrie e congele uma porção por pote. Descongele na geladeira de um dia para o outro e ferva antes de tomar.",
        validade: "até 3 meses congelado",
        alerta: "A batata muda um pouco de textura: bata ou mexa bem depois de esquentar. O psyllium entra só na hora.",
      },
      {
        id: "p-frango",
        nome: "Frango ou carne magra, prontos",
        como: "Cozinhe, grelhe ou desfie, resfrie e divida em porções de 200 g.",
        validade: "até 3 meses congelado",
      },
      {
        id: "p-kit-suco",
        nome: "Kit do Suco Detox",
        como: "Abacaxi e kiwi (ou mamão) picados e couve lavada e bem seca, um suco por saquinho. Na hora, é só bater com os 300 ml de água ou água de coco.",
        validade: "até 3 meses congelado",
      },
      {
        id: "p-abobora",
        nome: "Abóbora ou mandioquinha cozida",
        como: "Cozinhe, deixe esfriar e congele em porções de 60 g.",
        validade: "até 3 meses congelado",
      },
      {
        id: "p-legumes-cozidos",
        nome: "Vegetais cozidos",
        como: "Brócolis, vagem, cenoura e chuchu: 1 a 2 minutos na água fervente, gelo, secar bem e congelar em porções de 80 g.",
        validade: "até 3 meses congelado",
      },
    ],
  },
  {
    id: "refrigerar",
    titulo: "Melhor só na geladeira",
    descricao: "Prepare pouco e para poucos dias.",
    icone: "fridge",
    itens: [
      {
        id: "p-gel-chia",
        nome: "Gel de Chia",
        como: "1 colher de sopa de chia em 100 ml de água, em pote fechado. Mexa de novo depois de uns minutos, para não empelotar.",
        validade: "de 6 horas a 3 dias",
        alerta: "Não coma a chia seca: ela incha ao encontrar água. Só depois de hidratada.",
      },
      {
        id: "p-proteina-pronta",
        nome: "Caldinho e carne prontos",
        como: "Na geladeira, só o que você come nos próximos dias. O resto, congelado.",
        validade: "até 3 dias",
      },
      {
        id: "p-couve",
        nome: "Couve lavada",
        como: "Lave, seque muito bem e guarde em pote fechado com papel-toalha.",
        validade: "3 a 4 dias",
        alerta: "Folha guardada molhada estraga rápido.",
      },
      {
        id: "p-abacaxi",
        nome: "Abacaxi picado",
        como: "Descasque, corte nas fatias do suco e guarde em pote fechado.",
        validade: "até 3 dias",
      },
      {
        id: "p-folhas",
        nome: "Salada lavada e seca",
        como: "Semanas 2 e 3. Higienize, seque muito bem e guarde em pote fechado com papel-toalha.",
        validade: "3 a 4 dias",
      },
    ],
  },
  {
    id: "hora",
    titulo: "Fazer na hora",
    descricao: "Não adianta adiantar — perde textura, sabor ou segurança.",
    icone: "flame",
    itens: [
      {
        id: "p-suco",
        nome: "Suco Detox",
        como: "Bata na hora de tomar e tome logo: parado, ele escurece e separa.",
      },
      {
        id: "p-psyllium",
        nome: "Psyllium",
        como: "Dilua bem na hora e tome logo, antes de engrossar, com bastante água junto.",
        alerta: "Nunca seco: ele incha e pode entalar.",
      },
      {
        id: "p-salada-temperada",
        nome: "Salada temperada",
        como: "O azeite e o limão, só na hora de comer.",
        alerta: "Temperada com antecedência, a folha murcha.",
      },
    ],
  },
];
