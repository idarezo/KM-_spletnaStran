import Link from "next/link";
import { ProjectList } from "@/components/projects/ProjectList";
import { Section } from "@/components/ui/Section";
import { getProjects } from "@/lib/content";

export async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <Section id="projekti" title="Projekti">
      <ProjectList projects={projects} />
      <p>
        <Link href="/projekti">Vsi projekti</Link>
      </p>
    </Section>
  );
}
