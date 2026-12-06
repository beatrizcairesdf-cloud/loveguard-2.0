import { Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { GuardProvider } from "./context";
import { demoLink, type DemoScreen } from "./demo-navigation";
import { Help } from "./help";
import { Home } from "./home";
import { Journey } from "./journey";
import { DemoNote, PageHeading, Shell } from "./shared";
import { Simulator } from "./simulator";
import { Analyzer, Privacy, SavedHistory } from "./tools";
import { Profiles } from "./profiles";

function DemoProfile() {
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="SEU ESPAÇO"
        title="Meu Perfil"
        description="Sua privacidade e suas escolhas vêm primeiro."
      />
      <div className="profile-summary">
        <span className="user-avatar">
          <UserRound />
        </span>
        <h2>Visitante</h2>
      </div>
      <DemoNote>Os indicadores da demonstração ficam apenas nesta sessão.</DemoNote>
      <Link className="small-link" {...demoLink("historico")}>
        Histórico de análises
      </Link>
    </div>
  );
}

export function Demo({ screen }: { screen: DemoScreen }) {
  return (
    <GuardProvider>
      <Shell demoScreen={screen}>
        {screen === "jornada" && <Journey invitation demo />}
        {screen === "inicio" && <Home demo />}
        {screen === "simulador" && <Simulator />}
        {screen === "desconfiometro" && <Analyzer />}
        {screen === "verificacao" && <Profiles />}
        {screen === "privacidade" && <Privacy />}
        {screen === "ajuda" && <Help />}
        {screen === "perfil" && <DemoProfile />}
        {screen === "historico" && <SavedHistory demo />}
      </Shell>
    </GuardProvider>
  );
}
