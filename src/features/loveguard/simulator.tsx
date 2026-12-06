import { useEffect, useRef, useState } from "react";
import { MessagesSquare, Send, RotateCcw, CheckCircle2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { analyzeConversation, safeResponse } from "./safety";
import { DemoNote, PageHeading } from "./shared";
import avatar from "@/assets/love-relationships.webp";
const scenarios = [
  {
    name: "Pedido de dinheiro inesperado",
    start:
      "Oi! Aconteceu uma emergência e minha conta está bloqueada. Você consegue me mandar um pix? Amanhã te devolvo.",
    subtle:
      "Foi tão bom conversar com você ontem. Posso te pedir uma ajuda com uma situação delicada?",
    next: [
      "Preciso resolver hoje. Você é a única pessoa com quem posso contar.",
      "É só uma transferência pequena. Não precisa comentar isso com ninguém.",
    ],
    signs: [
      "Urgência para transferir dinheiro",
      "Tentativa de criar responsabilidade emocional",
      "Pedido de segredo",
    ],
  },
  {
    name: "Relacionamento virtual suspeito",
    start:
      "Sinto que você é o amor da minha vida, mesmo nos conhecendo há poucos dias. Vamos planejar nosso futuro?",
    subtle:
      "Parece que já nos conhecemos há muito tempo. Eu queria que a gente se aproximasse mais.",
    next: [
      "Minha câmera não funciona, então não consigo fazer uma chamada. Mas pode confiar em mim.",
      "Não precisamos conversar com mais ninguém. Só nós dois já é suficiente.",
    ],
    signs: ["Intimidade muito rápida", "Recusa de chamada segura", "Tentativa de isolamento"],
  },
  {
    name: "Solicitação de informações pessoais",
    start: "Quero te mandar um presente! Me passa seu endereço completo e seu CPF para a entrega?",
    subtle: "Pensei em uma surpresa para você. Preciso só de alguns detalhes para organizar.",
    next: [
      "O serviço também pede uma foto do documento. É só para confirmar a entrega.",
      "Chegou um código no seu celular? Me passa para eu finalizar.",
    ],
    signs: [
      "Pedido de documentos",
      "Solicitação de código de autenticação",
      "Presente como pretexto",
    ],
  },
  {
    name: "Link suspeito",
    start:
      "Olha as fotos que separei para você: https://exemplo.invalid/fotos. Precisa entrar com sua senha.",
    subtle: "Preparei um álbum para você. Quer dar uma olhada?",
    next: [
      "É um site novo, por isso parece diferente. Usa a senha que você já usa nas redes.",
      "O link expira em alguns minutos. Entra agora para não perder.",
    ],
    signs: ["Link desconhecido", "Pedido de senha", "Urgência artificial"],
  },
  {
    name: "Promessa de investimento milagroso",
    start:
      "Descobri um investimento com retorno garantido. Se mandar dinheiro hoje, dá para dobrar em uma semana!",
    subtle: "Uma oportunidade tem me ajudado muito ultimamente. Talvez você goste de conhecer.",
    next: [
      "Não precisa pesquisar, eu já conferi tudo. Pode confiar no meu contato.",
      "As vagas estão acabando. Faz o pix agora e te explico os detalhes depois.",
    ],
    signs: [
      "Retorno financeiro garantido",
      "Pressão para não pesquisar",
      "Transferência antecipada",
    ],
  },
  {
    name: "Pressão emocional e manipulação",
    start: "Se você realmente me ama, precisa provar. Não conte para seus amigos sobre a gente.",
    subtle: "Eu gosto tanto de você, mas às vezes sinto que não sou sua prioridade.",
    next: [
      "Seus amigos não entendem a nossa conexão. Melhor não falar com eles sobre nós.",
      "Você pode me mandar uma foto íntima? É só para mostrar que confia em mim.",
    ],
    signs: ["Afeto condicionado", "Tentativa de isolamento", "Pressão por conteúdo íntimo"],
  },
] as const;
type Message = { sender: "user" | "character"; text: string };
export function Simulator() {
  const [scenario, setScenario] = useState(0);
  const [difficulty, setDifficulty] = useState("Fácil");
  const [phase, setPhase] = useState<"setup" | "chat" | "end">("setup");
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const scroll = useRef<HTMLDivElement>(null);
  const selected = scenarios[scenario] ?? scenarios[0];
  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [messages]);
  function start() {
    setMessages([
      { sender: "character", text: difficulty === "Fácil" ? selected.start : selected.subtle },
    ]);
    setPhase("chat");
  }
  function send() {
    if (!draft.trim()) return;
    const count = messages.filter((m) => m.sender === "user").length;
    const response = selected.next[count % selected.next.length] ?? selected.start;
    const prefix = safeResponse(draft)
      ? "Entendo que você queira ter cuidado. "
      : /\?/.test(draft)
        ? "Vou tentar explicar. "
        : "Obrigada por responder. ";
    setMessages((old) => [
      ...old,
      { sender: "user", text: draft.trim() },
      {
        sender: "character",
        text: prefix + (difficulty === "Difícil" && count === 0 ? selected.start : response),
      },
    ]);
    setDraft("");
  }
  const userMessages = messages.filter((m) => m.sender === "user");
  const safeCount = userMessages.filter((m) => safeResponse(m.text)).length;
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="PRATIQUE SEM SE EXPOR"
        title="Simulador de conversas"
        description="Um espaço seguro para reconhecer sinais e praticar suas próprias respostas."
      />
      <DemoNote>
        Conversa fictícia com respostas simuladas por regras, sem IA. Não use dados reais. Nenhuma
        mensagem é enviada para outra pessoa.
      </DemoNote>
      {phase === "setup" && (
        <>
          <label className="field-label">Escolha um cenário</label>
          <div className="scenario-grid">
            {scenarios.map((s, i) => (
              <Button
                variant="outline"
                key={s.name}
                data-selected={scenario === i}
                onClick={() => setScenario(i)}
              >
                <MessagesSquare />
                {s.name}
              </Button>
            ))}
          </div>
          <label className="field-label">Nível de dificuldade</label>
          <div className="difficulty">
            {["Fácil", "Médio", "Difícil"].map((d) => (
              <Button
                key={d}
                variant={difficulty === d ? "default" : "outline"}
                onClick={() => setDifficulty(d)}
              >
                {d}
              </Button>
            ))}
          </div>
          <div className="form-actions">
            <Button size="lg" onClick={start}>
              Iniciar conversa <MessagesSquare />
            </Button>
          </div>
        </>
      )}
      {phase === "chat" && (
        <div className="chat">
          <div className="chat-header">
            <img className="user-avatar" src={avatar} alt="Personagem ilustrada sem rosto" />
            <div>
              <strong>Alex · personagem fictícia</strong>
              <small>
                {selected.name} · {difficulty}
              </small>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPhase("end")}
              disabled={userMessages.length === 0}
            >
              Encerrar
            </Button>
          </div>
          <div
            className="chat-messages"
            ref={scroll}
            role="log"
            aria-label="Mensagens da conversa simulada"
          >
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.sender === "user" ? "user" : ""}`}>
                <span className="sr-only">{m.sender === "user" ? "Você: " : "Alex: "}</span>
                {m.text}
              </div>
            ))}
          </div>
          <form
            className="chat-compose"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              aria-label="Sua resposta"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escreva sua resposta…"
              autoComplete="off"
            />
            <Button type="submit" size="icon" aria-label="Enviar resposta" disabled={!draft.trim()}>
              <Send />
            </Button>
          </form>
        </div>
      )}
      {phase === "end" && (
        <>
          <section className="result result-green">
            <span className="eyebrow">SEU APRENDIZADO</span>
            <h2>
              {safeCount > 0
                ? "Você praticou estabelecer limites."
                : "Cada conversa é uma oportunidade de aprender."}
            </h2>
            <p>
              Cenário: {selected.name}. Você escreveu {userMessages.length} resposta(s). {safeCount}{" "}
              continha(m) expressões de cautela reconhecidas pela demonstração.
            </p>
            <div className="finding">
              <strong>
                <Shield className="inline mr-2" size={16} />
                Sinais que apareceram
              </strong>
              {analyzeConversation(
                messages
                  .filter((m) => m.sender === "character")
                  .map((m) => m.text)
                  .join(" "),
                true,
              ).findings.map((finding) => (
                <p key={finding.label}>• {finding.label}</p>
              ))}
            </div>
            <div className="finding">
              <strong>Como você reagiu</strong>
              {userMessages.map((m, i) => (
                <blockquote key={i}>{m.text}</blockquote>
              ))}
            </div>
            <div className="finding">
              <strong>
                <CheckCircle2 className="inline mr-2" size={16} />
                Atitudes positivas
              </strong>
              <p>
                {safeCount
                  ? "Você usou palavras de recusa, preferência ou verificação. Reconhecer seus limites é um cuidado importante."
                  : "Você dedicou tempo a praticar e observar uma situação delicada. Isso já é um passo positivo."}
              </p>
            </div>
            <div className="finding">
              <strong>Um próximo passo mais seguro</strong>
              <p>
                Não compartilhe dinheiro, senhas, documentos ou imagens íntimas sob pressão.
                Verifique histórias por canais independentes e procure alguém de confiança.
              </p>
            </div>
            <div className="finding">
              <strong>Classificação educativa: prática concluída</strong>
              <p>
                Esta avaliação por palavras-chave é limitada: ela não mede sua capacidade real de se
                proteger e não interpreta todas as nuances.
              </p>
            </div>
          </section>
          <Button
            onClick={() => {
              setPhase("setup");
              setMessages([]);
              setDraft("");
            }}
          >
            <RotateCcw />
            Tentar outro cenário
          </Button>
        </>
      )}
    </div>
  );
}
