import type { ClubEvent, EventCategory } from "@/types/content";

export type DatedEvent = ClubEvent & { date: string };
export type CalendarCell = ReturnType<typeof monthCells>[number];

// Fiksna imena (namesto Intl), da sta izpisa na strežniku in v brskalniku vedno enaka.
export const MONTHS = [
  "Januar", "Februar", "Marec", "April", "Maj", "Junij",
  "Julij", "Avgust", "September", "Oktober", "November", "December",
];
/** Teden se začne s ponedeljkom. */
export const WEEKDAYS = ["Pon", "Tor", "Sre", "Čet", "Pet", "Sob", "Ned"];

/** Barva oznake kategorije (čip in pikica). */
const CATEGORY_COLORS: Record<EventCategory, string> = {
  "Druženje": "#eb1c38",
  "Glasba & zabava": "#d99a0b",
  Kreativa: "#2f8f6f",
  "Šport": "#2f7fc4",
  Dobrodelnost: "#7a56b8",
};

export function categoryColor(event: ClubEvent): string {
  return event.category ? CATEGORY_COLORS[event.category] : "#181818";
}

/** Zaporedna številka meseca (leto × 12 + mesec) za ISO datum. */
export function monthIndex(isoDate: string): number {
  return Number(isoDate.slice(0, 4)) * 12 + Number(isoDate.slice(5, 7)) - 1;
}

/** »15. december« */
export function dayName(isoDate: string): string {
  return `${Number(isoDate.slice(8, 10))}. ${MONTHS[Number(isoDate.slice(5, 7)) - 1].toLowerCase()}`;
}

/** »Pub kviz, 15. december ob 18.00« (za bralnike zaslona). */
export function eventLabel(event: DatedEvent, past: boolean): string {
  const time = event.time ? ` ob ${event.time.replace(":", ".")}` : "";
  return `${event.title}, ${dayName(event.date)}${time}${past ? " (pretekli dogodek)" : ""}`;
}

/**
 * Celice mesečne mreže (polni tedni od ponedeljka do nedelje), vključno z dnevi sosednjih
 * mesecev, ki zapolnijo prvi in zadnji teden. Računanje v UTC, da se dnevi ne zamaknejo.
 */
export function monthCells(year: number, month: number) {
  const offset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  return Array.from({ length: Math.ceil((offset + dayCount) / 7) * 7 }, (_, index) => {
    const date = new Date(Date.UTC(year, month, index - offset + 1));
    return {
      date: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      outside: date.getUTCMonth() !== month,
    };
  });
}
