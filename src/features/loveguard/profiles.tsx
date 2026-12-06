import { useState } from "react";
import { ScanFace, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoNote, PageHeading } from "./shared";
import {
  checkDemoProfile,
  checkLink,
  demoProfiles,
  indicators,
  outcomeText,
  type ProfileResult,
} from "./profile-check";

const outcomeTone = {
  nenhum: "green",
  atencao: "yellow",
  varios: "red",
  indisponivel: "inconclusive",
} as const;
const statusLabel = { ok: "Sem sinal", atencao: "Merece atenção", "sem-dados": "Sem dados" } as const;

export function Profiles() {
  const [link, setLink] = useState("");
  const [demoId, setDemoId] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ subject: string; data: ProfileResult } | null>(null);
  const demo = demoProfiles.find((profile) => profile.id === demoId);
  const canVerify = Boolean(demo || link.trim());

  function verify() {
    if (!canVerify || analyzing) return;
    const subject = demo ? `${demo.handle} (perfil fictício)` : "Link informado (não consultado)";
    const data = demo ? checkDemoProfile(demo) : checkLink();
    // O endereço serve apenas para habilitar a ação. Ele não é enviado à análise e é limpo ao iniciar.
    setLink("");
    setResult(null);
    setAnalyzing(true);
    window.setTimeout(() => {
      setAnalyzing(false);
      setResult({ subject, data });
    }, 450);
  }

  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="OBSERVE ALÉM DAS APARÊNCIAS"
        title="Verificação de Perfis"
        description="Uma ferramenta educativa para refletir sobre sinais públicos. Ela não verifica identidade nem confirma quem está por trás de um perfil."
      />
      <DemoNote>
        São apresentados indicadores demonstrativos sobre informações públicas. Este protótipo não
        acessa, consulta nem envia links a qualquer serviço; os resultados são simulados.
      </DemoNote>
      <div className="privacy-warning" role="note">
        <ShieldAlert size={18} />
        <p>
          <strong>Aviso de privacidade:</strong> não insira senhas, conversas privadas, documentos ou
          informações que você não queira compartilhar. O link digitado não é guardado e é apagado
          quando a análise simulada começa.
        </p>
      </div>

      <label className="field-label" htmlFor="profile-link">
        Link de um perfil público
      </label>
      <Input
        id="profile-link"
        type="url"
        placeholder="https://…"
        value={link}
        disabled={Boolean(demo) || analyzing}
        onChange={(event) => {
          setLink(event.target.value);
          setResult(null);
        }}
      />
      <p className="field-hint">
        O link é usado somente para habilitar a demonstração: não abrimos nem consultamos o endereço.
      </p>

      <label className="field-label" htmlFor="demo-profile">
        Ou teste com um perfil fictício, sem consultar links reais
      </label>
      <select
        id="demo-profile"
        className="demo-select"
        value={demoId}
        disabled={analyzing}
        onChange={(event) => {
          setDemoId(event.target.value);
          setLink("");
          setResult(null);
        }}
      >
        <option value="">Escolha um exemplo (opcional)</option>
        {demoProfiles.map((profile) => (
          <option key={profile.id} value={profile.id}>
            {profile.label}
          </option>
        ))}
      </select>

      <div className="form-actions">
        <Button onClick={verify} disabled={!canVerify || analyzing}>
          <ScanFace />
          Verificar perfil
        </Button>
      </div>

      {analyzing && (
        <p className="status-message" role="status">
          Preparando resultado demonstrativo…
        </p>
      )}

      {result && (
        <section className={`result result-${outcomeTone[result.data.outcome]}`} aria-live="polite">
          <span className="eyebrow">RESULTADO SIMULADO · EXEMPLO FICTÍCIO</span>
          <h2>{outcomeText[result.data.outcome].title}</h2>
          <p>{outcomeText[result.data.outcome].text}</p>
          <p className="result-foot">Referência: {result.subject}</p>
          <div className="indicator-table" role="table" aria-label="Indicadores considerados">
            <div role="row" className="indicator-head">
              <span role="columnheader">Indicador</span>
              <span role="columnheader">O que observar</span>
              <span role="columnheader">Neste exemplo</span>
            </div>
            {indicators.map((indicator) => {
              const row = result.data.rows.find((item) => item.key === indicator.key)!;
              return (
                <div role="row" key={indicator.key} className={`indicator-row st-${row.status}`}>
                  <strong role="cell">{indicator.name}</strong>
                  <span role="cell">{indicator.observe}</span>
                  <span role="cell">
                    <em>{statusLabel[row.status]}</em> {row.note}
                  </span>
                </div>
              );
            })}
          </div>
          <h3>Próximos passos seguros</h3>
          <ul className="next-steps">
            <li>Não envie dinheiro, códigos, documentos ou fotos íntimas.</li>
            <li>Confirme informações por fontes confiáveis e no seu próprio ritmo.</li>
            <li>Converse com alguém de confiança se estiver em dúvida ou sob pressão.</li>
            <li>Se necessário, use as opções de bloqueio e denúncia da própria plataforma.</li>
          </ul>
          <p className="result-foot">
            Resultado apenas educativo: não é verificação de identidade, prova de fraude ou uma
            pontuação de confiabilidade. Fotos artificiais e outros indícios não confirmam nada por si.
          </p>
        </section>
      )}
    </div>
  );
}
