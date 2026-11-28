"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { handwriting } from "@/fonts/handwriting";
import styles from "./NewsHandNote.module.css";

/**
 * Okrasen »ročno napisan« zapisek v levem stolpcu novic: prečrtan »Nič novega.«, rdeč
 * »Čuj, si že slišal?« in ročno narisana puščica proti seznamu novic. Čisto okrasen (aria-hidden).
 * Ko razdelek pride v vidno polje, se enkrat zaporedno prikaže: »Nič novega.« → prečrtanje →
 * zavita puščica → »Čuj, si že slišal?« → puščica proti novicam. Animacija je samo CSS
 * (prehodi), Motion sproži le začetek.
 * Pri zmanjšanem gibanju je takoj viden končni videz (glej CSS).
 */
export function NewsHandNote() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.8 });

  return (
    <div
      ref={ref}
      className={`${styles.note} ${handwriting.className}`}
      data-visible={visible}
      aria-hidden="true"
    >
      <span className={styles.crossed}>
        <span className={styles.crossedText}>Nič novega.</span>
        {/* viewBox ima podobno razmerje kot polje (≈16:1), zato se črta enakomerno prilagaja velikosti besedila. */}
        <svg
          className={styles.strike}
          viewBox="0 0 150 9"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path
            className={styles.strikePath}
            d="M0 5.5 C 27 2, 63 8, 150 3"
            pathLength={1}
          />
        </svg>
      </span>

      {/* Zavita puščica od prečrtanega besedila k rdeči frazi. */}
      <svg className={styles.swoosh} viewBox="0 0 60 40" focusable="false">
        <path
          className={styles.swooshShaft}
          d="M6 1 C 3 15, 14 26, 46 28"
          pathLength={1}
        />
        <path
          className={styles.swooshHead}
          d="M35 17 L48 28 L33 35"
          pathLength={1}
        />
      </svg>

      <span className={styles.hint}>Si že slišal?</span>

      <svg className={styles.arrow} viewBox="0 0 120 40" focusable="false">
        <path
          className={styles.arrowShaft}
          d="M4 27 C 28 7, 66 5, 110 20"
          pathLength={1}
        />
        <path
          className={styles.arrowHead}
          d="M95 7 L112 20 L93 31"
          pathLength={1}
        />
      </svg>
    </div>
  );
}
