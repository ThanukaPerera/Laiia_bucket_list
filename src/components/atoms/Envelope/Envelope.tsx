import { Heart, LockKeyhole, Mail } from "lucide-react";

import { cn } from "@/lib/utils";

/** An envelope sealed with a heart, or with a lock until its day comes. */
export function Envelope({ locked = false }: { locked?: boolean }) {
  const Seal = locked ? LockKeyhole : Heart;
  return (
    <span aria-hidden className={cn("relative pt-5 pb-[5px]", locked ? "text-sage" : "text-primary")}>
      <Mail strokeWidth={0.8} className="size-20" />
      <Seal
        className={cn(
          "absolute top-1/2 left-1/2 size-[22px] -translate-x-1/2 translate-y-1.5",
          locked ? "bg-card" : "bg-secondary",
        )}
      />
    </span>
  );
}
