import { DrawnStroke } from "@/components/ui/DrawnStroke";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { Reveal } from "@/components/ui/Reveal";
import { IdeaCta } from "./IdeaCta";
import { ideaRays, scribbleUnderline } from "./sectionStrokes";
import styles from "./ParticipationSection.module.css";

/**
 * Desni pozivni blok pod Pisarno (rdeč, #EB1C38): vabilo k oddaji idej. Povezava vodi na
 * /kontakt (obrazca za oddajo idej še ni, zato ga ne simuliramo). Postavitev določa ClosingPair.
 */
export function ParticipationSection() {
  return (
    <section id="sodeluj" aria-labelledby="ideas-heading" className={styles.section}>
      <Reveal y={32}>
        <h2 id="ideas-heading" className={styles.heading}>
          Maš idejo? Posheraj z{" "}
          <span className={styles.word}>
            nami
            <DrawnStroke viewBox="0 0 400 60" strokes={scribbleUnderline} className={styles.underline} stretch />
          </span>
        </h2>
        <p className={styles.lead}>
          Koncert, delavnica, projekt ali nekaj čisto novega? Povej nam, kaj bi rad ustvaril v
          Mariboru.
        </p>
      </Reveal>

      <div className={styles.cta}>
        <HandwrittenNote text="čakamo te!" arrow="down" tone="white" tilt={-4} />
        <div className={styles.noteArea}>
          <DrawnStroke viewBox="0 0 120 60" strokes={ideaRays} className={styles.rays} />
          <IdeaCta label="Predlagaj idejo" href="/kontakt" />
        </div>
      </div>
    </section>
  );
}
