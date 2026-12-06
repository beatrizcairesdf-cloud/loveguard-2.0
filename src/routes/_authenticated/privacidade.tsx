import { createFileRoute } from "@tanstack/react-router";
import { Privacy } from "@/features/loveguard/tools";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/privacidade")({
  head: () =>
    pageMeta(
      "Proteção de Privacidade",
      "Revise informações sensíveis antes de compartilhar suas mensagens.",
    ),
  component: Privacy,
});
