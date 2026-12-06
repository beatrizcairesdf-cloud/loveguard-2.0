import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { shouldInvite } from "@/features/loveguard/journey-rules";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/entrar" });
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("journey_invited_at")
      .eq("id", data.user.id)
      .single();
    if (profileError) throw new Error("Não foi possível carregar seu perfil. Tente novamente.");
    if (location.pathname !== "/jornada" && shouldInvite(profile.journey_invited_at))
      throw redirect({ to: "/jornada", search: { convite: true } });
    return { user: data.user };
  },
  component: Outlet,
});
