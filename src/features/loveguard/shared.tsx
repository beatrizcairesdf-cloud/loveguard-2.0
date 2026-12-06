import { Link, useLocation } from "@tanstack/react-router";
import {
  Heart,
  Shield,
  House,
  MessagesSquare,
  LifeBuoy,
  MessageCircleWarning,
  LockKeyhole,
  UserRound,
  ArrowUpRight,
  X,
  ChevronRight,
  Sprout,
  ScanFace,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { Analysis } from "./safety";
import { useSessionUser } from "./session";
export const navItems = [
  { to: "/", label: "Início", icon: House },
  { to: "/simulador", label: "Simulador", icon: MessagesSquare },
  { to: "/desconfiometro", label: "Desconfiômetro", icon: MessageCircleWarning },
  { to: "/privacidade", label: "Proteção de Privacidade", icon: LockKeyhole },
  { to: "/verificacao", label: "Verificação de Perfis", icon: ScanFace },
  { to: "/ajuda", label: "Central de Ajuda", icon: LifeBuoy },
  { to: "/perfil", label: "Meu Perfil", icon: UserRound },
] as const;

// Páginas que continuam acessíveis por outros caminhos, mas não têm item de menu.
const extraLabels: Record<string, string> = { "/verificacao": "Verificação de Perfis" };
export function Logo() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Shield />
        <Heart />
      </span>
      <span>
        LOVE<span className="brand-light">GUARD</span>
        <small>Conecte-se com confiança.</small>
      </span>
    </span>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const user = useSessionUser();
  const [menu, setMenu] = useState(false);
  if (location.pathname === "/entrar" || location.pathname === "/reset-password" || !user)
    return <>{children}</>;
  const activeLabel =
    navItems.find((n) => n.to === location.pathname)?.label ??
    extraLabels[location.pathname] ??
    (location.pathname === "/jornada" ? "Jornada guiada" : "Histórico");
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menu ? "is-open" : ""}`}>
        <Link to="/" className="brand-link" onClick={() => setMenu(false)}>
          <Logo />
        </Link>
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
        <nav className="side-nav">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "" }}
              className={`nav-link ${location.pathname === item.to ? "active" : ""}`}
              onClick={() => setMenu(false)}
            >
              <item.icon />
              <span>{item.label}</span>
              {location.pathname === item.to && <ChevronRight className="nav-arrow" />}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-quote">
            <Sprout />
            <p>
              O melhor cuidado começa
              <br />
              com você.
            </p>
            <small>Seu ritmo. Suas escolhas.</small>
          </div>
          <span className="privacy-foot">
            <LockKeyhole /> Sua privacidade vem primeiro
          </span>
        </div>
      </aside>
      {menu && <div className="menu-backdrop" onClick={() => setMenu(false)} />}
      <div className="app-body">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>LoveGuard</span>
            <ChevronRight />
            <strong>{activeLabel}</strong>
          </div>
          <div className="top-actions">
            <span className="demo-badge">
              <span />
              Ferramentas simuladas
            </span>
            <Link to="/ajuda" className="header-help" aria-label="Central de Ajuda">
              <LifeBuoy />
            </Link>
            <Link to="/perfil" className="user-avatar" aria-label="Meu Perfil">
              <UserRound />
            </Link>
          </div>
        </header>
        <main className="main-content">{children}</main>
        <footer className="page-footer">
          <span>
            <Shield /> Cuidado, informação e escolhas conscientes.
          </span>
          <span>LoveGuard © 2026</span>
        </footer>
      </div>
      <nav className="mobile-nav">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          <House />
          <span>Início</span>
        </Link>
        <Link to="/simulador" className={location.pathname === "/simulador" ? "active" : ""}>
          <MessagesSquare />
          <span>Simulador</span>
        </Link>
        <Link
          to="/desconfiometro"
          className={location.pathname === "/desconfiometro" ? "active" : ""}
        >
          <Shield />
          <span>Analisar</span>
        </Link>
        <Link to="/ajuda" className={location.pathname === "/ajuda" ? "active" : ""}>
          <LifeBuoy />
          <span>Ajuda</span>
        </Link>
        <Link to="/perfil" className={location.pathname === "/perfil" ? "active" : ""}>
          <UserRound />
          <span>Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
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
}: {
  to: "/simulador" | "/desconfiometro" | "/verificacao";
  icon: typeof Shield;
  title: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <Link to={to} className={`quick-card tone-${tone}`}>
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
