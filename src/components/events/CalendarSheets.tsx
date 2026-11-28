import Link from "next/link";
import type { CSSProperties } from "react";
import { EventLocation } from "@/components/place/EventLocation";
import { Reveal } from "@/components/ui/Reveal";
import { formatTimeRange } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import styles from "./CalendarSheets.module.css";

/** Subtilni nagibi (stopinje) po vrsti; ponavljajo se, da vrsta ostane umirjena. */
const TILTS = [-2, 1.4, -1, 1.8, -1.5] as const;

/** Slovenska imena dneva in meseca za ISO datum (UTC, da se dan ne zamakne). */
function calendarParts(isoDate: string) {
  const date = new Date(isoDate);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("sl-SI", { ...options, timeZone: "UTC" }).format(date);

  return {
    day: String(date.getUTCDate()),
    weekday: part({ weekday: "long" }),
    month: part({ month: "long" }),
    year: String(date.getUTCFullYear()),
  };
}

/** En list trgalnega koledarja: glava z mesecem, velik dan, perforacija in podatki o dogodku. */
function CalendarSheet({ event }: { event: ClubEvent }) {
  const parts = event.date ? calendarParts(event.date) : null;
  const meta = [
    formatTimeRange(event.time, event.endTime),
    event.location ? <EventLocation key="location" location={event.location} /> : null,
    event.price,
  ].filter(Boolean);

  const content = (
    <>
      <span className={styles.header}>
        {parts ? `${parts.month} ${parts.year}` : "Datum sledi"}
      </span>
      {parts ? (
        <time dateTime={event.date ?? undefined} className={styles.date}>
          <span className={styles.day}>{parts.day}</span>
          <span className={styles.weekday}>{parts.weekday}</span>
        </time>
      ) : null}
      <span className={styles.body}>
        {event.category ? <span className={styles.category}>{event.category}</span> : null}
        {event.sticker ? <span className={styles.sticker}>{event.sticker}</span> : null}
        <h3 className={styles.title}>{event.title}</h3>
        {meta.map((item, index) => (
          <span key={index} className={styles.meta}>
            {item}
          </span>
        ))}
        <span className={styles.arrow} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
            <path
              d="M7 17L17 7M9 7h8v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </>
  );

  return (
    <div className={styles.sheet}>
      {content}
      {event.sourceUrl ? (
        <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.overlay}>
          <span className={styles.srOnly}>{event.title} (odpre se v novem zavihku)</span>
        </a>
      ) : (
        <Link href={`/dogodki/${event.slug}`} className={styles.overlay}>
          <span className={styles.srOnly}>{event.title}</span>
        </Link>
      )}
    </div>
  );
}

/**
 * Dogodki kot lističi trgalnega koledarja (rahlo nagnjeni, kot polaroidi). Vsak listič je v celoti
 * klikljiv; ob hoverju ali fokusu se dvigne in poravna. Zaporedno se pojavijo ob drsenju.
 */
export function CalendarSheets({ events }: { events: ClubEvent[] }) {
  return (
    <ul className={styles.list}>
      {events.map((event, index) => (
        <li
          key={event.slug}
          className={styles.item}
          style={{ "--tilt": `${TILTS[index % TILTS.length]}deg` } as CSSProperties}
        >
          <Reveal delay={index * 0.1} className={styles.reveal}>
            <CalendarSheet event={event} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
