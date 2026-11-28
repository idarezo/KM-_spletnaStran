import Image from "next/image";
import { ScrollToPisarna } from "@/components/place/PlaceLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DrawnStroke } from "@/components/ui/DrawnStroke";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { Reveal } from "@/components/ui/Reveal";
import { pisarnaContent } from "@/data/pisarna";
import { pisarna, siteConfig } from "@/data/site";
import { heartbeat } from "./sectionStrokes";
import styles from "./PisarnaSection.module.css";

/** Okrasni znak in barva posamezne nalepke (po vrsti kot pisarnaContent.sl.tags). */
const TAG_STYLES = [
  { icon: "♪", className: styles.tagRed },
  { icon: "✳", className: styles.tagYellow },
  { icon: "♥︎", className: styles.tagBurgundy },
] as const;

/**
 * »Pisarna kot srce KMŠ«: samostojen vodoravni razdelek. Na eni strani velika fotografija z
 * nalepkami, na drugi naslov s srčnim utripom, opis, lokacija z uradnimi urami in zemljevid.
 * Ročno napisan zapis spodaj vodi v pozivna bloka (ClosingPair).
 * Naslov in uradne ure so iz siteConfig.contact. Fotografija je z uradne strani KMŠ o koncertih
 * v Pisarni (avtorski žig ostane viden).
 */
export function PisarnaSection() {
  const { address, officeHours } = siteConfig.contact;
  const t = pisarnaContent.sl;

  return (
    <section id={pisarna.id} aria-labelledby="pisarna-heading" className={styles.section}>
      <ScrollToPisarna />

      <div className={styles.layout}>
        <div className={styles.media}>
          <Reveal>
            <div className={styles.frame}>
              <div className={styles.photo}>
                <Image
                  src="/images/projects/koncerti-v-pisarni.jpg"
                  alt={t.photoAlt}
                  fill
                  sizes="(max-width: 959px) 92vw, 55vw"
                  className={styles.image}
                />
              </div>
            </div>
          </Reveal>
          <ul className={styles.tags}>
            {t.tags.map((tag, index) => (
              <li key={tag} className={styles.tagItem}>
                <Reveal delay={0.25 + index * 0.18} y={16}>
                  <span className={`${styles.tag} ${TAG_STYLES[index].className}`}>
                    <span aria-hidden="true">{TAG_STYLES[index].icon}</span>
                    {tag}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.info}>
          <Reveal>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h2 id="pisarna-heading" className={styles.heading}>
              <span className={styles.line}>{t.titleStart}</span>{" "}
              <span className={styles.line}>
                <em className={styles.accent}>{t.titleAccent}</em> {t.titleEnd}
              </span>
            </h2>
          </Reveal>
          {/* Srčni utrip, ki se nariše pod naslovom. */}
          <div className={styles.pulseArea}>
            <DrawnStroke viewBox="0 0 600 80" strokes={heartbeat} className={styles.pulse} stretch />
          </div>
          <Reveal delay={0.15}>
            <p className={styles.lead}>{t.lead}</p>
            <p className={styles.text}>{t.text}</p>
            <dl className={styles.facts}>
              <div>
                <dt>{t.addressLabel}</dt>
                <dd>{address}</dd>
              </div>
              <div>
                <dt>{t.hoursLabel}</dt>
                {officeHours.map((hours) => (
                  <dd key={hours}>{hours}</dd>
                ))}
              </div>
            </dl>
            <ButtonLink label={t.mapLabel} href={pisarna.mapUrl} variant="red" external />
          </Reveal>
        </div>
      </div>

      {/* Prehod v pozivna bloka. */}
      <div className={styles.bridge}>
        <HandwrittenNote text={t.bridge} arrow="down" tone="red" tilt={-3} />
      </div>
    </section>
  );
}
