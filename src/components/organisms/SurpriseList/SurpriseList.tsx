"use client";

import { BookOpen, Pencil } from "lucide-react";

import { useSave } from "@/hooks/use-save";
import { deleteSurprise } from "@/lib/actions/surprises";
import type { StudioSurprise } from "@/lib/schemas";
import { formatColomboDateTime } from "@/lib/time";

import { Eyebrow, InlineFeedback, JoyButton, SmallNote } from "../../atoms";
import { ConfirmDelete, SectionHeading } from "../../molecules";

const stateLabels: Record<StudioSurprise["state"], string> = {
  draft: "Draft",
  scheduled: "Still growing",
  ready: "Ready for her to open",
  opened: "Opened with love",
};

type SurpriseListProps = {
  surprises: StudioSurprise[];
  note: string;
  onEdit: (id: string) => void;
  onRead: (id: string) => void;
  onDeleted: (id: string) => void;
};

export function SurpriseList({ surprises, note, onEdit, onRead, onDeleted }: SurpriseListProps) {
  const { pending, result, save } = useSave();

  return (
    <section className="mt-12">
      <SectionHeading eyebrow="THE GARDEN SO FAR" title="Letters and bouquets">
        <SmallNote>{note}</SmallNote>
      </SectionHeading>
      {surprises.length === 0 ? (
        <p className="rounded-[8px] border border-dashed p-10 text-center text-xs">
          Nothing planted yet. Your drafts and scheduled surprises will appear here.
        </p>
      ) : (
        <ul className="grid gap-4">
          {surprises.map((surprise) => (
            <li
              key={surprise.id}
              className="flex flex-col justify-between gap-4 rounded-[8px] border bg-card p-5 tablet:flex-row tablet:items-center"
            >
              <div className="min-w-0">
                <Eyebrow className="uppercase">{stateLabels[surprise.state]}</Eyebrow>
                <h3 className="mt-1.5 text-2xl leading-tight wrap-anywhere">
                  {surprise.title || "Untitled letter"}
                </h3>
                <p className="text-[11px]">
                  {[
                    surprise.signature && `From ${surprise.signature}`,
                    surprise.opensAt
                      ? `${formatColomboDateTime(surprise.opensAt)}, Sri Lankan time`
                      : "No date chosen yet",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <JoyButton variant="outline" onClick={() => onRead(surprise.id)}>
                  <BookOpen aria-hidden className="size-3.5" /> Read
                </JoyButton>
                {surprise.canEdit && (
                  <>
                    <JoyButton variant="outline" onClick={() => onEdit(surprise.id)}>
                      <Pencil aria-hidden className="size-3.5" /> Edit
                    </JoyButton>
                    <ConfirmDelete
                      label="Delete"
                      title="Delete this surprise?"
                      description="The letter and its bouquet will be gone for good."
                      disabled={pending}
                      onConfirm={() =>
                        save(() => deleteSurprise(surprise.id), () => onDeleted(surprise.id))
                      }
                    />
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3">
        <InlineFeedback result={result} />
      </div>
    </section>
  );
}
