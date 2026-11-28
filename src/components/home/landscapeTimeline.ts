/**
 * Časovnica animacije naslova v ležečem Polaroidu. Zažene se šele, ko se kartica
 * umiri (povratni klic vstopne animacije), zato tukaj ni zamika glede na kartico.
 *
 * Tri faze si sledijo ena za drugo na skupni vrednosti `progress` (0 → 1):
 *   1. »ČUJ TI,«  črko za črko iz temne v rdečo,
 *   2. »NEA SAMO ŠTUDIRAJ.«  rdeč val čez besedilo (potem spet temno),
 *   3. »PRIDI POLEG!«  rdeča nalepka se razteguje z leve.
 */

/** Trajanje posamezne faze (s). */
const LEAD_SECONDS = 1.3;
const WAVE_SECONDS = 1.3;
const STICKER_SECONDS = 0.8;

/** Skupno trajanje animacije naslova (s). */
export const HEADLINE_DURATION = LEAD_SECONDS + WAVE_SECONDS + STICKER_SECONDS;

const leadEnd = LEAD_SECONDS / HEADLINE_DURATION;
const waveEnd = (LEAD_SECONDS + WAVE_SECONDS) / HEADLINE_DURATION;

export const LEAD_PHASE = { start: 0, end: leadEnd } as const;
export const WAVE_PHASE = { start: leadEnd, end: waveEnd } as const;
export const STICKER_PHASE = {
  start: waveEnd,
  // Rahel prenihaj (1,025) tik pred koncem, nato umiritev na 1.
  overshoot: waveEnd + (1 - waveEnd) * 0.75,
  end: 1,
} as const;
