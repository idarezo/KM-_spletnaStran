import type { Metadata } from "next";
import { NewsList } from "@/components/news/NewsList";
import { PageIntro } from "@/components/ui/PageIntro";
import { getNews } from "@/lib/content";

export const metadata: Metadata = { title: "Novice" };

export default async function NewsPage() {
  const articles = await getNews();

  return (
    <>
      <PageIntro title="Novice" description="Novice Kluba mariborskih študentov." />
      <NewsList articles={articles} headingLevel="h2" />
    </>
  );
}
