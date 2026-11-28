/**
 * Dostop do vsebine. Komponente in strani berejo podatke samo prek teh funkcij.
 * Funkcije so asinhrone, zato bo zamenjava lokalnih podatkov s Sanity
 * zahtevala spremembo samo v tej datoteki.
 */
import { events } from "@/data/events";
import { heroPhotos } from "@/data/heroPhotos";
import { membershipBenefits } from "@/data/membership";
import { news } from "@/data/news";
import { projects } from "@/data/projects";
import { teamMembers } from "@/data/team";
import { getEventStatus, todayIso } from "@/lib/eventStatus";
import type {
  ClubEvent,
  HeroPhoto,
  MembershipBenefit,
  NewsArticle,
  Project,
  TeamMember,
} from "@/types/content";

export async function getHeroPhotos(): Promise<HeroPhoto[]> {
  return heroPhotos;
}

export async function getEvents(): Promise<ClubEvent[]> {
  return events;
}

/**
 * Prihajajoči dogodki: samo s potrjenim datumom, ki ni v preteklosti (danes še velja),
 * urejeni kronološko (najbližji prvi); pri istem datumu po uri začetka.
 */
export async function getUpcomingEvents(limit: number): Promise<ClubEvent[]> {
  const today = todayIso();

  return events
    .filter(
      (event): event is ClubEvent & { date: string } =>
        getEventStatus(event, today) === "upcoming" && event.date !== null,
    )
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? ""))
    .slice(0, limit);
}

/** Pretekli dogodki (potrjen datum v preteklosti), najnovejši prvi. */
export async function getPastEvents(): Promise<ClubEvent[]> {
  const today = todayIso();

  return events
    .filter(
      (event): event is ClubEvent & { date: string } =>
        getEventStatus(event, today) === "past" && event.date !== null,
    )
    .sort((a, b) => b.date.localeCompare(a.date) || (b.time ?? "").localeCompare(a.time ?? ""));
}

/**
 * Izbor preteklih dogodkov/projektov za prikaz, kadar ni prihajajočih: do `limit` vnosov
 * (pretekle izvedbe ali projekti), vsak iz druge kategorije; vrstni red je kot v podatkih.
 * Prihajajoči dogodki se tukaj nikoli ne pojavijo.
 */
export async function getPastHighlights(limit: number): Promise<ClubEvent[]> {
  const today = todayIso();
  const seen = new Set<string>();
  const result: ClubEvent[] = [];

  for (const event of events) {
    if (getEventStatus(event, today) === "upcoming") continue;
    const category = event.category ?? event.slug;
    if (seen.has(category)) continue;
    seen.add(category);
    result.push(event);
    if (result.length === limit) break;
  }

  return result;
}

export async function getEventBySlug(slug: string): Promise<ClubEvent | undefined> {
  return events.find((event) => event.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export async function getNews(): Promise<NewsArticle[]> {
  return news;
}

export async function getLatestNews(limit: number): Promise<NewsArticle[]> {
  return news.slice(0, limit);
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | undefined> {
  return news.find((article) => article.slug === slug);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  return teamMembers;
}

export async function getMembershipBenefits(): Promise<MembershipBenefit[]> {
  return membershipBenefits;
}
