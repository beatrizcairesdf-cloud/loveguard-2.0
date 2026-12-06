import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/verificacao")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});
