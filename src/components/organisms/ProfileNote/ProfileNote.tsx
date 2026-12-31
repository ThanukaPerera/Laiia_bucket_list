import type { Profile } from "@/lib/schemas";

import { Eyebrow, HandNote } from "../../atoms";

/** Layya's name and note, to read but not change. */
export function ProfileNote({ profile }: { profile: Profile }) {
  return (
    <section className="mb-7 rounded-[8px] border bg-secondary p-6 tablet:p-[30px]">
      <Eyebrow>HER NOTE TO HERSELF</Eyebrow>
      <h2 className="mt-2.5 text-[29px] leading-[1.15] tablet:text-[32px]">{profile.displayName}</h2>
      {profile.note ? (
        <p className="mt-3 text-sm wrap-anywhere whitespace-pre-line text-foreground">{profile.note}</p>
      ) : (
        <HandNote className="mt-3">nothing written yet.</HandNote>
      )}
    </section>
  );
}
