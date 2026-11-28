/** Oblikuje ISO datum (YYYY-MM-DD) v slovenski zapis; za null vrne nadomestno besedilo. */
export function formatDate(isoDate: string | null, fallback: string): string {
  if (!isoDate) return fallback;
  return new Intl.DateTimeFormat("sl-SI", { dateStyle: "long" }).format(new Date(isoDate));
}

/**
 * Slovenski zapis ure: "16:00" → "16.00". Pri razponu "16.00–20.00", pri samo začetku "ob 16.00".
 * Vrne null, če ure ni.
 */
export function formatTimeRange(
  start: string | null | undefined,
  end: string | null | undefined,
): string | null {
  if (!start) return null;
  const dot = (value: string) => value.replace(":", ".");
  return end ? `${dot(start)}–${dot(end)}` : `ob ${dot(start)}`;
}

/**
 * Razdeli ISO datum na dan in kratek slovenski mesec (npr. "21" in "nov.").
 * Vrne null, če datum ni znan ali ni veljaven. Uporablja UTC, da se dan ne zamakne
 * zaradi časovnega pasu.
 */
export function getDateParts(
  isoDate: string | null,
): { day: string; month: string; year: string } | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;

  const month = new Intl.DateTimeFormat("sl-SI", { month: "short", timeZone: "UTC" }).format(date);
  return { day: String(date.getUTCDate()), month, year: String(date.getUTCFullYear()) };
}
