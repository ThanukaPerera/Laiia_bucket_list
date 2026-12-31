"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

import { useEarlyText } from "@/hooks/use-early-text";
import { useSave } from "@/hooks/use-save";
import { saveProfile } from "@/lib/actions/profile";
import type { Profile } from "@/lib/schemas";

import { InlineFeedback, JoyButton, JoyField, JoyInput, JoyTextarea } from "../../atoms";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [note, setNote] = useState(profile.note);
  const nameRef = useEarlyText(displayName, setDisplayName);
  const noteRef = useEarlyText<HTMLTextAreaElement>(note, setNote);
  const { pending, result, save } = useSave();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(() => saveProfile({ displayName, note }));
      }}
      className="rounded-[8px] border bg-card p-6 tablet:p-[30px]"
    >
      <h2 className="mt-2.5 mb-5 text-[29px] leading-[1.15] tablet:text-[32px]">A little about me</h2>
      <JoyField>
        What shall we call you?
        <JoyInput
          ref={nameRef}
          required
          maxLength={40}
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
        />
      </JoyField>
      <JoyField>
        A little note to myself
        <JoyTextarea
          ref={noteRef}
          maxLength={2000}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </JoyField>
      <JoyButton type="submit" pending={pending}>
        Save my little corner <Heart aria-hidden className="size-3.5" />
      </JoyButton>
      <div className="mt-3">
        <InlineFeedback result={result} />
      </div>
    </form>
  );
}
