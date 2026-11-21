import type { NewsArticle } from "@/types/content";
import { NewsCard } from "./NewsCard";

interface NewsListProps {
  articles: NewsArticle[];
  headingLevel?: "h2" | "h3";
}

export function NewsList({ articles, headingLevel }: NewsListProps) {
  if (articles.length === 0) return <p>Trenutno ni novic.</p>;

  return (
    <ul>
      {articles.map((article) => (
        <li key={article.slug}>
          <NewsCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
