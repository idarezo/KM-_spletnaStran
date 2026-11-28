import type { Stroke } from "./DrawnStroke";

/** Dvojna ročno narisana podčrtava pod zadnjo besedo naslova strani. viewBox 400 × 50. */
export const titleUnderline: readonly Stroke[] = [
  { d: "M6 24 C 90 10, 210 8, 286 13 S 372 18, 394 9", delay: 0.9, duration: 0.65, width: 8 },
  { d: "M48 40 C 130 28, 240 27, 346 32", delay: 1.45, duration: 0.45, width: 5 },
];

/**
 * Ročno narisani kljukici (marker, rdeča kot podčrtave). Namenoma nista enaki; druga se nariše
 * z zamikom 0,2 s. viewBox 60 × 60.
 */
export const checkMarks: readonly (readonly Stroke[])[] = [
  [{ d: "M7 33 C 12 35, 17 41, 21 49 C 22 50, 23 50, 24 48 C 31 33, 41 19, 54 8", delay: 0.35, duration: 0.5, width: 7 }],
  [{ d: "M9 30 C 13 34, 18 37, 22 46 C 26 36, 30 30, 35 25 C 40 19, 45 16, 53 13", delay: 0.55, duration: 0.5, width: 6.5 }],
];
