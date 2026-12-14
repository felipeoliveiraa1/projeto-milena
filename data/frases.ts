/**
 * A mensagem do dia — pedido dela em 13/12, para perder o peso até a cirurgia.
 * Sai às 15h numa notificação e fica na tela inicial (lib/lembretes.ts →
 * fraseDeHoje, que também diz quantos dias faltam).
 *
 * O tom é duro de propósito: ela pediu para ser cobrada, sem rodeio (14/12). A
 * cobrança é sobre cumprir o plano — desculpa, beliscada, adiamento. O que não
 * entra: ofensa ao corpo ou ao valor dela, pular refeição, comer menos do que
 * o plano ou aguentar mal-estar. Firme com a preguiça, nunca com a saúde.
 *
 * A mensagem também aparece na tela de manhã: nada de "são 15h" no texto.
 */
export const FRASES: string[] = [
  "Você disse que quer operar. Então prove hoje, no prato.",
  "Desculpa não tira peso. Disciplina tira.",
  "Ninguém vai fazer isso no seu lugar. O plano está pronto, falta você cumprir.",
  "Você quer a cirurgia ou quer o docinho? Os dois, não dá.",
  "Saiu do plano? Volte agora. Não é na segunda-feira que vem, é na próxima refeição.",
  "Pare de negociar com você mesma. O combinado já foi feito.",
  "A balança não aceita justificativa. Só aceita o que você fez.",
  "“Só um pedacinho” todo dia é o que separa você da cirurgia. Largue.",
  "O plano não é sugestão. É o preço da cirurgia, e se paga todo dia.",
  "Vontade passa em dez minutos. Arrependimento, não. Espere passar e siga o plano.",
  "Festa, visita, estresse: sempre vai ter um motivo para furar. E você vai dizer não.",
  "Você cuida de todo mundo sem falhar. Agora pare de falhar com você.",
  "Cada vez que você fura o plano, é você adiando a sua própria cirurgia.",
  "Fome ou tédio? Se for tédio, saia da cozinha. Se for fome, coma o que está no plano.",
  "Chega de “amanhã eu começo”. É nesse amanhã que a sua cirurgia fica para depois.",
  "O médico não opera promessa. Opera quem fez a parte dela. Faça a sua.",
  "Um dia ruim é um deslize. Dois seguidos é escolha. Não deixe virar dois.",
  "Abra o app e olhe o que está sem marcar hoje. Agora vá fazer.",
  "Você já perdeu tempo demais recomeçando. Desta vez, não pare.",
  "Três refeições. Só isso. Não venha dizer que é complicado.",
  "Não é “eu mereço um doce”. O que você merece é a cirurgia.",
  "Disciplina é fazer sem vontade. Com vontade, qualquer um faz.",
  "Pular refeição não é disciplina, é furar o plano do outro lado. Coma o que está lá, na hora certa.",
  "A última refeição é até as 17h. Depois disso, cozinha fechada. Sem negociação.",
  "Se fosse fácil, já estava feito. É difícil, e você vai fazer mesmo assim.",
  "Se hoje você relaxar, quem paga é a Milena do dia da cirurgia.",
  "Já bebeu a água que devia até agora? Então levante e vá beber.",
  "Quem quer arruma um jeito. Quem não quer arruma uma desculpa. Qual das duas é você hoje?",
  "Você prometeu. Palavra dada a você mesma também é palavra. Cumpra.",
  "Ficar no quase não opera ninguém. Termine o que você começou.",
  "Não tenha pena de você. Tenha compromisso com você.",
  "Firme com a preguiça, sim. Com mal-estar, não: passou mal, pare e procure ajuda. Para todo o resto, cumpra.",
  "Você já sabe o que fazer. O problema nunca foi saber, é fazer. Faça.",
  "Olhe para os seus motivos e responda: algum deles vale menos do que um pedaço de bolo?",
  "Reclamar pode. Sair do plano, não.",
  "Motivação é para quem está começando. Você já passou disso: agora é compromisso.",
  "O resultado que você quer está sendo decidido no prato de hoje. Decida direito.",
  "Ainda não se mexeu hoje? Levante e vá caminhar. Dez minutos já tiram você da desculpa.",
  "Hoje só tem duas notas: cumpriu ou não cumpriu. Qual vai ser a sua?",
  "Não é castigo, é escolha. A sua escolha. Então pare de reclamar dela e cumpra.",
  "Desistir virou costume? Quebre esse costume hoje.",
  "Cirurgia não é sorteio. É resultado de quem cumpriu. Cumpra.",
  "Largue o celular depois desta mensagem e faça a próxima coisa do plano.",
  "Pare de contar o que falta e faça o que é de hoje. É assim que o número desce.",
  "Você consegue. E é exatamente por isso que não tem desculpa.",
];

/** No dia da cirurgia. Depois dela, a mensagem para. */
export const FRASE_DO_DIA_DA_CIRURGIA =
  "Você cumpriu. Chegou até aqui um dia de cada vez. Agora vai com fé e com calma: hoje é o dia que você construiu.";

/** 14/12/2026, o dia da primeira da lista. */
const PRIMEIRA_FRASE = Date.UTC(2026, 11, 14);

/**
 * A mensagem de uma data (AAAA-MM-DD): uma por dia, na ordem da lista, e só
 * repete depois de passar por todas. A mesma para o servidor e para a tela.
 */
export function fraseDaData(data: string): string {
  const [a, m, d] = data.split("-").map(Number);
  const dias = Math.round((Date.UTC(a, m - 1, d) - PRIMEIRA_FRASE) / 86_400_000);
  return FRASES[((dias % FRASES.length) + FRASES.length) % FRASES.length];
}
