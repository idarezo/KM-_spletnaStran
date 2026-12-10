import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectsStickers } from "@/components/projects/ProjectsStickers";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { PageHero } from "@/components/ui/PageHero";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projekti",
  description:
    "Ftrgatev, Cantus, KMŠ Kreativa, KMŠ oder, Stand UP in drugi projekti Kluba mariborskih študentov.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        echo
        underline
        title="Nea samo govorimo. Tudi naredimo."
        lead="Projekti, ki jih mladi v KMŠ ustvarjamo iz leta v leto: od glasbe in humorja do delavnic in dobrodelnosti."
        decoration={<ProjectsStickers />}
      >
        <HandwrittenNote text="poglej, kaj vse smo že naredili" arrow="down" tone="red" />
      </PageHero>
      <Band tone="cream" spacing="tight">
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} />
        ) : (
          <p>Projekti bodo kmalu objavljeni.</p>
        )}
      </Band>
      <CTASection
        title="Imaš idejo za nov projekt?"
        text="KMŠ ustvarjamo skupaj. Piši nam ali se včlani in pridi poleg!"
        primary={{ label: "Piši nam", href: "/kontakt#ideja" }}
        secondary={{ label: "Postani član", href: "/clanstvo" }}
      />
    </>
  );
}
