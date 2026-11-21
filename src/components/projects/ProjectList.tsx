import type { Project } from "@/types/content";
import { ProjectCard } from "./ProjectCard";

interface ProjectListProps {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}

export function ProjectList({ projects, headingLevel }: ProjectListProps) {
  if (projects.length === 0) return <p>Projekti bodo kmalu objavljeni.</p>;

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
