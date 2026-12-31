import { LogOut } from "lucide-react";

import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

import { JoyButton } from "../../atoms";

export function SignOutButton({
  className,
  compact = false,
}: {
  className?: string;
  /** Shows only the icon on phones, where the header is tight. */
  compact?: boolean;
}) {
  return (
    <form action={signOut} className={className}>
      <JoyButton
        type="submit"
        variant="outline"
        className={cn("whitespace-nowrap", compact && "max-tablet:px-3")}
      >
        <span className={cn(compact && "max-tablet:sr-only")}>Sign out</span>
        <LogOut aria-hidden className="size-3.5" />
      </JoyButton>
    </form>
  );
}
