import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types/content";
import styles from "./ProjectGrid.module.css";
import { ProjectTile } from "./ProjectTile";

/** Razmerja stranic po vrsti: velike, ozke in kvadratne fotografije (asimetrična mreža). */
const RATIOS = ["wide", "tall", "square", "wide"] as const;

/**
 * Asimetrična mreža projektov (12 stolpcev): ploščice različnih širin in višin, vsaka druga
 * rahlo spuščena. Na ozkih zaslonih se zložijo v en stolpec. Ploščice se zaporedno pojavijo.
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <>
    <h2 className={styles.srOnly}>Vsi projekti</h2>
    <ul className={styles.grid}>
      {projects.map((project, index) => {
        const tile = (
          <ProjectTile project={project} ratio={RATIOS[index % RATIOS.length]} priority={index < 2} />
        );
        return (
          <li key={project.slug} className={`${styles.cell} ${styles[`cell${index % 4}`]}`}>
            {/* Prva vrstica je vidna takoj (brez zakasnjenega razkritja); ostale se razkrijejo ob drsenju. */}
            {index < 2 ? tile : <Reveal delay={(index % 2) * 0.1}>{tile}</Reveal>}
          </li>
        );
      })}
    </ul>
    </>
  );
}
