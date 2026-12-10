import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { handwriting } from "@/fonts/handwriting";
import type { ClubEvent } from "@/types/content";
import styles from "./MonthNote.module.css";

/** »Kdaj?« za vsak mesec: decembra, januarja ... */
const MONTH_WHEN = [
  "Januarja",
  "Februarja",
  "Marca",
  "Aprila",
  "Maja",
  "Junija",
  "Julija",
  "Avgusta",
  "Septembra",
  "Oktobra",
  "Novembra",
  "Decembra",
];

/** Cene, ki pomenijo brezplačen vstop za vse (»Za člane brezplačno« ne šteje). */
const FREE_PRICES = ["vstop prost", "brezplačno"];

/** Slovenske oblike: 1 dogodek, 2 dogodka, 3–4 dogodki, 5+ dogodkov (tudi 101 dogodek ...). */
function eventsWord(count: number): string {
  const rest = count % 100;
  if (rest === 1) return "dogodek";
  if (rest === 2) return "dogodka";
  if (rest === 3 || rest === 4) return "dogodki";
  return "dogodkov";
}

/**
 * Rokopisni pripis ob naslovu strani Dogodki s povzetkom tekočega meseca (po slovenskem času),
 * s kratko narisano puščico navzdol levo proti oglasni deski. Šteje vse dogodke v mesecu, tudi že pretekle; če jih ni,
 * se ne prikaže. Besedilo je pravo besedilo (preberejo ga tudi bralniki zaslona), puščica je okras.
 */
export function MonthNote({ events }: { events: ClubEvent[] }) {
  // "YYYY-MM"
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Ljubljana" })
    .format(new Date())
    .slice(0, 7);
  const monthEvents = events.filter((event) => event.kind !== "project" && event.date?.startsWith(month));
  const total = monthEvents.length;
  if (total === 0) return null;

  const free = monthEvents.filter((event) => FREE_PRICES.includes(event.price?.trim().toLowerCase() ?? "")).length;

  return (
    <div className={styles.wrap}>
      <p className={`${styles.text} ${handwriting.className}`}>
        <span className={styles.line}>
          {MONTH_WHEN[Number(month.slice(5)) - 1]} {total >= 5 ? "kar " : null}
          <strong className={styles.number}>{total}</strong> {eventsWord(total)}
          {free > 0 ? "," : "!"}
        </span>{" "}
        {free > 0 ? (
          <span className={styles.line}>
            od tega <strong className={styles.number}>{free}</strong> zastonj!
          </span>
        ) : null}
      </p>
      <HandwrittenNote text="" arrow="down" tone="red" tilt={42} className={styles.arrow} />
    </div>
  );
}
