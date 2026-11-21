import type { NewsArticle } from "@/types/content";

// VZORČNI PODATKI – to niso prave novice KMŠ.
export const news: NewsArticle[] = [
  {
    slug: "primer-novice-1",
    title: "Primer novice 1",
    summary: "Kratek povzetek vzorčne novice.",
    body: ["Besedilo vzorčne novice bo dodano, ko bo na voljo prava vsebina."],
    publishedAt: null,
    isPlaceholder: true,
  },
  {
    slug: "primer-novice-2",
    title: "Primer novice 2",
    summary: "Kratek povzetek vzorčne novice.",
    body: ["Besedilo vzorčne novice bo dodano, ko bo na voljo prava vsebina."],
    publishedAt: null,
    isPlaceholder: true,
  },
  {
    slug: "primer-novice-3",
    title: "Primer novice 3",
    summary: "Kratek povzetek vzorčne novice.",
    body: ["Besedilo vzorčne novice bo dodano, ko bo na voljo prava vsebina."],
    publishedAt: null,
    isPlaceholder: true,
  },
];
