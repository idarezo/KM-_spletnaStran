import { CategoryFilter, FilterItem } from "@/components/ui/CategoryFilter";
import type { NewsArticle } from "@/types/content";
import { newsRowItemClass, NewsRowLink } from "./NewsRow";
import styles from "./NewsIndex.module.css";

/**
 * Seznam novic na temnem pasu s filtrom kategorij; vrstice so enake kot na domači strani
 * (rdeč hover, bela besedila, tanke ločilne črte). Prazen seznam prikaže jasno sporočilo.
 */
export function NewsIndex({ articles }: { articles: NewsArticle[] }) {
  const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))] as string[];

  return (
    <CategoryFilter categories={categories} tone="dark" label="Filtriraj novice po kategoriji">
      <h2 className={styles.heading}>Vse novice</h2>
      {articles.length > 0 ? (
        <ul className={styles.list}>
          {articles.map((article) => (
            <FilterItem key={article.slug} category={article.category} className={newsRowItemClass}>
              <NewsRowLink article={article} />
            </FilterItem>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Trenutno ni novic. Kmalu več!</p>
      )}
    </CategoryFilter>
  );
}
