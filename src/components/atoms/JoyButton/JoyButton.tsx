import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type JoyButtonProps = Omit<React.ComponentProps<typeof Button>, "variant" | "size"> & {
  variant?: "primary" | "outline";
  pending?: boolean;
};

export function JoyButton({
  variant = "primary",
  pending = false,
  asChild,
  disabled,
  className,
  children,
  ...props
}: JoyButtonProps) {
  return (
    <Button
      variant={variant === "primary" ? "default" : "outline"}
      asChild={asChild}
      // Unmarked buttons inside a form would otherwise submit it.
      type={asChild ? undefined : "button"}
      disabled={disabled || pending}
      className={cn(
        "h-auto min-h-[42px] gap-3 rounded-xs px-[18px] py-3 text-[11px] leading-[1.2] font-medium whitespace-normal transition-[transform,background-color] duration-200",
        variant === "primary"
          ? "hover:-translate-y-0.5 hover:bg-rose-ink"
          : "bg-transparent text-rose-ink hover:bg-secondary hover:text-rose-ink",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          {pending && <LoaderCircle aria-hidden className="animate-spin" />}
        </>
      )}
    </Button>
  );
}
