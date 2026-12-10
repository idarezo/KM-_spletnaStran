import Image from "next/image";
import Link from "next/link";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import type { Project } from "@/types/content";
import styles from "./ProjectDetail.module.css";
import { ProjectTile } from "./ProjectTile";

interface ProjectDetailProps {
  project: Project;
  /** Drugi projekti za razdelek »Poglej še«. */
  others: Project[];
}

/**
 * Večkrat uporaben prikaz podrobnosti projekta: velik naslov, velika fotografija, besedilo po
 * odstavkih, povezava na uradno stran in izbor drugih projektov. Projekt je ponavljajoča se
 * pobuda, ne datiran dogodek.
 */
export function ProjectDetail({ project, others }: ProjectDetailProps) {
  const paragraphs = project.details && project.details.length > 0 ? project.details : [project.description];

  return (
    <>
      <PageHero title={project.title} lead={project.summary} compact>
        <div className={styles.labels}>
          {project.category ? <StickerLabel variant="red">{project.category}</StickerLabel> : null}
          <StickerLabel variant="ink">Projekt</StickerLabel>
        </div>
      </PageHero>

      <Band tone="cream" spacing="tight">
        {project.image ? (
          <Reveal>
            <div className={styles.photo}>
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 1100px) 92vw, 1100px"
                priority
                className={styles.image}
              />
            </div>
          </Reveal>
        ) : null}
        <Reveal delay={0.1}>
          <div className={styles.body}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            {project.sourceUrl ? (
              <p>
                <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Uradna stran projekta (klub-kms.si) ↗
                </a>
              </p>
            ) : null}
            <p>
              <Link href="/projekti" className={styles.link}>
                ← Vsi projekti
              </Link>
            </p>
          </div>
        </Reveal>
      </Band>

      {others.length > 0 ? (
        <Band tone="white" labelledBy="others-heading">
          <h2 id="others-heading" className={styles.othersHeading}>
            Poglej še
          </h2>
          <ul className={styles.others}>
            {others.map((other) => (
              <li key={other.slug}>
                <ProjectTile project={other} ratio="wide" sizes="(max-width: 767px) 92vw, 33vw" />
              </li>
            ))}
          </ul>
        </Band>
      ) : null}

      <CTASection
        title="Pridi poleg!"
        text="Projekte ustvarjamo skupaj. Včlani se ali nam piši z idejo."
        primary={{ label: "Postani član", href: "/clanstvo" }}
        secondary={{ label: "Piši nam", href: "/kontakt" }}
      />
    </>
  );
}
