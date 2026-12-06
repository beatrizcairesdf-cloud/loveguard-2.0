import { createFileRoute } from "@tanstack/react-router";
import { Profiles } from "@/features/loveguard/tools";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/verificacao")({
  head: () =>
    pageMeta(
      "Verificação de Perfis",
      "Avalie indicadores públicos de um perfil em uma única tela, com resultados simulados.",
    ),
  component: Profiles,
});
