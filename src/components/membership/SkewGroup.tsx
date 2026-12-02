"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

interface SkewGroupProps {
  className?: string;
  /** Nagib (v stopinjah), ko skupina pride v okno. */
  from: number;
  /** Končni nagib. */
  to: number;
  children: ReactNode;
}

/**
 * Skupina poševnih trakov, ki se ob drsenju nagibajo hkrati in enako (robovi ostanejo vzporedni;
 * podoben učinek kot meje na domači strani, glej SlantedEdge). Nastavlja samo CSS spremenljivko
 * --scroll-skew; podlage in slike ji sledijo prek --ribbon-skew v CSS. Pri zmanjšanem gibanju jo
 * CSS prezre.
 */
export function SkewGroup({ className, from, to, children }: SkewGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "center 40%"] });
  const skew = useTransform(scrollYProgress, (progress) => `${(from + (to - from) * progress).toFixed(3)}deg`);

  return (
    <motion.div ref={ref} className={className} style={{ "--scroll-skew": skew } as MotionStyle}>
      {children}
    </motion.div>
  );
}
