import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { Reveal } from "@/components/ui/Reveal";
import { IdeaCta } from "./IdeaCta";
import styles from "./ParticipationSection.module.css";

/**
 * Rdeč pas (#EB1C38) z vabilom k oddaji idej. Povezava vodi na /kontakt (obrazca za oddajo idej
 * še ni, zato ga ne simuliramo).
 */
export function ParticipationSection() {
  return (
    <section id="sodeluj" aria-labelledby="ideas-heading" className={styles.section}>
      <div className={styles.text}>
        <Reveal y={32}>
          <h2 id="ideas-heading" className={styles.heading}>
            Maš idejo? Nea je šparat!
          </h2>
          <p className={styles.lead}>
            Koncert, delavnica, projekt ali nekaj čisto novega? Povej nam, kaj bi rad ustvaril v
            Mariboru.
          </p>
        </Reveal>
      </div>

      <div className={styles.cta}>
        <HandwrittenNote text="čakamo te!" arrow="down" tone="white" tilt={-4} />
        <IdeaCta label="Povej nam!" href="/kontakt" />
      </div>
    </section>
  );
}
