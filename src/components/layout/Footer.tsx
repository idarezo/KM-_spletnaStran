import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { navigation, pisarna, siteConfig, socialLinks, youtubeUrl } from "@/data/site";
import styles from "./Footer.module.css";

/**
 * Noga: uradno ime, preverjeni kontaktni podatki (siteConfig.contact), navigacija in družbena
 * omrežja na temni podlagi.
 */
export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <h2 className={styles.name}>{siteConfig.name}</h2>
          <p className={styles.city}>{siteConfig.city}</p>
        </div>

        <address className={styles.contact}>
          <h3 className={styles.label}>Kontakt</h3>
          <p>
            {pisarna.name}, {contact.address}
          </p>
          <p>
            <a href={`mailto:${contact.email}`} className={styles.link}>
              {contact.email}
            </a>
          </p>
          <p>
            {contact.phone} ({contact.phoneContact})
          </p>
          <p>Uradne ure: {contact.officeHours.join(", ")}</p>
        </address>

        <nav aria-label="Noga" className={styles.nav}>
          <h3 className={styles.label}>Navigacija</h3>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.social}>
          <h3 className={styles.label}>Sledi nam</h3>
          <ul>
            <li>
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={styles.link}>
                Instagram
                <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
              </a>
            </li>
            <li>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                YouTube
                <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
              </a>
            </li>
          </ul>
          <div className={styles.newsletter}>
            <h3 className={styles.label}>Novice na mail</h3>
            <NewsletterForm variant="compact" />
          </div>
        </div>
      </div>
    </footer>
  );
}
