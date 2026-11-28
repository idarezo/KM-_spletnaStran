import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsDetail } from "@/components/news/NewsDetail";
import { getNews, getNewsBySlug } from "@/lib/content";

export async function generateStaticParams() {
  const articles = await getNews();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/novice/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  return {
    title: article?.title ?? "Novica",
    description: article?.summary,
  };
}

export default async function NewsArticlePage({ params }: PageProps<"/novice/[slug]">) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  return <NewsDetail article={article} />;
}
