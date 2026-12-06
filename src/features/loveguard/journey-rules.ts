export const journeyDescription =
  "Um passo a passo para reconhecer sinais de golpe, se proteger e buscar ajuda.";

export const practiceFeedback = [
  "Ganhar tempo ajuda você a conferir o pedido por conta própria.",
  "Quando existe pressão para enviar dinheiro, faça uma pausa antes de pagar. Você pode conferir o pedido e conversar com alguém de confiança.",
  "Pausar é uma opção válida. Você pode decidir se quer retomar a conversa depois.",
];
export function conversationGuidance(topic: number, pressure: number) {
  const main = [
    "Pause antes de pagar. Confira o pedido por um canal que você já conhece.",
    "Abra o serviço pelo aplicativo ou site oficial e confira se o pedido aparece por lá.",
    "Você pode recusar o pedido ou pausar a conversa. Se houver pressão ou ameaça, procure apoio.",
    "Você pode levar o tempo que precisar. Se ajudar, converse com alguém de confiança.",
  ];
  return {
    main: main[topic] ?? main[3],
    extra:
      pressure === 0
        ? "Você percebeu um sinal que merece atenção. Vale fazer uma pausa antes de decidir."
        : "Se a situação ainda deixa você em dúvida, vale conferir antes de agir.",
  };
}
export function nextHelpStep(action: number) {
  return action === 1 ? "link" : action === 2 ? "choose" : null;
}
export function shouldInvite(invitedAt: string | null) {
  return invitedAt === null;
}
export const incidentOptions = [
  "Enviei dinheiro.",
  "Compartilhei uma senha ou um código de verificação.",
  "Informei meus dados pessoais ou os dados do cartão.",
  "Enviei uma imagem íntima, recebi uma ameaça de divulgação ou descobri uma publicação.",
  "Abri um link suspeito.",
  "Ainda não sei o que aconteceu.",
  "Vi uma cobrança ou transferência que não reconheço.",
  "Perdi o acesso à minha conta.",
  "Abri um arquivo, instalei um app suspeito ou deixei alguém acessar meu aparelho.",
];
export function toggleIncident(current: number[], next: number) {
  if (next === 5) return current.includes(5) ? [] : [5];
  const known = current.filter((n) => n !== 5);
  return known.includes(next) ? known.filter((n) => n !== next) : [...known, next];
}
export function helpQuestionCount(incidents: number[]) {
  return incidents.includes(0) ? 3 : 2;
}
export function protectionPlan(incidents: number[], payment: number | undefined) {
  const priority = [8, 0, 6, 7, 1, 2, 3, 4, 5];
  return priority
    .filter((n) => incidents.includes(n))
    .map((n) => {
      if (n === 0)
        return payment === 0
          ? {
              title: "Pix",
              text: "Entre no app do seu banco ou entre em contato pelo canal oficial o quanto antes. Procure a opção de contestar o Pix por suspeita de golpe. Seu banco vai analisar o pedido. Guarde o comprovante.",
            }
          : {
              title: "Outro pagamento ou meio desconhecido",
              text: "Fale com seu banco ou com a empresa de pagamento pelo canal oficial. Conte o que aconteceu e peça orientação para proteger a conta e contestar o pagamento.",
            };
      return [
        { title: "", text: "" },
        {
          title: "Senha ou código",
          text: "Acesse o serviço pelo aplicativo ou site oficial. Troque a senha da conta afetada e das contas em que você usa a mesma senha. Encerre sessões abertas em outros aparelhos e ative a verificação em duas etapas.",
        },
        {
          title: "Dados pessoais ou do cartão",
          text: "Se informou dados do cartão, fale com o banco para proteger o cartão e conferir as movimentações. Se informou outros dados pessoais, guarde o registro da conversa e procure o canal oficial do serviço envolvido.",
        },
        {
          title: "Foto ou vídeo íntimo",
          text: "Se for seguro, guarde os registros da ameaça e do perfil. Se algo já foi publicado, guarde o endereço da publicação e denuncie o conteúdo na plataforma. Você pode pedir orientação ao Canal de Ajuda da SaferNet.",
        },
        {
          title: "Link suspeito",
          text: "Feche a página e abra o serviço pelo aplicativo ou site oficial. Se digitou uma senha, siga também os passos para proteger sua conta.",
        },
        {
          title: "Ainda não sei",
          text: "Pause a conversa. Se for seguro, guarde o registro do que aconteceu. A central de ajuda pode orientar você a identificar o primeiro passo.",
        },
        {
          title: "Movimentação desconhecida",
          text: "Procure seu banco ou serviço de pagamento pelo canal oficial. Informe a movimentação que você não reconhece e peça orientação para proteger a conta e contestar a transação.",
        },
        {
          title: "Recuperar a conta",
          text: "Use a recuperação de conta ou o suporte oficial do serviço. Se alguém estiver usando sua conta para mandar mensagens, avise seus contatos por outro canal.",
        },
        {
          title: "Proteger o aparelho",
          text: "Se for seguro, desconecte o aparelho da internet. Use outro aparelho de confiança para falar com seu banco, se necessário, e procure suporte técnico para verificar o dispositivo.",
        },
      ][n];
    })
    .filter((item): item is { title: string; text: string } => Boolean(item));
}
export function safetyNotice(threat: number | undefined) {
  return threat === 0
    ? "Se houver perigo físico imediato, ligue 190."
    : threat === 1
      ? "Você pode pausar a conversa e pedir apoio a alguém de confiança."
      : null;
}
