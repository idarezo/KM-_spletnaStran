import Link from "next/link";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  label: string;
  href: string;
  variant?: "red" | "ink" | "outline" | "white";
  /** Zunanja povezava: odpre se v novem zavihku. */
  external?: boolean;
}

/** Gumb-povezava (rdeč, črn, bel ali obrobljen) z odmaknjeno senco in puščico, ki se ob hoverju premakne. */
export function ButtonLink({ label, href, variant = "red", external = false }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;
  const content = (
    <>
      {label}
      <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" aria-hidden="true" focusable="false">
        <path
          d="M7 17L17 7M9 7h8v8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
