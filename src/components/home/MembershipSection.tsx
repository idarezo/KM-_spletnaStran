import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import styles from "./MembershipSection.module.css";

/**
 * Besedila blokov so povzeta po uradni strani KMŠ (razdelek »Naša zgodba«, glej tudi O nas).
 * Konkretnih ugodnosti, popustov ali cen NE navajamo, ker niso potrjeni (docs/NEXT_STEPS.md).
 */
const VALUES = [
  {
    label: "Razvoj",
    title: "Priložnosti za rast",
    text: "Z izvedbo dogodkov na različnih področjih študentom omogočamo pester nabor priložnosti za razvoj in osebnostno rast.",
    tone: "yellow",
    tilt: -2,
  },
  {
    label: "Podpora",
    title: "Podpora in pomoč",
    text: "Nudimo podporo in pomoč ter spodbujamo izražanje in razvijanje lastnih talentov.",
    tone: "cream",
    tilt: 1.5,
  },
  {
    label: "Prosti čas",
    title: "Aktivno preživljanje časa",
    text: "Poskrbimo za aktivno preživljanje prostega časa.",
    tone: "white",
    tilt: -1,
  },
] as const;

/** Predogled članstva: bordo pas z bloki v slogu nalepk, ki se zaporedno razkrijejo. */
export function MembershipSection() {
  return (
    <section id="clanstvo" aria-labelledby="membership-heading" className={styles.section}>
      <Reveal>
        <h2 id="membership-heading" className={styles.heading}>
          Bit član? To se splača!
        </h2>
        <p className={styles.lead}>
          Včlani se v KMŠ in postani del skupnosti, ki že 25 let popestruja študentski vsakdan v
          Mariboru.
        </p>
      </Reveal>

      <ul className={styles.cards}>
        {VALUES.map((value, index) => (
          <li key={value.title}>
            <Reveal delay={index * 0.12}>
              <article
                className={`${styles.card} ${styles[value.tone]}`}
                style={{ "--tilt": `${value.tilt}deg` } as CSSProperties}
              >
                <StickerLabel variant="ink" tilt={-3}>
                  {value.label}
                </StickerLabel>
                <h3 className={styles.cardTitle}>{value.title}</h3>
                <p className={styles.cardText}>{value.text}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <p className={styles.conditions}>
          Za včlanitev potrebuješ stalno prebivališče v UE Maribor ali Pesnica in potrdilo o vpisu
          s svoje fakultete ali srednje šole.
        </p>
        <ButtonLink label="Pridi poleg!" href="/clanstvo" variant="white" />
      </Reveal>
    </section>
  );
}
