import { Hero } from "@/components/home/Hero";
import { LatestNewsSection } from "@/components/home/LatestNewsSection";
import { MembershipSection } from "@/components/home/MembershipSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ParticipationSection } from "@/components/home/ParticipationSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { UpcomingEventsSection } from "@/components/home/UpcomingEventsSection";

// Header in Footer sta v korenskem layoutu (app/layout.tsx).
export default function HomePage() {
  return (
    <>
      <Hero />
      <UpcomingEventsSection />
      <ProjectsSection />
      <MembershipSection />
      <ParticipationSection />
      <LatestNewsSection />
      <NewsletterSection />
    </>
  );
}
