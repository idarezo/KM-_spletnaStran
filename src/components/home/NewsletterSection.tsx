import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";
import { socialLinks } from "@/data/site";
import { DrawnStroke } from "@/components/ui/DrawnStroke";
import { mailTrail, scribbleUnderline } from "./sectionStrokes";
import { SlantedEdge } from "./SlantedEdge";
import styles from "./NewsletterSection.module.css";

/**
 * Temen pas z vabilom k spremljanju: najprej prijava na novice (NewsletterForm), kot druga
 * možnost povezava na Instagram.
 */
export function NewsletterSection() {
  return (
    <section id="novicnik" aria-labelledby="newsletter-heading" className={styles.section}>
      <SlantedEdge color="var(--color-burgundy)" higher="right" offset={["start 95%", "start 20%"]} tiltPast={0.8} />
      <DrawnStroke viewBox="0 0 360 220" strokes={mailTrail} className={styles.trail} />
      <Reveal>
        <h2 id="newsletter-heading" className={styles.heading}>
          Čuj, nea{" "}
          <span className={styles.word}>
            zamudit!
            <DrawnStroke viewBox="0 0 400 60" strokes={scribbleUnderline} className={styles.underline} stretch />
          </span>
        </h2>
        <p className={styles.lead}>Nove ideje, dogodki in obvestila. Vse na enem mestu.</p>
        <div className={styles.form}>
          <NewsletterForm />
        </div>
        <p className={styles.alternative}>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={styles.instagram}>
            …ali nas spremljaj na Instagramu <span aria-hidden="true">↗</span>
            <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
          </a>
        </p>
      </Reveal>
    </section>
  );
}
