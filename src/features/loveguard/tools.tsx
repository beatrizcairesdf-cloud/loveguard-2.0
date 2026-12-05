import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Shield,
  ScanLine,
  Upload,
  Bookmark,
  Check,
  Trash2,
  History,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  analyzeConversation,
  profileLevel,
  redactPrivacy,
  reviewPrivacy,
  type Analysis,
} from "./safety";
import { DemoNote, PageHeading, Result, riskLabels } from "./shared";
import { useGuard } from "./context";
export function Analyzer() {
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState<Analysis | null>(null);
  const [saved, setSaved] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const { save } = useGuard();
  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  function analyze() {
    if (!consent) return;
    setResult(
      text.trim() ? analyzeConversation(text, consent) : { level: "inconclusive", findings: [] },
    );
    setSaved(false);
  }
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="UM OLHAR MAIS ATENTO"
        title="Desconfiômetro"
        description="Algo na conversa chamou sua atenção? Observe os sinais antes de dar o próximo passo."
      />
      <DemoNote>
        Esta demonstração usa regras locais, não IA. Seu conteúdo não sai deste navegador e não é
        armazenado. Imagens não são lidas automaticamente: cole o texto da captura para analisar.
      </DemoNote>
      <label className="field-label" htmlFor="conversation">
        Conversa para analisar
      </label>
      <textarea
        id="conversation"
        placeholder="Cole aqui as mensagens que você deseja revisar…"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setResult(null);
          setSaved(false);
        }}
      />
      <div className="form-actions">
        <Button variant="outline" asChild>
          <label htmlFor="screenshot">
            <Upload />
            Selecionar captura de tela
          </label>
        </Button>
        <input
          type="file"
          id="screenshot"
          accept="image/png,image/jpeg,image/webp"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (
              file.size > 10 * 1024 * 1024 ||
              !["image/png", "image/jpeg", "image/webp"].includes(file.type)
            ) {
              setError("Escolha uma imagem PNG, JPG ou WebP com até 10 MB.");
              return;
            }
            setError("");
            setImage(file);
            setResult(null);
          }}
        />
        <Button
          variant="ghost"
          onClick={() => {
            setText(
              "Se você me ama, não conte a ninguém. Preciso de um pix agora para resolver uma emergência.",
            );
            setImage(null);
            setResult(null);
            setConsent(false);
          }}
        >
          Usar exemplo fictício
        </Button>
      </div>
      {error && <p role="alert">{error}</p>}
      {preview && (
        <>
          <img
            src={preview}
            className="upload-preview"
            alt="Captura selecionada para revisão local"
          />
          <Button variant="ghost" onClick={() => setImage(null)}>
            Remover imagem
          </Button>
        </>
      )}
      <label className="consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (!e.target.checked) setResult(null);
          }}
        />
        <span>
          Autorizo a análise local deste conteúdo. Entendo que o resultado é simulado e que
          conversas e imagens não serão armazenadas.
        </span>
      </label>
      <div className="form-actions">
        <Button size="lg" disabled={!consent || (!text.trim() && !image)} onClick={analyze}>
          <ScanLine />
          Analisar conversa
        </Button>
        <span className="small-link">
          <LockKeyhole />
          Seu conteúdo permanece privado
        </span>
      </div>
      {result && (
        <>
          <Result result={result} />
          <div className="demo-note">
            <p>
              Uma resposta possível: “Prefiro manter meus dados e meu dinheiro protegidos. Preciso
              de tempo para verificar essa situação.” Se sentir pressão, interrompa a conversa e
              busque apoio.
            </p>
          </div>
          <label className="consent">
            <input
              type="checkbox"
              checked={saved}
              disabled={saved}
              onChange={(e) => {
                if (e.target.checked) {
                  save(result);
                  setSaved(true);
                }
              }}
            />
            <span>
              Salvar somente os indicadores no histórico desta sessão, sem mensagens ou imagens. Os
              registros desaparecem ao recarregar a página.
            </span>
          </label>
          <div className="form-actions">
            <Button
              variant="outline"
              disabled={saved}
              onClick={() => {
                save(result);
                setSaved(true);
              }}
            >
              {saved ? <Check /> : <Bookmark />}
              {saved ? "Indicadores salvos" : "Autorizar e salvar indicadores"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setResult(null);
                setSaved(false);
              }}
            >
              <ArrowRight />
              Analisar novas mensagens
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
export function Privacy() {
  const [text, setText] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const findings = reviewPrivacy(text);
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="SEUS DADOS, SEUS LIMITES"
        title="Proteção de Privacidade"
        description="Revise sua mensagem antes de decidir o que compartilhar."
      />
      <DemoNote>
        Revisão local demonstrativa, sem IA. A ferramenta não envia mensagens e pode não reconhecer
        todas as informações sensíveis.
      </DemoNote>
      <label className="field-label" htmlFor="privacy-text">
        Sua mensagem
      </label>
      <textarea
        id="privacy-text"
        value={text}
        placeholder="Escreva ou cole sua mensagem aqui…"
        onChange={(e) => {
          setText(e.target.value);
          setReviewed(false);
          setConfirm(false);
          setMessage("");
        }}
      />
      <div className="form-actions">
        <Button disabled={!text.trim()} onClick={() => setReviewed(true)}>
          <Shield />
          Revisar privacidade
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setText("Moro na Rua das Flores, 123. Meu CPF é 123.456.789-00 e minha senha: abc123");
            setReviewed(false);
            setMessage("");
          }}
        >
          Usar exemplo fictício
        </Button>
      </div>
      {reviewed && (
        <>
          <section
            className={`result ${findings.length ? "result-yellow" : "result-green"}`}
            aria-live="polite"
          >
            <h2>
              {findings.length
                ? "Cuidado com o que sua mensagem revela."
                : "Nenhuma informação sensível identificada."}
            </h2>
            <p>
              {findings.length
                ? "Sua mensagem pode revelar informações que comprometem sua privacidade."
                : "A revisão não garante que o texto esteja livre de dados pessoais. Confira o contexto antes de compartilhar."}
            </p>
            {findings.map((f, i) => (
              <div className="finding" key={i}>
                <strong>{f.label}</strong>
                <blockquote>{f.excerpt}</blockquote>
                <p>
                  Esse trecho pode permitir identificar você, acessar sua conta ou conhecer sua
                  rotina.
                </p>
              </div>
            ))}
          </section>
          {findings.length > 0 && (
            <div className="form-actions">
              <Button
                variant="outline"
                onClick={() => {
                  setReviewed(false);
                  document.getElementById("privacy-text")?.focus();
                }}
              >
                Editar mensagem
              </Button>
              <Button
                onClick={() => {
                  setText(redactPrivacy(text));
                  setReviewed(false);
                  setMessage(
                    "Informações identificadas removidas. Revise novamente antes de usar o texto.",
                  );
                }}
              >
                Remover informação sensível
              </Button>
              <Button variant="ghost" onClick={() => setConfirm(true)}>
                Continuar mesmo assim
              </Button>
            </div>
          )}
          {confirm && (
            <div className="demo-note">
              <div>
                <p>
                  Você deseja manter as informações no texto? Nada será enviado para outro
                  aplicativo.
                </p>
                <div className="form-actions">
                  <Button variant="outline" onClick={() => setConfirm(false)}>
                    Voltar e revisar
                  </Button>
                  <Button
                    onClick={() => {
                      setConfirm(false);
                      setMessage("Você escolheu manter o texto. Nenhuma mensagem foi enviada.");
                    }}
                  >
                    Confirmar minha escolha
                  </Button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
      {message && (
        <p className="status-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
const profileChecks = [
  "As informações do perfil ou as histórias parecem inconsistentes.",
  "A pessoa pede dinheiro, transferências ou ajuda financeira.",
  "Evita persistentemente conversar por canais seguros.",
  "Pressiona para receber documentos, dados ou conteúdo íntimo.",
  "Insiste para sair rapidamente do aplicativo de relacionamento.",
  "Tenta isolar você ou apressa a intimidade.",
];
export function Profiles() {
  const [selected, setSelected] = useState<number[]>([]);
  const [result, setResult] = useState<Analysis | null>(null);
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="OBSERVE ALÉM DAS APARÊNCIAS"
        title="Verificação de Perfis"
        description="Um checklist educativo para refletir sobre comportamentos e respeitar seus limites."
      />
      <DemoNote>
        Esta ferramenta não verifica identidade, não investiga pessoas e não comprova fraude. Marque
        apenas os comportamentos que você observou.
      </DemoNote>
      <div className="check-list">
        {profileChecks.map((text, i) => (
          <label key={text}>
            <input
              type="checkbox"
              checked={selected.includes(i)}
              onChange={(e) => {
                setSelected((old) => (e.target.checked ? [...old, i] : old.filter((n) => n !== i)));
                setResult(null);
              }}
            />
            <span>{text}</span>
          </label>
        ))}
      </div>
      <div className="form-actions">
        <Button
          onClick={() =>
            setResult({
              level: profileLevel(selected.length),
              findings: selected.map((i) => ({
                label: "Indicador observado",
                excerpt: profileChecks[i] ?? "",
                weight: 1,
                advice:
                  "Proteja seus dados. Se necessário, bloqueie ou denuncie o perfil na própria plataforma.",
              })),
            })
          }
        >
          <ScanLine />
          Conferir indicadores
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setSelected([]);
            setResult(null);
          }}
        >
          Limpar seleção
        </Button>
      </div>
      {result && <Result result={result} />}
    </div>
  );
}
export function SavedHistory() {
  const { records, remove } = useGuard();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="NO SEU TEMPO"
        title="Histórico de análises"
        description="Revisite somente os indicadores que você autorizou salvar."
      />
      <DemoNote>
        Histórico temporário desta demonstração. Não guardamos conversas, imagens ou trechos. Os
        registros são apagados ao recarregar a página.
      </DemoNote>
      {records.length === 0 ? (
        <div className="empty-state">
          <History />
          <h2>Um novo começo por aqui.</h2>
          <p>Você ainda não salvou nenhuma análise.</p>
          <div className="form-actions justify-center">
            <Button asChild>
              <Link to="/desconfiometro">Analisar uma conversa</Link>
            </Button>
          </div>
        </div>
      ) : (
        records.map((r) => (
          <div key={r.id}>
            <div className="history-row">
              <div>
                <strong>{riskLabels[r.result.level]}</strong>
                <small>{r.date}</small>
              </div>
              <div className="form-actions">
                <Button variant="outline" onClick={() => setOpen(open === r.id ? null : r.id)}>
                  Consultar
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Excluir análise"
                  onClick={() => remove(r.id)}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
            {open === r.id && <Result result={r.result} />}
          </div>
        ))
      )}
    </div>
  );
}
