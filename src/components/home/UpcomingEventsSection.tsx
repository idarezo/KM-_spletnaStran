import Link from "next/link";
import { EventList } from "@/components/events/EventList";
import { Section } from "@/components/ui/Section";
import { getUpcomingEvents } from "@/lib/content";

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(3);

  return (
    <Section id="prihajajoci-dogodki" title="Prihajajoči dogodki">
      <EventList events={events} />
      <p>
        <Link href="/dogodki">Vsi dogodki</Link>
      </p>
    </Section>
  );
}
