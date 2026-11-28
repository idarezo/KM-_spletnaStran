import type { Stroke } from "./DrawnStroke";

/** Dvojna ročno narisana podčrtava pod zadnjo besedo naslova strani. viewBox 400 × 50. */
export const titleUnderline: readonly Stroke[] = [
  { d: "M6 24 C 90 10, 210 8, 286 13 S 372 18, 394 9", delay: 0.9, duration: 0.65, width: 8 },
  { d: "M48 40 C 130 28, 240 27, 346 32", delay: 1.45, duration: 0.45, width: 5 },
];
