"use client";

import { Check, Coffee, Compass, Flower2, Heart, Music, Users, type LucideIcon } from "lucide-react";

import type { Adventure, Category } from "@/lib/schemas";
import { cn } from "@/lib/utils";

import { Eyebrow } from "../../atoms";

const icons: Record<Category, LucideIcon> = {
  "Self-love": Heart,
  Friendship: Users,
  "Little escapes": Compass,
  "Cozy moments": Coffee,
  "In bloom": Flower2,
  "Music & me": Music,
};

type AdventureCardProps = { adventure: Adventure; onOpen: () => void };

export function AdventureCard({ adventure, onOpen }: AdventureCardProps) {
  const Icon = icons[adventure.category];

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "flex min-h-[235px] flex-col rounded-[8px] border bg-card p-[17px] text-left transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-paper nth-[3n]:bg-sage-light nth-[3n+2]:bg-secondary tablet:min-h-[245px] tablet:p-6",
        adventure.completed && "border-sage",
      )}
    >
      <span className="mb-[18px] flex items-center justify-between">
        <Icon aria-hidden strokeWidth={1.2} className="size-[25px] text-primary" />
        <span className="flex gap-2 text-[11px] tracking-[1px] text-muted-foreground">
          {String(adventure.number).padStart(2, "0")}
          {adventure.completed && <Check aria-hidden className="size-[15px]" />}
        </span>
      </span>
      <Eyebrow className="text-[7px] font-normal tracking-[1px] uppercase tablet:text-[8px] tablet:tracking-[1.6px]">
        {adventure.category}
      </Eyebrow>
      <h2 className="mt-2 mb-5 text-[22px] leading-[1.15] wrap-anywhere tablet:text-[25px]">
        {adventure.title}
      </h2>
      <span className="mt-auto flex justify-between text-[8px] text-muted-foreground tablet:text-[10px]">
        <span>{adventure.completed ? "A memory made" : "A little joy waiting"}</span>
        <span aria-hidden>↗</span>
      </span>
    </button>
  );
}
