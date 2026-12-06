import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Logo } from "@/features/loveguard/shared";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/reset-password")({
  head: () => pageMeta("Redefinir senha", "Defina uma nova senha para sua conta LoveGuard."),
  component: ResetPassword,
});
function ResetPassword() {
  const [valid, setValid] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    if (recovery) void supabase.auth.getUser().then(({ data }) => setValid(Boolean(data.user)));
  }, []);
  return (
    <div className="login-page">
      <Logo />
      <form
        className="login-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!valid) return;
          if (password !== confirmation) {
            setMessage("As senhas precisam ser iguais.");
            return;
          }
          setBusy(true);
          const { error } = await supabase.auth.updateUser({ password });
          setBusy(false);
          setMessage(
            error
              ? "Não foi possível atualizar a senha. Solicite um novo link."
              : "Senha atualizada. Você pode acessar sua conta.",
          );
        }}
      >
        <h1>Defina sua nova senha</h1>
        {valid ? (
          <>
            <label htmlFor="new-password" className="field-label">
              Nova senha
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label htmlFor="confirm-password" className="field-label">
              Confirme a senha
            </label>
            <input
              id="confirm-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
            />
            <Button type="submit" className="login-submit" disabled={busy}>
              Salvar nova senha
            </Button>
          </>
        ) : (
          <p>
            Abra o link de recuperação enviado ao seu e-mail. Se ele expirou, solicite outro na tela
            de entrada.
          </p>
        )}
        {message && <p role="status">{message}</p>}
        <Button variant="link" asChild>
          <Link to="/entrar">Voltar para entrar</Link>
        </Button>
      </form>
    </div>
  );
}
