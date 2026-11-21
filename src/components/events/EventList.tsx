import type { ClubEvent } from "@/types/content";
import { EventCard } from "./EventCard";

interface EventListProps {
  events: ClubEvent[];
  headingLevel?: "h2" | "h3";
}

export function EventList({ events, headingLevel }: EventListProps) {
  if (events.length === 0) return <p>Trenutno ni napovedanih dogodkov.</p>;

  return (
    <ul>
      {events.map((event) => (
        <li key={event.slug}>
          <EventCard event={event} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
