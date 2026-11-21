import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { getNews, getNewsBySlug } from "@/lib/content";
import { formatDate } from "@/lib/formatDate";

export async function generateStaticParams() {
  const articles = await getNews();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/novice/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  return { title: article?.title ?? "Novica" };
}

export default async function NewsArticlePage({ params }: PageProps<"/novice/[slug]">) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <article>
      <h1>{article.title}</h1>
      <p>
        <time dateTime={article.publishedAt ?? undefined}>
          {formatDate(article.publishedAt, "Datum objave bo dodan")}
        </time>
      </p>
      {article.body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <PlaceholderNote show={article.isPlaceholder} />
      <p>
        <Link href="/novice">← Vse novice</Link>
      </p>
    </article>
  );
}
