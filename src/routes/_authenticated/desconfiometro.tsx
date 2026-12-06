import { createFileRoute } from "@tanstack/react-router";
import { Analyzer } from "@/features/loveguard/tools";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/desconfiometro")({
  head: () =>
    pageMeta(
      "Desconfiômetro",
      "Revise conversas com consentimento e observe indicadores educativos de risco.",
    ),
  component: Analyzer,
});
