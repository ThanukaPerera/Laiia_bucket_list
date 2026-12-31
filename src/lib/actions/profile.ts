"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth";
import { profileSchema, type ActionResult, type Profile } from "@/lib/schemas";

import { failure, invalid, success } from "./helpers";

export async function saveProfile(input: Profile): Promise<ActionResult> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const { error } = await supabase.from("profiles").upsert({
    user_id: userId,
    display_name: parsed.data.displayName,
    note: parsed.data.note,
    updated_at: new Date().toISOString(),
  });
  if (error) return failure("Could not save the profile", error);
  revalidatePath("/profile");
  revalidatePath("/");
  return success("Your little corner is saved.");
}
