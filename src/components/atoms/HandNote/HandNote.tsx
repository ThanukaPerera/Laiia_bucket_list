import { cn } from "@/lib/utils";

/** A little handwritten aside. */
export function HandNote({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("flex items-center gap-[7px] font-hand text-[21px] font-normal text-primary", className)}
      {...props}
    />
  );
}
