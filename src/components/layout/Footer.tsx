import { siteConfig } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className={styles.footer}>
      <h2>{siteConfig.name}</h2>
      <address>
        <p>{siteConfig.city}</p>
        <p>E-pošta: {contact.email}</p>
        <p>Telefon: {contact.phone}</p>
        <p>Naslov: {contact.address}</p>
      </address>
      <p>
        <small>Kontaktni podatki so začasni.</small>
      </p>
    </footer>
  );
}
