import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { InstagramCta } from "./InstagramCta";
import styles from "./ComingSoonSection.module.css";

/**
 * Prazno stanje razdelka »Prihajajoči dogodki«: fotografija izložbe z napisom COMING SOON kot
 * ozadje (napis je na sliki, zato ga HTML ne podvaja), nanjo pa rokopisni pripis, kratko
 * besedilo in gumb na Instagram KMŠ. Prikaže se samo, ko ni prihajajočih dogodkov.
 */
export function ComingSoonSection() {
  return (
    <section aria-labelledby="upcoming-heading" className={styles.section}>
      <h2 id="upcoming-heading" className={styles.heading}>
        Prihajajoči dogodki
      </h2>
      <HandwrittenNote text="čuj, nekaj se kuha!" arrow="down" tone="red" tilt={-6} className={styles.note} />
      <div className={styles.bottom}>
        <p className={styles.text}>Novi dogodki so v pripravi – sledi nam, da boš med prvimi izvedel/-a.</p>
        <InstagramCta />
      </div>
    </section>
  );
}
