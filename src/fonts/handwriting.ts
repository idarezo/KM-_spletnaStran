import localFont from "next/font/local";

/**
 * Rokopisna pisava Caveat (Medium, SIL Open Font License 1.1, glej Caveat-OFL.txt).
 * Datoteka je podmnožica (latinica + latinica razširjena), zato je majhna.
 * Uporablja se samo za drobne okrasne zapiske.
 */
export const handwriting = localFont({
  src: "./Caveat-Medium-subset.woff",
  weight: "500",
  display: "swap",
});
