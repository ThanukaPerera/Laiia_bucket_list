"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";

import { Eyebrow, HandNote, JoyButton } from "../../atoms";

const reminders = [
  "You don’t have to have everything figured out. Just enjoy being here.",
  "Your life is not on pause. Beautiful things are happening every day.",
  "Little by little, a beautiful life is being created.",
  "Buy yourself a flower. You don’t need a special occasion.",
];

export function ReminderCard() {
  const [index, setIndex] = useState(0);

  return (
    <section className="mt-[27px] mb-6 grid grid-cols-[25px_1fr] items-center gap-3 rounded-[7px] border bg-secondary px-5 py-6 tablet:mt-[38px] tablet:grid-cols-[35px_1fr] tablet:gap-[21px] tablet:px-[31px] tablet:py-[30px] desktop:grid-cols-[45px_1fr_auto]">
      <div aria-hidden className="text-3xl text-primary tablet:text-[42px]">
        ✿
      </div>
      <div>
        <Eyebrow className="text-[7px] tracking-[1.2px] tablet:text-[8px] tablet:tracking-[2px]">
          A LITTLE REMINDER FOR TODAY
        </Eyebrow>
        <blockquote
          aria-live="polite"
          className="mt-2.5 mb-[7px] max-w-[490px] font-serif text-[25px] leading-[1.2] tablet:text-[23px]"
        >
          “{reminders[index]}”
        </blockquote>
        <HandNote className="text-lg">you’re doing beautifully, love.</HandNote>
      </div>
      <JoyButton
        variant="outline"
        onClick={() => setIndex((index + 1) % reminders.length)}
        className="col-start-2 max-w-full justify-self-start bg-background p-[13px] text-[9px] tablet:text-[10px] desktop:col-start-3"
      >
        <Sparkles aria-hidden className="size-[15px]" /> I need a little happiness today!
      </JoyButton>
    </section>
  );
}
