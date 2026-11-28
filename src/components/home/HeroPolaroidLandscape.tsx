import Link from "next/link";
import { PolaroidCollage } from "@/components/polaroid/PolaroidCollage";
import { heroPolaroidContent } from "@/data/site";
import { getHeroPhotos } from "@/lib/content";
import { FeaturedCardSequence } from "./FeaturedCardSequence";
import { HeroLandscapeTitle } from "./HeroLandscapeTitle";
import styles from "./HeroPolaroidLandscape.module.css";

/**
 * Različica Hero z LEŽEČIM Polaroidom: ozki robovi zgoraj, spodaj in levo,
 * širši desni rob je navpična povezava »Včlani se ↗«. Pokončna različica je
 * v HeroPolaroid.tsx (preklop: src/data/heroVariant.ts).
 */
export async function HeroPolaroidLandscape() {
  const photos = await getHeroPhotos();
  const { description, cta, badge } = heroPolaroidContent;

  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.content}>
        <FeaturedCardSequence className={styles.cardSlot}>
          <div className={styles.card}>
            <div className={styles.window}>
              <HeroLandscapeTitle />
              <p className={styles.description}>{description}</p>
              <span className={styles.badge} aria-hidden="true">
                {badge}
              </span>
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
        </FeaturedCardSequence>
      </div>
      <PolaroidCollage photos={photos} />
    </section>
  );
}
