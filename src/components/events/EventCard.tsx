import Link from "next/link";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { formatDate } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";

interface EventCardProps {
  event: ClubEvent;
  headingLevel?: "h2" | "h3";
}

export function EventCard({ event, headingLevel = "h3" }: EventCardProps) {
  const Heading = headingLevel;

  return (
    <article>
      <Heading>
        <Link href={`/dogodki/${event.slug}`}>{event.title}</Link>
      </Heading>
      <p>
        <time dateTime={event.date ?? undefined}>
          {formatDate(event.date, "Datum bo objavljen")}
        </time>
      </p>
      <p>{event.summary}</p>
      <PlaceholderNote show={event.isPlaceholder} />
    </article>
  );
}
