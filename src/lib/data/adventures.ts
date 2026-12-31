import "server-only";

import { requireRole } from "@/lib/auth";
import type { Adventure, Category } from "@/lib/schemas";

import { signPhotoPaths, toPhotos } from "./photos";

export async function getAdventures(): Promise<Adventure[]> {
  const { supabase } = await requireRole("recipient", "admin");
  const { data, error } = await supabase
    .from("adventures")
    .select(
      "id, owner_id, title, description, category, adventure_entries(reflection, completed_at), adventure_photos(id, path, created_at)",
    )
    .order("id")
    .order("created_at", { referencedTable: "adventure_photos" });
  if (error) throw error;

  const urls = await signPhotoPaths(
    supabase,
    data.flatMap((row) => row.adventure_photos.map((photo) => photo.path)),
  );

  return data.map((row, index) => {
    const entry = row.adventure_entries[0];
    return {
      id: row.id,
      number: index + 1,
      title: row.title,
      description: row.description,
      category: row.category as Category,
      isCustom: row.owner_id !== null,
      completed: Boolean(entry?.completed_at),
      reflection: entry?.reflection ?? "",
      photos: toPhotos(row.adventure_photos, urls),
    };
  });
}

export async function getJourney() {
  const { supabase } = await requireRole("recipient", "admin");
  const [adventures, completed] = await Promise.all([
    supabase.from("adventures").select("id", { count: "exact", head: true }),
    supabase
      .from("adventure_entries")
      .select("adventure_id", { count: "exact", head: true })
      .not("completed_at", "is", null),
  ]);
  if (adventures.error) throw adventures.error;
  if (completed.error) throw completed.error;
  return { total: adventures.count ?? 0, completed: completed.count ?? 0 };
}
