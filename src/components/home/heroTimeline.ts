import {
  COLLAGE_SLOTS,
  ENTRY_STAGGER,
  ENTRY_START_DELAY,
} from "@/components/polaroid/collageConfig";

/**
 * Skupna časovnica naslova in vstopa Polaroidov. Čase izpeljemo iz istih
 * konstant kot animacijo kartic (ENTRY_START_DELAY, ENTRY_STAGGER), zato se
 * naslov samodejno prilagodi, če se spremeni tempo ali število kartic.
 */

/** Približen čas od začetka padca kartice do pristanka (vzmet v PolaroidCard). */
const LAND_OFFSET = 0.9;
/** Najkrajše trajanje celotne animacije naslova (s). */
const MIN_DURATION = 1.6;
/** Ciljno trajanje vala (s); na krajši časovnici je omejeno na delež celote. */
const WAVE_DURATION_SEC = 1.3;
const WAVE_MAX_SHARE = 0.45;

/** Kje v skupnem `progress` (0–1) se posamezna faza naslova odvija. */
export const LEAD_PHASE = { start: 0, end: 0.4 } as const;
export const STICKER_PHASE = { start: 0.8, overshoot: 0.94, end: 1 } as const;

export interface HeroTimeline {
  /** Zamik začetka (s od nalaganja): prva kartica začne padati. */
  delay: number;
  /** Trajanje do pristanka zadnje kartice (s). */
  duration: number;
  /** Okno vala v enotah skupnega `progress` (0–1); konča se pred koncem nalepke. */
  wave: { start: number; end: number };
}

/**
 * @param compact mobilni prikaz: kartic je manj (tiste brez mobilnega položaja so skrite),
 *                zato se zaporedje konča prej.
 */
export function getHeroTimeline(compact: boolean): HeroTimeline {
  const visible = COLLAGE_SLOTS.flatMap((slot, index) =>
    compact && !slot.mobile ? [] : [index],
  );
  const first = visible[0] ?? 0;
  const last = visible[visible.length - 1] ?? 0;

  // Začetek: ko prva kartica začne padati. Konec: ko zadnja pristane
  // (ne šele, ko se umiri), da nalepka ne zamuja za kolažem.
  const delay = ENTRY_START_DELAY + first * ENTRY_STAGGER;
  const end = ENTRY_START_DELAY + last * ENTRY_STAGGER + LAND_OFFSET;

  const duration = Math.max(end - delay, MIN_DURATION);
  // Val čez srednji del se začne, ko je »ČUJ TI,« v celoti obarvan (kot branje besedila).
  const waveStart = LEAD_PHASE.end;
  const waveEnd = Math.min(
    waveStart + Math.min(WAVE_DURATION_SEC, duration * WAVE_MAX_SHARE) / duration,
    1,
  );

  return { delay, duration, wave: { start: waveStart, end: waveEnd } };
}

/** Okno vala, preden je znana velikost zaslona (namizni prikaz). */
export const DEFAULT_WAVE = { start: LEAD_PHASE.end, end: 0.72 };
