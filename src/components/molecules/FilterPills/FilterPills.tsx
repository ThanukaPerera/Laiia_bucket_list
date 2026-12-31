"use client";

import { cn } from "@/lib/utils";

type FilterPillsProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export function FilterPills<T extends string>({ label, options, value, onChange }: FilterPillsProps<T>) {
  return (
    <div role="group" aria-label={label} className="my-[23px] flex flex-wrap gap-[7px] tablet:gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-[20px] border px-3 py-2 text-[9px] text-muted-foreground transition-colors hover:bg-secondary tablet:px-[15px] tablet:text-[10px]",
            option.value === value && "border-blush bg-secondary text-rose-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
