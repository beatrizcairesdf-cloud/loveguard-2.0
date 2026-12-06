import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Profiles } from "./profiles";

describe("Verificação de Perfis", () => {
  afterEach(() => vi.useRealTimers());

  it("explica o uso educativo e não consulta o link digitado", async () => {
    vi.useFakeTimers();
    render(<Profiles />);
    expect(screen.getByText(/não acessa, consulta nem envia links/i)).toBeInTheDocument();
    expect(screen.getByText(/não insira senhas, conversas privadas, documentos/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Link de um perfil público"), {
      target: { value: "https://exemplo.invalid/perfil" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Verificar perfil" }));

    expect(screen.getByRole("status")).toHaveTextContent("resultado demonstrativo");
    expect(screen.getByLabelText("Link de um perfil público")).toHaveValue("");
    await act(async () => vi.advanceTimersByTime(450));
    expect(screen.getByRole("heading", { name: "Não foi possível verificar" })).toBeInTheDocument();
    expect(screen.getByText(/Link informado \(não consultado\)/)).toBeInTheDocument();
    expect(
      screen.getAllByText(/Link não consultado\. Este protótipo não acessa endereços externos/i),
    ).toHaveLength(5);
    expect(screen.getByText(/RESULTADO SIMULADO/)).toBeInTheDocument();
  });

  it.each([
    ["ana", "Nenhum sinal identificado"],
    ["rafa", "Atenção"],
    ["marcos", "Vários sinais de alerta"],
    ["privado", "Não foi possível verificar"],
  ])("mostra o resultado demonstrativo %s", async (id, outcome) => {
    vi.useFakeTimers();
    render(<Profiles />);
    fireEvent.change(screen.getByLabelText(/perfil fictício/i), { target: { value: id } });
    fireEvent.click(screen.getByRole("button", { name: "Verificar perfil" }));
    await act(async () => vi.advanceTimersByTime(450));
    expect(screen.getByRole("heading", { name: outcome })).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Indicadores considerados" })).toBeInTheDocument();
    expect(screen.getByText("Próximos passos seguros")).toBeInTheDocument();
  });
});
