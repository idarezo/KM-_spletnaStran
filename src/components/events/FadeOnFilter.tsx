"use client";

import { animate, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useActiveCategory } from "@/components/ui/CategoryFilter";

/** Vsebina se ob menjavi filtra mehko prelije. Ob prvem prikazu in pri zmanjšanem gibanju nič. */
export function FadeOnFilter({ children }: { children: ReactNode }) {
  const active = useActiveCategory();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(active);

  useLayoutEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    if (!ref.current || reduced) return;
    const controls = animate(ref.current, { opacity: [0, 1] }, { duration: 0.35 });
    return () => controls.complete();
  }, [active, reduced]);

  return <div ref={ref}>{children}</div>;
}
