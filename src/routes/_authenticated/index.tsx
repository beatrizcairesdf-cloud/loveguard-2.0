import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/features/loveguard/home";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/")({
  head: () =>
    pageMeta(
      "Início — Conexões mais seguras",
      "Escolhas conscientes, educação e ferramentas de cuidado para relacionamentos digitais.",
    ),
  component: Home,
});
