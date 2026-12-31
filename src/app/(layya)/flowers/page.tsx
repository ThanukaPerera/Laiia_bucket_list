import { Flower2 } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

import { FeatureNote, FlowerCollection, GardenBanner, LoadingBloom, PageIntro } from "@/components";
import { getFlowerCollection } from "@/lib/data";

export const metadata: Metadata = {
  title: "Flowers for You",
  description: "A little garden of lovingly written letters and bouquets from your favourite people.",
};

export default function FlowersPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="SOME LOVE NEVER STOPS BLOOMING"
        title="Flowers for You"
        description="Flowers that never fade. Little letters you can keep coming back to."
      />
      <FeatureNote title="Good things take time to bloom.">
        Your two friends make bouquets and write letters for you. Each surprise opens on its special day, in Sri
        Lankan time.
      </FeatureNote>
      <GardenBanner />
      <Suspense fallback={<LoadingBloom>Tending the garden...</LoadingBloom>}>
        <Flowers />
      </Suspense>
      <p className="flex items-center justify-center gap-2 px-2.5 py-[30px] text-center font-serif text-xl tablet:py-[38px] tablet:text-[23px]">
        <Flower2 aria-hidden className="size-[18px] shrink-0" />A bouquet is lovely. Being thought of is even
        lovelier.
      </p>
    </div>
  );
}

async function Flowers() {
  return <FlowerCollection {...await getFlowerCollection()} />;
}
