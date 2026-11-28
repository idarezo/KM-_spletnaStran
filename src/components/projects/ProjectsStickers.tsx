"use client";

import { motion, useReducedMotion, type TargetAndTransition, type Transition } from "motion/react";
import type { ReactNode } from "react";
import styles from "./ProjectsStickers.module.css";

const INK = "#181818";
const RED = "var(--color-primary)";
const YELLOW = "var(--color-yellow)";

/** Nepravilna zvezdica (7 krakov, različno dolgi): točke se izračunajo enkrat ob nalaganju. */
function starPoints(): string {
  const outer = [48, 43, 49, 45, 47, 42, 49];
  const points: string[] = [];
  outer.forEach((radius, index) => {
    const angle = (index / outer.length) * Math.PI * 2 - Math.PI / 2;
    const inner = angle + Math.PI / outer.length;
    points.push(`${(50 + Math.cos(angle) * radius).toFixed(1)},${(50 + Math.sin(angle) * radius).toFixed(1)}`);
    points.push(`${(50 + Math.cos(inner) * 21).toFixed(1)},${(50 + Math.sin(inner) * 21).toFixed(1)}`);
  });
  return points.join(" ");
}
const STAR_POINTS = starPoints();

/** Kratek »pop« ob nalaganju; nalepke se pojavijo ena za drugo z zamikom (delay). */
const POP: Transition = { type: "spring", stiffness: 420, damping: 16 };
const POP_FROM: TargetAndTransition = { scale: 0, opacity: 0, rotate: -20 };

interface StickerProps {
  /** CSS razred za položaj in velikost (v % polja). */
  className: string;
  /** Končni nagib v stopinjah. */
  rotate: number;
  /** Zamik pojavitve (s). */
  delay: number;
  reduced: boolean;
  children: ReactNode;
}

/** Ena nalepka: ob nalaganju se pripopa, nato miruje (brez parallaxa in hover animacije). */
function Sticker({ className, rotate, delay, reduced, children }: StickerProps) {
  return (
    <div className={`${styles.sticker} ${className}`}>
      <motion.div
        className={styles.inner}
        initial={reduced ? false : POP_FROM}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate }}
        transition={{ ...POP, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Okrasne nalepke v hero strani Projekti: rumen »100 % NAŠE«, zvezdica, smiley in strela
 * (SVG, ostre pri vseh velikostih). Ob nalaganju se pripopajo ena za drugo, nato mirujejo.
 * Čisto okrasno (aria-hidden). Pri zmanjšanem gibanju so statične.
 */
export function ProjectsStickers() {
  const reduced = useReducedMotion() ?? false;

  return (
    <div className={styles.wrap} aria-hidden="true">
      {/* Rumen »100 % NAŠE« (prvi). */}
      <Sticker className={styles.tag} rotate={-14} delay={0.1} reduced={reduced}>
        <svg viewBox="0 0 300 112" className={styles.svg} focusable="false">
          <rect x="5" y="5" width="290" height="102" rx="20" style={{ fill: YELLOW }} stroke={INK} strokeWidth="9" />
          {/*
            textLength + lengthAdjust: besedilo se vedno raztegne/skrči na natančno 230 enot
            (od x=35 do 265), zato ostane znotraj rumene ploščice ne glede na pisavo.
          */}
          <text
            x="35"
            y="72"
            fill={INK}
            fontSize="50"
            fontWeight="700"
            textLength="230"
            lengthAdjust="spacingAndGlyphs"
            style={{ fontFamily: "inherit" }}
          >
            100 % NAŠE
          </text>
        </svg>
      </Sticker>

      {/* Zvezdica. */}
      <Sticker className={styles.star} rotate={8} delay={0.25} reduced={reduced}>
        <svg viewBox="0 0 100 100" className={styles.svg} focusable="false">
          <polygon points={STAR_POINTS} style={{ fill: RED }} strokeLinejoin="round" />
          <circle cx="50" cy="50" r="11" style={{ fill: YELLOW }} />
        </svg>
      </Sticker>

      {/* Smiley. */}
      <Sticker className={styles.smiley} rotate={8} delay={0.4} reduced={reduced}>
        <svg viewBox="0 0 100 100" className={styles.svg} focusable="false">
          <circle cx="50" cy="50" r="45" style={{ fill: RED }} stroke={INK} strokeWidth="7" />
          <path d="M27 36 L42 41" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M62 38 Q69 31 77 38" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M26 60 Q50 86 76 58" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
        </svg>
      </Sticker>

      {/* Strela (zadnja). */}
      <Sticker className={styles.bolt} rotate={14} delay={0.55} reduced={reduced}>
        <svg viewBox="0 0 100 100" className={styles.svg} focusable="false">
          <polygon
            points="55,4 18,54 42,54 30,96 84,38 58,38 76,4"
            style={{ fill: YELLOW }}
            stroke={INK}
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>
      </Sticker>
    </div>
  );
}
