import { socialLinks } from "@/data/site";
import styles from "./InstagramCta.module.css";

/**
 * Gumb »Da ne boš zamudu! ↗« na uradni Instagram KMŠ (varno v novem zavihku).
 * Uporablja se v praznem stanju in pod izborom preteklih dogodkov.
 */
export function InstagramCta() {
  return (
    <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={styles.cta}>
      Da ne boš zamudu!
      <svg
        className={styles.arrow}
        viewBox="0 0 24 24"
        width="1.1em"
        height="1.1em"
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
      <span className={styles.srOnly}> (Instagram KMŠ, odpre se v novem zavihku)</span>
    </a>
  );
}
