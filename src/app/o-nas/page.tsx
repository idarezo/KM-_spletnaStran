import type { Metadata } from "next";
import { PlaceLink } from "@/components/place/PlaceLink";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { bodies, sections, values } from "@/data/team";
import { getTeamMembers } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "O nas",
  description:
    "Klub mariborskih študentov: ekipa mladih, ki že 25 let popestruja študentski vsakdan. Poslanstvo, sekcije in ekipa.",
};

export default async function AboutPage() {
  const members = await getTeamMembers();
  const board = members.filter((member) => member.group === "upravni-odbor");
  const leaders = members.filter((member) => member.group === "vodje-sekcij");

  return (
    <>
      <PageHero
        echo
        underline
        title="Mi smo KMŠ. Čuj, pridi zraven!"
        lead="Klub mariborskih študentov oblikuje ekipa mladih, ki že 25 let stremi k izboljšanju položaja mariborskih študentov in popestritvi njihovega vsakdana."
      />

      <Band tone="cream" spacing="tight" labelledBy="story-heading">
        <div className={styles.split}>
          <Reveal>
            <h2 id="story-heading" className={styles.heading}>
              Naša zgodba
            </h2>
            <p className={styles.text}>
              Z izvedbo dogodkov na različnih področjih študentom omogočamo pester nabor priložnosti
              za razvoj in osebnostno rast. Nudimo jim podporo in pomoč, jih spodbujamo pri
              izražanju in razvijanju lastnih talentov ter poskrbimo za aktivno preživljanje
              prostega časa.
            </p>
            <p className={styles.text}>
              Kljub 25-letni zgodovini smo s koncem leta 2015 začeli pisati novo, nekoliko drugačno
              zgodbo. Sprejeli smo veliko aktivistov, ki so v društvo prišli s svežimi idejami,
              hkrati pa z veliko željo po spremembi, rasti ter nabiranju lastnih izkušenj in znanja.
            </p>
            <p className={styles.text}>
              Leta 2017 smo ustvarili <PlaceLink>Pisarno</PlaceLink>, ki omogoča, da vsak najde svoj prostor za delo,
              spodbuja povezovanje ter gosti torkova predavanja in petkove koncerte mladih
              glasbenikov.
            </p>
          </Reveal>
          <Reveal delay={0.15} className={styles.polaroids}>
            <PolaroidFrame
              src="/images/hero/kms-06.jpg"
              alt="Navdušeno občinstvo na koncertu"
              caption="Koncert"
              priority
              tilt={-4}
              className={styles.polaroidA}
            />
            <PolaroidFrame
              src="/images/hero/kms-02.jpg"
              alt="Skupina študentov v telovadnici"
              caption="Skupaj"
              priority
              tilt={5}
              className={styles.polaroidB}
            />
          </Reveal>
        </div>
      </Band>

      <Band tone="dark" labelledBy="mission-heading">
        <Reveal>
          <h2 id="mission-heading" className={`${styles.heading} ${styles.outline}`}>
            Poslanstvo
          </h2>
          <p className={styles.textLight}>
            Smo skupnost mladih, katere glavna naloga je popestriti in izboljšati študentski
            vsakdan. To skušamo doseči z inovativnimi pristopi, povezovanjem in nudenjem priložnosti
            za osebnostno rast, skozi obštudijske dejavnosti, ki jih prirejamo.
          </p>
        </Reveal>
        <ul className={styles.values}>
          {values.map((value, index) => (
            <li key={value}>
              <Reveal delay={index * 0.08}>
                <StickerLabel variant={index % 2 === 0 ? "yellow" : "red"} tilt={index % 2 === 0 ? -2 : 2}>
                  {value}
                </StickerLabel>
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="white" labelledBy="sections-heading">
        <Reveal>
          <h2 id="sections-heading" className={styles.heading}>
            Sekcije
          </h2>
        </Reveal>
        <ol className={styles.sections}>
          {sections.map((section, index) => (
            <li key={section} className={styles.section}>
              <Reveal delay={index * 0.08}>
                <span className={styles.sectionNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.sectionName}>{section}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="cream" labelledBy="team-heading">
        <Reveal>
          <h2 id="team-heading" className={styles.heading}>
            Ekipa
          </h2>
        </Reveal>
        <h3 className={styles.groupHeading}>Upravni odbor</h3>
        <ul className={styles.team}>
          {board.map((member, index) => (
            <li key={member.id}>
              <Reveal delay={(index % 3) * 0.08}>
                <TeamMemberCard member={member} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>
        <h3 className={styles.groupHeading}>Vodje sekcij</h3>
        <ul className={styles.team}>
          {leaders.map((member, index) => (
            <li key={member.id}>
              <Reveal delay={(index % 3) * 0.08}>
                <TeamMemberCard member={member} index={index + 1} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="white" labelledBy="structure-heading">
        <Reveal>
          <h2 id="structure-heading" className={styles.heading}>
            Kako smo organizirani
          </h2>
          <p className={styles.text}>
            Najpomembnejši organ društva je skupščina, ki jo sestavljajo vsi redni člani in voli
            ostale organe: upravni odbor, nadzorno komisijo in častno razsodišče.
          </p>
        </Reveal>
        <div className={styles.bodies}>
          {bodies.map((body, index) => (
            <Reveal key={body.title} delay={index * 0.1}>
              <h3 className={styles.groupHeading}>{body.title}</h3>
              <p className={styles.bodyText}>{body.text}</p>
              <p className={styles.bodyMembers}>{body.members.join(", ")}</p>
            </Reveal>
          ))}
        </div>
      </Band>

      <CTASection
        title="Pridi zraven!"
        text="Imaš idejo ali bi rad sodeloval? Včlani se ali nam piši."
        primary={{ label: "Postani član", href: "/clanstvo" }}
        secondary={{ label: "Piši nam", href: "/kontakt" }}
      />
    </>
  );
}
