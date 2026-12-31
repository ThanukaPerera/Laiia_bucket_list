import { Flower2, Heart } from "lucide-react";

import { Eyebrow, HandNote } from "../../atoms";
import { SignOutButton } from "../../molecules";

export function ProfileCard({ displayName }: { displayName: string }) {
  return (
    <div className="mb-7 flex flex-col items-center gap-5 rounded-[8px] border bg-secondary p-[27px] text-center tablet:flex-row tablet:gap-[30px] tablet:p-[35px] tablet:text-left">
      <div
        aria-hidden
        className="relative grid size-[115px] shrink-0 place-items-center rounded-full border bg-background font-serif text-[65px] text-primary"
      >
        L
        <Flower2 className="absolute right-0 bottom-1 size-7" />
      </div>
      <div>
        <Eyebrow className="text-[8px] tablet:text-[9px]">THE MAIN CHARACTER OF THIS LITTLE WORLD</Eyebrow>
        <h2 className="my-2.5 flex flex-col items-center gap-[3px] text-[35px] leading-[1.15] tablet:flex-row tablet:gap-[15px] tablet:text-[40px]">
          Lahiruni <HandNote>our {displayName} ♡</HandNote>
        </h2>
        <p className="text-xs">Collecting little joys. Growing at my own pace.</p>
        <span className="mt-3 flex items-center justify-center gap-[5px] text-[9px] leading-[1.6] text-primary tablet:justify-start">
          <Heart aria-hidden className="size-3" /> Made with love by your two best friends
        </span>
      </div>
      <SignOutButton className="tablet:ml-auto" />
    </div>
  );
}
