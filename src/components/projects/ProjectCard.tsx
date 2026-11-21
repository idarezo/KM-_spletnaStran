import Link from "next/link";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import type { Project } from "@/types/content";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
}

export function ProjectCard({ project, headingLevel = "h3" }: ProjectCardProps) {
  const Heading = headingLevel;

  return (
    <article>
      <Heading>
        <Link href={`/projekti/${project.slug}`}>{project.title}</Link>
      </Heading>
      <p>{project.summary}</p>
      <PlaceholderNote show={project.isPlaceholder} />
    </article>
  );
}
