export type Finding = { label: string; excerpt: string; advice: string; weight: number };
export type Analysis = { level: "green" | "yellow" | "red" | "inconclusive"; findings: Finding[] };
const rules = [
  {
    label: "Pedido de dinheiro",
    pattern: /\b(pix|dinheiro|transfer[eê]ncia|dep[oó]sito|cart[aã]o|conta banc[aá]ria)\b/i,
    advice: "Não transfira dinheiro. Confirme a história por um canal independente.",
    weight: 2,
  },
  {
    label: "Dados pessoais",
    pattern: /\b(cpf|endere[cç]o|documento|senha|c[oó]digo|telefone)\b/i,
    advice: "Não compartilhe documentos, senhas ou códigos de autenticação.",
    weight: 2,
  },
  {
    label: "Pressão emocional",
    pattern:
      /(se voc[eê] me ama|confia em mim|n[aã]o conte|s[oó] eu|prove seu amor|ningu[eé]m precisa saber)/i,
    advice: "Você não precisa provar afeto. Converse com alguém de confiança.",
    weight: 2,
  },
  {
    label: "Intimidade acelerada",
    pattern: /(amor da minha vida|casar|te amo|alma g[eê]mea)/i,
    advice: "Respeite seu ritmo e observe se palavras e atitudes são consistentes.",
    weight: 1,
  },
  {
    label: "Link para conferir",
    pattern: /https?:\/\/\S+|www\.\S+/i,
    advice:
      "Não abra antes de conferir o endereço por uma fonte confiável. Um link, por si só, não prova fraude.",
    weight: 1,
  },
  {
    label: "Pedido de conteúdo íntimo",
    pattern: /(nudes?|foto [ií]ntima|fotos [ií]ntimas|sem roupa)/i,
    advice: "Não envie conteúdo íntimo sob pressão. Você pode dizer não.",
    weight: 2,
  },
  {
    label: "Saída rápida da plataforma",
    pattern: /(whatsapp|telegram|sair (da|do) (app|plataforma)|apaga (o|seu) perfil)/i,
    advice: "Mantenha a conversa na plataforma até se sentir segura.",
    weight: 1,
  },
  {
    label: "Promessa financeira",
    pattern: /(investimento|retorno garantido|dobrar|lucro garantido)/i,
    advice: "Desconfie de retornos garantidos e não envie recursos.",
    weight: 2,
  },
];
export function analyzeConversation(text: string, consent: boolean): Analysis {
  if (!consent) throw new Error("Consentimento necessário");
  if (text.trim().length < 15) return { level: "inconclusive", findings: [] };
  const findings = rules.flatMap((rule) => {
    const match = text.match(rule.pattern);
    return match
      ? [{ label: rule.label, excerpt: match[0], advice: rule.advice, weight: rule.weight }]
      : [];
  });
  const total = findings.reduce((n, f) => n + f.weight, 0);
  return { level: total >= 3 ? "red" : total > 0 ? "yellow" : "green", findings };
}
const privateRules = [
  { label: "CPF", pattern: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g },
  { label: "Telefone", pattern: /(?:\+55\s?)?(?:\(?\d{2}\)?[\s-]?)?\b\d{4,5}[\s-]?\d{4}\b/g },
  {
    label: "Endereço ou localização",
    pattern: /\b(?:rua|avenida|av\.|moro em|estou agora em)\s+[^\n.!?]+/gi,
  },
  { label: "Senha ou código", pattern: /\b(?:senha|c[oó]digo|token)\s*(?:[ée:]|=)?\s*\S+/gi },
  {
    label: "Dados financeiros",
    pattern: /\b(?:ag[eê]ncia|conta banc[aá]ria|chave pix)\s*[:=]?\s*[^\n.!?]+/gi,
  },
  {
    label: "Rotina ou trabalho",
    pattern:
      /\b(?:trabalho (?:na|no|em)|saio (?:todo dia|[aà]s)|meu filho|minha filha)\s+[^\n.!?]+/gi,
  },
  { label: "Conteúdo confidencial", pattern: /\b(?:nude|foto [ií]ntima|segredo)\b/gi },
];
export function reviewPrivacy(text: string) {
  return privateRules.flatMap((rule) =>
    Array.from(text.matchAll(rule.pattern), (match) => ({ label: rule.label, excerpt: match[0] })),
  );
}
export function redactPrivacy(text: string) {
  return privateRules.reduce(
    (value, rule) => value.replace(rule.pattern, "[informação removida]"),
    text,
  );
}
export function profileLevel(count: number): Analysis["level"] {
  return count >= 3 ? "red" : count > 0 ? "yellow" : "green";
}
export function safeResponse(text: string) {
  return /\b(n[aã]o|nunca|bloquear|denunciar|verificar|prefiro|recuso|segur|confirmar)\b/i.test(
    text,
  );
}
