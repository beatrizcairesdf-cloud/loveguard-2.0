import { Link, useLocation } from "@tanstack/react-router";
import {
  Shield,
  House,
  MessagesSquare,
  CircleHelp,
  MessageCircleWarning,
  ScanFace,
  LockKeyhole,
  UserRound,
  ArrowUpRight,
  X,
  ChevronRight,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { Analysis } from "./safety";
import { useSessionUser } from "./session";
import { appLink, demoScreenForPath, type DemoScreen } from "./demo-navigation";
import { AccessibilitySettings, ThemeToggle } from "./theme";
export const navItems = [
  { to: "/", label: "Início", icon: House },
  { to: "/simulador", label: "Simulador", icon: MessagesSquare },
  { to: "/desconfiometro", label: "Desconfiômetro", icon: MessageCircleWarning },
  { to: "/verificacao", label: "Verificação de Perfis", icon: ScanFace },
  { to: "/privacidade", label: "Proteção de Privacidade", icon: LockKeyhole },
  { to: "/ajuda", label: "Central de Ajuda", icon: CircleHelp },
  { to: "/perfil", label: "Meu Perfil", icon: UserRound },
] as const;

export function Logo() {
  return (
    <img className="brand" src="/loveguard-logo.png" alt="LoveGuard" width={1584} height={993} />
  );
}
export function Shell({ children, demoScreen }: { children: ReactNode; demoScreen?: DemoScreen }) {
  const location = useLocation();
  const user = useSessionUser();
  const [menu, setMenu] = useState(false);
  const main = useRef<HTMLElement>(null);
  const page = demoScreen ?? location.pathname;
  const previousPage = useRef(page);

  useEffect(() => {
    if (previousPage.current !== page) {
      previousPage.current = page;
      main.current?.focus({ preventScroll: true });
    }
  }, [page]);
  if (
    !demoScreen &&
    (location.pathname === "/entrar" || location.pathname === "/reset-password" || !user)
  )
    return <>{children}</>;
  const demo = Boolean(demoScreen);
  const sidebarItems = navItems.map((item) => ({
    ...item,
    target: appLink(item.to, demo),
    active: demoScreen ? demoScreenForPath[item.to] === demoScreen : item.to === location.pathname,
  }));
  const activeLabel =
    sidebarItems.find((item) => item.active)?.label ??
    (demoScreen === "jornada" || location.pathname === "/jornada" ? "Jornada guiada" : "Histórico");
  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <aside className={`sidebar ${menu ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <Link {...appLink("/", demo)} className="brand-link" onClick={() => setMenu(false)}>
            <Logo />
          </Link>
        </div>
        <Button
          className="menu-close"
          variant="ghost"
          size="icon"
          aria-label="Fechar menu"
          onClick={() => setMenu(false)}
        >
          <X />
        </Button>
        <div className="nav-caption">SEU ESPAÇO SEGURO</div>
        <nav className="side-nav" aria-label="Menu principal">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              {...item.target}
              activeProps={{ className: "" }}
              className={`nav-link ${item.active ? "active" : ""}`}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              <item.icon />
              <span>{item.label}</span>
              {item.active && <ChevronRight className="nav-arrow" />}
            </Link>
          ))}
        </nav>
      </aside>
      {menu && <div className="menu-backdrop" onClick={() => setMenu(false)} />}
      <div className="app-body">
        <header className="topbar">
          <Link {...appLink("/", demo)} className="mobile-brand" aria-label="LoveGuard — início">
            <span className="brand-symbol" aria-hidden="true" />
          </Link>
          <div className="breadcrumbs" aria-hidden="true">
            <span>LoveGuard</span>
            <ChevronRight />
            <strong>{activeLabel}</strong>
          </div>
          <div className="top-actions">
            <span className="demo-badge">
              <span />
              {demoScreen ? "Demonstração" : "Ferramentas simuladas"}
            </span>
            <Link
              {...appLink("/ajuda", demo)}
              className="header-help"
              aria-label="Central de Ajuda"
            >
              <CircleHelp aria-hidden="true" />
            </Link>
            <ThemeToggle />
            <AccessibilitySettings />
            {demoScreen ? (
              <Button variant="outline" className="demo-sign-in" asChild>
                <Link to="/entrar" search={{}}>
                  <span>
                    Entrar<span className="demo-sign-in-detail"> na minha conta</span>
                  </span>
                </Link>
              </Button>
            ) : (
              <Link to="/perfil" className="user-avatar" aria-label="Meu Perfil">
                <UserRound />
              </Link>
            )}
          </div>
        </header>
        <main id="conteudo-principal" className="main-content" ref={main} tabIndex={-1}>
          {children}
        </main>
        <footer className="page-footer">
          <span>
            <Shield /> Cuidado, informação e escolhas conscientes.
          </span>
        </footer>
      </div>
      <nav className="mobile-nav" aria-label="Menu principal">
        {sidebarItems
          .filter((item) => item.to !== "/privacidade" && item.to !== "/desconfiometro")
          .map((item) => {
            const Icon = item.to === "/desconfiometro" ? Shield : item.icon;
            const label = {
              "/": "Início",
              "/simulador": "Simulador",
              "/desconfiometro": "Analisar",
              "/verificacao": "Perfis",
              "/ajuda": "Ajuda",
              "/perfil": "Perfil",
            }[item.to];
            return (
              <Link
                key={item.to}
                {...item.target}
                className={item.active ? "active" : ""}
                aria-current={item.active ? "page" : undefined}
              >
                <Icon />
                <span>{label}</span>
              </Link>
            );
          })}
      </nav>
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  focusable,
}: {
  eyebrow: string;
  title: string;
  description: string;
  focusable?: boolean;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1 tabIndex={focusable ? -1 : undefined}>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
export function DemoNote({ children }: { children?: ReactNode }) {
  return (
    <div className="demo-note">
      <Shield size={18} />
      <p>
        {children ??
          "Demonstração simulada, sem inteligência artificial. Os indicadores não são prova de fraude e podem não identificar todos os riscos."}
      </p>
    </div>
  );
}
export const riskLabels = {
  green: "Nenhum sinal relevante identificado",
  yellow: "Alguns sinais merecem atenção",
  red: "Sinais de risco elevado",
  inconclusive: "Análise inconclusiva",
};
export function Result({ result }: { result: Analysis }) {
  return (
    <section className={`result result-${result.level}`} aria-live="polite">
      <span className="eyebrow">INDICADORES · DEMONSTRAÇÃO</span>
      <h2>{riskLabels[result.level]}</h2>
      <p>
        {result.level === "green"
          ? "Isso não garante segurança. Continue respeitando seus limites e protegendo seus dados."
          : result.level === "inconclusive"
            ? "Não há conteúdo suficiente para uma avaliação. Cole mais contexto em texto para tentar novamente."
            : "Observe o contexto com calma. Esses indicadores não verificam a identidade de uma pessoa."}
      </p>
      {result.findings.map((f, i) => (
        <div className="finding" key={i}>
          <strong>{f.label}</strong>
          <blockquote>“{f.excerpt}”</blockquote>
          <p>{f.advice}</p>
        </div>
      ))}
      <p className="result-foot">
        Histórias contraditórias exigem contexto adicional; esta demonstração não consegue
        verificá-las.
      </p>
    </section>
  );
}
export function ToolLink({
  to,
  icon: Icon,
  title,
  children,
  tone = "plum",
  demo = false,
}: {
  to: "/simulador" | "/desconfiometro" | "/verificacao";
  icon: typeof Shield;
  title: string;
  children: ReactNode;
  tone?: string;
  demo?: boolean;
}) {
  return (
    <Link {...appLink(to, demo)} className={`quick-card tone-${tone}`}>
      <span className="tool-icon">
        <Icon />
      </span>
      <ArrowUpRight className="card-arrow" />
      <h3>{title}</h3>
      <p>{children}</p>
      <span className="card-cta">
        Começar <ChevronRight size={14} />
      </span>
    </Link>
  );
}
