import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EventLocation } from "@/components/place/EventLocation";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { pisarna } from "@/data/site";
import { getEventStatus } from "@/lib/eventStatus";
import { formatDate, formatTimeRange } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import styles from "./EventDetail.module.css";
import board from "./EventsBoard.module.css";
import { MiniNote } from "./MiniNote";
import { ShareButton } from "./ShareButton";

/** Povezava na Google Zemljevide; za Pisarno uporabi njen polni naslov. */
function mapUrl(location: string): string {
  if (/vetrinjsk/i.test(location)) return pisarna.mapUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location}, Maribor`)}`;
}

interface EventDetailProps {
  event: ClubEvent;
  /** Drugi dogodki za razdelek »Še več dogajanja«. */
  others: ClubEvent[];
}

/**
 * Podstran dogodka v slogu oglasne deske: levo pripet plakat, desno naslov, opis, podatki v
 * obliki vstopnice in gumbi; spodaj še nekaj drugih dogodkov kot majhni listki.
 */
export function EventDetail({ event, others }: EventDetailProps) {
  const status = getEventStatus(event);
  const past = status === "past";
  const time = formatTimeRange(event.time, event.endTime);
  const facts: { label: string; value: ReactNode }[] = [
    { label: "Datum", value: formatDate(event.date, "Datum sledi") },
    ...(time ? [{ label: "Ura", value: time }] : []),
    {
      label: "Lokacija",
      value: event.location ? <EventLocation location={event.location} /> : "Lokacija sledi",
    },
    ...(event.price ? [{ label: "Vstop", value: event.price }] : []),
  ];

  return (
    <>
      <Band tone="cream" spacing="tight" className={styles.top}>
        <article className={`${styles.layout} ${event.image ? "" : styles.noPoster}`}>
          {event.image ? (
            <div className={`${styles.poster} ${past ? styles.faded : ""}`}>
              <span className={board.pin} aria-hidden="true" />
              <div className={styles.posterMedia}>
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  fill
                  priority
                  // Slika je ležeča, izrez pa pokončen, zato mora biti širša od okvirja.
                  sizes="(max-width: 55.99rem) 100vw, 720px"
                  className={board.image}
                />
              </div>
            </div>
          ) : null}

          <div className={styles.content}>
            <div className={styles.labels}>
              {event.category ? <StickerLabel variant="red">{event.category}</StickerLabel> : null}
              {past ? <StickerLabel variant="ink">Pretekli dogodek</StickerLabel> : null}
              {status === "upcoming" ? (
                <StickerLabel variant="yellow">{event.sticker ?? "Vidimo se tam!"}</StickerLabel>
              ) : null}
            </div>
            <AnimatedHeading text={event.title} className={styles.title} />
            <p className={styles.summary}>{event.summary}</p>
            <p className={styles.description}>{event.description}</p>
            {event.sourceUrl ? (
              <p className={styles.source}>
                <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Uradna objava{event.sourceName ? ` (${event.sourceName})` : ""} ↗
                </a>
              </p>
            ) : null}

            <div className={styles.ticket} data-notched={facts.length > 2}>
              <dl className={styles.facts}>
                {facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={styles.actions}>
              {status === "upcoming" ? (
                <a href={`/dogodki/${event.slug}/koledar`} download className={`${styles.button} ${styles.primary}`}>
                  Dodaj v koledar
                </a>
              ) : null}
              {event.location ? (
                <a href={mapUrl(event.location)} target="_blank" rel="noopener noreferrer" className={styles.button}>
                  Pokaži na zemljevidu
                  <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
                </a>
              ) : null}
              <ShareButton title={event.title} />
            </div>

            <p className={styles.back}>
              <Link href="/dogodki" className={styles.link}>
                ← Vsi dogodki
              </Link>
            </p>
          </div>
        </article>
      </Band>

      {others.length > 0 ? (
        <Band tone="white" labelledBy="more-events-heading">
          <h2 id="more-events-heading" className={styles.moreHeading}>
            Še več dogajanja
          </h2>
          <ul className={styles.more}>
            {others.map((other, index) => (
              <MiniNote key={other.slug} event={other} index={index} />
            ))}
          </ul>
        </Band>
      ) : null}

      <CTASection
        title="Pridi poleg!"
        text="Včlani se v KMŠ in bodi del dogajanja."
        primary={{ label: "Postani član", href: "/clanstvo" }}
      />
    </>
  );
}
