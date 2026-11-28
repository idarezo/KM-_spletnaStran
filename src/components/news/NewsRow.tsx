import Link from "next/link";
import { formatDate } from "@/lib/formatDate";
import type { NewsArticle } from "@/types/content";
import styles from "./NewsRow.module.css";

interface NewsRowProps {
  article: NewsArticle;
}

/**
 * Vrstica novice na temnem ozadju: datum | naslov + kratek opis | puščica.
 * Celotna vrstica je ena povezava na članek. Hover in fokus tipkovnice
 * imata enak videz (rdeče ozadje, bela besedila).
 *
 * NewsRowLink je samo povezava (za filtrirane sezname, kjer ovojni <li> zagotovi filter);
 * NewsRow je isto z ovojnim <li>.
 */
export function NewsRow({ article }: NewsRowProps) {
  return (
    <li className={styles.item}>
      <NewsRowLink article={article} />
    </li>
  );
}

/** Razred za ovojni <li> vrstice (za <FilterItem>). */
export const newsRowItemClass = styles.item;

export function NewsRowLink({ article }: NewsRowProps) {
  return (
    <Link href={`/novice/${article.slug}`} className={styles.row}>
      <span className={styles.date}>
        <time dateTime={article.publishedAt ?? undefined}>
          {formatDate(article.publishedAt, "Datum objave bo dodan")}
        </time>
        {article.isPlaceholder ? <span className={styles.demo}>Demo</span> : null}
      </span>
      <span className={styles.body}>
        <h3 className={styles.title}>{article.title}</h3>
        <span className={styles.description}>{article.summary}</span>
      </span>
      <svg
        className={styles.arrow}
        viewBox="0 0 24 24"
        width="28"
        height="28"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M7 17L17 7M9 7h8v8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
