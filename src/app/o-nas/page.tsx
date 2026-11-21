import type { Metadata } from "next";
import { TeamList } from "@/components/team/TeamList";
import { PageIntro } from "@/components/ui/PageIntro";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { getTeamMembers } from "@/lib/content";

export const metadata: Metadata = { title: "O nas" };

export default async function AboutPage() {
  const members = await getTeamMembers();

  return (
    <>
      <PageIntro title="O nas" description={`${siteConfig.name} je študentska organizacija iz Maribora.`} />
      <Section id="zgodba" title="Kdo smo">
        <p>Predstavitev kluba bo dodana kmalu.</p>
        <PlaceholderNote text="Placeholder: besedilo o klubu še ni napisano" />
      </Section>
      <Section id="ekipa" title="Ekipa">
        <TeamList members={members} />
      </Section>
    </>
  );
}
