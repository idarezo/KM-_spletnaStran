import type { MembershipBenefit } from "@/types/content";

/**
 * Preverjeni podatki o včlanitvi (uradna stran https://www.klub-kms.si/postani-nas-clan/,
 * pregledano 22. 11. 2026). Članarina in popoln seznam ugodnosti na uradni strani nista navedena,
 * zato ju ne izmišljamo (glej docs/NEXT_STEPS.md).
 */
export const membershipApplyUrl = "https://studentski-klubi.si/public-forms/jui1g3swbxz";

/** Pogoja za včlanitev (kontrolni seznam na strani /clanstvo). */
export const membershipConditions = [
  { title: "Stalno prebivališče", text: "Živiš v UE Maribor ali Pesnica." },
  { title: "Potrdilo o vpisu", text: "Študiraš ali obiskuješ srednjo šolo." },
] as const;

/**
 * Kaj lahko počnejo aktivisti (stran /clanstvo, »Postani aktivist«). Po navodilih KMŠ in uradni
 * strani https://www.klub-kms.si/clani/ (organizacija, foto, video, marketing, oblikovanje,
 * izkušnje).
 */
export const activistActivities = [
  "Sodeluješ pri organizaciji dogodkov in projektov.",
  "Pomagaš pri promociji, družbenih omrežjih ter foto in video vsebinah.",
  "Spoznaš nove ljudi in dobiš praktične izkušnje.",
] as const;

/** Primeri članskih ugodnosti, ki izhajajo iz podatkov o dogodkih KMŠ (ne popoln seznam). */
export const membershipExamples = [
  "Brezplačne delavnice, npr. sito in lino tisk.",
  "Cenejše vstopnice za zabave, npr. aFTeR.",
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
