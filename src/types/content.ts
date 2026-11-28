/**
 * Tipi vsebine. Oblika je namenoma preprosta, da jo bo pozneje mogoče
 * preslikati v Sanity sheme. `isPlaceholder` označuje vzorčno vsebino.
 */

interface BaseContent {
  /** Označuje vzorčni (izmišljeni) podatek, ki ga je treba nadomestiti. */
  isPlaceholder: boolean;
}

/** Majhne oznake (nalepke) na vrstici dogodka; največ ena na dogodek. */
export type EventSticker = "Nea zamudit!" | "To si zapiši!" | "Vidimo se tam!";

/** Kategorija dogodka (majhna oznaka nad naslovom). */
export type EventCategory =
  | "Glasba & zabava"
  | "Kreativa"
  | "Druženje"
  | "Šport"
  | "Dobrodelnost";

/**
 * "event": konkretna izvedba z datumom. "project": ponavljajoč se projekt (npr. delavnice),
 * ki ni ena izvedba; prikaže se kot projekt, nikoli kot dogodek z datumom.
 */
export type EventKind = "event" | "project";

/** Status glede na današnji datum: prihajajoč, pretekel ali projekt brez datuma. */
export type EventStatus = "upcoming" | "past" | "project";

export interface ClubEvent extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** ISO datum (YYYY-MM-DD) ali null, če datum še ni znan. */
  date: string | null;
  location: string | null;
  /** Začetek dogodka (npr. "20:00"), če je potrjen. */
  time?: string | null;
  /** Konec dogodka (npr. "22:00"), če je potrjen. */
  endTime?: string | null;
  /** Vstop/cena, kot jo navaja organizator (npr. "Vstop prost"); samo preverjeni podatki. */
  price?: string | null;
  /** Povezava na uradno stran ali objavo dogodka (odpre se v novem zavihku). */
  sourceUrl?: string | null;
  /** Vir informacij (npr. "klub-kms.si"). */
  sourceName?: string | null;
  /** Neobvezna nalepka na vrstici. */
  sticker?: EventSticker | null;
  /** Kategorija (oznaka nad naslovom). */
  category?: EventCategory | null;
  /** Fotografija ali plakat dogodka (ležeč, 5:4); brez nje koledar pokaže barvno ploščico. */
  image?: { src: string; alt: string } | null;
  /** Privzeto "event". Pri "project" datuma ni (glej recurrence). */
  kind?: EventKind;
  /** Pogostost projekta, kadar datuma ni (npr. "Večkrat na leto"); samo preverjeni podatki. */
  recurrence?: string | null;
}

export interface Project extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** Kategorija (nalepka na ploščici). */
  category?: EventCategory | null;
  /** Glavna fotografija projekta. */
  image?: { src: string; alt: string } | null;
  /** Daljše besedilo po odstavkih (podrobnosti projekta). */
  details?: string[];
  /** Uradna stran projekta. */
  sourceUrl?: string | null;
}

export interface NewsArticle extends BaseContent {
  slug: string;
  title: string;
  summary: string;
  /** Odstavki članka. */
  body: string[];
  /** ISO datum (YYYY-MM-DD) ali null. */
  publishedAt: string | null;
  /** Kategorija novice (npr. "Skupščina", "Volitve"). */
  category?: string | null;
  /** Izvirna objava na uradni strani. */
  sourceUrl?: string | null;
}

export interface TeamMember extends BaseContent {
  id: string;
  name: string;
  role: string;
  /** Skupina na strani O nas. */
  group?: "upravni-odbor" | "vodje-sekcij";
  /** Fotografija (portret); brez nje se prikaže monogram. */
  photo?: { src: string; alt: string } | null;
  /** Javni e-naslov, objavljen na uradni strani. */
  email?: string | null;
}

export interface MembershipBenefit extends BaseContent {
  id: string;
  title: string;
  description: string;
}

export interface HeroPhoto extends BaseContent {
  id: string;
  /** Pot do slike v /public ali URL (pozneje iz CMS). */
  src: string;
  alt: string;
  /** Kratek napis na spodnjem robu Polaroida. */
  caption: string;
}

export interface NavItem {
  label: string;
  href: string;
}
