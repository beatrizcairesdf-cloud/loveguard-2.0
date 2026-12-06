import { createFileRoute } from "@tanstack/react-router";
import { Simulator } from "@/features/loveguard/simulator";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/simulador")({
  head: () =>
    pageMeta(
      "Simulador de conversas",
      "Pratique reconhecer sinais de alerta em seis cenários fictícios de relacionamentos digitais.",
    ),
  component: Simulator,
});
