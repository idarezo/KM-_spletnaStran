import Link from "next/link";
import { Band } from "@/components/ui/Band";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StickerLabel } from "@/components/ui/StickerLabel";
import { formatDate } from "@/lib/formatDate";
import type { NewsArticle } from "@/types/content";
import styles from "./NewsDetail.module.css";

/** Članek: velik naslov, datum objave, besedilo po odstavkih in povezava na izvirno objavo. */
export function NewsDetail({ article }: { article: NewsArticle }) {
  return (
    <>
      <PageHero title={article.title} lead={article.summary}>
        <div className={styles.meta}>
          {article.category ? <StickerLabel variant="red">{article.category}</StickerLabel> : null}
          <time dateTime={article.publishedAt ?? undefined} className={styles.date}>
            Objavljeno: {formatDate(article.publishedAt, "datum bo dodan")}
          </time>
        </div>
      </PageHero>

      <Band tone="cream">
        <Reveal>
          <div className={styles.body}>
            {article.body.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            {article.sourceUrl ? (
              <p className={styles.links}>
                <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Izvirna objava na klub-kms.si ↗
                </a>
              </p>
            ) : null}
            <p>
              <Link href="/novice" className={styles.link}>
                ← Vse novice
              </Link>
            </p>
          </div>
        </Reveal>
      </Band>

      <CTASection
        title="Pridi poleg!"
        text="Včlani se v KMŠ in bodi del skupnosti."
        primary={{ label: "Postani član", href: "/clanstvo" }}
      />
    </>
  );
}
