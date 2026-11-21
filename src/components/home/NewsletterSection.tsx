import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { Section } from "@/components/ui/Section";

/** Samo označba mesta za prijavo na novice – obrazec še ni funkcionalen. */
export function NewsletterSection() {
  return (
    <Section id="novicnik" title="Novičnik">
      <p>Prijava na novičnik bo na voljo kmalu.</p>
      <PlaceholderNote text="Placeholder: prijava na novičnik še ni implementirana" />
    </Section>
  );
}
