import { Flower2, Heart } from "lucide-react";
import Link from "next/link";

import { NavLinks, SignOutButton } from "../../molecules";

const layyaLinks = [
  { href: "/", label: "Home" },
  { href: "/adventures", label: "Little Adventures" },
  { href: "/flowers", label: "Flowers for You" },
  { href: "/memories", label: "Little Memories" },
  { href: "/profile", label: "My Profile" },
];
const friendLinks = [{ href: "/studio", label: "Friends’ little studio" }];
const adminLinks = [
  { href: "/admin", label: "Layya’s world" },
  { href: "/admin/studio", label: "The studio" },
];

const audiences = {
  layya: { home: "/", links: layyaLinks },
  friends: { home: "/studio", links: friendLinks },
  admin: { home: "/admin", links: adminLinks },
};

export function SiteHeader({ audience }: { audience: keyof typeof audiences }) {
  const { home, links } = audiences[audience];

  return (
    <>
      <div className="flex h-[27px] items-center justify-center gap-2.5 bg-secondary text-[9px] tracking-[1.5px] text-rose-ink tablet:h-[29px] tablet:text-[10px]">
        <span>A little love, a thousand little joys.</span>
        <Heart aria-hidden className="size-[11px]" />
      </div>
      <header className="relative z-20 border-b bg-background">
        <div className="mx-auto flex h-[77px] max-w-[1160px] items-center gap-4 px-[22px] tablet:h-[100px] tablet:gap-[18px] tablet:px-5 desktop:gap-[30px] wide:max-w-[1240px]">
          <Link
            href={home}
            aria-label="Layya’s Little Joys home"
            className="mr-auto flex shrink-0 items-center gap-2.5 tablet:mr-0"
          >
            <Flower2
              aria-hidden
              strokeWidth={1.2}
              className="h-[37px] w-[30px] text-primary tablet:h-[43px] tablet:w-[38px]"
            />
            <span className="font-serif text-[25px] font-semibold tracking-[-0.6px] tablet:text-[23px] desktop:text-[25px]">
              Layya’s <em className="font-medium">Little Joys</em>
            </span>
          </Link>
          <NavLinks links={links}>
            {audience === "layya" ? (
              <Link
                href="/profile"
                aria-label="Open Layya’s profile"
                className="relative grid size-[30px] shrink-0 place-items-center rounded-full border-[3px] border-card bg-blush font-serif text-[19px] text-rose-ink ring-1 ring-border tablet:size-[35px] tablet:text-[22px]"
              >
                L
                <span
                  aria-hidden
                  className="absolute -right-px -bottom-0.5 size-[7px] rounded-full border border-background bg-sage"
                />
              </Link>
            ) : (
              <SignOutButton compact />
            )}
          </NavLinks>
        </div>
      </header>
    </>
  );
}
