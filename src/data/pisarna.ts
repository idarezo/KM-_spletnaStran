/**
 * Besedila razdelka o Pisarni (domača stran). Dejstva so z uradne strani KMŠ (Pisarna od leta
 * 2017, torkova predavanja, petkovi koncerti mladih glasbenikov, delavnice, druženje).
 * Naslov in uradne ure se berejo iz siteConfig.contact. Angleška besedila (en) so pripravljena za
 * prihodnjo angleško različico; stran je zdaj samo v slovenščini.
 */
export const pisarnaContent = {
  sl: {
    eyebrow: "Pisarna KMŠ",
    titleStart: "Srce KMŠ",
    titleAccent: "bije",
    titleEnd: "tukaj.",
    lead: "Prostor za ideje, koncerte, delavnice, druženje in vse, kar skupaj ustvarimo.",
    text: "To je naš skupni prostor od leta 2017: ob torkih predavanja, ob petkih koncerti mladih glasbenikov. Pridi mimo, tudi če nimaš dogodka.",
    tags: ["Koncerti", "Delavnice", "Druženje"],
    addressLabel: "Kje smo",
    hoursLabel: "Uradne ure",
    mapLabel: "Najdi nas",
    bridge: "in tu pride tvoj del",
    photoAlt:
      "Koncert v Pisarni: pevka in glasbeniki s kitaro, bas kitaro in cajónom pod lučkami",
  },
  en: {
    eyebrow: "The KMŠ office",
    titleStart: "The heart of KMŠ",
    titleAccent: "beats",
    titleEnd: "here.",
    lead: "A space for ideas, concerts, workshops, hanging out and everything we create together.",
    text: "It has been our shared space since 2017: talks on Tuesdays, concerts by young musicians on Fridays. Drop by, even when there is no event.",
    tags: ["Concerts", "Workshops", "Hanging out"],
    addressLabel: "Where we are",
    hoursLabel: "Office hours",
    mapLabel: "Find us",
    bridge: "and this is where you come in",
    photoAlt:
      "A concert at the KMŠ office: a singer and musicians with guitar, bass and cajón under string lights",
  },
} as const;
