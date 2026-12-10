"use client";

import { useState } from "react";
import { useActiveCategory } from "@/components/ui/CategoryFilter";
import type { ClubEvent } from "@/types/content";
import { CalendarChips } from "./CalendarChips";
import { CalendarMobile } from "./CalendarMobile";
import { MONTHS, monthCells, monthIndex, WEEKDAYS, type DatedEvent } from "./calendarUtils";
import styles from "./EventsCalendar.module.css";

/**
 * Kompakten mesečni pregled za načrtovanje (brez plakatov v mreži). Na namizju so dogodki majhni
 * čipi s podrobnostmi v oblačku; na ožjih zaslonih ima mreža pikice, pod njo pa so dogodki
 * izbranega dne. Filter kategorij velja tudi tukaj.
 */
export function EventsCalendar({ events, today }: { events: ClubEvent[]; today: string }) {
  const category = useActiveCategory();
  const dated = events.filter((event): event is DatedEvent => event.date !== null);
  const indexes = dated.map((event) => monthIndex(event.date));
  const current = monthIndex(today);
  const first = Math.min(current, ...indexes);
  const last = Math.max(current, ...indexes);
  // Smer zadnjega premika določa smer prehoda (0 = prvi prikaz, brez animacije).
  const [{ month, direction }, setView] = useState({ month: current, direction: 0 });
  const go = (step: 1 | -1) => setView({ month: month + step, direction: step });

  const year = Math.floor(month / 12);
  const monthOfYear = month % 12;
  const cells = monthCells(year, monthOfYear);
  const visible = dated
    .filter((event) => monthIndex(event.date) === month && (category === null || event.category === category))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? ""));
  const slide = direction > 0 ? styles.fromRight : direction < 0 ? styles.fromLeft : "";

  return (
    <section aria-labelledby="calendar-month" className={styles.calendar}>
      <div className={styles.bar}>
        <h2 id="calendar-month" className={styles.month} aria-live="polite">
          {MONTHS[monthOfYear]} <span className={styles.year}>{year}</span>
        </h2>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.marker} ${styles.upcomingMarker}`} aria-hidden="true" />
            Prihajajoči
          </li>
          <li>
            <span className={`${styles.marker} ${styles.pastMarker}`} aria-hidden="true" />
            Pretekli
          </li>
        </ul>
        <div className={styles.nav}>
          <button
            suppressHydrationWarning
            type="button"
            className={styles.navButton}
            onClick={() => go(-1)}
            disabled={month <= first}
            aria-label="Prejšnji mesec"
          >
            ←
          </button>
          <button
            suppressHydrationWarning
            type="button"
            className={styles.navButton}
            onClick={() => go(1)}
            disabled={month >= last}
            aria-label="Naslednji mesec"
          >
            →
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className={styles.none}>V tem mesecu ni dogodkov{category ? " v tej kategoriji" : ""}.</p>
      ) : null}

      {/* key: ob menjavi meseca se mreža ustvari znova, zato se prehod ponovi (in oblaček zapre). */}
      <div key={month} className={slide}>
        <div className={styles.desktop}>
          <div className={styles.weekdays} aria-hidden="true">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{weekday}</span>
            ))}
          </div>
          <CalendarChips cells={cells} events={visible} today={today} />
        </div>
        <div className={styles.mobile}>
          <CalendarMobile cells={cells} events={visible} today={today} />
        </div>
      </div>
    </section>
  );
}
