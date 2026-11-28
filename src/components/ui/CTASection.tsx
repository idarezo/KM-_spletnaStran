import Link from "next/link";
import { Band } from "./Band";
import { Reveal } from "./Reveal";
import styles from "./CTASection.module.css";

interface CtaLink {
  label: string;
  href: string;
  /** Zunanja povezava: odpre se v novem zavihku. */
  external?: boolean;
}

interface CTASectionProps {
  title: string;
  text?: string;
  primary: CtaLink;
  secondary?: CtaLink;
}

function CtaButton({ link, secondary = false }: { link: CtaLink; secondary?: boolean }) {
  const className = `${styles.button} ${secondary ? styles.secondary : styles.primary}`;
  const content = (
    <>
      {link.label}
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

  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className={styles.srOnly}> (odpre se v novem zavihku)</span>
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}

/** Rdeč pas s poziv k dejanju na dnu strani: velik naslov, kratko besedilo in en ali dva gumba. */
export function CTASection({ title, text, primary, secondary }: CTASectionProps) {
  return (
    <Band tone="red">
      <Reveal>
        <h2 className={styles.title}>{title}</h2>
        {text ? <p className={styles.text}>{text}</p> : null}
        <div className={styles.actions}>
          <CtaButton link={primary} />
          {secondary ? <CtaButton link={secondary} secondary /> : null}
        </div>
      </Reveal>
    </Band>
  );
}
