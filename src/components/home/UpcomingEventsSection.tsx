import Link from "next/link";
import { CalendarSheets } from "@/components/events/CalendarSheets";
import { EventRowList } from "@/components/events/EventRowList";
import { EventsEmptyState } from "@/components/events/EventsEmptyState";
import { InstagramCta } from "@/components/events/InstagramCta";
import { getPastHighlights, getUpcomingEvents } from "@/lib/content";
import { SlantedBand } from "./SlantedBand";
import styles from "./UpcomingEventsSection.module.css";

/**
 * Razdelek »Čuj, kaj dogaja?« (urejevalski slog), kremno ozadje čez celotno širino.
 *  1. Če so potrjeni prihajajoči dogodki: do 5 kot lističi trgalnega koledarja, najbližji prvi.
 *  2. Sicer: izbor do 3 preteklih dogodkov/projektov iz različnih kategorij, jasno označen kot
 *     pretekel (»Utrinki iz preteklih dogodkov«), z gumbom na Instagram KMŠ.
 *  3. Če ni niti tega: rezervno prazno stanje.
 * Podatki so v src/data/events.ts, status (prihajajoč/pretekel) se določi po datumu
 * (src/lib/eventStatus.ts), dostop prek src/lib/content.ts.
 */
export async function UpcomingEventsSection() {
  const upcoming = await getUpcomingEvents(5);
  const past = upcoming.length === 0 ? await getPastHighlights(3) : [];

  return (
    <SlantedBand
      id="prihajajoci-dogodki"
      labelledBy="events-heading"
      className={styles.section}
    >
      {/* Naslov levo, povezava »Vsi dogodki« zgoraj desno (ne pod seznamom). */}
      <div className={styles.top}>
        <div>
          <h2 id="events-heading" className={styles.heading}>
            Kaj dogaja?
          </h2>
          <p className={styles.subtitle}>Poglej, kje se naslednjič vidimo.</p>
        </div>
        {upcoming.length > 0 ? (
          <Link href="/dogodki" className={styles.allLink}>
            Vsi dogodki
            <span aria-hidden="true"> ↗</span>
          </Link>
        ) : null}
      </div>

      {upcoming.length > 0 ? (
        <CalendarSheets events={upcoming} />
      ) : past.length > 0 ? (
        <>
          <div className={styles.pastIntro}>
            <p className={styles.pastLabel}>Utrinki iz preteklih dogodkov</p>
            <p className={styles.pastText}>
              Medtem ko čakamo na nove datume, poglej, kaj smo že ustvarili
              skupaj.
            </p>
          </div>
          <EventRowList events={past} />
          <div className={styles.follow}>
            <InstagramCta />
          </div>
        </>
      ) : (
        <EventsEmptyState />
      )}
    </SlantedBand>
  );
}
