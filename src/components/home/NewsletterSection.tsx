import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { newsletterSignupUrl } from "@/data/newsletter";
import { socialLinks } from "@/data/site";
import styles from "./NewsletterSection.module.css";

/**
 * Temen pas z vabilom k spremljanju. Integracije za novičnik še ni, zato namesto (lažnega) obrazca
 * kaže povezavo na Instagram. Ko v src/data/newsletter.ts vpišeš URL prijave, se prikaže še
 * gumb za prijavo na novičnik.
 */
export function NewsletterSection() {
  return (
    <section id="novicnik" aria-labelledby="newsletter-heading" className={styles.section}>
      <Reveal>
        <h2 id="newsletter-heading" className={styles.heading}>
          Čuj, nea zamudit!
        </h2>
        <p className={styles.lead}>Nove ideje, dogodki in obvestila. Vse na enem mestu.</p>
        <div className={styles.actions}>
          <ButtonLink label="Spremljaj nas na Instagramu" href={socialLinks.instagram} variant="white" external />
          {newsletterSignupUrl ? (
            <ButtonLink label="Prijava na novičnik" href={newsletterSignupUrl} variant="outline" external />
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
