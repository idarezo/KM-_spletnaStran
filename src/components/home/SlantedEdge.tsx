"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import styles from "./SlantedEdge.module.css";

type Offset = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>["offset"]>;

interface SlantedEdgeProps {
  /** Barva razdelka NAD mejo (z njo je pobarvan klin). */
  color: string;
  /** Katera stran meje je na začetku višje. */
  higher: "left" | "right";
  /** Kje v oknu se gibanje začne in konča (določa tudi hitrost). */
  offset: Offset;
  /**
   * Končni nagib v nasprotno smer (0–1, delež višine klina): stran, ki je bila na začetku višje,
   * se spusti pod drugo. 0 = meja ostane na koncu ravna.
   */
  tiltPast?: number;
}

/**
 * Zgornja meja razdelka, ki je sprva poševna in se ob drsenju zravna (enak princip kot meja pod
 * Hero, glej SlantedBand), po želji pa se nato nagne še v nasprotno smer. Klin v barvi prejšnjega
 * razdelka leži na vrhu, spreminja se samo njegov clip-path (brez premikov postavitve).
 * Starš mora imeti position: relative. Pri zmanjšanem gibanju je meja ravna (klin je skrit v CSS).
 */
export function SlantedEdge({ color, higher, offset, tiltPast = 0 }: SlantedEdgeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const end = tiltPast * 100;
  // Z nagibom v nasprotno smer je meja ravna na polovici poti, sicer na koncu.
  const steps = end > 0 ? [0, 0.5, 1] : [0, 1];
  /*
   * Višina meje (od vrha, v %) na posamezni strani: večja vrednost = nižje. Stran, ki je na začetku
   * »higher«, je pri 0 %, druga pri 100 %.
   */
  const startsHigh = useTransform(scrollYProgress, steps, end > 0 ? [0, 0, end] : [0, 0]);
  const startsLow = useTransform(scrollYProgress, steps, end > 0 ? [100, 0, 0] : [100, 0]);
  const left = higher === "left" ? startsHigh : startsLow;
  const right = higher === "left" ? startsLow : startsHigh;
  const clipPath = useMotionTemplate`polygon(0 0, 100% 0, 100% ${right}%, 0 ${left}%)`;

  return (
    <span ref={ref} className={styles.edge} style={{ "--edge-color": color } as CSSProperties} aria-hidden="true">
      <motion.span className={styles.wedge} style={{ clipPath }} />
    </span>
  );
}
