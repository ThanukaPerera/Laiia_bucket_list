"use client";

import { unstable_rethrow } from "next/navigation";
import { useState, useTransition } from "react";

import type { ActionResult } from "@/lib/schemas";

/** Runs a Server Action, tracking whether it is busy and what it answered. */
export function useSave() {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<ActionResult | null>(null);

  function save(action: () => Promise<ActionResult>, onSuccess?: () => void) {
    setResult(null);
    startTransition(async () => {
      try {
        const next = await action();
        setResult(next);
        if (next.ok) onSuccess?.();
      } catch (error) {
        unstable_rethrow(error); // lets a redirect to the sign-in page through
        console.error(error);
        setResult({
          ok: false,
          message: "That didn’t save. Check your connection, and that any photos are JPEG, PNG or WebP.",
        });
      }
    });
  }

  return { pending, result, save };
}
