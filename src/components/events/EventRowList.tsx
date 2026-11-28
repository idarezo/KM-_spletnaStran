import type { ClubEvent } from "@/types/content";
import { EventRow } from "./EventRow";
import styles from "./EventRowList.module.css";

interface EventRowListProps {
  events: ClubEvent[];
}

/** Seznam vrstic dogodkov; prazen seznam prikaže jasno označeno prazno stanje. */
export function EventRowList({ events }: EventRowListProps) {
  if (events.length === 0) {
    return <p className={styles.empty}>Trenutno ni napovedanih dogodkov. Kmalu več!</p>;
  }

  return (
    <ul className={styles.list}>
      {events.map((event) => (
        <EventRow key={event.slug} event={event} />
      ))}
    </ul>
  );
}
