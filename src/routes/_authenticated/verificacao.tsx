import { createFileRoute } from "@tanstack/react-router";
import { Profiles } from "@/features/loveguard/profiles";
import { pageMeta } from "@/features/loveguard/metadata";

export const Route = createFileRoute("/_authenticated/verificacao")({
  head: () =>
    pageMeta(
      "Verificação de Perfis",
      "Ferramenta educativa com indicadores demonstrativos sobre perfis públicos.",
    ),
  component: Profiles,
});
