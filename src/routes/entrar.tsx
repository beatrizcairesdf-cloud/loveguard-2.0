import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/features/loveguard/account";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/entrar")({
  head: () =>
    pageMeta(
      "Entrar",
      "Explore a demonstração LoveGuard sem conta e com sua privacidade protegida.",
    ),
  component: Login,
});
