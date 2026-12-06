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

const outcomeTone = { nenhum: "green", atencao: "yellow", varios: "red", indisponivel: "inconclusive" } as const;
const statusLabel = { ok: "Sem sinal", atencao: "Merece atenção", "sem-dados": "Sem dados" } as const;

export function Profiles() {
  const [link, setLink] = useState("");
  const [demoId, setDemoId] = useState("");
  const [consent, setConsent] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ subject: string; data: ProfileResult } | null>(null);
  const demo = demoProfiles.find((p) => p.id === demoId);
  const canVerify = demo ? true : link.trim().length > 0 && consent;

  function verify() {
    if (!canVerify) return;
    setResult(null);
    setAnalyzing(true);
    const subject = demo ? `${demo.handle} (perfil fictício)` : "Link informado (não consultado)";
    const data = demo ? checkDemoProfile(demo) : checkLink();
    setTimeout(() => {
      setAnalyzing(false);
      setResult({ subject, data });
    }, 900);
  }

  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="OBSERVE ALÉM DAS APARÊNCIAS"
        title="Verificação de Perfis"
        description="Avalie indicadores públicos de um perfil com quem você está conversando e veja possíveis inconsistências que merecem atenção."
      />
      <DemoNote>
        Serão considerados apenas dados públicos e indicadores demonstrativos. Esta ferramenta não
        verifica identidade, não confirma que o perfil pertence a uma pessoa real e não comprova
        fraude. Nesta demonstração, nenhum link é consultado e os resultados são fictícios.
      </DemoNote>
      <div className="privacy-warning" role="note">
        <ShieldAlert size={18} />
        <p>
          <strong>Aviso de privacidade:</strong> não insira senhas, conversas privadas, documentos ou
          informações que você não queira compartilhar.
        </p>
      </div>

      <label className="field-label" htmlFor="profile-link">
        Link do perfil público
      </label>
      <Input
        id="profile-link"
        type="url"
        placeholder="https://…"
        value={link}
        disabled={Boolean(demo)}
        onChange={(e) => {
          setLink(e.target.value);
          setResult(null);
        }}
      />
      {!demo && link.trim() && (
        <label className="consent-line">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            Autorizo o uso deste link apenas nesta verificação. Ele não será salvo.
          </span>
        </label>
      )}

      <label className="field-label" htmlFor="demo-profile">
        Ou escolha um perfil fictício de demonstração
      </label>
      <select
        id="demo-profile"
        className="demo-select"
        value={demoId}
        onChange={(e) => {
          setDemoId(e.target.value);
          setResult(null);
        }}
      >
        <option value="">Nenhum — usar o link acima</option>
        {demoProfiles.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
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
          Analisando indicadores públicos simulados…
        </p>
      )}

      {result && (
        <section className={`result result-${outcomeTone[result.data.outcome]}`} aria-live="polite">
          <span className="eyebrow">RESULTADO SIMULADO · EXEMPLO FICTÍCIO</span>
          <h2>{outcomeText[result.data.outcome].title}</h2>
          <p>{outcomeText[result.data.outcome].text}</p>
          <p className="result-foot">Perfil: {result.subject}</p>
          <div className="indicator-table" role="table" aria-label="Indicadores considerados">
            <div role="row" className="indicator-head">
              <span role="columnheader">Indicador</span>
              <span role="columnheader">O que observar</span>
              <span role="columnheader">Neste exemplo</span>
            </div>
            {indicators.map((ind) => {
              const row = result.data.rows.find((r) => r.key === ind.key)!;
              return (
                <div role="row" key={ind.key} className={`indicator-row st-${row.status}`}>
                  <strong role="cell">{ind.name}</strong>
                  <span role="cell">{ind.observe}</span>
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
            <li>Confirme informações por fontes confiáveis, como uma chamada de vídeo.</li>
            <li>Mantenha a conversa dentro da plataforma e converse com alguém de confiança.</li>
            <li>Se sentir risco, bloqueie e denuncie o perfil na própria plataforma.</li>
          </ul>
          <p className="result-foot">
            Esta avaliação é educativa: não é verificação de identidade, não é prova de fraude e não
            gera pontuação de confiabilidade.
          </p>
        </section>
      )}
    </div>
  );
}
