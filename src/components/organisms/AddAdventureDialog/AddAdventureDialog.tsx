"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { useResetOnLeave } from "@/hooks/use-reset-on-leave";
import { useSave } from "@/hooks/use-save";
import { addAdventure } from "@/lib/actions/adventures";
import { categories, type Category } from "@/lib/schemas";

import { InlineFeedback, JoyButton, JoyField, JoyInput, JoySelect, JoyTextarea } from "../../atoms";
import { JoyDialog } from "../../molecules";

/** The "Add a little adventure" button and its form. */
export function AddAdventureDialog() {
  const [open, setOpen] = useState(false);
  useResetOnLeave(() => setOpen(false));

  return (
    <>
      <JoyButton onClick={() => setOpen(true)} className="shrink-0">
        <Plus aria-hidden /> Add a little adventure
      </JoyButton>
      <JoyDialog
        open={open}
        onClose={() => setOpen(false)}
        title="A little joy of your own"
        description="What is something you’d love to try?"
      >
        <AddAdventureForm onAdded={() => setOpen(false)} />
      </JoyDialog>
    </>
  );
}

function AddAdventureForm({ onAdded }: { onAdded: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("Self-love");
  const { pending, result, save } = useSave();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(() => addAdventure({ title, description, category }), onAdded);
      }}
    >
      <JoyField className="mt-0">
        Your adventure
        <JoyInput
          required
          maxLength={140}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Something that makes your heart happy"
        />
      </JoyField>
      <JoyField>
        A little description
        <JoyTextarea
          maxLength={1000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Why I’d love to do this..."
        />
      </JoyField>
      <JoySelect label="Category" value={category} options={categories} onChange={setCategory} />
      <JoyButton type="submit" pending={pending}>
        Add to my list <Plus aria-hidden className="size-[15px]" />
      </JoyButton>
      <div className="mt-3">
        <InlineFeedback result={result} />
      </div>
    </form>
  );
}
