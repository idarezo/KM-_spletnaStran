import Image from "next/image";
import Link from "next/link";
import { StickerLabel } from "@/components/ui/StickerLabel";
import type { Project } from "@/types/content";
import styles from "./ProjectTile.module.css";

interface ProjectTileProps {
  project: Project;
  /** Razmerje stranic fotografije (asimetrična mreža). */
  ratio?: "wide" | "square" | "tall";
  priority?: boolean;
  sizes?: string;
}

/**
 * Ploščica projekta: velika fotografija, nalepka kategorije, krepek naslov in kratek opis.
 * Hover/fokus: fotografija se rahlo poveča, naslov postane rdeč, puščica se premakne,
 * nalepka se rahlo zasuče. Celotna ploščica je ena povezava na podrobnosti projekta.
 */
export function ProjectTile({
  project,
  ratio = "wide",
  priority = false,
  sizes = "(max-width: 767px) 92vw, 50vw",
}: ProjectTileProps) {
  return (
    <Link href={`/projekti/${project.slug}`} className={styles.tile}>
      <span className={`${styles.photo} ${styles[ratio]}`}>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={styles.image}
          />
        ) : null}
        {project.category ? (
          <span className={styles.sticker}>
            <StickerLabel variant="yellow">{project.category}</StickerLabel>
          </span>
        ) : null}
      </span>
      <span className={styles.text}>
        <span className={styles.titleRow}>
          <h3 className={styles.title}>{project.title}</h3>
          <svg
            className={styles.arrow}
            viewBox="0 0 24 24"
            width="28"
            height="28"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M7 17L17 7M9 7h8v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className={styles.summary}>{project.summary}</span>
      </span>
    </Link>
  );
}
