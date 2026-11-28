import type { Stroke } from "@/components/ui/DrawnStroke";

/**
 * Poteze treh zaključnih razdelkov domače strani. Povezuje jih isti slog (zaobljene, rahlo
 * neravne črte, risane zaporedno), vsak razdelek pa ima svoj motiv. Zamiki začnejo po tem,
 * ko se naslov že pojavi (Reveal).
 */

/** Članstvo: dvojna podčrtava pod »splača!«. viewBox 400 × 50. */
export const membershipUnderline: readonly Stroke[] = [
  { d: "M6 22 C 78 8, 196 6, 262 12 S 366 20, 394 10", delay: 0.45, duration: 0.7, width: 9 },
  { d: "M40 40 C 112 28, 214 27, 352 33", delay: 1.05, duration: 0.5, width: 6 },
];

/** Članstvo: trije kratki »iskrični« poudarki ob gumbu. viewBox 60 × 60. */
export const sparks: readonly Stroke[] = [
  { d: "M10 22 C 13 15, 15 11, 17 5", delay: 0.5, duration: 0.2, width: 5 },
  { d: "M22 31 C 31 25, 39 20, 49 17", delay: 0.65, duration: 0.25, width: 5 },
  { d: "M23 45 C 32 46, 40 47, 52 50", delay: 0.8, duration: 0.25, width: 5 },
];

/** Novice po mailu: pot sporočila z zanko, ki leti proti obrazcu (puščica). viewBox 360 × 220. */
export const mailTrail: readonly Stroke[] = [
  {
    d: "M344 14 C 332 76, 268 112, 214 96 C 166 82, 178 34, 218 44 C 262 56, 238 138, 168 164 C 118 182, 70 180, 18 168",
    delay: 0.9,
    duration: 1.3,
    width: 5,
  },
  { d: "M44 148 L 14 167 L 40 194", delay: 2.15, duration: 0.3, width: 5 },
];

/** Čečkasta podčrtava pod »zamudit!« in »šparat!«. viewBox 400 × 60. */
export const scribbleUnderline: readonly Stroke[] = [
  {
    d: "M8 24 C 96 10, 262 8, 390 14 C 292 20, 152 30, 46 42 C 150 36, 262 34, 352 38 C 290 43, 232 47, 178 54",
    delay: 0.45,
    duration: 1.1,
    width: 8,
  },
];

/** Ideje: žarki nad rumenim listkom (»ideja!«). viewBox 120 × 60. */
export const ideaRays: readonly Stroke[] = [
  { d: "M20 52 C 15 44, 11 38, 5 32", delay: 0.8, duration: 0.2, width: 5 },
  { d: "M44 42 C 42 31, 40 23, 36 12", delay: 0.95, duration: 0.22, width: 5 },
  { d: "M74 42 C 76 30, 80 20, 86 10", delay: 1.1, duration: 0.22, width: 5 },
  { d: "M98 52 C 104 45, 109 40, 116 34", delay: 1.25, duration: 0.2, width: 5 },
];

/** Pisarna: srčni utrip pod naslovom (»srce bije«). viewBox 600 × 80. */
export const heartbeat: readonly Stroke[] = [
  {
    d: "M4 46 L 128 46 C 140 46 146 32 156 32 C 166 32 170 46 182 46 L 214 46 L 232 62 L 258 8 L 286 74 L 306 46 L 344 46 C 358 46 364 24 380 24 C 396 24 400 46 416 46 L 452 46 L 464 56 L 482 28 L 500 46 L 596 46",
    delay: 0.35,
    duration: 1.7,
    width: 5,
  },
];
