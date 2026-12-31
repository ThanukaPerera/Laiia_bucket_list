import type { Metadata } from "next";
import { Suspense } from "react";

import { FeatureNote, LoadingBloom, PageIntro, StudioWorkspace } from "@/components";
import { getStudioSurprises } from "@/lib/data";

export const metadata: Metadata = { title: "The little studio" };

export default function AdminStudioPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="LOOKING AFTER THE GARDEN"
        title="The little studio"
        description="Write a surprise of your own, or look after the ones your friends have made."
      />
      <FeatureNote title="A surprise for Layya.">
        She can’t open this page. Until a surprise opens, she sees only its date.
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
      listNote="You can change or delete any of these, whoever wrote them, until they open."
    />
  );
}
