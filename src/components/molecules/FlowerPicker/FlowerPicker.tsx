"use client";

import { Flower2, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { flowerChoices, MAX_STEMS, type Flowers } from "@/lib/schemas";

type FlowerPickerProps = { value: Flowers; onChange: (flowers: Flowers) => void };

export function FlowerPicker({ value, onChange }: FlowerPickerProps) {
  return (
    <ul className="my-5">
      {flowerChoices.map((flower) => {
        const count = value[flower] ?? 0;
        return (
          <li key={flower} className="flex items-center justify-between border-b py-3.5">
            <span className="flex items-center gap-2.5 text-xs">
              <Flower2 aria-hidden strokeWidth={1.2} className="size-5 text-primary" />
              {flower}
            </span>
            <span className="flex items-center gap-[15px]">
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                disabled={count === 0}
                aria-label={`Remove ${flower}`}
                onClick={() => onChange({ ...value, [flower]: count - 1 })}
                className="rounded-full text-primary"
              >
                <Minus />
              </Button>
              <output aria-label={`${flower} in the bouquet`} className="min-w-2.5 text-center text-[11px]">
                {count}
              </output>
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                disabled={count === MAX_STEMS}
                aria-label={`Add ${flower}`}
                onClick={() => onChange({ ...value, [flower]: count + 1 })}
                className="rounded-full text-primary"
              >
                <Plus />
              </Button>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
