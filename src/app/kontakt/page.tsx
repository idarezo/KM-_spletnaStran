import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Band } from "@/components/ui/Band";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { siteConfig, socialLinks, youtubeUrl } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt Kluba mariborskih študentov: naslov Pisarne na Vetrinjski 30 v Mariboru, e-pošta, telefon in družbena omrežja.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHero
        echo
        underline
        title="Maš idejo? Čuj, piši nam!"
        lead="Vprašanje, predlog ali ideja za dogodek? Oglasi se, pa se dogovorimo."
      />

      <Band tone="cream">
        <div className={styles.layout}>
          <Reveal>
            <h2 className={styles.heading}>Kje smo</h2>
            <address className={styles.address}>
              <p>
                <strong className={styles.strong}>Naslov</strong>
                <br />
                {siteConfig.name}, Pisarna
                <br />
                {contact.address}
              </p>
              <p>
                <strong className={styles.strong}>E-pošta</strong>
                <br />
                <a href={`mailto:${contact.email}`} className={styles.link}>
                  {contact.email}
                </a>
              </p>
              <p>
                <strong className={styles.strong}>Telefon</strong>
                <br />
                {contact.phone} ({contact.phoneContact})
              </p>
              <p>
                <strong className={styles.strong}>Uradne ure</strong>
                <br />
                {contact.officeHours.map((line) => (
                  <span key={line} className={styles.line}>
                    {line}
                  </span>
                ))}
              </p>
            </address>
            <p className={styles.social}>
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={styles.link}>
                Instagram
              </a>
              {" · "}
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                YouTube
              </a>
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className={styles.formHeader}>
              <h2 className={styles.heading}>Piši nam</h2>
              <StickerLabel variant="yellow" tilt={3}>
                Prototip
              </StickerLabel>
            </div>
            <HandwrittenNote text="odgovorimo čim prej" arrow="down" tone="red" tilt={-3} />
            <ContactForm />
          </Reveal>
        </div>
      </Band>
    </>
  );
}
