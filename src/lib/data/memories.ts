import "server-only";

import { requireRole } from "@/lib/auth";
import type { Collection, Memory } from "@/lib/schemas";

import { signPhotoPaths, toPhotos } from "./photos";

export async function getMemories(): Promise<Memory[]> {
  const { supabase } = await requireRole("recipient", "admin");
  const { data, error } = await supabase
    .from("memories")
    .select("id, title, happened_on, story, collection, memory_photos(id, path, created_at)")
    .order("happened_on", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .order("created_at", { referencedTable: "memory_photos" });
  if (error) throw error;

  const urls = await signPhotoPaths(
    supabase,
    data.flatMap((row) => row.memory_photos.map((photo) => photo.path)),
  );

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    happenedOn: row.happened_on,
    story: row.story,
    collection: row.collection as Collection,
    photos: toPhotos(row.memory_photos, urls),
  }));
}
