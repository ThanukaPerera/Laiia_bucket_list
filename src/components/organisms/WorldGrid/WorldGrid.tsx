import { Camera, Flower2, Heart } from "lucide-react";
import Image from "next/image";

import { HandNote, PictureTape } from "../../atoms";
import { SectionHeading, WorldCard } from "../../molecules";

const sizes = "(min-width: 761px) 400px, 100vw";

function PhotoNote({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute bottom-4 left-5 -rotate-3 bg-background/85 px-[7px] font-hand text-[21px]">
      {children}
    </span>
  );
}

export function WorldGrid() {
  return (
    <section>
      <SectionHeading eyebrow="A FEW OF YOUR FAVOURITE THINGS" title="Welcome to your little world">
        <HandNote className="text-xl tablet:-rotate-4 tablet:text-[23px]">find your kind of happy ♡</HandNote>
      </SectionHeading>
      <div className="grid gap-5 tablet:grid-cols-3 tablet:gap-4 desktop:gap-[23px]">
        <WorldCard
          href="/adventures"
          title="Little Adventures"
          description={
            <>
              36 little ways to fall in love with life.
              <br />
              Your next happy moment is waiting.
            </>
          }
          label="YOUR BUCKET LIST"
          icon={<Heart strokeWidth={1.4} className="size-[21px]" />}
        >
          <Image
            src="/little-moments.png"
            alt="Coffee, a journal and pink tulips on a sunlit table"
            fill
            sizes={sizes}
            className="object-cover object-[45%_60%] saturate-[.72]"
          />
          <PictureTape />
          <PhotoNote>little things, big feelings</PhotoNote>
        </WorldCard>

        <WorldCard
          href="/flowers"
          title="Flowers for You"
          description={
            <>
              Flowers that never fade. Words to keep.
              <br />
              Little surprises from your favourite people.
            </>
          }
          label="A GARDEN OF LOVE"
          icon={<Flower2 strokeWidth={1.4} className="size-[22px]" />}
        >
          <Image
            src="/blooming-garden.png"
            alt="A lovingly painted pink flower bouquet"
            fill
            sizes={sizes}
            className="scale-113 object-cover object-[90%_65%] mix-blend-multiply"
          />
          <PhotoNote>a little love, just for you</PhotoNote>
        </WorldCard>

        <WorldCard
          href="/memories"
          title="Little Memories"
          description={
            <>
              The laughs, the sunsets, the us.
              <br />A scrapbook of moments worth keeping.
            </>
          }
          label="YOUR HAPPY PLACE"
          icon={<Camera strokeWidth={1.4} className="size-[22px]" />}
          visualClassName="flex items-center justify-center bg-sage-light bg-[repeating-linear-gradient(0deg,transparent,transparent_21px,color-mix(in_oklch,var(--sage)_10%,transparent)_22px)]"
        >
          <div className="w-[205px] -rotate-[8deg] bg-card px-2 pt-2 pb-3.5 shadow-polaroid tablet:w-[182px]">
            <div className="relative h-[145px] tablet:h-[122px]">
              <Image
                src="/little-moments.png"
                alt="A cozy afternoon ready to become a memory"
                fill
                sizes="205px"
                className="object-cover object-left"
              />
            </div>
            <span className="block pt-1.5 text-center font-hand text-[19px]">the days we’ll keep ♡</span>
          </div>
          <div aria-hidden className="absolute top-[15px] right-8 rotate-15 text-5xl text-primary">
            ✿
          </div>
        </WorldCard>
      </div>
    </section>
  );
}
