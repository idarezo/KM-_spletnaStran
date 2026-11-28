import Link from "next/link";
import { PolaroidCollage } from "@/components/polaroid/PolaroidCollage";
import { heroPolaroidContent, sloganParts } from "@/data/site";
import { getHeroPhotos } from "@/lib/content";
import { FeaturedCardEntrance } from "./FeaturedCardEntrance";
import styles from "./HeroPolaroid.module.css";

/**
 * Alternativna različica Hero sekcije: naslov je v veliki pokončni Polaroid
 * kartici nad kolažem. Obstoječa različica je v Hero.tsx (preklop: src/data/heroVariant.ts).
 *
 * Zgradba kartice (kot pravi Polaroid): ozek rob zgoraj in ob straneh,
 * pravokotno "okno" z besedilom in debelejši spodnji rob s povezavo.
 */
export async function HeroPolaroid() {
  const photos = await getHeroPhotos();
  const { description, cta } = heroPolaroidContent;

  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.content}>
        <FeaturedCardEntrance className={styles.cardSlot}>
          <div className={styles.card}>
            <div className={styles.window}>
              <h1 id="hero-heading" className={styles.title}>
                <span className={styles.lead}>{sloganParts.lead}</span>{" "}
                <span className={styles.middle}>{sloganParts.middle}</span>{" "}
                <span className={styles.highlight}>{sloganParts.highlight}</span>
              </h1>
              <p className={styles.description}>{description}</p>
            </div>
            <Link href={cta.href} className={styles.cta}>
              <span className={styles.ctaText}>
                {cta.label}
                <svg
                  className={styles.ctaArrow}
                  viewBox="0 0 24 24"
                  width="1em"
                  height="1em"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </FeaturedCardEntrance>
      </div>
      <PolaroidCollage photos={photos} />
    </section>
  );
}
