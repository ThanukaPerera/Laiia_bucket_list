"use client";

import { Flower2 } from "lucide-react";
import Image from "next/image";

import { Eyebrow, HandNote, PictureTape } from "../../atoms";

type MemoryPolaroidProps = {
  /** Private photos skip Next's image cache. */
  image: { src: string; isPrivate: boolean } | null;
  eyebrow: string;
  title: string;
  note: string;
  onOpen: () => void;
};

export function MemoryPolaroid({ image, eyebrow, title, note, onOpen }: MemoryPolaroidProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative -rotate-2 border bg-card px-3 pt-3 pb-[22px] text-left shadow-paper transition-transform duration-250 hover:rotate-0 even:rotate-2 even:hover:rotate-0 tablet:even:mt-[35px]"
    >
      <PictureTape />
      <span className="relative grid h-[300px] place-items-center overflow-hidden bg-sage-light text-sage tablet:h-[285px]">
        {image ? (
          <Image
            src={image.src}
            alt={title}
            fill
            sizes="(min-width: 761px) 360px, 90vw"
            unoptimized={image.isPrivate}
            className="object-cover"
          />
        ) : (
          <Flower2 aria-hidden strokeWidth={1} className="size-16" />
        )}
      </span>
      <span className="block px-2 pt-5">
        <Eyebrow className="text-[7px] tracking-[1px] uppercase">{eyebrow}</Eyebrow>
        <h2 className="my-2 text-[27px] leading-[1.15] wrap-anywhere">{title}</h2>
        <p className="line-clamp-3 text-[11px] wrap-anywhere">{note}</p>
        <HandNote className="mt-[17px] text-lg">a little moment worth keeping ♡</HandNote>
      </span>
    </button>
  );
}
