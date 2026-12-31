import { cn } from "@/lib/utils";

export function Eyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("block text-[9px] font-[550] tracking-[2px] text-primary", className)}
      {...props}
    />
  );
}
