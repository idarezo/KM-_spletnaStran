import Link from "next/link";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { Reveal } from "@/components/ui/Reveal";
import { getProjects } from "@/lib/content";
import styles from "./ProjectsSection.module.css";

/** Trije izpostavljeni, preverjeni projekti in razmerje stranic fotografije v asimetrični mreži. */
const FEATURED = [
  { slug: "ftrgatev", ratio: "wide" },
  { slug: "cantus", ratio: "tall" },
  { slug: "kms-kreativa", ratio: "wide" },
] as const;

/**
 * Predogled projektov na domači strani: kremen pas, velik naslov in tri velike fotografske
 * ploščice v rahlo asimetrični razporeditvi (hover: zoom fotografije, rdeč naslov, premik puščice;
 * to že zagotavlja ProjectTile). Podatki so iz src/data/projects.ts prek src/lib/content.ts.
 */
export async function ProjectsSection() {
  const projects = await getProjects();
  const featured = FEATURED.map(({ slug, ratio }) => ({
    project: projects.find((project) => project.slug === slug),
    ratio,
  }));

  return (
    <section id="projekti" aria-labelledby="projects-heading" className={styles.section}>
      <Reveal>
        <div className={styles.top}>
          <h2 id="projects-heading" className={styles.heading}>
            Nea samo govorimo. Tudi naredimo.
          </h2>
          <Link href="/projekti" className={styles.all}>
            Vsi projekti
            <span aria-hidden="true" className={styles.arrow}>
              {" "}
              ↗
            </span>
          </Link>
        </div>
      </Reveal>

      <ul className={styles.grid}>
        {featured.map(({ project, ratio }, index) =>
          project ? (
            <li key={project.slug} className={`${styles.cell} ${styles[`cell${index}`]}`}>
              <Reveal delay={index * 0.1}>
                <ProjectTile project={project} ratio={ratio} sizes="(max-width: 767px) 92vw, 55vw" />
              </Reveal>
            </li>
          ) : null,
        )}
      </ul>
    </section>
  );
}
