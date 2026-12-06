import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, ArrowRight, UserRound, History, Trash2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Logo, DemoNote, PageHeading } from "./shared";
import { useGuard } from "./context";
import { useSessionUser } from "./session";
import { demoLink } from "./demo-navigation";
import { AccessibilitySettings, ThemeToggle } from "./theme";

export function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <main className="login-page">
      <div className="login-brand">
        <Logo />
        <span className="login-mobile-brand" role="img" aria-label="LoveGuard">
          <span className="brand-symbol" aria-hidden="true" />
        </span>
        <div className="login-preferences">
          <ThemeToggle />
          <AccessibilitySettings />
        </div>
      </div>
      <img
        className="login-illustration"
        src="/loveguard-login.jpg"
        alt=""
        width={1122}
        height={1402}
      />
      {children}
    </main>
  );
}

export function Login() {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousMode = useRef(mode);
  const user = useSessionUser();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) void navigate({ to: "/", search: {}, replace: true });
  }, [user, navigate]);
  useEffect(() => {
    if (previousMode.current !== mode) {
      previousMode.current = mode;
      heading.current?.focus();
    }
  }, [mode]);
  async function submit() {
    setBusy(true);
    setMessage("");
    try {
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        setMessage(
          error
            ? "Não foi possível enviar o e-mail. Tente novamente."
            : "Se houver uma conta com esse e-mail, você receberá um link para redefinir a senha.",
        );
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/entrar`,
            data: { full_name: name },
          },
        });
        if (error)
          setMessage("Não foi possível criar sua conta. Confira os dados e tente novamente.");
        else if (!data.session) {
          setPassword("");
          setMessage("Confira seu e-mail para confirmar o cadastro. Depois, entre na sua conta.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error)
          setMessage(
            "Não foi possível entrar. Confira seu e-mail e senha e confirme seu cadastro.",
          );
      }
    } catch {
      setMessage("Não foi possível conectar. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <LoginLayout>
      <form
        className="login-form"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <h1 ref={heading} tabIndex={-1}>
          {mode === "login"
            ? "Que bom ter você aqui."
            : mode === "signup"
              ? "Um espaço de cuidado para você."
              : "Recupere seu acesso."}
        </h1>
        <p>
          {mode === "reset"
            ? "Informe seu e-mail para receber o link de recuperação."
            : "Conecte-se com confiança. No seu ritmo."}
        </p>
        {mode === "signup" && (
          <>
            <label className="field-label" htmlFor="name">
              Como você quer ser chamada?
            </label>
            <input
              id="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </>
        )}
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
            <div className="login-password-label">
              <label className="field-label" htmlFor="password">
                Senha
              </label>
              {mode === "login" && (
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
              )}
            </div>
            <div className="password-field">
              <input
                id="password"
                type={show ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signup" ? "Pelo menos 6 caracteres" : "Digite sua senha"}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                aria-describedby={mode === "signup" ? "password-requirements" : undefined}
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
            {mode === "signup" && (
              <p id="password-requirements" className="field-hint">
                Use pelo menos 6 caracteres.
              </p>
            )}
          </>
        )}
        <Button type="submit" disabled={busy} className="login-submit">
          {busy
            ? "Aguarde…"
            : mode === "login"
              ? "Entrar"
              : mode === "signup"
                ? "Criar conta"
                : "Enviar link de recuperação"}
          <ArrowRight />
        </Button>
        <p className="status-message" role="status">
          {message}
        </p>
        {mode !== "reset" && (
          <>
            <div className="login-divider">ou</div>
            <Button
              type="button"
              variant="outline"
              className="google-signin"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setMessage("");
                try {
                  const result = await lovable.auth.signInWithOAuth("google", {
                    redirect_uri: `${window.location.origin}/entrar`,
                  });
                  if (result.error)
                    setMessage("Não foi possível entrar com o Google. Tente novamente.");
                } catch {
                  setMessage("Não foi possível conectar ao Google. Tente novamente.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continuar com Google
            </Button>
          </>
        )}
        {mode === "login" && (
          <Button variant="outline" className="login-demo" asChild>
            <Link {...demoLink("jornada")}>Testar demonstração sem cadastro</Link>
          </Button>
        )}
        <div className="login-links">
          {mode === "login" ? (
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
      </form>
    </LoginLayout>
  );
}
export function Profile() {
  const { records, clear } = useGuard();
  const user = useSessionUser();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [displayName, setDisplayName] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  useEffect(() => {
    if (user)
      void supabase
        .from("profiles")
        .select("display_name")
        .eq("id", user.id)
        .single()
        .then(({ data }) => {
          if (data) setDisplayName(data.display_name);
        });
  }, [user]);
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
          <h2>{displayName || "Sua conta"}</h2>
          <p>{user?.email}</p>
        </div>
      </div>
      <DemoNote>
        Sua conta é real. As ferramentas continuam simuladas e os indicadores de análises ficam
        apenas nesta sessão, sem sincronização.
      </DemoNote>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!user) return;
          const { error } = await supabase
            .from("profiles")
            .update({ display_name: displayName })
            .eq("id", user.id);
          setProfileMessage(
            error ? "Não foi possível salvar. Tente novamente." : "Perfil atualizado.",
          );
        }}
      >
        <label className="field-label" htmlFor="profile-name">
          Nome
        </label>
        <input
          id="profile-name"
          maxLength={80}
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <Button type="submit" className="mt-3">
          Salvar perfil
        </Button>
        {profileMessage && (
          <p role="status" className="status-message">
            {profileMessage}
          </p>
        )}
      </form>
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
        <Button
          variant="outline"
          onClick={async () => {
            await queryClient.cancelQueries();
            queryClient.clear();
            clear();
            await supabase.auth.signOut();
            await navigate({ to: "/entrar", replace: true });
          }}
        >
          <LogOut /> Sair da conta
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
