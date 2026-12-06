import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getDemoScreen } from "@/features/loveguard/demo-navigation";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  getProfile: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: mocks.getUser },
    from: () => ({ select: () => ({ eq: () => ({ single: mocks.getProfile }) }) }),
  },
}));

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("opens the journey decision for an account on its first visit", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "example-user" } }, error: null });
    mocks.getProfile.mockResolvedValue({ data: { journey_invited_at: null }, error: null });
    const history = createMemoryHistory({ initialEntries: ["/"] });
    const router = createRouter({
      routeTree,
      history,
      context: { queryClient: new QueryClient() },
    });

    await router.load();

    expect(router.state.location.pathname).toBe("/jornada");
    expect(router.state.location.search).toMatchObject({ convite: true });
  });

  it("accepts demo navigation, including profile verification", () => {
    expect(getDemoScreen(true)).toBe("jornada");
    expect(getDemoScreen("inicio")).toBe("inicio");
    expect(getDemoScreen("simulador")).toBe("simulador");
    expect(getDemoScreen("verificacao")).toBe("verificacao");
    expect(getDemoScreen("desconhecido")).toBeUndefined();
  });

  it("opens profile verification inside the authenticated layout", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "example-user" } }, error: null });
    mocks.getProfile.mockResolvedValue({
      data: { journey_invited_at: "2026-12-05T00:00:00Z" },
      error: null,
    });
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/verificacao"] }),
      context: { queryClient: new QueryClient() },
    });

    await router.load();

    expect(router.state.location.pathname).toBe("/verificacao");
  });
});
