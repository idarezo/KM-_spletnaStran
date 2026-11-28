"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "motion/react";
import { useRef, type ReactNode } from "react";

/** Največji nagib (stopinje); mora ustrezati --slant-max v UpcomingEventsSection.module.css. */
const MAX_SLANT = 5;
/** Končni nagib ob koncu drsenja: negativen pomeni, da se desni del meje spusti pod levega. */
const END_SLANT = -2;

interface SlantedBandProps {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Razdelek s poševno zgornjo mejo, ki se ob drsenju navzdol zravna in nato rahlo prevesi v
 * nasprotno smer (5° → 0° → −2°: desni del se spušča).
 * Nagib je CSS spremenljivka --slant, ki jo Motion posodablja glede na drsenje (brez stanja
 * v Reactu); odmik vsebine je stalen (--slant-max), zato ni premikov postavitve.
 * Pri zmanjšanem gibanju ostane nagib nespremenjen.
 */
export function SlantedBand({ id, labelledBy, className, children }: SlantedBandProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 20%"] });
  const slant = useTransform(scrollYProgress, [0, 1], [MAX_SLANT, END_SLANT]);
  const slantDeg = useMotionTemplate`${slant}deg`;
  const style = (reduced ? undefined : { "--slant": slantDeg }) as MotionStyle | undefined;

  return (
    <motion.section ref={ref} id={id} aria-labelledby={labelledBy} className={className} style={style}>
      {children}
    </motion.section>
  );
}
