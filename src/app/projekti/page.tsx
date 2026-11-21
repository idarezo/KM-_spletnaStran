import type { Metadata } from "next";
import { ProjectList } from "@/components/projects/ProjectList";
import { PageIntro } from "@/components/ui/PageIntro";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Projekti" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageIntro title="Projekti" description="Pregled projektov Kluba mariborskih študentov." />
      <ProjectList projects={projects} headingLevel="h2" />
    </>
  );
}
