import { ButtonLink } from "@/components/ui/ButtonLink";
import { DrawnStroke } from "@/components/ui/DrawnStroke";
import { Reveal } from "@/components/ui/Reveal";
import { membershipHighlights } from "@/data/membership";
import { membershipUnderline, sparks } from "./sectionStrokes";
import styles from "./MembershipSection.module.css";

/**
 * Levi pozivni blok pod Pisarno (bordo): zakaj se včlaniti, pogoji in gumb »Včlani se«.
 * Postavitev ob bloku z idejami določa ClosingPair; besedila razlogov so v src/data/membership.ts.
 */
export function MembershipSection() {
  return (
    <section id="clanstvo" aria-labelledby="membership-heading" className={styles.section}>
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

      <ul className={styles.points}>
        {membershipHighlights.map(({ id, sl }, index) => (
          <li key={id} className={styles.point}>
            <Reveal delay={index * 0.1} y={16}>
              <h3 className={styles.pointTitle}>{sl.title}</h3>
              <p className={styles.pointText}>{sl.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <Reveal delay={0.1} y={16}>
          <p className={styles.conditions}>
            Za včlanitev potrebuješ stalno prebivališče v UE Maribor ali Pesnica in potrdilo o
            vpisu s svoje fakultete ali srednje šole.
          </p>
          <span className={styles.ctaWrap}>
            <ButtonLink label="Včlani se" href="/clanstvo" variant="white" />
            <DrawnStroke viewBox="0 0 60 60" strokes={sparks} className={styles.sparks} />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
