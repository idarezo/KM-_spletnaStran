import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getEventStatus } from "@/lib/eventStatus";
import { formatTimeRange, getDateParts } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import board from "./EventsBoard.module.css";
import { tiltFor } from "./noteTilt";

/** Pomanjšan listek z oglasne deske (iste barve, bucika ali trak); pretekli nima nalepke. */
export function MiniNote({ event, index }: { event: ClubEvent; index: number }) {
  const date = getDateParts(event.date);
  const time = formatTimeRange(event.time, event.endTime);
  const past = getEventStatus(event) === "past";

  return (
    <li className={board.item} data-paper={index % 3}>
      <Link
        href={`/dogodki/${event.slug}`}
        className={board.note}
        style={{ "--tilt": `${tiltFor(event.slug)}deg` } as CSSProperties}
      >
        <span className={index % 2 === 0 ? board.pin : board.tape} aria-hidden="true" />
        {event.image ? (
          <span className={board.media}>
            <Image src={event.image.src} alt="" fill sizes="300px" className={board.image} />
          </span>
        ) : null}
        <span className={board.top}>
          {date ? (
            <time dateTime={event.date ?? undefined} className={board.date}>
              <span className={board.day}>{date.day}</span>
              <span className={board.month}>{date.month}</span>
            </time>
          ) : null}
          {past ? null : <span className={board.sticker}>{event.sticker ?? "Vidimo se tam!"}</span>}
        </span>
        <h3 className={board.title}>{event.title}</h3>
        <span className={board.meta}>
          {time ? <span>{time}</span> : null}
          {event.location ? <span>{event.location}</span> : null}
        </span>
      </Link>
    </li>
  );
}
