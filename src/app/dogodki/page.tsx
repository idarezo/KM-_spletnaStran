import type { Metadata } from "next";
import { EventList } from "@/components/events/EventList";
import { PageIntro } from "@/components/ui/PageIntro";
import { getEvents } from "@/lib/content";

export const metadata: Metadata = { title: "Dogodki" };

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <PageIntro title="Dogodki" description="Pregled dogodkov Kluba mariborskih študentov." />
      <EventList events={events} headingLevel="h2" />
    </>
  );
}
