"use client";

import { Heart } from "lucide-react";

import type { OpenSurprise } from "@/lib/schemas";

import { Envelope, HandNote, JoyButton } from "../../atoms";

type OpenSurpriseCardProps = { surprise: OpenSurprise; onOpen: () => void };

export function OpenSurpriseCard({ surprise, onOpen }: OpenSurpriseCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex flex-col items-center gap-2.5 rounded-[8px] border bg-secondary p-[22px] text-center transition-transform duration-200 hover:-translate-y-1"
    >
      <span className="flex items-center gap-[5px] self-start text-[9px] text-rose-ink">
        <span aria-hidden className="size-[5px] rounded-full bg-sage" />
        {surprise.opened ? "Opened with love" : "Ready to open"}
      </span>
      <Envelope />
      <HandNote className="text-[19px]">a little something for you</HandNote>
      <h3 className="text-[26px] leading-tight wrap-anywhere">{surprise.title}</h3>
      <p className="text-[10px]">From {surprise.signature}</p>
      <JoyButton asChild variant="outline" className="mt-2.5 bg-background">
        <span>
          {surprise.opened ? "Read it again" : "Open your surprise"}{" "}
          <Heart aria-hidden className="size-3.5" />
        </span>
      </JoyButton>
    </button>
  );
}
