import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import type { TeamMember } from "@/types/content";

interface TeamListProps {
  members: TeamMember[];
}

export function TeamList({ members }: TeamListProps) {
  return (
    <ul>
      {members.map((member) => (
        <li key={member.id}>
          <p>
            <strong>{member.name}</strong> – {member.role}
          </p>
          <PlaceholderNote show={member.isPlaceholder} />
        </li>
      ))}
    </ul>
  );
}
