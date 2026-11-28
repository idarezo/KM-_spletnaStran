import Link from "next/link";
import { NewsHandNote } from "@/components/news/NewsHandNote";
import { NewsRow } from "@/components/news/NewsRow";
import { getLatestNews } from "@/lib/content";
import styles from "./LatestNewsSection.module.css";

/**
 * Razdelek novic (razdeljen zaslon): levo kremna stran z naslovom in povezavo,
 * desno temna stran s seznamom zadnjih novic.
 * Podatki so v src/data/news.ts, dostop prek src/lib/content.ts.
 */
export async function LatestNewsSection() {
  const articles = await getLatestNews(3);
  const hasDemoContent = articles.some((article) => article.isPlaceholder);

  return (
    <section
      id="zadnje-novice"
      aria-labelledby="news-heading"
      className={styles.section}
    >
      <div className={styles.left}>
        <h2 id="news-heading" className={styles.heading}>
          Novice
        </h2>
        <p className={styles.intro}>
          Vse frišno iz KMŠ. Obvestila, razpisi in zgodbe iz študentskega
          Maribora.
        </p>
        {hasDemoContent ? <p className={styles.demoNote}></p> : null}
        <NewsHandNote />
        <Link href="/novice" className={styles.all}>
          Vse novice
          <span aria-hidden="true"> ↗</span>
        </Link>
      </div>

      <div className={styles.right}>
        {articles.length === 0 ? (
          <p className={styles.empty}>Trenutno ni novic. Kmalu več!</p>
        ) : (
          <ul className={styles.list}>
            {articles.map((article) => (
              <NewsRow key={article.slug} article={article} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
