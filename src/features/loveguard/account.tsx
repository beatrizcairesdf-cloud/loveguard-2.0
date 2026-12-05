import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, ArrowRight, UserRound, History, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, DemoNote, PageHeading } from "./shared";
import { useGuard } from "./context";
export function Login() {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  return (
    <div className="login-page">
      <Logo />
      <form
        className="login-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (mode === "reset") {
            setMessage(
              "Demonstração: nenhum e-mail foi enviado. Você pode acessar o protótipo sem conta.",
            );
            return;
          }
          setPassword("");
          setEmail("");
          void navigate({ to: "/" });
        }}
      >
        <h1>
          {mode === "login"
            ? "Que bom ter você aqui."
            : mode === "signup"
              ? "Um espaço de cuidado para você."
              : "Recupere seu acesso."}
        </h1>
        <p>
          {mode === "reset"
            ? "Informe seu e-mail para demonstrar a recuperação."
            : "Conecte-se com confiança. No seu ritmo."}
        </p>
        <label htmlFor="email" className="field-label">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@exemplo.com"
          autoComplete="email"
        />
        {mode !== "reset" && (
          <>
            <label className="field-label" htmlFor="password">
              Senha
            </label>
            <div className="password-field">
              <input
                id="password"
                type={show ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Pelo menos 6 caracteres"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={show ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </>
        )}
        <DemoNote>
          Protótipo sem contas reais. Use dados fictícios. O formulário não autentica, não cria
          contas e não armazena credenciais.
        </DemoNote>
        <Button type="submit" className="login-submit">
          {mode === "login"
            ? "Entrar na demonstração"
            : mode === "signup"
              ? "Demonstrar cadastro"
              : "Demonstrar recuperação"}
          <ArrowRight />
        </Button>
        {message && (
          <p className="status-message" role="status">
            {message}
          </p>
        )}
        <div className="login-links">
          {mode === "login" ? (
            <>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setMode("reset");
                  setMessage("");
                }}
              >
                Esqueci minha senha
              </Button>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setMode("signup");
                  setMessage("");
                }}
              >
                Ainda não tem uma conta? Cadastre-se
              </Button>
            </>
          ) : (
            <Button
              type="button"
              variant="link"
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
            >
              Voltar para entrar
            </Button>
          )}
        </div>
        <Button className="login-demo" variant="outline" asChild>
          <Link to="/">
            Continuar sem conta <ArrowRight />
          </Link>
        </Button>
      </form>
    </div>
  );
}
export function Profile() {
  const { records, clear } = useGuard();
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="SEU ESPAÇO"
        title="Meu Perfil"
        description="Sua privacidade e suas escolhas vêm primeiro."
      />
      <div className="profile-summary">
        <span className="user-avatar">
          <UserRound />
        </span>
        <div>
          <h2>Visitante</h2>
          <p>Você está explorando o LoveGuard sem conta.</p>
        </div>
      </div>
      <DemoNote>
        Os dados desta demonstração ficam apenas na sessão atual. Não há conta real, sincronização
        ou armazenamento permanente.
      </DemoNote>
      <div className="support-links">
        <Link to="/historico">
          <History />
          <span>
            <strong>Histórico de análises</strong>
            <small>{records.length} análise(s) salva(s) nesta sessão</small>
          </span>
          <ArrowRight />
        </Link>
      </div>
      <div className="form-actions">
        <Button variant="outline" asChild>
          <Link to="/entrar">Acessar tela de entrada</Link>
        </Button>
        <Button variant="outline" disabled={!records.length} onClick={() => setConfirm(true)}>
          <Trash2 />
          Excluir histórico da sessão
        </Button>
      </div>
      {confirm && (
        <div className="demo-note">
          <div>
            <p>
              Excluir todos os indicadores salvos nesta sessão? Essa ação não pode ser desfeita.
            </p>
            <div className="form-actions">
              <Button variant="outline" onClick={() => setConfirm(false)}>
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  clear();
                  setConfirm(false);
                  setDone(true);
                }}
              >
                Confirmar exclusão
              </Button>
            </div>
          </div>
        </div>
      )}
      {done && (
        <p className="status-message" role="status">
          Seu histórico foi excluído.
        </p>
      )}
    </div>
  );
}
