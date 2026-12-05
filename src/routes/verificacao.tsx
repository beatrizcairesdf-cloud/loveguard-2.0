import { createFileRoute } from "@tanstack/react-router";
import { Profiles } from "@/features/loveguard/tools";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/verificacao")({
  head: () =>
    pageMeta(
      "Verificação de Perfis",
      "Reflita sobre comportamentos e indicadores de risco com um checklist educativo.",
    ),
  component: Profiles,
});
