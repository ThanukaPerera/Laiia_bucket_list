import Image from "next/image";

import { HandNote } from "../../atoms";

export function GardenBanner() {
  return (
    <div className="relative mt-[25px] mb-[38px] min-h-[380px] overflow-hidden rounded-[8px] bg-secondary tablet:min-h-[285px]">
      <div className="absolute right-0 bottom-0 h-[65%] w-full opacity-65 mix-blend-multiply tablet:h-full tablet:w-[65%] tablet:opacity-100">
        <Image
          src="/blooming-garden.png"
          alt="Blush flowers painted on ivory paper"
          fill
          sizes="(min-width: 761px) 760px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="relative p-[25px] tablet:p-[35px]">
        <HandNote>picked with love, kept forever.</HandNote>
        <h2 className="my-3 text-[37px] leading-[1.15] tablet:text-[43px]">
          A little garden,
          <br />
          full of love for you.
        </h2>
        <p className="max-w-[230px] text-[11px] tablet:max-w-none tablet:text-xs">
          Some surprises are ready. Some are still growing.
          <br />
          All of them are made with you in mind.
        </p>
      </div>
    </div>
  );
}
