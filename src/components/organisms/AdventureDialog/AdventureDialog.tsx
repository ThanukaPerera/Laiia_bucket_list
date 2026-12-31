"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { usePhotoDraft } from "@/hooks/use-photo-draft";
import { useSave } from "@/hooks/use-save";
import { deleteAdventure, saveAdventureEntry } from "@/lib/actions/adventures";
import type { Adventure } from "@/lib/schemas";
import { uploadPhotos } from "@/lib/upload-photos";

import { InlineFeedback, JoyButton, JoyField, JoyTextarea, SmallNote } from "../../atoms";
import { ConfirmDelete, JoyDialog, PhotoStack, PhotoUploader } from "../../molecules";

type AdventureDialogProps = { adventure: Adventure | null; onClose: () => void; readOnly?: boolean };

export function AdventureDialog({ adventure, onClose, readOnly = false }: AdventureDialogProps) {
  if (!adventure) return null;

  return (
    <JoyDialog
      open
      onClose={onClose}
      eyebrow={`${adventure.category} · Little adventure ${adventure.number}`}
      title={adventure.title}
      description={
        adventure.description ||
        "Make a little time for this. There’s no right way to make a happy memory."
      }
    >
      {readOnly ? (
        <AdventureStory adventure={adventure} />
      ) : (
        <AdventureForm key={adventure.id} adventure={adventure} onClose={onClose} />
      )}
    </JoyDialog>
  );
}

function AdventureStory({ adventure }: { adventure: Adventure }) {
  return (
    <>
      <PhotoStack photos={adventure.photos} title={adventure.title} />
      {adventure.reflection && (
        <p className="text-sm wrap-anywhere whitespace-pre-line text-foreground">{adventure.reflection}</p>
      )}
      <SmallNote>{adventure.completed ? "She made this memory." : "Still a little joy waiting."}</SmallNote>
    </>
  );
}

function AdventureForm({ adventure, onClose }: { adventure: Adventure; onClose: () => void }) {
  const [reflection, setReflection] = useState(adventure.reflection);
  const photos = usePhotoDraft();
  const { pending, result, save } = useSave();

  function saveEntry(completed: boolean) {
    save(async () => {
      const newPhotoPaths = await uploadPhotos(photos.pending.map((photo) => photo.file));
      return saveAdventureEntry({
        adventureId: adventure.id,
        reflection,
        completed,
        newPhotoPaths,
        removedPhotoIds: photos.removedPhotoIds,
      });
    }, photos.reset);
  }

  return (
    <>
      <JoyField className="my-0">
        How did it feel?
        <JoyTextarea
          value={reflection}
          maxLength={10000}
          disabled={pending}
          onChange={(event) => setReflection(event.target.value)}
          placeholder="The little details I want to remember..."
        />
      </JoyField>
      <PhotoUploader existing={adventure.photos} draft={photos} disabled={pending} />
      <div className="flex flex-col flex-wrap gap-2.5 tablet:flex-row tablet:items-center">
        <JoyButton variant="outline" pending={pending} onClick={() => saveEntry(adventure.completed)}>
          Save my reflection
        </JoyButton>
        <JoyButton disabled={pending} onClick={() => saveEntry(!adventure.completed)}>
          <Check aria-hidden className="size-[15px]" />
          {adventure.completed ? "Mark not completed" : "I made this memory"}
        </JoyButton>
        {adventure.isCustom && (
          <ConfirmDelete
            label="Remove adventure"
            title="Remove this adventure?"
            description="Its reflection and photographs will be deleted too. This can’t be undone."
            disabled={pending}
            onConfirm={() => save(() => deleteAdventure(adventure.id), onClose)}
          />
        )}
      </div>
      <InlineFeedback result={result} />
      <SmallNote>Only you and Thanuka can see your reflections and photographs.</SmallNote>
    </>
  );
}
