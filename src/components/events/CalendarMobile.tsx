"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { formatTimeRange } from "@/lib/formatDate";
import { categoryColor, dayName, WEEKDAYS, type CalendarCell, type DatedEvent } from "./calendarUtils";
import styles from "./CalendarMobile.module.css";

interface Props {
  cells: CalendarCell[];
  events: DatedEvent[];
  today: string;
}

/** Privzeti dan: danes ali naslednji dan z dogodkom; v drugih mesecih prvi dan z dogodkom. */
function defaultDay(cells: CalendarCell[], events: DatedEvent[], today: string): string {
  const days = cells.filter((cell) => !cell.outside).map((cell) => cell.date);
  const next = events.find((event) => event.date >= today)?.date;
  if (days.includes(today)) return next ?? today;
  return events[0]?.date ?? days[0];
}

/** Telefon in tablica: majhna mreža s pikicami, pod njo dogodki izbranega dne. */
export function CalendarMobile({ cells, events, today }: Props) {
  const [chosen, setChosen] = useState<string | null>(null);
  const selected = chosen ?? defaultDay(cells, events, today);
  const dayEvents = events.filter((event) => event.date === selected);

  return (
    <>
      <div className={styles.weekdays} aria-hidden="true">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className={styles.grid}>
        {cells.map((cell) => {
          if (cell.outside) {
            return (
              <span key={cell.date} className={styles.outside} aria-hidden="true">
                {cell.day}
              </span>
            );
          }
          const items = events.filter((event) => event.date === cell.date);
          const isToday = cell.date === today;
          const count = items.length === 0 ? "brez dogodkov" : `dogodkov: ${items.length}`;

          return (
            <button
              key={cell.date}
              suppressHydrationWarning
              type="button"
              className={`${styles.day} ${cell.date < today ? styles.past : ""} ${isToday ? styles.today : ""}`}
              aria-pressed={cell.date === selected}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${dayName(cell.date)}${isToday ? ", danes" : ""}, ${count}`}
              onClick={() => setChosen(cell.date)}
            >
              <span>{cell.day}</span>
              <span className={styles.dots} aria-hidden="true">
                {items.slice(0, 3).map((event) => (
                  <span
                    key={event.slug}
                    className={styles.dot}
                    style={{ "--cat": categoryColor(event) } as CSSProperties}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.agenda} aria-live="polite">
        <h3 className={styles.agendaTitle}>
          {dayName(selected)}
          {selected === today ? <span className={styles.todayLabel}>danes</span> : null}
        </h3>
        {dayEvents.length === 0 ? (
          <p className={styles.none}>Ta dan ni dogodkov.</p>
        ) : (
          <ul className={styles.list}>
            {dayEvents.map((event) => (
              <li key={event.slug}>
                <Link
                  href={`/dogodki/${event.slug}`}
                  className={`${styles.card} ${event.date < today ? styles.pastCard : ""}`}
                  style={{ "--cat": categoryColor(event) } as CSSProperties}
                >
                  {event.image ? (
                    <span className={styles.thumb}>
                      <Image src={event.image.src} alt="" fill sizes="120px" className={styles.thumbImage} />
                    </span>
                  ) : null}
                  <span className={styles.text}>
                    <span className={styles.title}>{event.title}</span>
                    {event.time ? <span>{formatTimeRange(event.time, event.endTime)}</span> : null}
                    {event.location ? <span>{event.location}</span> : null}
                    {event.price ? <span>{event.price}</span> : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
