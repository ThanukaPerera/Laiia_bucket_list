"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

import { usePhotoDraft } from "@/hooks/use-photo-draft";
import { useSave } from "@/hooks/use-save";
import { saveMemory } from "@/lib/actions/memories";
import { collections, type Collection, type Memory } from "@/lib/schemas";
import { uploadPhotos } from "@/lib/upload-photos";

import { InlineFeedback, JoyButton, JoyField, JoyInput, JoySelect, JoyTextarea } from "../../atoms";
import { JoyDialog, PhotoUploader } from "../../molecules";

type MemoryFormDialogProps = {
  open: boolean;
  /** The memory to edit, or null to add one. */
  memory: Memory | null;
  defaultCollection: Collection;
  onClose: () => void;
};

export function MemoryFormDialog({ open, memory, defaultCollection, onClose }: MemoryFormDialogProps) {
  return (
    <JoyDialog
      open={open}
      onClose={onClose}
      title={memory ? "Edit this memory" : "Keep a little memory"}
      description="Add your photographs and the story behind them. Only you and Thanuka can see your scrapbook."
    >
      <MemoryForm memory={memory} defaultCollection={defaultCollection} onSaved={onClose} />
    </JoyDialog>
  );
}

type MemoryFormProps = Pick<MemoryFormDialogProps, "memory" | "defaultCollection"> & {
  onSaved: () => void;
};

function MemoryForm({ memory, defaultCollection, onSaved }: MemoryFormProps) {
  const [title, setTitle] = useState(memory?.title ?? "");
  const [happenedOn, setHappenedOn] = useState(memory?.happenedOn ?? "");
  const [story, setStory] = useState(memory?.story ?? "");
  const [collection, setCollection] = useState(memory?.collection ?? defaultCollection);
  const photos = usePhotoDraft();
  const { pending, result, save } = useSave();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(async () => {
          const newPhotoPaths = await uploadPhotos(photos.pending.map((photo) => photo.file));
          return saveMemory({
            id: memory?.id ?? null,
            title,
            happenedOn,
            story,
            collection,
            newPhotoPaths,
            removedPhotoIds: photos.removedPhotoIds,
          });
        }, onSaved);
      }}
    >
      <PhotoUploader existing={memory?.photos ?? []} draft={photos} disabled={pending} />
      <JoyField>
        Memory title
        <JoyInput
          required
          maxLength={140}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Give this little moment a name"
        />
      </JoyField>
      <JoyField>
        When was it?
        <JoyInput type="date" value={happenedOn} onChange={(event) => setHappenedOn(event.target.value)} />
      </JoyField>
      <JoyField>
        The story behind it
        <JoyTextarea
          maxLength={10000}
          value={story}
          onChange={(event) => setStory(event.target.value)}
          placeholder="What made this day worth keeping?"
        />
      </JoyField>
      <JoySelect label="Collection" value={collection} options={collections} onChange={setCollection} />
      <JoyButton type="submit" pending={pending}>
        Keep this memory <Heart aria-hidden className="size-[15px]" />
      </JoyButton>
      <div className="mt-3">
        <InlineFeedback result={result} />
      </div>
    </form>
  );
}
