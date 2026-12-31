"use server";

import { randomUUID } from "node:crypto";

import { requireRole } from "@/lib/auth";
import { photoCountSchema } from "@/lib/schemas";

export type UploadTarget = { path: string; signedUrl: string };

/** Gives the browser one-time links to upload straight to private storage. */
export async function createUploadTargets(count: number): Promise<UploadTarget[] | null> {
  const { supabase, userId } = await requireRole("recipient");
  const parsed = photoCountSchema.safeParse(count);
  if (!parsed.success) return null;

  const results = await Promise.all(
    Array.from({ length: parsed.data }, () =>
      supabase.storage.from("photos").createSignedUploadUrl(`${userId}/${randomUUID()}.jpg`),
    ),
  );
  const targets: UploadTarget[] = [];
  for (const { data, error } of results) {
    if (error) {
      console.error("Could not prepare a photo upload", error);
      return null;
    }
    targets.push({ path: data.path, signedUrl: data.signedUrl });
  }
  return targets;
}
