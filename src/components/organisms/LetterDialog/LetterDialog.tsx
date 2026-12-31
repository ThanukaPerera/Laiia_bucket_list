"use client";

import Image from "next/image";

import type { Letter } from "@/lib/schemas";

import { BouquetPreview, JoyDialog } from "../../molecules";

type LetterDialogProps = { letter: Letter | null; onClose: () => void };

export function LetterDialog({ letter, onClose }: LetterDialogProps) {
  if (!letter) return null;
  const hasFlowers = Object.values(letter.flowers).some((count) => count > 0);

  return (
    <JoyDialog
      open
      onClose={onClose}
      title={letter.title || "A letter without a title yet"}
      description="A little letter, and flowers that never fade."
      media={
        <div className="relative h-[185px] overflow-hidden rounded-xs">
          <Image
            src="/blooming-garden.png"
            alt="A bouquet of pink peonies and tulips"
            fill
            sizes="590px"
            className="object-cover object-[80%_65%]"
          />
        </div>
      }
    >
      <div className="font-hand text-[25px] leading-normal">
        <span>Dear Layya,</span>
        <p className="my-4 font-serif text-[21px] leading-normal wrap-anywhere whitespace-pre-line text-foreground tablet:text-[22px]">
          {letter.letter}
        </p>
        <span>
          With all my love,
          <br />
          {letter.signature} ♡
        </span>
      </div>
      {hasFlowers && <BouquetPreview flowers={letter.flowers} ribbon={letter.ribbon} />}
    </JoyDialog>
  );
}
