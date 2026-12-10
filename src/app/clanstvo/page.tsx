import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CTASection } from "@/components/ui/CTASection";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import {
  activistActivities,
  membershipApplyUrl,
  membershipConditions,
  membershipExamples,
} from "@/data/membership";
import { SkewGroup } from "@/components/membership/SkewGroup";
import { siteConfig } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Članstvo",
  description:
    "Postani član ali aktivist Kluba mariborskih študentov: pogoji za včlanitev, ugodnosti, prijavnica in aktivno sodelovanje pri dogodkih in projektih.",
};

/** Prijava za aktiviste gre na uradni e-naslov KMŠ (posebne prijavnice ni). */
const activistMail = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Želim postati aktivist")}`;

export default function MembershipPage() {
  return (
    <>
      <PageHero
        echo
        underline
        title="Kaj čakaš? Pridi poleg!"
        lead="V KMŠ lahko prideš kot član ali pa greš korak dlje in postaneš aktivist."
      >
        <nav aria-label="Možnosti vključevanja" className={styles.jump}>
          <Link href="#postani-clan" className={styles.jumpLink}>
            Postani član <span aria-hidden="true">↓</span>
          </Link>
          <Link href="#postani-aktivist" className={styles.jumpLink}>
            Postani aktivist <span aria-hidden="true">↓</span>
          </Link>
        </nav>
      </PageHero>

      <SkewGroup className={styles.ribbons} from={1} to={-1.5}>
        {/* ── Trak 1: včlanitev ──────────────────────────────────────────── */}
        <section
          id="postani-clan"
          aria-labelledby="member-heading"
          className={`${styles.ribbon} ${styles.member}`}
        >
          <div className={styles.cutouts} aria-hidden="true">
            <Image
              src="/images/membership/disco-ball.webp"
              alt=""
              aria-hidden="true"
              width={800}
              height={904}
              sizes="350px"
              loading="eager"
              className={styles.disco}
            />
          </div>

          <div className={styles.perch} aria-hidden="true">
            <Image
              src="/images/membership/macek.png"
              alt=""
              aria-hidden="true"
              width={800}
              height={554}
              sizes="260px"
              className={styles.cat}
            />
          </div>

          <Reveal>
            <p className={styles.tag}>Članstvo</p>
            <h2 id="member-heading" className={styles.heading}>
              Postani član
            </h2>
            <p className={styles.lead}>
              Bodi del KMŠ in koristi ugodnosti članstva. Za študente in dijake.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className={styles.subheading}>Kdo se lahko včlani?</h3>
            <ul className={styles.list}>
              {membershipConditions.map((condition) => (
                <li key={condition.title} className={styles.listItem}>
                  <strong>{condition.title}.</strong> {condition.text}
                </li>
              ))}
            </ul>

            <h3 className={styles.subheading}>Kaj prinese članstvo?</h3>
            <ul className={styles.list}>
              {membershipExamples.map((example) => (
                <li key={example} className={styles.listItem}>
                  {example}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={styles.action}>
            <p className={styles.invite}>Imaš oboje? Super, si skoraj notri!</p>
            <ButtonLink label="Izpolni prijavnico" href={membershipApplyUrl} variant="white" external />
            <HandwrittenNote text="to ni težko" tone="white" tilt={-4} />
            <p className={styles.small}>
              Vprašanja o članarini? Piši na{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.mailLink}>
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </Reveal>
        </section>

        {/* ── Trak 2: aktivizem ──────────────────────────────────────────── */}
        <section
          id="postani-aktivist"
          aria-labelledby="activist-heading"
          className={`${styles.ribbon} ${styles.activist}`}
        >
          <div className={styles.cutouts} aria-hidden="true">
            <Image
              src="/images/membership/megafon-levi.png"
              alt=""
              width={605}
              height={900}
              sizes="(min-width: 64rem) 28rem, 18rem"
              className={styles.megaphone}
            />
            <Image
              src="/images/membership/finger-pointing.png"
              alt=""
              aria-hidden="true"
              width={565}
              height={381}
              sizes="(min-width: 64rem) 15rem, 1px"
              className={styles.hand}
            />
          </div>

          <Reveal className={styles.intro}>
            <p className={styles.tag}>Aktivizem</p>
            <h2 id="activist-heading" className={styles.heading}>
              Postani aktivist
            </h2>
            <p className={styles.lead}>
              Nočeš dogodkov samo obiskovati? Pridi med aktiviste in jih soustvarjaj z nami.
            </p>
          </Reveal>

          <Reveal delay={0.1} className={styles.activities}>
            <h3 className={styles.subheading}>Kaj lahko počneš?</h3>
            <ul className={styles.list}>
              {activistActivities.map((activity) => (
                <li key={activity} className={styles.listItem}>
                  {activity}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={styles.action}>
            <p className={styles.invite}>Imaš ideje? Pridi zraven!</p>
            <HandwrittenNote text="čakamo te!" tone="ink" tilt={-4} />
            <ButtonLink label="Postani aktivist" href={activistMail} variant="ink" />
            <p className={styles.small}>
              Odpre e-pošto. Raje obrazec? Klikni{" "}
              <Link href="/kontakt" aria-label="Odpri kontaktni obrazec" className={styles.mailLink}>
                tukaj
              </Link>
              .
            </p>
          </Reveal>
        </section>
      </SkewGroup>

      <CTASection
        title="Pridi poleg!"
        text="Vprašanja? Piši nam ali se oglasi v Pisarni na Vetrinjski 30."
        primary={{ label: "Izpolni prijavnico", href: membershipApplyUrl, external: true }}
        secondary={{ label: "Piši nam", href: "/kontakt" }}
      />
    </>
  );
}
