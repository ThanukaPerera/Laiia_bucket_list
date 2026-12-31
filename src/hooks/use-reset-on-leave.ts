"use client";

import { useEffectEvent, useLayoutEffect } from "react";

/**
 * Next.js keeps recently visited pages mounted but hidden. This runs when the
 * page is left, so that dialogs aren't still open on the way back.
 */
export function useResetOnLeave(reset: () => void) {
  const onLeave = useEffectEvent(reset);
  useLayoutEffect(() => () => onLeave(), []);
}
