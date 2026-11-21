import Link from "next/link";
import { BenefitList } from "@/components/membership/BenefitList";
import { Section } from "@/components/ui/Section";
import { getMembershipBenefits } from "@/lib/content";

export async function MembershipSection() {
  const benefits = await getMembershipBenefits();

  return (
    <Section id="ugodnosti-clanstva" title="Ugodnosti članstva">
      <BenefitList benefits={benefits} />
      <p>
        <Link href="/clanstvo">Več o članstvu</Link>
      </p>
    </Section>
  );
}
