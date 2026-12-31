import { Heart } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type JourneyProps = {
  /** Leave out while the numbers are loading. */
  progress?: { total: number; completed: number };
  compact?: boolean;
};

export function Journey({ progress, compact = false }: JourneyProps) {
  const percent =
    progress && progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
  const stats = [
    { label: "little adventures", value: progress?.total },
    { label: "memories made", value: progress?.completed },
    { label: "joys waiting", value: progress && progress.total - progress.completed },
  ];

  return (
    <section
      aria-label="Your little journey"
      aria-busy={!progress}
      className={cn(
        "mt-[23px] mb-[35px] grid items-center gap-5 rounded-[8px] border bg-card p-6 shadow-paper tablet:mt-6 tablet:mb-12 tablet:grid-cols-[1.2fr_1.4fr_1.25fr] tablet:gap-[18px] tablet:px-5 tablet:py-[23px] desktop:gap-6 desktop:px-7 desktop:py-[26px]",
        compact && "mb-5 tablet:mb-5",
      )}
    >
      <div className="flex items-center gap-[13px] tablet:gap-2 desktop:gap-[13px]">
        <span aria-hidden className="text-[37px] text-primary">
          ✿
        </span>
        <div>
          <h2 className="text-[26px] leading-[1.15] whitespace-nowrap tablet:text-[22px] desktop:text-2xl">
            Your little journey
          </h2>
          <p className="mt-[5px] text-[10px] tablet:text-[8px] desktop:text-[9px]">
            No rush. Just little moments that matter.
          </p>
        </div>
      </div>

      <dl className="flex justify-between border-t pt-[15px] tablet:justify-around tablet:border-x tablet:border-t-0 tablet:pt-0">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse items-center gap-[5px]">
            <dt className="text-[10px] text-muted-foreground tablet:text-[9px]">{label}</dt>
            <dd className="font-serif text-[31px] leading-[1.5] font-medium text-rose-ink">
              {value ?? "·"}
            </dd>
          </div>
        ))}
      </dl>

      <div>
        <div className="flex justify-between text-[10px] text-muted-foreground tablet:text-[9px]">
          <span>{percent === 100 ? "A thousand little joys" : "A beautiful beginning"}</span>
          <span>{percent}%</span>
        </div>
        <Progress
          value={percent}
          aria-label="Adventures completed"
          className="my-[9px] h-[5px] rounded-[3px] bg-secondary *:data-[slot=progress-indicator]:bg-sage"
        />
        <p className="flex items-center gap-[5px] text-[9px] tablet:text-[8px]">
          Every little step is a reason to celebrate <Heart aria-hidden className="size-2.5" />
        </p>
      </div>
    </section>
  );
}
