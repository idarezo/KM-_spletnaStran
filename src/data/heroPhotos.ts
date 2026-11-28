import type { HeroPhoto } from "@/types/content";

/**
 * Fotografije za Polaroid kolaž v Hero sekciji.
 *
 * Vir: fotografije z uradne strani https://www.klub-kms.si (medijska knjižnica),
 * izrezane v kvadrat 800×800 px. Shranjene so v public/images/hero.
 * Napisi in opisi (alt) opisujejo samo vsebino fotografije, ne konkretnih dogodkov.
 *
 * Kolaž ima 24 mest (na mobilnem prikazu 9). Če je fotografij manj, se
 * ciklično ponavljajo; več različnih fotografij pomeni manj ponavljanja.
 */
function photo(n: number, caption: string, alt: string): HeroPhoto {
  const id = String(n).padStart(2, "0");
  return {
    id: `hero-foto-${id}`,
    src: `/images/hero/kms-${id}.jpg`,
    alt,
    caption,
    isPlaceholder: false,
  };
}

export const heroPhotos: HeroPhoto[] = [
  photo(1, "Druženje", "Študentje nazdravljajo za mizo"),
  photo(2, "Skupaj", "Skupina študentov se druži v telovadnici"),
  photo(3, "Ekipa", "Objem v skupini mladih v oranžnih dresih"),
  photo(4, "Občinstvo", "Občinstvo na dogodku v dvorani"),
  photo(5, "Na odru", "Nastopajoči na odru z barvno osvetlitvijo"),
  photo(6, "Koncert", "Navdušeno občinstvo na koncertu"),
  photo(7, "Luči", "Koncertne luči nad množico"),
  photo(8, "DJ", "DJ z dvignjenima rokama pred občinstvom"),
  photo(9, "Skate", "Skater v zraku na odru"),
  photo(10, "Trik", "Skater na stopnicah odra"),
  photo(11, "Glasba", "Glasbenik na odru v dimu"),
  photo(12, "Nastop", "Glasbenik z mikrofonom v temi"),
];
