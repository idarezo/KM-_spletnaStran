import type { NavItem } from "@/types/content";

// Slogan je razdeljen na dele zaradi različnega poudarka v Hero sekciji.
// Besedilo je vzeto dobesedno iz navodil – pred objavo preveriti.
export const sloganParts = {
  lead: "Čuj ti,",
  middle: "nea samo študiraj.",
  highlight: "Pridi poleg!",
} as const;

export const siteConfig = {
  name: "Klub mariborskih študentov",
  shortName: "KMŠ",
  slogan: `${sloganParts.lead} ${sloganParts.middle} ${sloganParts.highlight}`,
  city: "Maribor, Slovenija",
  /**
   * Kontaktni podatki z uradne strani https://www.klub-kms.si (pregledano 22. 11. 2026).
   * Telefon in uradne ure so iz novejšega bloka (strani posodobljene 13. 10. 2026; starejše
   * podstrani še kažejo drugo številko in ure). Pred objavo potrdi s KMŠ.
   */
  contact: {
    email: "info@klub-kms.si",
    phone: "040 985 088",
    phoneContact: "Urban Kavkler, predsednik",
    address: "Vetrinjska ulica 30, 2000 Maribor",
    officeHours: ["ponedeljek–četrtek: 7.00–14.00", "petek: 6.00–12.00"],
  },
} as const;

/** Družbena omrežja, objavljena na uradni strani (Instagram in YouTube). */
export const youtubeUrl = "https://www.youtube.com/channel/UC2d1WdMgAftMEOMJWur_iBg";

/** Uradna družbena omrežja KMŠ. */
export const socialLinks = {
  instagram: "https://www.instagram.com/klubmariborskihstudentov/",
} as const;

/** Besedilo v veliki Polaroid kartici (različica Hero »polaroid«). */
export const heroPolaroidContent = {
  description:
    "Koncerti, delavnice, druženja in nove priložnosti. Skupaj ustvarjamo študentski Maribor!",
  /** Majhna okrasna oznaka v kotu kremnega okna (ni povezava). */
  badge: "KMŠ ✳",
  /** Povezava v spodnjem (debelejšem) robu Polaroida. */
  cta: { label: "Včlani se", href: "/clanstvo" },
} as const;

/** Povezave, prikazane kot post-iti v Hero sekciji. */
export const heroActions: NavItem[] = [
  { label: "Poglej dogodke", href: "/dogodki" },
  { label: "Spoznaj KMŠ", href: "/o-nas" },
];

/** Izpostavljen gumb v navigaciji (desno na namizju, na dnu mobilnega menija). */
export const headerCta: NavItem = { label: "Pridi poleg", href: "/clanstvo" };

export const navigation: NavItem[] = [
  { label: "Domov", href: "/" },
  { label: "Dogodki", href: "/dogodki" },
  { label: "Projekti", href: "/projekti" },
  { label: "Novice", href: "/novice" },
  { label: "Članstvo", href: "/clanstvo" },
  { label: "O nas", href: "/o-nas" },
  { label: "Kontakt", href: "/kontakt" },
];

/**
 * Pisarna: prostor KMŠ. Razdelek je na domači strani (#pisarna); povezava na zemljevid se
 * sestavi iz naslova v siteConfig.contact.
 */
export const pisarna = {
  name: "Pisarna KMŠ",
  id: "pisarna",
  href: "/#pisarna",
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.address)}`,
} as const;
