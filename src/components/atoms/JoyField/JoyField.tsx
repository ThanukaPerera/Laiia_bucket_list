import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** A label stacked above the field it wraps. */
export function JoyField({ className, ...props }: React.ComponentProps<typeof Label>) {
  return (
    <Label
      className={cn(
        "my-[15px] flex-col items-stretch gap-2 text-[11px] leading-normal font-normal text-foreground",
        className,
      )}
      {...props}
    />
  );
}
