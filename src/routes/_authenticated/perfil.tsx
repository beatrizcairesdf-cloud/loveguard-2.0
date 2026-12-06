import { createFileRoute } from "@tanstack/react-router";
import { Profile } from "@/features/loveguard/account";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/perfil")({
  head: () =>
    pageMeta("Meu Perfil", "Gerencie suas escolhas e seu histórico temporário com privacidade."),
  component: Profile,
});
