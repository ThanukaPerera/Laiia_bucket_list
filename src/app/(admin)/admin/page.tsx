import type { Metadata } from "next";
import { Suspense } from "react";

import {
  AdventureBoard,
  Journey,
  LoadingBloom,
  MemoryBoard,
  PageIntro,
  ProfileNote,
  SectionHeading,
} from "@/components";
import { getAdventures, getMemories, getProfile } from "@/lib/data";

export const metadata: Metadata = { title: "Layya’s little world" };

export default function AdminPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="LOOKING AFTER THE GARDEN"
        title="Layya’s little world"
        description="Everything she has kept here. You can look, but only she can change it."
      />
      <Suspense fallback={<LoadingBloom />}>
        <LayyasWorld />
      </Suspense>
    </div>
  );
}

async function LayyasWorld() {
  const [profile, memories, adventures] = await Promise.all([getProfile(), getMemories(), getAdventures()]);
  const completed = adventures.filter((adventure) => adventure.completed).length;

  return (
    <>
      <ProfileNote profile={profile} />
      <Journey compact progress={{ total: adventures.length, completed }} />
      <section className="my-10">
        <SectionHeading eyebrow="THE DAYS SHE’S KEEPING" title="Little Memories" />
        <MemoryBoard memories={memories} readOnly />
      </section>
      <section>
        <SectionHeading eyebrow="ONE LITTLE JOY AT A TIME" title="Little Adventures" />
        <AdventureBoard adventures={adventures} readOnly />
      </section>
    </>
  );
}
