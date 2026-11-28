"use client";

import { easeOut, motion, useTransform, type MotionValue } from "motion/react";
import { sloganParts } from "@/data/site";
import { BRAND, hexToRgb } from "@/lib/brand";
import { useHeadlineProgress } from "./FeaturedCardSequence";
import styles from "./HeroPolaroidLandscape.module.css";
import { LEAD_PHASE, STICKER_PHASE, WAVE_PHASE } from "./landscapeTimeline";

const CHARCOAL = "#181818";
const RED = BRAND.primary;
const CHARCOAL_RGB = [24, 24, 24] as const;
const RED_RGB = hexToRgb(BRAND.primary);
/** Delež faze »ČUJ TI,«, v katerem se ena črka pobarva (preostalo je zamik med črkami). */
const LETTER_WINDOW = 0.4;
/** Polovična širina vala kot delež dolžine besedila (celoten pas ≈ 26 %). */
const WAVE_HALF_WIDTH = 0.13;

/** Barva črke na položaju `position` (0–1): temna, rdeča v pasu vala, spet temna. */
function waveColor(progress: number, position: number): string {
  const t = (progress - WAVE_PHASE.start) / (WAVE_PHASE.end - WAVE_PHASE.start);
  // Središče vala potuje od levo izven besedila do desno izven besedila.
  const center = -WAVE_HALF_WIDTH + t * (1 + 2 * WAVE_HALF_WIDTH);
  const s = Math.max(0, 1 - Math.abs(position - center) / WAVE_HALF_WIDTH);
  const k = s * s * (3 - 2 * s); // mehek prehod, brez ostre meje
  const channel = (i: 0 | 1 | 2) =>
    Math.round(CHARCOAL_RGB[i] + (RED_RGB[i] - CHARCOAL_RGB[i]) * k);
  return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
}

interface LetterProps {
  char: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
}

/** »ČUJ TI,«: črka se trajno pobarva iz temne v rdečo (od leve proti desni). */
function LeadLetter({ char, index, count, progress }: LetterProps) {
  const phase = LEAD_PHASE.end - LEAD_PHASE.start;
  const span = phase * LETTER_WINDOW;
  const start = LEAD_PHASE.start + (count > 1 ? (index / (count - 1)) * (phase - span) : 0);
  const color = useTransform(progress, [start, start + span], [CHARCOAL, RED]);

  return (
    <motion.span className={styles.letter} style={{ color }}>
      {char}
    </motion.span>
  );
}

/** »NEA SAMO ŠTUDIRAJ.«: črka za trenutek postane rdeča, ko jo doseže val. */
function WaveLetter({ char, index, count, progress }: LetterProps) {
  const position = (index + 0.5) / count;
  const color = useTransform(progress, (value) => waveColor(value, position));

  return (
    <motion.span className={styles.waveLetter} style={{ color }}>
      {char}
    </motion.span>
  );
}

/**
 * Približen delež širine nalepke, ki ga zavzemata notranji odmik (0,3em levo in desno)
 * in besedilo (~7,25em); iz tega izračunamo, kje je posamezna črka glede na rob nalepke.
 */
const STICKER_PADDING_EM = 0.3;
const STICKER_TEXT_EM = 7.25;
const STICKER_WIDTH_EM = STICKER_TEXT_EM + 2 * STICKER_PADDING_EM;
/** Pol širine prehoda barve črke (delež širine nalepke). */
const STICKER_LETTER_BLEND = 0.04;
const WHITE = "#ffffff";

interface HighlightLetterProps {
  char: string;
  index: number;
  count: number;
  stickerScale: MotionValue<number>;
}

/**
 * »PRIDI POLEG!«: črka je najprej temna (berljiva na kremnem ozadju) in postane bela,
 * ko jo doseže rob rdeče nalepke, ki se razteguje z leve.
 */
function HighlightLetter({ char, index, count, stickerScale }: HighlightLetterProps) {
  const textPosition = (index + 0.5) / count;
  const edge = (STICKER_PADDING_EM + textPosition * STICKER_TEXT_EM) / STICKER_WIDTH_EM;
  const color = useTransform(
    stickerScale,
    [edge - STICKER_LETTER_BLEND, edge + STICKER_LETTER_BLEND],
    [CHARCOAL, WHITE],
  );

  return (
    <motion.span className={styles.stickerLetter} style={{ color }}>
      {char}
    </motion.span>
  );
}

/** Razdeli besedilo na črke; presledki ostanejo navadno besedilo (brez animacije). */
function splitLetters(text: string) {
  const chars = Array.from(text);
  const count = chars.filter((char) => char.trim() !== "").length;
  let seen = 0;
  return {
    count,
    items: chars.map((char) => ({
      char,
      index: char.trim() === "" ? -1 : seen++,
    })),
  };
}

const lead = splitLetters(sloganParts.lead);
const middle = splitLetters(sloganParts.middle);
const highlight = splitLetters(sloganParts.highlight);

/**
 * Naslov (en sam h1) v ležečem Polaroidu. Vse tri animacije bere ista vrednost
 * `progress`, ki se zažene šele po pristanku kartice (glej FeaturedCardSequence).
 */
export function HeroLandscapeTitle() {
  const progress = useHeadlineProgress();

  // Nalepka: 0 → rahel prenihaj (1,025) → 1.
  const stickerScale = useTransform(
    progress,
    [STICKER_PHASE.start, STICKER_PHASE.overshoot, STICKER_PHASE.end],
    [0, 1.025, 1],
    { ease: [easeOut, easeOut] },
  );

  return (
    <h1 id="hero-heading" className={styles.title}>
      <span className={styles.lead}>
        {lead.items.map(({ char, index }, position) =>
          index < 0 ? (
            char
          ) : (
            <LeadLetter key={position} char={char} index={index} count={lead.count} progress={progress} />
          ),
        )}
      </span>{" "}
      <span className={styles.middle}>
        {middle.items.map(({ char, index }, position) =>
          index < 0 ? (
            char
          ) : (
            <WaveLetter key={position} char={char} index={index} count={middle.count} progress={progress} />
          ),
        )}
      </span>{" "}
      <span className={styles.highlight}>
        <motion.span className={styles.sticker} style={{ scaleX: stickerScale }} aria-hidden="true" />
        <span className={styles.highlightText}>
          {highlight.items.map(({ char, index }, position) =>
            index < 0 ? (
              char
            ) : (
              <HighlightLetter
                key={position}
                char={char}
                index={index}
                count={highlight.count}
                stickerScale={stickerScale}
              />
            ),
          )}
        </span>
      </span>
    </h1>
  );
}
