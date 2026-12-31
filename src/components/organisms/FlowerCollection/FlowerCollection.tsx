"use client";

import { Flower2 } from "lucide-react";
import { useState, useTransition } from "react";

import { useResetOnLeave } from "@/hooks/use-reset-on-leave";
import { openSurprise } from "@/lib/actions/surprises";
import type { LockedSurprise, OpenSurprise } from "@/lib/schemas";

import { HandNote, SmallNote } from "../../atoms";
import { LockedSurpriseCard, OpenSurpriseCard, SectionHeading } from "../../molecules";
import { LetterDialog } from "../LetterDialog";

type FlowerCollectionProps = { open: OpenSurprise[]; locked: LockedSurprise[] };

export function FlowerCollection({ open, locked }: FlowerCollectionProps) {
  const [readingId, setReadingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  useResetOnLeave(() => setReadingId(null));
  const total = open.length + locked.length;

  function read(surprise: OpenSurprise) {
    setReadingId(surprise.id);
    if (!surprise.opened) {
      startTransition(async () => {
        await openSurprise(surprise.id);
      });
    }
  }

  return (
    <>
      <SectionHeading title="Your flower collection">
        {total > 0 && (
          <SmallNote>
            {total} little {total === 1 ? "surprise" : "surprises"}
          </SmallNote>
        )}
      </SectionHeading>
      {total > 0 ? (
        <div className="grid gap-6 tablet:grid-cols-3">
          {open.map((surprise) => (
            <OpenSurpriseCard key={surprise.id} surprise={surprise} onOpen={() => read(surprise)} />
          ))}
          {locked.map((surprise) => (
            <LockedSurpriseCard key={surprise.id} surprise={surprise} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[8px] border border-dashed bg-card px-6 py-14 text-center">
          <Flower2 aria-hidden strokeWidth={1.2} className="size-10 text-sage" />
          <h3 className="text-[26px] leading-tight">The first seeds are being planted</h3>
          <HandNote>your girls are up to something ♡</HandNote>
        </div>
      )}
      <LetterDialog
        letter={open.find((surprise) => surprise.id === readingId) ?? null}
        onClose={() => setReadingId(null)}
      />
    </>
  );
}
