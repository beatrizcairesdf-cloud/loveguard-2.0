import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/features/loveguard/account";
import { Demo } from "@/features/loveguard/demo";
import { getDemoScreen, type DemoScreen } from "@/features/loveguard/demo-navigation";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/entrar")({
  validateSearch: (search: Record<string, unknown>): { demonstracao?: DemoScreen } => {
    const screen = getDemoScreen(search["demonstracao"]);
    return screen ? { demonstracao: screen } : {};
  },
  head: () =>
    pageMeta("Entrar", "Entre ou crie sua conta LoveGuard com e-mail ou Google, no seu ritmo."),
  component: LoginPage,
});

function LoginPage() {
  const { demonstracao } = Route.useSearch();
  return demonstracao ? <Demo screen={demonstracao} /> : <Login />;
}
