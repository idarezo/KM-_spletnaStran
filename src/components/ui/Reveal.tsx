"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Zamik (s); za zaporedno pojavljanje uporabi index × 0,08. */
  delay?: number;
  /** Začetni navpični odmik (px). */
  y?: number;
}

/**
 * Rahlo pojavljanje ob vstopu v vidno polje (neprosojnost + navpičen premik), samo enkrat.
 * Pri zmanjšanem gibanju se vsebina prikaže takoj.
 */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
