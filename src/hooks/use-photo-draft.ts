"use client";

import { useState } from "react";

import { MAX_PHOTOS } from "@/lib/schemas";

type PendingPhoto = { id: string; url: string; file: File };

/** Photos picked or removed in a form but not saved yet. */
export function usePhotoDraft() {
  const [pending, setPending] = useState<PendingPhoto[]>([]);
  const [removedPhotoIds, setRemovedPhotoIds] = useState<string[]>([]);

  return {
    pending,
    removedPhotoIds,
    add(files: File[]) {
      const added = files
        .slice(0, MAX_PHOTOS - pending.length)
        .map((file) => ({ id: crypto.randomUUID(), url: URL.createObjectURL(file), file }));
      setPending((current) => [...current, ...added]);
    },
    removePending(id: string) {
      const photo = pending.find((item) => item.id === id);
      if (photo) URL.revokeObjectURL(photo.url);
      setPending((current) => current.filter((item) => item.id !== id));
    },
    removeExisting(id: string) {
      setRemovedPhotoIds((current) => [...current, id]);
    },
    reset() {
      for (const photo of pending) URL.revokeObjectURL(photo.url);
      setPending([]);
      setRemovedPhotoIds([]);
    },
  };
}

export type PhotoDraft = ReturnType<typeof usePhotoDraft>;
