import type { ClubEvent } from "@/types/content";

const TIME_ZONE = "Europe/Ljubljana";

/** Odmik časovnega pasu od UTC (v ms) v danem trenutku; upošteva poletni čas. */
function zoneOffset(instant: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(instant);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value);
  return Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute")) - instant;
}

/** Krajevni čas v Sloveniji ("2026-12-15", "18:00") kot trenutek v UTC. */
function localToUtc(date: string, time: string): Date {
  const wall = Date.parse(`${date}T${time}:00Z`);
  return new Date(wall - zoneOffset(wall));
}

const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Vrstice, daljše od 75 bajtov, se po standardu prelomijo (nadaljevanje se začne s presledkom). */
function fold(line: string): string {
  const encoder = new TextEncoder();
  let result = "";
  let length = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (length + size > 75) {
      result += "\r\n ";
      length = 1;
    }
    result += char;
    length += size;
  }
  return result;
}

/**
 * Datoteka .ics za en dogodek. Brez ure je celodnevni dogodek; brez znanega konca se konec ne
 * zapiše (ne izmišljujemo si trajanja). Vrne null, če dogodek nima datuma.
 */
export function eventToIcs(event: ClubEvent): string | null {
  if (!event.date) return null;

  let when: string[];
  if (event.time) {
    const start = localToUtc(event.date, event.time);
    when = [`DTSTART:${stamp(start)}`];
    if (event.endTime) {
      const end = localToUtc(event.date, event.endTime);
      // Konec po polnoči pade na naslednji dan.
      if (end <= start) end.setUTCDate(end.getUTCDate() + 1);
      when.push(`DTEND:${stamp(end)}`);
    }
  } else {
    const next = new Date(`${event.date}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    when = [
      `DTSTART;VALUE=DATE:${event.date.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${next.toISOString().slice(0, 10).replace(/-/g, "")}`,
    ];
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KMS//Dogodki//SL",
    "BEGIN:VEVENT",
    `UID:${event.slug}-${event.date}@klub-kms.si`,
    `DTSTAMP:${stamp(new Date())}`,
    ...when,
    `SUMMARY:${escapeText(event.title)}`,
    ...(event.location ? [`LOCATION:${escapeText(event.location)}`] : []),
    `DESCRIPTION:${escapeText(event.summary)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `${lines.map(fold).join("\r\n")}\r\n`;
}
