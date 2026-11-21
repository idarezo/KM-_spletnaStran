import Link from "next/link";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { Section } from "@/components/ui/Section";

export function ParticipationSection() {
  return (
    <Section id="sodeluj" title="Sodeluj in predlagaj idejo">
      <p>
        Imaš idejo za dogodek ali projekt ali bi rad sodeloval pri delu kluba?
        Javi se nam.
      </p>
      <p>
        <Link href="/kontakt">Kontaktiraj nas</Link>
      </p>
      <PlaceholderNote text="Začasno besedilo; obrazec za oddajo idej še ni pripravljen" />
    </Section>
  );
}
