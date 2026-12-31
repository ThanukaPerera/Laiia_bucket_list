import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { ZodError } from "zod";

import type { ActionResult } from "@/lib/schemas";
import type { Database } from "@/lib/supabase/database.types";

export const success = (message: string): ActionResult => ({ ok: true, message });

export function invalid(error: ZodError): ActionResult {
  return { ok: false, message: error.issues[0]?.message ?? "Something in the form isn’t quite right." };
}

export function failure(context: string, error: unknown): ActionResult {
  console.error(context, error);
  return { ok: false, message: "That didn’t save. Please try again in a moment." };
}

/** Deletes files after their rows are gone. A leftover file is harmless, so this never fails an action. */
export async function removeFiles(supabase: SupabaseClient<Database>, paths: string[]) {
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from("photos").remove(paths);
  if (error) console.error("Could not remove photo files", error);
}

export const ownsPaths = (userId: string, paths: string[]) =>
  paths.every((path) => path.startsWith(`${userId}/`));
