import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  ShieldCheck,
  MessageCircle,
  CircleHelp,
  Check,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "./shared";
import {
  conversationGuidance,
  nextHelpStep,
  practiceFeedback,
  incidentOptions,
  toggleIncident,
  helpQuestionCount,
  protectionPlan,
  safetyNotice,
  journeyDescription,
} from "./journey-rules";
import { supabase } from "@/integrations/supabase/client";
import { demoLink } from "./demo-navigation";

const paths = [
  {
    title: "Quero aprender a me proteger",
    text: "Aprenda a reconhecer sinais de golpe e pratique como responder em uma conversa.",
    icon: ShieldCheck,
  },
  {
    title: "Estou em dúvida sobre uma conversa",
    text: "Conte o que chamou sua atenção e veja o que pode fazer antes de decidir.",
    icon: MessageCircle,
  },
  {
    title: "Preciso de ajuda com algo que aconteceu",
    text: "Veja o que fazer se compartilhou algo, percebeu uma movimentação estranha ou recebeu uma ameaça.",
    icon: CircleHelp,
  },
];
const protectionChecks = [
  "Tomei meu tempo para decidir.",
  "Conferi a informação por um canal que eu já conheço.",
  "Pensei se me sinto à vontade para compartilhar e, se fiquei em dúvida, procurei alguém de confiança.",
];
const evidenceChecks = [
  "Guardar os registros da conversa.",
  "Anotar a data e o perfil.",
  "Guardar os comprovantes e protocolos.",
];
const doubtQuestions = [
  {
    title: "O que chamou sua atenção?",
    options: [
      "Um pedido de dinheiro ou Pix.",
      "Um link ou pedido de senha, código ou dados pessoais.",
      "Um pedido de foto ou vídeo íntimo.",
      "Uma atitude que me deixou desconfortável.",
      "Ainda não sei dizer.",
    ],
  },
  {
    title: "A pessoa pediu pressa ou segredo, ou continuou insistindo?",
    options: [
      "Sim, percebi pelo menos um desses sinais.",
      "Não percebi esses sinais.",
      "Estou em dúvida.",
    ],
  },
  {
    title: "O que você fez até agora?",
    options: [
      "Ainda não enviei nada.",
      "Só abri um link.",
      "Enviei dinheiro, dados ou imagens.",
      "Prefiro não responder.",
    ],
  },
];
function Choices({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: number | undefined;
  onChange: (n: number) => void;
}) {
  return (
    <div className="journey-choices" role="radiogroup" aria-labelledby="journey-question">
      {options.map((label, i) => (
        <label key={label} className={value === i ? "selected" : ""}>
          <input
            type="radio"
            name="journey-answer"
            checked={value === i}
            onChange={() => onChange(i)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
export function Journey({
  invitation = false,
  demo = false,
}: {
  invitation?: boolean;
  demo?: boolean;
}) {
  const [invite, setInvite] = useState(invitation);
  const [path, setPath] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [checked, setChecked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [incidents, setIncidents] = useState<number[]>([]);
  const [payment, setPayment] = useState<number | undefined>();
  const [threat, setThreat] = useState<number | undefined>();
  const layout = useRef<HTMLDivElement>(null);
  const screen = `${invite}:${path}:${step}`;
  const previousScreen = useRef(screen);
  const navigate = useNavigate();
  const homeLink = demo ? demoLink("inicio") : { to: "/" as const };
  const helpLink = demo ? demoLink("ajuda") : { to: "/ajuda" as const };
  useEffect(() => {
    if (previousScreen.current !== screen) {
      previousScreen.current = screen;
      layout.current?.querySelector<HTMLElement>("h1")?.focus();
    }
  }, [screen]);
  function start(n: number) {
    setPath(n);
    setStep(0);
    setAnswers([]);
    setChecked([]);
    setCopied(false);
    setError("");
    setIncidents([]);
    setPayment(undefined);
    setThreat(undefined);
  }
  useEffect(() => {
    if (!invitation || demo) return;
    let active = true;
    setBusy(true);
    void (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        if (active) {
          setError("Entre novamente para continuar.");
          setBusy(false);
        }
        return;
      }
      const { error: saveError } = await supabase
        .from("profiles")
        .update({ journey_invited_at: new Date().toISOString() })
        .eq("id", data.user.id)
        .is("journey_invited_at", null);
      if (active) {
        setBusy(false);
        if (saveError) setError("Não foi possível registrar o convite. Tente novamente.");
      }
    })();
    return () => {
      active = false;
    };
  }, [invitation, demo]);
  function dismiss(home: boolean) {
    setInvite(false);
    if (home) void navigate(homeLink);
  }
  if (invite)
    return (
      <div className="journey-layout" ref={layout}>
        <PageHeading
          eyebrow="NO SEU RITMO"
          title="Quer ajuda para escolher seu próximo passo?"
          description={`${journeyDescription} Você decide se quer começar agora.`}
          focusable
        />
        <div className="form-actions">
          <Button disabled={busy || Boolean(error)} onClick={() => void dismiss(false)}>
            Começar jornada <ArrowRight />
          </Button>
          <Button
            variant="outline"
            disabled={busy || Boolean(error)}
            onClick={() => void dismiss(true)}
          >
            Ir para o início
          </Button>
        </div>
        {error && <p role="alert">{error}</p>}
      </div>
    );
  if (path === null)
    return (
      <div className="journey-layout" ref={layout}>
        <PageHeading
          eyebrow="JORNADA GUIADA"
          title="O que você precisa hoje?"
          description=""
          focusable
        />
        <div className="journey-paths">
          {paths.map((p, i) => (
            <Button
              key={p.title}
              variant="outline"
              className="journey-path"
              onClick={() => start(i)}
            >
              <p.icon />
              <span>
                <strong>{p.title}</strong>
                <small>{p.text}</small>
              </span>
              <ArrowRight />
            </Button>
          ))}
        </div>
        <Button variant="link" asChild>
          <Link {...homeLink}>Sair da jornada</Link>
        </Button>
      </div>
    );
  const heading = paths[path];
  const guidance = conversationGuidance(answers[0] ?? 4, answers[1] ?? 2);
  const next = nextHelpStep(answers[2] ?? 3);
  return (
    <div className="journey-layout" ref={layout}>
      <Button variant="ghost" onClick={() => setPath(null)}>
        <ArrowLeft /> Escolher outro caminho
      </Button>
      <p className="eyebrow journey-eyebrow">{heading?.title}</p>
      {path === 0 && (
        <>
          {step < 2 ? (
            <>
              <p className="journey-progress">{step + 1} de 2</p>
              <div className="bubble journey-example">
                <small>Exemplo fictício</small>“Você consegue me mandar um Pix hoje? Preciso
                resolver isso rápido. Prefiro que fique entre nós.”
              </div>
              <h1 id="journey-question" tabIndex={-1}>
                {step === 0
                  ? "O que nessa mensagem merece atenção?"
                  : "O que você faria nessa conversa?"}
              </h1>
              <Choices
                value={answers[step]}
                onChange={(n) =>
                  setAnswers((a) => {
                    const b = [...a];
                    b[step] = n;
                    return b;
                  })
                }
                options={
                  step === 0
                    ? [
                        "A pressa para enviar dinheiro e o pedido de segredo.",
                        "O fato de a pessoa ter pedido ajuda.",
                        "Ainda estou em dúvida.",
                      ]
                    : [
                        "“Vou pensar com calma e conferir antes de decidir.”",
                        "“Vou enviar agora para resolver logo.”",
                        "Prefiro pausar a conversa por enquanto.",
                      ]
                }
              />
              {answers[step] !== undefined && (
                <p className="journey-feedback" role="status">
                  {step === 0
                    ? answers[0] === 0
                      ? "Você percebeu dois sinais importantes. A pressa dificulta a decisão, e o segredo pode afastar alguém que ajudaria você a avaliar o pedido."
                      : "Pedir ajuda pode acontecer. Neste exemplo, vale prestar atenção à combinação de dinheiro, pressa e segredo."
                    : practiceFeedback[answers[1] ?? 0]}
                </p>
              )}
              <Button disabled={answers[step] === undefined} onClick={() => setStep((s) => s + 1)}>
                Continuar <ArrowRight />
              </Button>
            </>
          ) : (
            <>
              <h1 tabIndex={-1}>Meu checklist de proteção</h1>
              <p>
                Antes de enviar dinheiro ou compartilhar algo pessoal, você pode fazer estas três
                checagens.
              </p>
              <div className="journey-choices">
                {protectionChecks.map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      checked={checked.includes(item)}
                      onChange={(e) =>
                        setChecked((v) =>
                          e.target.checked ? [...v, item] : v.filter((x) => x !== item),
                        )
                      }
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              <div className="form-actions">
                <Button onClick={() => start(0)}>Praticar de novo</Button>
                <Button variant="outline" asChild>
                  <Link {...homeLink}>Voltar ao início</Link>
                </Button>
              </div>
            </>
          )}
        </>
      )}
      {path === 1 && (
        <>
          {step < 3 ? (
            <>
              <p className="journey-progress">{step + 1} de 3</p>
              <h1 id="journey-question" tabIndex={-1}>
                {doubtQuestions[step]?.title}
              </h1>
              <Choices
                options={doubtQuestions[step]?.options ?? []}
                value={answers[step]}
                onChange={(n) =>
                  setAnswers((a) => {
                    const b = [...a];
                    b[step] = n;
                    return b;
                  })
                }
              />
              <div className="form-actions">
                <Button
                  disabled={answers[step] === undefined}
                  onClick={() => setStep((s) => s + 1)}
                >
                  Continuar <ArrowRight />
                </Button>
              </div>
            </>
          ) : (
            <>
              <h1 tabIndex={-1}>O que você pode fazer agora</h1>
              <p className="journey-feedback">{guidance.main}</p>
              <p>{guidance.extra}</p>
              <blockquote className="bubble journey-example">
                Vou pensar com calma antes de decidir.
              </blockquote>
              <Button
                variant="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText("Vou pensar com calma antes de decidir.");
                    setCopied(true);
                    setError("");
                  } catch {
                    setError("Não foi possível copiar. Selecione a mensagem e copie manualmente.");
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
                {copied ? "Mensagem copiada" : "Copiar resposta"}
              </Button>
              {copied && (
                <p className="status-message" role="status">
                  Mensagem copiada
                </p>
              )}
              {error && <p role="alert">{error}</p>}
              <div className="form-actions">
                {next && (
                  <Button
                    onClick={() => {
                      start(2);
                      setIncidents(next === "link" ? [4] : []);
                    }}
                  >
                    {next === "link" ? "Ver como me proteger" : "Ver meus próximos passos"}
                    <ArrowRight />
                  </Button>
                )}
                <Button variant="outline" asChild>
                  <Link {...homeLink}>Voltar ao início</Link>
                </Button>
              </div>
            </>
          )}
        </>
      )}
      {path === 2 && (
        <>
          <p className="journey-progress">
            {Math.min(step + 1, helpQuestionCount(incidents))} de {helpQuestionCount(incidents)}
          </p>
          {step === 0 ? (
            <>
              <h1 tabIndex={-1}>O que aconteceu?</h1>
              <div className="journey-feedback safety-notice">
                <AlertTriangle aria-hidden="true" />
                <p>
                  Em perigo físico imediato?{" "}
                  <a className="underline" href="tel:190">
                    Ligue 190.
                  </a>
                </p>
              </div>
              <Button asChild variant="link">
                <Link {...helpLink}>Abrir central de ajuda</Link>
              </Button>
              <p>Você pode marcar mais de uma opção.</p>
              <div className="journey-choices">
                {incidentOptions.map((label, i) => (
                  <label key={label} className={incidents.includes(i) ? "selected" : ""}>
                    <input
                      type="checkbox"
                      checked={incidents.includes(i)}
                      onChange={() => {
                        setIncidents((v) => toggleIncident(v, i));
                        setChecked([]);
                      }}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              <Button disabled={!incidents.length} onClick={() => setStep(1)}>
                Continuar <ArrowRight />
              </Button>
            </>
          ) : step === 1 && incidents.includes(0) ? (
            <>
              <h1 id="journey-question" tabIndex={-1}>
                Como você pagou?
              </h1>
              <Choices
                options={["Pix", "Outro meio de pagamento", "Não sei"]}
                value={payment}
                onChange={(n) => {
                  setPayment(n);
                  setChecked([]);
                }}
              />
              <Button disabled={payment === undefined} onClick={() => setStep(2)}>
                Continuar <ArrowRight />
              </Button>
            </>
          ) : step < helpQuestionCount(incidents) ? (
            <>
              <h1 id="journey-question" tabIndex={-1}>
                A pessoa está pressionando ou ameaçando você agora?
              </h1>
              <Choices
                options={[
                  "Está fazendo ameaças.",
                  "Está insistindo.",
                  "A conversa parou.",
                  "Prefiro não responder.",
                ]}
                value={threat}
                onChange={setThreat}
              />
              <Button
                disabled={threat === undefined}
                onClick={() => setStep(helpQuestionCount(incidents))}
              >
                Continuar <ArrowRight />
              </Button>
            </>
          ) : (
            <>
              <h1 tabIndex={-1}>Seu plano de proteção</h1>
              <p>Vamos por partes. Comece pelo passo mais urgente para a sua situação.</p>
              {safetyNotice(threat) && (
                <div className="journey-feedback safety-notice" role="status">
                  <AlertTriangle />
                  <p>{safetyNotice(threat)}</p>
                </div>
              )}
              <div className="journey-choices">
                {protectionPlan(incidents, payment).map((item) => (
                  <label key={item.title} className="plan-item">
                    <input
                      type="checkbox"
                      checked={checked.includes(item.title)}
                      onChange={(e) =>
                        setChecked((v) =>
                          e.target.checked ? [...v, item.title] : v.filter((x) => x !== item.title),
                        )
                      }
                    />
                    <span>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </span>
                  </label>
                ))}
              </div>
              <h2>Guarde os registros, se for seguro</h2>
              <div className="journey-choices">
                {evidenceChecks.map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      checked={checked.includes(item)}
                      onChange={(e) =>
                        setChecked((value) =>
                          e.target.checked
                            ? [...value, item]
                            : value.filter((mark) => mark !== item),
                        )
                      }
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              <div className="form-actions">
                <Button asChild>
                  <Link {...helpLink}>
                    Abrir central de ajuda <CircleHelp />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link {...homeLink}>Voltar ao início</Link>
                </Button>
              </div>
            </>
          )}
        </>
      )}
      <div className="form-actions journey-navigation">
        {step > 0 && (
          <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft /> Voltar
          </Button>
        )}
        <Button variant="link" asChild>
          <Link {...homeLink}>Sair da jornada</Link>
        </Button>
      </div>
    </div>
  );
}
