import Link from "next/link";
import { Fragment } from "react";
import { EventLocation } from "@/components/place/EventLocation";
import { getEventStatus } from "@/lib/eventStatus";
import { formatTimeRange, getDateParts } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import styles from "./EventRow.module.css";

interface EventRowProps {
  event: ClubEvent;
}

/**
 * Ena vrstica dogodka (urejevalski slog): datum | kategorija + naslov | opis (+ ura, lokacija) | puščica.
 * Datum: velik dan (rdeč) z mesecem pod njim (pri preteklih še leto). Brez datuma: pri projektu
 * piše »Projekt« in pogostost (če je preverjena), sicer »Datum sledi«.
 * Celotna vrstica je klikljiva: na uradno stran (nov zavihek), če je znana,
 * sicer na podrobnosti dogodka. Hover in fokus imata enak videz (mehko sivo ozadje, brez premikov).
 *
 * EventRowLink je samo povezava (za filtrirane sezname, kjer ovojni <li> zagotovi filter);
 * EventRow je isto z ovojnim <li>.
 */
export function EventRow({ event }: EventRowProps) {
  return (
    <li className={styles.item}>
      <EventRowLink event={event} />
    </li>
  );
}

/** Razred za ovojni <li> vrstice (za <FilterItem>). */
export const eventRowItemClass = styles.item;

export function EventRowLink({ event }: EventRowProps) {
  const dateParts = getDateParts(event.date);
  const status = getEventStatus(event);
  const time = formatTimeRange(event.time, event.endTime);
  const meta = [
    time,
    event.location ? <EventLocation key="location" location={event.location} /> : null,
    event.price,
  ].filter(Boolean);

  const content = (
    <>
      <span className={styles.date}>
        {dateParts ? (
          <time dateTime={event.date ?? undefined} className={styles.dateConfirmed}>
            <span className={styles.day}>{dateParts.day}</span>
            <span className={styles.month}>{dateParts.month}</span>
            {status === "past" ? <span className={styles.year}>{dateParts.year}</span> : null}
          </time>
        ) : status === "project" ? (
          <span className={styles.datePending}>
            Projekt
            {event.recurrence ? <span className={styles.recurrence}>{event.recurrence}</span> : null}
          </span>
        ) : (
          <span className={styles.datePending}>Datum sledi</span>
        )}
        {event.isPlaceholder ? <span className={styles.demo}>Demo</span> : null}
      </span>
      <span className={styles.heading}>
        {event.category ? <span className={styles.category}>{event.category}</span> : null}
        {event.sticker && status !== "past" ? <span className={styles.sticker}>{event.sticker}</span> : null}
        <h3 className={styles.title}>{event.title}</h3>
      </span>
      <span className={styles.details}>
        <span className={styles.description}>{event.summary}</span>
        {meta.length > 0 ? (
          <span className={styles.location}>
            {meta.map((item, index) => (
              <Fragment key={index}>
                {index > 0 ? " · " : null}
                {item}
              </Fragment>
            ))}
          </span>
        ) : null}
      </span>
      <span className={styles.arrow} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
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
    </>
  );

  // Vrstica je v celoti klikljiva prek raztegnjene povezave; kraj ima nad njo svojo povezavo.
  return (
    <div className={styles.row}>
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
