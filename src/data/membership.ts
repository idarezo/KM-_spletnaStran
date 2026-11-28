import type { MembershipBenefit } from "@/types/content";

/**
 * Preverjeni podatki o včlanitvi (uradna stran https://www.klub-kms.si/postani-nas-clan/,
 * pregledano 22. 11. 2026). Članarina in popoln seznam ugodnosti na uradni strani nista navedena,
 * zato ju ne izmišljamo (glej docs/NEXT_STEPS.md).
 */
export const membershipApplyUrl = "https://studentski-klubi.si/public-forms/jui1g3swbxz";

export const membershipConditions = [
  {
    title: "Stalno prebivališče",
    text: "Imaš stalno prebivališče v UE Maribor ali Pesnica.",
  },
  {
    title: "Potrdilo o vpisu",
    text: "Imaš potrdilo o vpisu s svoje fakultete ali srednje šole.",
  },
] as const;

export const membershipSteps = [
  {
    title: "Preveri pogoje",
    text: "Stalno prebivališče v UE Maribor ali Pesnica in vpis na fakulteto ali srednjo šolo.",
  },
  {
    title: "Pripravi potrdilo o vpisu",
    text: "Potrdilo o vpisu s svoje fakultete ali srednje šole.",
  },
  {
    title: "Izpolni prijavnico",
    text: "Včlanitev je enostavna: vse, kar moraš narediti, je izpolniti spletni prijavni obrazec.",
  },
] as const;

/** Primeri članskih ugodnosti, ki izhajajo iz podatkov o dogodkih KMŠ (ne popoln seznam). */
export const membershipExamples = [
  "Delavnica sito in lino tiska (26. 11. 2026) je za člane brezplačna.",
  "Za člane je bila vstopnica za aFTeR (20. 11. 2026) 8 €.",
] as const;

/**
 * Trije razlogi za včlanitev (razdelek »Bit član? To se splača!« na domači strani).
 * Viri (pregledano 28. 11. 2026):
 *  - https://www.klub-kms.si/clani/ (posebne ugodnosti, nova poznanstva, aktivisti: organizacija,
 *    fotografija, video, marketing, oblikovanje; izkušnje; študenti in dijaki),
 *  - https://www.klub-kms.si/ideje-clanov/ (predlogi dogodkov),
 *  - primera ugodnosti iz events.ts (sito in lino tisk, aFTeR).
 * Splošnih popustov ali drugih pravic ne dodajaj, dokler jih KMŠ ne potrdi.
 * Angleška besedila (en) so pripravljena za prihodnjo angleško različico; stran je zdaj samo
 * v slovenščini.
 */
export const membershipHighlights = [
  {
    id: "ugodnosti",
    sl: {
      label: "Ugodnosti",
      title: "Posebne ugodnosti",
      text: "Kot član imaš ugodnosti na izbranih dogodkih. Delavnica sito in lino tiska je bila za člane brezplačna, vstopnica za aFTeR pa je člane stala 8 €.",
    },
    en: {
      label: "Perks",
      title: "Member perks",
      text: "As a member you get perks at selected events. The screen and linocut printing workshop was free for members, and a member ticket for aFTeR cost €8.",
    },
  },
  {
    id: "druzenje",
    sl: {
      label: "Ljudje",
      title: "Nova ekipa in druženje",
      text: "Spoznaš nove ljudi in se povežeš z drugimi študenti in dijaki. Vidimo se na koncertih, pub kvizih, delavnicah in predavanjih.",
    },
    en: {
      label: "People",
      title: "New people, good company",
      text: "Meet new people and connect with other university and high school students. See you at concerts, pub quizzes, workshops and talks.",
    },
  },
  {
    id: "soustvarjanje",
    sl: {
      label: "Soustvarjanje",
      title: "Soustvarjaj dogajanje",
      text: "Maš idejo za dogodek? Povej nam jo ali se pridruži ekipi pri organizaciji, fotografiji, videu, oblikovanju ali marketingu in si naberi izkušnje.",
    },
    en: {
      label: "Co-create",
      title: "Make it happen",
      text: "Got an idea for an event? Tell us, or join the team in organising, photography, video, design or marketing and gain experience along the way.",
    },
  },
] as const;

// VZORČNI PODATKI – prave ugodnosti članstva bodo dodane pozneje.
export const membershipBenefits: MembershipBenefit[] = [
  {
    id: "ugodnost-1",
    title: "Primer ugodnosti 1",
    description: "Opis vzorčne ugodnosti članstva.",
    isPlaceholder: true,
  },
  {
    id: "ugodnost-2",
    title: "Primer ugodnosti 2",
    description: "Opis vzorčne ugodnosti članstva.",
    isPlaceholder: true,
  },
  {
    id: "ugodnost-3",
    title: "Primer ugodnosti 3",
    description: "Opis vzorčne ugodnosti članstva.",
    isPlaceholder: true,
  },
];
