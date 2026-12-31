"use client";

import { useEffect, useRef } from "react";

/**
 * On a slow connection, someone can type into a field before the page is
 * interactive. The text shows, but state never hears about it, so it would not
 * be saved. Attach the returned ref to a controlled field to catch it up.
 */
export function useEarlyText<T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement>(
  value: string,
  onText: (text: string) => void,
) {
  const field = useRef<T>(null);

  useEffect(() => {
    const typed = field.current?.value;
    if (typed !== undefined && typed !== value) onText(typed);
  }, [value, onText]);

  return field;
}
