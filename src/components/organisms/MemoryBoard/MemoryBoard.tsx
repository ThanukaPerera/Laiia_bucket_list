"use client";

import { Camera, Heart, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { useResetOnLeave } from "@/hooks/use-reset-on-leave";
import { useUrlFilter } from "@/hooks/use-url-filter";
import { collections, type Memory } from "@/lib/schemas";
import { formatPlainDate } from "@/lib/time";

import { HandNote, JoyButton } from "../../atoms";
import { FeatureNote, FilterPills, JoyDialog, MemoryPolaroid, PageIntro } from "../../molecules";
import { MemoryDialog } from "../MemoryDialog";
import { MemoryFormDialog } from "../MemoryFormDialog";

/** Shown only until the first memory is added. */
const inspiration = [
  {
    title: "A slow little morning",
    image: "/little-moments.png",
    note: "Coffee, a quiet page, and a moment just for me.",
  },
  {
    title: "Flowers, just because",
    image: "/blooming-garden.png",
    note: "A little reminder to notice the beautiful things.",
  },
];

const filters = ["All memories", ...collections] as const;
const filterOptions = filters.map((value) => ({ value, label: value }));

type View =
  | { kind: "none" }
  | { kind: "add" }
  | { kind: "read" | "edit"; id: string }
  | { kind: "inspiration"; index: number };

type MemoryBoardProps = { memories: Memory[]; readOnly?: boolean };

export function MemoryBoard({ memories, readOnly = false }: MemoryBoardProps) {
  const [collection, setCollection] = useUrlFilter("collection", filters);
  const [view, setView] = useState<View>({ kind: "none" });
  const close = () => setView({ kind: "none" });
  useResetOnLeave(close);

  const findMemory = (kind: "read" | "edit") =>
    view.kind === kind ? (memories.find((memory) => memory.id === view.id) ?? null) : null;
  const editing = findMemory("edit");
  const inspired = view.kind === "inspiration" ? inspiration[view.index] : undefined;

  const visible = memories.filter(
    (memory) => collection === "All memories" || memory.collection === collection,
  );
  const showInspiration = !readOnly && memories.length === 0 && collection !== "Our Little Adventures";

  return (
    <>
      {!readOnly && (
        <>
          <PageIntro
            eyebrow="THE DAYS WE’LL KEEP"
            title="Little Memories"
            description="The laughs, the sunsets, the us. Keep the little things close."
          >
            <JoyButton onClick={() => setView({ kind: "add" })} className="shrink-0">
              <Plus aria-hidden /> Add a little memory
            </JoyButton>
          </PageIntro>
          <FeatureNote title="Your own little scrapbook.">
            Upload your photographs, add dates and notes, and collect your favourite days. Only you and Thanuka can see them.
            {memories.length === 0 && " The pictures below are just inspiration until you add your first."}
          </FeatureNote>
        </>
      )}
      <FilterPills
        label="Filter by collection"
        options={filterOptions}
        value={collection}
        onChange={setCollection}
      />

      <div className="grid items-start gap-[30px] px-1.5 py-[15px] tablet:grid-cols-3 tablet:gap-7 tablet:px-0 tablet:py-5">
        {visible.map((memory) => (
          <MemoryPolaroid
            key={memory.id}
            image={memory.photos[0] ? { src: memory.photos[0].url, isPrivate: true } : null}
            eyebrow={memory.happenedOn ? formatPlainDate(memory.happenedOn) : memory.collection}
            title={memory.title}
            note={memory.story}
            onOpen={() => setView({ kind: "read", id: memory.id })}
          />
        ))}
        {showInspiration &&
          inspiration.map((example, index) => (
            <MemoryPolaroid
              key={example.title}
              image={{ src: example.image, isPrivate: false }}
              eyebrow="Inspiration · Not a personal photo"
              title={example.title}
              note={example.note}
              onOpen={() => setView({ kind: "inspiration", index })}
            />
          ))}
        {!readOnly && (
          <div className="flex flex-col items-center gap-5 rounded-sm border border-dashed bg-secondary px-[22px] py-[38px] text-center tablet:mt-[15px]">
            <Camera aria-hidden strokeWidth={1} className="size-[35px] text-primary" />
            <h2 className="text-3xl leading-[1.15]">
              {collection === "Our Little Adventures" ? "Our Little Adventures" : "Your next happy memory"}
            </h2>
            <p className="text-[11px]">
              Your December girls’ trip belongs here.
              <br />
              The inside jokes. The blurry photographs.
              <br />
              All the little things that made it us.
            </p>
            <JoyButton variant="outline" onClick={() => setView({ kind: "add" })}>
              {memories.length === 0 ? "Start your scrapbook" : "Add another memory"}{" "}
              <Heart aria-hidden className="size-3.5" />
            </JoyButton>
            <HandNote>here’s to a thousand more.</HandNote>
          </div>
        )}
        {readOnly && visible.length === 0 && <HandNote>no memories here yet.</HandNote>}
      </div>

      <MemoryFormDialog
        open={view.kind === "add" || editing !== null}
        memory={editing}
        defaultCollection={collection === "All memories" ? "Everyday little joys" : collection}
        onClose={close}
      />
      <MemoryDialog
        memory={findMemory("read")}
        onClose={close}
        readOnly={readOnly}
        onEdit={() => view.kind === "read" && setView({ kind: "edit", id: view.id })}
      />
      {inspired && (
        <JoyDialog
          open
          onClose={close}
          title={inspired.title}
          description={`${inspired.note} This is an inspiration image, not a personal memory.`}
          media={
            <Image
              src={inspired.image}
              alt={inspired.title}
              width={1536}
              height={1024}
              sizes="590px"
              className="h-auto w-full rounded-xs"
            />
          }
        >
          {null}
        </JoyDialog>
      )}
    </>
  );
}
