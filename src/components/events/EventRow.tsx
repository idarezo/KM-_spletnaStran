import Link from "next/link";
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
 * Celotna vrstica je ena sama povezava: na uradno stran (nov zavihek), če je znana,
 * sicer na podrobnosti dogodka. Hover in fokus imata enak videz (rdeče ozadje, bela besedila).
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
  const meta = [formatTimeRange(event.time, event.endTime), event.location, event.price]
    .filter(Boolean)
    .join(" · ");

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
        {event.sticker ? <span className={styles.sticker}>{event.sticker}</span> : null}
        <h3 className={styles.title}>{event.title}</h3>
      </span>
      <span className={styles.details}>
        <span className={styles.description}>{event.summary}</span>
        {meta ? <span className={styles.location}>{meta}</span> : null}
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

  return event.sourceUrl ? (
    <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.row}>
      {content}
      <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
    </a>
  ) : (
    <Link href={`/dogodki/${event.slug}`} className={styles.row}>
      {content}
    </Link>
  );
}
