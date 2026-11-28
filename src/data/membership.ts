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
