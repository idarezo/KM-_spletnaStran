import Image from "next/image";
import Link from "next/link";
import { headerCta, navigation, siteConfig } from "@/data/site";
import styles from "./Header.module.css";
import { HeaderNav } from "./HeaderNav";
import { StickyHeader } from "./StickyHeader";

/**
 * Glava: logotip levo, navigacija in CTA desno (namizje) oz. hamburger (mobilno).
 * Burgundska, lepljiva (sticky). Aktivna stran in mobilni meni sta v HeaderNav,
 * stanje lepljivosti (z-index) v StickyHeader.
 */
export function Header() {
  return (
    <StickyHeader>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/images/logo-kms-on-dark.png"
            alt={`${siteConfig.name} – domov`}
            width={640}
            height={403}
            priority
            className={styles.logoImage}
          />
        </Link>
        <HeaderNav items={navigation} cta={headerCta} />
      </div>
    </StickyHeader>
  );
}
