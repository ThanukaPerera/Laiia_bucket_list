import type { Metadata } from "next";
import { Suspense } from "react";

import { Journey, LoadingBloom, PageIntro, PrivacyPanel, ProfileCard, ProfileForm } from "@/components";
import { getJourney, getProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: "My Profile",
  description: "Your own little corner: your profile, private reflections and your journey of little joys.",
};

export default function ProfilePage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <PageIntro
        eyebrow="BEAUTIFULLY, UNAPOLOGETICALLY YOU"
        title="My little corner"
        description="A space to be yourself, and to celebrate the person you’re becoming."
      />
      <Suspense fallback={<LoadingBloom />}>
        <Profile />
      </Suspense>
    </div>
  );
}

async function Profile() {
  const [profile, journey] = await Promise.all([getProfile(), getJourney()]);

  return (
    <>
      <ProfileCard displayName={profile.displayName} />
      <Journey progress={journey} />
      <div className="grid gap-5 tablet:grid-cols-2 tablet:gap-[26px]">
        <ProfileForm profile={profile} />
        <PrivacyPanel />
      </div>
    </>
  );
}
