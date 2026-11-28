import Link from "next/link";
import { PolaroidCollage } from "@/components/polaroid/PolaroidCollage";
import { heroActions, siteConfig } from "@/data/site";
import { getHeroPhotos } from "@/lib/content";
import styles from "./Hero.module.css";
import { HeroTitle } from "./HeroTitle";

export async function Hero() {
  const photos = await getHeroPhotos();

  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.text}>
          <HeroTitle />
          <p>{siteConfig.name} – spletna stran v pripravi.</p>
        </div>
        <ul className={styles.postits}>
          {heroActions.map((action) => (
            <li key={action.href} className={styles.postit}>
              <Link href={action.href} className={styles.postitLink}>
                {action.label}
                <svg
                  className={styles.arrow}
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <PolaroidCollage photos={photos} />
    </section>
  );
}
