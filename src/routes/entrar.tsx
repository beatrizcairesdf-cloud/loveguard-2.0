import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/features/loveguard/account";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/entrar")({
  head: () =>
    pageMeta("Entrar", "Entre ou crie sua conta LoveGuard com e-mail ou Google, no seu ritmo."),
  component: Login,
});
