import { ClosingPair } from "@/components/home/ClosingPair";
import { HomeHero } from "@/components/home/HomeHero";
import { LatestNewsSection } from "@/components/home/LatestNewsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { PisarnaSection } from "@/components/home/PisarnaSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { UpcomingEventsSection } from "@/components/home/UpcomingEventsSection";

// Seznam prihajajočih dogodkov je odvisen od današnjega datuma, zato se stran ob
// produkcijskem delovanju osvežuje vsako uro (da minuli dogodki sami izginejo).
export const revalidate = 3600;

// Header in Footer sta v korenskem layoutu (app/layout.tsx).
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <UpcomingEventsSection />
      <LatestNewsSection />
      <ProjectsSection />
      <PisarnaSection />
      <ClosingPair />
      <NewsletterSection />
    </>
  );
}
