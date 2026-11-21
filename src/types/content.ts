/**
 * Tipi vsebine. Oblika je namenoma preprosta, da jo bo pozneje mogoče
 * preslikati v Sanity sheme. `isPlaceholder` označuje vzorčno vsebino.
 */

interface BaseContent {
  /** Označuje vzorčni (izmišljeni) podatek, ki ga je treba nadomestiti. */
  isPlaceholder: boolean;
}

export interface ClubEvent extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** ISO datum (YYYY-MM-DD) ali null, če datum še ni znan. */
  date: string | null;
  location: string | null;
}

export interface Project extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  description: string;
}

export interface NewsArticle extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  /** Odstavki članka. */
  body: string[];
  /** ISO datum (YYYY-MM-DD) ali null. */
  publishedAt: string | null;
}

export interface TeamMember extends BaseContent {
  id: string;
  name: string;
  role: string;
}

export interface MembershipBenefit extends BaseContent {
  id: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
