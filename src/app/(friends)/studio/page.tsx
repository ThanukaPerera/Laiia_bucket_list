import type { Metadata } from "next";
import { Suspense } from "react";

import { FeatureNote, LoadingBloom, PageIntro, StudioWorkspace } from "@/components";
import { getStudioSurprises } from "@/lib/data";

export const metadata: Metadata = {
  title: "Friends’ little studio",
  description: "Make a bouquet, write a loving letter, and plan a little flower surprise for Layya.",
};

export default function StudioPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="FROM YOUR GIRLS, WITH LOVE"
        title="Friends’ little studio"
        description="Make a little bouquet. Write a little love. Give her something to smile about."
      />
      <FeatureNote title="A secret from Layya.">
        She can’t open this page. Save a draft while you find the words, then choose the day your surprise
        opens.
      </FeatureNote>
      <Suspense fallback={<LoadingBloom>Gathering the flowers...</LoadingBloom>}>
        <Studio />
      </Suspense>
    </div>
  );
}

async function Studio() {
  return (
    <StudioWorkspace
      surprises={await getStudioSurprises()}
      listNote="You can both read these. Until they open, only the writer or Thanuka can change them."
    />
  );
}
