"use client";

import {
  animate,
  easeOut,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { COMPACT_QUERY } from "@/components/polaroid/collageConfig";
import { sloganParts } from "@/data/site";
import { BRAND, hexToRgb } from "@/lib/brand";
import styles from "./HeroTitle.module.css";
import { DEFAULT_WAVE, getHeroTimeline, LEAD_PHASE, STICKER_PHASE } from "./heroTimeline";

const WHITE = "#ffffff";
const RED = BRAND.primary;
const WHITE_RGB = [255, 255, 255] as const;
const RED_RGB = hexToRgb(BRAND.primary);
/** Polovična širina vala kot delež dolžine besedila (celoten pas ≈ 26 %). */
const WAVE_HALF_WIDTH = 0.13;

type Wave = { start: number; end: number };

/** Barva črke na položaju `position` (0–1) glede na skupni `progress`: bela, rdeča v pasu vala, spet bela. */
function waveColor(progress: number, position: number, wave: Wave): string {
  const t = (progress - wave.start) / (wave.end - wave.start);
  // Središče vala potuje od levo izven besedila do desno izven besedila.
  const center = -WAVE_HALF_WIDTH + t * (1 + 2 * WAVE_HALF_WIDTH);
  const distance = Math.abs(position - center) / WAVE_HALF_WIDTH;
  const s = Math.max(0, 1 - distance);
  const k = s * s * (3 - 2 * s); // mehek prehod, brez ostre meje
  const channel = (i: 0 | 1 | 2) => Math.round(WHITE_RGB[i] + (RED_RGB[i] - WHITE_RGB[i]) * k);
  return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
}

interface WaveLetterProps {
  char: string;
  position: number;
  progress: MotionValue<number>;
  waveRef: RefObject<Wave>;
}

/** Črka srednjega dela: na trenutke rdeča, ko jo doseže val; sicer bela. */
function WaveLetter({ char, position, progress, waveRef }: WaveLetterProps) {
  const color = useTransform(progress, (value) => waveColor(value, position, waveRef.current));

  return (
    <motion.span className={styles.waveLetter} style={{ color }}>
      {char}
    </motion.span>
  );
}
/** Delež faze »ČUJ TI,«, v katerem se ena črka pobarva (preostalo je zamik med črkami). */
const LETTER_WINDOW = 0.4;

interface LetterProps {
  char: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
}

/** Ena črka: barva prehaja iz bele v rdečo glede na skupni `progress`. */
function Letter({ char, index, count, progress }: LetterProps) {
  const phase = LEAD_PHASE.end - LEAD_PHASE.start;
  const span = phase * LETTER_WINDOW;
  const start = LEAD_PHASE.start + (count > 1 ? (index / (count - 1)) * (phase - span) : 0);
  const color = useTransform(progress, [start, start + span], [WHITE, RED]);

  return (
    <motion.span className={styles.letter} style={{ color }}>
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

/**
 * Naslov (en sam h1), ki ga poganja ENA vrednost `progress` (0 → 1).
 * Animacija se zažene enkrat ob nalaganju, ne ob ponovnem izrisu:
 *  - »ČUJ TI,«: črka za črko iz bele v rdečo, ko pristanejo prvi Polaroidi,
 *  - »NEA SAMO ŠTUDIRAJ.«: ostane bela, brez animacije,
 *  - »PRIDI POLEG!«: rdeča nalepka se razteguje z leve proti desni ob pristanku zadnjih.
 */
export function HeroTitle() {
  const progress = useMotionValue(0);
  // Okno vala se nastavi ob zagonu glede na dejansko časovnico (namizni/mobilni prikaz).
  const waveRef = useRef<Wave>(DEFAULT_WAVE);

  // Nalepka: 0 → rahel prenihaj (1,025) → 1.
  const stickerScale = useTransform(
    progress,
    [STICKER_PHASE.start, STICKER_PHASE.overshoot, STICKER_PHASE.end],
    [0, 1.025, 1],
    { ease: [easeOut, easeOut] },
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      progress.set(1); // takoj končni videz, brez animacije
      return;
    }

    const { delay, duration, wave } = getHeroTimeline(window.matchMedia(COMPACT_QUERY).matches);
    waveRef.current = wave;
    const controls = animate(progress, 1, { delay, duration, ease: "linear" });
    return () => controls.stop();
  }, [progress]);

  return (
    <h1 id="hero-heading" className={styles.title}>
      <span className={styles.lead}>
        {lead.items.map(({ char, index }, position) =>
          index < 0 ? (
            char
          ) : (
            <Letter key={position} char={char} index={index} count={lead.count} progress={progress} />
          ),
        )}
      </span>{" "}
      <span className={styles.middle}>
        {middle.items.map(({ char, index }, position) =>
          index < 0 ? (
            char
          ) : (
            <WaveLetter
              key={position}
              char={char}
              position={(index + 0.5) / middle.count}
              progress={progress}
              waveRef={waveRef}
            />
          ),
        )}
      </span>{" "}
      <span className={styles.highlight}>
        <motion.span className={styles.sticker} style={{ scaleX: stickerScale }} aria-hidden="true" />
        <span className={styles.highlightText}>{sloganParts.highlight}</span>
      </span>
    </h1>
  );
}
