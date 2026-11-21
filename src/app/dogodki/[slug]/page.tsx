import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { getEventBySlug, getEvents } from "@/lib/content";
import { formatDate } from "@/lib/formatDate";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dogodki/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return { title: event?.title ?? "Dogodek" };
}

export default async function EventPage({ params }: PageProps<"/dogodki/[slug]">) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <article>
      <h1>{event.title}</h1>
      <p>
        <time dateTime={event.date ?? undefined}>
          {formatDate(event.date, "Datum bo objavljen")}
        </time>
      </p>
      <p>Lokacija: {event.location ?? "bo objavljena"}</p>
      <p>{event.description}</p>
      <PlaceholderNote show={event.isPlaceholder} />
      <p>
        <Link href="/dogodki">← Vsi dogodki</Link>
      </p>
    </article>
  );
}
