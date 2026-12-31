import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import { homeFor, roleFromClaims, type Role } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

const getViewer = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data ? { id: data.claims.sub, role: roleFromClaims(data.claims) } : null;
});

/**
 * Call this in every query and Server Action. Sends anyone without one of
 * the roles elsewhere, and returns a client that acts as the signed-in user.
 */
export async function requireRole(...allowed: Role[]) {
  const viewer = await getViewer();
  if (!viewer?.role || !allowed.includes(viewer.role)) redirect(homeFor(viewer?.role ?? null));
  return { userId: viewer.id, role: viewer.role, supabase: await createClient() };
}
