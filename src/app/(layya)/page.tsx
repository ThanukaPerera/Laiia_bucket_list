import type { Metadata } from "next";
import { Suspense } from "react";

import { Journey, ReminderCard, WelcomeHero, WorldGrid } from "@/components";
import { getJourney, getProfile } from "@/lib/data";
import { DEFAULT_NAME } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "A little world for Layya",
  description: "A personal diary of friendship, flowers, little adventures and a thousand little joys.",
};

export default function HomePage() {
  return (
    <>
      <WelcomeHero
        name={
          <Suspense fallback={DEFAULT_NAME}>
            <DisplayName />
          </Suspense>
        }
      />
      <Suspense fallback={<Journey />}>
        <LayyaJourney />
      </Suspense>
      <WorldGrid />
      <ReminderCard />
    </>
  );
}

async function DisplayName() {
  return (await getProfile()).displayName;
}

async function LayyaJourney() {
  return <Journey progress={await getJourney()} />;
}
