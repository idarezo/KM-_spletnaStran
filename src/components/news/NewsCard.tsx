import Link from "next/link";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { formatDate } from "@/lib/formatDate";
import type { NewsArticle } from "@/types/content";

interface NewsCardProps {
  article: NewsArticle;
  headingLevel?: "h2" | "h3";
}

export function NewsCard({ article, headingLevel = "h3" }: NewsCardProps) {
  const Heading = headingLevel;

  return (
    <article>
      <Heading>
        <Link href={`/novice/${article.slug}`}>{article.title}</Link>
      </Heading>
      <p>
        <time dateTime={article.publishedAt ?? undefined}>
          {formatDate(article.publishedAt, "Datum objave bo dodan")}
        </time>
      </p>
      <p>{article.summary}</p>
      <PlaceholderNote show={article.isPlaceholder} />
    </article>
  );
}
