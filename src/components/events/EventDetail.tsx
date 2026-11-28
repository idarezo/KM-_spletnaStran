import Link from "next/link";
import type { ReactNode } from "react";
import { EventLocation } from "@/components/place/EventLocation";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { getEventStatus } from "@/lib/eventStatus";
import { formatDate, formatTimeRange } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import styles from "./EventDetail.module.css";

/** Podrobnosti dogodka: velik naslov, ključna dejstva (datum, ura, lokacija, vstop) in opis. */
export function EventDetail({ event }: { event: ClubEvent }) {
  const status = getEventStatus(event);
  const facts: { label: string; value: ReactNode }[] = [
    { label: "Datum", value: formatDate(event.date, "Datum sledi") },
    ...(event.time ? [{ label: "Ura", value: formatTimeRange(event.time, event.endTime) ?? "" }] : []),
    {
      label: "Lokacija",
      value: event.location ? <EventLocation location={event.location} /> : "Lokacija sledi",
    },
    ...(event.price ? [{ label: "Vstop", value: event.price }] : []),
  ];

  return (
    <>
      <PageHero title={event.title} lead={event.summary}>
        <div className={styles.labels}>
          {event.category ? <StickerLabel variant="red">{event.category}</StickerLabel> : null}
          {status === "past" ? <StickerLabel variant="ink">Pretekli dogodek</StickerLabel> : null}
          {event.sticker ? <StickerLabel variant="yellow">{event.sticker}</StickerLabel> : null}
        </div>
      </PageHero>

      <Band tone="cream">
        <Reveal>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={styles.description}>{event.description}</p>
          {event.sourceUrl ? (
            <p>
              <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                Uradna objava{event.sourceName ? ` (${event.sourceName})` : ""} ↗
              </a>
            </p>
          ) : null}
          <p className={styles.back}>
            <Link href="/dogodki" className={styles.link}>
              ← Vsi dogodki
            </Link>
          </p>
        </Reveal>
      </Band>

      <CTASection
        title="Pridi poleg!"
        text="Včlani se v KMŠ in bodi del dogajanja."
        primary={{ label: "Postani član", href: "/clanstvo" }}
      />
    </>
  );
}
