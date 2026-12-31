import { CalendarDays, LockKeyhole } from "lucide-react";

import type { LockedSurprise } from "@/lib/schemas";
import { formatColomboDate } from "@/lib/time";

import { Envelope, HandNote } from "../../atoms";

export function LockedSurpriseCard({ surprise }: { surprise: LockedSurprise }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-[8px] border bg-card p-[22px] text-center">
      <span className="flex items-center gap-[5px] self-start text-[9px] text-rose-ink">
        <LockKeyhole aria-hidden className="size-3" /> Still growing
      </span>
      <Envelope locked />
      <HandNote className="text-[19px]">good things are worth waiting for</HandNote>
      <h3 className="text-[26px] leading-tight">A surprise is on its way</h3>
      <p className="flex items-center gap-[5px] text-[10px]">
        <CalendarDays aria-hidden className="size-[13px]" /> Opens {formatColomboDate(surprise.opensAt)}
      </p>
      <span className="mt-6 mb-2 text-[10px] text-muted-foreground">Until then, a little mystery ♡</span>
    </div>
  );
}
