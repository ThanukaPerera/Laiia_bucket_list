/** Sri Lanka is UTC+05:30 all year, with no daylight saving. */
const COLOMBO_OFFSET = "+05:30";
const COLOMBO_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** "2027-01-15T09:00" as typed in Colombo time -> UTC ISO string, or null if invalid. */
export function colomboInputToIso(value: string): string | null {
  const date = new Date(`${value}:00${COLOMBO_OFFSET}`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** UTC ISO string -> the value a datetime-local input needs, in Colombo time. */
export function isoToColomboInput(iso: string): string {
  return new Date(new Date(iso).getTime() + COLOMBO_OFFSET_MS).toISOString().slice(0, 16);
}

export function formatColomboDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "Asia/Colombo" }).format(
    new Date(iso),
  );
}

export function formatColomboDateTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Colombo",
  }).format(new Date(iso));
}

/** Formats a plain date (YYYY-MM-DD) without shifting it across time zones. */
export function formatPlainDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
