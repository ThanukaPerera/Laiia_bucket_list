import { ArrowRight, Flower2, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Eyebrow, HandNote, JoyButton } from "../../atoms";

/** `name` is a slot so that it can stream in while the rest shows straight away. */
export function WelcomeHero({ name }: { name: React.ReactNode }) {
  return (
    <section className="relative mt-5 min-h-[600px] overflow-hidden rounded-[7px] bg-muted tablet:mt-8 tablet:min-h-[475px] wide:min-h-[510px]">
      <div className="absolute right-0 bottom-0 h-[54%] w-full mix-blend-multiply tablet:h-full tablet:w-[76%]">
        <Image
          src="/blooming-garden.png"
          alt="A delicate watercolor garden of blush tulips, peonies and daisies"
          fill
          preload
          sizes="(min-width: 761px) 900px, 100vw"
          className="object-cover object-[75%_65%] tablet:object-[80%_56%]"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--background)_45%,color-mix(in_oklch,var(--background)_10%,transparent)_67%,transparent)] tablet:bg-[linear-gradient(90deg,var(--background)_3%,color-mix(in_oklch,var(--background)_96%,transparent)_23%,color-mix(in_oklch,var(--background)_10%,transparent)_65%,transparent)]"
      />

      <div className="relative z-[1] px-[23px] py-[29px] tablet:px-10 tablet:pt-[45px] tablet:pb-[30px] wide:pt-[50px]">
        <Eyebrow className="flex items-center gap-[7px] text-[7px] tracking-[1px] tablet:text-[9px] tablet:tracking-[1.55px]">
          <span aria-hidden className="size-[5px] rounded-full bg-sage" />
          YOUR OWN LITTLE CORNER OF THE WORLD
        </Eyebrow>
        <h1 className="mt-[22px] mb-[17px] text-[53px] leading-[1.04] tracking-[-1px] tablet:mt-5 tablet:text-[65px] tablet:tracking-[-1.7px] wide:text-[72px]">
          Dear {name},
          <br />
          your story is still
          <br />
          <em className="text-primary">blooming.</em>
          <span
            aria-hidden
            className="ml-2.5 inline-block rotate-12 align-middle text-[28px] text-sage tablet:ml-[17px] tablet:text-[33px]"
          >
            ✳
          </span>
        </h1>
        <p className="mb-[23px] max-w-[280px] text-[11px] leading-[1.9] tablet:max-w-none tablet:text-xs">
          There are so many beautiful things waiting for you.
          <br className="hidden tablet:block" /> Let’s discover them, one little moment at a time.
        </p>
        <JoyButton asChild className="text-[10px] tablet:text-[11px]">
          <Link href="/adventures">
            Let’s make little memories <ArrowRight aria-hidden />
          </Link>
        </JoyButton>
        <HandNote className="mt-[17px] -rotate-2 text-[17px] tablet:text-[19px]">
          a little world, made with so much love <Heart aria-hidden className="size-3.5" />
        </HandNote>
      </div>

      <span className="absolute bottom-[26px] left-[22px] z-[1] -rotate-[8deg] font-hand text-xl text-rose-ink tablet:right-[97px] tablet:bottom-[57px] tablet:left-auto tablet:text-2xl">
        there is beauty in becoming.
      </span>
      <div className="absolute right-[17px] bottom-[27px] z-[1] flex size-[69px] rotate-[13deg] flex-col items-center justify-center gap-1.5 rounded-full border border-sage text-sage tablet:top-[29px] tablet:right-[26px] tablet:bottom-auto tablet:size-[89px]">
        <Flower2 aria-hidden strokeWidth={1.2} className="size-[23px]" />
        <span className="text-center text-[6px] leading-[1.6] tracking-[1px] tablet:text-[7px]">
          GROW AT
          <br />
          YOUR OWN PACE
        </span>
      </div>
    </section>
  );
}
