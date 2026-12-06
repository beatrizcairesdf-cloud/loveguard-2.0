// Verificação educativa local: nenhum link é consultado ou enviado.
export type IndicatorKey = "info" | "fotos" | "historico" | "comportamento" | "links";
export type IndicatorStatus = "ok" | "atencao" | "sem-dados";
export type ProfileOutcome = "nenhum" | "atencao" | "varios" | "indisponivel";

export const indicators: { key: IndicatorKey; name: string; observe: string }[] = [
  {
    key: "info",
    name: "Informações do perfil",
    observe: "Inconsistências entre a descrição e as informações públicas.",
  },
  {
    key: "fotos",
    name: "Fotografias",
    observe:
      "Possíveis imagens usadas indevidamente ou indícios de imagens artificiais, sem tratar isso como confirmação.",
  },
  {
    key: "historico",
    name: "Histórico público",
    observe: "Informações disponíveis em fontes confiáveis, quando aplicável.",
  },
  {
    key: "comportamento",
    name: "Comportamento",
    observe: "Pedidos suspeitos, pressão por dinheiro ou solicitações de dados relatadas pela usuária.",
  },
  {
    key: "links",
    name: "Links externos",
    observe: "Links suspeitos ou que possam levar a páginas fraudulentas.",
  },
];

export type DemoProfile = {
  id: string;
  label: string;
  handle: string;
  notes: Partial<Record<IndicatorKey, string>>;
  missing?: boolean;
};

export const demoProfiles: DemoProfile[] = [
  { id: "ana", label: "Ana — perfil coerente", handle: "@ana.exemplo.ficticio", notes: {} },
  {
    id: "rafa",
    label: "Rafael — algumas inconsistências",
    handle: "@rafael.exemplo.ficticio",
    notes: { info: "A profissão descrita muda entre as publicações fictícias." },
  },
  {
    id: "marcos",
    label: "Marcos — vários sinais de alerta",
    handle: "@marcos.exemplo.ficticio",
    notes: {
      info: "O perfil menciona duas cidades diferentes.",
      fotos: "As fotos lembram imagens de banco; isso é apenas um indício.",
      comportamento: "Foi relatado um pedido urgente de transferência.",
      links: "A biografia aponta para um link encurtado de investimento garantido.",
    },
  },
  {
    id: "privado",
    label: "Perfil privado — sem dados públicos suficientes",
    handle: "@perfil.privado.ficticio",
    notes: {},
    missing: true,
  },
];

export const outcomeText: Record<ProfileOutcome, { title: string; text: string }> = {
  nenhum: {
    title: "Nenhum sinal identificado",
    text: "Não foram encontrados sinais relevantes nas verificações realizadas; isso não garante a autenticidade do perfil.",
  },
  atencao: {
    title: "Atenção",
    text: "Foram encontradas inconsistências ou informações que merecem análise mais cuidadosa.",
  },
  varios: {
    title: "Vários sinais de alerta",
    text: "Múltiplos indicadores podem estar associados a uma tentativa de fraude. Tenha cautela e confira informações por fontes confiáveis.",
  },
  indisponivel: {
    title: "Não foi possível verificar",
    text: "As informações são insuficientes ou os dados necessários estão indisponíveis.",
  },
};

export type ProfileResult = {
  outcome: ProfileOutcome;
  rows: { key: IndicatorKey; status: IndicatorStatus; note: string }[];
};

export function checkDemoProfile(profile: DemoProfile): ProfileResult {
  const rows = indicators.map(({ key }) => {
    if (profile.missing)
      return { key, status: "sem-dados" as const, note: "Sem dados públicos suficientes neste exemplo." };
    const note = profile.notes[key];
    return note
      ? { key, status: "atencao" as const, note }
      : { key, status: "ok" as const, note: "Nenhum sinal relevante neste exemplo." };
  });
  const flagged = rows.filter((row) => row.status === "atencao").length;
  return { outcome: profileOutcome(flagged, Boolean(profile.missing)), rows };
}

export function profileOutcome(flagged: number, missing: boolean): ProfileOutcome {
  if (missing) return "indisponivel";
  return flagged >= 2 ? "varios" : flagged === 1 ? "atencao" : "nenhum";
}

/** O link digitado nunca é passado à análise: sem consulta, todos os dados ficam indisponíveis. */
export function checkLink(): ProfileResult {
  return {
    outcome: "indisponivel",
    rows: indicators.map(({ key }) => ({
      key,
      status: "sem-dados" as const,
      note: "Link não consultado. Este protótipo não acessa endereços externos.",
    })),
  };
}
