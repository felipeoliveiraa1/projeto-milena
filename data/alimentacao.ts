/**
 * Alimentação da recomposição corporal — as regras em volta da comida.
 *
 * A comida do dia é o plano da nutricionista (data/meals.ts): desde dezembro de
 * 2026, o de 20 dias, com uma semana líquida e duas com refeições sólidas.
 * Aqui ficam as metas, o jejum noturno,
 * as sugestões do app para o dia a dia com o Mounjaro, o que evitar e o que
 * mudou — cada mudança com o antes, o agora e o porquê.
 *
 * Do jejum, ela pediu em 29/09: à noite a medicação tira a fome, então a noite
 * vira jejum. Onde o app vai além do plano (o jejum e as sugestões), está
 * escrito o porquê. Quantidade e troca de alimento são com a nutricionista.
 */

/* -------------------------------------------------------------------------- */
/* Metas do dia                                                               */
/* -------------------------------------------------------------------------- */

export type Meta = {
  id: "proteina" | "agua" | "ordem";
  titulo: string;
  valor: string;
  detalhe: string;
};

export const METAS: Meta[] = [
  {
    id: "proteina",
    titulo: "Proteína",
    valor: "200 g de frango ou carne magra por porção",
    detalhe:
      "No almoço, nas três semanas; nas semanas 2 e 3, também no lanche da tarde. É o que preserva a massa magra enquanto o peso cai.",
  },
  {
    id: "agua",
    titulo: "Água",
    // Os horários são os padrão: a tela troca pelos que ela pôs em /ajustes.
    valor: "300 ml por vez, das 9h às 21h",
    // A tela completa com a meta do app e os lembretes.
    detalhe: "A meta do dia dividida em copos de 300 ml.",
  },
  {
    id: "ordem",
    titulo: "Ordem das refeições",
    valor: "Verdura e proteína primeiro",
    detalhe:
      "Nas refeições sólidas, das semanas 2 e 3: legumes, verduras e proteína primeiro; o carboidrato vem depois.",
  },
];

/** A ordem do prato: salada/legumes → proteína → carboidrato. */
export const ORDEM_CONSUMO = [
  {
    passo: 1,
    o: "Verduras e legumes",
    porque: "Fibra e volume primeiro: ajudam a segurar o açúcar no sangue depois da refeição.",
  },
  {
    passo: 2,
    o: "Proteína",
    porque: "Ainda com fome, entra a parte que protege o músculo.",
  },
  {
    passo: 3,
    o: "Carboidrato",
    porque:
      "Por último, na medida do plano — a abóbora ou a mandioquinha. Se a fome acabar antes, é ele que sobra no prato.",
  },
];

/* -------------------------------------------------------------------------- */
/* Jejum noturno                                                              */
/* -------------------------------------------------------------------------- */

/**
 * O jejum é o pedido dela: à noite não dá para comer. Os horários de verdade
 * vêm da janela configurada (lib/jejum.ts); os textos daqui não citam a hora
 * da janela para continuarem certos se ela mudar.
 */
export const JEJUM = {
  resumo:
    "A comida do dia cabe numa janela. Depois da última refeição, é jejum até o café da manhã.",
  porQue:
    "À noite a medicação tira a fome, e o jantar completo causa desconforto. Em vez de forçar, a noite vira jejum: a última refeição é o lanche da tarde, e a proteína do dia inteiro cabe dentro da janela.",
  /** Vale para qualquer janela: no card, só o título muda quando o jejum não é de 14 h. */
  porQueNaoEncurtar:
    "Com o Mounjaro a fome já é pouca. Numa janela mais curta, fica difícil fazer caber as três refeições e a proteína do plano — e aí sai músculo junto com a gordura.",
  metabolismo:
    "Com honestidade: jejum não acelera o metabolismo. O que ele faz é dar tempo para o corpo usar gordura como combustível durante a noite. Quem mantém o metabolismo alto enquanto o peso cai é o músculo — musculação e proteína.",
  pode: [
    // Os copos e os lembretes vêm de /ajustes: o texto não crava horário nem
    // tamanho de copo, que ela pode mudar lá.
    { item: "Água", detalhe: "Liberada. Os copos do dia seguem os horários que estão em Ajustes." },
    {
      item: "Chá, sem açúcar",
      detalhe:
        "Os chás da nutricionista, sem açúcar: chá verde, gengibre, canela, hibisco, cavalinha ou dente-de-leão — até 1 litro por dia somando todos. O verde tem cafeína: à noite, prefira os outros.",
    },
    {
      // Os de antes do café também caem no jejum, não só os da noite: sem
      // eles aqui, o texto ao pé da letra mandaria esperar o café para tomar.
      item: "Remédios e suplementos do jejum",
      detalhe:
        "Nos horários da Farmácia: de manhã, o probiótico, a glutamina e o mio-inositol antes do café (e a creatina, nos dias sem treino); à noite, o magnésio vai com água. O colágeno vai junto do café da manhã. Mudar o horário de qualquer um, só com quem receitou.",
    },
  ],
  /**
   * Quando o jejum faz mal. Tremor e suor frio podem ser açúcar baixo, e a
   * regra é açúcar rápido e sozinho (ADA e SBD): proteína, gordura e fibra
   * atrasam a subida — e o Mounjaro já deixa o estômago mais lento. É o mesmo
   * socorro de SEGURANCA (data/protocol.ts), em passo a passo: mudou um, mude
   * o outro.
   */
  socorro: {
    quando: "Tremor, suor frio, fraqueza ou tontura podem ser açúcar baixo:",
    passos: [
      "15 g de açúcar rápido e sozinho: 1 colher de sopa de açúcar (uns 3 sachês) num pouco de água, ou 150 ml de suco ou refrigerante comum — zero não serve. Fruta inteira é lenta.",
      "Espere 15 minutos. Não passou? Repita uma vez.",
      "Passou? Aí sim um lanche com proteína — um ovo ou o kefir/iogurte natural.",
    ],
    atendimento:
      "Não melhorou: procure atendimento. Confusão ou desmaio: ligue 192 (SAMU). E, em qualquer caso, avise o médico.",
    dicas: [
      "Tem glicosímetro? Abaixo de 70 mg/dL é baixa.",
      "Só tontura, sem tremor nem suor: sente ou deite e beba água. Não passou? Siga os passos acima.",
      "Dor de cabeça forte e diferente da de costume: meça a pressão, se tiver aparelho, e procure atendimento no mesmo dia. Fortíssima e de repente: 192 (SAMU).",
    ],
    // Fica à mão, não na compra da semana: é socorro, não comida do plano.
    aMao: "Deixe à mão sachês de açúcar ou uma caixinha de suco comum. É o socorro — não é para o dia a dia.",
  },
  // Sem a hora da janela no texto: o card do jejum mostra a janela logo acima.
  treino:
    "Treino com carga: dentro da janela, depois do café da manhã ou entre o almoço e o lanche — de barriga cheia, espere uma hora ou mais, porque com o Mounjaro a digestão é lenta. Em jejum, só caminhada leve.",
};

/* -------------------------------------------------------------------------- */
/* Chás                                                                       */
/* -------------------------------------------------------------------------- */

export type Cha = {
  nome: string;
  texto: string;
  comoFazer: string;
};

/**
 * Os chás da lista da nutricionista, mais o gengibre com abacaxi — que não
 * está na lista, e o texto dele diz isso —, com o que os estudos mostram de
 * cada um. Sem promessa de emagrecer: o efeito no peso é pequeno, e o resumo
 * diz isso primeiro. O limite de 1 litro por dia veio com o plano da
 * nutricionista de 18/10; o de 20 dias libera os chás sem açúcar, sem número. A seção fica na aba
 * Dieta (#chas), e o card da água registra as xícaras do dia sem contar na
 * meta de água (lib/storage.ts → somarCha). O nome é a key na tela: não pode
 * repetir.
 */
export const CHAS: {
  titulo: string;
  resumo: string;
  regra: string;
  itens: Cha[];
  cirurgia: string;
} = {
  titulo: "Chás",
  resumo:
    "Nenhum chá acelera o metabolismo a ponto de fazer diferença na balança: nos estudos, o efeito é pequeno — no máximo umas dezenas de calorias por dia, e só com o resto do plano em dia. O ganho real é outro: hidratar, trocar bebida doce e, no caso do gengibre, aliviar o enjoo do Mounjaro.",
  regra:
    "Até 1 litro por dia somando todos os chás, sempre sem açúcar — orientação da nutricionista. No jejum da noite, só os sem fruta e sem cafeína.",
  itens: [
    {
      nome: "Chá verde",
      texto:
        "É o mais estudado: as catequinas e a cafeína aumentam um pouco o gasto de energia, e nos estudos a perda de peso a mais foi pequena. Tem cafeína: tome até o meio da tarde.",
      comoFazer:
        "1 sachê (ou 1 colher de chá de folhas) em 200 ml de água quente, sem ferver; 3 minutos.",
    },
    {
      nome: "Gengibre",
      texto:
        "Num estudo pequeno, deu um pouco mais de saciedade depois do café da manhã. E ajuda no enjoo — bom nos dias do Mounjaro.",
      comoFazer:
        "3 ou 4 fatias finas da raiz (uns 3 cm) em 500 ml de água; ferva de 5 a 10 minutos e coe.",
    },
    {
      nome: "Gengibre com abacaxi",
      texto:
        "O abacaxi dá sabor; o que tem algum efeito é o gengibre. A fruta tem um pouco de açúcar: tome dentro da janela, não no jejum da noite. O abacaxi não está na lista da nutricionista — vale confirmar com ela.",
      comoFazer:
        "A casca de 1 abacaxi bem lavada (ou 2 rodelas) e 3 cm de gengibre em 1 litro de água; ferva 10 minutos, coe e tome quente ou gelado, sem açúcar.",
    },
    {
      nome: "Canela",
      texto:
        "Pode ajudar um pouco no açúcar do sangue. Prefira a canela-do-ceilão: a cássia, a mais comum no mercado, tem cumarina, que em excesso pesa no fígado. 1 pau por chá, sem exagero.",
      comoFazer: "1 pau de canela em 500 ml de água; ferva 5 minutos.",
    },
    {
      nome: "Hibisco",
      texto:
        "Num estudo, 3 xícaras por dia baixaram um pouco a pressão. Se sentir tontura ao levantar, diminua. No peso, o efeito é fraco.",
      comoFazer: "1 colher de sopa da flor seca em 500 ml de água quente; 5 minutos.",
    },
    {
      nome: "Cavalinha e dente-de-leão",
      texto:
        "São diuréticos: fazem perder água, não gordura. Com o Mounjaro, mantenha a meta de água; a cavalinha também pode baixar o potássio — fique no limite de chás.",
      comoFazer: "1 colher de sopa da erva seca em 500 ml de água quente; de 5 a 10 minutos.",
    },
  ],
  cirurgia:
    "Na reta final antes da cirurgia, conte ao cirurgião quais chás você toma: alguns, como o gengibre em quantidade, podem mexer na coagulação.",
};

/* -------------------------------------------------------------------------- */
/* Sugestões do app                                                           */
/* -------------------------------------------------------------------------- */

export type Sugestao = {
  id: string;
  titulo: string;
  texto: string;
  porque: string;
};

/**
 * O que o app sugere para o dia a dia com o Mounjaro. Nenhuma muda o plano —
 * quantidade e troca de alimento são com a nutricionista — e nenhuma mexe em
 * remédio. As de antes que eram do cardápio de 7 dias (whey, chia, folha
 * escura, cores, quinta e sexta, queijo, a conta da proteína) saíram com ele.
 */
export const SUGESTOES: Sugestao[] = [
  {
    id: "devagar",
    titulo: "Devagar, e pare na saciedade",
    texto: "Coma devagar e pare no primeiro sinal de saciedade.",
    porque: "O Mounjaro esvazia o estômago mais devagar — comer além da conta dá enjoo.",
  },
  {
    id: "porcao",
    titulo: "A porção não desceu inteira?",
    texto:
      "Comece pela salada e pela proteína e deixe o carboidrato por último: se algo tiver que sobrar, que seja ele. Se acontecer quase todo dia, conte à nutricionista — quem ajusta a porção é ela.",
    porque: "Com a fome curta, a proteína é a parte que protege o músculo.",
  },
  {
    id: "fritura",
    titulo: "Nada de fritura nem gordura pesada",
    texto: "Grelhado, assado, cozido ou refogado com pouco óleo — o azeite do plano já vem medido.",
    porque: "Fritura e gordura pesada pioram o enjoo e o refluxo no Mounjaro.",
  },
];

/* -------------------------------------------------------------------------- */
/* O que evitar                                                               */
/* -------------------------------------------------------------------------- */

export const EVITAR = [
  {
    item: "Fritura e gordura pesada",
    detalhe: "Pioram o enjoo e o refluxo no Mounjaro. Grelhado, assado, cozido ou refogado com pouco óleo.",
  },
  {
    item: "Prato cheio",
    detalhe: "Com o Mounjaro o estômago esvazia mais devagar, e comer demais dá enjoo. Coma devagar e pare no primeiro sinal de saciedade.",
  },
  {
    item: "Comer depois que a janela fecha",
    // Os remédios e suplementos da noite e os de antes do café entram no jejum:
    // sem essa ressalva, o texto ao pé da letra manda pular o que foi receitado.
    detalhe: "Da última refeição até o café da manhã, só água e chá sem açúcar — à noite, os sem cafeína — e os remédios e suplementos nos horários da Farmácia (os da noite e os de antes do café). Passou mal? Aí o jejum se quebra: o passo a passo está no card do jejum.",
  },
  {
    item: "Açúcar, mel e doces",
    detalhe: "Está nas observações do plano, e o Dr. Henry já pedia para cortar. O doce do dia é a fruta do suco.",
  },
  {
    item: "Refrigerantes, embutidos e ultraprocessados",
    detalhe: "Também estão nas observações do plano. Para dar sabor, temperos naturais: alho, cebola, ervas e limão.",
  },
  {
    item: "Álcool",
    detalhe: "Quem paga a conta é o fígado, que já tem gordura.",
  },
  {
    // Saiu em 12/10, a pedido dela. A dor de cabeça forte e diferente da de
    // costume fica fora da conta do café de propósito: ela pede o aparelho de
    // pressão e atendimento no mesmo dia, como no socorro do jejum; a
    // fortíssima de repente é 192, como em data/alarmes.ts. O chá verde voltou
    // em 18/10, liberado pela nutricionista.
    item: "Café (a bebida)",
    detalhe: "O plano de 20 dias permite café sem açúcar. Ele está aqui porque saiu em 12/10, a pedido seu. Tomava muito café? Tire aos poucos, ao longo de uma semana: dor de cabeça leve e cansaço nos primeiros dias são comuns e passam sozinhos. Dor de cabeça forte e diferente da de costume — ainda mais com visão embaralhada — não é do café: meça a pressão, se tiver aparelho, e procure atendimento no mesmo dia; fortíssima e de repente, 192 (SAMU). O chá verde a nutricionista liberou, dentro do limite de 1 litro de chás por dia. Remédio ou fórmula com cafeína: conte ao médico que o café saiu — sem mudar nada por conta própria.",
  },
  {
    item: "Pré-treino, termogênico e chás prontos “para emagrecer”",
    detalhe: "Pré-treino e termogênico costumam ter muita cafeína e outros estimulantes; chá pronto “seca-barriga” costuma ser diurético ou laxante. Com histórico de pressão alta e o Mounjaro, podem subir a pressão, disparar o coração e desidratar. Os chás da lista da nutricionista estão liberados, até 1 litro por dia; misturas prontas e cápsulas, não — nada disso entra sem o médico e a nutricionista.",
  },
];

export const CRITERIOS_ROTULO = [
  "Água de coco: sem açúcar na lista de ingredientes.",
  "Psyllium: só a casca em pó, sem açúcar e sem sabor.",
  "Chás: só a erva, sem açúcar — nada de mistura pronta.",
  "Lista de ingredientes curta: quanto menos coisa escrita, melhor.",
];

/* -------------------------------------------------------------------------- */
/* O que mudou                                                                */
/* -------------------------------------------------------------------------- */

export type Mudanca = {
  id: string;
  tema: string;
  /**
   * "seguranca" aparece em vermelho. "plano20" é o plano de 20 dias e vem no
   * topo; "plano" é o que veio em 18/10 e segue valendo; "ajuste" é o que ela
   * pediu em 12/10; "resumo" é o que veio com o resumo de alimentação de 29/09.
   */
  tipo: "plano20" | "plano" | "ajuste" | "seguranca" | "resumo" | "medico";
  antes: string;
  agora: string;
  porque: string;
};

/**
 * Até setembro o app seguia o Desinflama-se; em 29/09 veio o resumo de
 * alimentação, em 12/10 os ajustes que ela pediu, em 18/10 o primeiro plano da
 * nutricionista e em dezembro o de 20 dias. Nada foi trocado em silêncio: cada
 * mudança que segue valendo está aqui com o antes, o agora e o porquê — e
 * aparece na tela /dieta, a mais nova primeiro. As que um plano novo desfez
 * (o cardápio da semana, as duas opções, os laticínios sem lactose) saíram da
 * lista. O id é a key na tela: não pode repetir.
 */
export const MUDANCAS: Mudanca[] = [
  {
    id: "plano-20-dias",
    tema: "Plano novo da nutricionista: 20 dias, em duas fases",
    tipo: "plano20",
    antes:
      "Três refeições com a opção 1 e a opção 2 em cada: omelete ou shake, frango ou peixe, whey ou kefir.",
    agora:
      "Semana 1 líquida, com Suco Detox, Caldinho Detox e Gel de Chia. Semanas 2 e 3 com refeições sólidas, 200 g de frango ou carne magra no almoço e no lanche, e o Suco Detox de manhã.",
    porque:
      "É o plano que a nutricionista passou em dezembro. Os dias de antes continuam com o plano que valia neles.",
  },
  {
    id: "fecha-janela-saiu",
    tema: "Fecha a janela: saiu — a última refeição é o lanche da tarde",
    tipo: "plano",
    antes: "Uma quarta refeição, pequena, meia hora antes de a janela fechar.",
    agora: "O lanche da tarde é a última refeição do dia, até as 17h. Depois, jejum.",
    porque:
      "É assim no plano da nutricionista. Os dias até 17/10 continuam com as quatro refeições no histórico.",
  },
  {
    id: "cha-verde",
    tema: "Chá verde liberado pela nutricionista, até 1 litro de chás por dia",
    tipo: "plano",
    antes: "Desde 12/10, só chá sem cafeína: o verde tinha saído junto com o café.",
    agora:
      "Chá verde, gengibre, canela, hibisco, cavalinha ou dente-de-leão, sem açúcar — até 1 litro por dia somando todos.",
    porque:
      "Veio nas observações do plano de 18/10, e o de 20 dias segue permitindo chás sem açúcar. O verde tem cafeína: à noite, prefira os outros.",
  },
  {
    id: "agua-copos",
    tema: "Água: copos de 300 ml das 9h às 21h, com lembrete",
    tipo: "plano",
    antes: "200 ml por hora, um copo a cada hora acordada.",
    agora:
      "A meta do dia dividida em copos de 300 ml, das 9h às 21h — os lembretes no celular avisam a hora de cada um.",
    porque: "Pedido seu, em 18/10. Os horários e o tamanho do copo mudam em Ajustes.",
  },
  {
    id: "cafe-fora",
    tema: "O café sai",
    tipo: "ajuste",
    antes: "Uma xícara de café no café da manhã, e café liberado também no jejum.",
    agora:
      "Sem café (a bebida). Os chás da nutricionista, sem açúcar, ficam no lugar — o verde inclusive, desde 18/10.",
    porque:
      "Pedido seu, em 12/10 — o plano de 20 dias permite café sem açúcar, se um dia quiser voltar. Cafeína atrapalha o sono e aumenta a ansiedade: por isso o chá verde, que também tem, fica para o dia. Tomava muito café? Tire aos poucos, ao longo de uma semana.",
  },
  {
    id: "remedios",
    tema: "Remédios",
    tipo: "seguranca",
    antes:
      "A apostila do Desinflama-se chegava a sugerir suspender remédio conforme a pressão ou a glicemia — o app já seguia o trecho seguro.",
    agora:
      "Remédios do médico e o protocolo da nutricionista: dose, dia e horário são de quem receitou. O jejum e o plano alimentar se encaixam neles, nunca o contrário.",
    porque:
      "Com Mounjaro e histórico de pressão alta e diabetes gestacional, mexer por conta própria é arriscado. Nenhum remédio é ajustado sem quem receitou.",
  },
  {
    id: "jantar",
    tema: "O jantar vira jejum",
    tipo: "resumo",
    antes: "Jantar mais leve por volta das 19:30: sopa, omelete, peixe com legumes.",
    agora:
      "À noite, jejum. Desde 18/10 a última refeição é o lanche da tarde; depois, só água e os chás da nutricionista, sem açúcar — e os remédios e suplementos nos horários da Farmácia.",
    porque: "A medicação tira a fome à noite, e o jantar completo causa desconforto.",
  },
  {
    id: "ordem",
    tema: "Ordem do prato",
    tipo: "resumo",
    antes: "Folhas → legumes → proteína → carboidrato, com metade do prato de vegetais.",
    agora:
      "Verduras e legumes + proteína primeiro; carboidrato depois. A proteína tem medida: 200 g de frango ou carne magra, como está no plano.",
    porque:
      "O começo é o mesmo. A diferença é que a proteína não pode ficar para trás: com a fome curta, é ela que precisa entrar.",
  },
  {
    id: "lanchinho",
    tema: "O lanchinho do Dr. Henry",
    tipo: "medico",
    antes:
      "Ele sugeria um lanchinho a cada 2–3 h se batesse fome; no Desinflama-se valia o contrário: não beliscar.",
    agora:
      "O plano da nutricionista tem três refeições. Fome forte entre elas? Pergunte a ela o que pode entrar. Fora da janela, é jejum.",
    porque: "As quantidades do plano são contadas: lanche a mais é com a nutricionista.",
  },
];

/* -------------------------------------------------------------------------- */
/* Acompanhamento                                                             */
/* -------------------------------------------------------------------------- */

/**
 * O sinal de que está funcionando fica em PLANO.objetivo (data/protocol.ts).
 * Aqui, onde o app guarda cada parte dele: o peso na balança e a cintura na
 * aba Medidas do progresso. A força não tem registro próprio desde que a aba
 * Treino saiu (18/10): o link vai para o progresso, onde está o marco dela.
 */
export const ACOMPANHAMENTO = {
  frase: "O objetivo não é apenas baixar o peso.",
  sinais: [
    { id: "peso", rotulo: "Peso", direcao: "descendo", onde: "Balança", href: "/progresso" },
    {
      id: "cintura",
      rotulo: "Cintura",
      direcao: "descendo",
      onde: "Medidas",
      href: "/progresso?aba=medidas",
    },
    {
      id: "forca",
      rotulo: "Força",
      direcao: "igual ou subindo",
      // Curto: a célula tem um terço da largura, e em 320 px já quebra em duas linhas.
      onde: "Peso e medidas",
      href: "/progresso",
    },
  ],
} as const;
