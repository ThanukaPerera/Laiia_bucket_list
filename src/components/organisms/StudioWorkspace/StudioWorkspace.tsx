"use client";

import { useRef, useState } from "react";

import { useResetOnLeave } from "@/hooks/use-reset-on-leave";
import type { ActionResult, StudioSurprise } from "@/lib/schemas";

import { InlineFeedback } from "../../atoms";
import { LetterDialog } from "../LetterDialog";
import { SurpriseForm } from "../SurpriseForm";
import { SurpriseList } from "../SurpriseList";

type StudioWorkspaceProps = {
  surprises: StudioSurprise[];
  /** Says who can change the letters in the list. */
  listNote: string;
};

export function StudioWorkspace({ surprises, listNote }: StudioWorkspaceProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [readingId, setReadingId] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<ActionResult | null>(null);
  // Changing the key gives a fresh, empty form after each save.
  const [formKey, setFormKey] = useState(0);
  useResetOnLeave(() => setReadingId(null));

  function startForm(id: string | null) {
    setEditingId(id);
    setFormKey((key) => key + 1);
  }

  return (
    <>
      <div ref={topRef} className="scroll-mt-6 not-empty:mb-4">
        <InlineFeedback result={lastSaved} />
      </div>
      <SurpriseForm
        key={formKey}
        surprise={surprises.find((surprise) => surprise.id === editingId) ?? null}
        onSaved={(result) => {
          setLastSaved(result);
          startForm(null);
          topRef.current?.scrollIntoView({ behavior: "smooth" });
        }}
        onCancel={() => startForm(null)}
      />
      <SurpriseList
        surprises={surprises}
        note={listNote}
        onEdit={(id) => {
          setLastSaved(null);
          startForm(id);
          topRef.current?.scrollIntoView({ behavior: "smooth" });
        }}
        onRead={setReadingId}
        onDeleted={(id) => {
          if (id === editingId) startForm(null);
        }}
      />
      <LetterDialog
        letter={surprises.find((surprise) => surprise.id === readingId) ?? null}
        onClose={() => setReadingId(null)}
      />
    </>
  );
}
