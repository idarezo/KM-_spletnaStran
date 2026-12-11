import { CategoryFilter, FilterItem } from "@/components/ui/CategoryFilter";
import { Reveal } from "@/components/ui/Reveal";
import type { ClubEvent } from "@/types/content";
import { todayIso } from "@/lib/eventStatus";
import { EventsBoard } from "./EventsBoard";
import boardStyles from "./EventsBoard.module.css";
import { eventRowItemClass, EventRowLink } from "./EventRow";
import { EventsCalendar } from "./EventsCalendar";
import { EventsViewSwitch } from "./EventsViewSwitch";
import { InstagramCta } from "./InstagramCta";
import { FadeOnFilter } from "./FadeOnFilter";
import styles from "./EventsIndex.module.css";

interface EventsIndexProps {
  upcoming: ClubEvent[];
  past: ClubEvent[];
}

function EventRows({ events }: { events: ClubEvent[] }) {
  return (
    <ul className={styles.list}>
      {events.map((event) => (
        <FilterItem key={event.slug} category={event.category} className={eventRowItemClass}>
          <EventRowLink event={event} />
        </FilterItem>
      ))}
    </ul>
  );
}

/**
 * Dogodki v koledarskem ali seznamskem pogledu z istim filtrom kategorij. Seznam ima dva dela: prihajajoči (najbližji prvi) in arhiv
 * preteklih (najnovejši prvi). Brez prihajajočih ostane ista deska z napisom, da jih še ni, in enim listkom.
 */
export function EventsIndex({ upcoming, past }: EventsIndexProps) {
  const categories = [...new Set([...upcoming, ...past].map((event) => event.category).filter(Boolean))] as string[];

  return (
    <div className={styles.explorer}>
    <CategoryFilter categories={categories}>
      <EventsViewSwitch
        calendar={<EventsCalendar events={[...upcoming, ...past]} today={todayIso()} />}
        list={
          <>
            <section
              aria-labelledby="upcoming-heading"
              className={upcoming.length > 0 ? boardStyles.board : `${boardStyles.board} ${boardStyles.boardEmpty}`}
            >
              {/* Svetel sloj čez les (okras). */}
              <span className={boardStyles.shade} aria-hidden="true" />
              <Reveal>
                <h2 id="upcoming-heading" className={boardStyles.heading}>
                  {upcoming.length > 0 ? "Prihajajoči dogodki" : "Prihajajočih dogodkov še ni"}
                </h2>
              </Reveal>
              {upcoming.length > 0 ? (
                <EventsBoard events={upcoming} />
              ) : (
                <div className={`${boardStyles.note} ${boardStyles.emptyNote} ${boardStyles.soonNote}`}>
                  <span className={boardStyles.pin} aria-hidden="true" />
                  <p>Čuj, nekaj se kuha!</p>
                  <InstagramCta />
                </div>
              )}
            </section>

            {past.length > 0 ? (
              <section aria-labelledby="archive-heading" className={styles.section}>
                <Reveal>
                  <h2 id="archive-heading" className={styles.heading}>
                    Arhiv: pretekli dogodki
                  </h2>
                </Reveal>
                <FadeOnFilter>
                  <EventRows events={past} />
                </FadeOnFilter>
              </section>
            ) : null}
          </>
        }
      />
    </CategoryFilter>
    </div>
  );
}
