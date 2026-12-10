import type { ReactNode } from "react";
import { AnimatedHeading } from "./AnimatedHeading";
import { DrawnStroke } from "./DrawnStroke";
import { titleUnderline } from "./strokes";
import styles from "./PageHero.module.css";

type Tone = "cream" | "dark" | "red";

interface PageHeroProps {
  /** Naslov strani (h1). Zapisan običajno; velike črke naredi CSS. */
  title: string;
  /** Kratek uvod pod naslovom. */
  lead?: string;
  tone?: Tone;
  /** Dodatna vsebina pod uvodom (npr. gumb ali zapisek). */
  children?: ReactNode;
  /**
   * Okrasni elementi (npr. nalepke) v desnem stolpcu pod naslovom. Na ozkih zaslonih pridejo
   * pod besedilo. Stojijo neposredno na ozadju (brez kartice) in nikoli ne prekrijejo naslova.
   */
  decoration?: ReactNode;
  /** Manjši spodnji odmik (npr. ko takoj sledijo filtri). */
  compact?: boolean;
  /** Odmev naslova: isto besedilo v nežni barvi, zamaknjeno za glavnim naslovom (okrasno). */
  echo?: boolean;
  /** Ročno narisana podčrtava pod zadnjo besedo naslova. */
  underline?: boolean;
  /** Ozadje s teksturo zmečkanega papirja (le za kremni ton), z rahlim kremnim prekrivnim slojem. */
  paper?: boolean;
  /** Pripis ob naslovu: na namizju desno od njega, na ožjih zaslonih pod uvodom. */
  aside?: ReactNode;
}

/**
 * Zgornji del notranjih strani: velik urejevalski naslov čez celotno širino, tik pod glavo.
 * Besede naslova se zaporedno pojavijo. Vsaka stran ima en sam h1.
 */
export function PageHero({
  title,
  lead,
  tone = "cream",
  children,
  decoration,
  compact = false,
  echo = false,
  underline = false,
  paper = false,
  aside,
}: PageHeroProps) {
  const text = (
    <>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {children ? <div className={styles.extra}>{children}</div> : null}
    </>
  );

  return (
    <section
      className={`${styles.hero} ${styles[tone]} ${decoration ? styles.hasDecoration : ""} ${compact ? styles.compact : ""} ${underline ? styles.underlined : ""} ${paper ? styles.paper : ""} ${aside ? styles.hasAside : ""}`}
    >
      <div className={styles.titleWrap}>
        {echo ? (
          // Enaka zgradba besed kot v AnimatedHeading, da se vrstice lomijo enako.
          <span className={`${styles.title} ${styles.echo}`} aria-hidden="true">
            {title.split(" ").map((word, index, words) => (
              <span key={index} className={styles.echoWord}>
                {word}
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ) : null}
        <AnimatedHeading
          text={title}
          className={styles.title}
          lastWordDecoration={
            underline ? (
              <DrawnStroke viewBox="0 0 400 50" strokes={titleUnderline} className={styles.underline} stretch />
            ) : null
          }
        />
      </div>
      {decoration ? (
        <div className={styles.lower}>
          <div>{text}</div>
          <div className={styles.decoration}>{decoration}</div>
        </div>
      ) : (
        text
      )}
      {aside ? <div className={styles.aside}>{aside}</div> : null}
    </section>
  );
}
