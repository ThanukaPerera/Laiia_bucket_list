import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

const ONE_HOUR = 60 * 60;

/** Maps private storage paths to links that work for an hour. */
export async function signPhotoPaths(supabase: SupabaseClient<Database>, paths: string[]) {
  const urls = new Map<string, string>();
  if (paths.length === 0) return urls;

  const { data, error } = await supabase.storage.from("photos").createSignedUrls(paths, ONE_HOUR);
  if (error) throw error;
  for (const { path, signedUrl } of data) {
    if (path && signedUrl) urls.set(path, signedUrl);
  }
  return urls;
}

export function toPhotos(rows: { id: string; path: string }[], urls: Map<string, string>) {
  return rows.flatMap(({ id, path }) => {
    const url = urls.get(path);
    return url ? [{ id, url }] : [];
  });
}
