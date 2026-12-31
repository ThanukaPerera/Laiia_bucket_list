import { Textarea } from "@/components/ui/textarea";
import { fieldClasses } from "@/lib/field-classes";
import { cn } from "@/lib/utils";

export function JoyTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>) {
  return (
    <Textarea
      className={cn(fieldClasses, "min-h-[105px] resize-y leading-relaxed", className)}
      {...props}
    />
  );
}
