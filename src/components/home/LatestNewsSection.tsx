import Link from "next/link";
import { NewsList } from "@/components/news/NewsList";
import { Section } from "@/components/ui/Section";
import { getLatestNews } from "@/lib/content";

export async function LatestNewsSection() {
  const articles = await getLatestNews(3);

  return (
    <Section id="zadnje-novice" title="Zadnje novice">
      <NewsList articles={articles} />
      <p>
        <Link href="/novice">Vse novice</Link>
      </p>
    </Section>
  );
}
