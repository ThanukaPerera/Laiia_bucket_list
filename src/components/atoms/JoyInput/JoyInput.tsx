import { Input } from "@/components/ui/input";
import { fieldClasses } from "@/lib/field-classes";
import { cn } from "@/lib/utils";

export function JoyInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn(fieldClasses, "h-[42px]", className)} {...props} />;
}
