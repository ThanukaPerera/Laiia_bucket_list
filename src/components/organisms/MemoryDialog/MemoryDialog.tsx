"use client";

import { Pencil } from "lucide-react";

import { useSave } from "@/hooks/use-save";
import { deleteMemory } from "@/lib/actions/memories";
import type { Memory } from "@/lib/schemas";
import { formatPlainDate } from "@/lib/time";

import { InlineFeedback, JoyButton } from "../../atoms";
import { ConfirmDelete, JoyDialog, PhotoStack } from "../../molecules";

type MemoryDialogProps = {
  memory: Memory | null;
  onClose: () => void;
  onEdit: () => void;
  readOnly?: boolean;
};

export function MemoryDialog({ memory, onClose, onEdit, readOnly = false }: MemoryDialogProps) {
  const { pending, result, save } = useSave();
  if (!memory) return null;

  return (
    <JoyDialog
      open
      onClose={onClose}
      eyebrow={memory.collection}
      title={memory.title}
      description={memory.happenedOn ? formatPlainDate(memory.happenedOn) : "A little moment worth keeping"}
    >
      <PhotoStack photos={memory.photos} title={memory.title} />
      {memory.story && (
        <p className="text-sm wrap-anywhere whitespace-pre-line text-foreground">{memory.story}</p>
      )}
      {!readOnly && (
        <div className="flex flex-col flex-wrap gap-2.5 tablet:flex-row">
          <JoyButton onClick={onEdit} disabled={pending}>
            <Pencil aria-hidden className="size-3.5" /> Edit memory
          </JoyButton>
          <ConfirmDelete
            label="Delete memory"
            title="Delete this memory?"
            description="Its story and photographs will be deleted too. This can’t be undone."
            disabled={pending}
            onConfirm={() => save(() => deleteMemory(memory.id), onClose)}
          />
        </div>
      )}
      <InlineFeedback result={result} />
    </JoyDialog>
  );
}
