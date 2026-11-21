/** Oblikuje ISO datum (YYYY-MM-DD) v slovenski zapis; za null vrne nadomestno besedilo. */
export function formatDate(isoDate: string | null, fallback: string): string {
  if (!isoDate) return fallback;
  return new Intl.DateTimeFormat("sl-SI", { dateStyle: "long" }).format(new Date(isoDate));
}
