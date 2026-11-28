import type { ClubEvent } from "@/types/content";

/**
 * Dogodki KMŠ. TUKAJ DODAJAŠ IN UREJAŠ DOGODKE.
 *
 * Podatki so po seznamu, ki ga je posredoval KMŠ (21. 11. 2026). Na domači strani se prikažejo
 * samo dogodki s POTRJENIM datumom v prihodnosti (najbližji prvi, največ 5); pretekli so
 * vidni na strani /dogodki. Ne dodajaj izmišljenih podatkov: kar ni znano (ura, cena),
 * pusti prazno (null) ali izpusti polje.
 *
 * `sourceUrl` (uradna povezava na dogodek) zaenkrat ni vpisan, zato vrstice vodijo na našo
 * stran podrobnosti. Ko je povezava znana, jo dodaj in vrstica se odpre na uradno stran.
 *
 * Slike v public/images/events so narisane ilustracije (ne fotografije z dogodkov); pravo
 * fotografijo ali plakat vpiši v `image`.
 *
 * Polja: slug, title, summary, description, date (YYYY-MM-DD), time/endTime ("HH:MM"),
 * location, price, category, sticker (največ ena), sourceUrl, sourceName, isPlaceholder.
 */
export const events: ClubEvent[] = [
  // ── Prihajajoči ─────────────────────────────────────────────────────────────
  {
    slug: "delavnica-sito-in-lino-tiska",
    title: "Delavnica sito in lino tiska",
    summary: "Štiri ure sita in lino tiska v Pisarni. Zavihaj rokave in naredi svoj odtis!",
    description:
      "Delavnica sito in lino tiska v Pisarni na Vetrinjski 30. Za člane je brezplačna.",
    date: "2026-11-26",
    time: "16:00",
    endTime: "20:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Za člane brezplačno",
    category: "Kreativa",
    image: { src: "/images/events/delavnica-sito-in-lino-tiska.svg", alt: "Ilustracija: sito z odtisnjeno zvezdo in rakelj" },
    isPlaceholder: false,
  },
  {
    slug: "ctrl-create-delavnica",
    title: "CTRL+CREATE delavnica",
    summary: "Štiri ure ustvarjanja v Pisarni, brezplačno. Pridi z idejo, ostalo se bo že našlo!",
    description: "CTRL+CREATE delavnica v Pisarni na Vetrinjski 30. Je brezplačna.",
    date: "2026-11-30",
    time: "16:00",
    endTime: "20:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Brezplačno",
    category: "Kreativa",
    image: { src: "/images/events/ctrl-create-delavnica.svg", alt: "Ilustracija: tipki CTRL in plus ter svinčnik" },
    isPlaceholder: false,
  },
  {
    slug: "koncert-v-pisarni-2026-12-04",
    title: "Koncert v Pisarni",
    summary: "Ko se v Pisarni prižgejo luči in zazveni muzika, nea ostaneš doma!",
    description: "Koncert v Pisarni na Vetrinjski 30. Vstop je prost.",
    date: "2026-12-04",
    time: "20:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Vstop prost",
    category: "Glasba & zabava",
    sticker: "To si zapiši!",
    image: { src: "/images/events/koncert-v-pisarni-2026-12-04.svg", alt: "Ilustracija: kitara v soju odrskih luči" },
    isPlaceholder: false,
  },
  {
    slug: "pub-kviz-2026-12-08",
    title: "Pub kviz",
    summary: "Zberi ekipo in pokaži, koliko veš! Vstop je prost, glava pa naj bo bistra.",
    description: "Pub kviz v Pisarni na Vetrinjski 30. Vstop je prost.",
    date: "2026-12-08",
    time: "18:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Vstop prost",
    category: "Druženje",
    sticker: "Vidimo se tam!",
    image: { src: "/images/events/pub-kviz-2026-12-08.svg", alt: "Ilustracija: vrček in vprašaj" },
    isPlaceholder: false,
  },

  // ── Pretekli ────────────────────────────────────────────────────────────────
  {
    slug: "after-sk8-contest-360-dj-seti",
    title: "aFTeR (SK8 contest in 360° DJ seti)",
    summary: "SK8 contest in 360° DJ seti v dvorani Štuk. Vstopnice prek Štuka, za člane 8 €.",
    description:
      "aFTeR: SK8 contest in 360° DJ seti v dvorani Štuk. Vstopnice so bile na voljo prek Štuka, za člane so stale 8 €.",
    date: "2026-11-20",
    time: null,
    location: "Dvorana Štuk",
    price: "Za člane 8 €",
    category: "Glasba & zabava",
    image: { src: "/images/events/after-sk8-contest-360-dj-seti.svg", alt: "Ilustracija: rolka in gramofonska plošča" },
    isPlaceholder: false,
  },
  {
    slug: "kms-furez",
    title: "KMŠ Furež",
    summary: "KMŠ Furež ob 14.00 v Štuku.",
    description: "KMŠ Furež je potekal ob 14.00 v Štuku.",
    date: "2026-11-17",
    time: "14:00",
    location: "Štuk",
    image: { src: "/images/events/kms-furez.svg", alt: "Ilustracija: lonec, iz katerega se kadi" },
    isPlaceholder: false,
  },
  {
    slug: "dobrodelni-spricer",
    title: "Dobrodelni špricer",
    summary: "Pred Pisarno KMŠ ob 11.11. Plačal se je prostovoljni prispevek.",
    description:
      "Dobrodelni špricer pred Pisarno KMŠ na Vetrinjski 30 ob 11.11. Plačal se je prostovoljni prispevek.",
    date: "2026-11-11",
    time: "11:11",
    location: "Pred Pisarno KMŠ, Vetrinjska 30",
    price: "Prostovoljni prispevek",
    category: "Dobrodelnost",
    image: { src: "/images/events/dobrodelni-spricer.svg", alt: "Ilustracija: kozarec špricerja in srce" },
    isPlaceholder: false,
  },
  {
    slug: "pub-kviz-pivo-pi-je-in-preteklost",
    title: "Pub kviz: Pivo, pi***je in preteklost",
    summary: "Pub kviz v Pisarni ob 18.00. Vstop je bil prost.",
    description: "Pub kviz: Pivo, pi***je in preteklost v Pisarni na Vetrinjski 30. Vstop je bil prost.",
    date: "2026-11-10",
    time: "18:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Vstop prost",
    category: "Druženje",
    image: { src: "/images/events/pub-kviz-pivo-pi-je-in-preteklost.svg", alt: "Ilustracija: vrček, peščena ura in vprašaj" },
    isPlaceholder: false,
  },
  {
    slug: "kaj-ti-manjka-v-mariboru",
    title: "Kaj ti manjka v Mariboru?",
    summary: "Dva večera, 3. in 4. 11., ob 18.00 v Pisarni. Vstop je bil prost.",
    description:
      "Kaj ti manjka v Mariboru? je potekal 3. in 4. 11. 2026 ob 18.00 v Pisarni na Vetrinjski 30. Vstop je bil prost.",
    date: "2026-11-03",
    time: "18:00",
    location: "Pisarna, Vetrinjska 30",
    price: "Vstop prost",
    category: "Druženje",
    image: { src: "/images/events/kaj-ti-manjka-v-mariboru.svg", alt: "Ilustracija: mestna silhueta in oblačka pogovora" },
    isPlaceholder: false,
  },
  {
    slug: "zgrabi-toti-grif",
    title: "Zgrabi toti grif",
    summary: "Zgrabi toti grif ob 18.00 v Klajmberju.",
    description: "Zgrabi toti grif je potekal ob 18.00 v Klajmberju.",
    date: "2026-10-28",
    time: "18:00",
    location: "Klajmberg",
    image: { src: "/images/events/zgrabi-toti-grif.svg", alt: "Ilustracija: barvne zvezde in strele" },
    isPlaceholder: false,
  },
  {
    slug: "gusar-party",
    title: "Gusar party",
    summary: "Gusar party v Štuku.",
    description: "Gusar party je potekal v Štuku.",
    date: "2026-10-22",
    time: null,
    location: "Štuk",
    image: { src: "/images/events/gusar-party.svg", alt: "Ilustracija: gusarska lobanja z rdečo ruto" },
    isPlaceholder: false,
  },
];
