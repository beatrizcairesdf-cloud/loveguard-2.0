import { createFileRoute } from "@tanstack/react-router";
import { SavedHistory } from "@/features/loveguard/tools";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/historico")({
  head: () =>
    pageMeta(
      "Histórico de análises",
      "Consulte e exclua indicadores que você escolheu salvar nesta sessão.",
    ),
  component: SavedHistory,
});
