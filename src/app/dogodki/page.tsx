import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { socialLinks } from "@/data/site";
import { getPastEvents, getUpcomingEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dogodki",
  description:
    "Koncerti, delavnice, kvizi in druženja Kluba mariborskih študentov: prihajajoči dogodki in arhiv preteklih.",
};

// Ločitev na prihajajoče in pretekle je odvisna od današnjega datuma, zato se stran osvežuje vsako uro.
export const revalidate = 3600;

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([
    getUpcomingEvents(100),
    getPastEvents(),
  ]);

  return (
    <>
      <PageHero
        echo
        underline
        title="Kaj dogaja?"
        lead="Poglej, kje se naslednjič vidimo."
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
