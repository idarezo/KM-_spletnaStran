import Image from "next/image";
import { ScrollToPisarna } from "@/components/place/PlaceLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { pisarna, siteConfig } from "@/data/site";
import styles from "./PisarnaSection.module.css";

/**
 * Kompakten razdelek o Pisarni (pod dogodki). Naslov in uradne ure so iz siteConfig.contact.
 * Fotografija je z uradne strani KMŠ o koncertih v Pisarni (avtorski žig ostane viden).
 */
export function PisarnaSection() {
  const { address, officeHours } = siteConfig.contact;

  return (
    <section id={pisarna.id} aria-labelledby="pisarna-heading" className={styles.section}>
      <ScrollToPisarna />
      <div className={styles.inner}>
        <Reveal>
          <div className={styles.photo}>
            <Image
              src="/images/projects/koncerti-v-pisarni.jpg"
              alt="Petkov koncert v Pisarni: pevka in glasbeniki s kitaro, bas kitaro in cajónom pod lučkami"
              fill
              sizes="(max-width: 767px) 92vw, 480px"
              className={styles.image}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="pisarna-heading" className={styles.heading}>
            Večina tega se zgodi v Pisarni
          </h2>
          <p className={styles.text}>
            Pisarna je skupni prostor KMŠ od leta 2017 – ob torkih predavanja, ob petkih koncerti
            mladih glasbenikov, vmes delavnice in druženje. Pridi mimo, tudi če nimaš dogodka.
          </p>

          <dl className={styles.facts}>
            <div>
              <dt>Naslov</dt>
              <dd>{address}</dd>
            </div>
            <div>
              <dt>Uradne ure</dt>
              {officeHours.map((hours) => (
                <dd key={hours}>{hours}</dd>
              ))}
            </div>
          </dl>

          <ButtonLink label="Kako do nas" href={pisarna.mapUrl} variant="outline" external />
        </Reveal>
      </div>
    </section>
  );
}
