import { CategoryFilter, FilterItem } from "@/components/ui/CategoryFilter";
import { Reveal } from "@/components/ui/Reveal";
import type { ClubEvent } from "@/types/content";
import { todayIso } from "@/lib/eventStatus";
import { eventRowItemClass, EventRowLink } from "./EventRow";
import { EventsCalendar } from "./EventsCalendar";
import { EventsEmptyState } from "./EventsEmptyState";
import { EventsViewSwitch } from "./EventsViewSwitch";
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
 * preteklih (najnovejši prvi). Brez prihajajočih se prikaže igrivo prazno stanje (brez izmišljenih dogodkov).
 */
export function EventsIndex({ upcoming, past }: EventsIndexProps) {
  const categories = [...new Set([...upcoming, ...past].map((event) => event.category).filter(Boolean))] as string[];

  return (
    <CategoryFilter categories={categories}>
      <EventsViewSwitch
        calendar={<EventsCalendar events={[...upcoming, ...past]} today={todayIso()} />}
        list={
          <>
            <section aria-labelledby="upcoming-heading" className={styles.section}>
              <Reveal>
                <h2 id="upcoming-heading" className={styles.heading}>
                  Prihajajoči dogodki
                </h2>
              </Reveal>
              {upcoming.length > 0 ? <EventRows events={upcoming} /> : <EventsEmptyState />}
            </section>

            {past.length > 0 ? (
              <section aria-labelledby="archive-heading" className={styles.section}>
                <Reveal>
                  <h2 id="archive-heading" className={styles.heading}>
                    Arhiv: pretekli dogodki
                  </h2>
                </Reveal>
                <EventRows events={past} />
              </section>
            ) : null}
          </>
        }
      />
    </CategoryFilter>
  );
}
