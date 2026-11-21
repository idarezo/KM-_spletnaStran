import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { getProjectBySlug, getProjects } from "@/lib/content";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projekti/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return { title: project?.title ?? "Projekt" };
}

export default async function ProjectPage({ params }: PageProps<"/projekti/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <PlaceholderNote show={project.isPlaceholder} />
      <p>
        <Link href="/projekti">← Vsi projekti</Link>
      </p>
    </article>
  );
}
