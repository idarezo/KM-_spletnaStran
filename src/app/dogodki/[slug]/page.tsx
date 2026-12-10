import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetail } from "@/components/events/EventDetail";
import { getEventBySlug, getEvents, getPastEvents, getUpcomingEvents } from "@/lib/content";

// Da dogodek po datumu sam preide med pretekle (kot na strani /dogodki).
export const revalidate = 3600;

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dogodki/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return {
    title: event?.title ?? "Dogodek",
    description: event?.summary,
  };
}

export default async function EventPage({ params }: PageProps<"/dogodki/[slug]">) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  // Trije najbližji drugi prihajajoči dogodki; če jih ni dovolj, še zadnji pretekli.
  const others = [...(await getUpcomingEvents(4)), ...(await getPastEvents())]
    .filter((item) => item.slug !== event.slug)
    .slice(0, 3);

  return <EventDetail event={event} others={others} />;
}
