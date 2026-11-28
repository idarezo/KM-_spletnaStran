"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useActiveCategory } from "@/components/ui/CategoryFilter";
import { formatTimeRange } from "@/lib/formatDate";
import type { ClubEvent, EventCategory } from "@/types/content";
import styles from "./EventsCalendar.module.css";

// Fiksna imena (namesto Intl), da sta izpisa na strežniku in v brskalniku vedno enaka.
const MONTHS = [
  "Januar", "Februar", "Marec", "April", "Maj", "Junij",
  "Julij", "Avgust", "September", "Oktober", "November", "December",
];
/** Teden se začne s ponedeljkom. */
const WEEKDAYS = ["Pon", "Tor", "Sre", "Čet", "Pet", "Sob", "Ned"];

/** Barva oznake kategorije (in ploščice, kadar dogodek nima slike). */
const TONES: Record<EventCategory, string> = {
  "Glasba & zabava": styles.burgundy,
  Kreativa: styles.yellow,
  Druženje: styles.primary,
  Šport: styles.white,
  Dobrodelnost: styles.ink,
};

/** Zaporedna številka meseca (leto × 12 + mesec) za ISO datum. */
function monthIndex(isoDate: string): number {
  return Number(isoDate.slice(0, 4)) * 12 + Number(isoDate.slice(5, 7)) - 1;
}

/**
 * Celice mesečne mreže (polni tedni od ponedeljka do nedelje), vključno z dnevi sosednjih
 * mesecev, ki zapolnijo prvi in zadnji teden. Računanje v UTC, da se dnevi ne zamaknejo.
 */
function monthCells(year: number, month: number) {
  const offset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  return Array.from({ length: Math.ceil((offset + dayCount) / 7) * 7 }, (_, index) => {
    const date = new Date(Date.UTC(year, month, index - offset + 1));
    return {
      date: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      weekday: WEEKDAYS[index % 7],
      outside: date.getUTCMonth() !== month,
    };
  });
}

/** Editorial kartica dogodka: slika z oznako kategorije, krepek naslov in ura. */
function EventCard({ event, past }: { event: ClubEvent; past: boolean }) {
  const tone = event.category ? TONES[event.category] : styles.ink;
  const time = formatTimeRange(event.time, event.endTime);

  const content = (
    <>
      <span className={`${styles.media} ${event.image ? "" : tone}`}>
        {event.image ? (
          <Image
            src={event.image.src}
            alt={event.image.alt}
            fill
            sizes="(max-width: 959px) 40vw, 14vw"
            className={styles.image}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            ✳
          </span>
        )}
        {event.category ? (
          <span className={styles.category}>
            <span className={`${styles.swatch} ${tone}`} aria-hidden="true" />
            {event.category}
          </span>
        ) : null}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{event.title}</span>
        {time ? <span className={styles.time}>{time}</span> : null}
        {past ? <span className={styles.srOnly}> (pretekli dogodek)</span> : null}
      </span>
    </>
  );
  const className = `${styles.card} ${past ? styles.pastCard : ""}`;

  return event.sourceUrl ? (
    <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
    </a>
  ) : (
    <Link href={`/dogodki/${event.slug}`} className={className}>
      {content}
    </Link>
  );
}

/**
 * Mesečni koledar v slogu revije: velik naslov meseca, mreža ponedeljek–nedelja in na dnevih z
 * dogodki kartice s sliko. Tedni brez dogodkov so nizki. Na ožjih zaslonih se mreža spremeni v
 * pregleden seznam samo tistih dni, ki imajo dogodke. Filter kategorij velja tudi tukaj.
 */
export function EventsCalendar({ events, today }: { events: ClubEvent[]; today: string }) {
  const category = useActiveCategory();
  const dated = events.filter((event): event is ClubEvent & { date: string } => event.date !== null);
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

      {/* key: ob menjavi meseca se mreža ustvari znova, zato se prehod ponovi. */}
      <div key={month} className={slide}>
        <div className={styles.weekdays} aria-hidden="true">
          {WEEKDAYS.map((weekday) => (
            <span key={weekday}>{weekday}</span>
          ))}
        </div>
        <ol className={styles.grid}>
          {cells.map((cell) => {
            if (cell.outside) {
              return (
                <li key={cell.date} className={`${styles.day} ${styles.outside}`} aria-hidden="true">
                  <span className={styles.number}>{cell.day}</span>
                </li>
              );
            }

            const dayEvents = visible.filter((event) => event.date === cell.date);
            const past = cell.date < today;
            const dayClass = [
              styles.day,
              dayEvents.length === 0 ? styles.empty : styles.hasEvents,
              past ? styles.pastDay : "",
              cell.date === today ? styles.today : "",
            ].join(" ");

            return (
              <li key={cell.date} className={dayClass}>
                <div className={styles.dayHead}>
                  <time dateTime={cell.date} className={styles.number}>
                    {cell.day}
                  </time>
                  <span className={styles.weekday}>{cell.weekday}</span>
                  {cell.date === today ? <span className={styles.todayLabel}>danes</span> : null}
                </div>
                {dayEvents.length > 0 ? (
                  <div className={styles.cards}>
                    {dayEvents.map((event) => (
                      <EventCard key={event.slug} event={event} past={past} />
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
