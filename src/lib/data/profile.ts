import "server-only";

import { cache } from "react";

import { requireRole } from "@/lib/auth";
import { DEFAULT_NAME, DEFAULT_NOTE, type Profile } from "@/lib/schemas";

export const getProfile = cache(async (): Promise<Profile> => {
  const { supabase } = await requireRole("recipient", "admin");
  // Layya's is the only profile there is.
  const { data, error } = await supabase
    .from("profiles")
    .select("display_name, note")
    .maybeSingle();
  if (error) throw error;
  return data
    ? { displayName: data.display_name, note: data.note }
    : { displayName: DEFAULT_NAME, note: DEFAULT_NOTE };
});
