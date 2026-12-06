import { describe, expect, it } from "vitest";
import { checkDemoProfile, checkLink, demoProfiles, profileOutcome } from "./profile-check";

describe("verificação de perfis", () => {
  it("nenhum sinal quando nada é sinalizado", () => expect(profileOutcome(0, false)).toBe("nenhum"));
  it("atenção com um indicador", () => expect(profileOutcome(1, false)).toBe("atencao"));
  it("vários sinais com múltiplos indicadores", () => expect(profileOutcome(2, false)).toBe("varios"));
  it("sem dados não permite verificar", () => expect(profileOutcome(3, true)).toBe("indisponivel"));
  it("link real nunca é consultado", () => expect(checkLink().outcome).toBe("indisponivel"));
  it("exemplos cobrem os quatro resultados", () =>
    expect(new Set(demoProfiles.map((p) => checkDemoProfile(p).outcome)).size).toBe(4));
});
