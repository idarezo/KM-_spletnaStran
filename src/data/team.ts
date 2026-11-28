import type { TeamMember } from "@/types/content";

/**
 * Ekipa KMŠ. TUKAJ UREJAŠ ČLANE.
 *
 * Imena, vloge in javni e-naslovi so z uradne strani https://www.klub-kms.si/o-nas/
 * (pregledano 22. 11. 2026). Portreti so z iste strani (medijska knjižnica) in so
 * dodani samo za osebe, pri katerih se ime v imenu datoteke ujema; pred objavo potrdi s
 * KMŠ, da je uporaba fotografij v redu. Ob izvolitvi novih članov (npr. po skupščini
 * 26. 9. 2026) uradna stran lahko že kaže novejše stanje.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "urban-kavkler",
    name: "Urban Kavkler",
    role: "Predsednik",
    group: "upravni-odbor",
    email: "urban.kavkler@klub-kms.si",
    isPlaceholder: false,
  },
  {
    id: "jan-ozvaldic",
    name: "Jan Ozvaldič",
    role: "Podpredsednik · svetnik Sveta ŠOLS in Zveze ŠKIS",
    group: "upravni-odbor",
    email: "jan.ozvaldic@klub-kms.si",
    photo: { src: "/images/team/jan-ozvaldic.jpg", alt: "Portret: Jan Ozvaldič" },
    isPlaceholder: false,
  },
  {
    id: "doroteja-plohl",
    name: "Doroteja Plohl",
    role: "Blagajnik · vodja sekcije za šport in zabavo",
    group: "upravni-odbor",
    photo: { src: "/images/team/doroteja-plohl.jpg", alt: "Portret: Doroteja Plohl" },
    isPlaceholder: false,
  },
  {
    id: "gabriela-brodnjak",
    name: "Gabriela Brodnjak",
    role: "Članica Upravnega odbora · vodja marketinga",
    group: "upravni-odbor",
    photo: { src: "/images/team/gabriela-brodnjak.jpg", alt: "Portret: Gabriela Brodnjak" },
    isPlaceholder: false,
  },
  {
    id: "jan-kolbic",
    name: "Jan Kolbič",
    role: "Član Upravnega odbora",
    group: "upravni-odbor",
    isPlaceholder: false,
  },
  {
    id: "enej-polanec",
    name: "Enej Polanec",
    role: "Vodja sekcije za kulturo in izobraževanje",
    group: "vodje-sekcij",
    photo: { src: "/images/team/enej-polanec.jpg", alt: "Portret: Enej Polanec" },
    isPlaceholder: false,
  },
  {
    id: "eva-polic",
    name: "Eva Polič",
    role: "Vodja sekcije za socialo in zdravstvo",
    group: "vodje-sekcij",
    photo: { src: "/images/team/eva-polic.jpg", alt: "Portret: Eva Polič" },
    isPlaceholder: false,
  },
  {
    id: "zala-gluk",
    name: "Zala Gluk",
    role: "Vodja dijaške sekcije",
    group: "vodje-sekcij",
    photo: { src: "/images/team/zala-gluk.jpg", alt: "Portret: Zala Gluk" },
    isPlaceholder: false,
  },
];

/** Sekcije društva (uradna stran). */
export const sections = [
  "Sekcija za kulturo in izobraževanje",
  "Sekcija za socialo in zdravstvo",
  "Sekcija za šport in zabavo",
  "Dijaška sekcija",
] as const;

/** Vrednote (uradna stran, domača stran). */
export const values = [
  "Povezanost",
  "Druženje in zabava",
  "Znanje in izkušnje",
  "Solidarnost",
  "Kreativnost",
] as const;

/** Drugi organi društva (uradna stran, razdelek Struktura). */
export const bodies = [
  {
    title: "Nadzorna komisija",
    text: "Spremlja delo upravnega odbora in drugih organov ter nadzoruje finančno in materialno poslovanje društva.",
    members: ["Mai Štiglic", "Katja Jarc", "Lazar Marić"],
  },
  {
    title: "Častno razsodišče",
    text: "Skrbi za ugotavljanje odgovornosti pri kršitvah statuta in izreka disciplinske ukrepe.",
    members: ["Lara Bosnar (predsednica)", "Tilen Sotlar", "Eva Polič"],
  },
] as const;
