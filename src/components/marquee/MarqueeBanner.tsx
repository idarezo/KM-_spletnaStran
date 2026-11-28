import styles from "./MarqueeBanner.module.css";

/** Privzeto število ponovitev seznama znotraj ene skupine (skupina mora biti širša od zaslona). */
const DEFAULT_REPEATS = 4;

interface MarqueeBannerProps {
  /** Sporočila v pasu (glej src/data/marquee.ts). */
  items: readonly string[];
  /** Ločilo med sporočili. */
  separator: string;
  /** Oznaka področja za bralnike zaslona. */
  label?: string;
  /** "breaking": temno bordo pas pod novicami (glej MarqueeBanner.module.css). */
  variant?: "hero" | "breaking";
  /** Ponovitve seznama v eni skupini; pri kratkih besedilih povečaj, da skupina preseže zaslon (tudi 4K). */
  repeats?: number;
}

/**
 * Neskončno drseč pas (samo CSS, brez stanja v Reactu).
 *
 * Zanka brez šiva: znotraj traku sta dve enaki skupini, trak se premika za
 * natanko -50 % (širina ene skupine). Vsaka skupina je širša od zaslona, ker
 * se sporočila ponovijo REPEATS-krat.
 * Dostopnost: bralniki zaslona preberejo besedilo samo enkrat (skrit odstavek),
 * drseč, podvojen trak je aria-hidden. Pri zmanjšanem gibanju se prikaže
 * statična, berljiva vrstica brez podvojitev.
 */
export function MarqueeBanner({
  items,
  separator,
  label = "Obvestila KMŠ",
  variant = "hero",
  repeats = DEFAULT_REPEATS,
}: MarqueeBannerProps) {
  if (items.length === 0) return null;

  const renderGroup = (isDuplicate: boolean) => (
    <ul className={`${styles.group} ${isDuplicate ? styles.duplicate : ""}`}>
      {Array.from({ length: repeats }, (_, repeat) =>
        items.map((item, index) => (
          <li
            key={`${repeat}-${index}`}
            className={[
              styles.item,
              repeat > 0 ? styles.repeat : "",
              repeat === 0 && index === items.length - 1 ? styles.lastOfSet : "",
            ].join(" ")}
          >
            <span>{item}</span>
            <span className={styles.separator}>{separator}</span>
          </li>
        )),
      )}
    </ul>
  );

  return (
    <section
      className={`${styles.banner} ${variant === "breaking" ? styles.breaking : ""}`}
      aria-label={label}
    >
      <p className={styles.srOnly}>{items.join(", ")}</p>
      <div className={styles.track} aria-hidden="true">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </section>
  );
}
