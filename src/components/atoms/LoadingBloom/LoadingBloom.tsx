import { Flower2 } from "lucide-react";

export function LoadingBloom({ children = "Gathering your little joys..." }: { children?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-24 text-primary">
      <Flower2 aria-hidden strokeWidth={1.2} className="size-9 animate-pulse" />
      <span className="font-hand text-xl">{children}</span>
    </div>
  );
}
