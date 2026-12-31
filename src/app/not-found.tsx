import Link from "next/link";

import { HandNote, JoyButton } from "@/components";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-5 text-center">
      <div className="flex flex-col items-center gap-4">
        <HandNote>a little lost?</HandNote>
        <h1 className="text-5xl">This page isn’t here</h1>
        <p>It may have moved, or it never bloomed.</p>
        <JoyButton asChild>
          <Link href="/">Go home</Link>
        </JoyButton>
      </div>
    </main>
  );
}
