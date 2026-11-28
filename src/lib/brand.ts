/**
 * Barve blagovne znamke za JavaScript (npr. Motion interpolira barve, ki jih ne more prebrati
 * iz CSS spremenljivk). MORA se ujemati z --color-primary in --color-burgundy v
 * src/app/globals.css; to je edino dovoljeno podvajanje.
 */
export const BRAND = {
  primary: "#EB1C38",
  burgundy: "#750E1C",
} as const;

/** "#RRGGBB" → [r, g, b]. */
export function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16)) as [
    number,
    number,
    number,
  ];
}
