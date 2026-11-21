import type { NavItem } from "@/types/content";

export const siteConfig = {
  name: "Klub mariborskih študentov",
  shortName: "KMŠ",
  // Slogan je vzet dobesedno iz navodil – pred objavo preveriti besedilo.
  slogan: "Čuj ti, nea samo študiraj. Pridi poleg!",
  city: "Maribor, Slovenija",
  // Kontaktni podatki so začasni – pravih podatkov še nimamo.
  contact: {
    email: "[e-naslov bo dodan]",
    phone: "[telefon bo dodan]",
    address: "[naslov bo dodan]",
  },
} as const;

export const navigation: NavItem[] = [
  { label: "Domov", href: "/" },
  { label: "Dogodki", href: "/dogodki" },
  { label: "Projekti", href: "/projekti" },
  { label: "Novice", href: "/novice" },
  { label: "Članstvo", href: "/clanstvo" },
  { label: "O nas", href: "/o-nas" },
  { label: "Kontakt", href: "/kontakt" },
];
