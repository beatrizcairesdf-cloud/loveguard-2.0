export const demoScreenForPath = {
  "/": "inicio",
  "/jornada": "jornada",
  "/simulador": "simulador",
  "/desconfiometro": "desconfiometro",
  "/privacidade": "privacidade",
  "/ajuda": "ajuda",
  "/perfil": "perfil",
  "/historico": "historico",
} as const;

export type DemoScreen = (typeof demoScreenForPath)[keyof typeof demoScreenForPath];
type AppPath = keyof typeof demoScreenForPath;

export function demoLink(screen: DemoScreen) {
  return { to: "/entrar" as const, search: { demonstracao: screen } };
}

export function getDemoScreen(value: unknown): DemoScreen | undefined {
  if (value === true || value === "true") return "jornada";
  if (value === "verificacao") return "inicio";
  return Object.values(demoScreenForPath).find((screen) => screen === value);
}

export function appLink(to: AppPath, demo = false) {
  return demo ? demoLink(demoScreenForPath[to]) : { to };
}
