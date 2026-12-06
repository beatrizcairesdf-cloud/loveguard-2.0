import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/auth")({
  beforeLoad: () => {
    throw redirect({ to: "/entrar" });
  },
  head: () => pageMeta("Acesso à conta", "Entre na sua conta LoveGuard."),
});
