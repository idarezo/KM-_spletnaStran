"use client";

import { useInView } from "motion/react";
import { useRef, type CSSProperties } from "react";
import styles from "./DrawnStroke.module.css";

export interface Stroke {
  d: string;
  /** Zamik začetka risanja (s). */
  delay: number;
  /** Trajanje risanja (s). */
  duration: number;
  /** Debelina v enotah viewBox. */
  width: number;
}

interface DrawnStrokeProps {
  viewBox: string;
  strokes: readonly Stroke[];
  /** Položaj, velikost in barva (color) okrasa. */
  className: string;
  /** Raztegni risbo čez celotno polje (viewBox naj ima podobno razmerje, da debelina ostane enakomerna). */
  stretch?: boolean;
}

/**
 * Okrasna »ročno narisana« poteza (ista tehnika kot NewsHandNote): SVG črte se enkrat narišejo
 * zaporedno, ko pridejo v vidno polje. Motion sproži le začetek, risanje je CSS prehod.
 * Čisto okrasno (aria-hidden); pri zmanjšanem gibanju je takoj viden končni videz.
 */
export function DrawnStroke({ viewBox, strokes, className, stretch = false }: DrawnStrokeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });

  return (
    <span ref={ref} className={`${styles.stroke} ${className}`} data-visible={visible} aria-hidden="true">
      <svg viewBox={viewBox} preserveAspectRatio={stretch ? "none" : "xMidYMid meet"} focusable="false">
        {strokes.map((stroke) => (
          <path
            key={stroke.d}
            d={stroke.d}
            pathLength={1}
            style={
              {
                strokeWidth: stroke.width,
                "--delay": `${stroke.delay}s`,
                "--duration": `${stroke.duration}s`,
              } as CSSProperties
            }
          />
        ))}
      </svg>
    </span>
  );
}
