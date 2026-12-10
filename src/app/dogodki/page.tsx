import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";
import { MonthNote } from "@/components/events/MonthNote";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { socialLinks } from "@/data/site";
import { getEvents, getPastEvents, getUpcomingEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dogodki",
  description:
    "Koncerti, delavnice, kvizi in druženja Kluba mariborskih študentov: prihajajoči dogodki in arhiv preteklih.",
};

// Ločitev na prihajajoče in pretekle je odvisna od današnjega datuma, zato se stran osvežuje vsako uro.
export const revalidate = 3600;

export default async function EventsPage() {
  const [events, upcoming, past] = await Promise.all([
    getEvents(),
    getUpcomingEvents(100),
    getPastEvents(),
  ]);

  return (
    <>
      <PageHero
        underline
        echo
        title="Kaj dogaja?"
        aside={<MonthNote events={events} />}
        compact
      />
      <Band tone="cream" spacing="tight">
        <EventsIndex upcoming={upcoming} past={past} />
      </Band>
      <CTASection
        title="Da ne boš zamudu!"
        text="Nove datume objavljamo na Instagramu. Spremljaj nas in vidimo se!"
        primary={{
          label: "Instagram KMŠ",
          href: socialLinks.instagram,
          external: true,
        }}
      />
    </>
  );
}
