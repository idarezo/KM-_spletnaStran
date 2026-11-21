/**
 * Dostop do vsebine. Komponente in strani berejo podatke samo prek teh funkcij.
 * Funkcije so asinhrone, zato bo zamenjava lokalnih podatkov s Sanity
 * zahtevala spremembo samo v tej datoteki.
 */
import { events } from "@/data/events";
import { membershipBenefits } from "@/data/membership";
import { news } from "@/data/news";
import { projects } from "@/data/projects";
import { teamMembers } from "@/data/team";
import type {
  ClubEvent,
  MembershipBenefit,
  NewsArticle,
  Project,
  TeamMember,
} from "@/types/content";

export async function getEvents(): Promise<ClubEvent[]> {
  return events;
}

export async function getUpcomingEvents(limit: number): Promise<ClubEvent[]> {
  return events.slice(0, limit);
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
