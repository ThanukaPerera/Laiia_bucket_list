"use client";

import { Flower2 } from "lucide-react";
import { useState } from "react";

import { useResetOnLeave } from "@/hooks/use-reset-on-leave";
import { useInitialUrlText, useUrlFilter } from "@/hooks/use-url-filter";
import { categories, type Adventure } from "@/lib/schemas";

import { AdventureCard, FilterBar, FilterPills } from "../../molecules";
import { AdventureDialog } from "../AdventureDialog";

const statuses = ["All activities", "Not completed", "Completed"] as const;
const categoryFilters = ["All", ...categories] as const;
const categoryOptions = categoryFilters.map((value) => ({
  value,
  label: value === "All" ? "All little joys" : value,
}));

type AdventureBoardProps = { adventures: Adventure[]; readOnly?: boolean };

export function AdventureBoard({ adventures, readOnly = false }: AdventureBoardProps) {
  const [status, setStatus] = useUrlFilter("status", statuses);
  const [category, setCategory] = useUrlFilter("category", categoryFilters);
  const [initialQuery, setUrlQuery] = useInitialUrlText("q");
  const [query, setQuery] = useState(initialQuery);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  useResetOnLeave(() => setSelectedId(null));

  const search = query.trim().toLowerCase();
  const visible = adventures.filter(
    (adventure) =>
      adventure.title.toLowerCase().includes(search) &&
      (category === "All" || adventure.category === category) &&
      (status === "All activities" || adventure.completed === (status === "Completed")),
  );

  return (
    <>
      <FilterBar
        statuses={statuses}
        status={status}
        onStatusChange={setStatus}
        query={query}
        onQueryChange={(next) => {
          setQuery(next);
          setUrlQuery(next);
        }}
      />
      <FilterPills
        label="Filter by category"
        options={categoryOptions}
        value={category}
        onChange={setCategory}
      />
      <div className="mb-[15px] flex justify-between text-[10px] text-muted-foreground">
        <span role="status">
          {visible.length} little {visible.length === 1 ? "adventure" : "adventures"}
        </span>
        <span>Whenever you’re ready ♡</span>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 tablet:grid-cols-3 tablet:gap-5">
          {visible.map((adventure) => (
            <AdventureCard
              key={adventure.id}
              adventure={adventure}
              onOpen={() => setSelectedId(adventure.id)}
            />
          ))}
        </div>
      ) : (
        <div className="p-[70px] text-center">
          <Flower2 aria-hidden className="mx-auto mb-5 text-primary" />
          <h2 className="text-[32px] leading-[1.15]">No little joys found</h2>
          <p className="mt-2.5">Try another search or choose a different category.</p>
        </div>
      )}

      <AdventureDialog
        adventure={adventures.find((adventure) => adventure.id === selectedId) ?? null}
        onClose={() => setSelectedId(null)}
        readOnly={readOnly}
      />
    </>
  );
}
