"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useEarlyText } from "@/hooks/use-early-text";
import { cn } from "@/lib/utils";

type FilterBarProps<T extends string> = {
  statuses: readonly T[];
  status: T;
  onStatusChange: (status: T) => void;
  query: string;
  onQueryChange: (query: string) => void;
};

export function FilterBar<T extends string>({
  statuses,
  status,
  onStatusChange,
  query,
  onQueryChange,
}: FilterBarProps<T>) {
  const searchRef = useEarlyText(query, onQueryChange);

  return (
    <div className="mb-[22px] flex flex-col justify-between gap-[15px] tablet:flex-row tablet:items-center tablet:gap-5">
      <div
        role="group"
        aria-label="Filter by status"
        className="flex justify-between gap-2.5 border-b tablet:gap-[22px]"
      >
        {statuses.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === status}
            onClick={() => onStatusChange(option)}
            className={cn(
              "border-b-2 border-transparent py-3 text-[11px] text-muted-foreground transition-colors hover:text-primary",
              option === status && "border-primary text-primary",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-2.5 rounded-xs border bg-card px-[13px] py-2.5 text-muted-foreground focus-within:border-primary">
        <Search aria-hidden className="size-4 shrink-0" />
        <Input
          ref={searchRef}
          type="search"
          aria-label="Search adventures"
          placeholder="Find a little adventure..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-auto rounded-none border-0 p-0 text-[11px] text-foreground focus-visible:ring-0 md:text-[11px] tablet:w-[200px]"
        />
      </label>
    </div>
  );
}
