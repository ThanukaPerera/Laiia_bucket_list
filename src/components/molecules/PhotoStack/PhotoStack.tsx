import Image from "next/image";

import type { Photo } from "@/lib/schemas";

/** Private photographs at full width, kept out of Next's image cache. */
export function PhotoStack({ photos, title }: { photos: Photo[]; title: string }) {
  return photos.map((photo, index) => (
    <Image
      key={photo.id}
      src={photo.url}
      alt={`${title}, photograph ${index + 1}`}
      width={1200}
      height={900}
      unoptimized
      className="h-auto max-h-[420px] w-full rounded-xs object-contain"
    />
  ));
}
