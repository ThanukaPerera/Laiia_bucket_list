import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";

import { HandNote, JoyButton } from "../../atoms";

export function PrivacyPanel() {
  return (
    <section className="flex flex-col items-start justify-center gap-5 rounded-[8px] border bg-sage-light p-6 tablet:p-[30px]">
      <Heart aria-hidden strokeWidth={1.2} className="size-[27px] text-sage" />
      <h2 className="text-[29px] leading-[1.15] tablet:text-[32px]">This little corner is yours.</h2>
      <p className="text-xs">
        Your thoughts. Your reflections. Your little victories.
      </p>
      <JoyButton asChild variant="outline">
        <Link href="/adventures">
          Visit my little adventures <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </JoyButton>
      <HandNote>a safe little place to be you.</HandNote>
    </section>
  );
}
