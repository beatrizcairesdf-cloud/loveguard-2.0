import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/features/loveguard/journey";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/jornada")({
  validateSearch: (s: Record<string, unknown>): { convite?: boolean } =>
    s["convite"] === true || s["convite"] === "true" ? { convite: true } : {},
  head: () =>
    pageMeta(
      "Jornada guiada",
      "Escolha seu próximo passo de cuidado, proteção e apoio no LoveGuard.",
    ),
  component: JourneyPage,
});
function JourneyPage() {
  const { convite } = Route.useSearch();
  return <Journey key={String(convite)} invitation={convite === true} />;
}
