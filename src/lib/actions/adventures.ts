"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth";
import {
  adventureEntrySchema,
  adventureIdSchema,
  newAdventureSchema,
  type ActionResult,
  type AdventureEntry,
  type NewAdventure,
} from "@/lib/schemas";

import { failure, invalid, ownsPaths, removeFiles, success } from "./helpers";

function refresh() {
  revalidatePath("/adventures");
  revalidatePath("/profile");
  revalidatePath("/");
}

export async function addAdventure(input: NewAdventure): Promise<ActionResult> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = newAdventureSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const { error } = await supabase.from("adventures").insert({ ...parsed.data, owner_id: userId });
  if (error) return failure("Could not add an adventure", error);
  refresh();
  return success("Your little adventure is on the list.");
}

export async function deleteAdventure(id: number): Promise<ActionResult> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = adventureIdSchema.safeParse(id);
  if (!parsed.success) return invalid(parsed.error);

  const photos = await supabase.from("adventure_photos").select("path").eq("adventure_id", parsed.data);
  if (photos.error) return failure("Could not read adventure photos", photos.error);

  const { data, error } = await supabase
    .from("adventures")
    .delete()
    .eq("id", parsed.data)
    .eq("owner_id", userId)
    .select("id");
  if (error || data.length === 0) return failure("Could not remove an adventure", error);

  await removeFiles(supabase, photos.data.map((photo) => photo.path));
  refresh();
  return success("That adventure has been removed.");
}

export async function saveAdventureEntry(input: AdventureEntry): Promise<ActionResult> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = adventureEntrySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { adventureId, reflection, completed, newPhotoPaths, removedPhotoIds } = parsed.data;
  if (!ownsPaths(userId, newPhotoPaths)) return failure("Rejected a photo path", null);

  const existing = await supabase
    .from("adventure_entries")
    .select("completed_at")
    .eq("user_id", userId)
    .eq("adventure_id", adventureId)
    .maybeSingle();
  if (existing.error) return failure("Could not read an adventure entry", existing.error);

  const now = new Date().toISOString();
  const { error } = await supabase.from("adventure_entries").upsert({
    user_id: userId,
    adventure_id: adventureId,
    reflection,
    completed_at: completed ? (existing.data?.completed_at ?? now) : null,
    updated_at: now,
  });
  if (error) return failure("Could not save an adventure entry", error);

  if (newPhotoPaths.length > 0) {
    const added = await supabase
      .from("adventure_photos")
      .insert(newPhotoPaths.map((path) => ({ adventure_id: adventureId, path })));
    if (added.error) return failure("Could not save adventure photos", added.error);
  }
  if (removedPhotoIds.length > 0) {
    const removed = await supabase
      .from("adventure_photos")
      .delete()
      .eq("adventure_id", adventureId)
      .in("id", removedPhotoIds)
      .select("path");
    if (removed.error) return failure("Could not remove adventure photos", removed.error);
    await removeFiles(supabase, removed.data.map((photo) => photo.path));
  }

  refresh();
  return success(completed ? "Saved. What a lovely memory." : "Your reflection is saved.");
}
