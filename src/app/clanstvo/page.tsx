import type { Metadata } from "next";
import { BenefitList } from "@/components/membership/BenefitList";
import { PageIntro } from "@/components/ui/PageIntro";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { Section } from "@/components/ui/Section";
import { getMembershipBenefits } from "@/lib/content";

export const metadata: Metadata = { title: "Članstvo" };

export default async function MembershipPage() {
  const benefits = await getMembershipBenefits();

  return (
    <>
      <PageIntro title="Članstvo" description="Postani član Kluba mariborskih študentov." />
      <Section id="ugodnosti" title="Ugodnosti članstva">
        <BenefitList benefits={benefits} />
      </Section>
      <Section id="vclanitev" title="Kako se včlaniti">
        <p>Navodila za včlanitev bodo objavljena kmalu.</p>
        <PlaceholderNote text="Placeholder: postopek včlanitve še ni določen" />
      </Section>
    </>
  );
}
