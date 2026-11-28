import type { Metadata } from "next";
import { MembershipSteps } from "@/components/membership/MembershipSteps";
import { Band } from "@/components/ui/Band";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CTASection } from "@/components/ui/CTASection";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import {
  membershipApplyUrl,
  membershipConditions,
  membershipExamples,
  membershipSteps,
} from "@/data/membership";
import { siteConfig } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Članstvo",
  description:
    "Včlani se v Klub mariborskih študentov: pogoji, koraki do včlanitve in povezava na spletno prijavnico.",
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        echo
        underline
        title="Kaj čakaš? Pridi poleg!"
        lead="Včlanitev v Klub mariborskih študentov je enostavna: izpolniš prijavni obrazec in si del ekipe."
      >
        <div className={styles.heroActions}>
          <ButtonLink label="Izpolni prijavnico" href={membershipApplyUrl} external />
          <HandwrittenNote text="to ni težko" arrow="none" tone="red" tilt={-4} />
        </div>
      </PageHero>

      <Band tone="cream" labelledBy="conditions-heading">
        <Reveal>
          <h2 id="conditions-heading" className={styles.heading}>
            Kdo se lahko včlani?
          </h2>
        </Reveal>
        <ul className={styles.conditions}>
          {membershipConditions.map((condition, index) => (
            <li key={condition.title} className={styles.condition}>
              <Reveal delay={index * 0.1}>
                <StickerLabel variant={index === 0 ? "yellow" : "red"} tilt={index === 0 ? -2 : 2}>
                  Pogoj {index + 1}
                </StickerLabel>
                <h3 className={styles.conditionTitle}>{condition.title}</h3>
                <p className={styles.conditionText}>{condition.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="white" labelledBy="steps-heading">
        <Reveal>
          <h2 id="steps-heading" className={styles.heading}>
            Kako se včlaniš?
          </h2>
        </Reveal>
        <MembershipSteps steps={membershipSteps} />
        <div className={styles.stepsCta}>
          <ButtonLink label="Izpolni prijavnico" href={membershipApplyUrl} external />
        </div>
      </Band>

      <Band tone="dark" labelledBy="benefits-heading">
        <Reveal>
          <h2 id="benefits-heading" className={`${styles.heading} ${styles.outline}`}>
            Kaj prinese članstvo?
          </h2>
          <p className={styles.benefitsLead}>
            Uradna stran obljublja »super ugodnosti« za člane. Popoln seznam še ni objavljen, kar
            pa že vemo iz naših dogodkov:
          </p>
        </Reveal>
        <ul className={styles.examples}>
          {membershipExamples.map((example, index) => (
            <li key={example} className={styles.example}>
              <Reveal delay={index * 0.1}>
                <StickerLabel variant="yellow" tilt={index === 0 ? -2 : 1.5}>
                  Za člane
                </StickerLabel>
                <p>{example}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className={styles.fee}>
          Višina članarine na uradni strani ni objavljena. Piši nam na{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className={styles.mailLink}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </Band>

      <CTASection
        title="Pridi poleg!"
        text="Vprašanja? Piši nam ali se oglasi v Pisarni na Vetrinjski 30."
        primary={{ label: "Izpolni prijavnico", href: membershipApplyUrl, external: true }}
        secondary={{ label: "Piši nam", href: "/kontakt" }}
      />
    </>
  );
}
