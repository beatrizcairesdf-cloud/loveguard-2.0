// Verificação de Perfis simulada: nenhum link é consultado; resultados são fictícios.
export type IndicatorKey = "info" | "fotos" | "historico" | "comportamento" | "links";
export type IndicatorStatus = "ok" | "atencao" | "sem-dados";
export type ProfileOutcome = "nenhum" | "atencao" | "varios" | "indisponivel";

export const indicators: { key: IndicatorKey; name: string; observe: string }[] = [
  { key: "info", name: "Informações do perfil", observe: "Inconsistências entre a descrição e as informações apresentadas publicamente." },
  { key: "fotos", name: "Fotografias", observe: "Possíveis imagens usadas indevidamente ou indícios de imagens artificiais. Não trate esses indícios como confirmação." },
  { key: "historico", name: "Histórico público", observe: "Informações disponíveis publicamente em fontes confiáveis, quando aplicável." },
  { key: "comportamento", name: "Comportamento", observe: "Pedidos suspeitos, pressão por dinheiro ou solicitações de dados relatadas pela usuária." },
  { key: "links", name: "Links externos", observe: "Links suspeitos ou que possam levar a páginas fraudulentas." },
];

export type DemoProfile = {
  id: string;
  label: string;
  handle: string;
  notes: Partial<Record<IndicatorKey, string>>;
  missing?: boolean;
};

export const demoProfiles: DemoProfile[] = [
  { id: "ana", label: "Ana, 29 — perfil coerente", handle: "@ana.exemplo.ficticio", notes: {} },
  {
    id: "rafa",
    label: "Rafael, 34 — algumas inconsistências",
    handle: "@rafael.exemplo.ficticio",
    notes: { info: "A profissão descrita na biografia muda entre as publicações fictícias." },
  },
  {
    id: "marcos",
    label: "Marcos, 41 — vários sinais",
    handle: "@marcos.exemplo.ficticio",
    notes: {
      info: "Diz morar em duas cidades diferentes em partes distintas do perfil.",
      fotos: "As fotos têm estilo de banco de imagens; isso é só um indício, não uma confirmação.",
      comportamento: "Pedido relatado de transferência urgente por uma emergência.",
      links: "Biografia aponta para um link encurtado de 'investimento garantido'.",
    },
  },
  { id: "privado", label: "Perfil privado — sem dados públicos", handle: "@perfil.privado.ficticio", notes: {}, missing: true },
];

export const outcomeText: Record<ProfileOutcome, { title: string; text: string }> = {
  nenhum: { title: "Nenhum sinal identificado", text: "Não foram encontrados sinais relevantes nas verificações realizadas. Isso não garante a autenticidade do perfil." },
  atencao: { title: "Atenção", text: "Foram encontradas inconsistências ou informações que merecem uma análise mais cuidadosa." },
  varios: { title: "Vários sinais de alerta", text: "Foram identificados múltiplos indicadores que podem estar associados a uma tentativa de fraude. Recomendamos cautela e verificação por fontes confiáveis." },
  indisponivel: { title: "Não foi possível verificar", text: "Não existem informações suficientes ou não foi possível acessar os dados necessários para concluir a análise." },
};

export type ProfileResult = {
  outcome: ProfileOutcome;
  rows: { key: IndicatorKey; status: IndicatorStatus; note: string }[];
};

export function checkDemoProfile(p: DemoProfile): ProfileResult {
  const rows = indicators.map(({ key }) => {
    if (p.missing) return { key, status: "sem-dados" as const, note: "Sem dados públicos suficientes." };
    const note = p.notes[key];
    return note
      ? { key, status: "atencao" as const, note }
      : { key, status: "ok" as const, note: "Nenhum sinal relevante neste exemplo." };
  });
  const flagged = rows.filter((r) => r.status === "atencao").length;
  return { outcome: profileOutcome(flagged, Boolean(p.missing)), rows };
}

export function profileOutcome(flagged: number, missing: boolean): ProfileOutcome {
  if (missing) return "indisponivel";
  return flagged >= 2 ? "varios" : flagged === 1 ? "atencao" : "nenhum";
}

/** O protótipo não consulta links reais: um link digitado sempre resulta em "não foi possível verificar". */
export function checkLink(): ProfileResult {
  return {
    outcome: "indisponivel",
    rows: indicators.map(({ key }) => ({ key, status: "sem-dados" as const, note: "Link não consultado nesta demonstração." })),
  };
}
