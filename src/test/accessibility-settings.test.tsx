import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AccessibilitySettings, ThemeProvider } from "@/features/loveguard/theme";

function renderSettings() {
  render(
    <ThemeProvider>
      <p>Conecte-se com confiança. No seu ritmo.</p>
      <AccessibilitySettings />
    </ThemeProvider>,
  );
}

function openSettings() {
  renderSettings();
  fireEvent.click(screen.getByRole("button", { name: "Acessibilidade" }));
  return screen.getByRole("dialog", { name: "Acessibilidade" });
}

afterEach(() => {
  cleanup();
  window.getSelection()?.removeAllRanges();
  vi.unstubAllGlobals();
  localStorage.removeItem("loveguard-text-size");
  document.documentElement.removeAttribute("data-text-size");
});

describe("Leitura em voz alta", () => {
  function mockSpeech(localService = true) {
    const voice = { lang: "pt-BR", localService };
    const speech = { getVoices: () => [voice], speak: vi.fn(), cancel: vi.fn() };
    class Utterance {
      constructor(public text: string) {}
    }
    vi.stubGlobal("speechSynthesis", speech);
    vi.stubGlobal("SpeechSynthesisUtterance", Utterance);
    return { speech, voice };
  }

  function openWithSelection() {
    renderSettings();
    const paragraph = screen.getByText("Conecte-se com confiança. No seu ritmo.");
    const range = document.createRange();
    range.setStart(paragraph.firstChild!, 0);
    range.setEnd(paragraph.firstChild!, "Conecte-se com confiança.".length);
    const selection = window.getSelection()!;
    selection.addRange(range);
    const trigger = screen.getByRole("button", { name: "Acessibilidade" });

    fireEvent.pointerDown(trigger);
    selection.removeAllRanges();
    fireEvent.click(trigger);

    return screen.getByRole("dialog", { name: "Acessibilidade" });
  }

  it("lê somente o texto selecionado e permite interromper a leitura", () => {
    const { speech, voice } = mockSpeech();
    const dialog = openWithSelection();
    expect(speech.speak).not.toHaveBeenCalled();

    fireEvent.click(within(dialog).getByRole("button", { name: "Ler texto selecionado" }));

    expect(speech.speak).toHaveBeenCalledOnce();
    expect(speech.speak).toHaveBeenCalledWith(
      expect.objectContaining({ text: "Conecte-se com confiança.", voice, lang: "pt-BR" }),
    );
    fireEvent.click(within(dialog).getByRole("button", { name: "Parar leitura" }));
    expect(speech.cancel).toHaveBeenCalledOnce();
    expect(within(dialog).getByRole("status")).toHaveTextContent("Leitura interrompida.");
  });

  it("cancela a leitura ao fechar o painel", async () => {
    const { speech } = mockSpeech();
    const dialog = openWithSelection();
    fireEvent.click(within(dialog).getByRole("button", { name: "Ler texto selecionado" }));
    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => expect(speech.cancel).toHaveBeenCalledOnce());
  });

  it("orienta a ativar uma voz em português quando só há voz remota", () => {
    const { speech } = mockSpeech(false);
    const dialog = openWithSelection();

    fireEvent.click(within(dialog).getByRole("button", { name: "Ler texto selecionado" }));

    expect(speech.speak).not.toHaveBeenCalled();
    expect(within(dialog).getByRole("status")).toHaveTextContent("voz em português");
  });
});

describe("Tamanho de texto", () => {
  it("amplia o texto e salva a preferência ao escolher uma opção", () => {
    const dialog = openSettings();
    const size = within(dialog).getByRole("radio", { name: "Muito grande (125%)" });
    expect(within(dialog).getByRole("radio", { name: "Padrão" })).toBeChecked();

    fireEvent.click(size);

    expect(size).toBeChecked();
    expect(document.documentElement).toHaveAttribute("data-text-size", "extra-large");
    expect(localStorage.getItem("loveguard-text-size")).toBe("extra-large");
  });

  it("restaura o tamanho salvo quando o app abre novamente", () => {
    localStorage.setItem("loveguard-text-size", "large");

    const dialog = openSettings();

    expect(within(dialog).getByRole("radio", { name: "Grande (112%)" })).toBeChecked();
    expect(document.documentElement).toHaveAttribute("data-text-size", "large");
  });

  it("devolve o foco ao botão depois de fechar com Esc", async () => {
    const dialog = openSettings();

    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => {
      expect(dialog).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Acessibilidade" })).toHaveFocus();
    });
  });
});
