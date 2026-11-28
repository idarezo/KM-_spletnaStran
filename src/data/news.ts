import type { NewsArticle } from "@/types/content";

/**
 * Novice KMŠ. TUKAJ UREJAŠ NOVICE.
 *
 * Povzeto po uradnih objavah na https://www.klub-kms.si/novice/ (pregledano 22. 11. 2026);
 * vsaka novica ima povezavo na izvirno objavo. Datum je datum objave. V izvirnih objavah so
 * nekatere očitne tipkarske napake v letnicah (npr. rok kandidatur z letnico 2024), zato
 * so tukaj navedena samo skladna dejstva; rok in podrobnosti so v izvirni objavi.
 */
const SITE = "https://www.klub-kms.si";

export const news: NewsArticle[] = [
  {
    slug: "vabilo-3-redna-skupscina-2026",
    title: "Vabilo na 3. redno skupščino Kluba mariborskih študentov v letu 2026",
    summary:
      "Skupščina bo v soboto, 26. 9. 2026, ob 16.00 na Vetrinjski ulici 30 v Mariboru.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 9. redni seji, 3. 9. 2026, sprejel sklep o sklicu 3. redne skupščine društva.",
      "Skupščina bo v soboto, 26. 9. 2026, ob 16.00 na Vetrinjski ulici 30, 2000 Maribor.",
      "Predlagani dnevni red vključuje otvoritev skupščine, izvolitev delovnega predsedstva, potrditev dnevnega reda in zapisnika 2. redne skupščine v letu 2026, poročila volilne komisije, predstavitev kandidatov in vprašanja volivcev ter volitve svetnikov Zveze ŠKIS in Sveta ŠOLS ter organov Kluba mariborskih študentov.",
      "Celoten predlog dnevnega reda je v izvirnem vabilu na uradni strani KMŠ.",
    ],
    publishedAt: "2026-09-04",
    category: "Skupščina",
    sourceUrl: `${SITE}/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026/`,
    isPlaceholder: false,
  },
  {
    slug: "razpis-volitve-v-organe-september-2026",
    title: "Razpis za volitve v organe Kluba mariborskih študentov – september 2026",
    summary: "Razpisan je kandidacijski postopek za podpredsednika in člane Upravnega odbora.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 9. redni seji, 3. 9. 2026, razpisal kandidacijski postopek za volitve v organe, ki bodo 26. 9. 2026, in sicer za podpredsednika in člane Upravnega odbora.",
      "Kandidaturo je treba po priporočeni pošti poslati na naslov društva (Vetrinjska ulica 30, 2000 Maribor), na vlogi pa naj piše »Ne odpiraj – za volilno komisijo«. Kandidat mora biti član društva KMŠ.",
      "Kandidatura mora vsebovati ime in priimek, naslov stalnega prebivališča, datum in kraj rojstva, potrdilo o vpisu, kratek življenjepis in kratko vizijo razvoja Kluba. Vloži se jo preko standardiziranega obrazca, ki je na voljo v prilogi izvirne objave.",
      "Volitve bodo potekale v okviru 3. redne skupščine v soboto, 26. 9. 2026, ob 16.00 na Vetrinjski ulici 30 v Mariboru.",
    ],
    publishedAt: "2026-09-04",
    category: "Volitve",
    sourceUrl: `${SITE}/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2-2/`,
    isPlaceholder: false,
  },
  {
    slug: "razpis-volitve-svetnika-sveta-sols-september-2026",
    title: "Razpis za volitve svetnika Sveta ŠOLS Kluba mariborskih študentov – september 2026",
    summary: "Razpisan je kandidacijski postopek za svetnika Sveta ŠOLS; volitve bodo 26. 9. 2026.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 9. redni seji, 3. 9. 2026, razpisal kandidacijski postopek za volitve svetnika Sveta ŠOLS, ki bodo 26. 9. 2026.",
      "Kandidaturo je treba po priporočeni pošti poslati na naslov društva (Vetrinjska ulica 30, 2000 Maribor) z oznako »Ne odpiraj – za volilno komisijo«. Kandidat mora biti član društva KMŠ.",
      "Kandidatura vsebuje med drugim ime, priimek, rojstne podatke, naslov stalnega bivališča, telefonsko številko, letnik in smer študija, potrdilo o statusu študenta, elektronski naslov in podpisano izjavo kandidata. Natančen seznam in obrazec sta v izvirni objavi.",
      "Volitve bodo v okviru 3. redne skupščine v soboto, 26. 9. 2026, ob 16.00 v prostorih Kluba mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor.",
    ],
    publishedAt: "2026-09-04",
    category: "Volitve",
    sourceUrl: `${SITE}/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2/`,
    isPlaceholder: false,
  },
  {
    slug: "razpis-volitve-svetnika-zveze-skis-september-2026",
    title: "Razpis za volitve svetnika Zveze ŠKIS Kluba mariborskih študentov – september 2026",
    summary: "Razpisan je kandidacijski postopek za svetnika Zveze ŠKIS; volitve bodo 26. 9. 2026.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 9. redni seji, 3. 9. 2026, razpisal kandidacijski postopek za volitve svetnika Zveze ŠKIS, ki bodo 26. 9. 2026.",
      "Kandidaturo je treba po priporočeni pošti poslati na naslov društva (Vetrinjska ulica 30, 2000 Maribor) z oznako »Ne odpiraj – za volilno komisijo«. Kandidat mora biti član društva KMŠ.",
      "Kandidatura vsebuje med drugim ime, priimek, rojstne podatke, naslov stalnega bivališča, telefonsko številko, letnik in smer študija, potrdilo o statusu študenta, elektronski naslov in podpisano izjavo kandidata. Natančen seznam in obrazec sta v izvirni objavi.",
      "Volitve bodo v okviru 3. redne skupščine v soboto, 26. 9. 2026, ob 16.00 v prostorih Kluba mariborskih študentov, Vetrinjska ulica 30, 2000 Maribor.",
    ],
    publishedAt: "2026-09-04",
    category: "Volitve",
    sourceUrl: `${SITE}/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2/`,
    isPlaceholder: false,
  },
  {
    slug: "vabilo-1-redna-skupscina-2026",
    title: "Vabilo na 1. redno skupščino Kluba mariborskih študentov v letu 2026",
    summary: "Skupščina je bila sklicana za soboto, 9. 5. 2026, ob 16.00 na Vetrinjski ulici 30.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 4. redni seji, 7. 4. 2026, sprejel sklep o sklicu 1. redne skupščine društva.",
      "Skupščina je bila sklicana za soboto, 9. 5. 2026, ob 16.00 na Vetrinjski ulici 30, 2000 Maribor.",
      "Predlagani dnevni red je vključeval med drugim potrditev zapisnika 3. redne skupščine v letu 2025, poročilo volilne komisije, predstavitev kandidatov, vprašanja volivcev in volitve članov Nadzorne komisije.",
    ],
    publishedAt: "2026-04-17",
    category: "Skupščina",
    sourceUrl: `${SITE}/vabilo-na-2-redno-skupscino-kluba-mariborskih-studentov-v-letu-2023-3-2-2-2/`,
    isPlaceholder: false,
  },
  {
    slug: "razpis-volitve-v-organe-maj-2026",
    title: "Razpis za volitve v organe Kluba mariborskih študentov – maj 2026",
    summary: "Razpisan je kandidacijski postopek za člane Nadzorne komisije; volitve so bile 9. 5. 2026.",
    body: [
      "Upravni odbor Kluba mariborskih študentov je na 4. redni seji, 7. 4. 2026, razpisal kandidacijski postopek za volitve v organe, ki so bile 9. 5. 2026, in sicer za člane Nadzorne komisije.",
      "Kandidaturo je bilo treba po priporočeni pošti poslati na naslov društva (Vetrinjska ulica 30, 2000 Maribor) z oznako »Ne odpiraj – za volilno komisijo«. Kandidat mora biti član društva KMŠ.",
      "Rok za oddajo kandidatur in celoten seznam zahtevane vsebine sta v izvirni objavi na uradni strani KMŠ.",
    ],
    publishedAt: "2026-04-17",
    category: "Volitve",
    sourceUrl: `${SITE}/razpis-za-volitve-v-organe-kluba-mariborskih-studentov-julij-2023-3-2-2/`,
    isPlaceholder: false,
  },
];
