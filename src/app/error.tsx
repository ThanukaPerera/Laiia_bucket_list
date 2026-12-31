"use client";

import { useEffect } from "react";

import { HandNote, JoyButton } from "@/components";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[60dvh] place-items-center px-5 text-center">
      <div className="flex flex-col items-center gap-4">
        <HandNote>oh, petals.</HandNote>
        <h1 className="text-5xl">This page didn’t load</h1>
        <p>Something went wrong on our end. Nothing you saved is lost.</p>
        <JoyButton onClick={() => retry()}>Try again</JoyButton>
      </div>
    </main>
  );
}
