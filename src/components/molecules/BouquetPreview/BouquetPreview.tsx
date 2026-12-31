import { Flower2 } from "lucide-react";

import { flowerChoices, type Flowers, type Ribbon } from "@/lib/schemas";
import { cn } from "@/lib/utils";

import { HandNote, SmallNote } from "../../atoms";

const ribbonColors: Record<Ribbon, string> = {
  "Dusty rose": "text-primary",
  "Sage green": "text-sage",
  "Warm ivory": "text-muted-foreground",
};

export function BouquetPreview({ flowers, ribbon }: { flowers: Flowers; ribbon: Ribbon }) {
  const picked = flowerChoices.flatMap((flower) => {
    const count = flowers[flower] ?? 0;
    return count > 0 ? [{ flower, count }] : [];
  });
  const total = picked.reduce((sum, { count }) => sum + count, 0);

  return (
    <div className="mt-5 rounded-[7px] bg-secondary p-[30px] text-center">
      <div
        aria-hidden
        className={cn("mx-auto mb-5 flex max-w-[210px] flex-wrap justify-center gap-1", ribbonColors[ribbon])}
      >
        {picked.flatMap(({ flower, count }) =>
          Array.from({ length: count }, (_, index) => (
            <Flower2 key={`${flower}-${index}`} strokeWidth={1.2} className="size-9" />
          )),
        )}
      </div>
      <HandNote className="justify-center">
        {total} little {total === 1 ? "bloom" : "blooms"}, one big hug.
      </HandNote>
      <SmallNote className="mt-[7px]">
        {[...picked.map(({ flower, count }) => `${count} × ${flower}`), `${ribbon} ribbon`].join(" · ")}
      </SmallNote>
    </div>
  );
}
