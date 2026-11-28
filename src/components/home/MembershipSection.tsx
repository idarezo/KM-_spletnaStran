import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { membershipHighlights } from "@/data/membership";
import { DrawnStroke } from "@/components/ui/DrawnStroke";
import { membershipUnderline, sparks } from "./sectionStrokes";
import { SlantedEdge } from "./SlantedEdge";
import styles from "./MembershipSection.module.css";

/** Videz treh blokov (po vrsti); besedila so v src/data/membership.ts. */
const STYLES = [
  { tone: "yellow", tilt: -2 },
  { tone: "cream", tilt: 1.5 },
  { tone: "white", tilt: -1 },
] as const;

/** Predogled članstva: bordo pas z bloki v slogu nalepk, ki se zaporedno razkrijejo. */
export function MembershipSection() {
  return (
    <section id="clanstvo" aria-labelledby="membership-heading" className={styles.section}>
      <SlantedEdge color="var(--color-cream)" higher="right" offset={["start 90%", "start 20%"]} tiltPast={0.8} />
      <Reveal>
        <h2 id="membership-heading" className={styles.heading}>
          Bit član? To se{" "}
          <span className={styles.word}>
            splača!
            <DrawnStroke viewBox="0 0 400 50" strokes={membershipUnderline} className={styles.underline} stretch />
          </span>
        </h2>
        <p className={styles.lead}>
          Včlani se v KMŠ in postani del skupnosti, ki že 25 let popestruja študentski vsakdan v
          Mariboru.
        </p>
      </Reveal>

      <ul className={styles.cards}>
        {membershipHighlights.map(({ id, sl }, index) => (
          <li key={id}>
            <Reveal delay={index * 0.12}>
              <article
                className={`${styles.card} ${styles[STYLES[index].tone]}`}
                style={{ "--tilt": `${STYLES[index].tilt}deg` } as CSSProperties}
              >
                <StickerLabel variant="ink" tilt={-3}>
                  {sl.label}
                </StickerLabel>
                <h3 className={styles.cardTitle}>{sl.title}</h3>
                <p className={styles.cardText}>{sl.text}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <p className={styles.conditions}>
          Za včlanitev potrebuješ stalno prebivališče v UE Maribor ali Pesnica in potrdilo o vpisu
          s svoje fakultete ali srednje šole.
        </p>
        <span className={styles.ctaWrap}>
          <ButtonLink label="Pridi poleg!" href="/clanstvo" variant="white" />
          <DrawnStroke viewBox="0 0 60 60" strokes={sparks} className={styles.sparks} />
        </span>
      </Reveal>
    </section>
  );
}
