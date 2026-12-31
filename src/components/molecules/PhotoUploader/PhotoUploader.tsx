"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import type { PhotoDraft } from "@/hooks/use-photo-draft";
import { MAX_PHOTOS, type Photo } from "@/lib/schemas";

type PhotoUploaderProps = { existing: Photo[]; draft: PhotoDraft; disabled?: boolean };

export function PhotoUploader({ existing, draft, disabled }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const photos = [
    ...existing
      .filter((photo) => !draft.removedPhotoIds.includes(photo.id))
      .map((photo) => ({ ...photo, onRemove: () => draft.removeExisting(photo.id) })),
    ...draft.pending.map((photo) => ({ ...photo, onRemove: () => draft.removePending(photo.id) })),
  ];

  return (
    <div className="flex flex-col gap-3">
      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-2.5 tablet:grid-cols-4">
          {photos.map((photo, index) => (
            <li key={photo.id} className="relative aspect-square overflow-hidden rounded-xs border bg-muted">
              <Image
                src={photo.url}
                alt={`Photograph ${index + 1}`}
                fill
                unoptimized
                className="object-cover"
              />
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                disabled={disabled}
                aria-label={`Remove photograph ${index + 1}`}
                onClick={photo.onRemove}
                className="absolute top-1.5 right-1.5 rounded-full"
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        disabled={disabled || draft.pending.length >= MAX_PHOTOS}
        onClick={() => inputRef.current?.click()}
        className="flex w-full flex-col items-center gap-2 rounded-[7px] border border-dashed bg-secondary p-[23px] text-primary transition-colors hover:bg-blush disabled:opacity-60"
      >
        <ImagePlus aria-hidden className="size-6" />
        <span className="text-xs">Add photographs</span>
        <small className="text-[10px] text-muted-foreground">
          One moment, a few lovely pictures (up to {MAX_PHOTOS} at a time)
        </small>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        aria-label="Choose photographs"
        onChange={(event) => {
          draft.add(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
    </div>
  );
}
