import { describe, expect, it } from "vitest";
import { analyzeConversation, profileLevel, redactPrivacy, reviewPrivacy } from "./safety";
describe("Conversation safety indicators", () => {
  it("requires consent", () => {
    expect(() => analyzeConversation("Preciso de dinheiro agora", false)).toThrow(
      "Consentimento necessário",
    );
  });
  it("returns green when no relevant signal is found", () => {
    expect(analyzeConversation("Vamos tomar um café em um local público amanhã?", true).level).toBe(
      "green",
    );
  });
  it("returns yellow for behavior requiring attention", () => {
    expect(analyzeConversation("Eu te amo, você é minha alma gêmea.", true).level).toBe("yellow");
  });
  it("returns red for combined money and emotional pressure", () => {
    expect(analyzeConversation("Se você me ama, me manda um pix agora.", true).level).toBe("red");
  });
  it("marks insufficient context inconclusive", () => {
    expect(analyzeConversation("oi", true).level).toBe("inconclusive");
  });
  const examples = [
    ["Pedido de dinheiro", "Pode fazer uma transferência de dinheiro?"],
    ["Dados pessoais", "Me envia seu CPF para o presente."],
    ["Pressão emocional", "Não conte a ninguém sobre nós dois."],
    ["Intimidade acelerada", "Você é o amor da minha vida."],
    ["Link para conferir", "Abra https://exemplo.invalid/foto para conferir."],
    ["Pedido de conteúdo íntimo", "Você pode me enviar uma foto íntima?"],
    ["Saída rápida da plataforma", "Vamos sair e conversar no whatsapp agora."],
    ["Promessa financeira", "Este investimento tem retorno garantido."],
  ];
  for (const [label, text] of examples) {
    if (!label || !text) continue;
    it(`recognizes ${label}`, () => {
      expect(analyzeConversation(text, true).findings.some((f) => f.label === label)).toBe(true);
    });
  }
});
describe("Privacy review", () => {
  for (const [label, text] of [
    ["CPF", "Meu CPF: 123.456.789-00"],
    ["Telefone", "Meu telefone é (11) 99999-1234"],
    ["Endereço ou localização", "Moro na Rua das Flores, 123"],
    ["Senha ou código", "Minha senha: abc123"],
    ["Dados financeiros", "Minha chave pix: teste@example.com"],
    ["Rotina ou trabalho", "Trabalho na Empresa Exemplo todos os dias"],
    ["Conteúdo confidencial", "Vou mandar uma foto íntima"],
  ]) {
    if (!label || !text) continue;
    it(`detects ${label}`, () => {
      expect(reviewPrivacy(text).some((f) => f.label === label)).toBe(true);
    });
  }
  it("removes identified secrets", () => {
    const clean = redactPrivacy("Meu CPF: 123.456.789-00 e senha: abc123");
    expect(clean).not.toContain("123.456.789-00");
    expect(clean).not.toContain("abc123");
    expect(clean).toContain("[informação removida]");
  });
});
describe("Profile checklist", () => {
  it("uses green for zero indicators", () => expect(profileLevel(0)).toBe("green"));
  it("uses yellow for one or two indicators", () => {
    expect(profileLevel(1)).toBe("yellow");
    expect(profileLevel(2)).toBe("yellow");
  });
  it("uses red for three or more indicators", () => expect(profileLevel(3)).toBe("red"));
});
