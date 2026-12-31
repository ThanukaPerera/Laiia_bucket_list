"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth";
import { memoryIdSchema, memorySchema, type ActionResult, type MemoryInput } from "@/lib/schemas";

import { failure, invalid, ownsPaths, removeFiles, success } from "./helpers";

export async function saveMemory(input: MemoryInput): Promise<ActionResult> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = memorySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { id, title, happenedOn, story, collection, newPhotoPaths, removedPhotoIds } = parsed.data;
  if (!ownsPaths(userId, newPhotoPaths)) return failure("Rejected a photo path", null);

  const values = { title, happened_on: happenedOn || null, story, collection };
  const saved = id
    ? await supabase.from("memories").update(values).eq("id", id).select("id").single()
    : await supabase.from("memories").insert(values).select("id").single();
  if (saved.error) return failure("Could not save a memory", saved.error);
  const memoryId = saved.data.id;

  if (newPhotoPaths.length > 0) {
    const added = await supabase
      .from("memory_photos")
      .insert(newPhotoPaths.map((path) => ({ memory_id: memoryId, path })));
    if (added.error) {
      // Undo a new memory so that trying again doesn't create a second copy.
      if (!id) await supabase.from("memories").delete().eq("id", memoryId);
      return failure("Could not save memory photos", added.error);
    }
  }
  if (removedPhotoIds.length > 0) {
    const removed = await supabase
      .from("memory_photos")
      .delete()
      .eq("memory_id", memoryId)
      .in("id", removedPhotoIds)
      .select("path");
    if (removed.error) return failure("Could not remove memory photos", removed.error);
    await removeFiles(supabase, removed.data.map((photo) => photo.path));
  }

  revalidatePath("/memories");
  return success("Your memory is safe in the scrapbook.");
}

export async function deleteMemory(id: string): Promise<ActionResult> {
  const { supabase } = await requireRole("recipient");
  const parsed = memoryIdSchema.safeParse(id);
  if (!parsed.success) return invalid(parsed.error);

  const photos = await supabase.from("memory_photos").select("path").eq("memory_id", parsed.data);
  if (photos.error) return failure("Could not read memory photos", photos.error);
  const { data, error } = await supabase.from("memories").delete().eq("id", parsed.data).select("id");
  if (error || data.length === 0) return failure("Could not delete a memory", error);

  await removeFiles(supabase, photos.data.map((photo) => photo.path));
  revalidatePath("/memories");
  return success("That memory has been removed.");
}
