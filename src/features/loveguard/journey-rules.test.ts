import { describe, expect, it } from "vitest";
import {
  shouldInvite,
  nextHelpStep,
  toggleIncident,
  helpQuestionCount,
  protectionPlan,
  safetyNotice,
  conversationGuidance,
} from "./journey-rules";
describe("Guided journey rules", () => {
  it("offers the automatic invitation only before it was displayed", () => {
    expect(shouldInvite(null)).toBe(true);
    expect(shouldInvite("2026-12-06T01:00:00Z")).toBe(false);
  });
  it("preselects suspicious link assistance for an opened link", () => {
    expect(nextHelpStep(1)).toBe("link");
  });
  it("starts incident selection for money, data or images already sent", () => {
    expect(nextHelpStep(2)).toBe("choose");
    expect(nextHelpStep(0)).toBe(null);
    expect(nextHelpStep(3)).toBe(null);
  });
  it("makes uncertainty exclusive", () => {
    expect(toggleIncident([0, 1, 4], 5)).toEqual([5]);
    expect(toggleIncident([5], 2)).toEqual([2]);
  });
  it("supports multiple known incidents and deselection", () => {
    expect(toggleIncident([0], 1)).toEqual([0, 1]);
    expect(toggleIncident([0, 1], 0)).toEqual([1]);
  });
  it("asks payment method only after money was sent", () => {
    expect(helpQuestionCount([0, 4])).toBe(3);
    expect(helpQuestionCount([4])).toBe(2);
  });
  it("selects Pix guidance only for Pix payments", () => {
    expect(protectionPlan([0], 0).map((x) => x.title)).toEqual(["Pix"]);
    expect(protectionPlan([0], 1).map((x) => x.title)).toEqual([
      "Outro pagamento ou meio desconhecido",
    ]);
    expect(protectionPlan([0], 2).map((x) => x.title)).toEqual([
      "Outro pagamento ou meio desconhecido",
    ]);
  });
  it("includes only selected protection cards", () => {
    expect(protectionPlan([1, 3, 4], undefined).map((x) => x.title)).toEqual([
      "Senha ou código",
      "Foto ou vídeo íntimo",
      "Link suspeito",
    ]);
  });
  it("prioritizes a possibly compromised device and unfamiliar charges", () => {
    expect(protectionPlan([7, 3, 8, 6], undefined).map((x) => x.title)).toEqual([
      "Proteger o aparelho",
      "Movimentação desconhecida",
      "Recuperar a conta",
      "Foto ou vídeo íntimo",
    ]);
    expect(toggleIncident([6, 7, 8], 5)).toEqual([5]);
  });
  it("shows immediate danger notice only for threats", () => {
    expect(safetyNotice(0)).toBe("Se houver perigo físico imediato, ligue 190.");
    expect(safetyNotice(1)).toBe(
      "Você pode pausar a conversa e pedir apoio a alguém de confiança.",
    );
    expect(safetyNotice(2)).toBe(null);
    expect(safetyNotice(3)).toBe(null);
  });
  it("combines the topic with pressure context independently", () => {
    expect(conversationGuidance(0, 0).main).toBe(
      "Pause antes de pagar. Confira o pedido por um canal que você já conhece.",
    );
    expect(conversationGuidance(4, 2).main).toBe(
      "Você pode levar o tempo que precisar. Se ajudar, converse com alguém de confiança.",
    );
    expect(conversationGuidance(1, 1).extra).toBe(conversationGuidance(1, 2).extra);
    expect(conversationGuidance(1, 0).extra).not.toBe(conversationGuidance(1, 2).extra);
  });
});
