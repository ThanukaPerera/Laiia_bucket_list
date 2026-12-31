import type { Metadata } from "next";
import { Suspense } from "react";

import {
  AddAdventureDialog,
  AdventureBoard,
  FeatureNote,
  Journey,
  LoadingBloom,
  PageIntro,
} from "@/components";
import { getAdventures } from "@/lib/data";

export const metadata: Metadata = {
  title: "Little Adventures",
  description:
    "Lahiruni’s little adventures: friendship, music, cozy moments and self-love, at your own pace.",
};

export default function AdventuresPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="ONE LITTLE JOY AT A TIME"
        title="Little Adventures"
        description="Lahiruni’s bucket list. Not a to-do list, but a little invitation to live."
      >
        <AddAdventureDialog />
      </PageIntro>
      <Suspense
        fallback={
          <>
            <Journey compact />
            <LoadingBloom />
          </>
        }
      >
        <Adventures />
      </Suspense>
    </div>
  );
}

async function Adventures() {
  const adventures = await getAdventures();
  const completed = adventures.filter((adventure) => adventure.completed).length;

  return (
    <>
      <Journey compact progress={{ total: adventures.length, completed }} />
      <FeatureNote title="At your own pace.">
        Choose an adventure, add photos, and write about how it felt. Only you and Thanuka can see
        your reflections.
      </FeatureNote>
      <AdventureBoard adventures={adventures} />
    </>
  );
}
