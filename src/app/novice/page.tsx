import type { Metadata } from "next";
import { MarqueeBanner } from "@/components/marquee/MarqueeBanner";
import { NewsIndex } from "@/components/news/NewsIndex";
import { Band } from "@/components/ui/Band";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { PageHero } from "@/components/ui/PageHero";
import { getNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "Novice",
  description: "Obvestila, razpisi in zgodbe iz Kluba mariborskih študentov.",
};

export default async function NewsPage() {
  const articles = await getNews();

  return (
    <>
      <PageHero
        echo
        underline
        paper
        title="Si že slišal?"
        lead="Vse frišno iz KMŠ. Obvestila, razpisi in zgodbe iz študentskega Maribora."
      >
        <HandwrittenNote text="novice so spodaj" arrow="down" tone="red" />
      </PageHero>
      <MarqueeBanner
        variant="breaking"
        label="Breaking news"
        items={["Breaking news", "Breaking news", "Breaking news"]}
        separator="✳"
        repeats={6}
      />
      <Band tone="dark">
        <NewsIndex articles={articles} />
      </Band>
    </>
  );
}
