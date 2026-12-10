"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Kdaj kartica pade (s): ko je kolaž že deloma zgrajen. */
const ENTRY_DELAY = 1;
/** Mehka vzmet z minimalnim odskokom. */
const SETTLE = { type: "spring", stiffness: 70, damping: 16 } as const;

interface FeaturedCardEntranceProps {
  className?: string;
  /** Poklicano enkrat, ko se vstopna animacija konča (kartica je popolnoma umirjena). */
  onSettled?: () => void;
  children: ReactNode;
}

/**
 * Samo vstopna animacija: kartica pade od zgoraj z rahlim vrtenjem in se umiri.
 * Potem miruje (brez lebdenja in brez odziva na miško). Statični kot kartice
 * je na notranjem elementu, zato se transformacije ne podirajo.
 * Pri zmanjšanem gibanju se kartica prikaže takoj.
 */
export function FeaturedCardEntrance({ className, onSettled, children }: FeaturedCardEntranceProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      onAnimationComplete={onSettled}
      initial={{ y: -360, rotate: -9, opacity: 0 }}
      animate={{
        y: 0,
        rotate: 0,
        opacity: 1,
        transition: reducedMotion
          ? { duration: 0 }
          : {
              y: { ...SETTLE, delay: ENTRY_DELAY },
              rotate: { ...SETTLE, delay: ENTRY_DELAY },
              opacity: { duration: 0.5, delay: ENTRY_DELAY },
            },
      }}
    >
      {children}
    </motion.div>
  );
}
