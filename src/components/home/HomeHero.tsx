import { heroVariant } from "@/data/heroVariant";
import { Hero } from "./Hero";
import { HeroPolaroid } from "./HeroPolaroid";
import { HeroPolaroidLandscape } from "./HeroPolaroidLandscape";

/** Prikaže izbrano različico Hero sekcije (glej src/data/heroVariant.ts). */
export function HomeHero() {
  switch (heroVariant) {
    case "classic":
      return <Hero />;
    case "polaroid":
      return <HeroPolaroid />;
    case "polaroid-landscape":
      return <HeroPolaroidLandscape />;
  }
}
