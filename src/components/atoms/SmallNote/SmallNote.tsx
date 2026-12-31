import { cn } from "@/lib/utils";

export function SmallNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p className={cn("text-[10px] leading-[1.7] text-muted-foreground", className)} {...props} />
  );
}
