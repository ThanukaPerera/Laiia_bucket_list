"use client";

import { useSearchParams } from "next/navigation";

function setParam(name: string, value: string, fallback: string) {
  const url = new URL(window.location.href);
  if (value === fallback) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  // Updates useSearchParams without asking the server for the page again.
  window.history.replaceState(null, "", url);
}

/** A filter kept in the URL. The first option is the default; unknown values fall back to it. */
export function useUrlFilter<const T extends string>(name: string, options: readonly [T, ...T[]]) {
  const current = useSearchParams().get(name);
  const value = options.find((option) => option === current) ?? options[0];
  return [value, (next: T) => setParam(name, next, options[0])] as const;
}

export function useInitialUrlText(name: string) {
  const initial = useSearchParams().get(name) ?? "";
  return [initial, (next: string) => setParam(name, next, "")] as const;
}
