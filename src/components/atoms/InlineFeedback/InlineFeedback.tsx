import type { ActionResult } from "@/lib/schemas";

export function InlineFeedback({ result }: { result: ActionResult | null }) {
  return (
    <p role="status" className="text-[11px] leading-[1.7] text-rose-ink empty:hidden">
      {result?.message}
    </p>
  );
}
