import { createFileRoute } from "@tanstack/react-router";
import { Help } from "@/features/loveguard/help";
import { pageMeta } from "@/features/loveguard/metadata";
export const Route = createFileRoute("/_authenticated/ajuda")({
  head: () =>
    pageMeta(
      "Central de Ajuda",
      "Encontre apoio e orientações de segurança para relacionamentos digitais.",
    ),
  component: Help,
});
