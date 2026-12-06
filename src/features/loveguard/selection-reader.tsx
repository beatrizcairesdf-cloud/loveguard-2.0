import { Square, Volume2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function getSelectedText() {
  const field = document.activeElement;
  if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
    if (
      field instanceof HTMLInputElement &&
      (field.type === "password" || field.autocomplete.includes("password"))
    ) {
      return "";
    }
    const { selectionStart, selectionEnd, value } = field;
    if (selectionStart !== null && selectionEnd !== null && selectionStart < selectionEnd) {
      return value.slice(selectionStart, selectionEnd).trim();
    }
  }
  return window.getSelection()?.toString().trim() ?? "";
}

function localPortugueseVoice(speech: SpeechSynthesis) {
  const language = (voice: SpeechSynthesisVoice) => voice.lang.toLowerCase().replace("_", "-");
  const local = speech.getVoices().filter((voice) => voice.localService);
  return (
    local.find((voice) => language(voice) === "pt-br") ??
    local.find((voice) => /^pt(?:-|$)/.test(language(voice)))
  );
}

export function SelectionReader({ text }: { text: string }) {
  const [reading, setReading] = useState(false);
  const [status, setStatus] = useState("");
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const titleId = useId();
  const hintId = useId();
  const speech = typeof window === "undefined" ? undefined : window.speechSynthesis;
  const available = Boolean(speech && typeof window.SpeechSynthesisUtterance === "function");

  useEffect(() => {
    speech?.getVoices();
    // Fechar o painel ou sair da tela interrompe a leitura.
    return () => {
      if (current.current) {
        current.current = null;
        speech?.cancel();
      }
    };
  }, [speech]);

  function startReading() {
    if (!speech || !text || current.current) return;
    const voice = localPortugueseVoice(speech);
    if (!voice) {
      setStatus(
        "Para ouvir o trecho, instale ou ative uma voz em português nas configurações do aparelho.",
      );
      return;
    }

    // Trechos curtos funcionam melhor nos sintetizadores nativos.
    const parts = text.replace(/\s+/gu, " ").match(/.{1,180}(?=\s|$)|.{1,180}/gu) ?? [];
    setReading(true);
    setStatus("Leitura iniciada.");

    function fail(utterance: SpeechSynthesisUtterance) {
      if (current.current !== utterance) return;
      current.current = null;
      setReading(false);
      setStatus("Não foi possível ler o trecho. Tente novamente.");
    }

    const speakPart = (index: number) => {
      const part = parts[index]?.trim();
      if (!part) {
        current.current = null;
        setReading(false);
        setStatus("Leitura concluída.");
        return;
      }

      const utterance = new SpeechSynthesisUtterance(part);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.onend = () => {
        if (current.current === utterance) speakPart(index + 1);
      };
      utterance.onerror = () => fail(utterance);
      current.current = utterance;
      try {
        speech.speak(utterance);
      } catch {
        fail(utterance);
      }
    };

    speakPart(0);
  }

  function stopReading() {
    current.current = null;
    speech?.cancel();
    setReading(false);
    setStatus("Leitura interrompida.");
  }

  const hint = !available
    ? "A leitura em voz alta está indisponível neste navegador."
    : text
      ? "Trecho selecionado. Use o botão abaixo para ouvir."
      : "Selecione um trecho na tela. Depois, volte a este menu para ouvir.";

  return (
    <section className="accessibility-reading" aria-labelledby={titleId}>
      <h3 id={titleId}>Leitura em voz alta</h3>
      <p id={hintId}>{hint}</p>
      <Button
        type="button"
        variant="outline"
        disabled={!available || !text}
        aria-describedby={hintId}
        onClick={reading ? stopReading : startReading}
      >
        {reading ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        {reading ? "Parar leitura" : "Ler texto selecionado"}
      </Button>
      <p className="reader-status" role="status">
        {status}
      </p>
    </section>
  );
}
