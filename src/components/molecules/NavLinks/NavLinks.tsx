"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  links: readonly { href: string; label: string }[];
  /** Sits between the links and the mobile menu button. */
  children?: React.ReactNode;
};

export function NavLinks({ links, children }: NavLinksProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={cn(
          "absolute inset-x-0 top-full z-10 flex-col border-b bg-background px-[25px] pt-3 pb-[22px] shadow-paper tablet:static tablet:ml-auto tablet:flex tablet:h-full tablet:flex-row tablet:items-center tablet:gap-[18px] tablet:border-0 tablet:p-0 tablet:shadow-none desktop:gap-[29px]",
          open ? "flex" : "hidden",
        )}
      >
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "relative py-3.5 text-[13px] whitespace-nowrap text-muted-foreground transition-colors hover:text-primary tablet:py-0 tablet:text-[10px] desktop:text-xs",
                active &&
                  "text-primary tablet:after:absolute tablet:after:inset-x-0 tablet:after:-bottom-3 tablet:after:h-0.5 tablet:after:bg-primary",
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      {children}
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
        className="tablet:hidden"
      >
        {open ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}
      </Button>
    </>
  );
}
