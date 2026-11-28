import Image from "next/image";
import type { CSSProperties } from "react";
import type { TeamMember } from "@/types/content";
import styles from "./TeamMemberCard.module.css";

/** Subtilni nagibi (stopinje) po vrsti; ponavljajo se, da mreža ostane umirjena. */
const TILTS = [-2.2, 1.6, -1.1, 2.1, -1.7, 1.2] as const;

/** Iz imena izpelje začetnici za monogram (npr. »Urban Kavkler« → »UK«). */
function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/**
 * Kartica člana ekipe v stilu polaroida: fotografija (ali barvni monogram) v belem okvirju z
 * debelejšim spodnjim robom in subtilnim nagibom; ime, vloga in javni e-naslov so tik pod okvirjem.
 * Hover/fokus: kartica se rahlo dvigne, poravna in dobi močnejšo senco.
 */
export function TeamMemberCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  const tilt = TILTS[index % TILTS.length];

  return (
    <article className={styles.card} style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      <div className={styles.polaroid}>
        <div className={styles.photo}>
          {member.photo ? (
            <Image
              src={member.photo.src}
              alt={member.photo.alt}
              fill
              sizes="(max-width: 767px) 70vw, 280px"
              className={styles.image}
            />
          ) : (
            <span
              className={`${styles.monogram} ${index % 2 === 0 ? styles.yellow : styles.primary}`}
              aria-hidden="true"
            >
              {initials(member.name)}
            </span>
          )}
        </div>
      </div>
      <div className={styles.text}>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.role}>{member.role}</p>
        {member.email ? (
          <a href={`mailto:${member.email}`} className={styles.email}>
            {member.email}
          </a>
        ) : null}
      </div>
    </article>
  );
}
