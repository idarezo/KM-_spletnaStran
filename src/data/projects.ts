import type { Project } from "@/types/content";

/**
 * Projekti KMŠ. TUKAJ UREJAŠ PROJEKTE.
 *
 * Besedila so povzeta po uradnih straneh projektov na https://www.klub-kms.si/dogodki/
 * (pregledano 22. 11. 2026). To so projekti (ponavljajoče se pobude), NE posamezni
 * datirani dogodki; datirani dogodki so v events.ts. Fotografije so z uradnih strani
 * projektov (public/images/projects).
 */
const OFFICIAL = "https://www.klub-kms.si/dogodek";

export const projects: Project[] = [
  {
    slug: "ftrgatev",
    title: "Ftrgatev",
    summary: "Dva sveta, en oder, ena noč. Harmonika in kitara na isti Ftrgatvi!",
    description:
      "Ftrgatev je KMŠ-ov glasbeni dogodek. Zadnja, 9. izvedba, je bila 4. novembra 2025 v ŠTUK-u.",
    details: [
      "Ftrgatev je KMŠ-ov glasbeni dogodek. Zadnja, 9. izvedba, je bila v torek, 4. novembra 2025, v ŠTUK-u kot (z)mešana Ftrgatev: na eni strani harmonika, srce podeželja in domači spev, na drugi kitara, udarci bobnov in glas, ki reže v noč.",
      "Na odru so nastopali MODRIJANI, MRFY in RANR. Vstopnice so bile v prodaji od 13. 10. v Pisarni in v ŠTUK-u.",
    ],
    category: "Glasba & zabava",
    image: { src: "/images/projects/ftrgatev.jpg", alt: "Koncert na Ftrgatvi, pogled na oder in občinstvo" },
    sourceUrl: `${OFFICIAL}/ftrgatev/`,
    isPlaceholder: false,
  },
  {
    slug: "cantus",
    title: "Cantus",
    summary: "Štiri ure petja in zabavnih izzivov. Tradicija od leta 2013!",
    description:
      "Cantus je 4-urni dogodek s petjem tradicionalnih pesmi in zabavnimi izzivi, ki ga KMŠ prireja enkrat letno.",
    details: [
      "Cantus je 4-urni dogodek, ki vključuje petje tradicionalnih pesmi in različne zabavne izzive pod vodstvom strogih, tradicionalnih pravil.",
      "Dogodek smo prvič organizirali leta 2013, od takrat pa je tradicija društva, ki se pojavi enkrat letno, vsakič z določeno temo, ki popestri program dogajanja.",
    ],
    category: "Druženje",
    image: { src: "/images/projects/cantus.jpg", alt: "Druženje udeležencev Cantusa za mizami" },
    sourceUrl: `${OFFICIAL}/cantus/`,
    isPlaceholder: false,
  },
  {
    slug: "kms-kreativa",
    title: "KMŠ Kreativa",
    summary: "Naučiš se tistega, česar v šoli ne boš: čokolada, mini videoigre, epoksi, glina …",
    description:
      "Raznovrstne delavnice, ki jih KMŠ organizira večkrat na leto: znanja, ki jih v šoli ne dobiš, in druženje s somislečimi.",
    details: [
      "V društvu si prizadevamo mladim nuditi znanja, ki jih v šoli niste deležni, kljub temu, da se izkazujejo za bistvena v sodobnem svetu. Zato večkrat na leto organiziramo raznovrstne delavnice.",
      "Delavnice so vir informacij in dogodek, kjer se lahko povežete s somislečimi in pridete v stik s tistimi, ki imajo odgovore na vaša vprašanja. Preizkusi se v izdelovanju čokolade, majhnih videoiger, ustvarjanju z epoksijem, glino in še veliko več.",
    ],
    category: "Kreativa",
    image: { src: "/images/projects/kms-kreativa.jpg", alt: "Risanje na delavnici KMŠ Kreativa" },
    sourceUrl: `${OFFICIAL}/delavnice/`,
    isPlaceholder: false,
  },
  {
    slug: "kms-oder",
    title: "KMŠ ODER",
    summary: "Oder za mlade, manj poznane glasbenike na festivalu Lent. Od leta 2015.",
    description:
      "KMŠ oder je eno od prizorišč festivala Lent, namenjeno mladim, manj poznanim glasbenikom.",
    details: [
      "KMŠ oder je eno izmed prizorišč Festivala Lent, ki ga že od leta 2015 prirejamo v Mariboru. Namenjamo ga mladim, manj poznanim glasbenikom, ki jim želimo omogočiti, da skupaj z nami začnejo pisati svojo zgodbo začetkov.",
      "V treh letih izvajanja je število nastopajočih strmo naraščalo: leta 2015 en nastop, leta 2016 devet, leta 2017 kar 26 nastopov, tako glasbenih skupin kot DJ-jev. Na oder smo povabili tudi uveljavljene glasbenike: Bilbi, Adija Smolarja, Žana Serčiča, Joker Out in Batista Cadillac.",
    ],
    category: "Glasba & zabava",
    image: { src: "/images/projects/kms-oder.jpg", alt: "KMŠ oder ponoči med festivalom Lent" },
    sourceUrl: `${OFFICIAL}/kms-oder/`,
    isPlaceholder: false,
  },
  {
    slug: "dobrodelnost",
    title: "Dobrodelnost",
    summary: "Krofi za dober namen, dražbe športnih dresov in krvodajalske akcije.",
    description:
      "Dobrodelni projekti KMŠ: KrofeQ, Roka Černica in druge akcije, s katerimi širimo zavest o problematikah.",
    details: [
      "Z organiziranjem dobrodelnih dogodkov želimo med mladimi širiti zavest o raznih problematikah in z aktivnim pristopom biti del rešitve. Verjamemo, da imamo kot največje mladinsko društvo v Mariboru moč in hkrati odgovornost, da naše družbeno okolje spremenimo na bolje.",
      "Vsako leto s projektom KrofeQ na pustni torek v zameno za krofe zbiramo prostovoljne prispevke, ki jih namenimo Zavetišču za živali Maribor. S projekti Roka Černica zbiramo finančna sredstva z dražbami športnih dresov, v sklopu ostalih projektov pa organiziramo tudi delavnice in krvodajalske akcije.",
    ],
    category: "Dobrodelnost",
    image: { src: "/images/projects/dobrodelnost.jpg", alt: "Ekipa KMŠ pri projektu KrofeQ" },
    sourceUrl: `${OFFICIAL}/dobrodelnost/`,
    isPlaceholder: false,
  },
  {
    slug: "stand-up",
    title: "Stand UP",
    summary: "Dobra mera humorja ob petkih v Pisarni. Prvič leta 2018.",
    description:
      "Stand UP večeri v Pisarni: dobra mera humorja poleg dobre glasbe in oder za še ne tako prepoznavne »upe« slovenske scene.",
    details: [
      "Ideja o Stand UP večerih se je utrnila z željo, da Pisarno na petkove večere poleg dobre glasbe zapolnimo še z dobro mero humorja.",
      "Leta 2018 smo prvič organizirali dogodek, na katerega smo povabili še ne tako prepoznavne »upe« slovenske stand up scene in jim ponudili možnost, da se predstavijo širši publiki. Po uspehu prvega dogodka smo se odločili, da se bo Stand UP v Pisarni pojavil večkrat na leto.",
    ],
    category: "Glasba & zabava",
    image: { src: "/images/projects/stand-up.jpg", alt: "Občinstvo na večeru Stand UP v Pisarni" },
    sourceUrl: `${OFFICIAL}/stand-up/`,
    isPlaceholder: false,
  },
  {
    slug: "jazz-veceri",
    title: "Jazz večeri",
    summary: "Jazz po tvoje: izobraževanje, koncerti in interaktivni pristopi.",
    description:
      "Jazz večeri mladim približajo jazz s kombinacijo izobraževanja, poslušanja, koncertov in sodobnih elementov.",
    details: [
      "Mladim želimo približati jazz s kombinacijo izobraževanja, poslušanja, koncertov, interaktivnih pristopov in sodobnih elementov. Spodbujamo ustvarjalnost in povezavo z glasbeniki ter poudarjamo zgodovinske in kulturne povezave jazza z njihovim svetom.",
      "Cilj je omogočiti mladim, da odkrijejo jazz na svoj način in ga vključijo v svojo glasbeno izkušnjo.",
    ],
    category: "Glasba & zabava",
    image: { src: "/images/projects/jazz-veceri.jpg", alt: "Jazz zasedba na odru med koncertom" },
    sourceUrl: `${OFFICIAL}/cantus-2/`,
    isPlaceholder: false,
  },
  {
    slug: "koncerti-v-pisarni",
    title: "Koncerti v Pisarni",
    summary: "Mladi glasbeniki, majhen oder in petkov večer v Pisarni.",
    description:
      "Mladim, perspektivnim glasbenikom odstopimo del prostora Pisarne in oder za petkove glasbene večere.",
    details: [
      "Že ob snovanju ideje za Pisarno smo si želeli, da bi del naše zgodbe pisali mladi, perspektivni glasbeniki. Odločili smo se, da jim odstopimo del našega prostora in zanje priskrbimo majhen oder, na katerem nam vsak petkov večer pričarajo prijetno glasbeno vzdušje.",
      "S tem projektom želimo še ne tako prepoznavnim glasbenikom omogočiti, da svoje talente delijo tudi z ostalimi, in jim služiti kot odskočna deska v svet glasbe.",
    ],
    category: "Glasba & zabava",
    image: { src: "/images/projects/koncerti-v-pisarni.jpg", alt: "Glasbena zasedba nastopa v Pisarni" },
    sourceUrl: `${OFFICIAL}/koncerti-v-pisarni/`,
    isPlaceholder: false,
  },
];
