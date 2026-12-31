"use client";

import { Heart, Mail } from "lucide-react";
import { useState } from "react";

import { useEarlyText } from "@/hooks/use-early-text";
import { useSave } from "@/hooks/use-save";
import { saveSurprise } from "@/lib/actions/surprises";
import {
  ribbons,
  type ActionResult,
  type Flowers,
  type Ribbon,
  type StudioSurprise,
  type SurpriseInput,
} from "@/lib/schemas";
import { isoToColomboInput } from "@/lib/time";

import {
  Eyebrow,
  InlineFeedback,
  JoyButton,
  JoyField,
  JoyInput,
  JoySelect,
  JoyTextarea,
  SmallNote,
} from "../../atoms";
import { BouquetPreview, FlowerPicker } from "../../molecules";

type SurpriseFormProps = {
  /** The surprise to edit, or null to write a new one. */
  surprise: StudioSurprise | null;
  onSaved: (result: ActionResult) => void;
  onCancel: () => void;
};

const panelClasses = "rounded-[8px] border bg-card p-6 tablet:p-[30px]";
const headingClasses = "mt-2.5 mb-5 text-[29px] leading-[1.15] tablet:text-[32px]";

export function SurpriseForm({ surprise, onSaved, onCancel }: SurpriseFormProps) {
  const [flowers, setFlowers] = useState<Flowers>(
    surprise?.flowers ?? { "Pink tulips": 3, "White roses": 2, Daisies: 1 },
  );
  const [ribbon, setRibbon] = useState<Ribbon>(surprise?.ribbon ?? "Dusty rose");
  const [title, setTitle] = useState(surprise?.title ?? "");
  const [letter, setLetter] = useState(surprise?.letter ?? "");
  const [signature, setSignature] = useState(surprise?.signature ?? "");
  const [opensAt, setOpensAt] = useState(surprise?.opensAt ? isoToColomboInput(surprise.opensAt) : "");
  const titleRef = useEarlyText(title, setTitle);
  const letterRef = useEarlyText<HTMLTextAreaElement>(letter, setLetter);
  const signatureRef = useEarlyText(signature, setSignature);
  const opensAtRef = useEarlyText(opensAt, setOpensAt);
  const { pending, result, save } = useSave();

  function submit(status: SurpriseInput["status"]) {
    save(async () => {
      const saved = await saveSurprise({
        id: surprise?.id ?? null,
        flowers,
        ribbon,
        title,
        letter,
        signature,
        opensAt,
        status,
      });
      if (saved.ok) onSaved(saved);
      return saved;
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit("scheduled");
      }}
      className="grid items-start gap-5 tablet:grid-cols-2 tablet:gap-[26px]"
    >
      <section className={panelClasses}>
        <Eyebrow>01 · A LITTLE BOUQUET</Eyebrow>
        <h2 className={headingClasses}>Pick her flowers</h2>
        <SmallNote>A few of her favourites, arranged with love.</SmallNote>
        <FlowerPicker value={flowers} onChange={setFlowers} />
        <JoySelect
          label="A ribbon to tie it together"
          value={ribbon}
          options={ribbons}
          onChange={setRibbon}
        />
        <BouquetPreview flowers={flowers} ribbon={ribbon} />
      </section>

      <section className={panelClasses}>
        <Eyebrow>02 · WORDS TO KEEP</Eyebrow>
        <h2 className={headingClasses}>Write her a little letter</h2>
        <JoyField>
          Letter title
          <JoyInput
            ref={titleRef}
            maxLength={140}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="A little love, just because"
          />
        </JoyField>
        <JoyField>
          Dear Layya...
          <JoyTextarea
            ref={letterRef}
            maxLength={20000}
            value={letter}
            onChange={(event) => setLetter(event.target.value)}
            placeholder="Tell her something she’ll love to hear..."
            className="min-h-60"
          />
        </JoyField>
        <JoyField>
          With love from
          <JoyInput
            ref={signatureRef}
            maxLength={80}
            value={signature}
            onChange={(event) => setSignature(event.target.value)}
            placeholder="Your name"
          />
        </JoyField>
        <JoyField>
          A special day to open it
          <JoyInput
            ref={opensAtRef}
            type="datetime-local"
            value={opensAt}
            onChange={(event) => setOpensAt(event.target.value)}
          />
        </JoyField>
        <SmallNote>
          This is Sri Lankan time (Asia/Colombo). Until then, Layya sees only that a surprise is coming, and its
          date.
        </SmallNote>
        <div className="mt-4 flex flex-col flex-wrap gap-2.5 tablet:flex-row tablet:items-center">
          <JoyButton variant="outline" pending={pending} onClick={() => submit("draft")}>
            <Mail aria-hidden className="size-3.5" />
            {surprise?.state === "scheduled" ? "Move back to drafts" : "Save draft"}
          </JoyButton>
          <JoyButton type="submit" disabled={pending}>
            <Heart aria-hidden className="size-3.5" />
            {surprise?.state === "scheduled" ? "Update surprise" : "Schedule surprise"}
          </JoyButton>
          {surprise && (
            <JoyButton variant="outline" disabled={pending} onClick={onCancel}>
              Cancel
            </JoyButton>
          )}
        </div>
        <div className="mt-3">
          <InlineFeedback result={result} />
        </div>
      </section>
    </form>
  );
}
