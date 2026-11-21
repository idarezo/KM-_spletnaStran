import Link from "next/link";
import { navigation, siteConfig } from "@/data/site";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      {/* Začasni besedilni logotip, dokler nimamo pravega logotipa. */}
      <Link href="/" className={styles.logo} aria-label={`${siteConfig.name} – domov`}>
        {siteConfig.shortName}
      </Link>
      <nav aria-label="Glavna navigacija">
        <ul className={styles.nav}>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
