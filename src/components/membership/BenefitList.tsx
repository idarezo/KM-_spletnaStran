import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import type { MembershipBenefit } from "@/types/content";

interface BenefitListProps {
  benefits: MembershipBenefit[];
}

export function BenefitList({ benefits }: BenefitListProps) {
  return (
    <ul>
      {benefits.map((benefit) => (
        <li key={benefit.id}>
          <h3>{benefit.title}</h3>
          <p>{benefit.description}</p>
          <PlaceholderNote show={benefit.isPlaceholder} />
        </li>
      ))}
    </ul>
  );
}
