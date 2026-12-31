import { Flower2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { Eyebrow, HandNote, LoginForm } from "@/components";

export const metadata: Metadata = { title: "Come on in" };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-10">
      <Image
        src="/blooming-garden.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[75%_60%] opacity-60 mix-blend-multiply tablet:opacity-100"
      />
      <section className="relative w-full max-w-[400px] rounded-[8px] border bg-card/95 p-7 shadow-paper tablet:p-9 desktop:mr-[45%]">
        <Flower2 aria-hidden strokeWidth={1.2} className="mb-5 size-9 text-primary" />
        <Eyebrow>A LITTLE LOVE, A THOUSAND LITTLE JOYS</Eyebrow>
        <h1 className="mt-3 text-[40px] leading-[1.04]">
          Layya’s <em>Little Joys</em>
        </h1>
        <HandNote className="mt-2">a private little world. come on in ♡</HandNote>
        <LoginForm />
      </section>
    </main>
  );
}
