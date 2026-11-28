/**
 * Izbira različice Hero sekcije na domači strani:
 *  - "classic":            besedilo na levi, post-iti na desni (prvotna zasnova),
 *  - "polaroid":           naslov v velikem POKONČNEM Polaroidu (povezava spodaj),
 *  - "polaroid-landscape": naslov v LEŽEČEM Polaroidu (navpična povezava ob desnem robu).
 *
 * Preklop: spremeni DEFAULT_HERO_VARIANT spodaj ali, brez urejanja kode,
 * v .env.local nastavi NEXT_PUBLIC_HERO_VARIANT=classic | polaroid | polaroid-landscape
 * in ponovno zaženi `npm run dev`.
 */
export type HeroVariant = "classic" | "polaroid" | "polaroid-landscape";

const HERO_VARIANTS: readonly HeroVariant[] = ["classic", "polaroid", "polaroid-landscape"];

const DEFAULT_HERO_VARIANT: HeroVariant = "polaroid-landscape";

function parseHeroVariant(value: string | undefined): HeroVariant {
  return HERO_VARIANTS.find((variant) => variant === value) ?? DEFAULT_HERO_VARIANT;
}

export const heroVariant: HeroVariant = parseHeroVariant(process.env.NEXT_PUBLIC_HERO_VARIANT);
