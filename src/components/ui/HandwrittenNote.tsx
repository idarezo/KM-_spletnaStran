"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { handwriting } from "@/fonts/handwriting";
import styles from "./HandwrittenNote.module.css";

type Arrow = "none" | "down" | "right";
type Tone = "red" | "ink" | "white";

interface HandwrittenNoteProps {
  text: string;
  /** Smer ročno narisane puščice za besedilom. */
  arrow?: Arrow;
  tone?: Tone;
  /** Nagib v stopinjah. */
  tilt?: number;
  className?: string;
}

/**
 * Ročno napisan zapisek z (neobvezno) ročno narisano puščico, ki se nariše, ko pride v vidno polje.
 * Okrasen (aria-hidden): isto informacijo vedno poda tudi navadno besedilo na strani.
 * Pri zmanjšanem gibanju je takoj viden končni videz (CSS).
 */
export function HandwrittenNote({
  text,
  arrow = "none",
  tone = "red",
  tilt = -3,
  className,
}: HandwrittenNoteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.8 });

  return (
    <div
      ref={ref}
      className={`${styles.note} ${styles[tone]} ${handwriting.className} ${className ?? ""}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      data-visible={visible}
      aria-hidden="true"
    >
      <span className={styles.text}>{text}</span>
      {arrow === "right" ? (
        <svg className={styles.arrow} viewBox="0 0 120 40" focusable="false">
          <path d="M4 27 C 28 7, 66 5, 110 20" pathLength={1} />
          <path d="M95 7 L112 20 L93 31" pathLength={1} />
        </svg>
      ) : null}
      {arrow === "down" ? (
        <svg className={styles.arrowDown} viewBox="0 0 40 80" focusable="false">
          <path d="M10 4 C 4 26, 34 36, 22 70" pathLength={1} />
          <path d="M8 56 L22 72 L36 54" pathLength={1} />
        </svg>
      ) : null}
    </div>
  );
}
